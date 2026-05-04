<%@ page contentType="text/html; charset=UTF-8"%>

<!DOCTYPE html>
<html lang="en">
<head>
    <!-- Required meta tags -->
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
    <title>ScanPlus-SOAR</title>

    <!-- jQuery (must come first) -->
    <script src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>

    <!-- Bootstrap 4 CSS -->
    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css">

    <!-- Font Awesome 5 -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css">

    <!-- SweetAlert2 -->
    <link href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css" rel="stylesheet" type="text/css">

    <!-- Other plugin CSS -->
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css" type="text/css">
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/dist/css/Lobibox.min.css">
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.css">
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css">
    <link rel="stylesheet" type="text/css" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.css">
    <link rel="stylesheet" type="text/css" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.min.css">
    <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
    <link href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css" rel="stylesheet" type="text/css">
    <link href="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.min.css" rel="stylesheet">
    <link href="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.css" rel="stylesheet">

    <!-- Layout styles -->
    <link rel="stylesheet" href="<%=request.getContextPath()%>/static/assets/css/style.css">
    <link rel="shortcut icon" href="<%=request.getContextPath()%>/static/assets/images/favicon.ico">

    <!-- Prevent back button -->
    <script language="javascript" type="text/javascript">
        window.location.hash = "no-back-button";
        window.location.hash = "Again-No-back-button";
        window.onhashchange = function() { window.location.hash = "no-back-button"; }
    </script>

    <!-- All Custom Styles -->
    <style type="text/css">
        /* [All previous styles unchanged - omitted for brevity] */

        /* === NEW FILTER UI – MODERN & COMPACT === */
        .soar-filter-options {
            display: flex;
            flex-direction: column;
            gap: 12px;
            padding: 8px 0;
        }

        .soar-filter-group {
            display: flex;
            flex-direction: column;
            gap: 5px;
            background-color: #1a1d26;
            padding: 10px 12px;
            border-radius: 6px;
            border: 1px solid #2a3038;
            transition: all 0.2s ease;
        }

        .soar-filter-group:hover {
            border-color: #e97531;
            box-shadow: 0 0 8px rgba(233, 117, 49, 0.15);
        }

        .soar-filter-group label {
            font-size: 13px;
            font-weight: 600;
            color: #e97531;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 2px;
        }

        .soar-filter-group select,
        .soar-filter-group input {
            width: 100%;
            height: 36px;
            padding: 0 10px;
            font-size: 14px;
            background-color: #13152a;
            color: white;
            border: 1px solid #444;
            border-radius: 4px;
            outline: none;
            transition: border 0.2s ease;
        }

        .soar-filter-group select:focus,
        .soar-filter-group input:focus {
            border-color: #e97531;
            box-shadow: 0 0 0 2px rgba(233, 117, 49, 0.2);
        }

        .soar-filter-group input::placeholder {
            color: #888;
            font-style: italic;
        }

        /* Stacked Date Range – Clean & Aligned */
        .soar-date-range {
            display: flex;
            flex-direction: column;
            gap: 6px;
        }

        .soar-date-range input[type="date"] {
            width: 100%;
            height: 36px;
            padding: 0 10px;
            font-size: 14px;
            background-color: #13152a;
            color: white;
            border: 1px solid #444;
            border-radius: 4px;
            appearance: none;
            -webkit-appearance: none;
        }

        .soar-date-range input[type="date"]::-webkit-calendar-picker-indicator {
            filter: invert(0.7);
            cursor: pointer;
        }

        .soar-date-range input[type="date"]:focus {
            border-color: #e97531;
            box-shadow: 0 0 0 2px rgba(233, 117, 49, 0.2);
        }

        /* [Rest of your existing styles - keep all] */
        :root {
            --primary: #2c3e50;
            --secondary: #3498db;
            --success: #2ecc71;
            --warning: #f39c12;
            --danger: #e74c3c;
            --light: #ecf0f1;
            --dark: #34495e;
            --gray: #95a5a6;
            --sidebar-width: 280px;
            --action-panel-width: 320px;
            --header-height: 70px;
        }

        .soar-dashboard-container {
            display: flex;
            flex: 1;
            overflow: hidden;
            background-color: #191c24;
            margin-top: -36px;
            height: calc(100vh - 140px);
            min-height: 600px;
        }

        .soar-sidebar {
            width: var(--sidebar-width);
            background-color: #13152a;
            padding: 20px;
            box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1);
            overflow-y: auto;
            flex-shrink: 0;
            border-right: 1px solid #444;
        }

        .soar-sidebar-section {
            margin-bottom: 25px;
        }

        .soar-sidebar-section h3 {
            color: #e97531;
            margin-bottom: 15px;
            font-size: 16px;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .soar-sidebar-section h3 i {
            color: var(--secondary);
        }

        .soar-main-content {
            flex: 1;
            padding: 20px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            min-width: 0;
        }

        .soar-tabs-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            border-bottom: 1px solid #444;
            padding-bottom: 15px;
            flex-wrap: wrap;
            gap: 15px;
        }

        .soar-tabs {
            display: flex;
            flex-shrink: 0;
        }

        .soar-tab {
            padding: 12px 25px;
            cursor: pointer;
            font-weight: 500;
            border-bottom: 3px solid transparent;
            transition: all 0.3s;
            color: white;
            white-space: nowrap;
        }

        .soar-tab.active {
            border-bottom: 3px solid #e97531;
            color: #e97531;
        }

        .soar-filters-container {
            display: flex;
            align-items: center;
            gap: 15px;
            flex-wrap: nowrap;
            justify-content: flex-end;
        }

        .soar-category-dropdown, .soar-quick-filters {
            display: flex;
            align-items: center;
            gap: 8px;
            flex-wrap: nowrap;
        }

        .soar-category-dropdown label {
            color: white;
            font-weight: 500;
            font-size: 14px;
            white-space: nowrap;
        }

        .soar-category-dropdown select, .soar-quick-filters select,
        .soar-quick-filters input {
            padding: 8px 12px;
            border: 1px solid #444;
            border-radius: 4px;
            background-color: #13152a;
            color: white;
            min-width: 150px;
            font-size: small;
        }

        .soar-runbooks-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 20px;
            flex: 1;
            overflow-y: auto;
            padding: 5px;
        }

        .soar-runbook-card {
            background-color: #13152a;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            padding: 20px;
            transition: transform 0.3s, box-shadow 0.3s;
            border: 1px solid #444;
            height: fit-content;
        }

        .soar-runbook-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }

        .soar-runbook-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 15px;
        }

        .soar-runbook-title {
            font-size: 18px;
            font-weight: 600;
            color: white;
            word-break: break-word;
        }

        .soar-status-badge {
            padding: 4px 10px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 500;
            flex-shrink: 0;
            margin-left: 10px;
        }

        .soar-status-active { background-color: rgba(46, 204, 113, 0.2); color: var(--success); }
        .soar-status-pending { background-color: rgba(52, 152, 219, 0.2); color: var(--secondary); }
        .soar-status-in-progress { background-color: rgba(243, 156, 18, 0.2); color: var(--warning); }
        .soar-status-completed { background-color: rgba(46, 204, 113, 0.2); color: var(--success); }
        .soar-status-failed { background-color: rgba(231, 76, 60, 0.2); color: var(--danger); }

        .soar-runbook-meta {
            display: flex;
            justify-content: space-between;
            margin-bottom: 15px;
            font-size: 14px;
            color: #ccc;
            flex-wrap: wrap;
            gap: 10px;
        }

        .soar-runbook-category {
            display: inline-block;
            padding: 3px 8px;
            background-color: #2a3038;
            border-radius: 4px;
            font-size: 12px;
            color: white;
        }

        .soar-runbook-actions {
            display: flex;
            justify-content: space-between;
            margin-top: 15px;
            gap: 5px;
            flex-wrap: wrap;
        }

        .soar-action-btn {
            padding: 8px 12px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
            font-weight: 500;
            transition: background-color 0.2s;
            display: flex;
            align-items: center;
            gap: 5px;
            flex: 1;
            min-width: 60px;
            justify-content: center;
        }

        .soar-btn-run { background-color: var(--success); color: white; }
        .soar-btn-edit { background-color: var(--secondary); color: white; }
        .soar-btn-clone { background-color: var(--warning); color: white; }
        .soar-btn-delete { background-color: var(--danger); color: white; }
        .soar-action-btn:hover { opacity: 0.9; }

        .soar-action-panel {
            width: var(--action-panel-width);
            background-color: #13152a;
            padding: 20px;
            box-shadow: -2px 0 5px rgba(0, 0, 0, 0.1);
            overflow-y: auto;
            border-left: 1px solid #444;
            flex-shrink: 0;
        }

        .soar-create-runbook-btn {
            background-color: #e97531;
            color: white;
            border: none;
            padding: 12px 20px;
            border-radius: 4px;
            font-weight: 500;
            cursor: pointer;
            width: 100%;
            margin-bottom: 25px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            transition: background-color 0.3s;
        }

        .soar-create-runbook-btn:hover {
            background-color: #d16427;
        }

        .soar-stats-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
        }

        .soar-stat-card {
            background-color: #2a3038;
            border-radius: 6px;
            padding: 15px;
            text-align: center;
        }

        .soar-stat-card .value {
            font-size: 24px;
            font-weight: 700;
            margin-bottom: 5px;
            color: white;
        }

        .soar-stat-card .label {
            font-size: 12px;
            color: #ccc;
        }

        .soar-modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            z-index: 1000;
            align-items: center;
            justify-content: center;
        }

        .soar-modal.show {
            display: flex;
        }

        .soar-modal-content {
            background-color: #13152a;
            border-radius: 8px;
            width: 80%;
            max-width: 500px;
            max-height: 70vh;
            overflow-y: auto;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            border: 1px solid #444;
            margin-top: 50px;
        }

        .soar-modal-header {
            padding: 20px;
            border-bottom: 1px solid #444;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .soar-modal-header h2 {
            color: white;
            font-size: 20px;
        }

        .soar-close-modal {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #ccc;
        }

        .soar-modal-body {
            padding: 20px;
        }

        .soar-form-group {
            margin-bottom: 20px;
        }

        .soar-form-group label {
            display: block;
            margin-bottom: 8px;
            font-weight: 500;
            color: white;
        }

        .soar-form-group input, .soar-form-group select, .soar-form-group textarea {
            width: 100%;
            padding: 10px 12px;
            border: 1px solid #444;
            border-radius: 4px;
            font-size: 14px;
            background-color: #13152a;
            color: white;
        }

        .soar-form-group textarea {
            min-height: 100px;
            resize: vertical;
        }

        .soar-step-actions {
            margin-top: 10px;
            display: flex;
            gap: 10px;
        }

        .soar-step-action-btn {
            padding: 8px 15px;
            background-color: #2a3038;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 14px;
            display: flex;
            align-items: center;
            gap: 5px;
            color: white;
        }

        .soar-step-action-btn:hover {
            background-color: #3a4048;
        }

        .soar-modal-footer {
            padding: 20px;
            border-top: 1px solid #444;
            display: flex;
            justify-content: flex-end;
            gap: 10px;
        }

        .soar-btn {
            padding: 10px 20px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-weight: 500;
        }

        .soar-btn-primary {
            background-color: #e97531;
            color: white;
        }

        .soar-btn-secondary {
            background-color: #2a3038;
            color: white;
        }

        .soar-notification-area {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1100;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .soar-notification {
            background-color: #13152a;
            border-radius: 6px;
            padding: 15px;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.15);
            display: flex;
            align-items: center;
            gap: 10px;
            max-width: 350px;
            animation: soarSlideIn 0.3s ease-out;
            border-left: 4px solid;
        }

        .soar-notification.success { border-left-color: var(--success); }
        .soar-notification.warning { border-left-color: var(--warning); }
        .soar-notification.error { border-left-color: var(--danger); }

        .soar-notification i {
            font-size: 20px;
        }

        .soar-notification.success i { color: var(--success); }
        .soar-notification.warning i { color: var(--warning); }
        .soar-notification.error i { color: var(--danger); }

        .soar-notification-content {
            flex: 1;
        }

        .soar-notification-title {
            font-weight: 600;
            margin-bottom: 3px;
            color: white;
        }

        .soar-notification-message {
            font-size: 14px;
            color: #ccc;
        }

        .soar-close-notification {
            background: none;
            border: none;
            cursor: pointer;
            color: #ccc;
        }

        @keyframes soarSlideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }

        @media (max-width: 1200px) {
            .soar-action-panel { display: none; }
            .soar-filters-container { flex-wrap: wrap; }
            .soar-sidebar { width: 250px; }
        }

        @media (max-width: 992px) {
            .soar-sidebar { width: 220px; }
            .soar-runbooks-grid { grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); }
        }

        @media (max-width: 768px) {
            .soar-sidebar { display: none; }
            .soar-runbooks-grid { grid-template-columns: 1fr; }
            .soar-tabs-container { flex-direction: column; align-items: flex-start; gap: 15px; }
            .soar-filters-container { width: 100%; justify-content: space-between; }
            .soar-action-panel { display: none; }
        }

        @media (max-width: 576px) {
            .soar-tabs { flex-direction: column; width: 100%; }
            .soar-tab { width: 100%; text-align: center; }
            .soar-filters-container { flex-direction: column; align-items: stretch; }
            .soar-category-dropdown, .soar-quick-filters { width: 100%; }
            .soar-category-dropdown select, .soar-quick-filters select,
            .soar-quick-filters input { width: 100%; }
        }
    </style>
</head>
<body class="dark-mode">
<div class="container-scroller">
    <jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
    <jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />

    <div class="container-fluid page-body-wrapper">
        <div class="main-panel" style="width: 100%;">
            <div style="width: 118%; margin-left: -9%; margin-top: 5%;">

                <!-- SOAR Runbook Dashboard Content -->
                <div class="soar-dashboard-container">
                    <!-- Left Sidebar -->
                    <div class="soar-sidebar">
                        <div class="soar-sidebar-section">
                            <h3><i class="fas fa-filter"></i> Filter Options</h3>
                            <div class="soar-filter-options">
                                <div class="soar-filter-group">
                                    <label for="soarStatusFilter">Status</label>
                                    <select id="soarStatusFilter">
                                        <option value="all">All</option>
                                        <option value="active">Active</option>
                                        <option value="pending">Pending</option>
                                        <option value="in-progress">In Progress</option>
                                        <option value="completed">Completed</option>
                                        <option value="failed">Failed</option>
                                    </select>
                                </div>
                                <div class="soar-filter-group">
                                    <label for="soarNameSearch">Search by Name</label>
                                    <input type="text" id="soarNameSearch" placeholder="Enter runbook name">
                                </div>
                                <div class="soar-filter-group">
                                    <label>Last Modified</label>
                                    <div class="soar-date-range">
                                        <input type="date" id="soarStartDate" class="form-control">
                                        <input type="date" id="soarEndDate" class="form-control">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Main Content -->
                    <div class="soar-main-content">
                        <div class="soar-tabs-container">
                            <div class="soar-tabs">
                                <div class="soar-tab active" data-tab="prebuilt">Pre-built Runbooks</div>
                                <div class="soar-tab" data-tab="custom">Custom Runbooks</div>
                            </div>
                            <div class="soar-filters-container">
                                <div class="soar-category-dropdown">
                                    <label for="soarCategoryFilter">Category:</label>
                                    <select id="soarCategoryFilter">
                                        <option value="all">All Categories</option>
                                        <option value="security">Security</option>
                                        <option value="infrastructure">Infrastructure</option>
                                        <option value="cloud">Cloud</option>
                                        <option value="audit">Audit</option>
                                    </select>
                                </div>
                                <div class="soar-quick-filters">
                                    <select id="soarQuickStatusFilter">
                                        <option value="all">All Status</option>
                                        <option value="active">Active</option>
                                        <option value="pending">Pending</option>
                                        <option value="in-progress">In Progress</option>
                                        <option value="completed">Completed</option>
                                        <option value="failed">Failed</option>
                                    </select>
                                    <input type="text" id="soarQuickSearch" placeholder="Search runbooks...">
                                </div>
                            </div>
                        </div>

                        <div class="soar-runbooks-grid" id="soarRunbooksContainer"></div>
                    </div>

                    <!-- Right Action Panel -->
                    <div class="soar-action-panel">
                        <button class="soar-create-runbook-btn" id="soarCreateRunbookBtn">
                            <i class="fas fa-plus"></i> Create New Runbook
                        </button>
                        <div class="soar-stats-container">
                            <h3>Statistics & Insights</h3>
                            <div class="soar-stats-grid">
                                <div class="soar-stat-card">
                                    <div class="value" id="totalCount">--</div>
                                    <div class="label">Total Runbooks</div>
                                </div>
                                <div class="soar-stat-card">
                                    <div class="value" id="activeCount">--</div>
                                    <div class="label">Active Runbooks</div>
                                </div>
                                <div class="soar-stat-card">
                                    <div class="value" id="completedCount">--</div>
                                    <div class="label">Completed</div>
                                </div>
                                <div class="soar-stat-card">
                                    <div class="value" id="failedCount">--</div>
                                    <div class="label">Failed Runbooks</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Create/Edit Runbook Modal -->
                <div class="soar-modal" id="soarCreateRunbookModal">
                    <div class="soar-modal-content">
                        <div class="soar-modal-header">
                            <h2 id="soarModalTitle">Create New Runbook</h2>
                            <button class="soar-close-modal">×</button>
                        </div>
                        <div class="soar-modal-body">
                            <input type="hidden" id="soarRunbookId">
                            <div class="soar-form-group">
                                <label for="soarRunbookName">Runbook Name</label>
                                <input type="text" id="soarRunbookName" placeholder="Enter runbook name">
                            </div>
                            <div class="soar-form-group">
                                <label for="soarRunbookDescription">Description</label>
                                <textarea id="soarRunbookDescription" placeholder="Enter runbook description"></textarea>
                            </div>
                            <div class="soar-form-group">
                                <label for="soarRunbookCategory">Category</label>
                                <select id="soarRunbookCategory">
                                    <option value="prebuilt">Pre-built</option>
                                    <option value="custom">Custom</option>
                                    <option value="security">Security</option>
                                    <option value="infrastructure">Infrastructure</option>
                                    <option value="cloud">Cloud</option>
                                    <option value="audit">Audit</option>
                                </select>
                            </div>
                            <div class="soar-form-group">
                                <label>Step-by-Step Instructions</label>
                                <div id="soarStepsContainer">
                                    <div class="step"><input type="text" placeholder="Enter step description"></div>
                                </div>
                                <div class="soar-step-actions">
                                    <button class="soar-step-action-btn" id="soarAddStepBtn"><i class="fas fa-plus"></i> Add Step</button>
                                    <button class="soar-step-action-btn" id="soarAddTriggerBtn"><i class="fas fa-bolt"></i> Add Trigger</button>
                                </div>
                            </div>
                        </div>
                        <div class="soar-modal-footer">
                            <button class="soar-btn soar-btn-secondary" id="soarCancelRunbookBtn">Cancel</button>
                            <button class="soar-btn soar-btn-primary" id="soarSaveRunbookBtn">Save Runbook</button>
                        </div>
                    </div>
                </div>

				<!-- RUNBOOK EXECUTION MODAL -->
					<div class="soar-modal" id="soarExecutionModal">
						<div class="soar-modal-content">
							<div class="soar-modal-header">
								<h2>Runbook Execution</h2>
								<button class="soar-close-modal">×</button>
							</div>
							<div class="soar-modal-body">
								<h3 id="soarExecutingRunbookName">Network Outage Recovery</h3>
								<div class="progress-bar-container" style="margin: 20px 0;">
									<div
										style="height: 10px; background-color: #444; border-radius: 5px; overflow: hidden;">
										<div id="soarExecutionProgress"
											style="height: 100%; width: 30%; background-color: #e97531;"></div>
									</div>
									<div
										style="text-align: center; margin-top: 5px; font-size: 14px; color: white;">
										Step <span id="currentStep">3</span> of <span id="totalSteps">10</span>
									</div>
								</div>
								<div class="soar-execution-logs">
									<h4>Execution Logs</h4>
									<div id="executionLogBox"
										style="background-color: #2a3038; padding: 15px; border-radius: 4px; height: 200px; overflow-y: auto; font-family: monospace; font-size: 13px; color: white;">
										<div>[10:15:30] Starting runbook execution...</div>
										<div>[10:15:31] Step 1: Identify network outage source -
											COMPLETED</div>
										<div>[10:15:35] Step 2: Isolate affected network
											segments - COMPLETED</div>
										<div>[10:15:40] Step 3: Initiate backup network routes -
											IN PROGRESS</div>
										<div>[10:15:42] Establishing connection to backup
											router...</div>
									</div>
								</div>
							</div>
							<div class="soar-modal-footer">
								<button class="soar-btn soar-btn-secondary"
									id="soarCancelExecutionBtn">Cancel Execution</button>
							</div>
						</div>
					</div>


					<!-- Notification Area -->
                <div class="soar-notification-area" id="soarNotificationArea"></div>
            </div>

            <jsp:include page="/WEB-INF/views/alertsFooter.jsp" />
        </div>
    </div>
</div>

<!-- Scripts -->
<script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.5.2/dist/umd/popper.min.js"></script>
<script src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
<script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/highcharts.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/js/soaralerts.js"></script>
<script src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/resources/dist/js/Lobibox.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/resources/dist/js/notification-active.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/jszip.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/dataTables.select.min.js"></script>
<script src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
<script type="text/javascript" src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>

<!-- SOAR Runbook Dashboard JavaScript -->
<script>
    const contextPath = '<%=request.getContextPath()%>';
    let allRunbooks = [];
    let currentEditId = null;

    function loadRunbooks() {
        $.ajax({
            url: contextPath + '/runbook/getRunbooks',
            type: 'GET',
            success: function (jsonStr) {
                try {
                    allRunbooks = JSON.parse(jsonStr);
                    renderRunbooks(allRunbooks);
                } catch (e) {
                    console.error("Parse error:", e);
                    Swal.fire('Error', 'Invalid data from server.', 'error');
                }
            },
            error: function () {
                Swal.fire('Error', 'Failed to load runbooks.', 'error');
            }
        });
    }

    function renderRunbooks(runbooks) {
        const container = $('#soarRunbooksContainer');
        container.empty();

        runbooks.forEach(rb => {
            const statusClass = {
                'active': 'soar-status-active',
                'pending': 'soar-status-pending',
                'in-progress': 'soar-status-in-progress',
                'completed': 'soar-status-completed',
                'failed': 'soar-status-failed'
            }[rb.status] || 'soar-status-active';

            const statusText = rb.status.charAt(0).toUpperCase() + rb.status.slice(1).replace('-', ' ');

            const card = `
                <div class="soar-runbook-card" data-id="${rb.runbookId}">
                    <div class="soar-runbook-header">
                        <div class="soar-runbook-title">${rb.runbookName}</div>
                        <div class="soar-status-badge ${statusClass}">${statusText}</div>
                    </div>
                    <p style="font-size: 14px; color: #ccc; margin: 10px 0;">${rb.description || 'No description'}</p>
                    <div class="soar-runbook-meta">
                        <span class="soar-runbook-category">${rb.category || 'Custom'}</span>
                        <span>Last Updated: ${rb.updatedDate || 'N/A'}</span>
                    </div>
                    <div class="soar-runbook-actions">
                    
                    <button class="soar-action-btn soar-btn-run" onclick="runRunbook(${rb.runbookId})">
                    <i class="fas fa-play"></i> Run
                </button>
                        <button class="soar-action-btn soar-btn-edit" onclick="editRunbook(${rb.runbookId})">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="soar-action-btn soar-btn-delete" onclick="deleteRunbook(${rb.runbookId})">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>`;
            container.append(card);
        });

        $('#totalCount').text(runbooks.length);
        $('#activeCount').text(runbooks.filter(r => r.status === 'active').length);
        $('#completedCount').text(runbooks.filter(r => r.status === 'completed').length);
        $('#failedCount').text(runbooks.filter(r => r.status === 'failed').length);
    }

    function applyFilters() {
        let filtered = allRunbooks.slice();

        const name = $('#soarNameSearch').val().trim().toLowerCase();
        if (name) {
            filtered = filtered.filter(r => r.runbookName.toLowerCase().includes(name));
        }

        const status = $('#soarStatusFilter').val();
        if (status && status !== 'all') {
            filtered = filtered.filter(r => r.status === status);
        }

        const start = $('#soarStartDate').val();
        const end = $('#soarEndDate').val();
        if (start) filtered = filtered.filter(r => !r.updatedDate || r.updatedDate >= start);
        if (end) filtered = filtered.filter(r => !r.updatedDate || r.updatedDate <= end);

        const quickSearch = $('#soarQuickSearch').val().trim().toLowerCase();
        if (quickSearch) {
            filtered = filtered.filter(r => r.runbookName.toLowerCase().includes(quickSearch));
        }

        const quickStatus = $('#soarQuickStatusFilter').val();
        if (quickStatus && quickStatus !== 'all') {
            filtered = filtered.filter(r => r.status === quickStatus);
        }

        renderRunbooks(filtered);
    }

    $.debounce = function(delay, fn) {
        let timer;
        return function() {
            clearTimeout(timer);
            timer = setTimeout(() => fn.apply(this, arguments), delay);
        };
    };

    $(document).on('input', '#soarNameSearch, #soarQuickSearch', $.debounce(300, applyFilters));
    $(document).on('change', '#soarStatusFilter, #soarQuickStatusFilter, #soarStartDate, #soarEndDate', applyFilters);

    // EDIT RUNBOOK
    window.editRunbook = function(id) {
        const runbook = allRunbooks.find(r => r.runbookId === id);
        if (!runbook) {
            Swal.fire('Error', 'Runbook not found.', 'error');
            return;
        }

        currentEditId = id;
        $('#soarModalTitle').text('Edit Runbook');
        $('#soarSaveRunbookBtn').text('Update Runbook');
        $('#soarRunbookId').val(id);
        $('#soarRunbookName').val(runbook.runbookName);
        $('#soarRunbookDescription').val(runbook.description || '');
        $('#soarRunbookCategory').val(runbook.category || 'custom');
        $('#soarStepsContainer').html('<div class="step"><input type="text" placeholder="Enter step description"></div>');

        $('#soarCreateRunbookModal').addClass('show');
    };

    // RESET FORM
    function resetCreateForm() {
        currentEditId = null;
        $('#soarModalTitle').text('Create New Runbook');
        $('#soarSaveRunbookBtn').text('Save Runbook');
        $('#soarRunbookId').val('');
        $('#soarRunbookName').val('');
        $('#soarRunbookDescription').val('');
        $('#soarRunbookCategory').val('custom');
        $('#soarStepsContainer').html('<div class="step"><input type="text" placeholder="Enter step description"></div>');
    }

    $('#soarCreateRunbookBtn').on('click', function () {
        resetCreateForm();
        $('#soarCreateRunbookModal').addClass('show');
    });

    $('#soarSaveRunbookBtn').on('click', function () {
        const runbookName = $('#soarRunbookName').val().trim();
        const description = $('#soarRunbookDescription').val().trim();
        const category = $('#soarRunbookCategory').val();

        if (!runbookName || !description) {
            Swal.fire({ icon: 'error', title: 'Missing Fields', text: 'Name and Description required!', confirmButtonColor: '#e97531' });
            return;
        }

        const data = {
            runbookName,
            description,
            category: category || 'custom',
            status: 'active',
            updatedBy: 'admin'
        };

        if (currentEditId) {
            data.runbookId = currentEditId;
        }

        const url = currentEditId 
            ? contextPath + '/runbook/updateRunbook' 
            : contextPath + '/runbook/saveRunbook';

        $.ajax({
            url: url,
            type: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(data),
            success: function (response) {
                let result = typeof response === 'string' ? JSON.parse(response) : response;
                if (result.success) {
                    $('#soarCreateRunbookModal').removeClass('show');
                    resetCreateForm();
                    loadRunbooks();
                    const action = currentEditId ? 'Updated' : 'Created';
                    Swal.fire({ 
                        icon: 'success', 
                        title: action + '!', 
                        text: `"${runbookName}" ${action.toLowerCase()}.`, 
                        timer: 2500, 
                        toast: true, 
                        position: 'top-end', 
                        background: '#13152a', 
                        color: '#fff' 
                    });
                } else {
                    Swal.fire('Failed', result.message || 'Error', 'error');
                }
            },
            error: function () {
                Swal.fire('Error', 'Server unreachable.', 'error');
            }
        });
    });

    $('#soarAddStepBtn').on('click', () => {
        $('#soarStepsContainer').append('<div class="step"><input type="text" placeholder="Enter step description"></div>');
    });

    $('.soar-close-modal, #soarCancelRunbookBtn').on('click', () => {
        $('#soarCreateRunbookModal').removeClass('show');
    });

    $(window).on('click', e => {
        if ($(e.target).hasClass('soar-modal')) $('.soar-modal').removeClass('show');
    });

    window.deleteRunbook = function(id) {
        Swal.fire({
            title: 'Delete Runbook?', text: "This cannot be undone!", icon: 'warning',
            showCancelButton: true, confirmButtonColor: '#e74c3c', cancelButtonColor: '#6c757d',
            confirmButtonText: 'Yes, delete!', background: '#13152a', color: '#fff',width: '300px'
        }).then(result => {
            if (result.isConfirmed) {
                $.ajax({
                    url: contextPath + '/runbook/deleteRunbook',
                    type: 'POST',
                    data: { RUNBOOK_ID: id },
                    success: function(response) {
                        let res = typeof response === 'string' ? JSON.parse(response) : response;
                        if (res.success) {
                            loadRunbooks();
                            Swal.fire({ icon: 'success', title: 'Deleted!', text: res.message, timer: 2000, toast: true, position: 'top-end', background: '#13152a', color: '#fff' });
                        } else {
                            Swal.fire('Error', res.message || 'Delete failed', 'error');
                        }
                    },
                    error: () => Swal.fire('Error', 'Server error.', 'error')
                });
            }
        });
    };
 // === RUN RUNBOOK EXECUTION ===
    let executionInterval = null;

    window.runRunbook = function(id) {
        const runbook = allRunbooks.find(r => r.runbookId === id);
        if (!runbook) return;

        // Set runbook name
        $('#soarExecutingRunbookName').text(runbook.runbookName);

        // Reset progress
        $('#soarExecutionProgress').css('width', '0%');
        $('#currentStep').text('1');
        $('#totalSteps').text('10');
        $('#executionLogBox').empty();

        // Open modal
        $('#soarExecutionModal').addClass('show');

        // Simulate steps
        let step = 1;
        const steps = [
            "Identify network outage source",
            "Isolate affected network segments",
            "Initiate backup network routes",
            "Establishing connection to backup router...",
            "Reroute traffic via backup path",
            "Verify connectivity on backup",
            "Monitor latency and packet loss",
            "Notify network operations team",
            "Update incident ticket",
            "Close runbook - recovery complete"
        ];

        const addLog = (msg, status = '') => {
            const time = new Date().toLocaleTimeString('en-US', { hour12: false });
            const color = status === 'completed' ? '#2ecc71' : status === 'progress' ? '#f39c12' : '#fff';
            $('#executionLogBox').append(
                `<div style="color: ${color}">[${time}] ${msg}</div>`
            ).scrollTop(1e9);
        };

        clearInterval(executionInterval);
        executionInterval = setInterval(() => {
            if (step > 10) {
                clearInterval(executionInterval);
                addLog(`Step 10: ${steps[9]} - COMPLETED`, 'completed');
                addLog(`[Execution completed successfully]`, 'completed');
                $('#soarExecutionProgress').css('width', '100%');
                $('#currentStep').text('10');
                return;
            }

            const progress = (step / 10) * 100;
            $('#soarExecutionProgress').css('width', progress + '%');
            $('#currentStep').text(step);

            if (step === 1) addLog('Starting runbook execution...');
            addLog(`Step ${step}: ${steps[step-1]} - ${step < 10 ? 'IN PROGRESS' : 'COMPLETED'}`, step < 10 ? 'progress' : 'completed');

            step++;
        }, 1800);
    };

    // Cancel Execution
    $(document).on('click', '#soarCancelExecutionBtn, #soarExecutionModal .soar-close-modal', function() {
        if (executionInterval) clearInterval(executionInterval);
        $('#soarExecutionModal').removeClass('show');
        $('#executionLogBox').append('<div style="color: #e74c3c">[Execution cancelled by user]</div>').scrollTop(1e9);
    });

    // Close modal on backdrop click
    $(window).on('click', function(e) {
        if ($(e.target).hasClass('soar-modal')) {
            $('.soar-modal').removeClass('show');
            if (executionInterval) clearInterval(executionInterval);
        }
    });
    $(document).ready(() => loadRunbooks());
</script>
</body>
</html>