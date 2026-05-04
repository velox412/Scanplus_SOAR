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
<!-- pop alert:css -->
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
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/dist/css/Lobibox.min.css"> --%>
<%--         <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/dist/css/normalize.css"> --%>
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/dist/css/notifications.css"> --%>
<!-- Font Awesome Icons -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.min.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/flags32.css">
	<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
	rel="stylesheet" type="text/css">

<!-- 	<link rel="stylesheet" -->
<!-- 	href="https://github.com/downloads/lafeber/world-flags-sprite/flags32.css"> -->
<!-- endinject -->
<!-- Plugin css for this page -->

<!-- End plugin css for this page -->


<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>

<!-- endinject -->
<style type="text/css">
.dt-buttons {
	float: left;
	margin-right: 10px;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}
.dark-mode .btn-default {
    background-color: #3a4047;
    color: #fff;
    border-color: #6c757d;
}
.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}
/* div.dataTables_wrapper div.dataTables_paginate { */
/* 	margin-left: 20%; */
/* 	margin-top: 3%; */
/* } */
.card-header:first-child {
	border-bottom: 2px solid #6c757d;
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

.dark-mode


 


.custom-file-label
,
.dark-mode


 


.custom-file-label




:




:after
,
.dark-mode.form-control:not(.form-control-navbar):not(.form-control-sidebar):not(
.is-invalid):not(:focus)
{
/* border-color: #6c757d; */
border:1
px


 


solid


 


#6c757d




;
}
.card-title, .info-box-content {
	font-size: 0.95rem !important;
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

.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
	font-weight: bold;
}

td.details-control {
	background:
		url('https://datatables.net/examples/resources/details_open.png')
		no-repeat center center;
	cursor: pointer;
}

tr.shown td:first-child {
	background:
		url('https://datatables.net/examples/resources/details_close.png')
		no-repeat center center;
}

tr.details td.details-control {
	background:
		url('https://datatables.net/examples/resources/details_close.png')
		no-repeat center center;
}
/*  th, td {  */
/*  	white-space: nowrap;  */
/*  }  */
/* div.dataTables_wrapper { */
/* 	width: 1000px; */
/* 	/* 	margin: 0 auto; */
* /
	/* } */    

.container {
	margin-top: 15px; . details-row { td { padding : 0;
	margin: 0;
	*/
	*/
}

}
}
.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}
</style>
<style type="text/css">
.box::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #191c24;
}

.box::-webkit-scrollbar {
	width: 12px;
	background-color: #191c24;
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

.box::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #2A3038;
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
	<div class="container-scroller" style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->

		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div style="margin-left: -9%" class="content-wrapper">
					<!-- 					<input type="button" id="submitupdate-btn" value="update" -->
					<!-- 						style="display: none;"> -->
					<!-- Info boxes -->


					<div class="row">
						<div class="col-md-4 grid-margin stretch-card">
							<div class="card">
								<div class="card-body">
									<h4 class="card-title">Suspicious IP</h4>
									<canvas id="doughnutChart" height="250"></canvas>
								</div>
							</div>
						</div>
						<div class="col-md-4 grid-margin stretch-card">
							<div class="card">
								<div class="card-body">
									<h4 class="card-title">Top 10 Events</h4>
									<div class="box-body">
										<div class="table-responsive">
											<table class="table" id="EventAllDetails">

												<thead>
													<tr>
														<th width='350px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Event
															Name</th>
															<th width='350px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">User
															Name</th>
														<th width='350px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Event Count</th>

													</tr>
												</thead>
											</table>

										</div>

									</div>
								</div>
							</div>
						</div>

						</div>
						<div class="row" id="onLoadDataTableDiv">
							<div class="card" style="width: 97%; margin-left: 1%">
								<div class="card-header">
									<center>
										<h3 class="card-title">
											Event Summary for all Devices : <i
												class="fa fa-spinner fa-spin" id="headerspinner"
												style="display: none; font-size: 24px"></i> <span id="hrs">
										</h3>
									</center>


								</div>




								<div class="card-body">
									<div>
										<table class="table table-bordered table-hover"
											id="windowsAllDetails1" style="width: 100%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<!-- 																<col style="width: 5%;> -->
											<col style="width: 5%">
											<thead>
												<tr>
													<!-- 												    <th>Details</th> -->
													<th></th>
													<th>DATE & TIME</th>
													<th>Log Source</th>
													<th>Magnitude</th>
													<th>Device Type</th>
													<th>Branch Name</th>
													<!-- 																		<th>Data Source</th>  -->
													<th>Source IP</th>
													<th>Source Ports</th>
													<th>Destination IP</th>
													<th>Destination port</th>
													<th>Rule</th>
													<th>PARAM</th>
													<th>VALUE</th>
													<th>COUNT</th>
													<th>MESSAGE</th>
													<!-- 													<th>Action</th> -->

												</tr>
											</thead>
										</table>

									</div>
								</div>
							</div>
						
					</div>

					<div class="row" id="onClickDataTableDiv"
						style="width: 102%; display: none;">

						<div class="col-12" style="width: 100%; left: 0%;">
							<!-- 							<br> <br> -->
							<div class="card">
								<div class="card-header">
									<h3 class="card-title" id="detailsHead" style="width: 100%"></h3>
								</div>
								<!-- 							<div class="box-header with-border" id="detailsHead" -->
								<!-- 								style="height: 34px; width: 100%;"></div> -->

								<div class="card-body">
									<div>
										<table class="table table-bordered table-hover"
											id="onClickDataTable" style="width: 100%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<!-- 																<col style="width: 5%;> -->
											<col style="width: 5%">

											<thead>
												<tr>
													<!-- 												    <th>Details</th> -->
													<th></th>
													<th>DATE & TIME</th>
													<th>Log Source</th>
													<th>Magnitude</th>
													<th>Device Type</th>
													<th>Branch Name</th>
													<!-- 																		<th>Data Source</th>  -->
													<th>Source IP</th>
													<th>Source Ports</th>
													<th>Destination IP</th>
													<th>Destination port</th>
													<th>Rule</th>
													<th>PARAM</th>
													<th>VALUE</th>
													<th>COUNT</th>
													<th>MESSAGE</th>
													<!-- 													<th>Action</th> -->

												</tr>
											</thead>
										</table>

									</div>
								</div>
							</div>
						</div>

					</div>
					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-viewRule" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="modal-content"
								style="width: 120%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -20%">
								<div class="modal-header" style="background-color: #337AB7;">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -60%; margin-top: -6%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 45%">Details</h4>

								</div>
								<div class="modal-body" style="width: fit-content;">
									<table class="table table1 table-striped">

										<tr>

											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">ID :</b><font size="small"
												color='#DCDCDC'> <span id="id"></span></font></td>



										</tr>
										<tr></tr>
										<tr>

											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">Name :</b><font size="small"
												color="#DCDCDC"> <span id="name"></span></font></td>


										</tr>
										<tr></tr>
										<tr>

											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">Data Source : </b><font size="small"
												color='#DCDCDC'> <span id="datasource"></span></font></td>

										</tr>
										<tr></tr>
										<tr>


											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;"> Platforms : </b><font size="small"
												color='#DCDCDC'> <span id="platform"></span></font></td>


										</tr>
										<tr></tr>
										<tr>
											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">Detection :</b> <font size="small"
												color='#DCDCDC'> <span id="detection"></span></font></td>



										</tr>
										<tr></tr>
										<tr>
											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">Defense Bypassed :</b> <font
												size="small" color='#DCDCDC'> <span id="defension"></span></font></td>



										</tr>
										<tr>



										</tr>
										<tr>
											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">Tactic :</b><font size="small"
												color="gray"> <span id='#DCDCDC'></span></font></td>
										</tr>
										<tr></tr>
										<tr>
											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white">Description :</b> <font size="small"
												color='#DCDCDC'> <span id="description"></span></font></td>



										</tr>
									</table>


									<br>
								</div>
							</div>
						</div>
					</div>
					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="editUser" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="modal-content"
								style="width: 150%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -35%">
								<div class="modal-header" style="background-color: #337AB7;">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -58%; margin-top: -4%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 40%">Action Details</h4>

								</div>
								<div class="modal-body" style="width: fit-content;">
									<input type="hidden" name="srhidden" id="srhidden" /> <input
										type="hidden" name="iphidden" id="iphidden" /> <input
										type="hidden" name="ip_addresshidden1" id="ip_addresshidden1" />
									<input type="hidden" name="eventNamehidden"
										id="eventNamehidden" /> <input type="hidden"
										name="ip_addresshidden" id="ip_addresshidden" /> <input
										type="hidden" name="eventNamehidden" id="eventNamehidden" />
									<input type="hidden" name="sriphidden" id="sriphidden" /> <input
										type="hidden" name="porthidden" id="porthidden" /> <input
										type="hidden" name="sriphidden" id="sriphidden" /> <input
										type="hidden" name="protocolhidden" id="protocolhidden" /> <input
										type="hidden" name="event_msghidden" id="event_msghidden" />
									<input type="hidden" name="event_threathidden"
										id="event_threathidden" /> <input type="hidden"
										name="paramhidden" id="paramhidden" /> <input type="hidden"
										name="valuehidden" id="valuehidden" /> <input type="hidden"
										name="srporthidden" id="srporthidden" /> <input type="hidden"
										name="destiphidden" id="destiphidden" /> <input type="hidden"
										name="destporthidden" id="destporthidden" />

									<!--<form action="">-->
									<div class="row">
										<table class="table table1 table-striped"
											style="width: 200%; border: 1px solid gray;">
											<tr style="color: white; background-color: #484848">
												<td><h6 style="margin-top: 0; margin-bottom: 0">Event
														Parameter</h6></td>
											</tr>
											<tr style="color: white">

												<td style="border-top: none"><b>Destination :</b> <span
													id="ip_address"></span></td>
											</tr>
											<tr style="color: white">
												<td style="border-top: none"><b> Source : </b><span
													id="srcip"></span></td>
											</tr>
											<tr style="color: white">
												<td style="border-top: none"><b> Threat : </b><span
													id="event_threat"></span></td>
											</tr>
											<!-- 												<tr> -->
											<!-- 													<td><b> Message : </b><span id="event_msg"></span></td> -->
											<!-- 												</tr> -->


										</table>
									</div>
									<br>
									<div class="row">
										<!-- 											<div class="col-md-10"> -->
										<!-- 										 margin-top: -40%; margin-left: 120%	 margin-top: -85%; margin-left: 150% -->
										<table class="table table1 table-striped"
											style="width: 130%; border: 1px solid gray;">
											<thead
												style="display: inline-block; width: 100%; background-color: #484848;">
												<tr style="color: white;">
													<td style="font-size: 18px"><label for="event_name">Actions</label>
													</td>
													<td>

														<div id="eventNameDiv" class="form-group"
															style="width: 110%; height: 35px; color: white; border: solid transparent;">

															<select id="eventName" tabindex="2"
																onchange="JavaScript:showactionName5()"
																class="form-control" class="form-group"
																multiple="multiple"
																style="margin-left: 5%; width: 80%; height: 35px; color: white; border: solid transparent;"
																data-toogle="tooltip" name="eventName">
																<!-- 																	<option value="">Please Select</option> -->
															</select>
														</div>
													</td>
													<td></td>
													<td></td>
													<td></td>
													<td></td>
													<td><input type="submit" class="btn btn-primary"
														id="add-btn" name="add-btn" style="margin-top: -40%;"
														value="Add"></td>


												</tr>
											</thead>
											<tbody
												style="height: 80px; display: inline-block; width: 100%; overflow: auto;">
												<tr style="color: white;">
													<td><span id="s1" style="font-size: 14px"></span> <!-- 															<td></td> -->
														<!-- 															<td></td> -->
												</tr>
											</tbody>
										</table>
										<br>

										<!-- 													margin-top: -20%; margin-left: 140% -->
										<!-- 												<div class="row"> -->
										<table class="table table1 table-striped"
											style="width: 200%; border: 1px solid gray;">
											<thead style="display: inline-block; width: 100%;">
												<tr style="color: white">
													<td style="border: 0px"><label for="event_ipaddress">Apply
															For</label></td>
													<td style="border: 0px">
														<div id="event_ipaddressDiv" class="form-group"
															style="width: 120%;; height: 35px; color: white; border: solid transparent;">
															<select class="form-group"
																style="width: 120%;; height: 35px; color: white; border: solid transparent;"
																class="form-control" multiple="multiple"
																id="eventipaddress" name="eventipaddress"
																data-toggle="tooltip">
																<!-- 													<option value="">Please Select</option> -->
															</select>
														</div>


													</td>
													<td style="border: 0px"></td>
													<td style="border: 0px">
														<!-- margin-left: 80%; margin-top: -25%-->
														<div style="margin-left: 30%; margin-top: 80%">
															<input type="submit" class="btn btn-primary m-t-10"
																id="submitupdate-btn" name="submitupdate-btn"
																value="Submit">&nbsp;&nbsp;

														</div>
													</td>
													<!-- 														<td style="border: 0px"></td> -->
													<!-- 														<td style="border: 0px"></td> -->
													<td style="border: 0px"></td>
													<!-- 														</td> -->
													<td style="border: 0px"></td>
													<td style="border: 0px">
														<div style="margin-left: 20%; margin-top: 280%">
															<span id="spinnertest" style="display: none;"> <i
																class="fa fa-refresh fa-spin fa-2x"></i> <!-- 														<img -->
																<%-- 												src="<%=request.getContextPath()%>/static/assets/images/LOGO-01.gif" --%>
																<!-- 												alt="" height="10px"/> -->
															</span>
														</div>
													</td>
												</tr>
											</thead>


										</table>
										<!-- 												</div> -->
										<br>
										<!-- 											<div class="row"> -->
										<!-- 												<div style="margin-left: 80%"> -->
										<!-- 													<input type="submit" class="btn btn-primary m-t-10" -->
										<!-- 														id="submitupdate-btn" name="submitupdate-btn" -->
										<!-- 														value="Submit">&nbsp;&nbsp; -->

										<!-- 												</div> -->
										<!-- 												<br> -->
										<!-- 											</div> -->
										<!-- 											</div> -->
										<div class="col-md-2"></div>
									</div>
								</div>

							</div>
							<div class="modal fade" id="modal-viewRule">
								<div class="modal-dialog modal-lg">
									<div class="modal-content"
										style="width: 50%; align-content: center">
										<div class="modal-header"
											style="color: white !important; background-color: #3c8dbc;">
											<!--                                     <button type="button" class="close" data-dismiss="modal" -->
											<!--                                             aria-label="Close"> -->
											<!--                                         <span aria-hidden="true">&times;</span> -->
											<!--                                     </button> -->
											<h4 class="modal-title" id="antivirusstatus">View
												Message</h4>
										</div>
										<div class="modal-body" style="overflow-y: scroll;">
											<!--<div class="panel panel-primary">-->
											<!--<div class="panel-heading"><b>Add Device</b></div>-->
											<table class="table table1 table-striped">

												<tr>
													<td><b>Message :</b> <span id="msg"></span></td>


												</tr>
											</table>


											<br>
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

	<script
		src="<%=request.getContextPath()%>/static/assets/js/RCADashboard.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script> --%>


	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->

	<!-- endinject -->
	<!-- Plugin js for this page -->
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>

<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>




	<!-- Layout styles -->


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
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.select.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>



	<script
		src="<%=request.getContextPath()%>/static/fnFindCellRowIndexes.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/static/assets/js/geograph.js"></script> --%>

</body>
</html>