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
<link
	href="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.css"
	rel="stylesheet" />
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

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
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

table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

td.details-control {
	background: url('<%=request.getContextPath()%>/static/img/1.png')
		no-repeat center center;
	cursor: pointer;
}

tr.details td.details-control {
	background: url('<%=request.getContextPath()%>/static/img/2.png')
		no-repeat center center;
}

tr.shown td:first-child {
	background: url('<%=request.getContextPath()%>/static/img/2.png')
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
/*  td.details-control {  */
/* width:40%; */
/*  } */
/* } */
/* tr.shown td.details-control { &:before { @extend .iconSettings; */
/* 	content: '\2212'; */
/* } */
/* } */
</style>
<style type="text/css">
/* table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child, */
/* 	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child */
/* 	{ */
/* 	border-right-width: 1px !important; */
/* } */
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

.nirvana {
	margin-left: 3%;
	/* 	margin-top: 2%; */
	font-size: 12px;
}

.nirvana-content-bg-color {
	background-color: #1e1e2f !important;
}

.nirvana-card-color {
	background-color: #13152a !important;
}

.disable-div22 {
	color: #fff;
	opacity: 0.4;
	pointer-events: none;
	cursor: not-allowed;
}

.dark-mode .form-control:not (.form-control-navbar ):not (.form-control-sidebar
	 ), .dark-mode .input-group-text {
	background-color: #13152a;
	color: #fff;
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
	<div class="container-scroller" style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->

		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<!-- partial:partials/_navbar.jsp -->
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: -9%">
					<!-- -- -->
					<div class="row" style="width: 102%; padding-left: 1%;">
						<div class="col-md-12">

							<div style="font-weight: bolder;" class="pull-left">
								<div class="row">
									<h6 id="detailsHead5"
										style="font-weight: bolder; font-size: 18px"></h6>
								</div>
								<div class="row" style="margin-bottom: 2%;">
									<font style="font-size: 13px;"><b>From Date:&nbsp;</b><span
										id="fromDate"></span><i class="fa fa-spinner fa-spin"
										id="headerspinner2" style="font-size: 20px"></i>&nbsp;&nbsp;&nbsp;
										<b>To Date: </b> <span id="toDate"></span> &nbsp;&nbsp;&nbsp;<i
										class="fa fa-spinner fa-spin" id="headerspinner3"
										style="font-size: 20px"></i> </font>
								</div>
							</div>





						</div>
					</div>

					<div>
						<div class="row" style="width: 102%;">
							<div class="col-md-6">
								<div class="nirvana-card-color card">
									<div class="card-header" style="padding-bottom: 0;">
										<!-- 										<center> -->
										<h3 class="card-title" id="detailsHead"
											style="font-weight: bolder;"></h3>

										<!-- 										</center> -->
									</div>
									<div class="card-body">
										<div class="row" style="font-size: 12px;">
											<div class="col-md-6">
												<div class="row">
													<label class="nirvana">Description -</label><span
														class="nirvana" id="description"> </span>
												</div>
												<div class="row">
													<label class="nirvana">Source IP -</label><span
														class="nirvana" id="sourceIP"> </span><i
														class="fa fa-spinner fa-spin" id="headerspinner4"
														style="font-size: 10px; position: absolute; left: 27%; top: 27%;"></i>
												</div>
												<div class="row">
													<label class="nirvana">Destination IP -</label><span
														class="nirvana" id="destinationIP"> </span><i
														class="fa fa-spinner fa-spin" id="headerspinner6"
														style="font-size: 10px; position: absolute; left: 35%; top: 52%;"></i>
												</div>
												<div class="row">
													<label class="nirvana">Network -</label><span
														class="nirvana" id="network"> </span>
												</div>
											</div>
											<div class="col-md-6">
												<div class="row">
													<label class="nirvana">Offense Type -</label><span
														class="nirvana" id="OffenseType"> </span>
												</div>
												<div class="row">
													<label class="nirvana">Event Flow Count -</label><span
														class="nirvana" id="eventFlowCount"> </span><i
														class="fa fa-spinner fa-spin" id="headerspinner5"
														style="font-size: 10px; position: absolute; left: 42%; top: 27%;"></i>
												</div>
												<div class="row">
													<label class="nirvana">Assigned to -</label><span
														class="nirvana" id="assignedto"></span><i
														class="fa fa-spinner fa-spin" id="headerspinner7"
														style="font-size: 10px; position: absolute; left: 31%; top: 53%;"></i>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div>
						<div class="row" style="width: 102%;">
							<input type="hidden" id="rule" name="rule" value="${rule_val}">
							<input type="hidden" id="ip_add" name="ip_add" value="${ip_val}">
							<!-- 							<div class="col-md-12"> -->
							<!-- 								<div class="card"> -->
							<!-- 									<div class="card-header"> -->
							<!-- 										<center> -->
							<!-- 											<h3 class="card-title" id="detailsHead"></h3> -->
							<!-- 										</center> -->
							<!-- 									</div> -->
							<!-- 								</div> -->
							<!-- 							</div> -->
						</div>
						<div class="row" id="ipwisedata" style="display: none">

							<div class="col-md-4 grid-margin stretch-card">
								<div class="card">
									<div class="card-header">
										<center>
											<h3 class="card-title" id="detailschartHead2"></h3>
										</center>
									</div>
									<div class="card-body">

										<table class="table table1 table-striped">

											<tr>

												<td class="text-wrap width-100"><b
													style="color: white;">Log Source :</b><font size="small"
													color="#DCDCDC"> <span id="ipaddress"></span></font></td>


											</tr>
											<tr></tr>
											<tr>

												<td class="text-wrap width-100"><b
													style="color: white;">Device Type : </b><font size="small"
													color='#DCDCDC'> <span id="device_type"></span></font></td>

											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100"><b style="color: white">Branch
														Name :</b> <font size="small" color='#DCDCDC'> <span
														id="branch_name"></span></font></td>



											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100"><b style="color: white">City
														:</b> <font size="small" color='#DCDCDC'> <span
														id="city"></span></font></td>



											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100"><b style="color: white">Region
														:</b> <font size="small" color='#DCDCDC'> <span
														id="region"></span></font></td>



											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100"><b style="color: white">Customer
														Name :</b> <font size="small" color='#DCDCDC'> <span
														id="cust"></span></font></td>



											</tr>
											<tr></tr>

											<tr>
												<td class="text-wrap width-100"><b style="color: white">SubCustomer
														Name :</b> <font size="small" color='#DCDCDC'> <span
														id="subcust"></span></font></td>



											</tr>
											<tr></tr>
											<tr></tr>




										</table>
										<!-- 									<h4 class="card-title">Event of Source IP</h4> -->
										<!-- 																			<canvas id="pieChartsourceip"  height="200"></canvas> -->

									</div>
								</div>
							</div>
							<!-- 							<div class="col-md-8 grid-margin stretch-card"> -->
							<!-- 								<div class="card"> -->
							<!-- 									<div class="card-header"> -->
							<!-- 										<center> -->
							<!-- 											<h3 class="card-title" id="detailschartHead1"></h3> -->
							<!-- 										</center> -->
							<!-- 									</div> -->
							<!-- 									<div class="card-body"> -->
							<!-- 																			<h4 class="card-title">Event of Source IP</h4> -->
							<!-- 																			<canvas id="pieChartsourceip"></canvas> -->
							<!-- 										style="height:100px" -->
							<!-- 										<canvas id="lineChartsourceip" height=100></canvas> -->
							<!-- 									</div> -->
							<!-- 								</div> -->
							<!-- 							</div> -->
							<div class="col-md-8 grid-margin stretch-card">
								<div class="card">
									<div class="card-header">
										<center>
											<h3 class="card-title" id="detailschartHead1"></h3>
										</center>
									</div>
									<div class="card-body">
										<!-- 									<h4 class="card-title">Event of Source IP</h4> -->
										<!-- 									<canvas id="pieChartsourceip"></canvas> -->
										<!-- style="height:100px" -->
										<canvas id="lineChartsourceiphrs" height=100></canvas>
									</div>
								</div>
							</div>
						</div>
						<div class="row" style="width: 102%;">
							<input type="hidden" id="rule" name="rule" value="${rule_val}">
							<input type="hidden" id="ip_add" name="ip_add" value="${ip_val}">
							<div class="col-md-12">
								<div class="nirvana-card-color card" id="tohideonloadid">
									<div class="card-header" style="display: none;">
										<center>
											<h3 class="card-title" id="detailsHead85"></h3>
										</center>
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

											<center>
												<i class="fa fa-spinner fa-spin" id="headerspinner1"
													style="font-size: 24px"></i> <i
													class="fa fa-spinner fa-spin" id="loaderrrr"
													style="font-size: 47px; position: absolute; left: 51%; top: 46%; display: none;"></i>
											</center>

										</div>
										<div class="row">
											<div class="col-md-5"></div>
											<div class="col-md-2">

												<button id="loadmore" type="button"
													class="pull-right btn btn-primary"
													style="display: none; margin-right: 22%;"
													onclick="load_more_();">
													<span>Load More</span>
												</button>


											</div>
											<div class="col-md-5"></div>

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

												<td class="text-wrap width-100" style="border-top: none"><b
													style="color: white;">ID :</b><font size="small"
													color='#DCDCDC'> <span id="id"></span><i
														class="fa fa-spinner fa-spin" id="headerspinner8"
														style="font-size: 11px"></i></font></td>



											</tr>
											<tr></tr>
											<tr>

												<td class="text-wrap width-100" style="border-top: none"><b
													style="color: white;">Name :</b><font size="small"
													color="#DCDCDC"> <span id="name"></span><i
														class="fa fa-spinner fa-spin" id="headerspinner9"
														style="font-size: 11px"></i></font></td>


											</tr>
											<tr></tr>
											<tr>

												<td class="text-wrap width-100" style="border-top: none"><b
													style="color: white;">Data Source : </b><font size="small"
													color='#DCDCDC'> <span id="datasource"></span><i
														class="fa fa-spinner fa-spin" id="headerspinner10"
														style="font-size: 11px"></i></font></td>

											</tr>
											<tr></tr>
											<tr>


												<td class="text-wrap width-100" style="border-top: none"><b
													style="color: white;"> Platforms : </b><font size="small"
													color='#DCDCDC'> <span id="platform"></span><i
														class="fa fa-spinner fa-spin" id="headerspinner11"
														style="font-size: 11px"></i></font></td>


											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100" style="border-top: none"><b
													style="color: white;">Detection :</b> <font size="small"
													color='#DCDCDC'> <span id="detection"></span><i
														class="fa fa-spinner fa-spin" id="headerspinner12"
														style="font-size: 11px"></i></font></td>



											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100" style="border-top: none"><b
													style="color: white;">Defense Bypassed :</b> <font
													size="small" color='#DCDCDC'> <span id="defension"></span><i
														class="fa fa-spinner fa-spin" id="headerspinner13"
														style="font-size: 11px"></i></font></td>



											</tr>
											<tr>



											</tr>
											<tr>
												<td class="text-wrap width-100" style="border-top: none"><b
													style="color: white;">Tactic :</b><font size="small"
													color="gray"> <span id='#DCDCDC'></span><i
														class="fa fa-spinner fa-spin" id="headerspinner14"
														style="font-size: 11px"></i></font></td>
											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100" style="border-top: none"><b
													style="color: white">Description :</b> <font size="small"
													color='#DCDCDC'> <span id="description"></span><i
														class="fa fa-spinner fa-spin" id="headerspinner15"
														style="font-size: 11px"></i></font></td>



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
											name="valuehidden" id="valuehidden" /> <input type="hidden"
											name="srporthidden" id="srporthidden" /> <input
											type="hidden" name="destiphidden" id="destiphidden" /> <input
											type="hidden" name="destporthidden" id="destporthidden" />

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
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/offensesSummary.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js">
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<script
		src="https://cdnjs.cloudflare.com/ajax/libs/date-fns/1.30.1/date_fns.js"></script>
	<script
		src="https://cdn.jsdelivr.net/npm/chartjs-adapter-date-fns/dist/chartjs-adapter-date-fns.bundle.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<!-- inject:js -->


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
		src="<%=request.getContextPath()%>/static/AdminPro/js/pdf/exporting.src.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/pdf/highcharts.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/pdf/offline-exporting.src.js"></script>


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
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
	<script>
		$(document).ready(
				function() {

					/* Centering the modal vertically */
					function alignModal() {
						var modalDialog = $(this).find(".modal-dialog");
						modalDialog.css("margin-top", Math.max(0, ($(window)
								.height() - modalDialog.height()) / 2));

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