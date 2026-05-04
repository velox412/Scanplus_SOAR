<%@ page contentType="text/html; charset=UTF-8"%>
<%@ page isELIgnored="false"%>

<!DOCTYPE html>
<html lang="en">
<head>

<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SOAR</title>
<!-- plugins:css -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/dist/css/Lobibox.min.css">

<link
	href="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.css"
	rel="stylesheet" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.css">
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<!-- endinject -->
<!-- Plugin css for this page -->

<!-- End plugin css for this page -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">


<link rel="stylesheet"
	href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-datepicker/1.9.0/css/bootstrap-datepicker.min.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/flags32.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">

<!-- SweetAlert 1.x CSS -->
<link rel="stylesheet"
	href="https://cdnjs.cloudflare.com/ajax/libs/sweetalert/1.1.3/sweetalert.min.css">

<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.min.css"
	rel="stylesheet" />
<link
	href="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.css"
	rel="stylesheet" />

<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">
label:not(.form-check-label):not(.custom-file-label) {
	font-weight: 100 !important;
	font-size: 0 .75rem !important;
}

.dark-mode .custom-file-label, .dark-mode .custom-file-label::after,
	.dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus)
	{
	border-color: #6c757d;
	border: 1 px solid #6c757d;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

h2 {
	background-color: #191c24 !important;
}

.sweet-cancel {
	margin-top: -13% !important;
	margin-left: 45% !important;
	background-color: rgb(48, 133, 214) !important;
}

.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
	font-size: 12px;
}

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5%;
}

.dataTables_scrollBody::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #454d55;
}

.dataTables_scrollBody::-webkit-scrollbar {
	width: 12px;
	background-color: #454d55;
}

.dataTables_scrollBody::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #63676b;
}
</style>

<style type="text/css">
.form-control {
	font-size: 0.75rem !important;
}

.form-group {
	font-size: 0.78rem !important;
}

.modal-body {
	font-size: 0.80rem !important;
}

.dataTables_scrollBody::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #454d55;
}

.dataTables_scrollBody::-webkit-scrollbar {
	width: 12px;
	background-color: #454d55;
}

.dataTables_scrollBody::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #63676b;
}

.card-title {
	float: none !important;
	text-align: center !important;
	color: #fff !important;
}

.nirvana-summary-title {
	font-size: 12px;
}

.nirvana-summary-value {
	font-size: 14px;
	color: #e97531;
}

.nirvana-card-color {
	background-color: #13152a !important;
}

.nirvana-summary-card {
	border-top: 0xp solid #3365f1 !important;
	border-bottom: 2px solid #3365f1 !important;
	padding: 0px 0px !important;
	background-color: rgb(21 37 48/ 93%) !important;
	margin-top: 1%;
}

.nirvana-card-border-r {
	border-right: 0xp solid #ffffff !important;
}

.nirvana-content-bg-color {
	background-color: #1e1e2f !important;
}

.nirvana-stick-to-top {
	padding: 0px 0.75rem !important;
}
</style>
<!-- endinject -->
<style type="text/css">
.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

.btn-group>.btn:not(:last-child):not(.dropdown-toggle) {
	border-top-right-radius: 4;
	border-bottom-right-radius: 4;
	background-color: seagreen;
}

.btn-group .btn+.btn, .fc .fc-button-group .btn+.btn, .btn-group .fc button+.btn,
	.fc .btn-group button+.btn, .fc .fc-button-group button+.btn,
	.btn-group .ajax-upload-dragdrop .ajax-file-upload+.btn,
	.ajax-upload-dragdrop .btn-group .ajax-file-upload+.btn, .fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+.btn,
	.ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+.btn,
	.btn-group .sweet-alert .sa-button-container .sa-confirm-button+.btn,
	.sweet-alert .sa-button-container .btn-group .sa-confirm-button+.btn, .fc .fc-button-group .sweet-alert .sa-button-container .sa-confirm-button+.btn,
	.sweet-alert .sa-button-container .fc .fc-button-group .sa-confirm-button+.btn,
	.btn-group .wizard>.actions a+.btn, .wizard>.actions .btn-group a+.btn,
	.fc .fc-button-group .wizard>.actions a+.btn, .wizard>.actions .fc .fc-button-group a+.btn,
	.btn-group .fc .btn+button, .fc .btn-group .btn+button, .fc .fc-button-group .btn+button,
	.btn-group .fc button+button, .fc .btn-group button+button, .fc .fc-button-group button+button,
	.btn-group .ajax-upload-dragdrop .fc .ajax-file-upload+button, .fc .btn-group .ajax-upload-dragdrop .ajax-file-upload+button,
	.ajax-upload-dragdrop .btn-group .fc .ajax-file-upload+button, .fc .ajax-upload-dragdrop .btn-group .ajax-file-upload+button,
	.fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+button,
	.ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+button,
	.btn-group .sweet-alert .sa-button-container .fc .sa-confirm-button+button,
	.fc .btn-group .sweet-alert .sa-button-container .sa-confirm-button+button,
	.sweet-alert .sa-button-container .btn-group .fc .sa-confirm-button+button,
	.fc .sweet-alert .sa-button-container .btn-group .sa-confirm-button+button,
	.fc .fc-button-group .sweet-alert .sa-button-container .sa-confirm-button+button,
	.sweet-alert .sa-button-container .fc .fc-button-group .sa-confirm-button+button,
	.btn-group .wizard>.actions .fc a+button, .fc .btn-group .wizard>.actions a+button,
	.wizard>.actions .btn-group .fc a+button, .fc .wizard>.actions .btn-group a+button,
	.fc .fc-button-group .wizard>.actions a+button, .wizard>.actions .fc .fc-button-group a+button
	{
	background-color:;
}

.dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus)
	{
	border-color: #6c757d00;
	background-color: #6c757d38;
}

.dark-mode .modal-content {
	background-color: #13152a !important;
}

input[type=submit2] {
	background-color: seagreen;
	color: #fff;
	cursor: pointer;
	width: 81px;
}

input[type=reset2] {
	background-color: brown;
	color: #fff;
	cursor: pointer;
	width: 81px;
}

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
}

.switch {
	position: relative;
	display: inline-block;
	width: 60px;
	height: 34px;
}

.switch input {
	opacity: 0;
	width: 0;
	height: 0;
}

.slider {
	position: absolute;
	cursor: pointer;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background-color: #ccc;
	-webkit-transition: .4s;
	transition: .4s;
}

.slider:before {
	position: absolute;
	content: "";
	height: 26px;
	width: 26px;
	left: 4px;
	bottom: 4px;
	background-color: white;
	-webkit-transition: .4s;
	transition: .4s;
}

input:checked+.slider {
	background-color: #2196F3;
}

input:focus+.slider {
	box-shadow: 0 0 1px #2196F3;
}

input:checked+.slider:before {
	-webkit-transform: translateX(26px);
	-ms-transform: translateX(26px);
	transform: translateX(26px);
}

.slider.round {
	border-radius: 34px;
}

.slider.round:before {
	border-radius: 50%;
}

::-webkit-scrollbar {
	width: 8px;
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

#playbookResponse_wrapper {
	margin-top: 2%;
	padding: 1%;
}
</style>

<!-- Kill Chain Dashboard Specific Styles -->
<style>
/* Kill Chain Dashboard Variables */
:root {
	--primary-color: #2c3e50;
	--secondary-color: #3498db;
	--accent-color: #e97531;
	--background-color: #1e1e2f;
	--card-bg: #13152a;
	--text-color: #ffffff;
	--text-light: #b0b0b0;
	--border-color: #3d3d3f;
	--success-color: #2ecc71;
	--warning-color: #f39c12;
	--danger-color: #e74c3c;
	--info-color: #3498db;
	--shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.killchain-dashboard {
	display: flex;
	flex-direction: column;
	min-height: 100vh;
}

.killchain-content-area {
	flex: 1;
	padding: 1.5rem;
	overflow-y: auto;
}

.alert-detail-panel {
	background-color: var(--card-bg);
	border-radius: 8px;
	box-shadow: var(--shadow);
	overflow: hidden;
	border: 1px solid var(--border-color);
}

.alert-header {
	padding: 1.5rem;
	display: flex;
	justify-content: space-between;
	align-items: center;
	border-bottom: 1px solid var(--border-color);
	background-color: #20223c;
}

.alert-title {
	display: flex;
	align-items: center;
	gap: 1rem;
	flex-wrap: wrap;
}

.alert-title h2 {
	font-size: 1.2rem;
	font-weight: 600;
	color: var(--text-color);
	margin: 0;
}

.alert-id {
	color: var(--text-light);
	font-size: 0.75rem;
}

.severity-badge {
	padding: 0.25rem 0.75rem;
	border-radius: 50px;
	font-size: 0.75rem;
	font-weight: 600;
	text-transform: uppercase;
}

.severity-badge.high {
	background-color: rgba(231, 76, 60, 0.2);
	color: var(--danger-color);
}

.severity-badge.medium {
	background-color: rgba(243, 156, 18, 0.2);
	color: var(--warning-color);
}

.severity-badge.low {
	background-color: rgba(46, 204, 113, 0.2);
	color: var(--success-color);
}

.btn {
	padding: 0.5rem 1rem;
	border-radius: 4px;
	font-weight: 500;
	cursor: pointer;
	display: flex;
	align-items: center;
	gap: 0.5rem;
	border: none;
	transition: all 0.2s;
	font-size: 0.875rem;
}

.btn-primary {
	background-color: var(--secondary-color);
	color: white;
}

.btn-primary:hover {
	background-color: #2980b9;
}

.btn-success {
	background-color: var(--success-color);
	color: white;
}

.btn-success:hover {
	background-color: #27ae60;
}

.alert-meta {
	display: flex;
	padding: 1rem 1.5rem;
	background-color: #191c24;
	border-bottom: 1px solid var(--border-color);
}

.meta-item {
	display: flex;
	flex-direction: column;
	padding: 0 1rem;
	border-right: 1px solid var(--border-color);
}

.meta-item:first-child {
	padding-left: 0;
}

.meta-item:last-child {
	border-right: none;
}

.meta-label {
	font-size: 0.75rem;
	color: var(--text-light);
	text-transform: uppercase;
}

.meta-value {
	font-weight: 500;
	color: var(--text-color);
}

.tabs {
	display: flex;
	border-bottom: 1px solid var(--border-color);
	background-color: #20223c;
}

.tab {
	padding: 1rem 1.5rem;
	cursor: pointer;
	font-weight: 500;
	border-bottom: 2px solid transparent;
	transition: all 0.2s;
	color: var(--text-light);
}

.tab.active {
	color: var(--accent-color);
	border-bottom-color: var(--accent-color);
}

.tab-content {
	padding: 1.5rem;
	background-color: var(--card-bg);
}

.tab-pane {
	display: none;
}

.tab-pane.active {
	display: block;
}

.detail-item {
	display: flex;
	margin-bottom: 0.75rem;
	align-items: flex-start;
}

.detail-label {
	width: 150px;
	color: var(--text-light);
	font-weight: 500;
}

.detail-value {
	flex: 1;
	color: var(--text-color);
}

.detail-value.code {
	font-family: monospace;
	background-color: #191c24;
	padding: 0.5rem;
	border-radius: 4px;
	overflow-x: auto;
	color: var(--text-color);
	border: 1px solid var(--border-color);
}

.process-node {
	display: flex;
	align-items: flex-start;
	gap: 1rem;
	padding: 1rem;
	border-radius: 6px;
	margin-bottom: 0.5rem;
	border: 1px solid var(--border-color);
}

.process-node.parent {
	background-color: rgba(52, 152, 219, 0.1);
}

.process-node.current {
	background-color: rgba(231, 76, 60, 0.1);
	border: 1px solid rgba(231, 76, 60, 0.3);
}

.process-node.child {
	background-color: rgba(46, 204, 113, 0.1);
}

.process-icon {
	width: 40px;
	height: 40px;
	background-color: #191c24;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: var(--shadow);
	border: 1px solid var(--border-color);
}

.process-icon i {
	font-size: 1.25rem;
	color: var(--accent-color);
}

.process-info {
	flex: 1;
}

.process-name {
	font-weight: 600;
	margin-bottom: 0.25rem;
	color: var(--text-color);
}

.process-cmd {
	font-family: monospace;
	font-size: 0.875rem;
	background-color: #191c24;
	padding: 0.5rem;
	border-radius: 4px;
	overflow-x: auto;
	color: var(--text-color);
	border: 1px solid var(--border-color);
}

.tree-connector {
	width: 2px;
	height: 20px;
	background-color: var(--text-light);
	margin-left: 20px;
}

.investigation-steps ul {
	margin-left: 1.5rem;
	margin-bottom: 1.5rem;
}

.investigation-steps li {
	margin-bottom: 0.5rem;
	color: var(--text-color);
}

.mitre-item {
	display: flex;
	margin-bottom: 1rem;
}

.mitre-label {
	width: 120px;
	font-weight: 600;
	color: var(--text-light);
}

.mitre-value a {
	color: var(--secondary-color);
	text-decoration: none;
	display: flex;
	align-items: center;
	gap: 0.5rem;
}

.mitre-value a:hover {
	text-decoration: underline;
	color: var(--accent-color);
}

/* MITRE Link Styles */
.mitre-link {
	color: var(--secondary-color);
	text-decoration: none;
	display: inline-flex;
	align-items: center;
	gap: 5px;
	padding: 2px 5px;
	border-radius: 3px;
	transition: all 0.2s ease;
}

.mitre-link:hover {
	color: var(--accent-color);
	background-color: rgba(233, 117, 49, 0.1);
	text-decoration: underline;
}

.mitre-icon {
	font-size: 12px;
	opacity: 0.7;
}

.mitre-row {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 8px 0;
	border-bottom: 1px solid var(--border-color);
}

.mitre-row:last-child {
	border-bottom: none;
}

.mitre-label {
	font-weight: 600;
	color: var(--text-light);
	min-width: 120px;
}

.mitre-value {
	flex: 1;
	text-align: right;
	color: var(--text-color);
}

/* MITRE Hierarchical Styles */
.mitre-tactic-row {
	margin-bottom: 15px;
}

.mitre-tactic {
	font-weight: 600;
	font-size: 16px;
	margin-bottom: 8px;
	padding: 8px 12px;
	background-color: #191c24;
	border-radius: 6px;
	border-left: 4px solid var(--secondary-color);
	color: var(--text-color);
}

.mitre-techniques {
	margin-left: 20px;
	margin-bottom: 10px;
}

.mitre-technique {
	margin: 5px 0;
	padding: 4px 8px;
	border-radius: 4px;
	color: var(--text-color);
}

.mitre-subtechnique {
	margin: 3px 0 3px 20px;
	padding: 3px 8px;
	border-radius: 4px;
	font-size: 14px;
	color: var(--text-light);
}

.technique-bullet, .subtechnique-bullet {
	color: var(--accent-color);
	margin-right: 8px;
	font-weight: bold;
}

.mitre-separator {
	height: 1px;
	background-color: var(--border-color);
	margin: 15px 0;
}

.alert-description h3, .alert-details h3, .investigation-steps h3,
	.mitre-header h3 {
	color: var(--accent-color);
	margin-bottom: 1rem;
	border-bottom: 1px solid var(--border-color);
	padding-bottom: 0.5rem;
}

.alert-description p {
	color: var(--text-color);
	line-height: 1.6;
}

/* Status Dropdown Styles */
.dropdown-menu {
	background-color: var(--card-bg);
	border: 1px solid var(--border-color);
	box-shadow: var(--shadow);
}

.dropdown-item {
	color: var(--text-color);
	padding: 0.5rem 1rem;
	font-size: 0.875rem;
}

.dropdown-item:hover {
	background-color: var(--secondary-color);
	color: white;
}

.dropdown-item .text-danger {
	color: #e74c3c !important;
}

.dropdown-item .text-success {
	color: #2ecc71 !important;
}

.btn-secondary {
	background-color: #6c757d;
	border-color: #6c757d;
}

.btn-secondary:hover {
	background-color: #5a6268;
	border-color: #545b62;
}

.btn:disabled {
	opacity: 0.6;
	cursor: not-allowed;
}

.status-badge {
	padding: 0.25rem 0.75rem;
	border-radius: 50px;
	font-size: 0.75rem;
	font-weight: 600;
	text-transform: uppercase;
}

.status-badge.open {
	background-color: rgba(46, 204, 113, 0.2);
	color: var(--success-color);
}

.status-badge.closed {
	background-color: rgba(231, 76, 60, 0.2);
	color: var(--danger-color);
}

.alert-actions {
	display: flex;
	gap: 0.5rem;
	align-items: center;
	flex-wrap: wrap;
}

@media ( max-width : 1200px) {
	.alert-meta {
		flex-wrap: wrap;
		gap: 1rem;
	}
	.meta-item {
		border-right: none;
		flex: 1 0 45%;
	}
	.alert-header {
		flex-direction: column;
		align-items: flex-start;
		gap: 1rem;
	}
	.alert-actions {
		width: 100%;
		justify-content: flex-end;
	}
}

@media ( max-width : 768px) {
	.alert-title {
		flex-direction: column;
		align-items: flex-start;
		gap: 0.5rem;
	}
	.alert-title h2 {
		font-size: 1rem;
	}
	.alert-actions {
		flex-direction: column;
		width: 100%;
	}
	.btn {
		width: 100%;
		justify-content: center;
	}
}

/* Hash IOC Info Tab Styles */
.hash-ioc-container {
	background-color: var(--card-bg);
	border-radius: 8px;
	padding: 1.5rem;
}

.hash-ioc-header h3 {
	color: var(--accent-color);
	margin-bottom: 1.5rem;
	border-bottom: 1px solid var(--border-color);
	padding-bottom: 0.5rem;
}

.hash-ioc-details .detail-item {
	display: flex;
	margin-bottom: 1rem;
	align-items: flex-start;
	padding: 0.75rem;
	background-color: #191c24;
	border-radius: 6px;
	border: 1px solid var(--border-color);
}

.hash-ioc-details .detail-label {
	width: 180px;
	color: var(--text-light);
	font-weight: 600;
	font-size: 0.875rem;
}

.hash-ioc-details .detail-value {
	flex: 1;
	color: var(--text-color);
	word-break: break-all;
}

.hash-ioc-details .detail-value.code {
	font-family: 'Courier New', monospace;
	background-color: #13152a;
	padding: 0.5rem;
	border-radius: 4px;
	border: 1px solid var(--border-color);
}

/* Responsive design for hash IOC tab */
@media ( max-width : 768px) {
	.hash-ioc-details .detail-item {
		flex-direction: column;
		align-items: flex-start;
	}
	.hash-ioc-details .detail-label {
		width: 100%;
		margin-bottom: 0.5rem;
	}
	.hash-ioc-details .detail-value {
		width: 100%;
	}
}
</style>
<style>
/* Threat Intel Tab Styles */
.threat-intel-container {
    background-color: var(--card-bg);
    border-radius: 8px;
    padding: 1.5rem;
}

.threat-intel-header h3 {
    color: var(--accent-color);
    margin-bottom: 1.5rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 0.5rem;
}

.threat-intel-details .detail-item {
    display: flex;
    margin-bottom: 1rem;
    align-items: flex-start;
    padding: 0.75rem;
    background-color: #191c24;
    border-radius: 6px;
    border: 1px solid var(--border-color);
    transition: all 0.2s ease;
}

.threat-intel-details .detail-item:hover {
    background-color: #20223c;
    border-color: var(--accent-color);
}

.threat-intel-details .detail-label {
    width: 180px;
    color: var(--text-light);
    font-weight: 600;
    font-size: 0.875rem;
}

.threat-intel-details .detail-value {
    flex: 1;
    color: var(--text-color);
    word-break: break-all;
    font-size: 0.875rem;
}

/* Status badges for threat intel */
.threat-severity-badge {
    padding: 0.25rem 0.75rem;
    border-radius: 50px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
}

.threat-severity-badge.critical {
    background-color: rgba(231, 76, 60, 0.2);
    color: var(--danger-color);
}

.threat-severity-badge.high {
    background-color: rgba(230, 126, 34, 0.2);
    color: #e67e22;
}

.threat-severity-badge.medium {
    background-color: rgba(243, 156, 18, 0.2);
    color: var(--warning-color);
}

.threat-severity-badge.low {
    background-color: rgba(46, 204, 113, 0.2);
    color: var(--success-color);
}

.threat-severity-badge.info {
    background-color: rgba(52, 152, 219, 0.2);
    color: var(--secondary-color);
}

/* Tag styles */
.threat-tags-container {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.threat-tag {
    background-color: var(--secondary-color);
    color: white;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 500;
}

/* Risk score styles */
.risk-score {
    font-weight: bold;
    font-size: 1.1rem;
}

.risk-score.high {
    color: var(--danger-color);
}

.risk-score.medium {
    color: var(--warning-color);
}

.risk-score.low {
    color: var(--success-color);
}

/* Responsive design for threat intel tab */
@media (max-width: 768px) {
    .threat-intel-details .detail-item {
        flex-direction: column;
        align-items: flex-start;
    }
    
    .threat-intel-details .detail-label {
        width: 100%;
        margin-bottom: 0.5rem;
    }
    
    .threat-intel-details .detail-value {
        width: 100%;
    }
}

/* SweetAlert 1.x Custom Dark Theme */
.sweet-alert {
    background-color: #13152a !important;
    border: 1px solid #3d3d3f !important;
    border-radius: 12px !important;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6) !important;
    color: #ffffff !important;
    position: fixed !important;
    left: 50% !important;
    top: 50% !important;
    transform: translateX(-50%) translateY(-50%) !important;
    margin: 0 !important;
    z-index: 999999 !important;
    width: auto !important;
    max-width: 500px !important;
    min-width: 300px !important;
}

.sweet-alert p {
    color: #b0b0b0 !important;
    font-size: 15px !important;
    line-height: 1.5 !important;
    margin-bottom: 20px !important;
}
.sweet-alert h2 {
    color: #ffffff !important;
    font-size: 1.4rem !important;
    font-weight: 600 !important;
    margin-bottom: 15px !important;
    line-height: 1.4 !important;
}

.sweet-alert h2 {
    color: #ffffff !important;
    font-size: 1.4rem !important;
    font-weight: 600 !important;
    margin-bottom: 15px !important;
}

.sweet-alert p {
    color: #b0b0b0 !important;
    font-size: 15px !important;
    line-height: 1.5 !important;
}

.sa-button-container {
    margin-top: 20px !important;
}
.sweet-alert .sa-button-container {
    margin-top: 25px !important;
    display: flex !important;
    justify-content: center !important;
    gap: 10px !important;
}
.sweet-alert .sa-button-container button {
    border: none !important;
    border-radius: 8px !important;
    font-size: 14px !important;
    font-weight: 600 !important;
    padding: 10px 24px !important;
    cursor: pointer !important;
    transition: all 0.2s ease !important;
    min-width: 120px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 8px !important;
}
.sa-confirm-button-container {
    margin-left: 10px !important;
}
.sweet-alert .sa-button-container button.confirm {
    background-color: #27ae60 !important;
    color: white !important;
    box-shadow: 0 4px 10px rgba(39, 174, 96, 0.4) !important;
    order: 2 !important; /* Confirm button on the right */
}

.sweet-alert .sa-button-container button.confirm:hover {
    background-color: #219a52 !important;
    transform: translateY(-1px);
}

.sweet-alert .sa-button-container button.cancel {
    background-color: #6c757d !important;
    color: white !important;
    order: 1 !important; /* Cancel button on the left */
}

.sweet-alert .sa-button-container button.cancel:hover {
    background-color: #5a6268 !important;
}

/* SweetAlert 1.x loading state */
.sweet-alert .sa-icon {
    margin: 20px auto !important;
}

.sweet-alert .sa-icon.sa-custom {
    border: none !important;
    border-radius: 0 !important;
    margin: 20px auto !important;
    padding: 0 !important;
    position: relative !important;
}

/* Icon colors */
.sweet-alert .sa-icon.sa-success {
    border-color: #27ae60 !important;
}

.sweet-alert .sa-icon.sa-success .sa-line {
    background-color: #27ae60 !important;
}

.sweet-alert .sa-icon.sa-error {
    border-color: #e74c3c !important;
}

.sweet-alert .sa-icon.sa-error .sa-line {
    background-color: #e74c3c !important;
}

.sweet-alert .sa-icon.sa-warning {
    border-color: #f39c12 !important;
}

.sweet-alert .sa-icon.sa-info {
    border-color: #3498db !important;
}
.confirm {
    background-color: #27ae60 !important;
    border-radius: 8px !important;
    color: white !important;
    font-weight: 600 !important;
    padding: 10px 24px !important;
    min-width: 140px !important;
    box-shadow: 0 4px 10px rgba(39, 174, 96, 0.4) !important;
}

.confirm:hover {
    background-color: #219a52 !important;
    transform: translateY(-1px);
}

.cancel {
    background-color: #6c757d !important;
    border-radius: 8px !important;
    color: white !important;
    font-weight: 600 !important;
    padding: 10px 24px !important;
    min-width: 100px !important;
    margin-right: 15px !important;
}

.cancel:hover {
    background-color: #5a6268 !important;
}

/* SweetAlert 1.x loading state */
.sweet-alert .sa-icon {
    margin: 20px auto !important;
}

.sweet-alert .sa-icon.sa-custom {
    border: none !important;
    border-radius: 0 !important;
    margin: 20px auto !important;
    padding: 0 !important;
    position: relative !important;
}


</style>

<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/assests/css/select2.min.css">

</head>
<body class="dark-mode">
	<div
		class="nirvana-content-bg-color nirvana-stick-to-top container-scroller"
		style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
			<!-- partial -->
			<div class="main-panel">
				<div>
					<a class="btn btn-secondary" href="/ScanPlus-SOAR/admin/all_eventDashboard"
						style="background: none; border: none; margin-bottom: 0px; margin-top: 9px; color: white; margin-left: -9%;">
						<i class="fa fa-arrow-left" aria-hidden="true"></i>
					</a>
				</div>

				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: -13%; min-height: 271px; width: 126%;">
					<!-- Kill Chain Dashboard Content -->
					<div class="killchain-dashboard">
						<div class="killchain-content-area">
							<div class="alert-detail-panel">
								<div class="alert-header">
									<div class="alert-title">
										<span class="severity-badge" id="severity-badge">medium</span>
										<div
											style="display: flex; flex-direction: column; gap: 0.25rem;">
											<h2 id="alert-title">EDR Kill Chain Analysis</h2>
											<span class="alert-id" id="alert-id-display">ID:
												Loading...</span>
										</div>
									</div>
									<div class="alert-actions">
										<!-- Status Dropdown -->
										<div class="dropdown" style="display: inline-block;">
											
											<div class="dropdown-menu" aria-labelledby="statusDropdown"
												id="statusDropdownMenu">
												<!-- Options will be populated dynamically -->
											</div>
										</div>
										
										  <!-- Add this Assign Playbook button -->
										<button type="button" class="btn btn-outline-warning"
											id="btn-assign-playbook" style="margin-right: 10px;">
											<i class="fas fa-book-medical"></i> Assign Playbook
										</button>

										<button class="btn btn-success" id="btn-resolve">
											<i class="fas fa-check"></i> Mark as Resolved
										</button>

									</div>
								</div>
								<div class="alert-meta">
									<div class="meta-item">
										<span class="meta-label">Status</span> <span
											class="meta-value" id="alert-status">—</span>
									</div>
									<div class="meta-item">
										<span class="meta-label">Detected</span> <span
											class="meta-value" id="alert-timestamp">—</span>
									</div>
									<div class="meta-item">
										<span class="meta-label">Host</span> <span class="meta-value"
											id="alert-host">—</span>
									</div>
									<div class="meta-item">
										<span class="meta-label">User</span> <span class="meta-value"
											id="alert-user">—</span>
									</div>
									<div class="meta-item">
										<span class="meta-label">IP</span> <span class="meta-value"
											id="alert-ip">—</span>
									</div>
								</div>
								<div class="tabs">
									<div class="tab active" data-tab="overview">Overview</div>
									<div class="tab" data-tab="hash-ioc-info">Hash_IOC_Info</div>
									<div class="tab" data-tab="process-tree">Process Tree</div>
									<div class="tab" data-tab="investigation">Investigation</div>
									<div class="tab" data-tab="mitre">MITRE ATT&CK</div>
									<div class="tab" data-tab="threat-intel">Threat Intel</div>

								</div>



								<div class="tab-content">
									<div class="tab-pane active" id="overview">

										<!-- New Alert Details Section -->
										<div class="alert-details" style="margin-top: 2rem;">
											<h3>Alert Details</h3>
											<div class="detail-item">
												<span class="detail-label">Alert Reason</span> <span
													class="detail-value" id="detail-alert-reason">—</span>
											</div>
											<div class="detail-item">
												<span class="detail-label">Rule Description</span> <span
													class="detail-value" id="detail-rule-description">—</span>
											</div>
											<div class="detail-item">
												<span class="detail-label">Event Module</span> <span
													class="detail-value" id="detail-event-module">—</span>
											</div>
											<div class="detail-item">
												<span class="detail-label">OS Type</span> <span
													class="detail-value" id="detail-os-type">—</span>
											</div>
											<div class="detail-item">
												<span class="detail-label">OS Name</span> <span
													class="detail-value" id="detail-os-name">—</span>
											</div>
											<div class="detail-item">
												<span class="detail-label">Event Type</span> <span
													class="detail-value" id="detail-event-type">—</span>
											</div>
											<div class="detail-item">
												<span class="detail-label">Risk Score</span> <span
													class="detail-value" id="detail-risk-score">—</span>
											</div>
											<div class="detail-item">
												<span class="detail-label">Event Action</span> <span
													class="detail-value" id="detail-event-action">—</span>
											</div>

										</div>
									</div>

									<!--process tree -->
									<div class="tab-pane" id="process-tree">
										<div class="process-tree-container"
											id="process-tree-container"></div>
									</div>
									<!-- Investigation  -->
									<div class="tab-pane" id="investigation">
										<div class="investigation-steps" id="investigation-content"></div>
									</div>
									<!-- Mitre  -->
									<div class="tab-pane" id="mitre">
										<div class="mitre-mapping">
											<div class="mitre-header">
												<h3>MITRE ATT&CK Mapping</h3>
											</div>
											<div class="mitre-details" id="mitre-details"></div>
										</div>
									</div>
								</div>

								<!-- Hashioc  -->
								<div class="tab-pane" id="hash-ioc-info">
									<div class="hash-ioc-container">
										<div class="hash-ioc-header">
											<h3>Hash & IOC Information</h3>
										</div>
										<div class="hash-ioc-details">
											
											<div class="detail-item">
												<span class="detail-label">Process MD5</span> <span
													class="detail-value code" id="hash-md5">—</span>
											</div>

											<div class="detail-item">
												<span class="detail-label">Process SHA256</span> <span
													class="detail-value code" id="hash-sha256">—</span>
											</div>

										</div>
									</div>
								</div>

								<!-- Threat Intel Tab -->
								
								<div class="tab-pane" id="threat-intel">
									<div class="threat-intel-container">
										<div class="threat-intel-header">
											<h3>Threat Intelligence</h3>
										</div>
										<div class="threat-intel-details">
											<div class="detail-item">
												<span class="detail-label">Indicator</span> <span
													class="detail-value" id="threat-indicator">—</span>
											</div>
											<div class="detail-item">
												<span class="detail-label">Score</span> <span
													class="detail-value" id="threat-score">—</span>
											</div>
											<div class="detail-item">
												<span class="detail-label">Source</span> <span
													class="detail-value" id="threat-source">—</span>
											</div>
										</div>
									</div>
								</div>

							</div>
						</div>
					</div>
					<!-- End Kill Chain Dashboard Content -->
				</div>
			</div>
		</div>
	</div>

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />

	<!-- JavaScript Libraries -->
	<script
		src="<%=request.getContextPath()%>/resources/assests/js/jquery.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/bootstrap.bundle.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/assests/js/select2.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>

	<!-- Plugin js for this page -->
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/dist/js/Lobibox.js"></script>

	<!-- Font Awesome Icons -->
	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>

	<!-- DataTables -->
	<script
		src="https://cdn.datatables.net/1.13.6/js/jquery.dataTables.min.js"></script>
	<link rel="stylesheet"
		href="https://cdn.datatables.net/1.13.6/css/jquery.dataTables.min.css">

	<!-- SweetAlert 1.x -->
	<script src="https://cdnjs.cloudflare.com/ajax/libs/sweetalert/1.1.3/sweetalert.min.js"></script>

	<!-- Kill Chain Dashboard JavaScript -->
	<script
		src="<%=request.getContextPath()%>/static/assets/js/KillChainDashboard.js"></script>

	<script>
		// Tab switching functionality
		document.addEventListener('DOMContentLoaded', function() {
			const tabs = document.querySelectorAll('.tab');
			const tabPanes = document.querySelectorAll('.tab-pane');
			
			tabs.forEach(tab => {
				tab.addEventListener('click', function() {
					const targetTab = this.getAttribute('data-tab');
					
					// Remove active class from all tabs and panes
					tabs.forEach(t => t.classList.remove('active'));
					tabPanes.forEach(p => p.classList.remove('active'));
					
					// Add active class to current tab and pane
					this.classList.add('active');
					document.getElementById(targetTab).classList.add('active');
				});
			});
			
			// Initialize the dashboard
			if (typeof initializeKillChainDashboard === 'function') {
				initializeKillChainDashboard();
			}
		});
	</script>

</body>
</html>