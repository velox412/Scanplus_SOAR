<%@ page contentType="text/html; charset=UTF-8"%>

<%@ page isELIgnored="false"%>
<%-- <%@ taglib prefix="form" uri="http://www.springframework.org/tags/form"%> --%>
<%-- <%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%> --%>
<%-- <%@ taglib prefix="sec" --%>
<%-- 	uri="http://www.springframework.org/security/tags"%> --%>

<!DOCTYPE html>
<html lang="en">
<head>

<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SOAR</title>
<!-- plugins:css -->

<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico.png" />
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
<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">
label












































































































:not






















































 






















































(
.form-check-label






















































 






















































)
:not






















































 






















































(
.custom-file-label






















































 






















































)
{
font-weight




































































































:


















































 


















































100
!
important




































































































;
font-size




































































































:


















































 


















































0
.75rem


















































 


















































!
important




































































































;
}
.dark-mode






















































 






















































.custom-file-label
,
.dark-mode






















































 






















































.custom-file-label









































































































:










































































































:after
,
.dark-mode






















































 






















































.form-control












































































































:not






















































 






















































(
.form-control-navbar






















































 






















































)
:not






















































 






















































(
.form-control-sidebar























































	






















































)
:not






















































 






















































(
.is-invalid






















































 






















































)
:not






















































 






















































(
:focus






















































 






















































)
{
/* border-color: #6c757d; */
border




































































































:


















































 


















































1
px


















































 


















































solid


















































 


















































#6c757d




































































































;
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

.sweet-warning {
	margin-left: -35% !important;
	background-color: rgb(48, 133, 214) !important;
}

.sweet-cancel {
	/* margin-left:45% !important; */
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
.swal2-icon.swal2-success::after, .swal2-icon.swal2-success::before,
	.swal2-icon.swal2-success .fix {
	background: #191c24;
}

.swal2-modal {
	overflow-x: hidden;
	overflow-y: hidden;
}

.swal2-icon.swal2-success .placeholder {
	border: 6px solid green;
}

h2.swal2-modal .swal2-title {
	color: #000000;
}

.swal2-modal .swal2-content {
	color: #000000;
	padding: 0px;
}

.swal2-modal {
	border: 2px solid gray;
	margin-left: 48%;
	margin-top: 10%;
	padding: 0px;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

.swal-button--confirm {
	background-color: #dd6b55; /* confirmButtonColor: "#DD6B55", */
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

	/*     margin-bottom: 8% !important; */
}
/* .odal-title { */

/*     float: none !important; */
/*    text-align: center !important; */

/*    color: #fff !important; */

/* /*     margin-bottom: 8% !important; */
* /
	/* } */                                                        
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

.btn-group
>
.btn








































































































:not




















































 




















































(
:last-child




















































 




















































)
:not




















































 




















































(
.dropdown-toggle




















































 




















































)
{
border-top-right-radius




































































































:


















































 


















































4;
border-bottom-right-radius




































































































:


















































 


















































4;
background-color




































































































:


















































 


















































seagreen




































































































;
}
.btn-group .btn+.btn, .fc .fc-button-group .btn+.btn, .btn-group .fc button+.btn,
	.fc .btn-group button+.btn, .fc .fc-button-group button+.btn,
	.btn-group .ajax-upload-dragdrop .ajax-file-upload+.btn,
	.ajax-upload-dragdrop .btn-group .ajax-file-upload+.btn, .fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+.btn,
	.ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+.btn,
	.btn-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.btn,
	.swal2-modal .swal2-buttonswrapper .btn-group .swal2-styled+.btn, .fc .fc-button-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.btn,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .swal2-styled+.btn,
	.btn-group .wizard>.actions a+.btn, .wizard>.actions .btn-group a+.btn,
	.fc .fc-button-group .wizard>.actions a+.btn, .wizard>.actions .fc .fc-button-group a+.btn,
	.btn-group .fc .btn+button, .fc .btn-group .btn+button, .fc .fc-button-group .btn+button,
	.btn-group .fc button+button, .fc .btn-group button+button, .fc .fc-button-group button+button,
	.btn-group .ajax-upload-dragdrop .fc .ajax-file-upload+button, .fc .btn-group .ajax-upload-dragdrop .ajax-file-upload+button,
	.ajax-upload-dragdrop .btn-group .fc .ajax-file-upload+button, .fc .ajax-upload-dragdrop .btn-group .ajax-file-upload+button,
	.fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+button,
	.ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+button,
	.btn-group .swal2-modal .swal2-buttonswrapper .fc .swal2-styled+button,
	.fc .btn-group .swal2-modal .swal2-buttonswrapper .swal2-styled+button,
	.swal2-modal .swal2-buttonswrapper .btn-group .fc .swal2-styled+button,
	.fc .swal2-modal .swal2-buttonswrapper .btn-group .swal2-styled+button,
	.fc .fc-button-group .swal2-modal .swal2-buttonswrapper .swal2-styled+button,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .swal2-styled+button,
	.btn-group .wizard>.actions .fc a+button, .fc .btn-group .wizard>.actions a+button,
	.wizard>.actions .btn-group .fc a+button, .fc .wizard>.actions .btn-group a+button,
	.fc .fc-button-group .wizard>.actions a+button, .wizard>.actions .fc .fc-button-group a+button,
	.btn-group .ajax-upload-dragdrop .btn+.ajax-file-upload,
	.ajax-upload-dragdrop .btn-group .btn+.ajax-file-upload, .fc .fc-button-group .ajax-upload-dragdrop .btn+.ajax-file-upload,
	.ajax-upload-dragdrop .fc .fc-button-group .btn+.ajax-file-upload,
	.btn-group .fc .ajax-upload-dragdrop button+.ajax-file-upload,
	.ajax-upload-dragdrop .btn-group .fc button+.ajax-file-upload, .fc .btn-group .ajax-upload-dragdrop button+.ajax-file-upload,
	.ajax-upload-dragdrop .fc .btn-group button+.ajax-file-upload, .fc .fc-button-group .ajax-upload-dragdrop button+.ajax-file-upload,
	.ajax-upload-dragdrop .fc .fc-button-group button+.ajax-file-upload,
	.btn-group .ajax-upload-dragdrop .ajax-file-upload+.ajax-file-upload,
	.ajax-upload-dragdrop .btn-group .ajax-file-upload+.ajax-file-upload,
	.fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+.ajax-file-upload,
	.ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+.ajax-file-upload,
	.btn-group .swal2-modal .swal2-buttonswrapper .ajax-upload-dragdrop .swal2-styled+.ajax-file-upload,
	.ajax-upload-dragdrop .btn-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.ajax-file-upload,
	.swal2-modal .swal2-buttonswrapper .btn-group .ajax-upload-dragdrop .swal2-styled+.ajax-file-upload,
	.ajax-upload-dragdrop .swal2-modal .swal2-buttonswrapper .btn-group .swal2-styled+.ajax-file-upload,
	.fc .fc-button-group .swal2-modal .swal2-buttonswrapper .ajax-upload-dragdrop .swal2-styled+.ajax-file-upload,
	.ajax-upload-dragdrop .fc .fc-button-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.ajax-file-upload,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .ajax-upload-dragdrop .swal2-styled+.ajax-file-upload,
	.ajax-upload-dragdrop .swal2-modal .swal2-buttonswrapper .fc .fc-button-group .swal2-styled+.ajax-file-upload,
	.btn-group .wizard>.actions .ajax-upload-dragdrop a+.ajax-file-upload,
	.ajax-upload-dragdrop .btn-group .wizard>.actions a+.ajax-file-upload,
	.wizard>.actions .btn-group .ajax-upload-dragdrop a+.ajax-file-upload,
	.ajax-upload-dragdrop .wizard>.actions .btn-group a+.ajax-file-upload,
	.fc .fc-button-group .wizard>.actions .ajax-upload-dragdrop a+.ajax-file-upload,
	.ajax-upload-dragdrop .fc .fc-button-group .wizard>.actions a+.ajax-file-upload,
	.wizard>.actions .fc .fc-button-group .ajax-upload-dragdrop a+.ajax-file-upload,
	.ajax-upload-dragdrop .wizard>.actions .fc .fc-button-group a+.ajax-file-upload,
	.btn-group .swal2-modal .swal2-buttonswrapper .btn+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .btn-group .btn+.swal2-styled, .fc .fc-button-group .swal2-modal .swal2-buttonswrapper .btn+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .btn+.swal2-styled,
	.btn-group .fc .swal2-modal .swal2-buttonswrapper button+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .btn-group .fc button+.swal2-styled,
	.fc .btn-group .swal2-modal .swal2-buttonswrapper button+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .fc .btn-group button+.swal2-styled,
	.fc .fc-button-group .swal2-modal .swal2-buttonswrapper button+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group button+.swal2-styled,
	.btn-group .ajax-upload-dragdrop .swal2-modal .swal2-buttonswrapper .ajax-file-upload+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .btn-group .ajax-upload-dragdrop .ajax-file-upload+.swal2-styled,
	.ajax-upload-dragdrop .btn-group .swal2-modal .swal2-buttonswrapper .ajax-file-upload+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .ajax-upload-dragdrop .btn-group .ajax-file-upload+.swal2-styled,
	.fc .fc-button-group .ajax-upload-dragdrop .swal2-modal .swal2-buttonswrapper .ajax-file-upload+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+.swal2-styled,
	.ajax-upload-dragdrop .fc .fc-button-group .swal2-modal .swal2-buttonswrapper .ajax-file-upload+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+.swal2-styled,
	.btn-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .btn-group .swal2-styled+.swal2-styled,
	.fc .fc-button-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .swal2-styled+.swal2-styled,
	.btn-group .wizard>.actions .swal2-modal .swal2-buttonswrapper a+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .btn-group .wizard>.actions a+.swal2-styled,
	.wizard>.actions .btn-group .swal2-modal .swal2-buttonswrapper a+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .wizard>.actions .btn-group a+.swal2-styled,
	.fc .fc-button-group .wizard>.actions .swal2-modal .swal2-buttonswrapper a+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .wizard>.actions a+.swal2-styled,
	.wizard>.actions .fc .fc-button-group .swal2-modal .swal2-buttonswrapper a+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .wizard>.actions .fc .fc-button-group a+.swal2-styled,
	.btn-group .wizard>.actions .btn+a, .wizard>.actions .btn-group .btn+a,
	.fc .fc-button-group .wizard>.actions .btn+a, .wizard>.actions .fc .fc-button-group .btn+a,
	.btn-group .fc .wizard>.actions button+a, .wizard>.actions .btn-group .fc button+a,
	.fc .btn-group .wizard>.actions button+a, .wizard>.actions .fc .btn-group button+a,
	.fc .fc-button-group .wizard>.actions button+a, .wizard>.actions .fc .fc-button-group button+a,
	.btn-group .ajax-upload-dragdrop .wizard>.actions .ajax-file-upload+a,
	.wizard>.actions .btn-group .ajax-upload-dragdrop .ajax-file-upload+a,
	.ajax-upload-dragdrop .btn-group .wizard>.actions .ajax-file-upload+a,
	.wizard>.actions .ajax-upload-dragdrop .btn-group .ajax-file-upload+a,
	.fc .fc-button-group .ajax-upload-dragdrop .wizard>.actions .ajax-file-upload+a,
	.wizard>.actions .fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+a,
	.ajax-upload-dragdrop .fc .fc-button-group .wizard>.actions .ajax-file-upload+a,
	.wizard>.actions .ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+a,
	.btn-group .swal2-modal .swal2-buttonswrapper .wizard>.actions .swal2-styled+a,
	.wizard>.actions .btn-group .swal2-modal .swal2-buttonswrapper .swal2-styled+a,
	.swal2-modal .swal2-buttonswrapper .btn-group .wizard>.actions .swal2-styled+a,
	.wizard>.actions .swal2-modal .swal2-buttonswrapper .btn-group .swal2-styled+a,
	.fc .fc-button-group .swal2-modal .swal2-buttonswrapper .wizard>.actions .swal2-styled+a,
	.wizard>.actions .fc .fc-button-group .swal2-modal .swal2-buttonswrapper .swal2-styled+a,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .wizard>.actions .swal2-styled+a,
	.wizard>.actions .swal2-modal .swal2-buttonswrapper .fc .fc-button-group .swal2-styled+a,
	.btn-group .wizard>.actions a+a, .wizard>.actions .btn-group a+a, .fc .fc-button-group .wizard>.actions a+a,
	.wizard>.actions .fc .fc-button-group a+a {
	background-color: seagreen;
}

.dark-mode




















































 




















































.form-control








































































































:not




















































 




















































(
.form-control-navbar




















































 




















































)
:not




















































 




















































(
.form-control-sidebar





















































	




















































)
:not




















































 




















































(
.is-invalid




















































 




















































)
:not




















































 




















































(
:focus




















































 




















































)
{
border-color




































































































:


















































 


















































#6c757d00




































































































;
background-color




































































































:


















































 


















































#6c757d38




































































































;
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

input[type=file] {
	border: 1px solid transparent;
	background-color: #242121;
	padding: 6px;
	font-size: 16px;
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

/* Rounded sliders */
.slider.round {
	border-radius: 34px;
}

.slider.round:before {
	border-radius: 50%;
}
</style>
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />


</head>
<body class="dark-mode">

	<!-- <input type="hidden" id="ID" -->
	<%-- 		value="<%=request.getParameter("ID")%>"> --%>


	<input type="hidden" id="ID" name="ID" value="${rule_val}">
	<div
		class="nirvana-content-bg-color nirvana-stick-to-top container-scroller"
		style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
		<%-- 		<jsp:include page="/WEB-INF/views/sidebar1.jsp" /> --%>
		<%-- <jsp:include page="/WEB-INF/views/SoarSidebar.jsp" /> --%>
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
			<!-- partial -->
			<div class="main-panel">

				<div>
					<a class="btn btn-secondary" href="/ScanPlus-SOAR/dashboard/Alerts"
						style="background: none; border: none; margin-bottom: 0px; margin-top: 9px; color: white; margin-left: -9%;">
						<i class="fa fa-arrow-left" aria-hidden="true"></i>
					</a>
				</div>


				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: 10%">
					<div class="row"
						style="margin-right: -6%; margin-left: -18%; margin-bottom: 21px; margin-top: 1%;">
						<div class="col-md-10" style="width: 100%; margin-top: 27px;">
							<div class="nirvana-card-color card">
								<div class="nirvana-card-color card-header">
									<center>
										<h4 class="nirvana-summary-title" style="color: #e97531;">WorkFlow
											Template</h4>
									</center>
								</div>

								<div class="card-body">

									<!-- 									<button type="button" class="btn btn-info" data-toggle="modal" -->
									<!-- 										data-target="#addRule"> -->
									<!-- 										<span><em class='fa fa-plus'></em> Create</span> -->
									<!-- 									</button> -->
									<table class="table table-bordered table-striped"
										id="viewUserList">
										<!-- 										<thead> -->
										<!-- 											<tr> -->
										<!-- 												<th>Name</th> -->
										<!-- 												<th>Workflow</th> -->
										<!-- 												<th>Type</th> -->
										<!-- 												<th>Created By</th> -->
										<!-- 												<th>Last Updated</th> -->
										<!-- 												<th style="width: 25px;">View</th> -->

										<thead>
											<tr class="">
												<th style="width: 10%;">Name</th>
												<th style="width: 10%;">Workflow</th>
												<th style="width: 10%;">Type</th>
												<th style="width: 10%;">Created By</th>
												<th style="width: 10%;">Last Updated</th>
												<th style="width: 8%;">View</th>

												<!-- <th>Action</th> -->
											</tr>
											<!-- <tr> -->
											<!--                                                  <td>Production Datacenter - Failure of Communication</td> -->
											<!--                                                  <td style="color:orange">IN REVIEW</td> -->
											<!--                                                  <td>Very High</td> -->
											<!--                                                  <td>Very High</td> -->
											<!--                                                  <td>High</td> -->
											<!--                                                  <td>Very High</td> -->
											<!--                                                  <td style="background-color:red">70.59</td> -->
											<!--                                                 </tr> -->
											<!--                                               <tr> -->
											<!--                                                  <td>Production Datacenter - Internet Outage</td> -->
											<!--                                                  <td style="color:orange">IN REVIEW</td> -->
											<!--                                                  <td>High</td> -->
											<!--                                                  <td>High</td> -->
											<!--                                                  <td>Medium</td> -->
											<!--                                                  <td>Medium</td> -->
											<!--                                                  <td style="background-color:orange">41.18</td> -->
											<!--                                                 </tr> -->
											<!--                                                  <tr> -->
											<!--                                                  <td>Production Datacenter - Unauthorized physical</td> -->
											<!--                                                  <td style="color:orange">IN REVIEW</td> -->
											<!--                                                  <td>Medium</td> -->
											<!--                                                  <td>Low</td> -->
											<!--                                                  <td>Medium</td> -->
											<!--                                                  <td>Medium</td> -->
											<!--                                                  <td style="background-color:green">23.53</td> -->
											<!--                                                 </tr> -->
											<!--                                                 <tr> -->
											<!--                                                  <td>Production Datacenter - Air conditioning failure</td> -->
											<!--                                                  <td style="color:green">APPROVED</td> -->
											<!--                                                  <td>Low</td> -->
											<!--                                                  <td>Very High</td> -->
											<!--                                                  <td>High</td> -->
											<!--                                                  <td>High</td> -->
											<!--                                                  <td style="background-color:orange">23.53</td> -->
											<!--                                                 </tr> -->
											<!--                                                  <tr> -->
											<!--                                                  <td>Production Datacenter - Power outage</td> -->
											<!--                                                  <td style="color:green">APPROVED</td> -->
											<!--                                                  <td>Very High</td> -->
											<!--                                                  <td>Immense</td> -->
											<!--                                                  <td>low</td> -->
											<!--                                                  <td>Immense</td> -->
											<!--                                                  <td style="background-color:red">70.59</td> -->
											<!--                                                 </tr> -->
											<!-- 											    <tr> -->
											<!--                                                  <td>Production Servers - Malware</td> -->
											<!--                                                  <td style="color:green">APPROVED</td> -->
											<!--                                                  <td>Immense</td> -->
											<!--                                                  <td>High</td> -->
											<!--                                                  <td>Medium</td> -->
											<!--                                                  <td>Immense</td> -->
											<!--                                                  <td style="background-color:red">70.59</td> -->
											<!--                                                 </tr> -->
											<!--                                                 <tr> -->
											<!--                                                 <td>Production Servers - Corruption of data</td> -->
											<!--                                                  <td style="color:green">APPROVED</td> -->
											<!--                                                  <td>low</td> -->
											<!--                                                  <td>low</td> -->
											<!--                                                  <td>Medium</td> -->
											<!--                                                  <td>High</td> -->
											<!--                                                  <td style="background-color:green">23.53</td> -->
											<!--                                                 </tr> -->
											<!--                                                 <tr> -->
											<!--                                                  <td>Production Servers - Degradation in system</td> -->
											<!--                                                  <td style="color:green">APPROVED</td> -->
											<!--                                                  <td>Medium</td> -->
											<!--                                                  <td>High</td> -->
											<!--                                                  <td>Medium</td> -->
											<!--                                                  <td>Very High</td> -->
											<!--                                                  <td style="background-color:orange">47.06</td> -->
											<!--                                                 </tr> -->
											<!--                                                  <tr> -->
											<!--                                                  <td>Production Servers - Inadequate system capacity</td> -->
											<!--                                                  <td style="color:green">APPROVED</td> -->
											<!--                                                  <td>Medium</td> -->
											<!--                                                  <td>High</td> -->
											<!--                                                  <td>High</td> -->
											<!--                                                  <td>Very High</td> -->
											<!--                                                  <td style="background-color:red">52.94</td> -->
											<!--                                                 </tr> -->
											<!--                                                 <tr> -->
											<!--                                                  <td>Production Servers - Malfunction of equipment</td> -->
											<!--                                                  <td style="color:green">APPROVED</td> -->
											<!--                                                  <td>High</td> -->
											<!--                                                  <td>Immense</td> -->
											<!--                                                  <td>High</td> -->
											<!--                                                  <td>Immense</td> -->
											<!--                                                  <td style="background-color:red">76.47</td> -->
											<!--                                                 </tr> -->
											<!-- 											     <tr> -->
											<!--                                                  <td>Production Servers - Power outage</td> -->
											<!--                                                  <td style="color:green">APPROVED</td> -->
											<!--                                                  <td>Low</td> -->
											<!--                                                  <td>Very High</td> -->
											<!--                                                  <td>Low</td> -->
											<!--                                                  <td>Immense</td> -->
											<!--                                                  <td style="background-color:orange">47.06</td> -->
											<!--                                                  </tr> -->
											<!--                                                  <tr> -->
											<!--                                                  <td>Production Network - Failure of communication</td> -->
											<!--                                                  <td style="color:green">APPROVED</td> -->
											<!--                                                  <td>Low</td> -->
											<!--                                                  <td>Low</td> -->
											<!--                                                  <td>Medium</td> -->
											<!--                                                  <td>Low</td> -->
											<!--                                                  <td style="background-color:green">11.76</td> -->
											<!--                                                 </tr> -->
										</thead>
									</table>
								</div>
							</div>
						</div>
					</div>




					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="addRule" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="modal-dialog modal-lg">
							<div class="modal-content">
								<div class="modal-header">
									<h5 class="modal-title" id="myLargeModalLabel">Add File</h5>
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -75%">
										<span aria-hidden="true">&times;</span>
									</button>
								</div>

								<div class="modal-body">
									<div class="row">
										<div class="col-md-6">
											<label for="rule_name">Name:</label><br> <input
												type="text" class="form-control" id="rule_name"
												name="rule_name"><br>
										</div>
									</div>


									<br>
									<div class="row">
										<div class="col-md-4">
											<label for="method">Workflow:</label> <select id="method"
												tabindex="7" class="form-control" data-toogle="tooltip"
												name="method">
											</select>
										</div>
									</div>
									<br> <br>


									<div class="row">
										<div class="col-md-6">
											<label for="desc">Type:</label><br> <input type="text"
												class="form-control" id="probability" name="probability"><br>
										</div>
										<div class="col-md-6">
											<label for="weight">Created By:</label><br> <input
												type="text" class="form-control" id="impact" name="impact"><br>
										</div>
									</div>

									<div class="row">
										<!-- 										<div class="col-md-6"> -->
										<!-- 											<label for="desc">Vulnerability:</label><br> <input -->
										<!-- 												type="text" class="form-control" id="vulnerability" name="vulnerability"><br> -->
										<!-- 										</div> -->

										<div class="col-md-6">
											<div class="form-group">
												<label for="File Upload">Upload File:</label> <input
													type="file" name="file" size="50" />
											</div>
										</div>
									</div>



								</div>
								<br>
								<!-- Modal footer -->
								<div class="modal-footer">
									<!-- 									<button type="button" class="btn btn-primary" id="preview-btn">Preview -->
									<!-- 										Rule</button> -->
									<button type="button" class="btn btn-primary" id="Submitbbtn">Submit
										Rule</button>
									<button type="button" class="btn btn-danger"
										data-dismiss="modal">Cancel</button>
								</div>

							</div>

						</div>
					</div>

					<input type="hidden" id="rule_add" name="rule_add"
						value="${rule_val}">



					<!-- model Action -->

					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="ActionableModal11" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="modal-content"
								style="width: 169%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -35%">
								<div class="modal-header" style="background-color: #335476;">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close"
										style="margin-right: -102%; margin-top: -1%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 89%; text-align: center;">Actionable</h4>

								</div>
								<div class="modal-body"
									style="overflow-y: scroll; margin-right: -140%">
									<div class="row">
										<div class="col-md-5 " style="width: 100%">
											<div class="nirvana-card-color card">
												<div class="card-block"
													style="padding-top: 3%; padding-left: 3%; padding-right: 3%;">

													<div class="row">
														<input type="hidden" name="iphidden" id="iphidden" /> <input
															type="hidden" name="branchhidden45" id="branchhidden45" />
														<div class="col-md-6">

															<div class="form-group">
																<label for="type">Action :</label> <select id="Action"
																	class="form-control"
																	" onClick="getTypeAction(this.value)">
																	<option value="">Please Select</option>
																	<!-- 													<option value="Account Enrichment">Account Enrichment</option> -->
																	<option value="Block Account">Block Account</option>
																	<option value="Unblock Account">Unblock
																		Account</option>
																	<!-- 													<option value="Block Email">Block Email</option> -->
																	<!-- 													<option value="Block File">Block File</option> -->
																	<!-- 													<option value="Block Indicators">Block Indicators</option> -->
																	<option value="Block IP">Block IP</option>
																	<!-- 																	<option value="Block URL">Block URL</option> -->
																	<option value="Unblock IP">Unblock IP</option>
																	<option value="Application Blacklist">Application
																		Blacklist</option>
																	<option value="Application Whitelist">Application
																		Whitelist</option>
																	<option value="Block File">Block File</option>
																	<!-- 													<option value="Detonate File">Detonate File</option> -->
																	<!-- 													<option value="Detonate URL">Detonate URL</option>  -->
																	<!-- 													<option value="Domain Enrichment">Domain Enrichment</option> -->
																	<!-- 													<option value="Email Address Enrichment">Email Address Enrichment</option> -->
																	<!-- 													<option value="Endpoint Enrichment">Endpoint Enrichment</option> -->
																	<!-- 													<option value="Entity Enrichment">Entity Enrichment</option> -->
																	<!-- 													<option value="Extract Indicators From File">Extract Indicators From File</option> -->
																	<!-- 													<option value="File Enrichment - File reputation">File Enrichment - File reputation</option> -->
																	<!-- 													<option value="File Enrichment">File Enrichment</option> -->
																	<!-- 													<option value="Get endpoint details">Get endpoint details</option> -->
																	<!-- 													<option value="Get File Sample By Hash">Get File Sample By Hash</option> -->
																	<!-- 													<option value="Get File Sample From Path">Get File Sample From Path</option> -->
																	<!-- 													<option value="Get host forensics">Get host forensics</option>  -->
																	<!-- 													<option value="Get Original Email">Get Original Email</option> -->
																	<!-- 													<option value="IP Enrichment - External">IP Enrichment - External</option> -->
																	<!-- 													<option value="IP Enrichment">IP Enrichment</option> -->
																	<!-- 													<option value="IP Enrichment - Internal">IP Enrichment - Internal</option> -->
																	<!-- 													<option value="Isolate Endpoint">Isolate Endpoint</option> -->
																	<!-- 													<option value="Retrieve File from Endpoint">Retrieve File from Endpoint</option> -->
																	<!-- 													<option value="Search And Delete Emails">Search And Delete Emails</option> -->
																	<!-- 													<option value="Search Endpoint by CVE">Search Endpoint by CVE</option> -->
																	<!-- 													<option value="Search Endpoints By Hash">Search Endpoints By Hash</option> -->
																	<!-- 													<option value="Threat Hunting">Threat Hunting</option> -->
																	<!-- 													<option value="Unisolate Endpoint">Unisolate Endpoint</option> -->
																	<!-- 													<option value="URL Enrichment">URL Enrichment</option>  -->
																</select>
															</div>

														</div>

														<div class="col-md-6">
															<div class="form-group">
																<label for="Type">Reason :</label>
																<div class="form-group">
																	<input type='text' name='Type' class='form-control'
																		id='type' placeholder="Enter Response " /> <input
																		type='hidden' name='alertData' id='alertData' />
																</div>
															</div>
														</div>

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

														<div class="col-md-6" id="username" style="display: none">
															<div class="form-group">
																<label for="uname">Username :</label>
																<div class="form-group">
																	<input type='text' name='uname' class='form-control'
																		placeholder="Enter user Name" id='username1' />
																</div>
															</div>
														</div>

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

														<div class="col-md-6" id="ulr" style="display: none">
															<div class="form-group">
																<label for="ulr">URL :</label>
																<div class="form-group">
																	<input type='text' name='ulr' class='form-control'
																		placeholder="Enter URL" id='URL' />
																</div>
															</div>
														</div>

														<div class="col-md-6" id="blapppath" style="display: none">
															<div class="form-group">
																<label for="blapppath">Application Path/ Name :</label>
																<div class="form-group">
																	<input type='text' name='APPPATH' class='form-control'
																		placeholder="Enter Application Path/ Name"
																		id='APPPATH' />
																</div>
															</div>
														</div>

														<div class="col-md-6" id="wlapppath" style="display: none">
															<div class="form-group">
																<label for="wlapppath">Application Path/ Name :</label>
																<div class="form-group">
																	<input type='text' name='WLAPPPATH'
																		class='form-control'
																		placeholder="Enter Application Path/ Name"
																		id='WLAPPPATH' />
																</div>
															</div>
														</div>

														<div class="col-md-6" id="bfile" style="display: none">
															<div class="form-group">
																<label for="bfile">Block File :</label>
																<div class="form-group">
																	<input type='text' name='bfile' class='form-control'
																		placeholder="Enter File Name" id='BFile' />
																</div>
															</div>
														</div>



														<!-- 														<div class="col-md-6" id="dfile" style="display: none"> -->
														<!-- 															<div class="form-group"> -->
														<!-- 																<label for="dfile">File :</label> -->
														<!-- 																<div class="form-group"> -->
														<!-- 																	<input type='file' name='dfile' class='form-control' -->
														<!-- 																		id='dfle' /> -->
														<!-- 																</div> -->
														<!-- 															</div> -->
														<!-- 														</div> -->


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
																	<input type='email' name='Ademail' class='form-control'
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
													</div>
												</div>


												<div class="row" style="margin-left: 42%; margin-top: 3%;">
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
								</div>
							</div>
						</div>
					</div>

					<!-- end model Action -->

				</div>
			</div>
		</div>

	</div>




	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<!-- container-scroller -->
	<!-- End plugin js for this page -->
	<!-- inject:js -->

	<script src="<%=request.getContextPath()%>/static/dataflow/dataFlow.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/createYaraRule.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>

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
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>


	<script type="text/javascript">
		// 	
		window.onload = function() {
			var html = '<font style="font-size: 13px"> Admin Panel</font>';
			document.getElementById("b1").innerHTML = html;
		}
	</script>
</body>
</html>