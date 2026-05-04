<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html>
<head>
    <title>Threat Intelligence Dashboard</title>

    <!-- Layout styles -->
    <link rel="stylesheet"
        href="<%=request.getContextPath()%>/static/assets/css/style.css">
    <!-- End layout styles -->
    <link rel="shortcut icon"
        href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script
        src="https://cdn.datatables.net/1.11.5/js/jquery.dataTables.min.js"></script>
   
    <link
        href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
        rel="stylesheet" type="text/css">
    <link rel="stylesheet"
        href="<%=request.getContextPath()%>/static/assets/css/style.css">
    <link rel="stylesheet"
        href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
    <link rel="stylesheet"
        href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
    <link rel="stylesheet"
        href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
    <link rel="stylesheet"
        href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
    <link rel="stylesheet"
        href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
    <link rel="stylesheet"
        href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
    <link rel="stylesheet"
        href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
        type="text/css" />
   
    <style>
        :root {
            --dark-bg: #191c2c;
            --card-bg: #13152a;
            --header-bg: #13152a;
            --title-color: #e97531;
            --text-color: #ffffff;
            --border-color: #2d3250;
            --hover-bg: #2a2f4a;
            --input-bg: #191c2c;
            --button-blue: #007bff;
            --pagination-active: #444c66;
        }
       
        * {
            font-family: Arial, sans-serif;
        }
       
        body {
            background-color: #212529 !important;
            color: var(--text-color);
            margin: 0;
            padding: 0;
        }
       
        .dark-mode {
            background-color: #171A2B !important;
        }
       
        .container {
            max-width: 100% !important;
            padding: 10px 15px !important;
            margin: 0 auto !important;
        }
       
        .main-panel {
            width: 100% !important;
            padding-bottom: 0 !important;
        }
       
        .page-body-wrapper {
            padding-top: 15px;
        }
       
        /* Card Styling - Match Shift Management */
        .nirvana-card-color {
            background-color: #13152a !important;
            border-radius: 4px !important;
            box-shadow: none !important;
            border: 1px solid #2d3250 !important;
            margin-bottom: 15px !important;
        }
       
        .nirvana-card-color .card-header {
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
       
        .card-body {
            padding: 15px;
        }
       /* Search Highlight */
mark.search-highlight {
    background-color: #ffd700;
    color: #000;
    padding: 2px 4px;
    border-radius: 2px;
    font-weight: bold;
}

/* Input Group Styling */
.input-group-text {
    background-color: #191c2c;
    border: 1px solid #2d3250;
    color: #fff;
}

/* Loading Overlay */
#tableLoadingOverlay {
    display: none;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(19, 21, 42, 0.95);
    z-index: 1000;
}

/* Search Stats */
/* Search Results Container */
#searchResultsContainer {
    animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
    from {
        opacity: 0;
        transform: translateY(-20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Result Cards */
.result-card {
    transition: all 0.3s ease;
}

.result-card:hover {
    transform: translateX(5px);
    border-color: #e97531 !important;
    box-shadow: 0 4px 12px rgba(233, 117, 49, 0.2);
}

/* Custom Scrollbar for Results */
#searchResultsContainer .card-body::-webkit-scrollbar {
    width: 8px;
}

#searchResultsContainer .card-body::-webkit-scrollbar-track {
    background: #1e1f2e;
    border-radius: 10px;
}

#searchResultsContainer .card-body::-webkit-scrollbar-thumb {
    background: #e97531;
    border-radius: 10px;
}

#searchResultsContainer .card-body::-webkit-scrollbar-thumb:hover {
    background: #ff8c42;
}

/* Link Styling */
.result-card a {
    text-decoration: none;
    transition: color 0.2s ease;
}

.result-card a:hover {
    color: #ff8c42 !important;
    text-decoration: underline;
}

/* Badge Animations */
.badge {
    animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* Status Messages */
#searchStatus .alert {
    border-left: 4px solid #e97531;
    background: linear-gradient(135deg, #252736 0%, #2a2d3e 100%);
    border: 1px solid #3a3d4e;
}

/* Result Counter Badge */
#resultCount {
    animation: pulse 2s infinite;
}

@keyframes pulse {
    0%, 100% {
        opacity: 1;
    }
    50% {
        opacity: 0.7;
    }
}

/* Source Indicator Badge */
#sourceIndicator {
    font-size: 0.7rem;
    padding: 4px 8px;
}

/* Close Button Hover */
#closeResults:hover {
    background-color: #e97531 !important;
    border-color: #e97531 !important;
    transform: scale(1.05);
}

/* Responsive Design */
@media (max-width: 768px) {
    .result-card {
        padding: 10px !important;
    }
    
    .result-card h6 {
        font-size: 0.9rem !important;
    }
    
    .result-details {
        font-size: 0.8rem !important;
    }
}

/* Loading State */
.searching-overlay {
    position: relative;
}

.searching-overlay::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(30, 31, 46, 0.8);
    z-index: 999;
}

/* Empty State */
.no-results {
    text-align: center;
    padding: 40px;
    color: #8b8d98;
}

.no-results i {
    font-size: 3rem;
    color: #e97531;
    margin-bottom: 20px;
}

.search-result-badge {
    display: inline-block;
    padding: 5px 10px;
    border-radius: 4px;
    font-size: 0.85rem;
    margin-right: 8px;
}

.result-local {
    background-color: #28a745;
    color: white;
}

.result-global {
    background-color: #17a2b8;
    color: white;
}

.result-not-found {
    background-color: #6c757d;
    color: white;
}

.result-malicious {
    background-color: #dc3545;
    color: white;
}

.result-suspicious {
    background-color: #ffc107;
    color: #000;
}

.result-clean {
    background-color: #28a745;
    color: white;
}
<style>
    .result-cards-container {
        max-height: 800px;
        overflow-y: auto;
        padding: 10px;
    }
    .threat-card {
        background: linear-gradient(135deg, #1e1e2f 0%, #2d1b3a 100%);
        border: 1px solid #44475a;
        border-radius: 12px;
        margin-bottom: 16px;
        overflow: hidden;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
    }
    .threat-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 25px rgba(233, 117, 49, 0.2);
        border-color: #e97531;
    }
    .card-source-badge {
        position: absolute;
        top: 10px;
        right: 10px;
        padding: 4px 10px;
        border-radius: 20px;
        font-size: 0.75rem;
        font-weight: bold;
        z-index: 10;
    }
    .badge-local { background: #10b981; color: white; }
    .badge-global { background: #e97531; color: white; }
    .card-header-title {
        background: rgba(233, 117, 49, 0.15);
        padding: 15px;
        border-bottom: 1px solid #444;
        font-weight: 600;
        font-size: 1.1rem;
    }
    .card-body {
        padding: 15px;
    }
    .info-row {
        display: flex;
        justify-content: space-between;
        padding: 8px 0;
        border-bottom: 1px dashed #444;
        font-size: 0.9rem;
    }
    .info-row:last-child { border-bottom: none; }
    .label { color: #adb5bd; width: 40%; }
    .value { color: #e9ecef; width: 60%; word-break: break-all; }
    .tags {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 10px;
    }
    .tag {
        background: #44475a;
        color: #ffb86c;
        padding: 4px 10px;
        border-radius: 20px;
        font-size: 0.8rem;
    }
</style>
    </style>
</head>

<body class="dark-mode"> 
    <div class="container-fluid page-body-wrapper">
        <jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
        <jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
        <div class="main-panel">
            <div>
                <a class="btn btn-secondary" href="/ScanPlus-SOAR/dashboard/Alerts">
                    <i class="fa fa-arrow-left" aria-hidden="true"></i>
                </a>
            </div>
       
            <div class="container mt-3">
                <!-- Add API Card -->
                <div class="nirvana-card-color">
                    <div class="card-header">
                        <h5 class="nirvana-summary-title">Add Threat Intelligence API</h5>
                    </div>
                    <div class="card-body">
                        <form id="apiForm" class="row g-3">
                            <div class="col-md-3">
                                <label class="form-label">API Name</label>
                                <input type="text" class="form-control" id="apiName" placeholder="Enter API name" required>
                            </div>
                            <div class="col-md-3">
                                <label class="form-label">API URL</label>
                                <input type="url" class="form-control" id="apiUrl" placeholder="Enter API URL" required>
                            </div>
                            <div class="col-md-5">
                                <label class="form-label">
                                    <i class="fas fa-key"></i> Auth Key (if required)
                                </label>
                                <div class="input-group">
                                    <input type="password" class="form-control" id="apiAuthKey"
                                           placeholder="Enter API key or token" required>
                                    <span class="input-group-text" id="toggleApiKey" style="cursor:pointer;">
                                        <i class="fas fa-eye"></i>
                                    </span>
                                </div>
                            </div>
                            <div class="col-md-1 d-flex align-items-end">
                                <button type="submit" class="btn btn-primary w-100">Save</button>
                            </div>
                        </form>
                    </div>
                </div>

                <!-- Select API Card -->
                <div class="nirvana-card-color">
                    <div class="card-header">
                        <h5 class="nirvana-summary-title">Select API Source</h5>
                    </div>
                    <div class="card-body">
                        <div class="row g-3">
                            <div class="col-md-10">
                                <label class="form-label">Choose API</label>
                                <select id="apiSelect" class="form-select">
                                    <option value="">-- Select API --</option>
                                </select>
                            </div>
                            <div class="col-md-2 d-flex align-items-end">
                                <button id="fetchBtn" class="btn btn-primary w-100">Fetch Data</button>
                            </div>
                        </div>
                    </div>
                </div>

               <div class="nirvana-card-color">
    <div class="card-header">
        <h5 class="nirvana-summary-title">
            <i class="fas fa-search"></i> Threat Intelligence Search
        </h5>
    </div>
    <div class="card-body">
        <div class="row g-2 align-items-end">
            <div class="col-md-10">
                <label class="form-label">Search IOC (IP, Domain, URL, Hash, CVE, Keyword)</label>
                <input type="text" class="form-control" id="globalSearchInput" 
                       placeholder="Enter search query...">
            </div>
           
            <div class="col-md-2">
                <button id="globalSearchBtn" class="btn btn-primary w-100">
                    <i class="fas fa-search"></i> Search
                </button>
            </div>
        </div>
        <div class="row mt-1">
            <div class="col-12">
                <small class="text-muted">
                    <i class="fas fa-info-circle"></i> 
                    Searches all available threat intelligence sources
                </small>
            </div>
        </div>
        
        <!-- Search Status -->
        <div id="searchStatus" class="mt-3" style="display: none;">
            <div class="alert alert-info" style="background: #2d3356; border: 1px solid #4a9eff; color: #fff;">
                <i class="fas fa-spinner fa-spin"></i>
                <span id="searchStatusText">Searching...</span>
            </div>
        </div>

        <!-- Search Results Cards Container -->
        <div id="searchResultsCards" class="mt-3" style="display: none;">
            <!-- Cards will be dynamically inserted here -->
        </div>
    </div>
</div>
        

                <!-- Table Display Card (for Fetch Data button) -->
                <div class="nirvana-card-color">
                    <div class="card-header">
                        <div class="row align-items-center">
                            <div class="col-md-6">
                                <h5 class="nirvana-summary-title">Threat Intelligence Data Table</h5>
                            </div>
                            <div class="col-md-6 text-end">
                                <div id="lastFetchedInfo" class="last-fetched" style="display: none; font-size: 0.70rem; padding: 4px 8px;">
                                    <i class="fas fa-clock"></i>
                                    <span id="lastFetchedTime">Never</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card-body" style="position: relative;">
                        <!-- Loading Overlay -->
                        <div id="tableLoadingOverlay" style="display: none; position: absolute; top: 0; left: 0; right: 0; bottom: 0; 
                             background: rgba(19, 21, 42, 0.9); z-index: 1000; display: flex; align-items: center; justify-content: center;">
                        </div>
                        
                        <div class="table-responsive">
                            <div class="dataTables_wrapper dt-bootstrap4">
                                <table id="threatTable" class="table table-bordered table-hover dataTable" style="width:100%">
                                    <thead>
                                        <tr></tr>
                                    </thead>
                                    <tbody></tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <script
        src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
    <script
        src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap-timepicker1.js"></script>
    <script                                                                            
        src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>
    <script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/Listing/jszip.min.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min_backup.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/Listing/dataTables.select.min.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
    <script type="text/javascript"
        src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.js"></script>
    <script
        src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>
    <script src="<%=request.getContextPath()%>/static/assets/js/treadintel.js"></script>
</body>
</html>