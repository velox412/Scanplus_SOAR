<%@ page contentType="text/html; charset=UTF-8"%>
<%@ page isELIgnored="false"%>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="sec" uri="http://www.springframework.org/security/tags"%>

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>SOC Shifts Management Dashboard</title>

<link href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css" rel="stylesheet" type="text/css">
<link rel="stylesheet" href="<%=request.getContextPath()%>/static/assets/css/style.css">
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css" type="text/css" />
<link rel="shortcut icon" href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />

<style>
:root {
    --dark-bg: #191c2c;
    --card-bg: #13152a;
    --header-bg: #1e2340;
    --title-color: #e97531;
    --text-color: #ffffff;
    --border-color: #2d3250;
    --hover-bg: #2a2f4a;
    --input-bg: #191c2c;
    --pagination-active: #e97531;
    --button-blue: #007bff;
}

body {
    background-color: #212529 !important;
    color: var(--text-color);
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
}

.dark-mode {
    background-color: #171A2B !important;
}

.dark-swal {
    background-color: #13152a !important;
    border: 1px solid #2d3250 !important;
}

.dark-swal .swal2-title {
    color: #e97531 !important;
}

.dark-swal .swal2-html-container {
    color: #ffffff !important;
}

.container-fluid.page-body-wrapper {
    padding-top: 80px !important;
    min-height: 100vh;
}

.main-panel {
    width: 100% !important;
    padding: 20px 15px !important;
    margin-top: 0 !important;
}

.container {
    max-width: 100% !important;
    padding: 0 15px !important;
    margin: 0 auto !important;
}

/* Stats card styling */
.stat-card {
    background: linear-gradient(135deg, #1e1e2f 0%, #2d1b3a 100%);
    border: 1px solid #2d3250;
    border-radius: 4px;
    padding: 1.5rem;
    transition: all 0.3s ease;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    margin-bottom: 20px;
    height: 100%;
}

.stat-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.stat-number {
    font-size: 2.5rem;
    font-weight: 700;
    margin: 0;
    line-height: 1;
}

.stat-card .text-muted {
    color: #adb5bd !important;
    font-size: 0.875rem;
    margin-bottom: 0.5rem;
}

.icon-box {
    width: 60px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
    font-size: 1.5rem;
}

.row {
    margin-bottom: 20px !important;
    margin-right: 0 !important;
    margin-left: 0 !important;
}

.upload-section {
    background-color: #13152a !important;
    border: 1px solid #2d3250 !important;
    border-radius: 4px !important;
    padding: 15px !important;
    margin-bottom: 20px !important;
    box-shadow: none !important;
}

.nirvana-card-color {
    background-color: #13152a !important;
    border-radius: 4px !important;
    border: 1px solid #2d3250 !important;
    margin-bottom: 15px !important;
    box-shadow: none !important;
}

.card-header {
    background-color: #13152a !important;
    border-bottom: 1px solid #2d3250 !important;
    padding: 10px 15px !important;
}

.nirvana-summary-title {
    text-align: left !important;
    font-size: 16px !important;
    margin: 0 !important;
    font-weight: 500 !important;
    color: #e97531 !important;
}

.table {
    color: var(--text-color);
    margin-bottom: 0;
}

.table thead th {
    background-color: #13152a !important;
    border-bottom: 1px solid #2d3250 !important;
    font-weight: 500 !important;
    padding: 10px !important;
    color: #fff !important;
}

.table tbody tr {
    border-bottom: 1px solid #2d3250;
    transition: all 0.3s ease;
}

.table tbody tr:hover {
    background-color: var(--hover-bg);
}

.table tbody td {
    padding: 10px;
    color: #e9ecef;
    border: 1px solid var(--border-color);
    vertical-align: middle;
}

.table-bordered {
    border: none !important;
}

.table-bordered td, .table-bordered th {
    border: 1px solid #2d3250 !important;
}

.btn-danger {
    background: #dc3545 !important;
    border: 1px solid #dc3545 !important;
    color: white !important;
    border-radius: 4px !important;
}

.btn-danger:hover {
    background: #c82333 !important;
    border-color: #bd2130 !important;
}

.btn-warning {
    background: #ffc107 !important;
    border: 1px solid #ffc107 !important;
    color: #000 !important;
    border-radius: 4px !important;
}

.btn-primary {
    background-color: #007bff !important;
    border-color: #007bff !important;
    border-radius: 4px !important;
}

.btn-primary:hover {
    background-color: #0069d9 !important;
    border-color: #0062cc !important;
}

.btn-secondary {
    margin-left: 0 !important;
    background: none;
    border: none;
    color: white;
}

#file.form-control {
    background-color: #191c2c !important;
    border: 1px solid #2d3250 !important;
    border-radius: 4px !important;
    color: #ffffff !important;
    padding: 8px 10px !important;
}

#file.form-control:focus {
    border-color: #e97531;
    box-shadow: 0 0 0 0.2rem rgba(233, 117, 49, 0.25);
}

.input-group .btn-primary {
    border-radius: 0 4px 4px 0 !important;
}

/* DataTables styling */
.dataTables_wrapper .dataTables_filter {
    text-align: right !important;
    margin-bottom: 20px !important;
}

.dataTables_wrapper .dataTables_filter input {
    background-color: #191c2c !important;
    border: 1px solid #2d3250 !important;
    border-radius: 4px !important;
    color: #fff !important;
    margin-left: 8px !important;
    padding: 5px 10px !important;
}

.dataTables_wrapper .dataTables_filter label {
    color: var(--text-color);
    font-weight: normal;
}

.dataTables_info {
    color: var(--text-color);
    padding-top: 10px;
}

/* Pagination styling */
.pagination {
    margin-top: 10px !important;
    justify-content: flex-end;
}

.pagination .page-item .page-link {
    background-color: var(--card-bg);
    border-color: var(--border-color);
    color: var(--text-color);
}

.pagination .page-item.active .page-link {
    background-color: #444c66 !important;
    color: #fff !important;
    border-color: #444c66 !important;
}

.pagination .page-item.disabled .page-link {
    background-color: var(--card-bg);
    border-color: var(--border-color);
    color: #6c757d;
}

.pagination .page-item:not(.active) .page-link:hover {
    background-color: var(--hover-bg);
}

/* Nav tabs styling */
.nav-tabs {
    border-bottom: 1px solid #2d3250;
}

.nav-tabs .nav-link {
    background-color: #13152a;
    border: 1px solid #2d3250;
    color: #adb5bd;
    border-radius: 4px 4px 0 0;
    margin-right: 5px;
}

.nav-tabs .nav-link:hover {
    border-color: #2d3250;
    color: #fff;
}

.nav-tabs .nav-link.active {
    background-color: #1e2340;
    border-color: #2d3250 #2d3250 #1e2340;
    color: #e97531;
}

/* Modal styling */
.modal-content {
    background-color: #13152a !important;
    border: 1px solid #2d3250;
}

.modal-header {
    border-bottom: 1px solid #2d3250;
    background-color: #13152a;
}

.modal-body {
    font-size: 0.90rem !important;
}

.modal-footer {
    border-top: 1px solid #2d3250;
    background-color: #13152a;
}

.modal-title {
    color: #e97531;
}

.btn-close {
    filter: invert(1);
}

.form-label {
    color: #adb5bd;
    font-weight: 500;
}

.form-control, .form-select {
    background-color: #191c2c !important;
    border: 1px solid #2d3250 !important;
    color: #ffffff !important;
}

.form-control:focus, .form-select:focus {
    background-color: #191c2c !important;
    border-color: #e97531 !important;
    color: #ffffff !important;
    box-shadow: 0 0 0 0.2rem rgba(233, 117, 49, 0.25);
}

/* Badge styling */
.badge {
    padding: 5px 10px;
    border-radius: 4px;
    font-weight: 500;
}

/* Result message styling */
#result p {
    padding: 10px;
    border-radius: 4px;
    margin-top: 15px;
    font-weight: 500;
    animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@media (max-width: 768px) {
    .container-fluid.page-body-wrapper {
        padding-top: 120px !important;
    }
    
    .dataTables_wrapper .dataTables_filter {
        text-align: left;
        margin-top: 10px;
    }
    .pagination {
        justify-content: center;
        margin-top: 15px;
    }
}
</style>
</head>

<body class="dark-mode">
<div class="container-fluid page-body-wrapper">
    <jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
    <jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
    
    <div class="main-panel">
        <div class="container mt-3">
            
            <!-- Stats Cards -->
            <div class="row mb-3">
                <div class="col-md-4 mb-3">
                    <div class="stat-card">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <p class="text-muted mb-1">Active Shifts</p>
                                <h2 class="stat-number text-primary" id="totalShifts">0</h2>
                            </div>
                            <div class="icon-box" style="background: rgba(59, 130, 246, 0.2);">
                                <i class="fas fa-clock text-primary"></i>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="col-md-4 mb-3">
                    <div class="stat-card">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <p class="text-muted mb-1">Active Analysts</p>
                                <h2 class="stat-number" style="color: #10b981;" id="totalAnalysts">0</h2>
                            </div>
                            <div class="icon-box" style="background: rgba(16, 185, 129, 0.2);">
                                <i class="fas fa-users" style="color: #10b981;"></i>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="col-md-4 mb-3">
                    <div class="stat-card">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <p class="text-muted mb-1">Total Employees</p>
                                <h2 class="stat-number" style="color: #ffc107;" id="totalEmployees">0</h2>
                            </div>
                            <div class="icon-box" style="background: rgba(245, 158, 11, 0.2);">
                                <i class="fas fa-user-tie" style="color: #ffc107;"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- File Upload Section -->
            <div class="row">
                <div class="col-md-12">
                    <div class="upload-section">
                        <div class="row justify-content-center">
                            <div class="col-md-8">
                                <form id="uploadForm" method="post" enctype="multipart/form-data">
                                    <div class="input-group">
                                        <input type="file" name="file" id="file" class="form-control" 
                                         accept=".pdf,.xls,.xlsx,.csv,.txt" required />
                                        <button type="submit" class="btn btn-primary">
                                            <i class="fas fa-cloud-upload-alt me-2"></i>Upload
                                        </button>
                                    </div>
                                   <small class="text-muted mt-2 d-block">Supported formats: PDF, Excel (.xls, .xlsx), CSV, TXT</small>
                                </form>
                            </div>
                        </div>
                        <div class="row justify-content-center mt-3">
                            <div class="col-md-8 text-center">
                                <div id="result" class="fw-bold"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Navigation Tabs -->
            <ul class="nav nav-tabs mb-3" id="mainTabs" role="tablist">
                <li class="nav-item" role="presentation">
                    <button class="nav-link active" id="shifts-tab" data-bs-toggle="tab" 
                            data-bs-target="#shifts" type="button" role="tab">
                        <i class="fas fa-clock me-2"></i>Shifts Management
                    </button>
                </li>
                <li class="nav-item" role="presentation">
                    <button class="nav-link" id="analysts-tab" data-bs-toggle="tab" 
                            data-bs-target="#analysts" type="button" role="tab">
                        <i class="fas fa-users me-2"></i>Analysts Roster
                    </button>
                </li>
            </ul>

            <!-- Tab Content -->
            <div class="tab-content" id="mainTabContent">
                
                <!-- SHIFTS TAB -->
                <div class="tab-pane fade show active" id="shifts" role="tabpanel">
                    
                    <!-- Add New Shift Button -->
                    <div class="mb-3">
                        <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addShiftModal">
                            <i class="fas fa-plus-circle me-2"></i>Add New Shift
                        </button>
                    </div>

                    <!-- Shifts Details Table -->
                    <div class="nirvana-card-color">
                        <div class="card-header">
                            <h5 class="nirvana-summary-title">
                                <i class="fas fa-list me-2"></i>Shift Details
                            </h5>
                        </div>
                        <div class="card-body" style="padding: 15px;">
                            <div class="table-responsive">
                                <table class="table table-bordered table-hover" id="shiftsDetailsTable">
                                    <thead>
                                        <tr>
                                            <th>Employee Name</th>
                                            <th>Shift Date</th>
                                            <th>Shift Type</th>
                                            <th>Start Time</th>
                                            <th>End Time</th>
                                            <th>Duration (hrs)</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody id="shiftsTableBody">
                                        <!-- Data will be populated by JavaScript -->
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    
                </div>

                <!-- ANALYSTS TAB -->
                <div class="tab-pane fade" id="analysts" role="tabpanel">
                    <div class="nirvana-card-color">
                        <div class="card-header">
                            <h5 class="nirvana-summary-title">
                                <i class="fas fa-users me-2"></i>SOC Analysts Roster
                            </h5>
                        </div>
                        <div class="card-body" style="padding: 15px;">
                            <div class="table-responsive">
                                <table class="table table-bordered table-hover" id="analystsTable">
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Role</th>
                                            <th>Assigned Shift</th>
                                            <th>Status</th>
                                            <th>Incidents</th>
                                            <th>Performance</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody id="analystsTableBody"></tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                
            </div>

        </div>

        <!-- Add Shift Modal -->
        <div class="modal fade" id="addShiftModal" tabindex="-1" aria-labelledby="addShiftModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="addShiftModalLabel">
                            <i class="fas fa-plus-circle me-2"></i>Add New Shift
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <form id="shiftForm">
                            <div class="row g-3">
                                <div class="col-md-6">
                                    <label class="form-label">Employee Name</label>
                                    <input type="text" class="form-control" id="employeeName" 
                                           placeholder="Enter employee name" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Shift Date</label>
                                    <input type="date" class="form-control" id="shiftDate" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Shift Type</label>
                                    <select class="form-select" id="shiftType" required>
                                        <option value="">Select shift type</option>
                                        <option value="Morning">Morning Shift</option>
                                        <option value="Afternoon">Afternoon Shift</option>
                                        <option value="Night">Night Shift</option>
                                    </select>
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label">Start Time</label>
                                    <input type="time" class="form-control" id="startTime" required>
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label">End Time</label>
                                    <input type="time" class="form-control" id="endTime" required>
                                </div>
                                <div class="col-md-12">
                                    <label class="form-label">Status</label>
                                    <select class="form-select" id="shiftStatus">
                                        <option value="Scheduled">Scheduled</option>
                                        <option value="Active">Active</option>
                                        <option value="Completed">Completed</option>
                                    </select>
                                </div>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-primary" id="saveShiftBtn">
                            <i class="fas fa-save me-2"></i>Save Shift
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- SCRIPTS -->
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>
<script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
<script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap-timepicker1.js"></script>
<script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>
<script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/jszip.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min_backup.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/dataTables.select.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
<script type="text/javascript" src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>

<script src="<%=request.getContextPath()%>/static/assets/js/SOCshift.js"></script>

</body>
</html>