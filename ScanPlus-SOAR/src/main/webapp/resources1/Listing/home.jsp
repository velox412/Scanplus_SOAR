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
	href="<%=request.getContextPath()%>/resources/dist/css/Lobibox.min.css">
<%--         <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/dist/css/normalize.css"> --%>
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/dist/css/notifications.css">


<!-- endinject -->
<!-- Plugin css for this page -->

<!-- End plugin css for this page -->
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

.box::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #2A3038;
}

.card {
	background-color: rgba(0, 0, 0, 0.2);
}

/*  .table-striped tbody tr:nth-of-type(even) {  */
/*   background-color: #2E3338; }  */
/* table.dataTable thead tr { */
/* 	border: 2px inset #2E3338; */
/* 	background-color: #2E3338; */
/* 	color: white; */
/* } */

/* .table-striped>tbody>tr:nth-child(even)>td, .table-striped>tbody>tr:nth-child(even)>th */
/* 	{ */
/* 	background-color: #2E3338; */

/* } */
</style>
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css"> --%>
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css"> --%>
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
.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}
</style>
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />

</head>
<body class="dark-mode" onload="happycode() ;">
	<div class="container-scroller">
		<!-- partial:partials/_sidebar.jsp -->

		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="content-wrapper">
					<!-- 					<input type="button" id="submitupdate-btn" value="update" -->
					<!-- 						style="display: none;"> -->
					<div class="row">
						<div class="col-xl-3 col-sm-6 grid-margin stretch-card " id="emer">
							<div class="card" style="cursor: pointer; height: 5rem;"">
								<div class="card-body">
									<div class="row">
									<input type="hidden" name="srhidden" id="srhidden" /> <input
											type="hidden" name="iphidden" id="iphidden" /> <input
											type="hidden" name="ip_addresshidden1" id="ip_addresshidden1" />
										<div class="col-9">
											<div class="d-flex align-items-center align-self-start">
												<h3 class="mb-0" id="currentsummary"></h3>
												<p class="text-success ml-2 mb-0 font-weight-medium"></p>
											</div>
										</div>

									</div>
									<a
										href="<%=request.getContextPath()%>/geographicaldashboard/geographicaldashboardhome">
										<h6 class="text-success font-weight-normal">Total Events</h6>
									</a>

								</div>
							</div>
						</div>
						<div class="col-xl-3 col-sm-6 grid-margin stretch-card">
							<div class="card" style="cursor: pointer; height: 5rem;">

								<div class="card-body">
									<div class="row">
										<div class="col-9">
											<div class="d-flex align-items-center align-self-start">
												<h3 class="mb-0" id="threateventcount"></h3>
												<p class="text-success ml-2 mb-0 font-weight-medium"></p>
											</div>
										</div>

									</div>
									<a
										href="<%=request.getContextPath()%>/dashboard/eventlisting_ip/all"><h6
											class="text-danger font-weight-normal">Threats</h6></a>

									<!-- 									<a -->
									<%-- 										href="<%=request.getContextPath()%>/dashboard/ThreatDetails/all"><h6 --%>
									<!-- 											class="text-danger font-weight-normal">Threats </h6></a> -->
								</div>
							</div>
						</div>
						<div class="col-xl-3 col-sm-6 grid-margin stretch-card">
							<div class="card" style="cursor: pointer; height: 5rem;">
								<div class="card-body">
									<div class="row">
										<div class="col-9">
											<div class="d-flex align-items-center align-self-start">
												<h3 class="mb-0" id="currentactiontaken"></h3>
											</div>
										</div>
									</div>
									<a href="<%=request.getContextPath()%>/dashboard/newdashboard">
										<h6 class="text-warning font-weight-normal"">Action Taken
										</h6>
									</a>
								</div>
							</div>
						</div>
						<div class="col-xl-3 col-sm-6 grid-margin stretch-card">
							<div class="card" style="cursor: pointer; height: 5rem;">
								<div class="card-body">
									<div class="row">
										<div class="col-9">
											<div class="d-flex align-items-center align-self-start">
												<h3 class="mb-0" id="currentdevice"></h3>
											</div>
										</div>
									</div>
									<a
										href="<%=request.getContextPath()%>/devicetypedashboard/devicetypedashboardhome"><h6
											class="text-primary font-weight-normal">Device</h6></a>
								</div>
							</div>
						</div>


<!-- 						<div class="col-xl-4 col-sm-6 grid-margin stretch-card"> -->
<!-- 							<div class="card" style="cursor: pointer; "> -->
<!-- 							<div class="card-body"> -->
<!-- 									<h4 class="card-title">Top 10 Log Sources Hosts</h4> -->
<!-- 									<div class="box-body"> -->
<!-- 										<div class="table-responsive"> -->
<!-- 											<table class="table" id="EventAllDetailssource"> -->

<!-- 												<thead> -->
<!-- 													<tr> -->
<!-- 														<th width='350px' -->
<!-- 															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">IP -->
<!-- 															Address</th> -->
<!-- 														<th width='350px' -->
<!-- 															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Log -->
<!-- 		</th> -->
													
<!-- 													</tr> -->
<!-- 												</thead> -->
<!-- 											</table> -->

<!-- 										</div> -->

<!-- 									</div> -->
<!-- 								</div> -->
<!-- 							</div> -->
<!-- 						</div> -->
					</div>
					<div class="row">
						<div class="col-md-5 grid-margin stretch-card">
							<div class="card">
								<div class="card-body">
									<h4 class="card-title">Event Severity</h4>
									<canvas id="doughnutChart"></canvas>
								</div>
							</div>
						</div>
						<!--                        <div class="row" style="margin-left: 0%"> -->
						<!-- 							<div class="col-md-12 grid-margin stretch-card"> -->

						<!-- 								<div class="card"> -->
						<!-- 									<div class="card-body"> -->
						<!-- 										<h4 class="card-title">Device Event Summary for all -->
						<!-- 											Devices - 24 hrs</h4> -->
						<%-- 										<canvas id="datehourChart" width="400" height="110"></canvas> --%>

						<!-- 									</div> -->
						<!-- 								</div> -->
						<!-- 							</div> -->
						<!-- 						</div> -->

						<div class="col-md-7 grid-margin stretch-card">

							<div class="card">
								<div class="card-body">
									<!-- 									<h4 class="card-title">Event Summary- Last 10 Days</h4> -->
									<%-- 									<canvas id="dateChart" style="height: 230px"></canvas> --%>
									<h4 class="card-title">Device Event Summary for all
										Devices - 24 hrs</h4>
									<canvas id="datehourChart" width="400" height="120"></canvas>
								</div>
							</div>
						</div>

					</div>
					<div class="row">
						<div class="col-md-5 grid-margin stretch-card">
							<div class="card">
								<div class="card-body">
									<h4 class="card-title">Top Events</h4>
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


						<div class="col-md-7 grid-margin stretch-card">

							<div class="card">
								<div class="card-body">
									<h4 class="card-title">Top Imapacted Hosts</h4>
									<div class="box-body">
										<div class="table-responsive">
											<table class="table" id="EventAllDetails1">

												<thead>
													<tr>
														<th width='350px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">IP
															Address</th>
														<th width='350px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Rule
															Count</th>
														<th width='350px'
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



					<!-- 					<div class="row"> -->
					<!-- 						<div class="col-lg-12 grid-margin stretch-card"> -->
					<!-- 							<div class="card"> -->
					<!-- 								<div class="card-body"> -->
					<!-- 									<h4 class="card-title">Device Event History</h4> -->
					<!-- 									<canvas id="areaChart1" width="400" height="100"></canvas> -->
					<!-- 								</div> -->
					<!-- 							</div> -->
					<!-- 						</div> -->

					<!-- 					</div> -->


					<!-- 					<div class="row"> -->

					<!-- 						<div class="col-md-12" style="width: 95%; left: 0%;"> -->
					<!-- 							<br> <br> -->
					<!-- 							<div class="box-header with-border" -->
					<!-- 								style="height: 34px; background-color: #337AB7; width: 100%;"> -->
					<!-- 								<Center> -->
					<!-- 									<h3 class="box-title" style="margin-left: -81px"> -->
					<!-- 										<b style="font-size: 14px; color: white;">All Todays -->
					<!-- 											Device Events</b> -->
					<!-- 									</h3> -->
					<!-- 								</Center> -->
					<!-- 							</div> -->
					<!-- 							<div class="box" -->
					<!-- 								style="overflow-y: auto; height: auto; width: 100%"> -->
					<!-- 								<div class="box-body"> -->
					<!-- 									<div> -->
					<!-- 										<table class="table table1 table-striped" -->
					<!-- 											id="windowsAllDetails" style="width: 100%"> -->
					<!-- 											<col style="width: 5%"> -->
					<!-- 											<col style="width: 5%"> -->
					<!-- 											<col style="width: 5%"> -->
					<!-- 											<col style="width: 5%"> -->
					<!-- 											<col style="width: 5%"> -->
					<!-- 											<col style="width: 5%"> -->
					<!-- 											<col style="width: 5%"> -->
					<!-- 											<col style="width: 5%"> -->
					<!-- 																											<col style="width: 5%;> -->
					<!-- 											<col style="width: 5%"> -->
					<!-- 											<thead> -->
					<!-- 												<tr> -->
					<!-- 													<th>DATE & TIME</th> -->
					<!-- 													<th>IP Address</th> -->
					<!-- 													<th>Device Type</th> -->
					<!-- 													<th>Branch Name</th> -->
					<!-- 																															<th>Data Source</th>  -->
					<!-- 													<th>Source IP</th> -->
					<!-- 													<th>Destination</th> -->
					<!-- 													<th>Rule</th> -->
					<!-- 													<th>PARAM</th> -->
					<!-- 													<th>VALUE</th> -->
					<!-- 													<th>COUNT</th> -->
					<!-- 													<th>MESSAGE</th> -->
					<!-- 													<th>Action</th> -->




					<!-- 																															<th>Threat</th> -->

					<!-- 												</tr> -->
					<!-- 											</thead> -->
					<!-- 										</table> -->
					<!-- 									</div> -->
					<!-- 								</div> -->
					<!-- 							</div> -->
					<!-- 						</div> -->
					<!-- 					</div> -->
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
				<!-- content-wrapper ends -->
				<!-- partial:partials/_footer.jsp -->

				<div>

					<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
				</div>
				<!-- partial -->

				<!-- main-panel ends -->

				<!-- page-body-wrapper ends -->


			</div>
		</div>


		<!-- 		<script -->
		<%-- 			src="<%=request.getContextPath()%>/static/assets/js/eventdetails.js"></script> --%>
		<script
			src="<%=request.getContextPath()%>/static/assets/js/dashboard.js"></script>
		<script
			src="<%=request.getContextPath()%>/static/assets/js/geographdashboard.js"></script>
		<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
		<%-- 	<script src="<%=request.getContextPath()%>/resources/highcharts.js"></script> --%>
		<%-- 	<script src="<%=request.getContextPath()%>/resources/highcharts-3d.js"></script> --%>
		<!-- 	<script -->
		<%-- 		src="<%=request.getContextPath()%>/resources/js/variable-pie.js"></script> --%>
		<%-- 	<script src="<%=request.getContextPath()%>/resources/js/exporting.js"></script> --%>
		<%-- 	<script src="<%=request.getContextPath()%>/resources/js/export-data.js"></script> --%>
		<script
			src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>


		<!-- End custom js for this page -->
		<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->

		<!-- endinject -->
		<!-- Plugin js for this page -->
		<script
			src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>

		<!-- End plugin js for this page -->
		<!-- inject:js -->

<!-- 		<script -->
<%-- 			src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script> --%>
<%-- 		<%-- 	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script> --%> --%>
<!-- 		<script -->
<%-- 			src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/chartjs-plugin-labels.js"></script> --%>

<!-- 		<script -->
<%-- 			src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script> --%>
<!-- 		<script -->
<%-- 			src="<%=request.getContextPath()%>/resources/Listing/jszip.min.js"></script> --%>
<!-- 		<script -->
<%-- 			src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min.js"></script> --%>
<!-- 		<script -->
<%-- 			src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script> --%>
<!-- 		<script -->
<%-- 			src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script> --%>
<!-- 		<script -->
<%-- 			src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script> --%>
<!-- 		<script -->
<%-- 			src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script> --%>
		<script
			src="<%=request.getContextPath()%>/static/fnFindCellRowIndexes.js"></script>
		<!-- mutliple selecteed -->
		<script type="text/javascript"
			src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
		<script
			src="<%=request.getContextPath()%>/static/assets/js/geograph.js"></script>
		<!-- 		<script -->
		<%-- 			src="<%=request.getContextPath()%>/resources/dist/js/Lobibox.js"></script> --%>
		<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
</body>
</html>