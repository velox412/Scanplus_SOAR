<%@ page contentType="text/html; charset=UTF-8"%>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
    <title>ScanPlus-SOAR</title>

    <!-- CSS -->
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css">
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap-timepicker.min.css">
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css">
    <link rel="stylesheet" href="<%=request.getContextPath()%>/static/assets/css/style.css">
    <link rel="shortcut icon" href="<%=request.getContextPath()%>/static/assets/images/favicon.ico">
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/assests/css/select2.min.css">

    <style>
        /* Your existing styles */
        .card-title {
            float: none !important;
            text-align: center !important;
            color: #fff !important;
        }

        /* Assign Playbook Modal Styling */
        #assignToPlaybook1 .modal-content {
            border-radius: 12px;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        }

        #assignToPlaybook1 .search-container {
            display: flex;
            align-items: center;
        }

        #assignToPlaybook1 #searchInput {
            background: #2c2f38;
            border: 1px solid #555;
            color: #fff;
            border-radius: 4px;
        }

        #assignToPlaybook1 #searchInput::placeholder {
            color: #aaa;
        }

        #assignToPlaybook1 #clearBtn {
            background: #dc3545;
            border: none;
            color: white;
            font-size: 0.85rem;
            padding: 6px 10px;
        }

        #assignToPlaybook1 #clearBtn:hover {
            background: #c82333;
        }

        #assignToPlaybook1 .playbook-item {
            padding: 10px 12px;
            border-bottom: 1px solid #444;
            display: flex;
            align-items: center;
            color: #ccc;
            font-size: 0.95rem;
        }

        #assignToPlaybook1 .playbook-item:last-child {
            border-bottom: none;
        }

        #assignToPlaybook1 .playbook-item input[type="checkbox"] {
            margin-right: 10px;
            transform: scale(1.1);
        }

        #assignToPlaybook1 .playbook-item:hover {
            background: #3a3d46;
        }

        #assignToPlaybook1 #playbook1::-webkit-scrollbar {
            width: 8px;
        }

        #assignToPlaybook1 #playbook1::-webkit-scrollbar-track {
            background: #2c2f38;
        }

        #assignToPlaybook1 #playbook1::-webkit-scrollbar-thumb {
            background: #63676b;
            border-radius: 4px;
        }

        .swal-clean-popup,
        .swal2-popup {
            background: #1e2128 !important;
            background-image: none !important;
            border-radius: 12px !important;
            box-shadow: 0 4px 20px rgba(0,0,0,0.5) !important;
            color: #fff !important;
            font-family: 'Segoe UI', sans-serif !important;
            padding: 30px 20px !important;
            text-align: center;
        }

        .swal2-title {
            color: #e97531 !important;
            font-weight: 600 !important;
            font-size: 1.4rem !important;
            margin-bottom: 10px !important;
        }

        .swal2-html-container {
            color: #ccc !important;
            font-size: 0.95rem !important;
            margin-bottom: 20px !important;
        }

        .swal2-success,
        .swal2-success-ring,
        .swal2-success-fix,
        .swal2-success-line-tip,
        .swal2-success-line-long,
        .swal2-icon.swal2-success * {
            display: none !important;
        }

        .swal2-icon.swal2-success {
            position: relative !important;
            width: 80px !important;
            height: 80px !important;
            margin: 0 auto 20px auto !important;
            border: none !important;
            background: transparent !important;
        }

        .swal2-icon.swal2-success::before {
            content: '';
            position: absolute;
            width: 24px;
            height: 6px;
            background: #28a745;
            border-radius: 3px;
            bottom: 28px;
            left: 18px;
            transform: rotate(45deg);
        }

        .swal2-icon.swal2-success::after {
            content: '';
            position: absolute;
            width: 44px;
            height: 6px;
            background: #28a745;
            border-radius: 3px;
            bottom: 34px;
            left: 28px;
            transform: rotate(-45deg);
        }

        .swal2-confirm {
            background-color: #28a745 !important;
            border: none !important;
            border-radius: 8px !important;
            padding: 10px 28px !important;
            font-weight: 600 !important;
            font-size: 1rem !important;
            color: white !important;
            min-width: 80px;
        }

        .swal2-confirm:hover {
            background-color: #218838 !important;
        }

        .main-panel > .content-wrapper {
            background-color: #14162B !important;
        }
.container-scroller,
.container-fluid.page-body-wrapper {
    background-color: #14162B !important;
}

/* Fix for dropdown positioning and display */ 
         .navbar .navbar-menu-wrapper .navbar-nav .nav-item.dropdown .dropdown-menu { 
             position: absolute !important; 
             right: 0 !important;
            left: auto !important; 
             top: 100% !important; 
             z-index: 1000 !important; 
         } 
        
         .navbar .navbar-menu-wrapper .navbar-nav .nav-item.dropdown .dropdown-menu.show { 
             display: block !important; 
         } 


    </style>
</head>
<body class="dark-mode">
<div class="nirvana-content-bg-color container-scroller" style="margin-bottom: -20px">
    <div class="nirvana-content-bg-color container-fluid page-body-wrapper">
        <jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
        <jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />

        <div class="main-panel">
            <a class="btn btn-secondary" href="/ScanPlus-SOAR/dashboard/Alerts"
               style="background: none; border: none; margin-top: 13px; color: white; margin-left: -110%;">
                <i class="fas fa-arrow-left"></i>
            </a>

            <!-- Search -->
            <div style="display: flex; justify-content: flex-end;">
                <div class="input-group input-group-sm" style="width: 210px; margin-right: -71px;">
                    <input class="form-control form-control-navbar search-menu-box" type="search"
                           placeholder="Search" style="color: white;">
                </div>
            </div>

            <h3 style="margin-top: -3%; margin-left: 45%; color: #e97531;">Rules</h3>

            <div class="row" style="margin-top: -17%;">
                
                <div class="col-sm-1" style="max-width: 120px;">
                    <select class="form-control" id="severitySelect"
                            style="width: 140%;margin-left: 1216%;margin-top: 145px;"
                            onchange="onclickseverity(this.value)">
                        <option value="all" selected>All</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="critical">Critical</option>
                    </select>
                </div>
            </div>

            <div class="nirvana-content-bg-color content-wrapper" style="margin-left: -9%" id="chartid">
                <br>
                <div class="row" style="width: 102%;" id="allcases_data_div"></div>
                <i class="fa fa-spinner fa-spin" id="headerspinner"
                   style="font-size: 30px; position: absolute; left: 50%; top: 35%;"></i>
                <br>
            </div>

            <!-- Not Configured Modal -->
            <div class="modal fade bs-example-modal-lg" id="notConfigured" tabindex="-1">
                <div class="modal-dialog" style="width: fit-content;">
                    <div class="modal-content" style="width: 140%; height: 150%; margin-left: -7%; margin-top: 167px;">
                        <div class="modal-header">
                            <button type="button" class="close" data-bs-dismiss="modal" style="margin-right: -102%">
                                <span>×</span>
                            </button>
                            <h5 class="modal-title" style="margin-right: 49%">Not Configured</h5>
                        </div>
                        <div class="modal-body">
                            <div class="row">
                                <div class="col-md-12">
                                    <label for="notconfigur">Playbook: </label>
                                    <select class="form-control" id="notconfigur">
                                        <option>Please Select</option>
                                        <option value="Not Configured">Not Configured</option>
                                    </select>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-12 text-center" style="margin-top: 13px; margin-left: 42px;">
                                    <input type="submit" class="btn m-t-10" id="submit-notconfigured" value="Submit">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Assign Playbook Modal -->
            <div class="modal fade" id="assignToPlaybook1" tabindex="-1" role="dialog"
                 aria-labelledby="assignPlaybookModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered" role="document">
                    <div class="modal-content" style="width: 480px; margin: 0 auto; border-radius: 8px; overflow: hidden;">
                        <div class="modal-header text-center" style="background: #2c2f38; border-bottom: 1px solid #444; padding: 15px;">
                            <h5 class="modal-title w-100" id="assignPlaybookModalLabel"
                                style="color: #e97531; font-weight: 600; font-size: 1.2rem; margin: 0;">
                                Assign Playbooks to <span id="alertName"></span>
                            </h5>
                            <button type="button" class="close" data-dismiss="modal" style="color: #ccc; opacity: 1;">
                                <span>×</span>
                            </button>
                        </div>
                        <div class="modal-body" style="background: #1e2128; padding: 20px;">
                            <div class="search-container mb-3">
                                <input type="text" id="searchInput" placeholder="Search playbooks..."
                                       class="form-control form-control-sm" onkeyup="filterPlaybooks()">
                                <button id="clearBtn" onclick="clearSearch()"
                                        class="btn btn-sm btn-danger ml-2">Clear</button>
                            </div>
                            <div id="playbook1" style="max-height: 260px; overflow-y: auto; border: 1px solid #444; border-radius: 4px; background: #2c2f38;">
                                <!-- Injected by JS -->
                            </div>
                            <button type="button" class="btn btn-success btn-block mt-3" id="submit-action12">
                                Assign
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
<!-- SCRIPTS -->
<script src="<%=request.getContextPath()%>/resources/assests/js/jquery.min.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/js/bootstrap.bundle.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
<script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/datejs/moment.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/datejs/moment-timezone-with-data.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/sweetalert2@11.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/jszip.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/dataTables.select.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/js/showallcases.js"></script>
<script src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table.js"></script>
<script src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table-editable.js"></script>
<script src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-editable.js"></script>
<script src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table-resizable.js"></script>
<script src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/colResizable-1.5.source.js"></script>
<script src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/tableExport.js"></script>
<script src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table-export.js"></script>
<script src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/data-table-active.js"></script>
<script src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/jspdf.min.js"></script>
<script src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/jspdf.plugin.autotable.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/resources/dist/js/Lobibox.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>
<script src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

<script>
    $(function() {
        $('#datetimepicker').datetimepicker({
            icons: { time: "fa fa-clock-o", date: "fa fa-calendar", up: "fa fa-arrow-up", down: "fa fa-arrow-down" }
        });
    });
</script>
<script>
    $(document).ready(function() {
        console.log('Document ready - initializing dropdowns');
        
        // Initialize datetimepicker
        if ($.fn.datetimepicker) {
            $('#datetimepicker').datetimepicker({
                icons: { time: "fa fa-clock-o", date: "fa fa-calendar", up: "fa fa-arrow-up", down: "fa fa-arrow-down" }
            });
        }

        // Manual dropdown initialization as fallback
        $('#profileDropdown').on('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            var $dropdown = $(this).next('.dropdown-menu');
            var isShowing = $dropdown.hasClass('show');
            
            // Close all other dropdowns
            $('.dropdown-menu').removeClass('show');
            $('.dropdown-toggle').attr('aria-expanded', 'false');
            
            if (!isShowing) {
                $dropdown.addClass('show');
                $(this).attr('aria-expanded', 'true');
                console.log('Dropdown shown manually');
            } else {
                $(this).attr('aria-expanded', 'false');
                console.log('Dropdown hidden manually');
            }
        });

        // Close dropdown when clicking outside
        $(document).on('click', function(e) {
            if (!$(e.target).closest('.dropdown').length) {
                $('.dropdown-menu').removeClass('show');
                $('.dropdown-toggle').attr('aria-expanded', 'false');
            }
        });

        // Test if Bootstrap dropdown is working
        if ($.fn.dropdown) {
            console.log('Bootstrap dropdown plugin is available');
            // Initialize Bootstrap dropdowns
            $('.dropdown-toggle').dropdown();
        } else {
            console.warn('Bootstrap dropdown plugin NOT available - using manual implementation');
        }
    });

    // Fallback functions
    window.filterPlaybooks = window.filterPlaybooks || function() {
        console.log('filterPlaybooks function called');
    };
    
    window.clearSearch = window.clearSearch || function() {
        console.log('clearSearch function called');
    };
    
    window.onclickseverity = window.onclickseverity || function(value) {
        console.log('onclickseverity called with:', value);
    };
</script>
</body>
</html>