<%@ page contentType="text/html; charset=UTF-8"%>

<%@ page isELIgnored="false"%>

<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SIEM</title>
<!-- plugins:css -->


<!-- endinject -->
<!-- Plugin css for this page -->

<!-- End plugin css for this page -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
	<!-- timepicker -->
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap-timepicker.min.css">
	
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
</style>
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />

</head>
<body onload="happycode() ;">
	<div class="container-scroller">
		<!-- partial:partials/_sidebar.jsp -->

		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="content-wrapper">



					<div class="row">
						<input type="hidden" id="rule" name="rule" value="${rule_val}">
						<input type="hidden" id="ip_add" name="ip_add" value="${ip_val}">
						<div class="col-md-12" style="width: 95%; left: 0%;">
							<br> <br>
							<div class="box-header with-border"
								style="height: 34px; background-color: #337AB7; width: 100%;">
								<Center>
									<h3 class="box-title" style="margin-left: -81px">
										<b style="font-size: 14px; color: white;">All Todays
											Device Events</b>
									</h3>
								</Center>
							</div>
							<div class="box"
								style="overflow-y: auto; height: auto; width: 100%">
								<div class="box-body">
									<div>
										<table class="table table1 table-striped"
											id="windowsAllDetails">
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
													<th>DATE & TIME</th>
													<th>IP Address</th>
													<th>Device Type</th>
													<th>Branch Name</th>
													<!-- 																		<th>Data Source</th>  -->
													<th>Source IP</th>
													<th>Destination</th>
													<th>Rule</th>
													<th>PARAM</th>
													<th>VALUE</th>
													<th>COUNT</th>
													<th>MESSAGE</th>
													<th>Action</th>

												</tr>
											</thead>
										</table>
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

										<input type="hidden" name="iphidden" id="iphidden" /> <input
											type="hidden" name="ip_addresshidden1" id="ip_addresshidden1" />
										<input type="hidden" name="eventNamehidden"
											id="eventNamehidden" /> <input type="hidden"
											name="ip_addresshidden" id="ip_addresshidden" /> <input
											type="hidden" name="eventNamehidden" id="eventNamehidden" />
											<input type="hidden" name="sriphidden" id="sriphidden" /> <input
											type="hidden" name="porthidden" id="porthidden" /> 
										<input type="hidden" name="sriphidden" id="sriphidden" /> <input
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
												<!-- 												<tr> -->
												<!-- 													<td><b> Message : </b><span id="event_msg"></span></td> -->
												<!-- 												</tr> -->


											</table>
										</div>
										<br>
										<div class="row">
											<div class="col-md-10">
												<!-- 											 margin-top: -85%; margin-left: 150% -->
												<table class="table table1 table-striped"
													style="width: 120%; border: 1px solid gray;">
													<tr>
														<td><center>Action</center></td>
														<td></td>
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
														<td></td>
													</tr>
												
													<tr id="s1" style="display: none">
														<td><label for="sevieritytype"
															style="margin-left: 6%">Source IP Type</label> <!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
															<div id="sourceSevierity">
																<select id="source_flow" name="source_flow"
																	class="form-control"
																	style="width: 88%; height: 36px; margin-left: 6%; color: white; background-color: #2A3038;"
																	data-toogle="tooltip"
																	onchange="getsourceipp(this.value);">
																	<option value="-1">Please Select Source IP</option>
																	<option value="local">Local IP</option>
																	<option value="custom">Custom</option>
																	<option value="any">Any</option>

																</select>
															</div></td>
														<!-- 													</tr> -->
														<!-- 													<tr> -->
														<td>
															<div id="customsource_divofSorceIp"
																style="margin-left: 6%;">
																<label for="rulemsgupdate"> Custom Source IP</label> <input
																	type="text" id="custom_source_ipval"
																	name="custom_source_ipval"
																	style="color: white; background-color: #2A3038; width: 100%"
																	class="form-control" placeholder=" Enter Source IP"
																	tabindex="4">

															</div>
														</td>
													</tr>
													<tr id="s2" style="display: none">
														<td><label for="sevieritytype"
															style="margin-left: 6%">Source Port Type</label> <!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
															<div id="sourceSevierity">
																<select id="source_port" name="source_port"
																	class="form-control"
																	style="width: 100%; height: 36px; margin-left: 6%; color: white; background-color: #2A3038;"
																	data-toogle="tooltip"
																	onchange="getsourceport(this.value);">
																	<option value="-1">Please Select Source Port</option>
																	<option value="local">Local Port</option>
																	<option value="custom">Custom</option>
																	<option value="any">Any</option>

																</select>
															</div></td>
														<!-- 													</tr> -->
														<!-- 													<tr> -->
														<td>
															<div id="customsource_divofSorcePort"
																style="margin-left: 6%;">
																<label for="rulemsgupdate"> Custom Source Port</label> <input
																	type="text" id="custom_source_portval"
																	name="custom_source_portval"
																	style="color: white; background-color: #2A3038; width: 100%"
																	class="form-control" placeholder=" Enter Source IP"
																	tabindex="4">

															</div>
														</td>
													</tr>
													<tr id="s3" style="display: none">
														<td><label for="rulemsgupdate"
															style="margin-left: 6%"> Protocol Type</label> <select
															id="type" name="type" tabindex="3" class="form-control"
															style="color: white; background-color: #2A3038; width: 100%"
															data-toogle="tooltip">
																<option value="-1">Please Select Protocol</option>
																<option value="TCP">TCP</option>
																<option value="ICMP">ICMP</option>
																<option value="UDP">UDP</option>
														</select></td>
														<!-- 													</tr> -->
														<!-- 													<tr> -->
														<td>
<!-- 															<div id="eventvalueDiv"> -->
<!-- 																<label>Value </label> <input type="text" -->
<!-- 																	style="color: white; background-color: #2A3038; width: 100%" -->
<!-- 																	id="event_value" name="event_value" -->
<!-- 																	class="form-control" data-toogle="tooltip"> -->
<!-- 															</div> -->


<!-- 															</div> -->
														</td>

													</tr>
													<tr>
														<td><label class="" style="margin-left: 17%">Interval
																Time: (HH:MM)</label> <input placeholder="Time" id="timepicker"
															type="text" class="form-control timepicker12"
															name="timepicker" value="00:05"
															style="width: 100%; margin-left: 5%; color: white; background-color: #2A3038;">


														</td>
														<!-- 													</tr> -->
														<!-- 													<tr> -->
														<td><label for="rulemsgupdate"
															style="margin-left: 39%;"> Count</label> <input
															type="text" id="count" name="count"
															style="height: 36px; width: 100%; margin-left: 5%; color: white; background-color: #2A3038;"
															class="form-control" placeholder="  Please Enter Count ">




															</div></td>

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
														<td>
<!-- 														<div id="actionradio11" style="margin-left:1%"> -->
<!-- 																<label for="ruleaction11">Action: </label> <input -->
<!-- 																	type="radio" id="ruleaction111" name="ruleaction1" -->
<!-- 																	value="drop" tabindex="5" checked="checked"> -->
<!-- 																Discard <input type="radio" id="ruleaction11" -->
<!-- 																	name="ruleaction11" value="prevent" tabindex="6"> -->
<!-- 																Prevent <input type="radio" id="ruleaction11" -->
<!-- 																	name="ruleaction11" value="allow" tabindex="7"> -->
<!-- 																Allow -->
<!-- 															</div> -->
															
															
															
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
														<td></td>
														</tr>
														<tr>
														<td>
														<div style="margin-left:1%" id="actionradio11">
																<%-- 											 <div  style="margin-left:8%"> --%>
																<label for="ruleaction12">Apply Action: </label> <input
																	type="radio" id="ruleaction11" name="ruleaction11"
																	value="drop" tabindex="5" checked="checked">Discard
																 <input type="radio" id="ruleaction11"
																	name="ruleaction11" value="prevent" tabindex="6">Prevent
																
																<input type="radio" id="ruleaction11"
																	name="ruleaction11" value="allow" tabindex="6">Allow
																


																<!--                                         </div> -->

															</div>	
														</td>
														<td></td>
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
	</div>
	</div>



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
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js">
		
	</script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<%-- 	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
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
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/eventdetails.js"></script>
	<!-- mutliple selecteed -->
	
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
		<!-- timepicker -->
 <script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap-timepicker.js"></script>

	<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
</body>
</html>