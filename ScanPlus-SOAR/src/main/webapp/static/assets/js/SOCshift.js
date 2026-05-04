console.log("==========================================");
console.log("SOCshift.js LOADING...");
console.log("==========================================");

$(document).ready(function() {
    console.log("✓ jQuery Ready");
    console.log("✓ SweetAlert:", typeof Swal !== 'undefined' ? 'Loaded' : 'NOT LOADED');
    
    // Initialize DataTables
    let shiftsTable = null;
    let analystsTable = null;
    
    // Get base URL helper
    function getBaseUrl() {
        var l = window.location;
        var baseUrl = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
        console.log("Base URL:", baseUrl);
        return baseUrl;
    }
    
    // Load initial data
    loadShifts();
    loadAnalystsFromTasks();
    updateStats();
    
    // ========== FILE UPLOAD ==========
    $('#uploadForm').on('submit', function(e) {
        e.preventDefault();
        
        const fileInput = $('#file')[0];
        if (!fileInput.files || fileInput.files.length === 0) {
            showError('Please select a file to upload');
            return;
        }
        
        const fileName = fileInput.files[0].name;
        const fileExtension = fileName.substring(fileName.lastIndexOf('.')).toLowerCase();
        
  
        const validExtensions = ['.pdf', '.xls', '.xlsx', '.csv', '.txt'];
        if (!validExtensions.includes(fileExtension)) {
            showError('Invalid file type. Please upload PDF, Excel, CSV, or TXT file.');
            return;
        }
        const formData = new FormData(this);
        const base_url = getBaseUrl();
        const uploadUrl = base_url + "/dashboard/uploadSOCShift";
        
        $('#result').html('<p class="text-info"><i class="fas fa-spinner fa-spin me-2"></i>Uploading ' + fileExtension.toUpperCase() + ' file...</p>');
        $('#uploadForm button[type="submit"]').prop('disabled', true);
        
        $.ajax({
            url: uploadUrl,
            type: 'POST',
            data: formData,
            contentType: false,
            processData: false,
            success: function(response) {
                console.log('Upload response:', response);
                
                if (response.toLowerCase().includes('successfully')) {
                    $('#result').html('<p class="text-success">' + response + '</p>');
                    showSuccess(response);
                    $('#file').val('');
                    setTimeout(function() {
                        refreshAllData();
                        $('#result').html('');
                    }, 1500);
                } else {
                    $('#result').html('<p class="text-warning">' + response + '</p>');
                }
                
                $('#uploadForm button[type="submit"]').prop('disabled', false);
            },
            error: function(xhr, status, error) {
                console.error('Upload error:', xhr.responseText);
                $('#result').html('<p class="text-danger">Error: ' + (xhr.responseText || error) + '</p>');
                $('#uploadForm button[type="submit"]').prop('disabled', false);
            }
        });
    });
    
    // ========== LOAD SHIFTS ==========
    function loadShifts() {
        var base_url = getBaseUrl();
        var serviceUrl = base_url + "/dashboard/all";
        
        console.log("Loading shifts from:", serviceUrl);
        
        $.ajax({
            type: 'GET',
            url: serviceUrl,
            dataType: 'json',
            success: function(response) {
                console.log('Shifts loaded:', response);
                if (response.status === 'success') {
                    populateShiftsTable(response.data);
                    initShiftsTable();
                }
            },
            error: function(xhr, status, error) {
                console.error('Error loading shifts:', error);
            }
        });
    }
    
    // ========== POPULATE SHIFTS TABLE ==========
    function populateShiftsTable(shifts) {
        console.log("Populating table with", shifts.length, "shifts");
        
        const tbody = $('#shiftsTableBody');
        tbody.empty();
        
        if (!shifts || shifts.length === 0) {
            tbody.append('<tr><td colspan="8" class="text-center">No shifts found</td></tr>');
            return;
        }
        
        shifts.forEach(function(shift) {
            const duration = calculateDuration(shift.startTime, shift.endTime);
            const statusBadge = getStatusBadge(shift.status);
            
            const row = $('<tr></tr>').attr('data-shift-id', shift.id);
            
            row.append('<td>' + (shift.employeeName || 'N/A') + '</td>');
            row.append('<td>' + formatDate(shift.shiftDate) + '</td>');
            row.append('<td>' + (shift.shiftType || 'N/A') + '</td>');
            row.append('<td>' + (shift.startTime || 'N/A') + '</td>');
            row.append('<td>' + (shift.endTime || 'N/A') + '</td>');
            row.append('<td>' + duration + '</td>');
            row.append('<td>' + statusBadge + '</td>');
            
            const actionsCell = $('<td></td>');
            
            const editBtn = $('<button></button>')
                .addClass('btn btn-sm btn-warning me-1')
                .attr('title', 'Edit')
                .attr('data-shift-id', shift.id)
                .html('<i class="fas fa-edit"></i>');
            
            const deleteBtn = $('<button></button>')
                .addClass('btn btn-sm btn-danger delete-shift-btn')
                .attr('title', 'Delete')
                .attr('data-shift-id', shift.id)
                .html('<i class="fas fa-trash"></i>');
            
            actionsCell.append(editBtn).append(deleteBtn);
            row.append(actionsCell);
            
            tbody.append(row);
        });
        
        console.log("✓ Table populated");
    }
    
    // ========== INITIALIZE SHIFTS TABLE ==========
    function initShiftsTable() {
        if (shiftsTable) {
            shiftsTable.destroy();
        }
        
        shiftsTable = $('#shiftsDetailsTable').DataTable({
            responsive: true,
            pageLength: 10,
            order: [[1, 'desc']],
            destroy: true
        });
        
        console.log("✓ DataTable initialized");
    }
    
    // ========== DELETE SHIFT ==========
    $(document).on('click', '.delete-shift-btn', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const shiftId = $(this).attr('data-shift-id');
        console.log("Delete clicked for ID:", shiftId);
        
        if (!shiftId) {
            console.error("No shift ID found!");
            return;
        }
        
        if (typeof Swal === 'undefined') {
            if (confirm('Are you sure you want to delete this shift?')) {
                executeDelete(shiftId);
            }
            return;
        }
        
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc3545',
            cancelButtonColor: '#6c757d',
            confirmButtonText: 'Yes, delete it!',
            background: '#13152a',
            color: '#fff',
            customClass: { popup: 'dark-swal' }
        }).then((result) => {
            if (result.isConfirmed) {
                executeDelete(shiftId);
            }
        });
    });
    
    // ========== EXECUTE DELETE ==========
    function executeDelete(shiftId) {
        console.log("Executing delete for ID:", shiftId);
        
        $('.delete-shift-btn').prop('disabled', true);
        
        var base_url = getBaseUrl();
        var deleteUrl = base_url + "/dashboard/delete/" + shiftId;
        
        $.ajax({
            type: 'DELETE',
            url: deleteUrl,
            dataType: 'json',
            contentType: 'application/json',
            success: function(response) {
                console.log("DELETE SUCCESS:", response);
                
                if (response.status === 'success') {
                    if (typeof Swal !== 'undefined') {
                        Swal.fire({
                            icon: 'success',
                            title: 'Deleted!',
                            text: 'Shift deleted successfully.',
                            timer: 1500,
                            showConfirmButton: false,
                            background: '#13152a',
                            color: '#fff',
                            customClass: { popup: 'dark-swal' }
                        });
                    }
                    
                    $('tr[data-shift-id="' + shiftId + '"]').fadeOut(400, function() {
                        $(this).remove();
                    });
                    
                    setTimeout(function() {
                        refreshAllData();
                    }, 500);
                } else {
                    showError(response.message || 'Failed to delete shift');
                    $('.delete-shift-btn').prop('disabled', false);
                }
            },
            error: function(xhr, status, error) {
                console.error("DELETE ERROR:", xhr.responseText);
                showError('Error deleting shift');
                $('.delete-shift-btn').prop('disabled', false);
            }
        });
    }
    
    // ========== EDIT SHIFT ==========
    $(document).on('click', '.btn-warning', function(e) {
        e.preventDefault();
        
        const shiftId = $(this).attr('data-shift-id');
        if (!shiftId) return;
        
        var base_url = getBaseUrl();
        var serviceUrl = base_url + "/dashboard/get/" + shiftId;
        
        $.ajax({
            type: 'GET',
            url: serviceUrl,
            dataType: 'json',
            success: function(response) {
                if (response.status === 'success') {
                    const shift = response.data;
                    
                    $('#employeeName').val(shift.employeeName || '');
                    
                    if (shift.shiftDate) {
                        const date = new Date(shift.shiftDate);
                        $('#shiftDate').val(date.toISOString().split('T')[0]);
                    }
                    
                    $('#shiftType').val(shift.shiftType || '');
                    $('#startTime').val(shift.startTime || '');
                    $('#endTime').val(shift.endTime || '');
                    $('#shiftStatus').val(shift.status || 'Scheduled');
                    
                    $('#shiftForm').data('shift-id', shiftId);
                    $('#addShiftModalLabel').html('<i class="fas fa-edit me-2"></i>Edit Shift');
                    $('#addShiftModal').modal('show');
                }
            },
            error: function(xhr) {
                console.error('Error loading shift:', xhr.responseText);
            }
        });
    });
    
    // ========== SAVE SHIFT ==========
    $('#saveShiftBtn').on('click', function(e) {
        e.preventDefault();
        
        const formData = {
            employeeName: $('#employeeName').val().trim(),
            shiftDate: $('#shiftDate').val(),
            shiftType: $('#shiftType').val(),
            startTime: $('#startTime').val(),
            endTime: $('#endTime').val(),
            status: $('#shiftStatus').val()
        };
        
        if (!formData.employeeName || !formData.shiftDate || !formData.shiftType) {
            showError('Please fill all required fields');
            return;
        }
        
        const shiftId = $('#shiftForm').data('shift-id');
        var base_url = getBaseUrl();
        var serviceUrl = shiftId 
            ? base_url + '/dashboard/update/' + shiftId
            : base_url + '/dashboard/save';
        
        const method = shiftId ? 'PUT' : 'POST';
        
        $('#saveShiftBtn').prop('disabled', true).text('Saving...');
        
        $.ajax({
            type: method,
            url: serviceUrl,
            contentType: 'application/json',
            data: JSON.stringify(formData),
            dataType: 'json',
            success: function(response) {
                $('#saveShiftBtn').prop('disabled', false).html('<i class="fas fa-save me-2"></i>Save Shift');
                
                if (response.status === 'success') {
                    showSuccess(response.message || 'Shift saved successfully');
                    $('#addShiftModal').modal('hide');
                    $('#shiftForm')[0].reset();
                    $('#shiftForm').removeData('shift-id');
                    
                    setTimeout(function() {
                        refreshAllData();
                    }, 500);
                } else {
                    showError(response.message || 'Failed to save shift');
                }
            },
            error: function(xhr) {
                console.error('Save error:', xhr.responseText);
                $('#saveShiftBtn').prop('disabled', false).html('<i class="fas fa-save me-2"></i>Save Shift');
                showError('Error saving shift');
            }
        });
    });
    
    // ========== LOAD ANALYSTS FROM TASK ASSIGNMENTS ==========
    function loadAnalystsFromTasks() {
        var base_url = getBaseUrl();
        var serviceUrl = base_url + "/dashboard/analysts-roster";
        
        console.log("Loading analysts from task assignments:", serviceUrl);
        
        $.ajax({
            type: 'GET',
            url: serviceUrl,
            dataType: 'json',
            success: function(response) {
                console.log('Analysts loaded:', response);
                if (response.status === 'success') {
                    populateAnalystsTable(response.data);
                    initAnalystsTable();
                } else {
                    console.error('Failed to load analysts:', response.message);
                }
            },
            error: function(xhr, status, error) {
                console.error('Error loading analysts:', error);
                showError('Failed to load analysts data');
            }
        });
    }
    
    // ========== POPULATE ANALYSTS TABLE ==========
    function populateAnalystsTable(analysts) {
        console.log("Populating analysts table with", analysts.length, "analysts");
        
        const tbody = $('#analystsTableBody');
        tbody.empty();
        
        if (!analysts || analysts.length === 0) {
            tbody.append('<tr><td colspan="7" class="text-center">No analysts found</td></tr>');
            return;
        }
        
        analysts.forEach(function(analyst) {
            let statusBadge = '<span class="badge bg-success">Active</span>';
            if (analyst.status === 'Available') {
                statusBadge = '<span class="badge bg-info">Available</span>';
            } else if (analyst.status === 'Idle') {
                statusBadge = '<span class="badge bg-secondary">Idle</span>';
            }
            
            const performance = analyst.performance || 0;
            let barColor = '#dc3545';
            if (performance >= 75) {
                barColor = '#10b981';
            } else if (performance >= 50) {
                barColor = '#ffc107';
            }
            
            const performanceBar = `
                <div class="progress" style="height: 20px; background-color: #2d3250;">
                    <div class="progress-bar" style="width: ${performance}%; background: ${barColor};">
                        ${performance}%
                    </div>
                </div>
            `;
            
            const row = $('<tr></tr>');
            
            row.append('<td>' + analyst.name + '</td>');
            row.append('<td>' + analyst.role + '</td>');
            row.append('<td>' + analyst.assignedShift + '</td>');
            row.append('<td>' + statusBadge + '</td>');
            row.append('<td>' + analyst.incidents + '</td>');
            row.append('<td>' + performanceBar + '</td>');
            
            const actionsCell = $('<td></td>');
            const viewBtn = $('<button></button>')
                .addClass('btn btn-sm btn-info view-analyst-btn')
                .attr('title', 'View Details')
                .attr('data-analyst-name', analyst.name)
                .html('<i class="fas fa-eye"></i>');
            
            actionsCell.append(viewBtn);
            row.append(actionsCell);
            
            tbody.append(row);
        });
        
        console.log("✓ Analysts table populated");
    }
    
    // ========== VIEW ANALYST DETAILS ==========
    $(document).on('click', '.view-analyst-btn', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const analystName = $(this).attr('data-analyst-name');
        console.log("View analyst clicked:", analystName);
        
        if (!analystName) {
            showError('Analyst name not found');
            return;
        }
        
        var base_url = getBaseUrl();
        var serviceUrl = base_url + "/dashboard/analyst-performance/" + encodeURIComponent(analystName);
        
        $.ajax({
            type: 'GET',
            url: serviceUrl,
            dataType: 'json',
            success: function(response) {
                if (response.status === 'success') {
                    displayAnalystDetails(response.data);
                } else {
                    showError('Failed to load analyst details');
                }
            },
            error: function(xhr) {
                console.error('Error loading analyst details:', xhr.responseText);
                showError('Error loading analyst details');
            }
        });
    });
    
    // ========== DISPLAY ANALYST DETAILS IN MODAL ==========
    function displayAnalystDetails(data) {
        const modalHtml = `
            <div class="modal fade" id="analystDetailsModal" tabindex="-1" aria-hidden="true">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content" style="background-color: #13152a; border: 1px solid #2d3250;">
                        <div class="modal-header" style="border-bottom: 1px solid #2d3250;">
                            <h5 class="modal-title" style="color: #e97531;">
                                <i class="fas fa-user me-2"></i>${data.analystName} - Performance Details
                            </h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="filter: invert(1);"></button>
                        </div>
                        <div class="modal-body">
                            <div class="row mb-4">
                                <div class="col-md-3 text-center">
                                    <h6 class="text-muted">Total Tasks</h6>
                                    <h3 style="color: #3b82f6;">${data.totalTasks}</h3>
                                </div>
                                <div class="col-md-3 text-center">
                                    <h6 class="text-muted">Completed</h6>
                                    <h3 style="color: #10b981;">${data.completedTasks}</h3>
                                </div>
                                <div class="col-md-3 text-center">
                                    <h6 class="text-muted">In Progress</h6>
                                    <h3 style="color: #ffc107;">${data.inProgressTasks}</h3>
                                </div>
                                <div class="col-md-3 text-center">
                                    <h6 class="text-muted">Pending</h6>
                                    <h3 style="color: #dc3545;">${data.pendingTasks}</h3>
                                </div>
                            </div>
                            
                            <div class="row mb-4">
                                <div class="col-md-12">
                                    <h6 class="text-muted">Performance Score</h6>
                                    <div class="progress" style="height: 30px; background-color: #2d3250;">
                                        <div class="progress-bar" style="width: ${data.performanceScore}%; background: linear-gradient(90deg, #3b82f6 0%, #10b981 100%);">
                                            ${data.performanceScore}%
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <hr style="border-color: #2d3250;">
                            
                            <h6 style="color: #e97531; margin-bottom: 15px;">Recent Tasks</h6>
                            <div class="table-responsive">
                                <table class="table table-dark" style="color: #fff;">
                                    <thead>
                                        <tr>
                                            <th>Task Name</th>
                                            <th>Problem</th>
                                            <th>Case</th>
                                            <th>Status</th>
                                            <th>Assigned Time</th>
                                        </tr>
                                    </thead>
                                    <tbody id="recentTasksBody"></tbody>
                                </table>
                            </div>
                        </div>
                        <div class="modal-footer" style="border-top: 1px solid #2d3250;">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        $('#analystDetailsModal').remove();
        $('body').append(modalHtml);
        
        const tasksBody = $('#recentTasksBody');
        if (data.recentTasks && data.recentTasks.length > 0) {
            data.recentTasks.forEach(function(task) {
                const statusBadge = getTaskStatusBadge(task.status);
                const row = `
                    <tr>
                        <td>${task.taskName || 'N/A'}</td>
                        <td>${task.problemName || 'N/A'}</td>
                        <td>${task.caseName || 'N/A'}</td>
                        <td>${statusBadge}</td>
                        <td>${task.assignedTime || 'N/A'}</td>
                    </tr>
                `;
                tasksBody.append(row);
            });
        } else {
            tasksBody.append('<tr><td colspan="5" class="text-center">No recent tasks</td></tr>');
        }
        
        $('#analystDetailsModal').modal('show');
    }
    
    // ========== INITIALIZE ANALYSTS TABLE ==========
    function initAnalystsTable() {
        if (analystsTable) {
            analystsTable.destroy();
        }
        analystsTable = $('#analystsTable').DataTable({
            responsive: true,
            pageLength: 10,
            destroy: true,
            order: [[4, 'desc']]
        });
        
        console.log("✓ Analysts DataTable initialized");
    }
    
    // ========== UPDATE STATS ==========
    function updateStats() {
        var base_url = getBaseUrl();
        var serviceUrl = base_url + "/dashboard/stats";
        
        $.ajax({
            type: 'GET',
            url: serviceUrl,
            dataType: 'json',
            success: function(response) {
                if (response.status === 'success') {
                    $('#totalShifts').text(response.data.totalShifts || 0);
                    $('#totalAnalysts').text(response.data.totalAnalysts || 0);
                    $('#totalEmployees').text(response.data.totalEmployees || 0);
                }
            },
            error: function(xhr, status, error) {
                console.error('Error loading stats:', error);
            }
        });
    }
    
    // ========== REFRESH ALL DATA ==========
    function refreshAllData() {
        console.log('Refreshing all data...');
        loadShifts();
        loadAnalystsFromTasks();
        updateStats();
    }
    
    // ========== MODAL RESET ==========
    $('#addShiftModal').on('hidden.bs.modal', function() {
        $('#shiftForm')[0].reset();
        $('#shiftForm').removeData('shift-id');
        $('#addShiftModalLabel').html('<i class="fas fa-plus-circle me-2"></i>Add New Shift');
    });
    
    // ========== HELPER FUNCTIONS ==========
    function formatDate(dateString) {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    }
    
    function calculateDuration(startTime, endTime) {
        if (!startTime || !endTime) return 'N/A';
        
        const start = startTime.split(':');
        const end = endTime.split(':');
        
        const startMinutes = parseInt(start[0]) * 60 + parseInt(start[1]);
        const endMinutes = parseInt(end[0]) * 60 + parseInt(end[1]);
        
        let duration = endMinutes - startMinutes;
        if (duration < 0) duration += 24 * 60;
        
        const hours = Math.floor(duration / 60);
        const minutes = duration % 60;
        
        return `${hours}h ${minutes}m`;
    }
    
    function getStatusBadge(status) {
        switch(status) {
            case 'Active':
                return '<span class="badge bg-success">Active</span>';
            case 'Scheduled':
                return '<span class="badge bg-info">Scheduled</span>';
            case 'Completed':
                return '<span class="badge bg-primary">Completed</span>';
            default:
                return '<span class="badge bg-secondary">Unknown</span>';
        }
    }
    
    function getTaskStatusBadge(status) {
        if (!status) return '<span class="badge bg-secondary">Unknown</span>';
        
        status = status.toLowerCase();
        if (status.includes('complete') || status === 'closed' || status === 'resolved') {
            return '<span class="badge bg-success">Completed</span>';
        } else if (status.includes('progress') || status.includes('working')) {
            return '<span class="badge bg-warning" style="color: #000;">In Progress</span>';
        } else {
            return '<span class="badge bg-info">Pending</span>';
        }
    }
    
    function showSuccess(message) {
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                icon: 'success',
                title: 'Success',
                text: message,
                timer: 2000,
                showConfirmButton: false,
                background: '#13152a',
                color: '#fff',
                customClass: { popup: 'dark-swal' }
            });
        } else {
            alert(message);
        }
    }
    
    function showError(message) {
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: message,
                background: '#13152a',
                color: '#fff',
                customClass: { popup: 'dark-swal' }
            });
        } else {
            alert('Error: ' + message);
        }
    }
    
});