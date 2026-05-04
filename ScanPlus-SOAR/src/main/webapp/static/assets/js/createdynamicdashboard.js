var l = window.location;
var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
var dashboards = {};
var currentDashboardId = null;
var hasCharts = false;

$(document).ready(function() {
    setupEventListeners();
    loadDashboards();
});

function setupEventListeners() {
    // Tab switching
    $('.tab-button').click(function() {
        const tabId = $(this).data('tab');
        $('.tab-button').removeClass('active');
        $(this).addClass('active');
        $('.tab-content').removeClass('active').hide();
        $(`#${tabId}-tab`).addClass('active').show();
    });

    // Switch to create tab when no dashboards exist
    $('#switch-to-create').click(function() {
        $('.tab-button').removeClass('active');
        $('.tab-content').removeClass('active').hide();
        $('[data-tab="create"]').addClass('active');
        $('#create-tab').addClass('active').show();
    });

    // Dashboard creation
    $('#create-btn').click(function(e) {
        e.preventDefault();
        createNewDashboard();
    });

    $('#dashboard-name').keypress(function(e) {
        if (e.which === 13) {
            $('#create-btn').click();
        }
    });

    // Cancel button
    $('#cancel-btn').click(function(e) {
        e.preventDefault();
        window.location.href = base_url + "/healthdashboard/convertstats";
    });

    // Dashboard selection
    $('#dashboard-select').change(function() {
        const dashboardId = $(this).val();
        currentDashboardId = dashboardId;
        $('#view-charts-btn').prop('disabled', !dashboardId);
        updateChartList(dashboardId);
        updateViewButtonText(dashboardId);
    });

    // View dashboard/add charts button
    $('#view-charts-btn').click(function(e) {
        e.preventDefault();
        if (currentDashboardId) {
            if (hasCharts) {
                window.location.href = base_url + "/healthdashboard/DashboardView?dashboardId=" + encodeURIComponent(currentDashboardId);
            } else {
                window.location.href = base_url + "/healthdashboard/DashboardView?dashboardId=" + encodeURIComponent(currentDashboardId);
            }
        }
    });

    // Chart management
    $(document).on('click', '.chart-toggle-btn', function() {
        const metricId = $(this).data('metric-id');
        const isAdd = $(this).hasClass('add');
        const chartName = $(this).data('chart-name');
        
        if (isAdd) {
            addChartToDashboard(metricId, chartName);
        } else {
            removeChartFromDashboard(metricId, chartName);
        }
    });
}

function loadDashboards() {
    $('#dashboard-select').prop('disabled', true);
    $.ajax({
        url: getContextPath() + "/admin/getDashboards",
        type: 'GET',
        beforeSend: function() {
            $('#empty-dashboard-message').hide();
            $('#chart-list-container').hide();
            $('#dashboard-select').after('<div class="spinner" id="loading-spinner"></div>');
        },
        success: function(response) {
            $('#loading-spinner').remove();
            $('#dashboard-select').prop('disabled', false);
            
            if (response.success && response.data) {
                dashboards = {};
                response.data.forEach(dashboard => {
                    dashboard.charts = dashboard.charts || {};
                    dashboards[dashboard.id] = dashboard;
                });
                updateDashboardDropdown();
            } else {
                showEmptyState();
                updateDashboardDropdown();
            }
        },
        error: function(xhr) {
            $('#loading-spinner').remove();
            $('#dashboard-select').prop('disabled', false);
            showError("Failed to load dashboards: " + xhr.statusText);
            showEmptyState();
        }
    });
}

function showEmptyState() {
    if (Object.keys(dashboards).length === 0) {
        $('#empty-dashboard-message').show();
        $('#dashboard-select').hide();
        $('#view-charts-btn').prop('disabled', true);
        $('#chart-list-container').hide();
    } else {
        $('#empty-dashboard-message').hide();
        $('#dashboard-select').show();
    }
}

function updateDashboardDropdown() {
    const $dashboardSelect = $('#dashboard-select');
    
    $dashboardSelect.empty();
    $dashboardSelect.append('<option value="">-- Select a dashboard --</option>');

    if (Object.keys(dashboards).length === 0) {
        showEmptyState();
        return;
    }

    Object.keys(dashboards).forEach(dashboardId => {
        const dashboard = dashboards[dashboardId];
        $dashboardSelect.append(`<option value="${dashboardId}">${dashboard.name}</option>`);
    });
    
    showEmptyState();
}

function updateChartList(dashboardId) {
    const $chartListContainer = $('#chart-list-container');
    const $chartList = $('#chart-list');
    $chartList.empty();

    if (!dashboardId || !dashboards[dashboardId]) {
        $chartListContainer.hide();
        hasCharts = false;
        updateViewButtonText(dashboardId);
        return;
    }

    const dashboard = dashboards[dashboardId];
    const charts = dashboard.charts || {};
    
    if (Object.keys(charts).length === 0) {
        $chartList.append('<li class="chart-item">No charts available for this dashboard</li>');
        hasCharts = false;
    } else {
        Object.keys(charts).forEach(metricId => {
            const chart = charts[metricId];
            $chartList.append(`
                <li class="chart-item">
                    <span>${chart.name}</span>
                    <div class="chart-actions">
                        <button class="btn btn-secondary chart-toggle-btn remove" 
                                data-metric-id="${metricId}" 
                                data-chart-name="${chart.name}">
                            <i class="fas fa-trash"></i> Remove
                        </button>
                    </div>
                </li>
            `);
        });
        hasCharts = true;
    }
    
    $chartListContainer.show();
    updateViewButtonText(dashboardId);
}

function updateViewButtonText(dashboardId) {
    const $viewButtonText = $('#view-charts-text');
    if (dashboardId && hasCharts) {
        $viewButtonText.text('View Dashboard');
    } else {
        $viewButtonText.text('Add Charts');
    }
}

function createNewDashboard() {
    const input = $('#dashboard-name');
    const dashboardName = input.val().trim();

    if (!dashboardName) {
        input.addClass('is-invalid');
        showError("Dashboard name is required");
        return;
    }

    if (Object.values(dashboards).some(d => d.name.toLowerCase() === dashboardName.toLowerCase())) {
        input.addClass('is-invalid');
        showError("A dashboard with this name already exists");
        return;
    }

    input.removeClass('is-invalid');
    $('#create-btn').prop('disabled', true).html('<i class="fas fa-spinner fa-spin"></i> Creating...');

    const dashboardId = 'dashboard-' + Date.now();
    const newDashboard = {
        id: dashboardId,
        name: dashboardName,
        chartIds: "[]",
        createdAt: new Date().toISOString()
    };

    saveDashboardToDatabase(newDashboard).then(() => {
        dashboards[dashboardId] = newDashboard;
        input.val('');
        updateDashboardDropdown();
        
        // Switch to the select tab and set the new dashboard as selected
        $('.tab-button').removeClass('active');
        $('.tab-content').removeClass('active').hide();
        $('[data-tab="select"]').addClass('active');
        $('#select-tab').addClass('active').show();
        $('#dashboard-select').val(dashboardId).trigger('change');
        
        // Directly redirect to DashboardView
        window.location.href = base_url + "/healthdashboard/DashboardView?dashboardId=" + encodeURIComponent(dashboardId);
    }).catch(error => {
        showError("Failed to create dashboard: " + error.message);
    }).finally(() => {
        $('#create-btn').prop('disabled', false).html('<i class="fas fa-plus"></i> Create Dashboard');
    });
}

function addChartToDashboard(metricId, chartName) {
    $.ajax({
        url: getContextPath() + "/admin/addChartToDashboard",
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({ 
            dashboardId: currentDashboardId, 
            metricId: metricId,
            chartName: chartName
        }),
        beforeSend: function() {
            $('#view-charts-btn').prop('disabled', true).html('<i class="fas fa-spinner fa-spin"></i> Adding...');
        },
        success: function(response) {
            if (response.success) {
                dashboards[currentDashboardId].charts = dashboards[currentDashboardId].charts || {};
                dashboards[currentDashboardId].charts[metricId] = { name: chartName };
                updateChartList(currentDashboardId);
                Swal.fire({
                    title: "Success!",
                    text: `Chart "${chartName}" added successfully`,
                    icon: "success",
                    confirmButtonText: "OK"
                });
            } else {
                showError(response.message || "Failed to add chart");
            }
        },
        error: function(xhr) {
            showError("Failed to add chart: " + xhr.statusText);
        },
        complete: function() {
            $('#view-charts-btn').prop('disabled', false);
            updateViewButtonText(currentDashboardId);
        }
    });
}

function removeChartFromDashboard(metricId, chartName) {
//    Swal.fire({
//        title: "Remove Chart?",
//        text: `Are you sure you want to remove "${chartName}" from this dashboard?`,
//        icon: "warning",
//        showCancelButton: true,
//        confirmButtonText: "Yes, remove it",
//        cancelButtonText: "Cancel"
//    }).then((result) => {
        if (true) {
            $.ajax({
                url: getContextPath() + "/admin/deleteDashboardMetric",
                type: 'POST',
                contentType: 'application/json',
                data: JSON.stringify({ 
                    dashboardId: currentDashboardId, 
                    metricId: metricId 
                }),
                beforeSend: function() {
                    $('#chart-list-container').find(`button[data-metric-id="${metricId}"]`)
                        .prop('disabled', true)
                        .html('<i class="fas fa-spinner fa-spin"></i> Removing...');
                },
                success: function(response) {
                    if (response.success) {
                        delete dashboards[currentDashboardId].charts[metricId];
                        updateChartList(currentDashboardId);
                        
                        Swal.fire({
                            title: "Removed!",
                            text: "The chart has been removed from the dashboard.",
                            icon: "success",
                            confirmButtonText: "OK"
                        });
                    } else {
                        showError(response.message || "Failed to remove chart");
                    }
                },
                error: function(xhr) {
                    showError("Failed to remove chart: " + xhr.statusText);
                },
                complete: function() {
                    $('#chart-list-container').find(`button[data-metric-id="${metricId}"]`)
                        .prop('disabled', false)
                        .html('<i class="fas fa-trash"></i> Remove');
                    updateViewButtonText(currentDashboardId);
                }
            });
        }
   // });
}

function saveDashboardToDatabase(dashboard) {
    return new Promise((resolve, reject) => {
        $.ajax({
            url: getContextPath() + "/admin/saveDashboard",
            type: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(dashboard),
            success: function(response) {
                if (response.success) {
                    resolve(response);
                } else {
                    reject(new Error(response.message || "Failed to save dashboard"));
                }
            },
            error: function(xhr) {
                reject(new Error("Server error: " + xhr.statusText));
            }
        });
    });
}

function showError(message) {
	var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

swal({
    background: '#191c24',
    title: "Warning",
    text: message ,
    type: "warning",
    width: 300,
    buttons: false,
    allowOutsideClick: false,
    preConfirm: function() {
        window.location.href = base_url + "/healthdashboard/createdynamicdashboard";
    }
});

}

function getContextPath() {
    return base_url;
}