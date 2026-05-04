<%@ page contentType="text/html; charset=UTF-8"%>

<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SOAR</title>
<!-- plugins:css -->
<style type="text/css">
/* width */
.box-body::-webkit-scrollbar {
	width: 5px;
}

/* Track */
.box-body::-webkit-scrollbar-track {
	box-shadow: inset 0 0 5px #3b4046;
	border-radius: 10px;
}

/* Handle */
.box-body::-webkit-scrollbar-thumb {
	background: #3b4046;
	border-radius: 10px;
}

/* Handle on hover */
.box-body::-webkit-scrollbar-thumb:hover {
	background: #272a2e;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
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

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5% !important;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
}

.card-footer {
	border-top: 1px solid #343a40 !important;
	background-color: rgba(0, 0, 0, .1);
}

/* .dataTables_scrollBody::-webkit-scrollbar-track { */
/*     -webkit-box-shadow: inset 0 0 6px rgba(0,0,0,0.3); */
/*     background-color: #F5F5F5; */
/*     border-radius: 10px; */
/* } */

/* .dataTables_scrollBody::-webkit-scrollbar { */
/*     width: 6px; */
/*     background-color: #F5F5F5; */
/* } */

/* .dataTables_scrollBody::-webkit-scrollbar-thumb { */
/*     background-color: #777; */
/*     border-radius: 10px; */
/* } */
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.text-danger {
	color: #FFFFFF;
}

#mycontanor .highcharts-background {
	fill: #13152a;
}

#container .highcharts-background {
	fill: #13152a;
}

#container2 .highcharts-background {
	fill: #13152a;
}

#container3 .highcharts-background {
	fill: #13152a;
}

#container2 .highcharts-background {
	fill: #13152a;
}
</style>


<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<!-- endinject -->
<!-- Plugin css for this page -->

<!-- End plugin css for this page -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">

<!-- Font Awesome Icons -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">

<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
	rel="stylesheet" type="text/css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">

<!-- <script src="https://code.highcharts.com/highcharts.js"></script> -->
<script src="<%=request.getContextPath()%>/resources/highcharts.js"></script>
<!-- <script src="https://code.highcharts.com/modules/series-label.js"></script> -->
<script src="<%=request.getContextPath()%>/resources/series-label.js"></script>
<!-- <script src="https://code.highcharts.com/modules/exporting.js"></script> -->
<script
	src="<%=request.getContextPath()%>/resources/js/highchart/exporting.js"></script>
<!-- <script src="https://code.highcharts.com/modules/export-data.js"></script> -->
<script
	src="<%=request.getContextPath()%>/resources/js/highchart/export-data.js"></script>
<!-- <script src="https://code.highcharts.com/modules/accessibility.js"></script> -->
<script
	src="<%=request.getContextPath()%>/resources/js/highchart/accessibility.js"></script>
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

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
}

#no-scroll-div1 {
	height: 100%;
	width: 100%;
	border: 1px solid green;
	overflow: hidden;
}

#no-scroll-div2 {
	width: 100%;
	max-height: 68px;
	border: 1px solid blue;
	overflow: auto;
	padding-right: 15px;
}

.scrollable-element {
	scrollbar-width: thin;
}

.scrollable-element {
	scrollbar-width: thin;
}

.example::-webkit-scrollbar {
	display: none;
}

.customeTable table {
	width: 100%;
	border-collapse: collapse;
	font-size: 75%;
}

.customeTable th {
	background-color: rgb(46, 51, 56);
	text-align: left;
	padding: 3px;
}

.customeTable td {
	text-align: left;
	padding: 3px;
	text-align: left;
}

.customeTable tr {
	border-bottom: 1px solid #6c757d;
}
</style>
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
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
	href="<%=request.getContextPath()%>/resources/assests/css/select2.min.css">
</head>
<body class="dark-mode">
	<div class="nirvana-content-bg-color container-scroller"
		style="margin-bottom: -15px">
		<!-- partial -->
		<div
			class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
			style="margin-left: 4%; margin-right: 2%">

			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
			<div class="main-panel">

				<div>
					<a class="btn btn-secondary" href="/ScanPlus-SOAR/dashboard/Alerts"
						style="background: none; border: none; margin-bottom: 0px; margin-top: 9px; color: white; margin-left: -2%;">
						<i class="fa fa-arrow-left" aria-hidden="true"></i>
					</a>

					<h4 style="margin-top: -2%; margin-left: 45%; color: #e97531;">KPI
						</h4>
				</div>

				<div class="row">
					<!-- Number of Hosts -->
					<div class="col-md-3 mb-4">
						<div class="nirvana-card-color card h-80"
							style="cursor: pointer; background-color: #f5faff;">
							<div class="card-body">
								<div class="mb-2" style="font-size: 100%;">
									<i class="fa fa-server" style="color: #a166ff;"></i> <span
										style="color: #ffffff; font-size: 161%;">Number of
										Hosts</span>
									<div style="font-size: 12px; color: #888;">Hosts</div>
								</div>
								<h1 class="font-weight-normal" style="color: #a166ff;">
									<b><span id="HostCount"></span></b>
								</h1>
							</div>
						</div>
					</div>

					<!-- CPU Usage -->
					<div class="col-md-3 mb-4">
						<div class="nirvana-card-color card h-85"
							style="cursor: pointer; background-color: #eef7ff;">
							<div class="card-body">
								<div class="mb-2" style="font-size: 100%;">
									<i class="fa fa-microchip" style="color: #007bff;"></i> <span
										style="color: #ffffff; font-size: 161%;">CPU Usage</span>
									<div style="font-size: 12px; color: #888;">System Average</div>
								</div>
								<h1 class="font-weight-normal" style="color: #007bff;">
									<b><span id="CPUUsage"></span></b>
								</h1>
							</div>
						</div>
					</div>

					<!-- Memory Usage -->
					<div class="col-md-3 mb-4">
						<div class="nirvana-card-color card h-90"
							style="cursor: pointer; background-color: #f3fff4;">
							<div class="card-body">
								<div class="mb-2" style="font-size: 100%;">
									<i class="fas fa-memory" style="color: #048d23;"></i> <span
										style="color: #ffffff; font-size: 161%;">Memory Usage</span>
									<div style="font-size: 12px; color: #888;">System Average</div>
								</div>
								<h1 class="font-weight-normal" style="color: #048d23;">
									<b><span id="MemoryUsage"></span></b>
								</h1>
							</div>
						</div>
					</div>

					<!-- Network Traffic -->
					<div class="col-md-3 mb-4">
						<div class="nirvana-card-color card h-90"
							style="cursor: pointer; background-color: #fdf4ff;">
							<div class="card-body">
								<div class="mb-2" style="font-size: 100%;">
									<i class="fas fa-hdd" style="color: #d63384;"></i> <span
										style="color: #ffffff; font-size: 161%;">Disk Usage</span>
									<div style="font-size: 12px; color: #888;">Current Rate</div>
								</div>
								<h1 class="font-weight-normal" style="color: #d63384;">
									<b><span id="disk"></span></b>

								</h1>
							</div>
						</div>
					</div>
				</div>

				<!-- Filters Section -->
				<div class="nirvana-card-color card h-100">
					<br>
					<div style="display: flex; justify-content: flex-end;">
						<div class="input-group input-group-sm"
							style="width: 210px; margin-right: 18px;">
							<input class="form-control form-control-navbar search-menu-box"
								type="search" placeholder="Search" aria-label="Search"
								style="color: white; width: 100%; z-index: 1; position: relative; background-color: #0b1d2c;">
						</div>
					</div>

					<br>
					<div class="row" style="width: 100%; margin-left: 1%;"
						id="allcases_data_div"></div>
					<i class="fa fa-spinner fa-spin" id="headerspinner"
						style="font-size: 30px; position: absolute; left: 50%; top: 35%;"></i>
					<br>
					<!-- 					</div> -->
				</div>

				<!-- Host Cards -->
				<!-- 				<div class="row" id="hostCards"> -->

				<!-- 					<div class="col-md-3 mb-3"> -->
				<!-- 						<div class="card h-100"> -->
				<!-- 							<div class="card-body"> -->
				<!-- 								<div class="mb-2"> -->
				<!-- 									<i class="fa fa-server text-purple"></i> <b class="ms-2">Host-87</b> -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-microchip"></i> CPU: 65.78% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-memory"></i> RAM: 72.16% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-hdd"></i> Disk: 99.76% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-network-wired"></i> Net: 7.4 KB/s -->
				<!-- 								</div> -->
				<!-- 							</div> -->
				<!-- 						</div> -->
				<!-- 					</div> -->

				<!-- 					<div class="col-md-3 mb-3"> -->
				<!-- 						<div class="card h-100"> -->
				<!-- 							<div class="card-body"> -->
				<!-- 								<div class="mb-2"> -->
				<!-- 									<i class="fa fa-server text-purple"></i> <b class="ms-2">Host-87</b> -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-microchip"></i> CPU: 65.78% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-memory"></i> RAM: 72.16% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-hdd"></i> Disk: 99.76% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-network-wired"></i> Net: 7.4 KB/s -->
				<!-- 								</div> -->
				<!-- 							</div> -->
				<!-- 						</div> -->
				<!-- 					</div> -->

				<!-- 					<div class="col-md-3 mb-3"> -->
				<!-- 						<div class="card h-100"> -->
				<!-- 							<div class="card-body"> -->
				<!-- 								<div class="mb-2"> -->
				<!-- 									<i class="fa fa-server text-purple"></i> <b class="ms-2">Host-87</b> -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-microchip"></i> CPU: 65.78% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-memory"></i> RAM: 72.16% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-hdd"></i> Disk: 99.76% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-network-wired"></i> Net: 7.4 KB/s -->
				<!-- 								</div> -->
				<!-- 							</div> -->
				<!-- 						</div> -->
				<!-- 					</div> -->

				<!-- 					<div class="col-md-3 mb-3"> -->
				<!-- 						<div class="card h-100"> -->
				<!-- 							<div class="card-body"> -->
				<!-- 								<div class="mb-2"> -->
				<!-- 									<i class="fa fa-server text-purple"></i> <b class="ms-2">Host-87</b> -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-microchip"></i> CPU: 65.78% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-memory"></i> RAM: 72.16% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-hdd"></i> Disk: 99.76% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-network-wired"></i> Net: 7.4 KB/s -->
				<!-- 								</div> -->
				<!-- 							</div> -->
				<!-- 						</div> -->
				<!-- 					</div> -->

				<!-- 					Repeat similar cards for other hosts -->
				<!-- 					Example host card format shown above -->

				<!-- 				</div> -->
				<!-- 				<div class="row" id="hostCards"> -->
				<!-- 					<div class="col-md-3 mb-3"> -->
				<!-- 						<div class="card h-100"> -->
				<!-- 							<div class="card-body"> -->
				<!-- 								<div class="mb-2"> -->
				<!-- 									<i class="fa fa-server text-purple"></i> <b class="ms-2">Host-87</b> -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-microchip"></i> CPU: 65.78% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-memory"></i> RAM: 72.16% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-hdd"></i> Disk: 99.76% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-network-wired"></i> Net: 7.4 KB/s -->
				<!-- 								</div> -->
				<!-- 							</div> -->
				<!-- 						</div> -->
				<!-- 					</div> -->
				<!-- 					<div class="col-md-3 mb-3"> -->
				<!-- 						<div class="card h-100"> -->
				<!-- 							<div class="card-body"> -->
				<!-- 								<div class="mb-2"> -->
				<!-- 									<i class="fa fa-server text-purple"></i> <b class="ms-2">Host-87</b> -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-microchip"></i> CPU: 65.78% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-memory"></i> RAM: 72.16% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-hdd"></i> Disk: 99.76% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-network-wired"></i> Net: 7.4 KB/s -->
				<!-- 								</div> -->
				<!-- 							</div> -->
				<!-- 						</div> -->
				<!-- 					</div> -->
				<!-- 					<div class="col-md-3 mb-3"> -->
				<!-- 						<div class="card h-100"> -->
				<!-- 							<div class="card-body"> -->
				<!-- 								<div class="mb-2"> -->
				<!-- 									<i class="fa fa-server text-purple"></i> <b class="ms-2">Host-87</b> -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-microchip"></i> CPU: 65.78% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-memory"></i> RAM: 72.16% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-hdd"></i> Disk: 99.76% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-network-wired"></i> Net: 7.4 KB/s -->
				<!-- 								</div> -->
				<!-- 							</div> -->
				<!-- 						</div> -->
				<!-- 					</div> -->
				<!-- 					<div class="col-md-3 mb-3"> -->
				<!-- 						<div class="card h-100"> -->
				<!-- 							<div class="card-body"> -->
				<!-- 								<div class="mb-2"> -->
				<!-- 									<i class="fa fa-server text-purple"></i> <b class="ms-2">Host-87</b> -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-microchip"></i> CPU: 65.78% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-memory"></i> RAM: 72.16% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-hdd"></i> Disk: 99.76% -->
				<!-- 								</div> -->
				<!-- 								<div> -->
				<!-- 									<i class="fa fa-network-wired"></i> Net: 7.4 KB/s -->
				<!-- 								</div> -->
				<!-- 							</div> -->
				<!-- 						</div> -->
				<!-- 					</div> -->
				<!-- 				</div> -->


				<!-- DataTable Section -->
				<!-- 				<div class="row"> -->
				<!-- 					<div class="col-md-12"> -->
				<!-- 						<div class="nirvana-card-color card mx-auto" -->
				<!-- 							style="max-width: 100%;"> -->
				<!-- 							<div class="card-header text-center"> -->
				<!-- 								Date/Param Info -->
				<!-- 								<div class="row px-3 pb-3"> -->
				<!-- 									<div class=""> -->
				<!-- 										<div class=""> -->
				<!-- 											<div class="" id="dashboardparamdiv"> -->
				<!-- 												<span id="datetime" -->
				<!-- 													style="font-weight: bold; color: #e97531; display: none;"></span> -->
				<!-- 												<i class="fa fa-calendar" aria-hidden="true" -->
				<!-- 													title="Date quick select" style="cursor: pointer;" -->
				<!-- 													onclick="showdate_time()"></i>&nbsp;&nbsp; <span -->
				<!-- 													id="selected_time"></span> -->
				<!-- 											</div> -->
				<!-- 										</div> -->
				<!-- 									</div> -->
				<!-- 								</div> -->
				<!-- 								<h2 class="nirvana-summary-title" -->
				<!-- 									style="color: #e97531; font-size: 25px; margin-top: -39px;">Recent -->
				<!-- 									Alerts Report</h2> -->
				<!-- 								<i class="fa fa-spinner fa-spin" id="loaderrrrlist" -->
				<!-- 									style="font-size: 25px"></i> -->
				<!-- 							</div> -->

				<!-- 							<div class="card-body"> -->
				<!-- 								<table class="table table-bordered table-hover w-100" -->
				<!-- 									id="Actionreport"> -->
				<!-- 									<col style="width: 15%"> -->
				<!-- 									<col style="width: 15%"> -->
				<!-- 									<col style="width: 15%"> -->
				<!-- 									<col style="width: 15%"> -->
				<!-- 									<col style="width: 15%"> -->
				<!-- 								</table> -->
				<!-- 							</div> -->
				<!-- 						</div> -->
				<!-- 					</div> -->
				<!-- 				</div> -->


				<!-- 				<div class="modal fade bs-example-modal-lg modal-default1111" -->
				<!-- 					id="modal-Procedure" tabindex="-1" role="dialog" -->
				<!-- 					aria-labelledby="myLargeModalLabel" aria-hidden="true" -->
				<!-- 					style="margin-left: 5%"> -->
				<!-- 					<div class="modal-dialog" style="width: 180%;"> -->
				<!-- 						<div class="nirvana-card-color modal-content" -->
				<!-- 							style="width: 64%; border: 2px solid #A9A9A900; background-color: #191c24; margin-left: -8%; overflow-x: auto; height: 100%; margin-top: 27%;"> -->
				<!-- 							<div class="modal-header" style="background-color: #20223c;"> -->

				<!-- 								<h4 class="modal-title" id="myLargeModalLabel" -->
				<!-- 									style="margin-right: 45%">Select Date</h4> -->
				<!-- 								<button type="button" id="closedate" class="close" -->
				<!-- 									data-dismiss="modal" aria-label="Close" -->
				<!-- 									style="margin-top: -6%; margin-right: -4%;"> -->
				<!-- 									<span class="nirvana-summary-value" aria-hidden="true">×</span> -->
				<!-- 								</button> -->

				<!-- 							</div> -->
				<!-- 							<div class="modal-body"> -->

				<!-- 								<div class="row"> -->
				<!-- 									<div class="col-md-6"> -->
				<!-- 										<a href="#" onclick='onclickdropdwn("Today");return false;'><span -->
				<!-- 											class="nirvana-summary-value" style='color: #71aaf1cc;'>Today</span></a><br> -->
				<!-- 										<br> <a href="#" -->
				<!-- 											onclick='onclickdropdwn("1w");return false;'><span -->
				<!-- 											class="nirvana-summary-value" style='color: #71aaf1cc;'>This -->
				<!-- 												week</span></a><br> <br> <a href="#" -->
				<!-- 											onclick='onclickdropdwn("15m");return false;'><span -->
				<!-- 											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last -->
				<!-- 												15 minutes</span></a><br> <br> <a href="#" -->
				<!-- 											onclick='onclickdropdwn("30m");return false;'><span -->
				<!-- 											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last -->
				<!-- 												30 minutes</span></a><br> <br> <a href="#" -->
				<!-- 											onclick='onclickdropdwn("1h");return false;'><span -->
				<!-- 											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last -->
				<!-- 												1 hour</span></a><br> <br> -->
				<!-- 									</div> -->

				<!-- 									<div class="col-md-6"> -->
				<!-- 										<a href="#" onclick='onclickdropdwn("24h");return false;'><span -->
				<!-- 											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last -->
				<!-- 												24 hours</span></a><br> <br> <a href="#" -->
				<!-- 											onclick='onclickdropdwn("7d");return false;'><span -->
				<!-- 											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last -->
				<!-- 												7 days</span></a><br> <br> <a href="#" -->
				<!-- 											onclick='onclickdropdwn("30d");return false;'><span -->
				<!-- 											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last -->
				<!-- 												30 days</span></a><br> <br> <a href="#" -->
				<!-- 											onclick='onclickdropdwn("90d");return false;'><span -->
				<!-- 											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last -->
				<!-- 												90 days</span></a><br> <br> <a href="#" -->
				<!-- 											onclick='onclickdropdwn("1y");return false;'><span -->
				<!-- 											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last -->
				<!-- 												1 year</span></a><br> <br> -->
				<!-- 									</div> -->
				<!-- 								</div> -->
				<!-- 							</div> -->
				<!-- 						</div> -->
				<!-- 					</div> -->
				<!-- 				</div> -->

			</div>
		</div>
	</div>
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<script
		src="<%=request.getContextPath()%>/resources/assests/js/jquery.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/bootstrap.bundle.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/assests/js/select2.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

	<!-- 	<script -->
	<!-- 		src="https://cdn.jsdelivr.net/npm/echarts@5/dist/echarts.min.js"></script> -->
	<!-- endinject -->
	<!-- Plugin js for this page -->
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/kpireport.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<!-- 	<script -->
	<%-- src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>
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
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- 	<script src="https://code.highcharts.com/highcharts.js"></script> -->
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/dist/js/Lobibox.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/datejs/moment.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/datejs/moment-timezone-with-data.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>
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
	<script
		src="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.js"></script>

</body>
</html>