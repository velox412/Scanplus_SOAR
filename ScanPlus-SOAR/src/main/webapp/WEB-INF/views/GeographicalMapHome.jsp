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
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />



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
.dt-buttons {
  float: left;
  margin-right: 10px;    
}
div.dt-button-info{
background-color:#191c24 !important;
}
h2{
background-color:#191c24 !important;
}
</style>
<style type="text/css">

/*  td { word-wrap: break-word;max-width:2000px; }              */
</style>
<style type="text/css">
.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5% !important;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*      font-weight: 600 !important;  */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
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

/* div.dataTables_wrapper div.dataTables_paginate { */
/* 	margin-left: 20%; */
/* 	margin-top: 3%; */
/* } */
.dark-mode .custom-file-label, .dark-mode .custom-file-label::after,
	.dark-mode .form-control:not (.form-control-navbar ):not (.form-control-sidebar
	):not (.is-invalid ):not (:focus ) {
	/* border-color: #6c757d; */
	border: 1px solid #6c757d;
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

tr.shown td:first-child {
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
.details-container {
	width: 40%;
}
/* .details-container { */
/* 	width: 100%; */
/* 	height: 100%; */
/* /* 	background-color: #FFF; */
*
/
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
</style>
<style type="text/css">
table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 1px !important;
}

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
.nirvana-summary-title {
	font-size: 20px;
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
table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td {
    border-bottom-width: 0;
    font-size: 12px;
}
.table-hover tbody tr:hover td {
	background: #414564;
	color: white;
	/*  opacity: 1; */
}
</style>
<!-- endinject -->

<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
</head>
<body class="dark-mode">
	<div class="nirvana-content-bg-color container-scroller" style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->

		<!-- partial -->
		<div class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<!-- partial:partials/_navbar.jsp -->
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper" style="margin-left: -9%">
					<div>
					<div class="row" style="margin-left: 0%">
							<div class="col-md-12 grid-margin stretch-card">

								<div class="nirvana-card-color card">
									<div class="card-body">
										<h4 class="card-title">Threat by Regions</h4>
									<div id="audience-map" class="vector-map"></div>

									</div>
								</div>
							</div>
						</div>
						<div class="row" style="width: 102%;">
							<input type="hidden" id="rule" name="rule" value="${rule_val}">
							<input type="hidden" id="ip_add" name="ip_add" value="${ip_val}">
							<div class="col-md-12">
								<div class="nirvana-card-color card">
									<div class="card-header">
										<center><h3 class="card-title">All Geolocation
											Events</h3></center>
									</div>

									<div class="card-body">
										<div>
											<table class="table table-bordered table-hover"
												id="windowsAllDetails1" style="width: 100%">

												<thead style="color: white">
													<tr>
<!-- 														<th></th> -->
<!-- 														<th>DATE & TIME</th> -->
<!-- 														<th>Log Source</th> -->
<!-- 														<th>Magnitude</th> -->
<!-- 														<th>Device Type</th> -->
<!-- 														<th>Branch Name</th> -->
<!-- 														<th>Source IP</th> -->
<!-- 														<th>Destination</th> -->
<!-- 														<th>Rule</th> -->
<!-- 														<th>PARAM</th> -->
<!-- 														<th>VALUE</th> -->
<!-- 														<th>COUNT</th> -->
<!-- 														<th>MESSAGE</th> -->
<!-- 														<th>Action</th> -->

													</tr>

												</thead>
												<tbody>
												</tbody>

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
								<div class="nirvana-card-color modal-content"
									style="width: 120%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -20%">
									<div class="modal-header" style="background-color: #337AB7;">
										<button type="button" class="close" data-dismiss="modal"
											aria-label="Close"
											style="margin-right: -60%; margin-top: -6%">
											<span aria-hidden="true">&times;</span>
										</button>
										<h4 class="modal-title" id="myLargeModalLabel"
											style="margin-right: 45%">Details</h4>

									</div>
									<div class="modal-body" style="width: fit-content;">
										<table class="table table1 table-striped">

											<tr>

												<td class="text-wrap width-100"style="border-top: none"><b
													style="color: white;">ID :</b><font size="small"
													color='#DCDCDC'> <span id="id"></span></font></td>



											</tr>
											<tr></tr>
											<tr>

												<td class="text-wrap width-100"style="border-top: none"><b
													style="color: white;">Name :</b><font size="small"
													color="#DCDCDC"> <span id="name"></span></font></td>


											</tr>
											<tr></tr>
											<tr>

												<td class="text-wrap width-100"style="border-top: none"><b
													style="color: white;">Data Source : </b><font size="small"
													color='#DCDCDC'> <span id="datasource"></span></font></td>

											</tr>
											<tr></tr>
											<tr>


												<td class="text-wrap width-100"style="border-top: none"><b
													style="color: white;"> Platforms : </b><font size="small"
													color='#DCDCDC'> <span id="platform"></span></font></td>


											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100"style="border-top: none"><b
													style="color: white;">Detection :</b> <font size="small"
													color='#DCDCDC'> <span id="detection"></span></font></td>



											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100"style="border-top: none"><b
													style="color: white;">Defense Bypassed :</b> <font
													size="small" color='#DCDCDC'> <span id="defension"></span></font></td>



											</tr>
											<tr>



											</tr>
											<tr>
												<td class="text-wrap width-100"style="border-top: none"><b
													style="color: white;">Tactic :</b><font size="small"
													color="gray"> <span id='#DCDCDC'></span></font></td>
											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100"style="border-top: none"><b style="color: white">Description
														:</b> <font size="small" color='#DCDCDC'> <span
														id="description"></span></font></td>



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
								<div class="nirvana-card-color modal-content"
									style="width: 150%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -35%">
									<div class="modal-header" style="background-color: #272b58 !important;">
										<button type="button" class="close" data-dismiss="modal"
											aria-label="Close"
											style="margin-right: -58%; margin-top: -4%">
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
											<input type="hidden"
											name="srporthidden" id="srporthidden" />
											<input type="hidden"
											name="destiphidden" id="destiphidden" />
											<input type="hidden"
											name="destporthidden" id="destporthidden" />

										<!--<form action="">-->
										<div class="row">
											<table class="table table1 table-striped"
												style="width: 200%; border: 1px solid gray;">
												<tr style="color: white; background-color: #ffffff26;">
													<td><h6 style="margin-top: 0; margin-bottom: 0">Event
															Parameter</h6></td>
												</tr>
												<tr style="color: white">

													<td style="border-top: none"><b>Destination :</b> <span id="ip_address"></span></td>
												</tr>
												<tr style="color: white">
													<td style="border-top: none"><b> Source : </b><span id="srcip"></span></td>
												</tr>
												<tr style="color: white">
													<td style="border-top: none"><b> Threat : </b><span id="event_threat"></span></td>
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
													style="display: inline-block; width: 100%; background-color: #ffffff26;">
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
										<div class="nirvana-card-color modal-content"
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
					<!-- main-panel ends -->
				</div>
				<!-- content-wrapper ends -->
				<!-- partial:partials/_footer.jsp -->

				<!-- 					<div> -->

				<!-- 					</div> -->
				<!-- partial -->

				<!-- page-body-wrapper ends -->

			</div>
		</div>
	</div>
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />


	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>

	<!-- Custom js for this page -->
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/mapp.js"></script>

	
			<script
				src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
<%-- 			<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script> --%>
<!-- 			<script -->
<%-- 				src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script> --%>
				
	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
		
			<!-- inject:js -->
			<script
				src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js">
				
			</script>
			<script
				src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
			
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
				src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
			<script type="text/javascript"
				src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
			<script
				src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
				<script>
        $(document).ready(function() {
              
            /* Centering the modal vertically */
            function alignModal() {
                var modalDialog = $(this).find(".modal-dialog");
                modalDialog.css("margin-top", Math.max(0, 
                ($(window).height() - modalDialog.height()) / 2));
            

            }
            $(".modal").on("shown.bs.modal", alignModal);
  
            /* Resizing the modal according the screen size */
            $(window).on("resize", function() {
                $(".modal:visible").each(alignModal);
            });
        });
    </script>
</body>
</html>