<%@ page contentType="text/html; charset=UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SIEM</title>
<%--<link rel="stylesheet" href="<%=request.getContextPath()%>/static/assets/css/font-awesome.min.css"> --%>
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">

<!-- Daterange picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.css">

<!-- Date Picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css">
<!-- Date Time Picker -->
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.css">
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.min.css">


<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.min.css"
	rel="stylesheet" />
<!-- <link
	href="http://ajax.googleapis.com/ajax/libs/jqueryui/1.8.16/themes/ui-lightness/jquery-ui.css"
	rel="stylesheet" type="text/css" /> -->

<link
	href="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.css"
	rel="stylesheet" />
<!-- <link rel="stylesheet"
	href="http://code.jquery.com/ui/1.12.1/themes/smoothness/jquery-ui.css"> -->

<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">

/*  td { word-wrap: break-word;max-width:2000px; }              */
</style>
<style type="text/css">
.ui-widget-content {
	border: 1px solid #aaaaaa;
	background: #343a40;
	color: #ffffff;
	font-size: small;
}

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

.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.dataTables_scrollBody::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #454d55;
}

.focusedRow {
	font-weight: bold;
	text-shadow: 1px 1px 0px #EEE;
	color: #111;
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
	font-size: 12px;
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

select {
	border: none;
	background: transparent;
	/*background-color: blue;*/
	-webkit-appearance: none;
	-moz-appearance: none;
	appearance: none;
	width: 180px;
	height: 34px;
	padding-top: 0px;
	background-size: 20px;
	color: #ffffff;
	font-size: 30px;
}

select option {
	color: #424146;
	background: #ffffff;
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

.btn-default {
	color: #333;
	background-color: #4C4C4C;
	border-color: none;
}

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

.searchBAr-color {
	background-color: #13152a !important;
	color: white;
	border-block-end-color: grey;
	border-block-start-color: grey;
	border-left-color: grey;
	border-right-color: grey;
}

.table-hover tbody tr:hover td {
	background: #414564;
	color: white;
	/*  opacity: 1; */
}

::placeholder { /* Chrome, Firefox, Opera, Safari 10.1+ */
	color: white;
}

table.dataTable tbody>tr.selected, table.dataTable tbody>tr>.selected {
	background-color: #414564;
}

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
}

.dark-mode .nav-tabs .nav-link.active {
	background-color: #13152a;
	border-color: #7d7f81 #56606a transparent #56606a;
	color: #fff;
}

.dark-mode .nav-tabs .nav-link {
	background: #0000006e;
	color: #ffffff;
	border-radius: 0;
	border: 1px solid #2c2e33;
	padding: 0.75rem 1.5rem;
}

.widget-list {li { a { &:hover {
        text-decoration : underline;
	
}

}
}
}
.widget { .card-header { background:#fff;a { width:100%;
	display: block; &: after { content : "+";
	position: absolute;
	right: 40px;
	top: .9rem;
	transition: transform .25s ease-in-out;
}

&
:hover, &:focus {
	text-decoration: none;
}

&
[aria-expanded="true"] { &:after { transform:rotate(45deg);
	
}

}
}
}
.card-block {
	padding: 0 1.3rem;
	.
	widget-list
	{
	li
	{
	margin-bottom
	:
	4px;
}

}
}
}
.table-striped>tbody>tr:nth-of-type(odd)>* { -
	-bs-table-accent-bg: rgb(0 0 0/ 12%);
	color: #ffffff;
}

.ui-widget.ui-widget-content {
	border: 1px solid #d3d3d300;
}

.ui-widget-content {
	border: 1px solid #aaaaaa;
	background: #13152a;
	color: #ffffff;
	font-size: small;
}

.ui-menu .ui-menu-item {
	margin: 4px 0;
	border: 1px solid transparent;
}

.ui-state-highlight, .ui-widget-content .ui-state-highlight,
	.ui-widget-header .ui-state-highlight {
	border: 0px solid #fcefa100;
	background: #1e1e2f url(images/ui-bg_glass_55_fbf9ee_1x400.png) 50% 50%
		repeat-x;
	color: #ffffff;
	font-weight: normal;
	margin: 3px;
}

.zc-body {
	background-color: #13152a;
	font: 100%/1.5 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif,
		'Comic Sans';
}

.chart--container {
	background-color: #13152a;
	min-height: 530px;
	width: 100%;
	height: 100%;
}

#day {
	color: #2196F3;
}

#day {
	margin-top: 20px;
	margin-right: 20px;
	font-size: 25px;
	float: right;
}

#date-picker-container {
	margin-left: 25px;
}

[data-period] {
	margin: 5px;
	padding: 10px 10px;
	background-color: #2196F3;
	color: #13152a;
	display: inline-block;
}

[data-period]:hover {
	cursor: pointer;
	opacity: .7;
}

#date-picker-container div {
	display: inline-block;
}

#date-from, #date-to {
	margin-right: 6px;
	margin-left: 6px;
	color: #2196F3;
}

.active {
	background: #13152a;
}

.zc-ref {
	display: none;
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
					style="margin-left: -9%;">
					<div>

						<div class="row"
							style="border-bottom: 1px solid #2c2e33 !important;">

							<div class="col-md-2" style="padding: 0%;">
								<div class="nirvana-card-color card"
									style="min-height: 99%; max-height: 99%; padding: 6%;">

									<!-- Collapse Panel 1-->
									<div class="row"
										style="border-bottom: 1px solid #2c2e33 !important;">
										<div class="col-md-12">
											<a role="button" class="btn btn-primary"
												style="background-color: transparent; border-color: transparent;"
												onclick="location.href='/SecureIT-SIEM/dashboard/DashboardML';">
												<p class="d-flex">
													<strong class="text-uppercase">Overall</strong>
												</p>
											</a>



										</div>
									</div>



									<div class="row"
										style="border-bottom: 1px solid #2c2e33 !important;">
										<div class="col-md-12">

											<a data-toggle="collapse" href="#collapseExample1"
												role="button" aria-expanded="false"
												aria-controls="collapseExample1" class="btn btn-primary"
												style="background-color: transparent; border-color: transparent;">
												<p class="d-flex">
													<strong class="text-uppercase">Insider Threats</strong>&nbsp;<i
														class="fa fa-angle-down"></i>
												</p>
											</a>
											<div id="collapseExample1" class="collapse shadow-sm">
												<div
													style="background-color: transparent; width: 106%; box-shadow: none;">
													<div style="padding: 0%;">
														<ul id="menu">
															<li><a onclick="onclickDatadeletion()"
																style="display: block; width: 201px; color: #fffefe8f;">Data
																	deletion</a></li>
															<li><a onclick="onclickLogonSuccess()"
																style="display: block; width: 201px; color: #fffefe8f;">Logon
																	Success</a></li>
															<li><a onclick="onclickInsiderthreats()"
																style="display: block; width: 201px; color: #fffefe8f;">Other
																	Insider threats</a></li>
														</ul>


													</div>
												</div>
											</div>
										</div>
									</div>


									<div class="row"
										style="border-bottom: 1px solid #2c2e33 !important;">
										<div class="col-md-12">
											<a data-toggle="collapse" href="#collapseExample2"
												role="button" aria-expanded="false"
												aria-controls="collapseExample1" class="btn btn-primary"
												style="background-color: transparent; border-color: transparent;">
												<p class="d-flex">
													<strong class="text-uppercase">Data Exfiltration</strong>&nbsp;<i
														class="fa fa-angle-down"></i>
												</p>
											</a>
											<div id="collapseExample2" class="collapse shadow-sm">
												<div
													style="background-color: transparent; width: 106%; box-shadow: none;">
													<div style="padding: 0%;">
														<ul id="menu2">
															<li><a onclick="onclickExfiltrationBuildUp()"
																style="display: block; width: 201px; color: #fffefe8f;">Data
																	Exfiltration Build-Up</a></li>
															<li><a onclick="onclickDataHoarding()"
																style="display: block; width: 201px; color: #fffefe8f;">Data
																	Hoarding</a></li>
															<li><a onclick="onclickDataUploadAnomalies()"
																style="display: block; width: 201px; color: #fffefe8f;">Data
																	Upload Anomalies</a></li>
														</ul>
													</div>
												</div>
											</div>
										</div>
									</div>

									<div class="row"
										style="border-bottom: 1px solid #2c2e33 !important;">
										<div class="col-md-12" style="margin-left: -6%;">
											<a data-toggle="collapse" href="#collapseExample3"
												role="button" aria-expanded="false"
												aria-controls="collapseExample1" class="btn btn-primary"
												style="background-color: transparent; border-color: transparent;">
												<p class="d-flex" style="margin-right: 6%;">
													<strong class="text-uppercase">Compromised
														Accounts</strong>&nbsp;<i class="fa fa-angle-down"></i>
												</p>
											</a>
											<div id="collapseExample3" class="collapse shadow-sm"
												style="margin-left: 8%;">
												<div
													style="background-color: transparent; width: 114%; box-shadow: none;">
													<div style="padding: 0%;">
														<ul id="menu3">
															<li><a onclick="onclickLogonFailure()"
																style="display: block; width: 201px; color: #fffefe8f;">Logon
																	Failure</a></li>
															<li><a
																onclick="onclickMaliciousSoftwareInstallation()"
																style="display: block; width: 201px; color: #fffefe8f;">Malicious
																	Software Installation</a></li>
															<li><a onclick="onclickOtherAccountCompromise()"
																style="display: block; width: 201px; color: #fffefe8f;">Other
																	Account Compromise</a></li>
														</ul>
													</div>
												</div>
											</div>


										</div>
									</div>
									<div class="row"
										style="border-bottom: 1px solid #2c2e33 !important;">
										<div class="col-md-12">
											<a role="button" class="btn btn-primary"
												style="background-color: transparent; border-color: transparent;"
												onclick="createsjobs()">
												<p class="d-flex">
													<strong class="text-uppercase">Created Jobs</strong>
												</p>
											</a>



										</div>
									</div>

								</div>
							</div>

							<div class="col-md-10" style="padding: 0%;" id="frontpageid">
								<div class="row" style="margin-left: 1%">
									<button class="btn" onclick="addmodule();"
										style="background-color: seagreen; margin-left: 7px; width: fit-content;">
										<a href="#" style="color: #fffffd;"><i
											class="fa fa-plus-square-o" aria-hidden="true"></i>Add
											Modules</a>
									</button>

								</div>
								<br>





								<div class="row" style="margin-left: 0%">
									<div class="col-md-12 grid-margin stretch-card">

										<div class="nirvana-card-color card">
											<div class="box-body">
												<h4 class="card-title">
													Event Summary for all Devices - <span
														class="nirvana-summary-value ">24 hrs</span>
												</h4>


												<div class="btn-group pull-right"
													style="margin-left: -1%; margin-top: 0%;">
													<button class="btn dropdown-toggle" data-toggle="dropdown"
														aria-expanded="false" id="buttonchart">
														<a href="#" onclick="get()"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-bar-chart fa-2x" aria-hidden="true"></i></span></a>
													</button>
													<ul class="dropdown-menu"
														aria-labelledby="dropdownCenterBtn"
														style="min-width: 1%; position: absolute; will-change: transform; top: 0px; left: 56px; transform: translate3d(-50px, 42px, 0px);">
														<li><a class="dropdown-item" href="#"
															onclick="showbarchart()"><span
																class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																	class="fa fa-bar-chart" aria-hidden="true"></i></span></a></li>
														<li><a class="dropdown-item" href="#"
															onclick="showlinechart()"><span
																class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																	class="fa fa-line-chart" aria-hidden="true"></i></span></a></li>
														<li><a class="dropdown-item" href="#"
															onclick="showpiechart()"><span
																class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																	class="fa fa-pie-chart" aria-hidden="true"></i></span></a></li>
													</ul>



												</div>



												<br>

												<div Style="" id="datehourChartdiv">
													<canvas id="datehourChart" width="400" height="110"></canvas>
												</div>
												<div Style="display: none;" id="chartJSContainerdiv">
													<canvas id="chartJSContainer" width="400" height="110"></canvas>
												</div>
												<div Style="display: none;" id="pieCharthostdiv">
													<center>
														<canvas id="pieCharthost" width="400" height="200"></canvas>
													</center>

													<center>
														<div class="example customeTable" id="legendTablehost"
															style="max-height: 150px; overflow: auto; width: 30%; margin-right: 5%;"></div>
													</center>


												</div>
											</div>
										</div>
									</div>
								</div>


								<div class="row" style="margin-left: 0%">
									<div class="nirvana-card-color card"
										style="width: 99%; margin-left: 1%;">
										<div class="card-header" id="detailsHead">
											<center>
												<h3 class="card-title">
													Event Summary for all Devices : <i
														class="fa fa-spinner fa-spin" id="headerspinner"
														style="display: none; font-size: 24px"></i> <span
														class="nirvana-summary-value" id="hrs">
												</h3>
											</center>
										</div>
										<div class="box-body">
											<div>
												<table class="table" style="margin-left: 1%">

												</table>

											</div>

										</div>


										<div class="box-body">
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
							</div>

							<div class="col-md-10" style="padding: 0%; display: none;"
								id="createdjobdiv">

								<div class="row" style="margin-left: 0%;" id="firstjobdiv">
									<div class="col-md-12 grid-margin stretch-card">

										<div class="nirvana-card-color card" style="padding: 1%;">

											<table id="example" class="display" cellspacing="0"
												width="100%">
												<thead>
													<tr>
														<th style="width: 22px;"></th>
														<th>ID</th>
														<th>Description</th>
														<th>Processed Records</th>
														<th>Memory Status</th>
														<th>Job Status</th>
														<th>Datafeed State</th>
														<th>Timestamp</th>
														<th>Action</th>
													</tr>
												</thead>

											</table>
										</div>


									</div>
								</div>


								<div class="row" style="margin-left: 0%; display: none;"
									id="selectedjobdiv">
									<div class="col-md-12 grid-margin stretch-card">

										<div class="nirvana-card-color card" style="padding: 1%;">

											<div id="myChart" class="chart--container">
												<div id="date-picker-container">

													<div>
														<b>From:</b> <span id="date-from">1/31/19</span>
													</div>
													<div>
														<b>To:</b> <span id="date-to">6/17/19</span>
													</div>
													<div id="day"></div>
												</div>

											</div>
											<br> <br>

											<table id="example1" class="display" cellspacing="0"
												width="100%">
												<thead>
													<tr>
														<th style="width: 22px;"></th>
														<th>Time</th>
														<th>Severity</th>
														<th>Detector</th>

														<th>Actual</th>
														<th>Typical</th>
														<th>Description</th>

													</tr>
												</thead>

											</table>



										</div>


									</div>
								</div>


							</div>

							<div class="col-md-10" style="padding: 0%; display: none;"
								id="Secondpageid">
								<div class="row" style="margin-left: 1%">
									<button class="btn" onclick="backmodule();"
										style="background-color: seagreen; margin-left: 7px; width: fit-content;">
										<a href="#" style="color: #fffffd;"><i
											class="fa fa-arrow-left" aria-hidden="true"></i>Back</a>
									</button>

								</div>
								<br>
								<div class="row" style="margin-left: 0%">

									<div class="nirvana-card-color card"
										style="width: 99%; margin-left: 1%;">

										<div class="row">

											<div class="col-md-2" style="padding: 0%;">
												<div class="card"
													style="background-color: #0b0d22; min-height: 100%; max-height: 100%; padding: 7%;">

													<h5>Settings</h5>
													<ul id="settinguiid">

														<li><a onclick="Businesshours()">Business Hours</a></li>

													</ul>
													<h5>Configuration</h5>
													<ul>

														<li><a onclick="riskcostm()">Risk Customization</a></li>

													</ul>



												</div>
											</div>

											<div class="col-md-10" id="BusinesshoursDiv"
												style="padding: 0%; display: none;">

												<div
													style="padding: 2%; background-color: #13152a !important;">

													<span
														style="border-bottom: 1.5px solid white; font-size: 20px;">Buisness
														hours</span><br> <br>

													<div class="row">
														<label style="font-weight: 100;">Select Hours :</label><br>
														<label for="buisnessfromhours"
															style="width: fit-content; font-weight: 100;">From</label>
														<select id="buisnessfromhours" name="buisnessfromhours"
															style="width: 8%;">
															<option value="-1"></option>
														</select>&nbsp;&nbsp; <label for="buisnesstohours"
															style="width: fit-content; font-weight: 100;">To</label>
														<select id="buisnesstohours" name="buisnesstohours"
															style="width: 8%; font-weight: 100;">
															<option value="-1"></option>
														</select>

													</div>
													<br> <br>


													<div class="row">
														<label for="buisnessdays"
															style="width: fit-content; font-weight: 100;">Select
															Days :</label> <br> <select id="buisnessdays"
															name="buisnessdays" style="width: 30%;"
															multiple="multiple">
															<option value="Monday">Monday</option>
															<option value="Tuesday">Tuesday</option>
															<option value="Wednesday">Wednesday</option>
															<option value="Thursday">Thursday</option>
															<option value="Friday">Friday</option>
															<option value="Saturday">Saturday</option>
															<option value="Sunday">Sunday</option>
														</select>

													</div>
													<br>

													<div class="row">

														<button class="btn" onclick="backmodule();"
															style="background-color: seagreen; width: fit-content; margin-left: 12px;">
															<a href="#" style="color: #fffffd;">update</a>
														</button>
													</div>


												</div>




											</div>

											<div class="col-md-10" id="riskcostDiv"
												style="padding: 0%; display: none;">




												<ul class="nav nav-tabs" role="tablist">
													<li class="nav-item"><a class="nav-link active"
														data-toggle="tab" href="#overall" role="tab">Overall</a></li>
													<li class="nav-item"><a class="nav-link"
														data-toggle="tab" href="#Insider" role="tab">Insider
															Threats</a></li>
													<li class="nav-item"><a class="nav-link"
														data-toggle="tab" href="#Data" role="tab">Data
															Exfiltration</a></li>
													<li class="nav-item"><a class="nav-link"
														data-toggle="tab" href="#Compromised" role="tab">Compromised
															Account</a></li>

												</ul>

												<div class="tab-content"
													style="padding: 2%; background-color: #13152a !important;">
													<div class="tab-pane active" id="overall" role="tabpanel">

														<div class="row">
															<label for="threats">Threats</label> <select id="threats"
																name="threats"
																style="height: 35px; width: 95%; margin-left: 1px; font-size: 13px;"
																data-toogle="tooltip">
																<option value="-1">Please Select Threats</option>





															</select> <a style="width: fit-content; margin-top: 1%;"
																onclick="addoverallmodule()"><i class="fa fa-plus"
																aria-hidden="true"></i></a>

														</div>
														<br>

														<div class="row">

															<table class="table table-bordered table-striped"
																id="overallthreatstable">

																<thead>
																	<tr>

																		<th>Category</th>
																		<th>Weight</th>
																		<th>Decay factor</th>



																	</tr>

																</thead>
																<thead id="overallthreatstable_main">
																</thead>

															</table>


														</div>
														<br>
														<div class="row">

															<button class="btn" onclick="backmodule();"
																style="background-color: seagreen; width: fit-content; margin-left: 12px;">
																<a href="#" style="color: #fffffd;">update</a>
															</button>
														</div>



													</div>
													<div class="tab-pane" id="Insider" role="tabpanel">


														<table id="detail_table"
															class="table table-bordered table-striped">

															<thead>
																<tr>
																	<th>Category</th>
																	<th>Weight</th>
																	<th>Decay factor</th>
																</tr>
															</thead>
															<tbody id="childtabledata">

															</tbody>
														</table>
														<br>

														<div class="row">

															<button class="btn" onclick="backmodule();"
																style="background-color: seagreen; width: fit-content; margin-left: 12px;">
																<a href="#" style="color: #fffffd;">update</a>
															</button>
														</div>






													</div>
													<div class="tab-pane" id="Data" role="tabpanel">

														<table id="detail_table2"
															class="table table-bordered table-striped">

															<thead>
																<tr>
																	<th>Category</th>
																	<th>Weight</th>
																	<th>Decay factor</th>
																</tr>
															</thead>
															<tbody id="childtabledata2">

															</tbody>
														</table>
														<br>

														<div class="row">

															<button class="btn" onclick="backmodule();"
																style="background-color: seagreen; width: fit-content; margin-left: 12px;">
																<a href="#" style="color: #fffffd;">update</a>
															</button>
														</div>



													</div>
													<div class="tab-pane" id="Compromised" role="tabpanel">

														<table id="detail_table3"
															class="table table-bordered table-striped">

															<thead>
																<tr>
																	<th>Category</th>
																	<th>Weight</th>
																	<th>Decay factor</th>
																</tr>
															</thead>
															<tbody id="childtabledata3">

															</tbody>
														</table>
														<br>


														<div class="row">

															<button class="btn" onclick="backmodule();"
																style="background-color: seagreen; width: fit-content; margin-left: 12px;">
																<a href="#" style="color: #fffffd;">update</a>
															</button>
														</div>



													</div>
												</div>





											</div>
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
											<span class="nirvana-summary-value" aria-hidden="true">&times;</span>
										</button>
										<h4 class="modal-title" id="myLargeModalLabel"
											style="margin-right: 45%">Details</h4>

									</div>
									<div class="modal-body" style="width: fit-content;">
										<table class="table table1 table-striped">

											<tr>

												<td class="text-wrap width-100" style="border-top: none"><b
													style="color: white;">ID :</b><font size="small"
													color='#DCDCDC'> <span class="nirvana-summary-value"
														id="id"></span></font></td>



											</tr>
											<tr></tr>
											<tr>

												<td class="text-wrap width-100" style="border-top: none"><b
													style="color: white;">Name :</b><font size="small"
													color="#DCDCDC"> <span class="nirvana-summary-value"
														id="name"></span></font></td>


											</tr>
											<tr></tr>
											<tr>

												<td class="text-wrap width-100" style="border-top: none"><b
													style="color: white;">Data Source : </b><font size="small"
													color='#DCDCDC'> <span class="nirvana-summary-value"
														id="datasource"></span></font></td>

											</tr>
											<tr></tr>
											<tr>


												<td class="text-wrap width-100" style="border-top: none"><b
													style="color: white;"> Platforms : </b><font size="small"
													color='#DCDCDC'> <span class="nirvana-summary-value"
														id="platform"></span></font></td>


											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100" style="border-top: none"><b
													style="color: white;">Detection :</b> <font size="small"
													color='#DCDCDC'> <span class="nirvana-summary-value"
														id="detection"></span></font></td>



											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100" style="border-top: none"><b
													style="color: white;">Defense Bypassed :</b> <font
													size="small" color='#DCDCDC'> <span
														class="nirvana-summary-value" id="defension"></span></font></td>



											</tr>
											<tr>



											</tr>
											<tr>
												<td class="text-wrap width-100" style="border-top: none"><b
													style="color: white;">Tactic :</b><font size="small"
													color="gray"> <span class="nirvana-summary-value"
														id='#DCDCDC'></span></font></td>
											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100" style="border-top: none"><b
													style="color: white">Description :</b> <font size="small"
													color='#DCDCDC'> <span class="nirvana-summary-value"
														id="description"></span></font></td>



											</tr>
										</table>


										<br>
									</div>
								</div>
							</div>
						</div>












						<div class="modal fade bs-example-modal-lg modal-default1111"
							id="addaliasModel" tabindex="-1" role="dialog"
							aria-labelledby="myLargeModalLabel" aria-hidden="true"
							style="margin-left: 10%">
							<div class="modal-dialog" style="width: 400%;">
								<div class="modal-content"
									style="width: 64%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -8%; margin-top: 18%;">
									<div class="modal-header"
										style="background-color: #337AB7; padding: 0.3rem 1rem">
										<button type="button" class="close" data-dismiss="modal"
											aria-label="Close"
											style="margin-right: -64%; margin-top: -3%">
											<span class="nirvana-summary-value" aria-hidden="true">&times;</span>
										</button>
										<h4 class="modal-title" style="margin-right: 42%"
											id="myLargeModalLabel">Add Alias</h4>

									</div>
									<div class="modal-body">

										<div class='row'>
											<div class="col-md-12">
												<label style="font-style: normal; font-size: 14px;">Querry</label>
												<input type="text" id="Querry" name="Querry"
													style="width: 100%" class="form-control" readonly>

											</div>
										</div>
										<br>
										<div class='row'>
											<div class="col-md-12">
												<label style="font-style: normal; font-size: 14px;">Add
													Alias</label> <input type="text" id="Alias" name="Alias"
													style="width: 100%" class="form-control">

											</div>
										</div>


										<br>
										<div class="row">
											<div class="col-md-12">
												<div class="col-md-2"></div>
												<div class="col-md-8" style="margin-left: 29%">
													<input type="button" class="btn btn-primary m-t-10"
														id="AddAlias" name="AddAlias" value="Add"
														onclick="AddAlias();">
												</div>
												<div class="col-md-2"></div>
											</div>
										</div>
										<br>
									</div>
								</div>
							</div>
						</div>

						<div class="modal fade bs-example-modal-lg modal-default1111"
							id="LoadAliasModel" tabindex="-1" role="dialog"
							aria-labelledby="myLargeModalLabel" aria-hidden="true"
							style="margin-left: 10%">
							<div class="modal-dialog" style="width: 400%;">
								<div class="modal-content"
									style="width: 64%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -8%; margin-top: 18%;">
									<div class="modal-header"
										style="background-color: #337AB7; padding: 0.3rem 1rem">
										<button type="button" class="close" data-dismiss="modal"
											aria-label="Close"
											style="margin-right: -64%; margin-top: -3%">
											<span class="nirvana-summary-value" aria-hidden="true">&times;</span>
										</button>
										<h4 class="modal-title" style="margin-right: 42%"
											id="myLargeModalLabel">Load Querry</h4>

									</div>
									<div class="modal-body">

										<div class="form-group">
											<label for="region">Select Alias</label>
											<div class="form-group" id="AliasDiv">
												<select class="form-control" id="Selectalias"
													name="Selectalias" style="height: 34px;">

												</select>
											</div>
										</div>
										<br>
										<div class="form-group">
											<label for="region">Querry</label>
											<div class="form-group" id="QuerryDiv">
												<input class="form-control" id="Selectquerry"
													name="Selectquerry" style="height: 34px;">


											</div>
										</div>


										<br>
										<div class="row">
											<div class="col-md-12">
												<div class="col-md-2"></div>
												<div class="col-md-8" style="margin-left: 29%">
													<input type="button" class="btn btn-primary m-t-10"
														id="OnclickGetQuerry" name="OnclickGetQuerry"
														value="Load Querry" onclick="OnclickGetQuerry();">
												</div>
												<div class="col-md-2"></div>
											</div>
										</div>
										<br>
									</div>
								</div>
							</div>
						</div>

						<div class="modal fade bs-example-modal-lg modal-default1111"
							id="actionTakenModel" tabindex="-1" role="dialog"
							aria-labelledby="myLargeModalLabel" aria-hidden="true"
							style="margin-left: 5%">
							<div class="modal-dialog" style="width: 400%;">
								<div class="modal-content"
									style="width: 150%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -35%">
									<div class="modal-header"
										style="background-color: #337AB7; padding: 0.3rem 1rem">
										<button type="button" class="close" data-dismiss="modal"
											aria-label="Close"
											style="margin-right: -60%; margin-top: -3%">
											<span class="nirvana-summary-value" aria-hidden="true">&times;</span>
										</button>
										<h4 class="modal-title" style="margin-right: 35%"
											id="myLargeModalLabel">Taken Action Details</h4>

									</div>
									<div class="modal-body" style="width: fit-content;">

										<div class="row">
											<table class="table table1 table-striped">
												<!-- 												<tr style="color: white; background-color: #484848"> -->
												<!-- 													<td><h6 style="margin-top: 0; margin-bottom: 0">Event -->
												<!-- 															Parameter</h6></td> -->
												<!-- 	
																							</tr> -->

												<tr style="color: white">

													<td style="border-top: none"><b>Action Taken :</b> <span
														class="nirvana-summary-value" id="takenaction"></span></td>
												</tr>
												<tr style="color: white" id="srip1">
													<td style="border-top: none"><b> Source IP : </b><span
														class="nirvana-summary-value" id="event_srip"></span></td>
												</tr>
												<tr style="color: white" id="srport1">
													<td style="border-top: none"><b> Source Port: </b><span
														class="nirvana-summary-value" id="event_srport"></span></td>
												</tr>
												<tr style="color: white">

													<td style="border-top: none"><b>Event Date :</b> <span
														class="nirvana-summary-value" id="Date1"></span></td>
												</tr>
												<tr style="color: white">
													<td style="border-top: none"><b> Destination : </b><span
														class="nirvana-summary-value" id="ip_address1"></span></td>
												</tr>
												<tr style="color: white">
													<td style="border-top: none"><b> Param : </b><span
														class="nirvana-summary-value" id="event_param"></span></td>
												</tr>
												<tr style="color: white">
													<td style="border-top: none"><b> Threat : </b><span
														class="nirvana-summary-value" id="event_threat"></span></td>
												</tr>
												<tr style="color: white">
													<td style="border-top: none"><b> Value : </b><span
														class="nirvana-summary-value" id="event_value"
														class='text-wrap width-100'></span></td>
												</tr>

												<tr style="color: white">
													<td style="border-top: none"><b> Message : </b><span
														class="nirvana-summary-value" id="event_msg"
														class='text-wrap width-100'></span></td>
												</tr>
											</table>
										</div>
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
											<span class="nirvana-summary-value" aria-hidden="true">&times;</span>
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

													<td style="border-top: none"><b>Destination :</b> <span
														class="nirvana-summary-value" id="ip_address"></span></td>
												</tr>
												<tr style="color: white">
													<td style="border-top: none"><b> Source : </b><span
														class="nirvana-summary-value" id="srcip"></span></td>
												</tr>
												<tr style="color: white">
													<td style="border-top: none"><b> Threat : </b><span
														class="nirvana-summary-value" id="event_threat"></span></td>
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
														<td><span class="nirvana-summary-value" id="s1"
															style="font-size: 14px"></span> <!-- 															<td></td> -->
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
																<span class="nirvana-summary-value" id="spinnertest"
																	style="display: none;"> <i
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

												<h4 class="modal-title" id="antivirusstatus">View
													Message</h4>
											</div>
											<div class="modal-body" style="overflow-y: scroll;">

												<table class="table table1 table-striped">

													<tr>
														<td><b>Message :</b> <span
															class="nirvana-summary-value" id="msg"></span></td>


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

			</div>
		</div>
	</div>





	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
	<!-- <script src="http://code.jquery.com/jquery-1.8.2.min.js"></script> -->
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>
	<%-- <script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/popper.min.js"></script> --%>
	<!-- <script src="https://code.jquery.com/jquery-3.6.0.js"></script>
	<script src="https://code.jquery.com/ui/1.13.1/jquery-ui.js"></script> -->


	<script
		src="<%=request.getContextPath()%>/static/assets/js/dashboardML.js"></script>

	<%-- <script
		src="<%=request.getContextPath()%>/static/assets/js/QueryBuilder.js"></script> --%>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/zingchart.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<!-- inject:js -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js">


		<!-- Datepickeer -->
		<script
			src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<!-- datepicker -->



	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>

	</script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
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