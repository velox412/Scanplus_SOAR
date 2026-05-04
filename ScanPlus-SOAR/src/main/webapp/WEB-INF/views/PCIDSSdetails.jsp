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
<link rel="stylesheet"
	href="https://maxcdn.bootstrapcdn.com/font-awesome/4.4.0/css/font-awesome.min.css">
<%-- <link rel="stylesheet" href="<%=request.getContextPath()%>/static/assets/css/font-awesome.min.css"> --%>
<!-- endinject -->
<!-- Plugin css for this page -->

<!-- End plugin css for this page -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/mdi/css/materialdesignicons.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<!-- timepicker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap-timepicker.min.css">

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
  div.dataTables_wrapper div.dataTables_paginate {
   
    margin-left: 22%;
    margin-top: 4%;
    }
td.details-control {
	background:
		url('https://datatables.net/examples/resources/details_open.png')
		no-repeat center center;
	cursor: pointer;
}

tr.details td.details-control {
	background:
		url('https://datatables.net/examples/resources/details_close.png')
		no-repeat center center;
}
/*  th, td {  */
/*  	white-space: nowrap;  */
/*  }  */
div.dataTables_wrapper {
	width: 800px;
	/* 	margin: 0 auto; */
}

.container {
	margin-top: 15px; . details-row { td { padding : 0;
	margin: 0;
	*/
	*/
}

}
}
/* .details-container { */
/* 	width: 100%; */
/* 	height: 100%; */
/* /* 	background-color: #FFF; */
* /
	/* 	padding-top: 5px; */
	/* } */
	/* .details-table { */
	/* 	width: 100%; */
	/* 	background-color: #FFF; */
	/* 	margin: 5px; */
	/* } */
	/* .title { */
	/* 	font-weight: bold; */
	/* } */
	/* .iconSettings { */
	/* 	margin-top: 5px; */
	/* 	margin-bottom: 10px; */
	/* 	font-size: 12px; */
	/* 	position: relative; */
	/* 	top: 1px; */
	/* 	display: inline-block; */
	/* 	font-family: 'Glyphicons Halflings'; */
	/* 	font-style: normal; */
	/* 	font-weight: 400; */
	/* 	line-height: 1; */
	/* 	-webkit-font-smoothing: antialiased; */
	/* } */
	/* td.details-control { */
	/* 	cursor: pointer; */
	/* 	text-align: center; &: before { @extend .iconSettings; */
	/* 	content: '\2b'; */
	/* } */
	/* } */
	/* tr.shown td.details-control { &:before { @extend .iconSettings; */
	/* 	content: '\2212'; */
	/* } */
	/* } */   
.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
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
}

.swal2-modal {
	border: 2px solid gray;
	margin-left: 48%;
	margin-top: 10%
}
</style>
<style type="text/css">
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
<style>
.blue-color {
	color: blue;
}

.green-color {
	color: green;
}

.teal-color {
	color: teal;
}

.yellow-color {
	color: yellow;
}

.red-color {
	color: red;
}
</style>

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
						<input type="hidden" id="requirements" name="requirements" value="${requirements_val}">
						<input type="hidden" id="ip_add" name="ip_add" value="${ip_val}">
						<div class="col-md-12" style="width: 95%; left: 20%;">
							<br> <br>
							<div class="box-header with-border" id="detailsHead"
								style="height: 34px; background-color: #337AB7; width: 65%;">
							
							</div>
<!-- 							<div class="box-header with-border" -->
<!-- 								style="height: 34px; background-color: #337AB7; width: 100%;"> -->
<!-- 								<Center> -->
<!-- 									<h3 class="box-title" style="margin-left: -81px"> -->
<!-- 										<b style="font-size: 14px; color: white;">All Todays -->
<!-- 											Device Events</b> -->

<!-- 									</h3> -->
<!-- 								</Center> -->
<!-- 							</div> -->
<br>
							<div class="box"
								style="overflow-y: auto; height: auto; width: 100%;">
								<div class="box-body">
									<div>
										<table class="table table1 table-striped"
											id="windowsAllDetails1" style="width:106%">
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
													<th style="width:10%">Date & Time</th>
													<th>Log Source</th>
<!-- 													<th>SubPoint </th> -->
													<th>Requirement</th>
													<th>SubType</th>
													<th>Policy</th>
													<th>Exptected Value</th>
													<th>Current Value</th>
<!-- 													<th>Description</th> -->
													

												</tr>

											</thead>
											<tbody>
											</tbody>
											<!-- 											<tfoot> -->
											<!-- 												<tr> -->
											<!-- 													<th>DATE & TIME</th> -->
											<!-- 													<th>IP Address</th> -->
											<!-- 													<th>Device Type</th> -->
											<!-- 													<th>Branch Name</th> -->
											<!-- 											</tfoot> -->
										</table>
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
									style="width: 120%; border: 2px solid #A9A9A9; background-color: #191c24">
									<div class="modal-header" style="background-color: #337AB7;">
										<button type="button" class="close" data-dismiss="modal"
											aria-label="Close"
											style="margin-right: -65%; margin-top: -6%">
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
											name="valuehidden" id="valuehidden" />

										<!--<form action="">-->
										<div class="row">
											<table class="table table1 table-striped"
												style="width: 200%; border: 1px solid gray;">
												<tr style="color: white; background-color: #484848">
													<td><h6 style="margin-top: 0; margin-bottom: 0">Event
															Parameter</h6></td>
												</tr>
												<tr style="color: white">

													<td><b>Destination :</b> <span id="ip_address"></span></td>
												</tr>
												<tr style="color: white">
													<td><b> Source : </b><span id="srcip"></span></td>
												</tr>
												<tr style="color: white">
													<td><b> Threat : </b><span id="event_threat"></span></td>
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
																style="width: 110%; height: 35px; color: white; background-color: #2A3038; border: solid transparent;">

																<select id="eventName" tabindex="2"
																	onchange="JavaScript:showactionName5()"
																	class="form-control" class="form-group"
																	multiple="multiple"
																	style="margin-left: 5%; width: 80%; height: 35px; color: white; background-color: #2A3038; border: solid transparent;"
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
											<table class="table table1 table-striped"
												style="width: 130%;">
												<thead style="display: inline-block; width: 100%;">
													<tr style="color: white">
														<td style="border: 0px"><label for="event_ipaddress">Apply
																For</label></td>
														<td style="border: 0px">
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
<!-- 														<td style="border: 0px"></td> -->
<!-- 														</td> -->
<!-- 														<td style="border: 0px"></td> -->
<!-- 															<td style="border: 0px"></td> -->
																<td style="border: 0px"></td>
																


														<td style="border: 0px">
														<div style="margin-left: 20%; margin-top: 280%">
														<span id="spinnertest"
															style="display: none;"> <i
																class="fa fa-refresh fa-spin fa-2x"></i> <!-- 														<img -->
																<%-- 												src="<%=request.getContextPath()%>/static/assets/images/LOGO-01.gif" --%>
																<!-- 												alt="" height="10px"/> -->
													</span></div>
													</td></tr>
												</thead>


											</table>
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
		src="<%=request.getContextPath()%>/static/assets/js/requirementsdetails.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<!-- mutliple selecteed -->

	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<!-- timepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap-timepicker.js"></script>

	<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
	
</body>
</html>