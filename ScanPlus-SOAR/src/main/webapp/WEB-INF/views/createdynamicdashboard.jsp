
<%@ page contentType="text/html; charset=UTF-8"%>

<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SIEM</title>

<!-- plugins:css -->
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css" type="text/css" />
<!-- Date Picker -->
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css">
<!-- Date Time Picker -->
<link rel="stylesheet" type="text/css" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.css">
<link rel="stylesheet" type="text/css" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.min.css">
<!-- Daterange picker -->
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.css">
<!-- Font Awesome Icons -->
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css" rel="stylesheet" type="text/css">
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link rel="stylesheet" href="<%=request.getContextPath()%>/static/jstree/dist/themes/default/style.css" type="text/css" />
<!-- Layout styles -->
<link rel="stylesheet" href="<%=request.getContextPath()%>/static/assets/css/style.css">
<link rel="shortcut icon" href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />

<style type="text/css">
/* Base Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --primary: 210 100% 50%;
    --primary-foreground: 0 0% 100%;
    --secondary: 220 15% 20%;
    --secondary-foreground: 210 20% 98%;
    --accent: 220 15% 25%;
    --accent-foreground: 210 20% 98%;
    --background: 220 15% 10%;
    --foreground: 210 20% 98%;
    --card: 220 15% 15%;
    --card-foreground: 210 20% 98%;
    --border: 220 15% 22%;
    --muted: 220 15% 20%;
    --muted-foreground: 220 14% 80%;
    --success: 142 76% 50%;
    --radius: 0.5rem;
    --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2);
    --glow: 0 0 8px hsl(var(--primary)/0.5);
    --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background-color: hsl(var(--background));
    color: hsl(var(--foreground));
    line-height: 1.6;
    min-height: 100vh;
    font-size: 16px; /* Base font size */
}

/* Layout */
.container {
    min-height: 50vh;
    padding: 1rem;
    background: radial-gradient(circle at 50% 0%, hsl(var(--background) 0%), hsl(220 15% 8%) 100%);
}

.max-w-6xl {
    max-width: 72rem;
    margin: 0 auto;
}

.max-w-2xl {
    max-width: 42rem;
    margin: 0 auto;
}

.mx-auto {
    margin-left: auto;
    margin-right: auto;
}

/* Spacing */
.space-y-6 > * + * { margin-top: 1.5rem; }
.space-y-4 > * + * { margin-top: 1rem; }
.space-y-2 > * + * { margin-top: 0.5rem; }
.mb-3 { margin-bottom: 0.75rem; }
.mb-2 { margin-bottom: 0.5rem; }
.mt-2 { margin-top: 0.5rem; }

/* Typography */
.text-center { text-align: center; }
.text-3xl { font-size: 1.875rem; line-height: 2.25rem; }
.text-xl { font-size: 1.25rem; line-height: 1.75rem; }
.text-sm { font-size: 0.75rem; line-height: 1.25rem; }
.font-bold { font-weight: 700; }
.font-semibold { font-weight: 600; }
.font-medium { font-weight: 500; }
.text-muted-foreground { color: hsl(var(--muted-foreground)); }
.text-primary { color: hsl(var(--primary)); }
.text-success { color: hsl(var(--success)); }

/* Card Components */
.card {
    background-color: hsl(var(--card));
    border: 1px solid hsl(var(--border));
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    transition: var(--transition);
}

.card-header {
    padding: 0.6rem;
    border-bottom: 2px solid #6c757d;
}

.card-content {
    padding: 0.5rem;
}

.card-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: hsl(var(--card-foreground));
    text-align: center;
}

/* Grid and Flexbox */
.grid { display: grid; gap: 1rem; }
.grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
.grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
@media (min-width: 768px) {
    .md\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .md\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 1024px) {
    .lg\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

.flex { display: flex; }
.flex-wrap { flex-wrap: wrap; }
.gap-2 { gap: 0.5rem; }
.gap-3 { gap: 0.75rem; }
.items-center { align-items: center; }
.justify-between { justify-content: space-between; }
.justify-center { justify-content: center; }

/* Interactive Elements */
.cursor-pointer { cursor: pointer; }
.transition-all { transition: var(--transition); }
.hover\:shadow-lg:hover { box-shadow: var(--shadow), var(--glow); }
.hover\:bg-accent:hover { background-color: hsl(var(--accent)); }
.selected {
    background-color: hsl(var(--primary)/0.1);
    border-color: hsl(var(--primary));
    box-shadow: var(--glow);
    animation: pulse 1.5s ease-in-out;
}

/* Buttons */
.button, .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    border-radius: var(--radius);
    font-size: 0.875rem; /* 14px */
    font-weight: 500;
    padding: 0.75rem 1.25rem;
    border: 1px solid transparent;
    cursor: pointer;
    transition: var(--transition);
}

.button-primary, .btn-primary {
    background-color: hsl(var(--primary));
    color: hsl(var(--primary-foreground));
    box-shadow: 0 2px 4px hsl(var(--primary)/0.2);
}

.button-primary:hover, .btn-primary:hover {
    background-color: hsl(var(--primary)/0.9);
    box-shadow: 0 4px 8px hsl(var(--primary)/0.3);
    transform: translateY(-1px);
}

.button-outline, .btn-secondary {
    border: 1px solid hsl(var(--border));
    background-color: transparent;
    color: hsl(var(--foreground));
}

.btn-view {
    background-color: #3f6791;
    color: white;
    border: none;
}

.button:disabled, .btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
    box-shadow: none !important;
}

/* Form Elements */
.form-group { margin-bottom: 1rem; }
.form-label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: hsl(var(--foreground));
    font-size: 0.875rem; /* 14px */
}
.form-input {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid hsl(var(--border));
    border-radius: var(--radius);
    background-color: hsl(var(--card));
    color: hsl(var(--foreground));
    transition: var(--transition);
    font-size: 0.875rem; /* 14px */
}
/* .form-input:focus {
    outline: none;
    border-color: hsl(var(--primary));
    box-shadow: 0 0 0 2px hsl(var(--primary)/0.2);
} */
.form-input::placeholder {
    color: hsl(var(--muted-foreground));
    font-size: 0.875rem; /* 14px */
}

/* Tabs */
.tab-button {
    padding: 0.75rem 1.25rem;
    margin-right: 0.5rem;
    border: none;
    background-color: #2a3042;
    color: #e0e0e0;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s ease;
    font-size: 0.875rem; /* 14px */
}
.tab-button.active {
    background-color: #4e73df;
    color: white;
}
.tab-button:hover {
    background-color: #3a4055;
}
.tab-content {
    display: none;
}
.tab-content.active {
    display: block;
}
.form-actions {
    margin-top: 1rem;
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
}
.instruction-text {
    font-size: 0.75rem; /* 12px */
    color: #6c757d;
    margin-top: 0.25rem;
}
.empty-state {
    text-align: center;
    padding: 2rem;
}
.empty-state-icon {
    font-size: 2.5rem;
    color: #4e73df;
    margin-bottom: 1rem;
}
.empty-state-title {
    font-size: 1.25rem; /* 20px */
    color: #e0e0e0;
    margin-bottom: 0.5rem;
}
.empty-state-description {
    font-size: 0.75rem; /* 12px */
    color: #6c757d;
    margin-bottom: 1rem;
}
.chart-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem;
    border-bottom: 1px solid #2a3042;
    font-size: 0.875rem; /* 14px */
}
.chart-actions {
    display: flex;
    gap: 0.5rem;
}

/* Category and Source Blocks */
.category-container, .source-type-container {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 6px;
}
.category-block {
    width: 100px;
    height: 40px;
    border: 1px solid #444;
    border-radius: 3px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.15s ease;
    background-color: #2a3042;
    color: #e0e0e0;
    text-align: center;
    padding: 5px;
    font-size: 0.75rem; /* 12px */
}
.category-block i {
    font-size: 0.875rem; /* 14px */
    margin-right: 4px;
    color: #4e73df;
}
.category-block:hover {
    border-color: #4e73df;
    background-color: #3a4055;
}
.category-block.selected {
    border-color: #4e73df;
    background-color: #3a4055;
    box-shadow: 0 0 0 1px rgba(78, 115, 223, 0.5);
}
.source-type-block {
    width: 100px;
    height: 85px;
    border: 1px solid #444;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.15s ease;
    background-color: #2a3042;
    text-align: center;
    padding: 6px;
    color: #e0e0e0;
    font-size: 0.75rem; /* 12px */
}
.source-type-block i {
    font-size: 1.375rem; /* 22px */
    margin-bottom: 6px;
    color: #4e73df;
}
.source-type-block:hover {
    border-color: #4e73df;
    background-color: #3a4055;
    transform: translateY(-2px);
}
.source-type-block.selected {
    border-color: #4e73df;
    background-color: #3a4055;
    box-shadow: 0 0 0 2px rgba(78, 115, 223, 0.5);
}

/* Scrollbar */
::-webkit-scrollbar {
    width: 8px;
    height: 8px;
    background-color: #454d55;
}
::-webkit-scrollbar-track {
    -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
    border-radius: 8px;
    background-color: #454d55;
}
::-webkit-scrollbar-thumb {
    border-radius: 8px;
    -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
    background-color: #63676b;
}
.dataTables_scrollBody::-webkit-scrollbar {
    width: 12px;
    background-color: #454d55;
}
.dataTables_scrollBody::-webkit-scrollbar-track {
    -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
    border-radius: 10px;
    background-color: #454d55;
}
.dataTables_scrollBody::-webkit-scrollbar-thumb {
    border-radius: 10px;
    -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
    background-color: #63676b;
}

/* SweetAlert2 Customizations */
.swal2-modal {
    border: 2px solid gray;
    margin-left: 48%;
    margin-top: 10%;
    font-size: 0.875rem; /* 14px */
}
.swal2-title, .swal2-content {
    color: #000000;
    font-size: 0.875rem; /* 14px */
}
.swal2-icon.swal2-success::after, .swal2-icon.swal2-success::before,
.swal2-icon.swal2-success .fix {
    background: #191c24;
}
.swal2-icon.swal2-success .placeholder {
    border: 6px solid green;
}

/* Specific Component Styles */
.nirvana-card-color {
    background-color: #13152a !important;
}
.nirvana-content-bg-color {
    background-color: #1e1e2f !important;
}
.nirvana-summary-title {
    font-size: 1.25rem; /* 20px */
    color: #e97531;
}
.nirvana-summary-card {
    border-bottom: 2px solid #3365f1 !important;
    padding: 0;
    background-color: rgb(21 37 48 / 93%) !important;
    margin-top: 1%;
}
.nirvana-stick-to-top {
    padding: 0 0.75rem !important;
}
.row {
    display: flex;
    flex-wrap: wrap;
    margin-right: -0.75rem;
    margin-left: -0.75rem;
    padding: 10px;
}
.card .card-body {
    padding: 0.75rem 0.5625rem;
}
.multiselect-container {
    max-height: 160px;
    overflow-x: hidden;
    overflow-y: auto;
    width: 100%;
    font-size: 0.875rem; /* 14px */
}
.multiselect.dropdown-toggle, .multiselect-search, .multiselect-selected-text {
    width: 100%;
    font-size: 0.875rem; /* 14px */
}


@keyframes spin {
    to { transform: rotate(360deg); }
}

/* Responsive Adjustments */
@media (max-width: 768px) {
    .container { padding: 1rem; }
    .nirvana-summary-title { font-size: 1.125rem; } /* 18px */
    .form-label, .form-input, .btn, .tab-button { font-size: 0.75rem; } /* 12px */
}
</style>


</head>

<body class="dark-mode">
    <div class="nirvana-content-bg-color container-scroller">
        <div class="nirvana-content-bg-color container-fluid page-body-wrapper">
            <jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
            <jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
            <div class="main-panel">
                <div class="nirvana-content-bg-color content-wrapper" style="margin-left:15%">
                    <div class="row">
                        <div class="col-md-8" style="width: 100%;">
                            <div class="nirvana-card-color card">
                                <div class="nirvana-card-color card-header">
                                    <center>
                                        <span class="nirvana-summary-title">Dynamic Dashboard</span>
                                    </center>
                                </div>
                                <div class="nirvana-card-color card-body">
                                    <div class="container">
                                        <div class="nirvana-card-color card">
                                            <div class="dashboard-tabs">
                                                <button class="tab-button active" data-tab="create">Create New Dashboard</button>
                                                <button class="tab-button" data-tab="select">Select Existing Dashboard</button>
                                            </div>
                                            <div id="create-tab" class="tab-content active">
                                                <div class="form-group">
                                                    <label for="dashboard-name" class="form-label">Dashboard Name</label>
                                                    <input type="text" id="dashboard-name" class="form-input" placeholder="e.g., Security Overview" style="color:white;">
                                                    <p class="instruction-text">Enter a descriptive name for your new dashboard</p>
                                                </div>
                                                <div class="form-actions">
                                                    <!-- <button class="btn btn-secondary" id="cancel-btn">
                                                        <i class="fas fa-times"></i> Cancel
                                                    </button> -->
                                                    <button class="btn btn-primary" id="create-btn">
                                                        <i class="fas fa-plus"></i> Create Dashboard
                                                    </button>
                                                </div>
                                            </div>
                                            <div id="select-tab" class="tab-content">
                                                <div class="form-group">
                                                    <label for="dashboard-select" class="form-label">Select Dashboard</label>
                                                    <select id="dashboard-select" class="form-input" style="color:white;">
                                                        <option value="">-- Select a dashboard --</option>
                                                    </select>
                                                    <div id="empty-dashboard-message" class="empty-state" style="display: none;">
                                                        <i class="fas fa-chart-pie empty-state-icon"></i>
                                                        <h4 class="empty-state-title">No Dashboards Available</h4>
                                                        <p class="empty-state-description">Create a new dashboard to get started</p>
                                                        <button class="btn btn-primary" id="switch-to-create">
                                                            <i class="fas fa-plus"></i> Create New Dashboard
                                                        </button>
                                                    </div>
                                                </div>
                                                <div id="chart-list-container" style="display: none;">
                                                    <ul id="chart-list" class="chart-list"></ul>
                                                </div>
                                                <div class="form-actions">
                                                    <button class="btn btn-view" id="view-charts-btn" disabled>
                                                        <i class="fas fa-eye"></i> <span id="view-charts-text">Add Charts</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
    <script src="<%=request.getContextPath()%>/static/assets/js/createdynamicdashboard.js"></script>
    <script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
    <script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>
    <script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>
    <script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>
    <script src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
    <script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
    <script src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
    <script src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
    <script src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
    <script src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>
    <script src="<%=request.getContextPath()%>/resources/Listing/jszip.min.js"></script>
    <script src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min_backup.js"></script>
    <script src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
    <script src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
    <script src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
    <script src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
    <script src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
    <script type="text/javascript" src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
    <script src="<%=request.getContextPath()%>/static/jstree/dist/jstree.js"></script>
    <script src="<%=request.getContextPath()%>/resources/highcharts.js"></script>
    <script src="<%=request.getContextPath()%>/resources/highcharts-3d.js"></script>
    <script src="<%=request.getContextPath()%>/resources/js/variable-pie.js"></script>
    <script src="<%=request.getContextPath()%>/resources/js/exporting.js"></script>
    <script src="<%=request.getContextPath()%>/resources/js/export-data.js"></script>
</body>
</html>
