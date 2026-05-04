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
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<%-- <link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css"> --%>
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
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.min.css">
	
	<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/flags32.css">

<!-- 	<link rel="stylesheet" -->
<!-- 	href="https://github.com/downloads/lafeber/world-flags-sprite/flags32.css"> -->
<!-- endinject -->
<!-- Plugin css for this page -->

<!-- End plugin css for this page -->
<style type="text/css">
table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.card-footer {
	border-top: 1px solid #343a40 !important;
}

.highcharts-background {
	fill: black;
}

.fa-users-cog {
	color: white;
}
/* .h4 {text-align: center !important;} */
.dark-mode .card .card-footer {
	background-color: #343a40;
}
/* .card-title { */
/*     text-align: center !important; */
/* } */
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

/* ul {
	-moz-column-count: 2;
	/* 	-moz-column-gap: 20px; */
	-webkit-column-count: 2;
	/* 	-webkit-column-gap: 20px; */
	column-count: 2;
	/* 	column-gap: 20px; */
} */

.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}

[class$="-legend"] {
	list-style: none;
	cursor: pointer;
	padding-left: 0;
	font-size: 13px;
}

[class$="-legend"] li {
	display: inline-block;
	padding: 0 5px;
	/* 	width: 250px;  */
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
}

[class$="-legend"] li.hidden {
	text-decoration: line-through;
}

[class$="-legend"] li span {
	border-radius: 5px;
	display: inline-block;
	height: 10px;
	margin-right: 3px;
	width: 10px;
}
</style>
<style>
.dt-buttons {
	float: left;
	margin-right: 10px;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
}

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5%;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

.dataTables_wrapper .dataTable thead th {
	/* animation: none; */
	border-bottom-width: thin !important;
	color: white;
	font-weight: bold;
}
</style>
<style type="text/css">
#container {
	max-width: 400px;
	margin: 0 auto;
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
</style>
<style type="text/css">
.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}
</style>
<style type="text/css">
.card {
	background-color: rgba(0, 0, 0, 0.2);
}

.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}

.fa-network-wired {
	color: white;
}

.f32 .flag {
	height: 20px !important;
	width: 20px !important;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}
</style>

<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>

<!-- endinject -->
<style type="text/css">
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.table-responsive {
	display: block;
	width: 100%;
	overflow-x: hidden !important;
}

.info-box .info-box-text, .info-box .progress-description {
	color: white;
}
/* .dark-mode { */
/*     background-color: #191c24 !important; */
/*     color: #fff; */
/* } */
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
						<input type="hidden" name="srhidden" id="srhidden" /> <input
							type="hidden" name="iphidden" id="iphidden" /> <input
							type="hidden" name="ip_addresshidden1" id="ip_addresshidden1" />
						<div class="col-12 col-sm-6 col-md-3">
							<div class="info-box"
								onclick="location.href='<%=request.getContextPath()%>/geographicaldashboard/geographicaldashboardhome';">
								<span class="info-box-icon bg-info elevation-1"> <!-- 								<i class="fas fa-cog"></i> -->
									<i class="far fa-file-alt"></i>
								</span>

								<div class="info-box-content">

									<!-- 									<a -->
									<%-- 										href="<%=request.getContextPath()%>/geographicaldashboard/geographicaldashboardhome"> --%>
									<span class="info-box-text">Total Events</span> </a> <span
										class="info-box-number" id="currentsummary"> </span>
								</div>
								<!-- /.info-box-content -->
							</div>
							<!-- /.info-box -->
						</div>
						<!-- /.col -->
						<div class="col-12 col-sm-6 col-md-3">
							<div class="info-box mb-3"
								onclick="location.href='<%=request.getContextPath()%>/dashboard/eventlisting_ip/all';">
								<span class="info-box-icon bg-danger elevation-1"> <!-- 								<i class="fas fa-thumbs-up"></i> -->
									<i class="fas fa-exclamation-triangle"></i>
								</span>

								<div class="info-box-content">

									<!-- 									<a -->
									<%-- 										href="<%=request.getContextPath()%>/dashboard/eventlisting_ip/all"> --%>
									<span class="info-box-text">Threats</span>
									<!-- 										</a> -->
									<span class="info-box-number" id="threateventcount"></span>
								</div>
								<!-- /.info-box-content -->
							</div>
							<!-- /.info-box -->
						</div>
						<!-- /.col -->

						<!-- fix for small devices only -->
						<div class="clearfix hidden-md-up"></div>

						<%-- <div class="col-12 col-sm-6 col-md-3">
							<div class="info-box mb-3"
								onclick="location.href='<%=request.getContextPath()%>/dashboard/newdashboard';">
								<span class="info-box-icon bg-success elevation-1"> <!-- 								<i class="fas fa-shopping-cart"></i> -->
									<i class="fas fa-plus-circle"></i>
								</span>

								<div class="info-box-content">
																		<a href="<%=request.getContextPath()%>/dashboard/newdashboard">

									<span class="info-box-text">Action Taken</span>
									<!-- 									</a>  -->
									<span class="info-box-number" id="currentactiontaken"></span>
								</div>
								<!-- /.info-box-content -->
							</div>
							<!-- /.info-box -->
						</div> --%>
						<!-- /.col -->
						<div class="col-12 col-sm-6 col-md-3">
							<div class="info-box mb-3"
								onclick="location.href='<%=request.getContextPath()%>/devicetypedashboard/devicetypedashboardhome';">
								<span class="info-box-icon bg-warning elevation-1"> <!-- 								<i class="fas fa-users"></i> -->
									<i class="fas fa-network-wired"></i>
								</span>

								<div class="info-box-content">

									<%-- 									<a href="<%=request.getContextPath()%>/devicetypedashboard/devicetypedashboardhome"> --%>
									<span class="info-box-text">Host</span>
									<!-- 									</a>  -->
									<span class="info-box-number" id="currentdevice"></span>
								</div>
								<!-- /.info-box-content -->
							</div>
							<!-- /.info-box -->
						</div>
						<!-- /.col -->
					</div>

					<%-- <div class="row">
						<div class="col-md-4 grid-margin stretch-card">
							<div class="card">
								<div class="card-body">
									<h4 class="card-title">Event Severity</h4>
									<canvas id="doughnutChart" height="180"></canvas>
								</div>
							</div>
						</div>


						<div class="col-md-8 grid-margin stretch-card">

							<div class="card">
								<div class="card-body">
									<!-- 									<h4 class="card-title">Event Summary- Last 10 Days</h4> -->
																		<canvas id="dateChart" style="height: 230px"></canvas>
									<h4 class="card-title">Event Summary for all Devices - 24
										hrs</h4>
									<canvas id="datehourChart" width="400" height="120"></canvas>
								</div>
							</div>
						</div>

					</div> --%>
					<div class="row">
					<div class="col-md-4 grid-margin stretch-card">
							<div class="card">
								<div class="card-block">
									<br>
									<h4 class="card-title">Top 10 Events</h4>
									<!-- <button onclick="downloadImage('impact_host')"
										class="btn btn-primary m-t-10" style="margin-left: 78%">View
										All</button> -->
									<div class="card-text">
										<canvas id="pieChartevent"></canvas>

									</div>

								</div>
								<div class="card-footer">
									<div id="legendevent"></div>
								</div>
							</div>
						</div>
						<div class="col-md-4 grid-margin stretch-card">
							<div class="card">
								<div class="card-block">
									<br>
									<h4 class="card-title">Top 10 Hosts</h4>
									<!-- <button onclick="downloadImage('impact_host')"
										class="btn btn-primary m-t-10" style="margin-left: 78%">View
										All</button> -->
									<div class="card-text">
										<canvas id="pieCharthost"></canvas>

									</div>

								</div>
								<div class="card-footer">
									<div id="legendhost"></div>
								</div>
							</div>
						</div>
						<div class="col-md-4 grid-margin stretch-card">
							<div class="card">
								<div class="card-block">
									<br>
									<h4 class="card-title">Top 10 Source IP</h4>
									<!-- <button onclick="downloadImage('impact_host')"
										class="btn btn-primary m-t-10" style="margin-left: 78%">View
										All</button> -->
									<div class="card-text">
										<canvas id="pieChartsource"></canvas>

									</div>

								</div>
								<div class="card-footer">
									<div id="legendsource"></div>
								</div>
							</div>
						</div>
					</div>
					<div class="row">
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
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Rule
															Name</th>
														<th width='350px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Count</th>

													</tr>
												</thead>
											</table>

										</div>

									</div>
								</div>
							</div>
						</div>


						<div class="col-md-4 grid-margin stretch-card">

							<div class="card">
								<div class="card-body">
									<h4 class="card-title">Top 10 Hosts</h4>
									<div class="box-body">
										<div class="table-responsive">
											<table class="table" id="EventAllDetails1">

												<thead>
													<tr>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Log
															Source</th>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Rule
															Count</th>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Total</th>

													</tr>
												</thead>
											</table>

										</div>

									</div>
								</div>
							</div>
						</div>
						<div class="col-md-4 grid-margin stretch-card">

							<div class="card">
								<div class="card-body">
									<h4 class="card-title">Top 10 Source IP</h4>
									<div class="box-body">
										<div class="table-responsive">
											<table class="table" id="EventAllDetailssource">

												<thead>
													<tr>
														<th width='20px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">
														</th>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">
															Source IP</th>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Rule
															Count</th>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Total</th>

													</tr>
												</thead>
											</table>

										</div>

									</div>
								</div>
							</div>
						</div>
					</div>


					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="editUser" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="modal-dialog" style="width: 150%;">
							<div class="modal-content" style="width: 150%;">
								<div class="modal-header">
									<!--                     <button type="button" class="close" data-dismiss="modal" -->
									<!--                             aria-label="Close"  style="margin-right:10px"> -->
									<!--                         <span aria-hidden="true">&times;</span> -->
									<!--                     </button> -->
									<h4 class="modal-title" id="myLargeModalLabel">Action
										Details</h4>

								</div>
								<div class="modal-body" style="width: fit-content">

									<input type="hidden" name="ip_addresshidden"
										id="ip_addresshidden" /> <input type="hidden"
										name="eventNamehidden" id="eventNamehidden" /> <input
										type="hidden" name="sriphidden" id="sriphidden" /> <input
										type="hidden" name="protocolhidden" id="protocolhidden" /> <input
										type="hidden" name="event_valuehidden" id="event_valuehidden" />
									<input type="hidden" name="event_threathidden"
										id="event_threathidden" /> <input type="hidden"
										name="paramhidden" id="paramhidden" /> <input type="hidden"
										name="valuehidden" id="valuehidden" />

									<!--<form action="">-->
									<div class="row">
										<table class="table table1 table-striped"
											style="width: 120%; border: 1px solid gray;">
											<tr>
												<td><center>Event Parameter</center></td>
											</tr>
											<tr>

												<td><b>Destination :</b> <span id="ip_address"></span></td>
											</tr>
											<tr>
												<td><b> Source : </b><span id="srcip"></span></td>
											</tr>
											<tr>
												<td><b> Threat : </b><span id="event_threat"></span></td>
											</tr>


										</table>
									</div>
									<br>
									<div class="row">
										<div class="col-md-10">
											<table class="table table1 table-striped"
												style="width: 120%; border: 1px solid gray; margin-top: -85%; margin-left: 150%">
												<tr>
													<td><center>Action</center></td>
												</tr>
												<tr>
													<td><label for="event_name">Action Name</label>
														<div id="eventNameDiv" class="form-group"
															style="width: 97%;; height: 35px; color: white; background-color: #2A3038; border: solid transparent;">
															<select id="eventName" tabindex="2"
																onchange="JavaScript:showactionName5(this.value)"
																class="form-control" class="form-group"
																style="margin-left: 5%; width: 97%;; height: 35px; color: white; background-color: #2A3038; border: solid transparent;"
																data-toogle="tooltip" name="eventName">
																<option value="">Please Select</option>
															</select>
														</div></td>
												</tr>
												<tr>
													<td>
														<div id="eventvalueDiv">
															<label>Value </label> <input type="text"
																style="color: white; background-color: #2A3038; width: 100%"
																id="event_value" name="event_value" class="form-control"
																data-toogle="tooltip" readonly="Yes">
														</div>


														</div>
													</td>
												</tr>
												<tr>
													<td>
														<div class="row">
															<div class="col-md-10">

																<label for="event_ipaddress">For</label>
																<div id="event_ipaddressDiv" class="form-group"
																	style="width: 120%;; height: 35px; color: white; background-color: #2A3038; border: solid transparent;">
																	<select class="form-group"
																		style="width: 120%;; height: 35px; color: white; background-color: #2A3038; border: solid transparent;"
																		class="form-control" multiple="multiple"
																		id="eventipaddress" name="eventipaddress"
																		data-toggle="tooltip">
																		<!-- 													<option value="">Please Select</option> -->
																	</select>
																</div>

															</div>
														</div>
													</td>
												</tr>
												<tr>
													<td>

														<div class="col-md-12" id="actionradio">
															<%-- 											 <div  style="margin-left:8%"> --%>
															<label for="ruleaction1">Apply Action: </label> <input
																type="radio" id="ruleaction" name="ruleaction"
																value="thisevent" tabindex="5" checked="checked">This
															Event <input type="radio" id="ruleaction"
																name="ruleaction" value="allevent" tabindex="6">All
															Event


															<!--                                         </div> -->
														</div>
													</td>
												</tr>


											</table>
											<br>
											<div class="row">
												<div style="margin-left: 80%">
													<input type="submit" class="btn btn-primary m-t-10"
														id="submitupdate-btn" name="submitupdate-btn"
														value="Submit">&nbsp;&nbsp;

												</div>
												<br>
											</div>
										</div>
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

	<%-- <script
		src="<%=request.getContextPath()%>/static/assets/js/dashboard.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/dashboardHome.js"></script>
		

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script> --%>


	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->

	<!-- endinject -->
	<!-- Plugin js for this page -->
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>

	<!-- Layout styles -->

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script>
	<%-- <script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script> --%>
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
		src="<%=request.getContextPath()%>/static/fnFindCellRowIndexes.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/static/assets/js/geograph.js"></script> --%>

</body>
</html>