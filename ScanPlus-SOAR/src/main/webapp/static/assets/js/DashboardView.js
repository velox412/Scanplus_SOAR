var charts = {};
var l = window.location;
var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
var currentDashboardId = null;
var lastTime = '24h';
var sidebarVisible = false;
var lastValidMetricConfig = null;
var currentDashboard = null;

const categoryFields = {
    authentication: [
        { value: "logtarget", label: "Log Target" },
        { value: "winlog.event_data.User", label: "User" },
        { value: "winlog.event_data.LogonType", label: "Logon Type" },
        { value: "winlog.event_data.AuthenticationPackageName", label: "Authentication Package" },
        { value: "winlog.event_data.LogonId", label: "Logon ID" },
        { value: "winlog.event_data.TargetUserName", label: "Target User Name" },
        { value: "winlog.logon.id", label: "Logon ID" },
        { value: "winlog.event_data.AccountName", label: "Account Name" },
        { value: "winlog.event_data.AuditPolicyChanges", label: "Audit Policy Changes" },
        { value: "user.effective.name", label: "Effective User Name" },
        { value: "winlog.user.name", label: "User Name" },
        { value: "winlog.user.domain", label: "User Domain" },
        { value: "winlog.user.type", label: "User Type" },
        { value: "is_unusual_login", label: "Is Unusual Login" }
    ],
    network: [
        { value: "source.ip", label: "Source IP" },
        { value: "destination.ip", label: "Destination IP" },
        { value: "network.protocol", label: "Network Protocol" },
        { value: "client.port", label: "Client Port" },
        { value: "destination.port", label: "Destination Port" },
        { value: "suricata.eve.event_type", label: "Suricata Event Type" },
        { value: "http.request.method", label: "HTTP Request Method" },
        { value: "dns.question.name", label: "DNS Question Name" },
        { value: "host.ip", label: "Host IP" },
        { value: "host.mac", label: "Host MAC" },
        { value: "logger_ip", label: "Logger IP" }
    ],
    system: [
        { value: "process.name", label: "Process Name" },
        { value: "process.executable", label: "Process Executable" },
        { value: "process.pid", label: "Process ID" },
        { value: "process.parent.pid", label: "Parent Process ID" },
        { value: "process.command_line", label: "Command Line" },
        { value: "system.process.cpu.total.pct", label: "CPU Usage" },
        { value: "process.working_directory", label: "Working Directory" },
        { value: "process.code_signature.valid", label: "Code Signature Valid" },
        { value: "host.hostname", label: "Host Name" },
        { value: "host.os.name", label: "OS Name" },
        { value: "host.os.version", label: "OS Version" },
        { value: "host.architecture", label: "Host Architecture" },
        { value: "winlog.event_data.Image", label: "Image" },
        { value: "winlog.process.pid", label: "Winlog Process ID" }
    ],
    file: [
        { value: "file.path", label: "File Path" },
        { value: "file.hash.sha256", label: "File SHA-256" },
        { value: "file.code_signature.valid", label: "File Code Signature Valid" },
        { value: "file.mime_type", label: "File MIME Type" },
        { value: "file.elf.architecture", label: "ELF Architecture" },
        { value: "file.x509.subject", label: "X.509 Subject" },
        { value: "threat.indicator.file.hash.md5", label: "Threat File MD5" },
        { value: "winlog.event_data.TargetFilename", label: "Target Filename" },
        { value: "winlog.event_data.Hashes", label: "File Hashes" }
    ],
    threat: [
        { value: "threat.indicator.type", label: "Threat Indicator Type" },
        { value: "threat.indicator.ip", label: "Threat Indicator IP" },
        { value: "threat.indicator.file.hash.sha256", label: "Threat File SHA-256" },
        { value: "kibana.alert.rule.name", label: "Alert Rule Name" },
        { value: "kibana.alert.severity", label: "Alert Severity" },
        { value: "cve.id", label: "CVE ID" },
        { value: "vulnerability.severity", label: "Vulnerability Severity" },
        { value: "suricata.eve.alert.signature_id", label: "Suricata Alert Signature ID" },
        { value: "kibana.alert.reason", label: "Alert Reason" },
        { value: "threat.technique.name", label: "Threat Technique Name" },
        { value: "TIP.Source", label: "TIP Source" },
        { value: "TIP.Indicator", label: "TIP Indicator" },
        { value: "TIP.Score", label: "TIP Score" },
        { value: "event.action", label: "Event Action" },
        { value: "event.kind", label: "Event Kind" },
        { value: "event.code", label: "Event Code" },
        { value: "threat.hash", label: "Threat Hash" },
        { value: "threat.domain", label: "Threat Domain" },
        { value: "threat.ip", label: "Threat IP" },
        { value: "description", label: "Description" }
    ]
};

// PDF Export Functions with Logo
function exportToPDF() {
    const exportBtn = document.getElementById('exportPdfBtn');
    const originalText = exportBtn.innerHTML;
    
    // Show loading state
    exportBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating PDF...';
    exportBtn.disabled = true;

    try {
        if (!currentDashboard || !currentDashboard.charts || Object.keys(currentDashboard.charts).length === 0) {
            showError("No charts available to export");
            resetExportButton(exportBtn, originalText);
            return;
        }

        // Create PDF
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');
        
        // Add header with logo
        addPDFHeader(pdf);
        
        let currentY = 40; // Start after header
        
        // Collect all chart data first
        const chartDataPromises = Object.keys(currentDashboard.charts).map(metricId => {
            return fetchChartDataForPDF(metricId, currentDashboard.charts[metricId]);
        });

        // Wait for all chart data to be fetched
        Promise.all(chartDataPromises)
            .then(chartDataArray => {
                // Filter out failed requests
                const validChartData = chartDataArray.filter(data => data && data.data);
                
                if (validChartData.length === 0) {
                    showError("No chart data available to export");
                    resetExportButton(exportBtn, originalText);
                    return;
                }

                validChartData.forEach((chartData, index) => {
                    if (chartData && chartData.data) {
                        // Check if we need a new page
                        if (currentY > 250) {
                            pdf.addPage();
                            currentY = 20;
                            // Add header with logo on new page
                            addPDFHeader(pdf);
                            currentY = 40;
                        }
                        
                        // Add chart table section using manual table creation
                        currentY = addChartTableToPDFManual(pdf, chartData, currentY);
                        
                        // Add some space between tables
                        currentY += 10;
                    }
                });

                // Generate filename with timestamp
                const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
                const dashboardName = document.getElementById('dashboardTitle').textContent.replace(/\s+/g, '_');
                const filename = `Dashboard_Report_${dashboardName}_${timestamp}.pdf`;

                // Save PDF
                pdf.save(filename);
                
                // Show success message
                Swal.fire({
                    background: '#191c24',
                    title: "PDF Exported",
                    text: `Dashboard data exported successfully as ${filename}`,
                    icon: "success",
                    width: 300,
                    allowOutsideClick: false,
                    timer: 2000
                });

            })
            .catch(error => {
                console.error('Error fetching chart data:', error);
                showError("Failed to fetch chart data for PDF: " + error.message);
            })
            .finally(() => {
                resetExportButton(exportBtn, originalText);
            });

    } catch (error) {
        console.error('PDF export error:', error);
        showError("Failed to export PDF: " + error.message);
        resetExportButton(exportBtn, originalText);
    }
}

function addPDFHeader(pdf) {
    // Add logo at top right corner
    const logoUrl = getContextPath() + '/resources/img/veloxlogo.png';
    
    // Create a temporary image element to get dimensions
    const img = new Image();
    img.src = logoUrl;
    
    // Add logo (40x15 mm at top right)
    pdf.addImage(logoUrl, 'PNG', 150, 10, 40, 15);
    
    // Add title
    pdf.setFontSize(20);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(40, 40, 40);
    pdf.text('Dashboard Report', 20, 20);
    
    // Add subtitle
    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(100, 100, 100);
    pdf.text(document.getElementById('dashboardTitle').textContent, 20, 27);
    
    // Add metadata
    pdf.setFontSize(10);
    pdf.text(`Generated on: ${new Date().toLocaleString()}`, 20, 34);
    
    const timeRangeText = document.getElementById('timeRangeSelect').options[document.getElementById('timeRangeSelect').selectedIndex].text;
    pdf.text(`Time Range: ${timeRangeText}`, 20, 39);
    
    // Add line separator
    pdf.setDrawColor(78, 115, 255);
    pdf.setLineWidth(0.5);
    pdf.line(20, 42, 190, 42);
}

function fetchChartDataForPDF(metricId, metricConfig) {
    return new Promise((resolve, reject) => {
        const dateRange = getDateRangeFromSelection(lastTime);
        const requestData = {
            chartType: metricConfig.chartType,
            dateRange: dateRange,
            time: lastTime,
            topRecords: metricConfig.topRecords,
            field: metricConfig.field
        };

        if (metricConfig.chartType !== 'pie' && metricConfig.chartType !== 'doughnut') {
            requestData.xAxis = metricConfig.xAxis;
            requestData.yAxis = metricConfig.yAxis;
        }

        $.ajax({
            url: getContextPath() + "/dashboard/generateChart",
            type: 'POST',
            data: requestData,
            success: function(response) {
                if (response.success && response.data) {
                    resolve({
                        metricId: metricId,
                        metricConfig: metricConfig,
                        data: response.data,
                        chartName: metricConfig.name || 'Chart'
                    });
                } else {
                    // Resolve with null instead of rejecting to continue with other charts
                    resolve(null);
                }
            },
            error: function(xhr, status, error) {
                // Resolve with null instead of rejecting to continue with other charts
                resolve(null);
            }
        });
    });
}

function addChartTableToPDFManual(pdf, chartData, startY) {
    const { metricConfig, data, chartName } = chartData;
    
    // Add chart title
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(40, 40, 40);
    pdf.text(chartName, 20, startY);
    
    // Add chart metadata
    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(100, 100, 100);
    
    let currentY = startY + 5;
    pdf.text(`Chart Type: ${metricConfig.chartType.toUpperCase()}`, 20, currentY);
    pdf.text(`Field: ${getFieldLabel(metricConfig.field, metricConfig.category)}`, 100, currentY);
    
    currentY += 4;
    if (metricConfig.yAxis) {
        pdf.text(`Aggregation: ${metricConfig.yAxis}`, 20, currentY);
    }
    pdf.text(`Top Records: ${metricConfig.topRecords}`, 100, currentY);
    
    currentY += 8;
    
    // Prepare table data
    const tableData = prepareTableData(data, metricConfig);
    
    // Draw table header
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(255, 255, 255);
    
    // Header background
    pdf.setFillColor(78, 115, 255);
    pdf.rect(20, currentY, 170, 8, 'F');
    
    // Header text
    const colWidth = 170 / tableData.headers.length;
    tableData.headers.forEach((header, index) => {
        pdf.text(header, 20 + (index * colWidth) + 2, currentY + 6);
    });
    
    currentY += 8;
    
    // Draw table rows
    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'normal');
    
    tableData.rows.forEach((row, rowIndex) => {
        // Check if we need a new page
        if (currentY > 270) {
            pdf.addPage();
            currentY = 20;
            // Add header with logo on new page
            addPDFHeader(pdf);
            currentY = 40;
            
            // Redraw header for the table
            pdf.setFontSize(10);
            pdf.setFont('helvetica', 'bold');
            pdf.setTextColor(255, 255, 255);
            pdf.setFillColor(78, 115, 255);
            pdf.rect(20, currentY, 170, 8, 'F');
            
            tableData.headers.forEach((header, index) => {
                pdf.text(header, 20 + (index * colWidth) + 2, currentY + 6);
            });
            currentY += 8;
            
            pdf.setFontSize(9);
            pdf.setFont('helvetica', 'normal');
        }
        
        // Alternate row background
        if (rowIndex % 2 === 0) {
            pdf.setFillColor(245, 245, 245);
            pdf.rect(20, currentY, 170, 8, 'F');
        }
        
        // Row text
        pdf.setTextColor(0, 0, 0);
        row.forEach((cell, cellIndex) => {
            pdf.text(cell.toString(), 20 + (cellIndex * colWidth) + 2, currentY + 6);
        });
        
        // Draw grid lines
        pdf.setDrawColor(200, 200, 200);
        pdf.line(20, currentY, 190, currentY); // top
        pdf.line(20, currentY + 8, 190, currentY + 8); // bottom
        
        tableData.headers.forEach((_, cellIndex) => {
            pdf.line(20 + (cellIndex * colWidth), currentY, 20 + (cellIndex * colWidth), currentY + 8);
        });
        
        currentY += 8;
    });
    
    // Draw final bottom line
    pdf.line(20, currentY, 190, currentY);
    
    return currentY;
}

function prepareTableData(chartData, metricConfig) {
    const headers = [];
    const rows = [];
    
    // Determine headers based on chart type and data structure
    if (metricConfig.chartType === 'pie' || metricConfig.chartType === 'doughnut') {
        headers.push('Category', 'Count', 'Percentage');
        
        const total = chartData.data.reduce((sum, value) => sum + value, 0);
        
        if (chartData.labels && chartData.data) {
            chartData.labels.forEach((label, index) => {
                const value = chartData.data[index];
                const percentage = total > 0 ? ((value / total) * 100).toFixed(2) + '%' : '0%';
                rows.push([label, value.toString(), percentage]);
            });
            
            // Add total row
            if (rows.length > 0) {
                rows.push(['TOTAL', total.toString(), '100%']);
            }
        }
        
    } else if (metricConfig.chartType === 'line' || metricConfig.chartType === 'bar' || 
               metricConfig.chartType === 'area' || metricConfig.chartType === 'radar') {
        
        if (metricConfig.yAxis) {
            headers.push('Category', metricConfig.yAxis.toUpperCase());
        } else {
            headers.push('Category', 'Value');
        }
        
        if (chartData.labels && chartData.data) {
            chartData.labels.forEach((label, index) => {
                const value = chartData.data[index];
                rows.push([label, value.toString()]);
            });
        }
    }
    
    // If no data, add a message
    if (rows.length === 0) {
        headers.push('Message');
        rows.push(['No data available for this chart']);
    }
    
    return { headers, rows };
}

function getFieldLabel(fieldValue, category) {
    if (categoryFields[category]) {
        const field = categoryFields[category].find(f => f.value === fieldValue);
        return field ? field.label : fieldValue;
    }
    return fieldValue;
}

function resetExportButton(button, originalText) {
    button.innerHTML = originalText;
    button.disabled = false;
}

// Main Functions
$(document).ready(function() {
    loadDashboard();
    $(window).on('resize', handleResize);
    $('#timeRangeSelect').on('change', handleTimeRangeChange);
    setupEventListeners();
    setupMetricSelection();
    
    // Add PDF export event listener
    $('#exportPdfBtn').on('click', exportToPDF);
});

function setupEventListeners() {
    $('#toggle-sidebar-btn').click(function(e) {
        e.preventDefault();
        toggleSidebar();
    });

    $(document).on('click', '.add-to-dashboard-btn', function() {
        addSelectedMetric();
    });

    $(document).on('click', '.cancel-metric-btn', function() {
        const $metricItem = $(this).closest('.metric-item');
        $metricItem.removeClass('selected has-chart-type complete');
        $metricItem.find('.metric-options').hide();
        $metricItem.find('.chart-name-input').val('');
        $metricItem.find('.field-select').val('');
        $metricItem.find('.chart-type-select').val('');
        $metricItem.find('.y-axis-select').val('');
        $metricItem.find('.top-records-select').val('5');
        $metricItem.find('.size-option').removeClass('selected');
        $metricItem.find('.size-option[data-size="3"]').addClass('selected');
        updateMetricSelectionState($metricItem);
    });
}

function toggleSidebar(show) {
    if (typeof show === 'undefined') {
        show = !sidebarVisible;
    }

    if (show) {
        $('.metrics-sidebar').removeClass('hidden');
        $('#toggle-sidebar-btn').html('<i class="fas fa-bars sidebar-toggle-icon"></i> Hide Sidebar');
    } else {
        $('.metrics-sidebar').addClass('hidden');
        $('#toggle-sidebar-btn').html('<i class="fas fa-bars sidebar-toggle-icon"></i> Show Sidebar');
    }

    sidebarVisible = show;
    handleResize();
}

function setupMetricSelection() {
    $('.metric-item').each(function() {
        const $metricItem = $(this);
        const category = $metricItem.data('category');
        const $fieldSelect = $metricItem.find('.field-select');

        if (categoryFields[category]) {
            $fieldSelect.empty();
            $fieldSelect.append('<option value="">Select Field</option>');
            categoryFields[category].forEach(field => {
                $fieldSelect.append(`<option value="${field.value}">${field.label}</option>`);
            });
        }
    });

    $('.metric-item').on('click', function(e) {
        if ($(e.target).is('select') || $(e.target).closest('select').length ||
            $(e.target).is('.size-option') || $(e.target).closest('.size-option').length ||
            $(e.target).is('.add-to-dashboard-btn') || $(e.target).closest('.add-to-dashboard-btn').length ||
            $(e.target).is('.cancel-metric-btn') || $(e.target).closest('.cancel-metric-btn').length ||
            $(e.target).is('input') || $(e.target).closest('input').length) {
            return;
        }

        const $metricItem = $(this);
        const isSelected = $metricItem.hasClass('selected');

        if (!isSelected) {
            $('.metric-options').hide();
            $('.metric-item').removeClass('selected');
            $metricItem.addClass('selected');
            $metricItem.find('.metric-options').show();
        } else {
            $metricItem.removeClass('selected');
            $metricItem.find('.metric-options').hide();
        }

        updateMetricSelectionState($metricItem);
    });

    $(document).on('change', '.field-select, .chart-name-input', function() {
        const $metricItem = $(this).closest('.metric-item');
        updateMetricSelectionState($metricItem);
    });

    $(document).on('change', '.chart-type-select', function() {
        const $metricItem = $(this).closest('.metric-item');
        const chartType = $(this).val();

        if (chartType === 'pie' || chartType === 'doughnut') {
            $metricItem.find('.xy-axis-selection').hide();
        } else {
            $metricItem.find('.xy-axis-selection').show();
        }

        updateMetricSelectionState($metricItem);
    });

    $(document).on('change', '.y-axis-select, .top-records-select', function() {
        const $metricItem = $(this).closest('.metric-item');
        updateMetricSelectionState($metricItem);
    });

    $(document).on('click', '.size-option', function() {
        $(this).siblings().removeClass('selected');
        $(this).addClass('selected');
        const $metricItem = $(this).closest('.metric-item');
        updateMetricSelectionState($metricItem);
    });
}

function updateMetricSelectionState($metricItem) {
    const chartName = $metricItem.find('.chart-name-input').val().trim();
    const chartType = $metricItem.find('.chart-type-select').val();
    const field = $metricItem.find('.field-select').val();
    const yAxis = $metricItem.find('.y-axis-select').val();
    const topRecords = $metricItem.find('.top-records-select').val();
    const size = $metricItem.find('.size-option.selected').data('size');

    const isValid = chartName && chartType && field && topRecords && size && (
        (chartType === 'pie' || chartType === 'doughnut') ||
        (chartType !== 'pie' && chartType !== 'doughnut' && yAxis)
    );

    if (isValid) {
        $metricItem.addClass('has-chart-type complete').removeClass('incomplete');
        $metricItem.find('.add-to-dashboard-btn').prop('disabled', false);
        lastValidMetricConfig = {
            $metricItem,
            category: $metricItem.data('category'),
            chartName,
            chartType,
            field,
            yAxis,
            topRecords,
            size
        };
    } else {
        $metricItem.addClass('incomplete').removeClass('has-chart-type complete');
        $metricItem.find('.add-to-dashboard-btn').prop('disabled', true);
        lastValidMetricConfig = null;
    }
}

function addSelectedMetric() {
    if (!currentDashboardId) {
        showError("No dashboard selected. Please select a dashboard first.");
        return;
    }

    if (!lastValidMetricConfig) {
        showError("Please configure a metric first - check all options are selected.");
        return;
    }

    const { $metricItem, category, chartName, chartType, field, yAxis, topRecords, size } = lastValidMetricConfig;

    // Check for duplicate chart name
    if (currentDashboard && currentDashboard.charts && Object.values(currentDashboard.charts).some(chart => chart.name && chart.name.toLowerCase() === chartName.toLowerCase())) {
        $metricItem.find('.chart-name-input').addClass('is-invalid');
        showError("Chart name already exists in this dashboard.");
        return;
    }

    const chartConfig = {
        dashboardId: currentDashboardId,
        chartName: chartName,
        category: category,
        chartType: chartType === 'area' ? 'line' : chartType,
        field: field,
        xAxis: (chartType === 'pie' || chartType === 'doughnut') ? null : field,
        yAxis: (chartType === 'pie' || chartType === 'doughnut') ? null : yAxis,
        topRecords: topRecords,
        size: size,
        createdAt: new Date().toISOString(),
        fill: chartType === 'area' ? true : undefined,
        timeRange: lastTime
    };

    $.ajax({
        url: getContextPath() + "/admin/saveChart1",
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(chartConfig),
        success: function(response) {
            if (response.success) {
                // Add chart to currentDashboard
                const metricId = 'metric-' + Date.now();
                if (!currentDashboard.charts) {
                    currentDashboard.charts = {};
                }
                currentDashboard.charts[metricId] = {
                    category: category,
                    chartType: chartType,
                    name: chartName,
                    field: field,
                    xAxis: chartConfig.xAxis,
                    yAxis: chartConfig.yAxis,
                    topRecords: topRecords,
                    size: size,
                    timeRange: lastTime
                };

                // Clear and regenerate charts
                $('#dashboardContainer').empty();
                generateAllCharts(currentDashboard);
                initializeSortable();

                // Reset form
                $metricItem.removeClass('selected has-chart-type complete');
                $metricItem.find('.metric-options').hide();
                $metricItem.find('.chart-name-input').val('');
                $metricItem.find('.field-select').val('');
                $metricItem.find('.chart-type-select').val('');
                $metricItem.find('.y-axis-select').val('');
                $metricItem.find('.top-records-select').val('5');
                $metricItem.find('.size-option').removeClass('selected');
                $metricItem.find('.size-option[data-size="3"]').addClass('selected');
                lastValidMetricConfig = null;
                toggleSidebar(false);
            } else {
                $metricItem.find('.chart-name-input').addClass('is-invalid');
                showError(response.message || "Failed to save chart.");
            }
        },
        error: function(xhr) {
            showError("Failed to save chart: " + xhr.statusText);
        }
    });
}

function saveChartOrder() {
    if (!currentDashboardId) {
        console.error("[saveChartOrder] No dashboard ID available");
        return;
    }

    const chartOrder = [];
    $('#dashboardContainer .chart-item').each(function() {
        const metricId = $(this).data('metric');
        chartOrder.push(metricId);
    });

    $.ajax({
        url: getContextPath() + "/admin/getDashboards",
        type: 'GET',
        success: function(response) {
            if (response.success && response.data) {
                const dashboard = response.data.find(d => d.id === currentDashboardId);
                if (dashboard) {
                    const chartIds = chartOrder.map(metricId => parseInt(metricId.replace('metric-', '')));
                    const updatedDashboard = {
                        id: dashboard.id,
                        name: dashboard.name,
                        createdAt: dashboard.createdAt,
                        charts: dashboard.charts,
                        chartIds: JSON.stringify(chartIds)
                    };

                    $.ajax({
                        url: getContextPath() + "/admin/saveDashboard",
                        type: 'POST',
                        contentType: 'application/json',
                        data: JSON.stringify(updatedDashboard),
                        success: function(saveResponse) {
                            if (saveResponse.success) {
                                console.log("[saveChartOrder] Chart order saved successfully");
                            } else {
                                showError("Failed to save chart order: " + (saveResponse.message || "Unknown error"));
                            }
                        },
                        error: function(xhr) {
                            console.error("[saveChartOrder] Failed to save chart order:", xhr.statusText);
                            showError("Failed to save chart order: " + xhr.statusText);
                        }
                    });
                }
            }
        },
        error: function(xhr) {
            console.error("[saveChartOrder] Failed to fetch dashboard:", xhr.statusText);
            showError("Failed to fetch dashboard for reordering: " + xhr.statusText);
        }
    });
}

function handleTimeRangeChange() {
    lastTime = $('#timeRangeSelect').val();
    $.ajax({
        url: getContextPath() + "/admin/getDashboards",
        type: 'GET',
        success: function(response) {
            if (response.success && response.data) {
                const dashboard = response.data.find(d => d.id === currentDashboardId);
                if (dashboard) {
                    currentDashboard = dashboard;
                    $('#dashboardContainer').empty();
                    generateAllCharts(dashboard);
                } else {
                    showError("Dashboard not found");
                    showEmptyDashboard();
                }
            } else {
                showError("No dashboards found");
                showEmptyDashboard();
            }
        },
        error: function(xhr) {
            console.error("[handleTimeRangeChange] Failed to load dashboard:", xhr.statusText);
            showError("Failed to load dashboard: " + xhr.statusText);
        }
    });
}

function handleResize() {
    Object.keys(charts).forEach(function(metricId) {
        if (charts[metricId]) {
            charts[metricId].resize();
        }
    });
}

function loadDashboard() {
    const urlParams = new URLSearchParams(window.location.search);
    currentDashboardId = urlParams.get('dashboardId');

    if (!currentDashboardId) {
        showError("No dashboard ID provided");
        showEmptyDashboard();
        return;
    }

    $.ajax({
        url: getContextPath() + "/admin/getDashboards",
        type: 'GET',
        success: function(response) {
            if (response.success && response.data) {
                const dashboard = response.data.find(d => d.id === currentDashboardId);
                if (dashboard) {
                    currentDashboard = dashboard;
                    $('#dashboardTitle').text(dashboard.name);
                    if (!dashboard.charts || Object.keys(dashboard.charts).length === 0) {
                        showEmptyDashboard();
                        return;
                    }
                    $('#dashboardContainer').empty();
                    generateAllCharts(dashboard);
                    initializeSortable();
                    setTimeout(handleResize, 100);
                } else {
                    showError("Dashboard not found");
                    showEmptyDashboard();
                }
            } else {
                showError("No dashboards found");
                showEmptyDashboard();
            }
        },
        error: function(xhr) {
            console.error("[loadDashboard] Failed to load dashboard:", xhr.statusText);
            showError("Failed to load dashboard: " + xhr.statusText);
            showEmptyDashboard();
        }
    });
}

function initializeSortable() {
    new Sortable(document.getElementById('dashboardContainer'), {
        animation: 150,
        ghostClass: 'sortable-ghost',
        chosenClass: 'sortable-chosen',
        dragClass: 'sortable-drag',
        handle: '.chart-header',
        onEnd: function(evt) {
            saveChartOrder();
        }
    });
}

function generateAllCharts(dashboard) {
    $('#dashboardContainer').prepend('<p class="chart-loading"><i class="fa fa-spinner fa-spin"></i> Generating dashboard...</p>');
    const chartPromises = [];

    Object.keys(dashboard.charts).forEach(metricId => {
        const metric = dashboard.charts[metricId];
        const dateRange = lastTime === 'custom'
            ? (metric.customFrom + ' - ' + metric.customTo)
            : getDateRangeFromSelection(lastTime);

        chartPromises.push(generateChart(
            metricId,
            metric.chartType,
            metric.xAxis,
            metric.yAxis,
            metric.field,
            metric.topRecords,
            dateRange,
            metric.size,
            metric.name
        ));
    });

    $.when.apply($, chartPromises).always(function() {
        $('.chart-loading').remove();
        if ($('#dashboardContainer').children().length === 0) {
            showEmptyDashboard();
        }
        setTimeout(handleResize, 100);
    });
}

function getDateRangeFromSelection(timeRange) {
    var today = new Date();
    var dateFormat = 'YYYY-MM-DD';

    switch(timeRange) {
        case '24h':
            var yesterday = new Date(today);
            yesterday.setDate(yesterday.getDate() - 1);
            return formatDate(yesterday) + ' - ' + formatDate(today);
        case '7d':
            var lastWeek = new Date(today);
            lastWeek.setDate(lastWeek.getDate() - 7);
            return formatDate(lastWeek) + ' - ' + formatDate(today);
        case '30d':
            var lastMonth = new Date(today);
            lastMonth.setDate(lastMonth.getDate() - 30);
            return formatDate(lastMonth) + ' - ' + formatDate(today);
        case 'custom':
            return $('#from-date').val() + ' - ' + $('#to-date').val();
        default:
            var defaultStart = new Date(today);
            defaultStart.setDate(defaultStart.getDate() - 1);
            return formatDate(defaultStart) + ' - ' + formatDate(today);
    }
}

function formatDate(date) {
    var year = date.getFullYear();
    var month = (date.getMonth() + 1).toString().padStart(2, '0');
    var day = date.getDate().toString().padStart(2, '0');
    return year + '-' + month + '-' + day;
}

function generateChart(metricId, chartType, xAxis, yAxis, field, topRecords, dateRange, size, chartName) {
    var deferred = $.Deferred();
    var requestData = {
        chartType: chartType,
        dateRange: dateRange,
        time: lastTime,
        topRecords: topRecords,
        field: field
    };

    if (chartType !== 'pie' && chartType !== 'doughnut') {
        requestData.xAxis = xAxis;
        requestData.yAxis = yAxis;
    }

    var serviceUrl = getContextPath() + "/dashboard/generateChart";

    $.ajax({
        url: serviceUrl,
        type: 'POST',
        data: requestData,
        success: function(response) {
            if (response.success && response.data) {
                renderChart(metricId, response.data, chartType, size, chartName);
                deferred.resolve();
            } else {
                deferred.reject(response.message || "Unknown error occurred");
            }
        },
        error: function(xhr, status, error) {
            deferred.reject("Network error: " + error);
        }
    });

    return deferred.promise();
}

function renderChart(metricId, chartData, chartType, size, chartName) {
    if (charts[metricId]) {
        removeChart(metricId);
    }

    var chartTitle = chartName || 'Chart';
    var sizeClass = 'size-' + (size || 6);

    var chartContainer = $(`
        <div class="chart-item ${sizeClass}" id="chart-${metricId}" data-metric="${metricId}">
            <div class="chart-header">
           <h3 class="chart-title">${chartTitle}</h3>
                <div class="chart-controls">
                    <div class="chart-badge">${chartType.toUpperCase()}</div>
                    <button class="chart-btn chart-refresh" data-metric="${metricId}"><i class="fas fa-redo-alt"></i></button>
                </div>
            </div>
            <div class="chart-canvas-container"><canvas></canvas></div>
            <div class="chart-footer"><small style="font-size: 12px; color: #aaa;">Last updated: ${new Date().toLocaleString()}</small></div>
        </div>
    `);

    $('#dashboardContainer').append(chartContainer);
    setupChartEventListeners(chartContainer, metricId);
    createChartInstance(chartContainer, metricId, chartData, chartType);
}

function createChartInstance(container, metricId, chartData, chartType) {
    var ctx = container.find('canvas')[0].getContext('2d');
    var existingChart = Chart.getChart(ctx);
    if (existingChart) {
        existingChart.destroy();
    }

    var chartConfig = {
        type: chartType === 'area' ? 'line' : chartType,
        data: {
            labels: chartData.labels || [],
            datasets: [{
                label: chartData.title || metricId,
                data: chartData.data || [],
                backgroundColor: getBackgroundColors(chartData.data.length, chartType),
                borderColor: getBorderColors(chartData.data.length),
                borderWidth: 1,
                fill: chartType === 'area' ? true : false
            }]
        },
        options: getChartOptions(chartType, chartData.title || metricId)
    };

    charts[metricId] = new Chart(ctx, chartConfig);

    if (chartType === 'doughnut' || chartType === 'pie') {
        container.find('canvas').click(function(e) {
            var activePoints = charts[metricId].getElementsAtEvent(e);
            if (activePoints[0]) {
                var chartData = activePoints[0]['_chart'].config.data;
                var idx = activePoints[0]['_index'];
                var label = chartData.labels[idx];
                var value = chartData.datasets[0].data[idx];
                onclickInfo("impact_host", label);
            }
        });
    }
}

function onclickInfo(type, label) {
    console.log("Clicked on", type, "with label", label);
}

function getChartOptions(chartType, title) {
    var options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                enabled: true,
                mode: 'index',
                intersect: false,
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                titleColor: '#4e73ff',
                bodyColor: '#fff',
                borderColor: '#4e73ff',
                borderWidth: 1
            }
        },
        animation: {
            duration: 1000,
            easing: 'easeOutQuart'
        }
    };

    if (chartType === 'pie' || chartType === 'doughnut') {
        options.plugins.title = {
            display: true,
            text: title,
            color: '#fff',
            font: { size: 16, weight: 'bold' },
            padding: { top: 10, bottom: 20 }
        };
        options.cutout = chartType === 'doughnut' ? '60%' : '0%';
        options.plugins.tooltip.callbacks = {
            label: function(context) {
                var label = context.label || '';
                var value = context.raw || 0;
                var total = context.dataset.data.reduce((a, b) => a + b, 0);
                var percentage = Math.round((value / total) * 100);
                return `${label}: ${value} (${percentage}%)`;
            }
        };
    } else {
        options.scales = {
            y: {
                beginAtZero: true,
                title: { display: true, text: 'Value', color: '#fff', font: { size: 12, weight: 'bold' } },
                ticks: { color: '#fff', font: { size: 12 } },
                grid: { color: 'rgba(255, 255, 255, 0.1)', drawBorder: false }
            },
            x: {
                title: { display: true, text: 'Categories', color: '#fff', font: { size: 12, weight: 'bold' } },
                ticks: { color: '#fff', font: { size: 12 } },
                grid: { color: 'rgba(255, 255, 255, 0.1)', drawBorder: false }
            }
        };
    }

    return options;
}

function refreshChart(metricId) {
    if (!currentDashboardId || !charts[metricId]) {
        showError("Cannot refresh chart - invalid configuration");
        return;
    }

    $.ajax({
        url: getContextPath() + "/admin/getDashboards",
        type: 'GET',
        success: function(response) {
            if (response.success && response.data) {
                const dashboard = response.data.find(d => d.id === currentDashboardId);
                if (dashboard && dashboard.charts[metricId]) {
                    const metric = dashboard.charts[metricId];
                    const dateRange = lastTime === 'custom'
                        ? (metric.customFrom + ' - ' + metric.customTo)
                        : getDateRangeFromSelection(lastTime);
                    var requestData = {
                        chartType: metric.chartType,
                        dateRange: dateRange,
                        time: lastTime,
                        topRecords: metric.topRecords,
                        field: metric.field
                    };
                    if (metric.chartType !== 'pie' && metric.chartType !== 'doughnut') {
                        requestData.xAxis = metric.xAxis;
                        requestData.yAxis = metric.yAxis;
                    }
                    var serviceUrl = getContextPath() + "/dashboard/generateChart";
                    var chartContainer = $('.chart-item[data-metric="' + metricId + '"]');
                    chartContainer.find('.chart-canvas-container').prepend('<div class="chart-loading"><i class="fa fa-spinner fa-spin"></i> Refreshing...</div>');
                    $.ajax({
                        url: serviceUrl,
                        type: 'POST',
                        data: requestData,
                        success: function(response) {
                            chartContainer.find('.chart-loading').remove();
                            if (response.success && response.data) {
                                var chart = charts[metricId];
                                if (chart) {
                                    chart.data.labels = response.data.labels || [];
                                    chart.data.datasets[0].data = response.data.data || [];
                                    chart.data.datasets[0].backgroundColor = getBackgroundColors(chart.data.datasets[0].data.length, chart.config.type);
                                    chart.data.datasets[0].borderColor = getBorderColors(chart.data.datasets[0].data.length);
                                    chart.update();
                                    updateLastUpdatedTime(chartContainer);
                                }
                            } else {
                                showError("Failed to refresh chart: " + (response.message || "No data returned"));
                            }
                        },
                        error: function(xhr) {
                            chartContainer.find('.chart-loading').remove();
                            showError("Server error: " + xhr.statusText);
                        }
                    });
                }
            }
        },
        error: function(xhr) {
            showError("Failed to load dashboard for refresh: " + xhr.statusText);
        }
    });
}

function updateLastUpdatedTime(chartContainer) {
    chartContainer.find('.chart-footer small').text('Last updated: ' + new Date().toLocaleString());
}

function getBackgroundColors(count, chartType) {
    var colors = [];
    var baseColors = [
        'rgba(112, 204, 220, 255)', 'rgba(220, 38, 127, 255)',
        'rgba(149, 209, 60, 255)', 'rgba(60, 109, 240, 255)',
        'rgba(18, 163, 180, 255)', 'rgba(47, 75, 124, 255)',
        'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)',
        'rgba(0, 65, 68, 255)', 'rgba(249, 93, 106, 255)'
    ];
    for (var i = 0; i < count; i++) {
        colors.push(baseColors[i % baseColors.length]);
    }
    return colors;
}

function getBorderColors(count) {
    var colors = [];
    var baseBorderColors = [
        'rgba(112, 204, 220, 0.5)', 'rgba(220, 38, 127, 0.5)',
        'rgba(149, 209, 60, 0.5)', 'rgba(60, 109, 240, 0.5)',
        'rgba(18, 163, 180, 0.5)', 'rgba(47, 75, 124, 0.5)',
        'rgba(137, 162, 246, 0.5)', 'rgba(55, 157, 60, 0.5)',
        'rgba(0, 65, 68, 0.5)', 'rgba(249, 93, 106, 0.5)'
    ];
    for (var i = 0; i < count; i++) {
        colors.push(baseBorderColors[i % baseBorderColors.length]);
    }
    return colors;
}

function getContextPath() {
    return base_url;
}

function setupChartEventListeners(container, metricId) {
    container.find('.chart-refresh').click(function() {
        refreshChart(metricId);
    });
}

function removeChart(metricId) {
    $('.chart-item[data-metric="' + metricId + '"]').remove();
    if (charts[metricId]) {
        charts[metricId].destroy();
        delete charts[metricId];
    }
}

function showEmptyDashboard() {
    $('#dashboardContainer').html(`
        <div class="empty-dashboard">
            <i class="fas fa-chart-pie"></i>
            <h4>No widgets available</h4>
            <p>This dashboard has no widgets or could not be loaded.</p>
        </div>
    `);
}

function showError(message) {
    Swal.fire({
        background: '#191c24',
        title: "Warning",
        text: message,
        icon: "warning",
        width: 300,
        confirmButtonText: "OK",
        allowOutsideClick: false
    });
}