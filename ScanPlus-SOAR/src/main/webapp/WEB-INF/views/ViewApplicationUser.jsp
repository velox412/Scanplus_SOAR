<%@ page contentType="text/html; charset=UTF-8"%>
<%@ page isELIgnored="false"%>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="sec"
	uri="http://www.springframework.org/security/tags"%>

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
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.css"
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
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/assests/css/select2.min.css">
<!-- inject:css -->


<!-- <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/sweetalert2@10"> -->
<style>
/* Center SweetAlert */
/*     .swal{ */
/*         top: 50% !important; */
/*         left: 50% !important; */
/*         transform: translate(-50%, -50%) !important; */
/*     } */
</style>


<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">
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

.multiselect-container {
	/* 	width: 100%; */
	max-height: 200px;
	overflow-x: hidden;
	overflow-y: auto;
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
	background-color:;
}

.dark-mode .modal-content {
	background-color: #13152a !important;
}

input[type=submit] {
	background-color: seagreen;
	color: #fff;
	cursor: pointer;
	width: 81px;
}

input[type=reset] {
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

::-webkit-scrollbar {
	width: 8px;
	height: 5px;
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
</style>
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
</head>
<body class="dark-mode">
	<div
		class="nirvana-content-bg-color nirvana-stick-to-top container-scroller"
		style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
		<%-- 		<jsp:include page="/WEB-INF/views/sidebar1.jsp" /> --%>
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
			<!-- partial -->
			<div class="main-panel">
				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: 10%">
					<div class="row">
						<div>
							<a class="btn btn-secondary"
								href="/ScanPlus-SOAR/admin/adminuser"
								style="background: none; border: none; margin-bottom: 0px; margin-top: 9px; color: white; margin-left: -524%;">
								<i class="fa fa-arrow-left" aria-hidden="true"></i>
							</a>
						</div>

						<div class="col-md-10"
							style="margin-left: -10%; margin-right: 6%;">
							<div class="nirvana-card-color card">

								<div class="nirvana-card-color card-header">
									<br>
									<center>
										<h4 class="nirvana-summary-title" style="color: #e97531;">View
											Application User</h4>
									</center>
								</div>

								<div class="card-body">
									<div>
										<table class="table table-bordered table-hover"
											id="viewUserList">

											<%--                                     <col style="width:2%"> --%>
											<%--                                      <col style="width:2%"> --%>
											<%--                                       <col style="width:2%">  --%>
											<%--                                       <col style="width:2%">  --%>
											<%--                                       <col style="width:2%"> --%>
											<%--                                        <col style="width:2%">  --%>
											<%--                                        <col style="width:2%"> --%>
											<%--                                         <col style="width:2%">  --%>
											<%--                                         <col style="width:2%"> --%>

											<thead>
												<tr class="">
													<th>USER NAME</th>
													<th>TYPE</th>
													<th>CONTACT NUMBER</th>
													<th>EMAIL-ID</th>
													<th>FIRST NAME</th>
													<th>LAST NAME</th>
													<th>DELETE</th>
													<th>EDIT</th>
													<th>RESET PASSWORD</th>
													<th>MANAGE SCOPE</th>
												</tr>
											</thead>
										</table>
									</div>
								</div>
							</div>
						</div>
					</div>


					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="resetPasswordUser" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="modal-dialog" style="width: fit-content;">
							<div class="modal-content" style="width: fit-content">
								<div class="modal-header">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -75%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h5 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 35%">Reset Password</h5>

								</div>
								<div class="modal-body" style="width: fit-content">
									<!--<form action="">-->
									<div class="row">
										<!-- 										<div class="col-12"> -->
										<div class="col-md-12">
											<label for="1">Username:</label> <input type="text"
												id="usernameEditUser12" name="usernameEditUser12"
												class="form-control" data-toogle="tooltip" readonly="Yes"
												style="cursor: not-allowed;">
										</div>
										<!-- 										</div> -->
									</div>
									<br>

									<div class="row">
										<div class="col-md-6">
											<input type="hidden" id="length"> <label
												for="passwordUser1">Password:</label> <input type="password"
												id="passwordUser" name="passwordUser" class="form-control"
												data-toogle="tooltip" placeholder="Enter Password">
											<span id="note" style="display: none;" class="text-danger">Password
												length must be Min 8 characters & Max 15 characters. and
												must contain at least one small & one capital alphabet & one
												special character and numeric digit.</span>
										</div>
										<div class="col-md-6">
											<label for="confirmPasswordUser1">Confirm Password:</label> <input
												type="password" id="confirmPasswordUser"
												name="confirmPasswordUser" class="form-control"
												onfocusout="checkPass();" data-toogle="tooltip"
												placeholder="Enter Confirm Password"> <span
												id="note1" style="display: none;"></span>
										</div>
									</div>

									<br>
									<div class="row">
										<div style="margin-left: 28%">
											<input type="submit" class="btn m-t-10" id="submitpass-btn"
												name="submitpass-btn" value="Submit">&nbsp;&nbsp; <input
												type="reset" class="btn m-t-10" id="reset-btn"
												name="reset-btn" value="reset">
										</div>
										<br>
									</div>
								</div>
								<div class="col-md-2"></div>
							</div>
						</div>
					</div>


					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="editUser" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="modal-dialog" style="width: fit-content;">
							<div class="modal-content" style="width: fit-content">
								<div class="modal-header">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -75%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h5 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 35%">Edit User Details</h5>
								</div>

								<div class="modal-body" style="width: fit-content">
									<!--<form action="">-->
									<div class="row">
										<div class="col-12">
											<!-- 											<div class="col-md-12"> -->
											<label for="1">Username:</label> <input type="text"
												id="usernameEditUser" name="usernameEditUser"
												class="form-control" data-toggle="tooltip" readonly="Yes"
												style="cursor: not-allowed;">
											<!-- 											</div> -->
										</div>
									</div>
									<br>
									<div class="row">
										<div class="col-md-6">
											<label for="contactEditUser">Contact Number:</label> <input
												type="text" id="contactEditUser" name="contactEditUser"
												class="form-control" data-toggle="tooltip"
												placeholder="Enter Contact">
										</div>
										<div class="col-md-6">
											<label for="emailEditUser">Email ID:</label> <input
												type="text" id="emailEditUser" name="emailEditUser"
												class="form-control" data-toggle="tooltip"
												placeholder="Enter Email Id">
										</div>
									</div>
									<div class="row" style="padding-top: inherit;">
										<div class="col-md-6">
											<label for="firstNameEditUser">First Name:</label> <input
												type="text" id="firstNameEditUser" name="firstNameEditUser"
												class="form-control" data-toggle="tooltip"
												placeholder="Enter First Name">
										</div>
										<div class="col-md-6">
											<label for="lastNameEditUser">Last Name:</label> <input
												type="text" id="lastNameEditUser" name="lastNameEditUser"
												class="form-control" data-toggle="tooltip"
												placeholder="Enter Last Name">
										</div>
									</div>
									<br>
									<!-- 									<div class="row"> -->
									<!-- 										<div class="col-md-6"> -->
									<!--     <label for="branch_Div77">Branch Name</label> -->
									<!--     <div id="branch_Div77" class="form-group" style="width: 178px;"> -->
									<!--         <select class="form-control" id="branch_name77" name="branch_name77" multiple="multiple" data-toggle="tooltip"></select> -->
									<!--     </div> -->
									<!--     <br> -->
									<!-- </div> -->
									<!-- 									</div> -->
									<br>
									<div class="row">
										<div style="margin-left: 28%">
											<input type="submit" class="btn m-t-10" id="submitupdate-btn"
												name="submitupdate-btn" value="Update">&nbsp;&nbsp;
											<input type="reset" class="btn m-t-10" id="resetupdate-btn"
												name="cancelupdate-btn" value="Reset">
										</div>
										<br>
									</div>
								</div>
								<div class="col-md-2"></div>
							</div>
						</div>
					</div>

					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="Manage-Application" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="modal-dialog">
							<div class="modal-content">

								<div class="modal-header">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -85%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h5 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 30%">Manage Application User Module</h5>
								</div>

								<div class="modal-body"">
									&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
									<div id="dynamic-read" style="margin-left: 39%">
										<input type="submit" class="btn m-t-10"
											id="submitupdatescope-btn" name="ubmitupdatescope-btn"
											value="Update">&nbsp;&nbsp;
									</div>
									<br> <br> <input type="checkbox" id="checkAll"
										name="check" class="moduleds">Check All <br> <br>
									<div class="row">
										<input type="hidden" id="username" name="username">
										<div class="col-md-6">
											<div class="panel-group" id="accordion" role="tablist"
												aria-multiselectable="true">
												<div class="panel panel-default">
													<div class="panel-heading" role="tab" id="headingTwo"
														data-bs-toggle="collapse" data-bs-target="#collapseTwo"
														style="color: white; background-color: #88a9d53b; padding: 0.56rem 0.75rem; font-size: 0.875rem; font-weight: 450; line-height: 1; border: 1px solid #2c2e33; border-radius: 2px; cursor: pointer;">
														<span style="color: #e97531;">Admin</span>
													</div>
													<div id="collapseTwo" class="accordion-body collapse"
														role="tabpanel" aria-labelledby="headingTwo"
														style="width: 100%; color: white; background-color: #2A3038; padding: 0.56rem 0.75rem; font-size: 0.875rem; font-weight: 500; line-height: 1; border: 1px solid #2c2e33; border-radius: 2px;">
														<div class="panel-body">
															<table id="Listing_Copy2" style="width: 100%;"
																class="form-group">
																<tbody>
																	<tr>
																		<td><input type="checkbox"
																			id="CreateApplicationUser" name="check102"
																			class="moduleds" value="CreateApplicationUser" /></td>
																		<td>Create Application User</td>
																	</tr>
																	<tr>
																		<td><input type="checkbox"
																			id="ViewApplicationUser" name="check102"
																			class="moduleds" value="ViewApplicationUser" /></td>
																		<td>View Application User</td>
																	</tr>
																	<!-- 																					<tr> -->
																	<!-- 																						<td><input type="checkbox" id="Playbookshow" -->
																	<!-- 																							name="check102" class="moduleds" -->
																	<!-- 																							value="Playbookshow" /></td> -->
																	<!-- 																						<td>Playbook</td> -->
																	<!-- 																					</tr> -->
																	<tr>
																		<td><input type="checkbox" id="PlaybookPage"
																			name="check102" class="moduleds" value="PlaybookPage" /></td>
																		<td>Playbooks Response</td>
																	</tr>
																	<tr>
																		<td><input type="checkbox"
																			id="CreatePlaybookWorkFlow" name="check102"
																			class="moduleds" value="CreatePlaybookWorkFlow" /></td>
																		<td>Playbooks Automation</td>
																	</tr>

																	<tr>
																		<td><input type="checkbox" id="ShowAllCases"
																			name="check102" class="moduleds" value="ShowAllCases" /></td>
																		<td>Cases</td>
																	</tr>
																	<tr>
																		<td><input type="checkbox" id="Actionrule"
																			name="check103" class="moduleds" value="Actionrule" /></td>
																		<td>Rules Configure Dashboard</td>
																	</tr>

																	<tr>
																		<td><input type="checkbox" id="taskListStatus"
																			name="check103" class="moduleds"
																			value="taskListStatus" /></td>
																		<td>Incident Assign Dashboard</td>
																	</tr>

																	<tr>
																		<td><input type="checkbox"
																			id="Vulnerabilitydashboard" name="check103"
																			class="moduleds" value="Vulnerabilitydashboard" /></td>
																		<td>Vulnerability Dashboard</td>
																	</tr>

																</tbody>
															</table>
														</div>
													</div>
												</div>
											</div>
										</div>

										<div class="col-md-6">
											<div class="panel-group" id="accordion" role="tablist"
												aria-multiselectable="true">
												<div class="panel panel-default">
													<div class="panel-heading" role="tab" id="headingThree"
														data-bs-toggle="collapse" data-bs-target="#collapseThree"
														style="color: white; background-color: #88a9d53b; padding: 0.56rem 0.75rem; font-size: 0.875rem; font-weight: 450; line-height: 1; border: 1px solid #2c2e33; border-radius: 2px; cursor: pointer;">
														<span style="color: #e97531;">Report</span>
													</div>
													<div id="collapseThree" class="accordion-body collapse"
														role="tabpanel" aria-labelledby="headingThree"
														style="width: 100%; color: white; background-color: #2A3038; padding: 0.56rem 0.75rem; font-size: 0.875rem; font-weight: 500; line-height: 1; border: 1px solid #2c2e33; border-radius: 2px;">
														<div class="panel-body">
															<table id="Listing_Copy3" style="width: 100%;"
																class="form-group">

																<tbody>
																	<tr>
																		<td><input type="checkbox" id="ActionReport"
																			name="check103" class="moduleds" value="ActionReport" /></td>
																		<td>Action Report</td>
																	</tr>

																	<tr>
																		<td><input type="checkbox" id="SLPReport"
																			name="check103" class="moduleds" value="SLPReport" /></td>
																		<td>SLA Report</td>
																	</tr>
																</tbody>
															</table>
														</div>
													</div>
												</div>
											</div>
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
		</div>
	</div>

	<!-- content-wrapper ends -->
	<!-- partial:<%=request.getContextPath()%>/partials/_footer.jsp -->
	<!-- 				<div> -->
	<%-- 					<jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>
	<!-- 				</div> -->
	<!-- partial -->

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />


	<script
		src="<%=request.getContextPath()%>/resources/assests/js/jquery.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/bootstrap.bundle.min.js"></script>


	<script>
		$(document).ready(function() {
			// Initialize dropdown for first time
			$('.dropdown-toggle').dropdown();

			// Handle click to open/close manually
			$(document).on('click', '#profileDropdown', function(e) {
				e.preventDefault();
				e.stopPropagation();

				var menu = $(this).next('.dropdown-menu');
				$('.dropdown-menu').not(menu).removeClass('show'); // close others
				menu.toggleClass('show');
			});

			// Close dropdown when clicking outside
			$(document).on('click', function(e) {
				if (!$(e.target).closest('#profileDropdown').length) {
					$('.dropdown-menu').removeClass('show');
				}
			});
		});
	</script>

	<script
		src="<%=request.getContextPath()%>/resources/assests/js/jquery.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/bootstrap.bundle.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/assests/js/select2.min.js"></script>
	<!-- container-scroller -->
	<!-- End plugin js for this page -->
	<!-- inject:js -->

	<script
		src="<%=request.getContextPath()%>/static/assets/js/viewapplicationuser.js"></script>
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
	<script>
		$(document).ready(function() {
			// Toggle collapse on clicking Admin or Report headings
			$('#headingTwo').on('click', function() {
				$('#collapseTwo').collapse('toggle');
			});

			$('#headingThree').on('click', function() {
				$('#collapseThree').collapse('toggle');
			});

			// "Select All" functionality for checkboxes
			$('#checkAll').on('click', function() {
				$('input[name="check102"]').prop('checked', this.checked);
			});
		});
	</script>

</body>
</html>