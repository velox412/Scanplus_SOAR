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
<title>ScanPlus-SIEM</title>
<!-- plugins:css -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />


<link
	href="<%=request.getContextPath()%>/static/AdminPro/css/data-table/bootstrap-table.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
	rel="stylesheet" type="text/css">
<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">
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

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5%;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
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
</style>
<style type="text/css">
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
	padding: 0px;
}

.swal2-modal {
	border: 2px solid gray;
	margin-left: 48%;
	margin-top: 10%;
	padding: 0px;
}
</style>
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
font-size












:






 






0
.75rem






 






!
important












;
}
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
</style>
<!-- endinject -->
<style type="text/css">
.swal2-modal {
	overflow-x: hidden;
	overflow-y: hidden;
}

.card-title {
	float: none !important;
	text-align: center !important;
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.nirvana-summary-title {
	font-size: 18px;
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

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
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
border-color












:






 






#6c757d00












;
background-color












:






 






#6c757d38












;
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






 






){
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
.row {
	display: flex;
	flex-wrap: wrap;
	margin-right: -0.75rem;
	margin-left: -0.75rem;
	padding: 7px;
}

.dark-mode select {
	background-color: #343a40;
	color: #fff;
	border-color: #6c757d;
}

.dark-mode .dt-button {
	color: #fff;
	background-color: #335476;
	border-color: #304e6d;
	height: 28px;
	border-radius: 5px;
}
.dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus) {
    border-color: #6c757d00;
    background-color: #6c757d45;
}

.dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus) {
    border-color: #6c757d00;
    background-color: #6c757d45;
}	
.fixed-table-toolbar .btn-group > .btn-group:last-child > .btn {
    border-top-right-radius: 4px;
    border-bottom-right-radius: 4px;
    border-color: #6c757d00;
    background-color: #6c757d45;
}
.btn-group > .btn:not(:last-child):not(.dropdown-toggle), .fc .fc-button-group > .btn:not(:last-child):not(.dropdown-toggle), .fc .btn-group > button:not(:last-child):not(.dropdown-toggle), .fc .fc-button-group > button:not(:last-child):not(.dropdown-toggle), .ajax-upload-dragdrop .btn-group > .ajax-file-upload:not(:last-child):not(.dropdown-toggle), .fc .ajax-upload-dragdrop .fc-button-group > .ajax-file-upload:not(:last-child):not(.dropdown-toggle), .ajax-upload-dragdrop .fc .fc-button-group > .ajax-file-upload:not(:last-child):not(.dropdown-toggle), .swal2-modal .swal2-buttonswrapper .btn-group > .swal2-styled:not(:last-child):not(.dropdown-toggle), .fc .swal2-modal .swal2-buttonswrapper .fc-button-group > .swal2-styled:not(:last-child):not(.dropdown-toggle), .swal2-modal .swal2-buttonswrapper .fc .fc-button-group > .swal2-styled:not(:last-child):not(.dropdown-toggle), .wizard > .actions .btn-group > a:not(:last-child):not(.dropdown-toggle), .fc .wizard > .actions .fc-button-group > a:not(:last-child):not(.dropdown-toggle), .wizard > .actions .fc .fc-button-group > a:not(:last-child):not(.dropdown-toggle), .btn-group > .btn-group:not(:last-child) > .btn, .fc .fc-button-group > .btn-group:not(:last-child) > .btn, .fc .btn-group > .fc-button-group:not(:last-child) > .btn, .fc .fc-button-group > .fc-button-group:not(:last-child) > .btn, .fc .btn-group > .btn-group:not(:last-child) > button, .fc .fc-button-group > .btn-group:not(:last-child) > button, .fc .btn-group > .fc-button-group:not(:last-child) > button, .fc .fc-button-group > .fc-button-group:not(:last-child) > button, .ajax-upload-dragdrop .btn-group > .btn-group:not(:last-child) > .ajax-file-upload, .fc .ajax-upload-dragdrop .fc-button-group > .btn-group:not(:last-child) > .ajax-file-upload, .ajax-upload-dragdrop .fc .fc-button-group > .btn-group:not(:last-child) > .ajax-file-upload, .fc .ajax-upload-dragdrop .btn-group > .fc-button-group:not(:last-child) > .ajax-file-upload, .ajax-upload-dragdrop .fc .btn-group > .fc-button-group:not(:last-child) > .ajax-file-upload, .fc .ajax-upload-dragdrop .fc-button-group > .fc-button-group:not(:last-child) > .ajax-file-upload, .ajax-upload-dragdrop .fc .fc-button-group > .fc-button-group:not(:last-child) > .ajax-file-upload, .swal2-modal .swal2-buttonswrapper .btn-group > .btn-group:not(:last-child) > .swal2-styled, .fc .swal2-modal .swal2-buttonswrapper .fc-button-group > .btn-group:not(:last-child) > .swal2-styled, .swal2-modal .swal2-buttonswrapper .fc .fc-button-group > .btn-group:not(:last-child) > .swal2-styled, .fc .swal2-modal .swal2-buttonswrapper .btn-group > .fc-button-group:not(:last-child) > .swal2-styled, .swal2-modal .swal2-buttonswrapper .fc .btn-group > .fc-button-group:not(:last-child) > .swal2-styled, .fc .swal2-modal .swal2-buttonswrapper .fc-button-group > .fc-button-group:not(:last-child) > .swal2-styled, .swal2-modal .swal2-buttonswrapper .fc .fc-button-group > .fc-button-group:not(:last-child) > .swal2-styled, .wizard > .actions .btn-group > .btn-group:not(:last-child) > a, .fc .wizard > .actions .fc-button-group > .btn-group:not(:last-child) > a, .wizard > .actions .fc .fc-button-group > .btn-group:not(:last-child) > a, .fc .wizard > .actions .btn-group > .fc-button-group:not(:last-child) > a, .wizard > .actions .fc .btn-group > .fc-button-group:not(:last-child) > a, .fc .wizard > .actions .fc-button-group > .fc-button-group:not(:last-child) > a, .wizard > .actions .fc .fc-button-group > .fc-button-group:not(:last-child) > a {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
    .fixed-table-toolbar .btn-group > .btn-group: ;
    last-child > .btn {: ;
    border-top-right-radius: 4px;
    border-bottom-right-radius: 4px;
    border-color: #6c757d00;
    background-color: #6c757d45;
    }: ;
    border-color: #6c757d00;
    background-color: #6c757d45;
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
	<div class="nirvana-content-bg-color container-scroller"
		style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div
			class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: 10%">





					<div class="row">

						<div class="col-md-6" style="width: 100%; margin-left: 203px;">
							<div class="nirvana-card-color card">

								<div class="nirvana-card-color card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">AD
											Integration</span>
									</center>
								</div>

								<div class="nirvana-card-color card-body">

									<div class="row">

										<div class="col-md-6">
											<label for="Ad_username">User Name</label> <input type="text"
												style="border: 1px solid #6c757d;" id="Ad_username"
												name="Ad_username" class="form-control"
												placeholder="Enter User Name">
										</div>
										<div class="col-md-6">
											<label for="Ad_Password">Password</label> <input
												type="Password" style="border: 1px solid #6c757d;"
												id="Ad_Password" name="Ad_Password" class="form-control"
												placeholder="Enter Password">
										</div>
									</div>


									<div class="row">

										<div class="col-md-6">
											<label for="Ad_Hostname">AD Host name/ Ip Address</label> <input
												type="text" style="border: 1px solid #6c757d;"
												id="Ad_Hostname" name="Ad_Hostname" class="form-control"
												placeholder="Enter AD Host name/ Ip Address">
										</div>
										<div class="col-md-6">
											<label for="Ad_Port">Port</label> <input type="text"
												style="border: 1px solid #6c757d;" id="Ad_Port"
												name="Ad_Port" class="form-control" placeholder="Port">
										</div>
									</div>


									<div class="row">

										<div class="col-md-6">
											<label for="Ad_DomainName">Domain Name</label> <input
												type="text" style="border: 1px solid #6c757d;"
												id="Ad_DomainName" name="Ad_DomainName" class="form-control"
												placeholder="Enter Domain Name">
										</div>

									</div>
									<br>

									<div class="row">
										<center style="margin-left: 127px;">

											<input type="submit" class="btn btn-primary m-t-10"
												id="Submit_Authenticator" onclick="Submit_Authenticator()"
												name="Submit_Authenticator" value="Add Authenticator">&nbsp;&nbsp;
											<input type="submit" class="btn btn-primary m-t-10"
												id="Ad_test" onclick="Ad_test()" name="Ad_test" value="Test">&nbsp;&nbsp;
											<input type="submit" class="btn btn-primary m-t-10"
												id="AD_Reset" onclick="AD_Reset()" name="AD_Reset"
												value="Reset">

											<!--                             <input type="reset" class="btn btn-primary m-t-10" id="cancel-btn" name="cancel-btn" value="Cancel"> -->
										</center>
									</div>




								</div>
							</div>
						</div>
					</div>


					<div class="row">
						<div class="col-md-10" style="width: 100%;">
							<div class="nirvana-card-color card">

								<div class="nirvana-card-color card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">AD
											Integration Summary</span>
									</center>
								</div>

								<div class="nirvana-card-color card-body">

									<div>
										<table class="table table-bordered table-hover"
											id="Listing_Copy" data-toggle="table" data-pagination="true"
											data-search="true" data-show-columns="true"
											data-show-pagination-switch="true" data-show-refresh="true"
											data-key-events="true" data-show-toggle="true"
											data-resizable="true" data-cookie="true"
											data-cookie-id-table="saveId" data-show-export="true"
											data-click-to-select="true" data-toolbar="#toolbar">




											<thead>
												<tr>

													<!-- <th>Delete</th>
													<th>Action</th> -->
													<th data-sortable="true">Host(Name/Ip Address)</th>
													<th data-sortable="true">Port No</th>
													<th data-sortable="true">Domain Name</th>
													<th data-sortable="true">Username</th>


												</tr>
											</thead>
										</table>
									</div>
								</div>
							</div>
						</div>






					</div>





					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-Syslog" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="nirvana-card-color modal-dialog"
							style="width: fit-content;">
							<div class="nirvana-card-color modal-content"
								style="width: fit-content">
								<div class="nirvana-card-color modal-header">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -68%">
										<span aria-hidden="true">&times;</span>
									</button>
									<span class="nirvana-card-color modal-title"
										id="myLargeModalLabel"
										style="margin-right: 40%; color: #e97531;">SysLog</span>

								</div>
								<div class="nirvana-card-color modal-body"
									style="width: fit-content">
									<!--<form action="">-->
									<div class="row">

										<div class="col-md-6">
											<label for="deviceipupdate">Name</label> <input type="text"
												style="border: 1px solid #6c757d;" id="Syslog_name"
												name="Syslog_name" class="form-control"
												placeholder="Enter Name">
										</div>
										<div class="col-md-6">
											<label for="deviceipupdate">Source Ip</label> <input
												type="text" style="border: 1px solid #6c757d;"
												id="Syslog_sourceIp" name="Syslog_sourceIp"
												class="form-control" placeholder="Enter Souce Ip">
										</div>
									</div>
									<!-- 								</div> -->

									<div class="row">
										<div class="col-md-6">
											<div style="">
												<label for="siteaddressupdate">Port</label> <input
													type="text" id="SysLog_port" style="width: 100%"
													name="SysLog_port" class="form-control"
													placeholder="Please Enter Port">
											</div>
										</div>
										<div class="col-md-6">
											<div style="">
												<label for="Syslog_Logtype">Log Type</label>

												<div id="forscroll">
													<select id="Syslog_Logtype" name="Syslog_Logtype"
														class="form-control" onchange="getDeviceType(this.value);">

													</select>

												</div>
											</div>
										</div>

									</div>

									<div class="row">

										<div class="col-md-6">
											<label for="Syslog_SubType">SubType</label> <select
												id="Syslog_SubType" name="Syslog_SubType"
												style="height: 35px; width: 204%; margin-left: 15px; font-size: 13px;"
												data-toogle="tooltip">
												<option value="-1">Please Select Device SubType</option>

											</select>

										</div>
									</div>

									<div class="row">
										<div class="col-md-6">
											<div style="">
												<label for="siteaddressupdate">Version</label> <input
													type="text" id="SysLog_Version" style="width: 100%"
													name="SysLog_Version" class="form-control"
													placeholder="Please Enter Version">
											</div>
										</div>

									</div>


									<br>
									<div class="row">
										<center>
											<div class="col-md-8" style="margin-left: 150%">
												<input type="submit" class="btn btn-primary m-t-10"
													id="Submit_syslog" onclick="Submit_syslog()"
													name="Submit_syslog" value="Submit">&nbsp;&nbsp;
												<!--                             <input type="reset" class="btn btn-primary m-t-10" id="cancel-btn" name="cancel-btn" value="Cancel"> -->
										</center>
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
		</div>
		<!-- main-panel ends -->
	</div>


	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />


	<script
		src="<%=request.getContextPath()%>/static/assets/js/AdAuthentication.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<!-- inject:js -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js">
		
	</script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/js/bootstrap-table.min.js"></script>
		
	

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

</body>
</html>