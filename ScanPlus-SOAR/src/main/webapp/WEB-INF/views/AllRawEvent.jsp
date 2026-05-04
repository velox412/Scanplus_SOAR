<%@ page contentType="text/html; charset=UTF-8"%>

<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SOAR</title>
<!-- plugins:css -->
<style type="text/css">
/* width */
.box-body::-webkit-scrollbar {
	width: 5px;
}

/* Track */
.box-body::-webkit-scrollbar-track {
	box-shadow: inset 0 0 5px #3b4046;
	border-radius: 10px;
}

/* Handle */
.box-body::-webkit-scrollbar-thumb {
	background: #3b4046;
	border-radius: 10px;
}

/* Handle on hover */
.box-body::-webkit-scrollbar-thumb:hover {
	background: #272a2e;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
	font-size: 12px;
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

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5% !important;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
}

.card-footer {
	border-top: 1px solid #343a40 !important;
	background-color: rgba(0, 0, 0, .1);
}

#responsive_width.toggled {
	margin-left: -120px;
}

td.details-control {
	background: url('<%=request.getContextPath()%>/static/img/1.png')
		no-repeat center center;
	cursor: pointer;
}

tr.shown td:first-child {
	background: url('<%=request.getContextPath()%>/static/img/2.png')
		no-repeat center center;
}

tr.details td.details-control {
	background: url('<%=request.getContextPath()%>/static/img/2.png')
		no-repeat center center;
}

/* .table-responsive { */
/*     display: table; */
/* } */
/* .dataTables_scrollBody::-webkit-scrollbar-track { */
/*     -webkit-box-shadow: inset 0 0 6px rgba(0,0,0,0.3); */
/*     background-color: #F5F5F5; */
/*     border-radius: 10px; */
/* } */

/* .dataTables_scrollBody::-webkit-scrollbar { */
/*     width: 6px; */
/*     background-color: #F5F5F5; */
/* } */

/* .dataTables_scrollBody::-webkit-scrollbar-thumb { */
/*     background-color: #777; */
/*     border-radius: 10px; */
/* } */
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}
</style>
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
<!-- Daterange picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.css">

<!-- Date Picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css">
<!-- Date Time Picker -->
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.css">
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.min.css">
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
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">

<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.min.css"
	rel="stylesheet" />
<link
	href="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.css"
	rel="stylesheet" />
	<link
	href="<%=request.getContextPath()%>/resources/vis-network.min.css"
	rel="stylesheet">
<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>

<!-- endinject -->
<style type="text/css">
.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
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
	/* border-top: 2px solid #3365f1 !important; */
	border-top: 0xp solid #3365f1 !important;
	border-bottom: 2px solid #3365f1 !important;
	padding: 0px 0px !important;
	background-color: rgb(21 37 48/ 93%) !important; //
	border-top: $card-border-width solid$card-border-color;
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
	/* border-top: 2px solid #3365f1 !important; */
	padding: 0px 0.75rem !important;
}

.searchBAr-color {
	background-color: #13152a !important;
	color: white;
	border-block-end-color: grey;
	border-block-start-color: grey;
	border-left-color: grey;
	border-right-color: grey;
}

.table-hover tbody tr:hover td {
	background: #414564;
	color: white;
	/*  opacity: 1; */
}

table.dataTable tbody>tr.selected, table.dataTable tbody>tr>.selected {
	background-color: #414564;
}

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
}

#no-scroll-div1 {
	height: 100%;
	width: 100%;
	border: 1px solid green;
	overflow: hidden;
}

#no-scroll-div2 {
	width: 100%;
	max-height: 68px;
	border: 1px solid blue;
	overflow: auto;
	padding-right: 15px;
}

.scrollable-element {
	scrollbar-width: thin;
}

.scrollable-element {
	scrollbar-width: thin;
}

.example::-webkit-scrollbar {
	display: none;
}

::-webkit-scrollbar {
	width: 8px;
	height: 8px;
	background-color: #454d55;
}

.customeTable table {
	width: 100%;
	border-collapse: collapse;
	font-size: 75%;
}

.customeTable th {
	background-color: rgb(46, 51, 56);
	text-align: left;
	padding: 3px;
}

.customeTable td {
	text-align: left;
	padding: 3px;
	text-align: left;
}

.customeTable tr {
	border-bottom: 1px solid #6c757d;
}

.white-link {
	color: white; /* Set the text color to white */
	text-decoration: none; /* Remove underline */
}
</style>

<!-- Layout styles -->

<!-- End layout styles -->

<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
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
<!-- timepicker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap-timepicker.min.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">

<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">

<style type="text/css">
/* Execute Command Modal Styles */
#ExecuteCommandModal .modal-dialog {
    max-width: 800px;
    margin: 1.75rem auto;
}

#ExecuteCommandModal .modal-content {
    background-color: #1a1d23;
    border: 1px solid #2d3748;
    border-radius: 8px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
}

#ExecuteCommandModal .modal-header {
    background: linear-gradient(135deg, #2d3748, #4a5568);
    border-bottom: 1px solid #4a5568;
    padding: 1rem 1.5rem;
    border-radius: 8px 8px 0 0;
}

#ExecuteCommandModal .modal-title {
    color: #f7fafc;
    font-weight: 600;
    font-size: 1.25rem;
}

#ExecuteCommandModal .close {
    color: #f7fafc;
    opacity: 0.8;
    text-shadow: none;
    font-size: 1.5rem;
    padding: 0;
    margin: 0;
}

#ExecuteCommandModal .close:hover {
    color: #ffffff;
    opacity: 1;
}

#ExecuteCommandModal .modal-body {
    padding: 1.5rem;
    background-color: #1a1d23;
    color: #e2e8f0;
}

#ExecuteCommandModal .form-group {
    margin-bottom: 1.5rem;
}

#ExecuteCommandModal label {
    color: #cbd5e0;
    font-weight: 500;
    margin-bottom: 0.5rem;
    display: block;
}

#ExecuteCommandModal .form-control {
    background-color: #2d3748;
    border: 1px solid #4a5568;
    color: #e2e8f0;
    border-radius: 4px;
    padding: 0.75rem 1rem;
    font-family: 'Courier New', monospace;
    font-size: 0.875rem;
}

#ExecuteCommandModal .form-control:focus {
    background-color: #2d3748;
    border-color: #63b3ed;
    color: #e2e8f0;
    box-shadow: 0 0 0 2px rgba(99, 179, 237, 0.2);
}

#ExecuteCommandModal .form-control::placeholder {
    color: #a0aec0;
}

#ExecuteCommandModal .btn {
    border-radius: 4px;
    padding: 0.5rem 1rem;
    font-weight: 500;
    border: none;
    transition: all 0.2s ease-in-out;
}

#ExecuteCommandModal .btn-primary {
    background-color: #3182ce;
    color: white;
}

#ExecuteCommandModal .btn-primary:hover {
    background-color: #2c5aa0;
    transform: translateY(-1px);
}

#ExecuteCommandModal .btn-primary:disabled {
    background-color: #4a5568;
    color: #a0aec0;
    cursor: not-allowed;
    transform: none;
}

#ExecuteCommandModal .btn-secondary {
    background-color: #4a5568;
    color: #e2e8f0;
}

#ExecuteCommandModal .btn-secondary:hover {
    background-color: #718096;
    color: #ffffff;
}

#ExecuteCommandModal hr {
    border-color: #4a5568;
    margin: 1.5rem 0;
}

#ExecuteCommandModal h6 {
    color: #cbd5e0;
    font-weight: 600;
    margin-bottom: 0.75rem;
}

/* Command Output specific styles */
#commandOutput {
    background-color: #0f1419 !important;
    border: 1px solid #2d3748 !important;
    color: #68d391 !important; /* Green text for command output */
    font-family: 'Courier New', monospace !important;
    font-size: 0.875rem !important;
    line-height: 1.5 !important;
    white-space: pre-wrap !important;
    word-wrap: break-word !important;
    border-radius: 4px !important;
    padding: 1rem !important;
    height: 300px !important;
    overflow-y: auto !important;
    overflow-x: auto !important;
}

/* Scrollbar styling for command output */
#commandOutput::-webkit-scrollbar {
    width: 8px;
    height: 8px;
}

#commandOutput::-webkit-scrollbar-track {
    background: #2d3748;
    border-radius: 4px;
}

#commandOutput::-webkit-scrollbar-thumb {
    background: #4a5568;
    border-radius: 4px;
}

#commandOutput::-webkit-scrollbar-thumb:hover {
    background: #718096;
}

/* Responsive design */
@media (max-width: 768px) {
    #ExecuteCommandModal .modal-dialog {
        margin: 0.5rem;
        max-width: none;
    }
    
    #ExecuteCommandModal .modal-body {
        padding: 1rem;
    }
    
    #commandOutput {
        height: 250px !important;
        font-size: 0.8rem !important;
    }
    
    .btn-group {
        display: flex;
        gap: 0.5rem;
    }
    
    .btn-group .btn {
        flex: 1;
    }
}

/* Focus styles for accessibility */
#ExecuteCommandModal .form-control:focus,
#ExecuteCommandModal .btn:focus {
    outline: 2px solid #63b3ed;
    outline-offset: 2px;
}

/* Button group layout */
#ExecuteCommandModal .mb-2 {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
}

/* Hidden input fields styling */
#cmdIp,
#cmdUsername,
#cmdPassword {
    display: none;
}

/* Modal backdrop */
#ExecuteCommandModal.modal-backdrop {
    background-color: rgba(0, 0, 0, 0.7);
}

#ExecuteCommandModal.modal-backdrop.show {
    opacity: 0.7;
}



































label

:not


(
.form-check-label

)
:not


(
.custom-file-label



) {
	font-size: 0 .75rem !
important;
}

.btn-group {
	height: 36px;
}

.card-title {
	float: none !important;
	text-align: center !important;
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.swal2-icon.swal2-success::after, .swal2-icon.swal2-success::before,
	.swal2-icon.swal2-success .fix {
	background: #191c24;
}

.swal2-icon.swal2-success .placeholder {
	border: 6px solid green;
}

h2.swal2-modal .swal2-title {
	color: #000000;
}

.swal2-modal .swal2-content {
	color: #000000;
}

.swal2-modal {
	border: 2px solid gray;
	margin-left: 48%;
	margin-top: 10%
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

h2.swal2-modal .swal2-title {
	color: #000000;
}

.swal2-modal .swal2-content {
	color: #000000;
}

.multiselect-container {
	/* 	width: 100%; */
	max-height: 200px;
	overflow-x: hidden;
	overflow-y: auto;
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

#modal-viewAssign {
	display: none;
	position: fixed;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	*/
	/*      border: 1px solid #ccc;  */
	*/
	/*        padding: 20px;  */
	/*      max-width: 80%;  */
	/*       max-height: 80%;  */
	/*       overflow-y: auto;  */
}

.custom-modal-content {
	width: 90% !important; /* Adjust as needed */
	margin: 0 auto !important; /* Center the modal content horizontally */
}

@media ( min-width : 48rem) {
	.custom-modal-content {
		width: 104% !important; /* Adjust for larger screens */
	}
}

@media ( min-width : 62rem) {
	.custom-modal-content {
		width: 84% !important; /* Adjust for even larger screens */
	}
}

.highlight {
	background-color: yellow;
}

/* ================================================================================= */
             =====================================
 From: Shubham Dandkar (Kuldeep/SHUBHAM-DANDKAR/192.168.0.182/VELOX-<40a6b4a0f184a57c>)
  at Fri Nov 14 12:39:05 2025
-------------------------------------

/* Process Tree Modal Styles */
.process-tree-modal {
    border: 2px solid #334155;
    background-color: #1a1d24;
    border-radius: 12px;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
}

.process-tree-header {
    background: linear-gradient(135deg, #334155 0%, #1e293b 100%);
    border-bottom: 1px solid #475569;
    padding: 1rem 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.process-tree-header .header-content {
    display: flex;
    align-items: center;
    color: #1565c0;
}

.process-tree-header .modal-title {
    color: white;
    font-weight: 600;
    margin: 0;
    font-size: 1.25rem;
}

.btn-close-white {
    filter: invert(1) grayscale(100%) brightness(200%);
    opacity: 0.8;
    transition: opacity 0.2s;
}

.btn-close-white:hover {
    opacity: 1;
}

.process-tree-body {
    background-color: #1a1d24;
    padding: 0;
}

.loading-container {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 1000;
}

.loading-spinner {
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #1565c0;
}

.loading-spinner .fas {
    font-size: 2rem;
    margin-bottom: 0.5rem;
}

.loading-text {
    color: #cbd5e1;
    font-size: 0.9rem;
}

.process-tree-card {
    background-color: #1e293b;
    border: none;
    border-radius: 0;
    box-shadow: none;
}

.process-tree-layout {
    min-height: 600px;
}

/* Sidebar Styles */
.process-sidebar {
    background-color: #1a1d24;
    border-right: 1px solid #334155;
    height: 100%;
}

.sidebar-content {
    height: 100%;
    display: flex;
    flex-direction: column;
}

.sidebar-header {
    padding: 5px;;
    border-bottom: 1px solid #334155;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.sidebar-header h5 {
    color: #f8fafc;
    margin: 0;
    font-size: 1rem;
    display: flex;
    align-items: center;
}

.process-count {
    background-color: #1565c0;
    color: #1a1d24;
    font-size: 0.75rem;
    padding: 0.25rem 0.5rem;
}

.search-container {
    padding: 10px;
    border-bottom: 1px solid #334155;
}

.search-input-group {
    position: relative;
}

.search-icon {
    position: absolute;
    left: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    color: #94a3b8;
    z-index: 1;
}

.search-input {
    width: 100%;
    padding: 0.5rem 0.5rem 0.5rem 2.25rem;
    background-color: #334155;
    border: 1px solid #475569;
    border-radius: 6px;
    color: #f8fafc;
    font-size: 0.875rem;
    transition: all 0.2s;
}

.search-input:focus {
    outline: none;
    border-color: #1565c0;
    box-shadow: 0 0 0 2px rgba(251, 191, 36, 0.1);
}

.process-list-container {
    flex: 1;
    overflow: hidden;
}

.process-list {
    max-height: 300px;
    overflow-y: auto;
    padding: 0.5rem;
}

.process-list::-webkit-scrollbar {
    width: 6px;
}

.process-list::-webkit-scrollbar-track {
    background: #334155;
    border-radius: 3px;
}

.process-list::-webkit-scrollbar-thumb {
    background: #1565c0;
    border-radius: 3px;
}

.process-details-container {
    border-top: 1px solid #334155;
    background-color: #1a1d24;
}

.details-header {
    padding: 4px;
    border-bottom: 1px solid #334155;
    display: flex;
    align-items: center;
}

.details-header h5 {
    color: #f8fafc;
    margin: 0;
    font-size: 1rem;
}

.process-details {
    padding: 7px;
    min-height: 600px;
     max-height: 600px; 
    overflow-y: auto;
}

.no-selection {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    color: #94a3b8;
    text-align: center;
}

.no-selection .fas {
    font-size: 2rem;
    margin-bottom: 0.5rem;
    opacity: 0.5;
}

.no-selection p {
    margin: 0;
    font-size: 0.875rem;
}

/* Tree Container Styles */
.tree-container {
    background-color: #1e293b;
    display: flex;
    flex-direction: column;
}

.tree-header {
    padding: 0.25rem;
    border-bottom: 1px solid #334155;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.tree-header h5 {
    color: #f8fafc;
    margin: 0;
    font-size: 1rem;
    display: flex;
    align-items: center;
}

.tree-controls {
    display: flex;
    gap: 0.5rem;
}

.btn-tree-control {
    background: #334155;
    border: 1px solid #475569;
    color: #cbd5e1;
    padding: 0.375rem 0.75rem;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
    font-size: 0.875rem;
}

.btn-tree-control:hover {
    background: #475569;
    color: #f8fafc;
    border-color: #1565c0;
}

.tree-visualization {
    flex: 1;
    padding: 1rem;
    overflow: auto;
}

/* Process Event Items */
.process-event {
    display: flex;
    align-items: center;
    padding: 0.75rem;
    margin: 0.25rem 0;
    background: #334155;
    border: 1px solid transparent;
    border-radius: 6px;
    cursor: pointer;
    color: #f8fafc;
    transition: all 0.2s;
}

.process-event:hover {
    background: #475569;
    border-color: #1565c0;
    transform: translateY(-1px);
}

.process-event.active {
    background: #1565c0;
    border-color: #1565c0;
    color: #1a1d24;
}

.process-icon {
    width: 20px;
    height: 20px;
    margin-right: 0.75rem;
    flex-shrink: 0;
}

.process-info {
    flex: 1;
    min-width: 0;
}

.process-name {
    font-weight: 600;
    font-size: 0.875rem;
    margin-bottom: 0.25rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.process-timestamp {
    font-size: 0.75rem;
    color: #94a3b8;
}

.process-event.active .process-timestamp {
    color: #1a1d24;
}

/* Details Table */
.details-table {
    width: 100%;
    border-collapse: collapse;
    color: #f8fafc;
    font-size: 0.875rem;
}

.details-table tr {
    border-bottom: 1px solid #334155;
}

.details-table td {
    padding: 0.5rem 0.75rem;
    vertical-align: top;
}

.details-table td:first-child {
    font-weight: 600;
    color: #cbd5e1;
    width: 30%;
    white-space: nowrap;
}

.details-table td:last-child {
    width: 70%;
    word-break: break-word;
}

/* Severity Badges */
.severity-badge {
    padding: 0.125rem 0.5rem;
    border-radius: 12px;
    font-size: 0.75rem;
    font-weight: 600;
    margin-left: 0.5rem;
}

.severity-high { background-color: #dc2626; color: white; }
.severity-medium { background-color: #ea580c; color: white; }
.severity-low { background-color: #16a34a; color: white; }
.severity-critical { background-color: #7c3aed; color: white; }

/* JSTree Customizations */
.jstree-default .jstree-node, 
.jstree-default .jstree-icon, 
.jstree-default .jstree-anchor {
    color: #f8fafc !important;
    font-size: 0.875rem;
}

.jstree-default .jstree-node {
    background: transparent !important;
}

.jstree-default .jstree-hovered {
    background: #334155 !important;
    border-radius: 4px;
}

.jstree-default .jstree-clicked {
    background: #1565c0 !important;
    color: #1a1d24 !important;
    border-radius: 4px;
    box-shadow: 0 2px 4px rgba(251, 191, 36, 0.2);
}

.jstree-default .jstree-wholerow-hovered {
    background: #334155 !important;
}

.jstree-default .jstree-wholerow-clicked {
    background: #1565c0 !important;
}



             

/* ================================================================================= */
</style>

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<link rel="stylesheet" href="style.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/assests/css/select2.min.css">

<!-- Fontawesome CDN Link For Icons -->
<!-- <link rel="stylesheet" -->
<!-- 	href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.1/css/all.min.css" /> -->

</head>

<body class="dark-mode">
	<div class="nirvana-content-bg-color container-scroller"
		style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
		<!-- partial -->

		<div
			class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<%-- 			<jsp:include page="/WEB-INF/views/SoarSidebar.jsp" /> --%>
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div>
					<a class="btn btn-secondary" href="/ScanPlus-SOAR/dashboard/Alerts"
						style="background: none; border: none; margin-bottom: 0px; margin-top: 9px; color: white; margin-left: -9%; padding: 12px 17px;">
						<i class="fa fa-arrow-left" aria-hidden="true"></i>
					</a>
				</div>
				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: -9%">

					<%-- 					<form action="<%=request.getContextPath()%>/Playbook/ShowAllCases" --%>
					<!-- 						method="get"> -->
					<!-- 						<button type="submit" class="btn btn-primary">Show Cases</button> -->
					<!-- 					</form> -->



					<div class="row" style="margin-left: 4%;">
						<div class="col-6">
							<div class="row" style="margin-top: -3%; margin-left: -131px;">
								<div class="col-12" id="dashboardparamdiv"
									style="margin-left: 22%; margin-top: 2%;">
									<span style="font-weight: bold; margin-left: -13%;"> </span><span
										id="datetime"
										style="font-weight: bold; color: #e97531; display: none;"></span>
									<i class="fa fa-calendar" aria-hidden="true"
										style="margin-left: 4%; cursor: pointer; padding: 13px; vertical-align: middle; font-size: 18px;"
										title="Date quick select" onclick="showdate_time()"> </i>
									&nbsp;&nbsp; <span id="selected_time"></span> <br>
								</div>

								<div class="col-12" style="display: none;"
									id="helptosetdashboarddiv">
									<span style="font-weight: bold;">No Dashboard parameters
										are set <a onclick="adminsetdashboardonclick()"><u>Click
												here</u></a> to set parameters....
									</span><br>
								</div>
							</div>
						</div>
					</div>


					<div id="responsive_width">
						<br>
						<div class="row">
							<div class="col-sm-12">
								<div class="description-block">
									<div class="row" style="margin-left: 0; margin-top:-4%; text-align: center;">
										<span
											style="font-weight: bold; margin-top: -4px; display: inline-block; color: #e97531;">
											Alerts Details </span>
									</div>
								</div>
							</div>
						</div>




						<!-- Dropdown align right -->
						<div class="row" style="margin-top: -10px;">
							<div class="col-sm-11"></div>
							<div class="col-sm-1" style="max-width: 120px;">
								<select class="form-control" id="statusSelect"
									style="width: 98%;" onchange="onclickrule(this.value)">
									<option value="all" selected>All</option>
									<option value="critical">Critical</option>
									<option value="high">High</option>
									<option value="medium">Medium</option>
									<option value="low">Low</option>
								</select>
							</div>
						</div>
						<br>
					</div>


					<div class="row" style="margin-top: -1%; margin-left: -2%;">
						<div class="nirvana-card-color card"
							style="width: 99%; margin-left: 1%;" id="tohideonloadid">

							<div class="box-body" style="height: -1%; overflow-y: auto;">
								<i class="fa fa-spinner fa-spin" id="loaderrrrlist"
									style="font-size: 30px; position: absolute; left: 51%; top: 46%; display: none;"></i>
								<div>

									<!-- Manual adjusted buttons -->
<!-- 									<button onclick="changePage(-1)" class="btn btn-dark btn-sm" style="margin-left: 83%">Previous</button> -->
<!-- 									<span id="current-page" -->
<!-- 										style="color: white; white-space: nowrap;">Page 1</span> -->
<!-- 									<button onclick="changePage(1)" class="btn btn-dark btn-sm">Next</button> -->

									<table class="table table-bordered table-hover"
										id="Rulelisting" style="width: 100%">

										<col style="width: 5%">
										<col style="width: 5%">
										<col style="width: 5%">
										<col style="width: 5%">
										<col style="width: 5%">
										<col style="width: 5%">
										<thead>
										</thead>
									</table>

								</div>
							</div>
						</div>
					</div>
				</div>


				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="Addcase" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true"
					style="margin-left: 5%">
					<div class="modal-dialog" style="width: 180%;">
						<div class="modal-content"
							style="width: 150%; border: 2px solid #A9A9A9; background-color: #13152a; margin-left: -35%">

							<div class="modal-header" style="background-color: #335476;">
								<button type="button" class="close" data-bs-dismiss="modal"
									aria-label="Close" style="margin-right: -59%; margin-top: -4%">
									<span aria-hidden="true">&times;</span>
								</button>
								<h4 class="modal-title" id="myLargeModalLabel"
									style="margin-right: 45%">Add Case</h4>

							</div>
							<div class="modal-body" style="overflow-y: scroll;">
								<div class="row">
									<div class="col-md-12">
										<div class="form-group">
											<label for="case_Name">Rule Name</label>
											<div class="form-group">
												<input type='text' name='case_Name' class='form-control'
													placeholder="Enter  Name" id='case_Name'>
											</div>
										</div>
									</div>
								</div>
								<div class="row">
									<div class="col-md-12">
										<div class="form-group">
											<label for="sub_case_Name">Reason</label>
											<div class="form-group">
												<input type='text' name='sub_case_Name' class='form-control'
													placeholder="Enter Sub Case Name" id='sub_case_name'>
											</div>
										</div>
									</div>
								</div>
								<div class="row">
									<div class="col-md-6">
										<label for="cars">Priority:</label>&nbsp;&nbsp;&nbsp; <br>
										<select name="cars" id="case_priority"
											style="width: 101%; height: 59%; margin-top: 0%;">
											<option value="1">level - 1</option>
											<option value="2">level - 2</option>
											<option value="3">level - 3</option>
											<option value="4">level - 4</option>
											<option value="5">level - 5</option>

										</select>
									</div>
									<div class="col-md-6">
										<label for="case_Name_duetime">Due Date:</label><input
											type="text" class="form-control" placeholder="date...."
											id="case_Name_duetime" name="case_Name_duetime">
									</div>
								</div>
								<div class="row">
									<div class="col-md-12">

										<label for="case_summery" style="margin-top: 2%;">Summary:</label>
										<input type="text" class="form-control"
											placeholder="summary..." id="case_summery"
											name="case_summery">
									</div>
								</div>
								<br>
								<div class="row">

									<input type="submit" class="btn btn-primary" id="Submit_case"
										name="Submit_case" value="submit"
										style="width: 11%; margin-left: 43%; height: 52%;">
								</div>
							</div>
						</div>
					</div>
				</div>

				<!--   // -->
				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="modal-viewAssign" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true"
					style="overflow-y: hidden !important;">
					<div class="modal-dialog modal-lg">
						<div class="modal-content custom-modal-content"
							style="border: 2px solid #A9A9A9; background-color: #191c24;">
							<div class="modal-header" style="background-color: #337AB7;">

								<h5 class="modal-title" id="myLargeModalLabel"
									style="font-weight: bold; font-size: 22px;">Logs</h5>
								<div style="position: relative; width: 100%;">
									<div style="position: absolute; right: 1%; top: 0;">
										<button type="button" id="closejson" class="close"
											data-bs-dismiss="modal" aria-label="Close">
											<span class="nirvana-summary-value" aria-hidden="true"
												style="font-size: 2rem; color: white;">×</span>
										</button>
									</div>
								</div>
							</div>
							<div class="modal-body">
								<div class="row">
									<div class="col-md-2">
										<button class="btn btn-primary m-t-10" id="toggle-btn">Toggle</button>
									</div>
									<div class="col-md-4"></div>
									<div class="col-md-1"></div>
									<div class="col-md-3">
										<input type="text" placeholder="Search" id="searching"
											class="form-control"
											style="background-color: #343a40; color: white;">
									</div>
									<div class="col-md-2">
										<button id="searchbtn" class="btn btn-primary"
											style="height: 94%;">Search</button>
									</div>
								</div>
								<br>
								<!-- All Data Content -->
								<div style="height: 390px; overflow-y: auto;">
									<div id="json1"
										style="white-space: pre-wrap; word-wrap: break-word; background: transparent;">
									</div>
									<!-- 												max-height: 68vh; -->
									<!-- 	</div> -->
									<hr id="line" style="display: none;">
									<!-- 										<div class="tab-pane fade" id="filteredTab"> -->
									<div id="json"
										style="white-space: pre-wrap; word-wrap: break-word; background: transparent;">
									</div>
									<!-- 												max-height: 68vh; -->
								</div>
							</div>
						</div>
					</div>
				</div>





				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="ActionableModal11" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true"
					style="margin-left: 5%">
					<div class="modal-dialog" style="width: 180%;">
						<div class="modal-content"
							style="width: 169%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -35%">

							<div class="modal-header" style="background-color: #335476;">
								<button type="button" class="close" data-bs-dismiss="modal"
									aria-label="Close" style="margin-right: -102%; margin-top: -1%"
									id="backbutton">
									<span aria-hidden="true">&times;</span>
								</button>
								<h4 class="modal-title" id="myLargeModalLabel"
									style="margin-right: 89%; text-align: center;">Actionable</h4>
							</div>

							<div class="modal-body"
								style="overflow-y: scroll; margin-right: -140%">

								<form id="myForm">
									<div class="row">
										<div class="col-md-5 " style="width: 100%">
											<div class="nirvana-card-color card"
												style="width: 100%; height: 100%;">

												<div class="card-block"
													style="padding-top: 3%; padding-left: 3%; padding-right: 3%;">

													<div class="row">
														<input type="hidden" name="iphidden" id="iphidden" /> <input
															type="hidden" name="branchhidden45" id="branchhidden45" />

														<div class="col-md-6">
															<div class="form-group">
																<label for="Type">Type :</label>
																<div class="form-group">
																	<input type='text' name='Type' class='form-control'
																		id='type' placeholder="Enter Response " />
																</div>
															</div>
														</div>

														<div class="col-md-6">
															<div class="form-group">
																<label for="Action">Action :</label> <select id="Action"
																	class="form-control"
																	onClick="getTypeAction(this.value)">
																	<option value="Please Select">Please Select</option>
																	<option value="Block Account">Block Account</option>
																	<option value="Unblock Account">Unblock
																		Account</option>
																	<option value="Block IP">Block IP</option>
																	<option value="Unblock IP">Unblock IP</option>
																	<option value="Application Blacklist">Application
																		Blacklist</option>
																	<option value="Application Whitelist">Application
																		Whitelist</option>
																	<option value="Enable Firewall">Enable
																		Firewall</option>
																	<option value="Disable Firewall">Disable
																		Firewall</option>
                                                                    <option value="USB Allow">USB Allow</option>
																	<option value="Disable Firewall">USB Prevent</option>
                                                                    
																	<option value="Reset Password">Reset Password</option>

																</select>
															</div>
														</div>
                                                           
														<div class="row" id="actionmodal" style="display: none;">
															<div class="col-md-6" id="userSelect"
																style="display: none;">
																<div class="form-group">
																	<label for="uname">Username :</label>
																	<div class="form-group">
																		<select id="username1" class="form-control">
																		</select>
																	</div>
																</div>
															</div>
															<!--  changes made 04-10-2025-->
															<div class="col-md-6" id="isolateprocess"
																style="display: none">
																<div class="form-group">
																	<label for="networkInterface">Network
																		Interface:</label>
																	<div class="form-group tooltip-wrapper">
																		<select id="isolatepro" name="isolateprocess"
																			class="form-control">
																			<option value="Ethernet">Ethernet</option>
																			<option value="WiFi">WiFi</option>
																		</select>
																	</div>
																</div>
															</div>
															<div class="col-md-6" id="sshIpdDiv"
																style="display: none">
																<div class="form-group">
																	<label for="sshIpdDiv">Remote IP :</label>
																	<div class="form-group tooltip-wrapper">
																		<input type='text' name='sshIp' class='form-control'
																			placeholder="Enter Remote IP (e.g. 192.168.0.1)"
																			id='sshIp' /> <span class="tooltip-text">Please
																			enter remote IP address</span>
																	</div>
																</div>
															</div>
															<div class="col-md-6" id="sshUsernameDiv"
																style="display: none">
																<div class="form-group">
																	<label for="sshIpdDiv">Username :</label>
																	<div class="form-group tooltip-wrapper">
																		<input type='text' name='sshUsername'
																			class='form-control' placeholder="Enter Username"
																			id='sshUsername' /> <span class="tooltip-text">Please
																			enter SSH username</span>
																	</div>
																</div>
															</div>
															<div class="col-md-6" id="sshPasswordDiv"
																style="display: none">
																<div class="form-group">
																	<label for="sshIpdDiv">Password :</label>
																	<div class="form-group tooltip-wrapper">
																		<input type='password' name='sshUsername'
																			class='form-control' placeholder="Enter Password"
																			id='sshPassword' /> <span class="tooltip-text">Please
																			enter SSH password</span>
																	</div>
																</div>
															</div>
                                                            

															
															<!--  changes made 04-10-2025-->
<!-- 															<div class="col-md-6" id="isolateprocess" -->
<!-- 																style="display: none"> -->
<!-- 																<div class="form-group"> -->
<!-- 																	<label for="networkInterface">USB Allow/Block:</label> -->
<!-- 																	<div class="form-group tooltip-wrapper"> -->
<!-- 																		<select id="isolatepro" name="isolateprocess" -->
<!-- 																			class="form-control"> -->
<!-- 																			<option value="Ethernet">Allow</option> -->
<!-- 																			<option value="WiFi">Block</option> -->
<!-- 																		</select> -->
<!-- 																	</div> -->
<!-- 																</div> -->
<!-- 															</div> -->
															<div class="col-md-6" id="acntenc" style="display: none">
																<div class="form-group">
																	<label for="uname">Account Enrich :</label>
																	<div class="form-group">
																		<input type='text' name='accountEnrichment'
																			class='form-control'
																			placeholder="Enter Account Enrichment"
																			id='accountEnrichment' />
																	</div>
																</div>
															</div>


															<div class="col-md-6" id="UBA" style="display: none">
																<div class="form-group">
																	<label for="UBA">Username:</label>
																	<div class="form-group">
																		<input type='text' name='usernameAC'
																			class='form-control' placeholder="Enter user Name"
																			id='usernameAC' />
																	</div>
																</div>
															</div>


															<div class="col-md-6" id="ubl" style="display: none">
																<div class="form-group">
																	<label for="ubl">Username :</label>
																	<div class="form-group">
																		<input type='text' name='uname' class='form-control'
																			placeholder="Enter user Name" id='usernameunblock' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="passur" style="display: none">
																<div class="form-group">
																	<label for="passur">Username :</label>
																	<div class="form-group">
																		<input type='text' name='passuser'
																			class='form-control' placeholder="Enter user Name"
																			id='passuser' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="hashppath"
																style="display: none">
																<div class="form-group">
																	<label for="hashppath">Application Path/ Name :</label>
																	<div class="form-group">
																		<input type='text' name='HASHPPATH'
																			class='form-control'
																			placeholder="Enter Application Path/ Name"
																			id='HASHPPATH' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="startservice"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Enter Start Service:</label>
																	<div class="form-group">
																		<input type='text' name='startservice'
																			class='form-control'
																			placeholder="Enter Start Service Name" id='startser' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="stopservice"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Enter Stop Service:</label>
																	<div class="form-group">
																		<input type='text' name='stopservice'
																			class='form-control'
																			placeholder="Enter Stop Service Name" id='stopser' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="startprocess"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Enter Start Process:</label>
																	<div class="form-group">
																		<input type='text' name='startprocess'
																			class='form-control'
																			placeholder="Enter Start Process Name" id='startpro' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="stoprocess"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Enter Stop Process:</label>
																	<div class="form-group">
																		<input type='text' name='stoprocess'
																			class='form-control'
																			placeholder="Enter Stop Process Name" id='stoppro' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="deletefil"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Delete File:</label>
																	<div class="form-group">
																		<input type='text' name='deletefil'
																			class='form-control'
																			placeholder="Enter delete fil Path" id='delfil' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="blockfile"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Block File :</label>
																	<div class="form-group">
																		<input type='text' name='blockfile'
																			class='form-control'
																			placeholder="Enter Block File Name" id='BLOCKFILE' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="Unblockfile"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Unblock File :</label>
																	<div class="form-group">
																		<input type='text' name='Unblockfile'
																			class='form-control'
																			placeholder="Enter Unblock File Name"
																			id='UNBLOCKFILE' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="resetpass"
																style="display: none">
																<div class="form-group">
																	<label for="resetpass">Reset Password:</label>
																	<div class="form-group">
																		<input type='text' name='Repass' class='form-control'
																			placeholder="Enter Password" id='Repass' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="serenable"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Service enable :</label>
																	<div class="form-group">
																		<input type='text' name='serenable'
																			class='form-control' placeholder="Enter Service"
																			id='Serenb' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="serdisable"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Service disable:</label>
																	<div class="form-group">
																		<input type='text' name='serdisable'
																			class='form-control' placeholder="Enter Service"
																			id='Serdis' />
																	</div>
																</div>
															</div>


															<div class="col-md-6" id="portblock"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Port:</label>
																	<div class="form-group">
																		<input type='text' name='portblock'
																			class='form-control' placeholder="Enter Port"
																			id='PortB' />
																	</div>
																</div>
															</div>


															<div class="col-md-6" id="portallow"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Port:</label>
																	<div class="form-group">
																		<input type='text' name='portallow'
																			class='form-control' placeholder="Enter Port"
																			id='PORTALLOW' />
																	</div>
																</div>
															</div>

															<!-- 															<div class="col-md-6" id="installpkg" -->
															<!-- 																style="display: none"> -->
															<!-- 																<div class="form-group"> -->
															<!-- 																	<label for="ubl">Install package:</label> -->
															<!-- 																	<div class="form-group"> -->
															<!-- 																		<input type='text' name='installpkg' -->
															<!-- 																			class='form-control' placeholder="Enter package name" -->
															<!-- 																			id='INSTALLPKG' /> -->
															<!-- 																	</div> -->
															<!-- 																</div> -->
															<!-- 															</div> -->

															<!-- 															<div class="col-md-6" id="uninstallpkg" -->
															<!-- 																style="display: none"> -->
															<!-- 																<div class="form-group"> -->
															<!-- 																	<label for="ubl">Uninstall package:</label> -->
															<!-- 																	<div class="form-group"> -->
															<!-- 																		<input type='text' name='uninstallpkg' -->
															<!-- 																			class='form-control' placeholder="Enter package name" -->
															<!-- 																			id='UNINSTALLPKG' /> -->
															<!-- 																	</div> -->
															<!-- 																</div> -->
															<!-- 															</div> -->

															<!-- ======================================== -->

															<div class="col-md-6" id="email" style="display: none">
																<div class="form-group">
																	<label for="ename">Email :</label>
																	<div class="form-group">
																		<input type='text' name='Email' class='form-control'
																			placeholder="Enter Email" id='Email' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="fle" style="display: none">
																<div class="form-group">
																	<label for="uname">Select File :</label>
																	<div class="form-group">
																		<input type='file' name='uname' class='form-control'
																			id='file' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="bip" style="display: none">
																<div class="form-group">
																	<label for="bip">IP :</label>
																	<div class="form-group">
																		<input type='text' name='ip' class='form-control'
																			placeholder="Enter IP" id='BlockIp' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="eip" style="display: none">
																<div class="form-group">
																	<label for="eip">Host IP :</label>
																	<div class="form-group">
																		<input type='text' name='EnableHostIp'
																			class='form-control' placeholder="Enter IP"
																			id='EnableHostIp' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="hdip" style="display: none">
																<div class="form-group">
																	<label for="hdip">Host IP :</label>
																	<div class="form-group">
																		<input type='text' name='DisableHostIp'
																			class='form-control' placeholder="Enter IP"
																			id='DisableHostIp' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="dnip" style="display: none">
																<div class="form-group">
																	<label for="dnip">Host IP :</label>
																	<div class="form-group">
																		<input type='text' name='DisableNetwork'
																			class='form-control' placeholder="Enter IP"
																			id='DisableNetwork' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="ubip" style="display: none">
																<div class="form-group">
																	<label for="bip">IP :</label>
																	<div class="form-group">
																		<input type='text' name='ip' class='form-control'
																			placeholder="Enter IP" id='UnblockIP' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="dip" style="display: none">
																<div class="form-group">
																	<!-- 												<label for="bip">Block IP :</label> -->
																	<div class="form-group">
																		<!-- 													<input type='hidden' name='ip' value="192.168.0.224" class='form-control' -->
																		<!-- 														placeholder="Enter IP" id='clientip' -->
																		<!-- 														 /> -->
																	</div>
																</div>
															</div>

															<!-- 														<div class="col-md-6" id="ulr" style="display: none"> -->
															<!-- 															<div class="form-group"> -->
															<!-- 																<label for="ulr">URL :</label> -->
															<!-- 																<div class="form-group"> -->
															<!-- 																	<input type='text' name='ulr' class='form-control' -->
															<!-- 																		placeholder="Enter URL" id='URL' /> -->
															<!-- 																</div> -->
															<!-- 															</div> -->
															<!-- 														</div> -->

															<!-- 															<div class="col-md-6" id="blapppath" -->
															<!-- 																style="display: none"> -->
															<!-- 																<div class="form-group"> -->
															<!-- 																	<label for="blapppath">Application Path/ Name :</label> -->
															<!-- 																	<div class="form-group"> -->
															<!-- 																		<input type='text' name='APPPATH' class='form-control' -->
															<!-- 																			placeholder="Enter Application Path/ Name" -->
															<!-- 																			id='APPPATH' /> -->
															<!-- 																	</div> -->
															<!-- 																</div> -->
															<!-- 															</div> -->

															<!-- 															<div class="col-md-6" id="wlapppath" -->
															<!-- 																style="display: none"> -->
															<!-- 																<div class="form-group"> -->
															<!-- 																	<label for="wlapppath">Application Path/ Name :</label> -->
															<!-- 																	<div class="form-group"> -->
															<!-- 																		<input type='text' name='WLAPPPATH' -->
															<!-- 																			class='form-control' -->
															<!-- 																			placeholder="Enter Application Path/ Name" -->
															<!-- 																			id='WLAPPPATH' /> -->
															<!-- 																	</div> -->
															<!-- 																</div> -->
															<!-- 															</div> -->

															<div class="col-md-6" id="hfile" style="display: none">
																<div class="form-group">
																	<label for="hfile">File :</label>
																	<div class="form-group">
																		<input type='file' name='fle' class='form-control'
																			placeholder="Enter user Name" id='fle' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="dfile" style="display: none">
																<div class="form-group">
																	<label for="dfile">File :</label>
																	<div class="form-group">
																		<input type='file' name='dfile' class='form-control'
																			id='dfle' />
																	</div>
																</div>
															</div>


															<div class="col-md-6" id="durl" style="display: none">
																<div class="form-group">
																	<label for="durl">URL :</label>
																	<div class="form-group">
																		<input type='text' name='durl' class='form-control'
																			placeholder="Enter url" id='Durl' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="Ademail" style="display: none">
																<div class="form-group">
																	<label for="Ademail">Email Address :</label>
																	<div class="form-group">
																		<input type='email' name='Ademail'
																			class='form-control'
																			placeholder="Enter Email Address" id='Addemail' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="efile" style="display: none">
																<div class="form-group">
																	<label for="efile">File :</label>
																	<div class="form-group">
																		<input type='file' name='efle' class='form-control'
																			id='efle' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="refile" style="display: none">
																<div class="form-group">
																	<label for="refile">Rename file:</label>
																	<div class="form-group">
																		<input type='text' name='REFILE' class='form-control'
																			placeholder="Enter Rename File " id='REFILE' />
																	</div>
																</div>
															</div>


															<div class="col-md-6" id="renameFile"
																style="display: none">
																<div class="form-group">
																	<label for="renameFile"> Filename/path :</label>
																	<div class="form-group">
																		<input type='text' name='RENAMEFILE'
																			class='form-control' placeholder="FILE NAME"
																			id='RENAMEFILE' />
																	</div>
																</div>
															</div>

															<!-- 															<div class="col-md-6" id="regrecovery" -->
															<!-- 																style="display: none"> -->
															<!-- 																<div class="form-group"> -->
															<!-- 																	<label for="regrecovery">Registry recovery:</label> -->
															<!-- 																	<div class="form-group"> -->
															<!-- 																		<input type='text' name='REGRECOVERY' -->
															<!-- 																			class='form-control' placeholder="FILE NAME" -->
															<!-- 																			id='REGRECOVERY' /> -->
															<!-- 																	</div> -->
															<!-- 																</div> -->
															<!-- 															</div> -->
														</div>



														<!-- 														<div class="col-md-12" id="addrule" style="display: none">											 -->
														<!-- 															<div class="row">														 -->
														<!-- 																<div class="col-md-6"> -->
														<!-- 																	<div class="form-group"> -->
														<!-- 																		<label for="addrule">Add rule :</label> <select -->
														<!-- 																			name="ruleAction" class="form-control" -->
														<!-- 																			id="ruleAction"> -->
														<!-- 																			<option value="Please Select">Please Select -->
														<!-- 																			</option> -->
														<!-- 																			<option value="allow">Allow Action</option> -->
														<!-- 																			<option value="block">Block Action</option> -->
														<!-- 																			<option value="notify">Notify Action</option> -->
														<!-- 																		</select> -->
														<!-- 																	</div> -->
														<!-- 																</div> -->


														<!-- 																<div class="col-md-6"> -->
														<!-- 																	<div id="inputField" style="display: none"> -->
														<!-- 																		<div class="form-group"> -->
														<!-- 																			<label for="inputValue">Rule Name:</label> <input -->
														<!-- 																				type="text" class="form-control" id="inputValue"> -->
														<!-- 																		</div> -->
														<!-- 																	</div> -->
														<!-- 																</div>																															 -->
														<!-- 															</div>															 -->
														<!-- 														</div> -->

													</div>
												</div>


												<!-- 												<div class="col-md-6" id="start_service" -->
												<!-- 													style="display: none"> -->
												<!-- 													<div class="form-group"> -->
												<!-- 														<label for="startService">Enter Service :</label> -->
												<!-- 														<div class="form-group"> -->
												<!-- 															<input type='text' name='start_service' -->
												<!-- 																class='form-control' placeholder="Enter Service " -->
												<!-- 																id='start_ser' /> -->
												<!-- 														</div> -->
												<!-- 													</div> -->
												<!-- 												</div> -->


												<!-- 												<div class="col-md-6" id="stop_service" -->
												<!-- 													style="display: none"> -->
												<!-- 													<div class="form-group"> -->
												<!-- 														<label for="stopService">Enter Service :</label> -->
												<!-- 														<div class="form-group"> -->
												<!-- 															<input type='text' name='stop_service' -->
												<!-- 																class='form-control' placeholder="Enter Service" -->
												<!-- 																id='stop_ser' /> -->
												<!-- 														</div> -->
												<!-- 													</div> -->
												<!-- 												</div> -->


												<div class="row" style="margin-left: -4%; margin-top: 3%;">
													<br> <br>
													<center>
														<input type="button" class="btn btn-primary m-t-10"
															id="submit-action" name="submit-action" value="Submit"
															tabindex="9"><i class="fa fa-spinner fa-spin"
															id="headerspinner"
															style="font-size: 24px; display: none;"></i></input>&nbsp; <input
															type="reset" class="btn btn-primary m-t-10"
															id="reset-action" name="reset-action" value="Reset"
															tabindex="10">
													</center>
												</div>

											</div>
											<br>
										</div>
										<div class="col-md-2"></div>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>


				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="modal-Procedure" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true"
					style="margin-left: 5%">
					<div class="modal-dialog" style="width: 180%;">
						<div class="nirvana-card-color modal-content"
							style="width: 64%; border: 2px solid #A9A9A900; background-color: #191c24; margin-left: -8%; overflow-x: auto; height: 100%; margin-top: 27%;">
							<div class="modal-header" style="background-color: #20223c;">

								<h4 class="modal-title" id="myLargeModalLabel"
									style="margin-right: 45%">Select Date</h4>
								<button type="button" id="closedate" class="close"
									data-dismiss="modal" aria-label="Close"
									style="margin-top: -6%; margin-right: -4%;">
									<span class="nirvana-summary-value" aria-hidden="true">×</span>
								</button>

							</div>
							<div class="modal-body">

								<div class="row">
									<div class="col-md-6">
										<a href="#" onclick='onclickdropdwn("Today");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Today</span></a><br>
										<br> <a href="#"
											onclick='onclickdropdwn("1w");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>This
												week</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("15m");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												15 minutes</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("30m");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												30 minutes</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("1h");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												1 hour</span></a><br> <br>
									</div>

									<div class="col-md-6">
										<a href="#" onclick='onclickdropdwn("24h");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												24 hours</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("7d");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												7 days</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("30d");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												30 days</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("90d");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												90 days</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("1y");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												1 year</span></a><br> <br>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				
				
				<!-- 				======================================================= -->
				<div class="modal fade" id="ParentTree" tabindex="-1" role="dialog"
					aria-labelledby="processTreeModalLabel" aria-hidden="true">
					<div class="modal-dialog modal-xl">
						<div class="modal-content process-tree-modal">
							<!-- Header -->
							<div class="modal-header process-tree-header"
								style="padding: 5px;">
								<div class="header-content">
									<h4 class="modal-title" id="parentTreeHeading">Process
										Tree</h4>
								</div>
								<button type="button" class="" onclick="closeParentTreeModal()"
									aria-label="Close" data-dismiss="modal">
									<span aria-hidden="true">&times;</span>
								</button>
							</div>

							<div class="modal-body process-tree-body">
								<!-- Loading Spinner -->
								<div class="loading-container" id="modalspinner"
									style="display: none;">
									<div class="loading-spinner">
										<i class="fas fa-spinner fa-spin"></i> <span
											class="loading-text">Loading process tree...</span>
									</div>
								</div>

								<!-- Main Content -->
								<div class="card process-tree-card">
									<div class="row g-0 process-tree-layout">
										<!-- Sidebar -->
										<div class="col-md-4 process-sidebar">
											<div class="sidebar-content">
												<div class="sidebar-header">
													<i class="fas fa-list-alt me-2"></i>
													<h5>Process Events</h5>
													<span class="badge process-count" id="processCount">0
														processes</span>
												</div>

												<div class="process-details-container">
													<div class="details-header">
														<i class="fas fa-info-circle me-2"></i>
														<h5>Process Details</h5>
													</div>
													<div id="details" class="process-details">
														<div class="no-selection">
															<i class="fas fa-mouse-pointer"></i>
															<p>Select a process to view details</p>
														</div>
													</div>
												</div>
											</div>
										</div>

										<!-- Tree Visualization -->
										<div class="col-md-8 tree-container">
											<div class="tree-header">
												<i class="fas fa-project-diagram me-2"></i>
												<h5>Process Hierarchy</h5>
												<div class="tree-controls">
													<button class="btn-tree-control" onclick="fitToScreen()"
														title="Fit to Screen">
														<i class="fas fa-expand-arrows-alt"></i>
													</button>
													<button class="btn-tree-control" onclick="resetZoom()"
														title="Reset Zoom">
														<i class="fas fa-search"></i>
													</button>
													<button class="btn-tree-control" id="togglePhysics"
														onclick="togglePhysics()" title="Toggle Physics">
														<i class="fas fa-magnet"></i>
													</button>
												</div>
											</div>
											<div id="treeContainer" class="tree-visualization">
												<div id="network"></div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				
				<!-- Modal: Execute Remote Commands -->
					<div class="modal fade" id="ExecuteCommandModal" tabindex="-1"
						role="dialog" aria-hidden="true">
						<div class="modal-dialog modal-lg" role="document">
							<div class="modal-content bg-dark text-white">
								<div
									class="modal-header d-flex justify-content-between align-items-center">
									<h5 class="modal-title mb-0">Execute Remote Command</h5>
									<button type="button" class="close text-white"
										data-dismiss="modal">&times;</button>
								</div>
								<div class="modal-body">
									<input type="hidden" id="cmdIp"> <input type="hidden"
										id="cmdUsername"> <input type="hidden"
										id="cmdPassword">

									<div class="form-group">
										<label>Command</label> <input type="text" id="remoteCommand"
											class="form-control" placeholder="Enter command (e.g. ls -l)">
									</div>

									<div class="mb-2">
										<button id="executeCommandBtns" class="btn btn-primary"
											onclick="execute()">Execute</button>
										<button id="clearOutputBtn" class="btn btn-secondary">Clear
											Output</button>
									</div>

									<hr>
									<h6>Output:</h6>
									<pre id="commandOutput"
										class="bg-black text-success p-3 rounded border border-secondary"
										style="height: 300px; overflow-y: auto; overflow-x: auto; white-space: pre-wrap; word-wrap: break-word; font-family: monospace;">
        </pre>
								</div>
							</div>
						</div>
					</div>
				
				
				
				
				
			</div>
		</div>
	</div>

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />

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
	<!-- 	<script src="https://code.highcharts.com/highcharts.js"></script> -->
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
	<!-- endinject -->
	<!-- Plugin js for this page -->
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/dist/js/Lobibox.js"></script>
	<!-- Font Awesome Icons -->
	<!-- 	<script -->
	<!-- 		src="https://cdnjs.cloudflare.com/ajax/libs/date-fns/1.30.1/date_fns.js"></script> -->
	<!-- 	<script -->
	<!-- 		src="https://cdn.jsdelivr.net/npm/chartjs-adapter-date-fns/dist/chartjs-adapter-date-fns.bundle.min.js"></script> -->

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<!-- Datepickeer -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js">
	</script>
	<!-- datepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/datejs/moment.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/datejs/moment-timezone-with-data.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/jszip.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min.js"></script>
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
	<script
		src="<%=request.getContextPath()%>/static/fnFindCellRowIndexes.js"></script>
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/AllRawEvent.js"></script>
	<script src="<%=request.getContextPath()%>/resources/vis-network.min.js"></script>
	<script>
		jQuery(document).ready(
				function(e) {
					function t(t) {
						e(t).bind("click", function(t) {
							t.preventDefault();
							e(this).parent().fadeOut()
						})
					}
					e(".dropdown-toggle").click(
							function() {
								var t = e(this).parents(".button-dropdown")
										.children(".dropdown-menu").is(
												":hidden");
								e(".button-dropdown .dropdown-menu").hide();
								e(".button-dropdown .dropdown-toggle")
										.removeClass("active");
								if (t) {
									e(this).parents(".button-dropdown")
											.children(".dropdown-menu")
											.toggle().parents(
													".button-dropdown")
											.children(".dropdown-toggle")
											.addClass("active")
								}
							});
					e(document).bind("click", function(t) {
						var n = e(t.target);
						if (!n.parents().hasClass("button-dropdown"))
							e(".button-dropdown .dropdown-menu").hide();
					});
					e(document).bind(
							"click",
							function(t) {
								var n = e(t.target);
								if (!n.parents().hasClass("button-dropdown"))
									e(".button-dropdown .dropdown-toggle")
											.removeClass("active");
							})
				});
	</script>
	<script>
		// Get the form element by its ID
		var form = document.getElementById('myForm');

		// Get the reset button element by its ID
		var resetButton = document.getElementById('reset-action');

		// Add an event listener to the reset button
		resetButton.addEventListener('click', function() {
			// Use the form's reset() method to clear all form fields
			form.reset();
		});
	</script>

	<script
		src="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.js"></script>

</body>
</html>