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
<link rel="stylesheet"
	href="https://cdnjs.cloudflare.com/ajax/libs/jstree/3.2.1/themes/default/style.min.css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/AdminPro/css/data-table/bootstrap-table.css" />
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

					<button class="btn dropdown-toggle" data-toggle="dropdown"
						aria-expanded="false"
						style="background-color: seagreen; margin-left: 7px;">
						<a href="#" style="color: #fffffd;"><i
							class="fa fa-plus-square-o" aria-hidden="true"></i>Add Log</a>
					</button>
					<ul class="dropdown-menu" aria-labelledby="dropdownCenterBtn"
						style="overflow-y: auto; position: absolute; transform: translate3d(268px, 5px, 0px); top: 93px; left: 0px; will-change: transform; height: 50%; overflow-y: auto;">
						<li><a class="dropdown-item" href="#"><span
								class="nirvana-summary-value" style='color: #71aaf1cc;'
								onclick="SysLog()">SysLog</span></a></li>
						<li><a class="dropdown-item" href="#"><span
								class="nirvana-summary-value" style='color: #71aaf1cc;'
								onclick="WMIC()">WMIC</span></a></li>

						<!-- 						<li><a class="dropdown-item" href="#"><span -->
						<!-- 								class="nirvana-summary-value" style='color: #71aaf1cc;'>Text -->
						<!-- 									Log</span></a></li> -->
						<li><a class="dropdown-item" href="#"><span
								class="nirvana-summary-value" style='color: #71aaf1cc;'
								onclick="SNMP()">SNMP Trap</span></a></li>
						<!-- 						<li><a class="dropdown-item" href="#"><span -->
						<!-- 								class="nirvana-summary-value" style='color: #71aaf1cc;'>Oracle</span></a></li> -->
						<!-- 						<li><a class="dropdown-item" href="#"><span -->
						<!-- 								class="nirvana-summary-value" style='color: #71aaf1cc;'>Database</span></a></li> -->
						<!-- 						<li><a class="dropdown-item" href="#"><span -->
						<!-- 								class="nirvana-summary-value" style='color: #71aaf1cc;'>Cisco -->
						<!-- 									Server</span></a></li> -->
						<!-- 						<li><a class="dropdown-item" href="#"><span -->
						<!-- 								class="nirvana-summary-value" style='color: #71aaf1cc;'>Vcenter</span></a></li> -->
						<!-- 						<li><a class="dropdown-item" href="#"><span -->
						<!-- 								class="nirvana-summary-value" style='color: #71aaf1cc;'>Vulenerability -->
						<!-- 									Management</span></a></li> -->

						<div id="addlogulId"></div>
						<li><a class="dropdown-item"
							href="/SecureIT-SIEM/admin/CustomParser"><span
								class="nirvana-summary-value" style='color: #71aaf1cc;'>Custom
									parser</span></a></li>
					</ul>


					<div class="row">

						<div class="col-md-10" style="width: 100%;">
							<div class="nirvana-card-color card">

								<div class="nirvana-card-color card-header">
									<center>
										<span class="nirvana-summary-title"
											style="color: #e97531; margin-left: -5%;">SysLog
											Sources</span>
									</center>
								</div>

								<div class="nirvana-card-color card-body">

									<div>
										<table class="table table-bordered table-hover"
											id="addSysloglist" style="width: 100%">




											<thead>
												<tr>

													<th>Name</th>
													<th>Source Ip</th>
													<th>Port</th>
													<th>Log Type</th>
													<th>Sub Type</th>
													<th>Status</th>
													<th>Version</th>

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
										aria-label="Close" style="margin-right: -65%">
										<span aria-hidden="true">&times;</span>
									</button>
									<span class="nirvana-card-color modal-title"
										id="myLargeModalLabel"
										style="margin-right: 48%; color: #e97531;">Syslog</span>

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
												style="height: 35px; width: 204%; margin-left: 1px; font-size: 13px;"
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
											<div class="col-md-8" style="margin-left: 165%">
												<input type="submit" class="btn btn-primary m-t-10"
													id="Submit_syslog" onclick="Submit_syslog()"
													name="Submit_syslog" value="Submit">&nbsp;&nbsp;
												<!-- 												                            <input type="reset" class="btn btn-primary m-t-10" id="cancel-btn" name="cancel-btn" value="Cancel"> -->
											</div>
										</center>
									</div>
								</div>
							</div>
						</div>
					</div>





					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-HTTP" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="nirvana-card-color modal-dialog" style="width: 100%;">
							<div class="nirvana-card-color modal-content" style="width: 100%">
								<div class="nirvana-card-color modal-header">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -68%">
										<span aria-hidden="true">&times;</span>
									</button>
									<span class="nirvana-card-color modal-title"
										id="myLargeModalLabel"
										style="margin-right: 40%; color: #e97531;">HTTP</span>

								</div>
								<div class="nirvana-card-color modal-body" style="width: 100%">

									<div class="row">
										<div class="col-md-12">

											<span>*Configure a new token for receiving data over
												HTTP</span>
										</div>
									</div>

									<!--<form action="">-->
									<div class="row">

										<div class="col-md-12">
											<label for="HTTP_name">Name</label> <input type="text"
												style="border: 1px solid #6c757d;" id="HTTP_name"
												name="HTTP_name" class="form-control"
												placeholder="Enter Name">
										</div>
									</div>
									<div class="row">
										<div class="col-md-12">
											<label for="HTTP_sourceov">Source Name override</label> <input
												type="text" style="border: 1px solid #6c757d;"
												id="HTTP_sourceov" name="HTTP_sourceov" class="form-control"
												placeholder="Enter Souce Name override">
										</div>
									</div>
									<!-- 								</div> -->

									<div class="row">
										<div class="col-md-12">
											<div style="">
												<label for="Http_Description">Description</label> <input
													type="text" id="Http_Description" style="width: 100%"
													name="Http_Description" class="form-control"
													placeholder="Please Enter Description">
											</div>
										</div>
									</div>
									<div class="row">
										<div class="col-md-12">
											<div style="">
												<label for="http_source">Source</label> <input type="text"
													id="http_source" style="width: 100%" name="http_source"
													class="form-control" placeholder="Please Enter Source">
											</div>
										</div>

									</div>

									<div class="row">

										<div class="col-md-12">
											<label for="HTTP_sourceType">Source Type</label> <select
												id="HTTP_sourceType" name="HTTP_sourceType"
												style="height: 35px; width: 100%; margin-left: 1px; font-size: 13px;"
												data-toogle="tooltip">
												<option value="-1">Please Select Device SubType</option>

												<option value="GET">GET</option>
												<option value="POST">POST</option>
												<option value="PUT">PUT</option>
												<option value="PATCH">PATCH</option>
												<option value="DELETE">DELETE</option>


											</select>

										</div>
									</div>

									<div class="row">
										<div class="col-md-12">
											<div class="form-check">
												<input class="form-check-input" type="checkbox" value=""
													id="flexCheckDefault"> <label
													class="form-check-label" for="flexCheckDefault">
													enable indexer </label>
											</div>

										</div>

									</div>


									<br>
									<div class="row">
										<center>
											<div class="col-md-8" style="margin-left: 150%">
												<input type="submit" class="btn btn-primary m-t-10"
													id="Submit_HTTP" onclick="Submit_HTTP()" name="Submit_HTTP"
													value="Submit">&nbsp;&nbsp;
												<!--                             <input type="reset" class="btn btn-primary m-t-10" id="cancel-btn" name="cancel-btn" value="Cancel"> -->
										</center>
									</div>
								</div>
							</div>
						</div>
					</div>





					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-MySql" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="nirvana-card-color modal-dialog" style="width: 100%;">
							<div class="nirvana-card-color modal-content" style="width: 100%">
								<div class="nirvana-card-color modal-header">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -68%">
										<span aria-hidden="true">&times;</span>
									</button>
									<span class="nirvana-card-color modal-title"
										id="myLargeModalLabel"
										style="margin-right: 40%; color: #e97531;">MySQL</span>

								</div>
								<div class="nirvana-card-color modal-body" style="width: 100%">

									<div class="row">
										<div class="col-md-12">

											<span>*Configure a new token for receiving data over
												MySQL</span>
										</div>
									</div>

									<!--<form action="">-->
									<div class="row">

										<div class="col-md-12">
											<label for="mysql_networktype">Network Type</label> <select
												id="mysql_networktype" name="mysql_networktype"
												style="height: 35px; width: 100%; margin-left: 1px; font-size: 13px;"
												data-toogle="tooltip">
												<option value="-1">Please Select Network Type</option>

												<option value="TCP/IP">TCP/IP</option>
												<option value="named pipe">named pipe</option>
												<option value="SSH tunnel">SSH tunnel</option>



											</select>
										</div>
									</div>
									<div class="row">
										<div class="col-md-12">
											<label for="mysql_library">Library</label> <select
												id="mysql_library" name="mysql_library"
												style="height: 35px; width: 100%; margin-left: 1px; font-size: 13px;"
												data-toogle="tooltip">
												<option value="-1">Please Select Library</option>

												<option value="libmariadb.dll">libmariadb.dll</option>
												<option value="libmaysql-6.1.dll">libmaysql-6.1.dll</option>
												<option value="libmysql.dll">libmysql.dll</option>



											</select>
										</div>
									</div>
									<!-- 								</div> -->

									<div class="row">
										<div class="col-md-12">
											<div style="">
												<label for="mysql_host">Host name/IP</label> <input
													type="text" id="mysql_host" style="width: 100%"
													name="mysql_host" class="form-control"
													placeholder="Please Enter Host name/IP">
											</div>
										</div>
									</div>
									<div class="row">
										<div class="col-md-12">
											<div style="">
												<label for="mysql_User">User</label> <input type="text"
													id="mysql_User" style="width: 100%" name="mysql_User"
													class="form-control" placeholder="Please Enter User">
											</div>
										</div>

									</div>

									<div class="row">

										<div class="col-md-3">
											<label for="mysql_Port">Port</label> <input type="text"
												style="border: 1px solid #6c757d;" id="mysql_Port"
												name="mysql_Port" class="form-control"
												placeholder="Enter Port">

										</div>
									</div>

									<div class="row">
										<div class="col-md-12">
											<label for="mysql_Database">Database</label> <input
												type="text" style="border: 1px solid #6c757d;"
												id="mysql_Database" name="mysql_Database"
												class="form-control" placeholder="Enter Database">

										</div>

									</div>

									<div class="row">
										<div class="col-md-12">
											<label for="mysql_Comment">Comment</label> <input type="text"
												style="border: 1px solid #6c757d;" id="mysql_Comment"
												name="mysql_Comment" class="form-control"
												placeholder="Optional">

										</div>

									</div>


									<br>
									<div class="row">
										<center>
											<div class="col-md-8" style="margin-left: 150%">
												<input type="submit" class="btn btn-primary m-t-10"
													id="Submit_HTTP" onclick="Submit_HTTP()" name="Submit_HTTP"
													value="Submit">&nbsp;&nbsp;
												<!--                             <input type="reset" class="btn btn-primary m-t-10" id="cancel-btn" name="cancel-btn" value="Cancel"> -->
										</center>
									</div>
								</div>
							</div>
						</div>
					</div>





					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-SMTP" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="nirvana-card-color modal-dialog" style="width: 100%;">
							<div class="nirvana-card-color modal-content" style="width: 100%">
								<div class="nirvana-card-color modal-header">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -68%">
										<span aria-hidden="true">&times;</span>
									</button>
									<span class="nirvana-card-color modal-title"
										id="myLargeModalLabel"
										style="margin-right: 40%; color: #e97531;">SMTP</span>

								</div>
								<div class="nirvana-card-color modal-body" style="width: 100%">

									<div class="row">
										<div class="col-md-12">

											<span>*Configure a new token for receiving data over
												SMTP</span>
										</div>
									</div>

									<!--<form action="">-->
									<div class="row">

										<div class="col-md-12">
											<label for="SMTP_server">SMTP Server</label> <input
												type="text" id="SMTP_server" style="width: 100%"
												name="SMTP_server" class="form-control"
												placeholder="Please Enter SMTP Server">
										</div>
									</div>
									<div class="row">
										<div class="col-md-12">
											<label for="SMTP_Port">SMTP Port</label> <input type="text"
												id="SMTP_Port" style="width: 100%" name="SMTP_Port"
												class="form-control" placeholder="Please Enter SMTP Port">
										</div>
									</div>
									<!-- 								</div> -->

									<div class="row">
										<div class="col-md-12">
											<div style="">
												<label for="SMTP_email">Source Email Address</label> <input
													type="text" id="SMTP_email" style="width: 100%"
													name="SMTP_email" class="form-control"
													placeholder="Please Enter Source Email Address">
											</div>
										</div>
									</div>
									<div class="row">
										<div class="col-md-12">
											<div class="form-check">
												<input class="form-check-input" type="checkbox" value=""
													id="smtp_authentication_check"> <label
													class="form-check-label" for="smtp_authentication_check"><u>
														SMTP server requires authentication</u></label>
											</div>
										</div>

									</div>

									<div class="row">

										<div class="col-md-12">
											<label for="SMTP_username">Username</label> <input
												type="text" style="border: 1px solid #6c757d;"
												id="SMTP_username" name="SMTP_username" class="form-control"
												placeholder="Enter Username">

										</div>
									</div>

									<div class="row">
										<div class="col-md-12">
											<label for="smtp_password">password</label> <input
												type="password" style="border: 1px solid #6c757d;"
												id="smtp_password" name="smtp_password" class="form-control"
												placeholder="Enter password">

										</div>

									</div>

									<div class="row">
										<div class="col-md-12">
											<div class="form-check">
												<input class="form-check-input" type="checkbox" value=""
													id="smtp_configuration_check"> <label
													class="form-check-label" for="smtp_configuration_check">
													<u>SMTP configuration</u>
												</label>
											</div>
										</div>

									</div>

									<div class="row">
										<div class="col-md-12">
											<input type="radio" id="SMTP_radio" name="SMTP_radio"
												value="30"> <label for="SMTP_radio">Trust
												any certificate</label><br> <input type="radio"
												id="SMTP_radio2" name="SMTP_radio" value="60"> <label
												for="SMTP_radio2">Trusy only the Certificate below</label><br>
											<textarea id="SMTP_textarea" name="w3review" rows="4"
												cols="50"></textarea>

										</div>
									</div>

									<div class="row">
										<div class="col-md-12">

											<label class="form-check-label"
												for="smtp_configuration_check"> <u>Secure Track
													server name</u>
											</label>

										</div>

									</div>

									<div class="row">

										<div class="col-md-12">
											<label for="SMTP_servername">Server name</label> <input
												type="text" style="border: 1px solid #6c757d;"
												id="SMTP_servername" name="SMTP_servername"
												class="form-control" placeholder="Enter Server name">

										</div>
									</div>


									<br>
									<div class="row">
										<center>
											<div class="col-md-8" style="margin-left: 150%">
												<input type="submit" class="btn btn-primary m-t-10"
													id="Submit_SMTP" onclick="Submit_SMTP()" name="Submit_SMTP"
													value="Submit">&nbsp;&nbsp;
												<!--                             <input type="reset" class="btn btn-primary m-t-10" id="cancel-btn" name="cancel-btn" value="Cancel"> -->
										</center>
									</div>
								</div>
							</div>
						</div>
					</div>






					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-TCP" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="nirvana-card-color modal-dialog" style="width: 100%;">
							<div class="nirvana-card-color modal-content" style="width: 100%">
								<div class="nirvana-card-color modal-header">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -68%">
										<span aria-hidden="true">&times;</span>
									</button>
									<span class="nirvana-card-color modal-title"
										id="myLargeModalLabel"
										style="margin-right: 40%; color: #e97531;">TCP/UDP</span>

								</div>
								<div class="nirvana-card-color modal-body" style="width: 100%">

									<div class="row">
										<div class="col-md-12">

											<span>*Configure a new token for receiving data over
												TCP</span>
										</div>
									</div>

									<!--<form action="">-->
									<div class="row">

										<div class="col-md-12">
											<label for="tcp_Port">Port</label> <input type="text"
												id="tcp_Port" style="width: 100%" name="tcp_Port"
												class="form-control" placeholder="Example:514">
										</div>
									</div>
									<div class="row">
										<div class="col-md-12">
											<label for="TCP_over">Source name override</label> <input
												type="text" id="TCP_over" style="width: 100%"
												name="TCP_over" class="form-control"
												placeholder="host:port(optional)">
										</div>
									</div>
									<!-- 								</div> -->

									<div class="row">
										<div class="col-md-12">
											<div style="">
												<label for="TCP_AccptConn">only accept connection
													from</label> <input type="text" id="TCP_AccptConn"
													style="width: 100%" name="TCP_AccptConn"
													class="form-control" placeholder="Example: 10.1.2.3">
											</div>
										</div>
									</div>



									<br>
									<div class="row">
										<center>
											<div class="col-md-8" style="margin-left: 150%">
												<input type="submit" class="btn btn-primary m-t-10"
													id="Submit_SMTP" onclick="Submit_SMTP()" name="Submit_SMTP"
													value="Submit">&nbsp;&nbsp;
												<!--                             <input type="reset" class="btn btn-primary m-t-10" id="cancel-btn" name="cancel-btn" value="Cancel"> -->
										</center>
									</div>
								</div>
							</div>
						</div>
					</div>



					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-SMB" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="nirvana-card-color modal-dialog" style="width: 100%;">
							<div class="nirvana-card-color modal-content" style="width: 100%">
								<div class="nirvana-card-color modal-header">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -68%">
										<span aria-hidden="true">&times;</span>
									</button>
									<span class="nirvana-card-color modal-title"
										id="myLargeModalLabel"
										style="margin-right: 40%; color: #e97531;">SMB</span>

								</div>
								<div class="nirvana-card-color modal-body" style="width: 100%">

									<div class="row">
										<div class="col-md-12">

											<span>*Configure a new token for receiving data over
												SMB</span>
										</div>
									</div>

									<!--<form action="">-->
									<div class="row">

										<div class="col-md-12">
											<input type="radio" id="SMB_radio1" name="SMB_radio"
												value="30" onchange="radioonchange()"> <label
												for="SMB_radio1">Domain</label><br> <input type="radio"
												id="SMB_radio2" name="SMB_radio" value="60"
												onchange="radioonchange()"> <label for="SMB_radio2">Standalone</label><br>


										</div>

									</div>
									<div class="row" id="SMB_Standalone_div">

										<div class="col-md-12">
											<label for="SMB_Domain">Domain</label> <input type="text"
												id="SMB_Domain" style="width: 100%" name="SMB_Domain"
												class="form-control" placeholder="Enter Domain">
										</div>
									</div>
									<div class="row" id="SMB_Domain_div">
										<div class="col-md-12">
											<label for="SMB_Domain1">Domain</label> <input type="text"
												id="SMB_Domain1" style="width: 100%" name="SMB_Domain1"
												class="form-control" placeholder="Enter Domain">
										</div>

										<div class="col-md-12">
											<label for="SMB_Domainrealm">Full domain name(realm)</label>
											<input type="text" id="SMB_Domainrealm" style="width: 100%"
												name="SMB_Domainrealm" class="form-control"
												placeholder="Enter Full domain name(realm)">
										</div>
									</div>
									<!-- 								</div> -->




									<br>
									<div class="row">
										<center>
											<div class="col-md-8" style="margin-left: 150%">
												<input type="submit" class="btn btn-primary m-t-10"
													id="Submit_SMTP" onclick="Submit_SMTP()" name="Submit_SMTP"
													value="Submit">&nbsp;&nbsp;
												<!--                             <input type="reset" class="btn btn-primary m-t-10" id="cancel-btn" name="cancel-btn" value="Cancel"> -->
										</center>
									</div>
								</div>
							</div>
						</div>
					</div>


					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-oracle" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="nirvana-card-color modal-dialog" style="width: 100%;">
							<div class="nirvana-card-color modal-content" style="width: 100%">
								<div class="nirvana-card-color modal-header">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -68%">
										<span aria-hidden="true">&times;</span>
									</button>
									<span class="nirvana-card-color modal-title"
										id="myLargeModalLabel"
										style="margin-right: 40%; color: #e97531;">Oracle</span>

								</div>
								<div class="nirvana-card-color modal-body" style="width: 100%">

									<div class="row">
										<div class="col-md-12">

											<span>*Configure a new token for receiving data over
												Oracle</span>
										</div>
									</div>

									<!--<form action="">-->

									<div class="row" id="SMB_Standalone_div">

										<div class="col-md-12">
											<label for="oracle_name">Connection name</label> <input
												type="text" id="oracle_name" style="width: 100%"
												name="oracle_name" class="form-control"
												placeholder="Enter Connection name">
										</div>
									</div>
									<div class="row">
										<div class="col-md-12">
											<label for="oracle_Username">Username</label> <input
												type="text" id="oracle_Username" style="width: 100%"
												name="oracle_Username" class="form-control"
												placeholder="Enter Username">
										</div>
									</div>
									<div class="row">

										<div class="col-md-12">
											<label for="oracle_Password">Password</label> <input
												type="password" id="oracle_Password" style="width: 100%"
												name="oracle_Password" class="form-control"
												placeholder="Enter Password">
										</div>
									</div>

									<div class="row">

										<div class="col-md-12">
											<label for="oracle_conn_type">Connection Type</label> <select
												id="oracle_conn_type" name="oracle_conn_type"
												style="height: 35px; width: 100%; margin-left: 1px; font-size: 13px;"
												data-toogle="tooltip">
												<option value="-1">Please Select Connection Type</option>

												<option value="Direct">Direct</option>
												<option value="Oracle Client">Oracle Client</option>



											</select>

										</div>
									</div>

									<div class="row">

										<div class="col-md-12">
											<label for="oracle_hostname">Host name</label> <input
												type="text" id="oracle_hostname" style="width: 100%"
												name="oracle_hostname" class="form-control"
												placeholder="Enter Host name">
										</div>
									</div>

									<div class="row">

										<div class="col-md-3">
											<label for="oracle_port">Port</label> <input type="text"
												id="oracle_port" style="width: 100%" name="oracle_port"
												class="form-control" placeholder="Enter Port">
										</div>
									</div>

									<div class="row">

										<div class="col-md-12">
											<input type="radio" id="oracle_radio1" name="SMB_radio"
												value="30" onchange="oracleradioonchange()"> <label
												for="oracle_radio1">SID</label><br> <input type="text"
												id="oracle_SID" style="width: 100%" name="oracle_SID"
												class="form-control" placeholder="Enter Port"> <br>

											<input type="radio" id="oracle_radio2" name="SMB_radio"
												value="60" onchange="oracleradioonchange()"> <label
												for="oracle_radio2">Service name</label><br> <input
												type="text" id="oracle_Servicename" style="width: 100%"
												name="oracle_Servicename" class="form-control"
												placeholder="Enter Service name"> <br>


										</div>

									</div>
									<!-- 								</div> -->




									<br>
									<div class="row">
										<center>
											<div class="col-md-8" style="margin-left: 150%">
												<input type="submit" class="btn btn-primary m-t-10"
													id="Submit_oracle" onclick="Submit_oracle()"
													name="Submit_oracle" value="Submit">&nbsp;&nbsp;
												<!--                             <input type="reset" class="btn btn-primary m-t-10" id="cancel-btn" name="cancel-btn" value="Cancel"> -->
										</center>
									</div>
								</div>
							</div>
						</div>
					</div>






					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-AMQP" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="nirvana-card-color modal-dialog" style="width: 100%;">
							<div class="nirvana-card-color modal-content" style="width: 100%">
								<div class="nirvana-card-color modal-header">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -68%">
										<span aria-hidden="true">&times;</span>
									</button>
									<span class="nirvana-card-color modal-title"
										id="myLargeModalLabel"
										style="margin-right: 40%; color: #e97531;">AMQP</span>

								</div>
								<div class="nirvana-card-color modal-body" style="width: 100%">

									<div class="row">
										<div class="col-md-12">

											<span>*Configure a new token for receiving data over
												AMQP</span>
										</div>
									</div>

									<!--<form action="">-->

									<div class="row" id="SMB_Standalone_div">

										<div class="col-md-12">
											<label for="AMQP_Username">Username</label> <input
												type="text" id="AMQP_Username" style="width: 100%"
												name="AMQP_Username" class="form-control"
												placeholder="Enter Username">
										</div>
									</div>
									<div class="row">
										<div class="col-md-12">
											<label for="AMQP_password">Password</label> <input
												type="password" id="AMQP_password" style="width: 100%"
												name="AMQP_password" class="form-control"
												placeholder="Enter Password">
										</div>
									</div>
									<div class="row">

										<div class="col-md-12">
											<label for="AMQP_Vhost">Virtual Host</label> <input
												type="text" id="AMQP_Vhost" style="width: 100%"
												name="AMQP_Vhost" class="form-control"
												placeholder="Enter Virtual Host">
										</div>
									</div>

									<div class="row">

										<div class="col-md-12">
											<label for="AMQP_host">Host</label> <input type="text"
												id="AMQP_host" style="width: 100%" name="AMQP_host"
												class="form-control" placeholder="Enter Host">
										</div>
									</div>

									<div class="row">

										<div class="col-md-3">
											<label for="AMQP_Port">Port</label> <input type="text"
												id="AMQP_Port" style="width: 100%" name="AMQP_Port"
												class="form-control" placeholder="Enter Port">
										</div>
									</div>



									<div class="row">

										<div class="col-md-12">


											<label for="AMQP_radio1">Use SSL :</label> &nbsp; <input
												type="radio" id="AMQP_radio1" name="AMQP_radio" value="30"
												onchange=""> <label for="AMQP_radio1">Yes</label>&nbsp;&nbsp;
											<input type="radio" id="AMQP_radio2" name="AMQP_radio"
												value="30" onchange=""> <label for="AMQP_radio2">No</label>




										</div>

									</div>
									<div class="row">

										<div class="col-md-12">

											<label for="AMQP_Parameter">Querry Parameter</label>
											<Textarea type="text" id="AMQP_Parameter" style="width: 100%"
												name="AMQP_Parameter" class="form-control"
												placeholder="Enter Querry Parameter" rows="4"></Textarea>




										</div>
									</div>






									<br>
									<div class="row">
										<center>
											<div class="col-md-8" style="margin-left: 150%">
												<input type="submit" class="btn btn-primary m-t-10"
													id="Submit_AMQP" onclick="Submit_AMQP()" name="Submit_AMQP"
													value="Submit">&nbsp;&nbsp;
												<!--                             <input type="reset" class="btn btn-primary m-t-10" id="cancel-btn" name="cancel-btn" value="Cancel"> -->
										</center>
									</div>
								</div>
							</div>
						</div>
					</div>








					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-WMIC" tabindex="-1" role="dialog"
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
										style="margin-right: 40%; color: #e97531;">WMIC</span>

								</div>
								<div class="nirvana-card-color modal-body"
									style="width: fit-content">
									<!--<form action="">-->
									<div class="row">


										<label for="WMIC_name">Name</label> <input type="text"
											style="border: 1px solid #6c757d;" id="WMIC_name"
											name="WMIC_name" class="form-control"
											placeholder="Enter Name">


									</div>
									<!-- 								</div> -->

									<div class="row">


										<label for="WMIC_Domain">Domain</label> <input type="text"
											id="WMIC_Domain" style="width: 100%" name="WMIC_Domain"
											class="form-control" placeholder="Please Enter Domain">




									</div>

									<div class="row">


										<label for="WMIC_AdminUser">Admin User</label> <input
											type="text" id="WMIC_AdminUser" style="width: 100%"
											name="WMIC_AdminUser" class="form-control"
											placeholder="Please Enter Admin User"> </select>


									</div>

									<div class="row">

										<label for="WMIC_password">Password</label> <input type="text"
											id="WMIC_password" style="width: 100%" name="WMIC_password"
											class="form-control" placeholder="Please Enter Password">


									</div>


									<div class="row">

										<label for="WMIC_Host">Host</label> <input type="text"
											id="WMIC_Host" style="width: 100%" name="WMIC_Host"
											class="form-control" placeholder="Please Enter Host">


									</div>



									<br>
									<div class="row">
										<center>

											<input type="submit" class="btn btn-primary m-t-10"
												id="Submit_WMIC" onclick="Submit_WMIC()" name="Submit_WMIC"
												value="Submit">
										</center>
									</div>
								</div>
							</div>
						</div>
					</div>




					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-SNMP" tabindex="-1" role="dialog"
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
										style="margin-right: 40%; color: #e97531;">SNMP
										Configuration</span>

								</div>
								<div class="nirvana-card-color modal-body"
									style="width: fit-content">
									<!--<form action="">-->
									<div class="row">
										<div class="col-md-6">


											<label for="SNMP_name">Name</label> <input type="text"
												style="border: 1px solid #6c757d;" id="SNMP_name"
												name="SNMP_name" class="form-control"
												placeholder="Enter Name">
										</div>
										<div class="col-md-6">

											<label for="SNMP_Location">Location</label> <input
												type="text" id="SNMP_Location" style="width: 100%"
												name="SNMP_Location" class="form-control"
												placeholder="Please Enter Location">
										</div>


									</div>
									<!-- 								</div> -->


									<div class="row">

										<div class="col-md-6">
											<label for="SNMP_Contact">Contact</label> <input type="text"
												id="SNMP_Contact" style="width: 100%" name="SNMP_Contact"
												class="form-control" placeholder="Please Enter Contact">
											</select>
										</div>
										<div class="col-md-6">



											<label for="SNMP_Discription">System Discription</label> <input
												type="text" id="SNMP_Discription" style="width: 100%"
												name="SNMP_Discription" class="form-control"
												placeholder="Please Enter DDiscription">




										</div>


									</div>




									<div class="row">
										<div class="col-md-12">

											<label for="SNMP_SystemId">System ID</label> <input
												type="text" id="SNMP_SystemId" style="width: 100%"
												name="SNMP_SystemId" class="form-control"
												placeholder="Please Enter ID">
										</div>


									</div>
									<div class="row">
										<div class="col-md-6">

											<label for="SNMP_Port">SNMP Port Number</label> <input
												type="text" id="SNMP_Port" style="width: 100%"
												name="SNMP_Port" class="form-control"
												placeholder="Please Enter Port">
										</div>
										<div class="col-md-6">
											<label for="TRAP_Port">TRAP Port Number</label> <input
												type="text" id="TRAP_Port" style="width: 100%"
												name="TRAP_Port" class="form-control"
												placeholder="Please Enter Port">


										</div>


									</div>
									<br>

									<div class="row">
										<div class="col-md-12">

											<label for="SNMP_MODE1">SNMP Type :</label>
											&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<select name="SNMP_MODE1"
												id="SNMP_MODE1">
												<option value="1">1</option>
												<option value="2">2</option>
												<option value="3">3</option>

											</select>
										</div>


									</div>





									<br>
									<div class="row">


										<input type="submit" class="btn btn-primary m-t-10"
											id="Submit_SNMP" onclick="Submit_SNMP()" name="Submit_SNMP"
											value="Submit" style="margin-left: 162px;">

									</div>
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
	<!-- page-body-wrapper ends -->

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<!-- container-scroller -->


	<!-- End plugin js for this page -->
	<!-- inject:js -->

	<script
		src="<%=request.getContextPath()%>/static/assets/js/AddLogSource.js"></script>
	<script
		src="https://cdnjs.cloudflare.com/ajax/libs/jstree/3.2.1/jstree.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->

	<!-- endinject -->
	<!-- Plugin js for this page -->
	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>


	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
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
		src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<!-- timepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap-timepicker.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table.js"></script>

</body>
</html>