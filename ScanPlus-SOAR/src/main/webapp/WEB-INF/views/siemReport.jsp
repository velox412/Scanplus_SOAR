<%@ page contentType="text/html; charset=UTF-8"%>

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
<!-- Bootstrap 3.3.7 -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<!-- Date Picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css">
<!-- Date Time Picker -->
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.css">
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.min.css">

<!-- Daterange picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<!-- inject:css -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<!-- Font Awesome Icons -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/flags32.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">

<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">
.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5%;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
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

/* .dark-mode .custom-file-label, .dark-mode .custom-file-label::after, */
/* 	.dark-mode .form-control:not (.form-control-navbar ):not (.form-control-sidebar */
/* 	):not (.is-invalid ):not (:focus ) { */
/* 	/* border-color: #6c757d; */
/* 	border: 1px solid #6c757d; */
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
border-color


:

 

#6c757d00


;
background-color


:

 

#6c757d45


;
}
.dark-mode .btn-app, .dark-mode .btn-default {
	background-color: #6c757d45;
	border-color: #6c757d00;
}

.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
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

.nirvana-card-color {
	background-color: #13152a !important;
}

.nirvana-content-bg-color {
	background-color: #1e1e2f !important;
}

element.style {
	display: block;
}

.datetimepicker>div {
	display: none;
}

.datetimepicker>div {
	display: none;
}

.btn, .fc button, .ajax-upload-dragdrop .ajax-file-upload, .swal2-modal .swal2-buttonswrapper .swal2-styled,
	.swal2-modal .swal2-buttonswrapper .swal2-styled.swal2-confirm,
	.swal2-modal .swal2-buttonswrapper .swal2-styled.swal2-cancel, .wizard>.actions a,
	.btn-group.open .dropdown-toggle, .fc .open.fc-button-group .dropdown-toggle,
	.btn:active, .fc button:active, .ajax-upload-dragdrop .ajax-file-upload:active,
	.swal2-modal .swal2-buttonswrapper .swal2-styled:active, .wizard>.actions a:active,
	.btn:focus, .fc button:focus, .ajax-upload-dragdrop .ajax-file-upload:focus,
	.swal2-modal .swal2-buttonswrapper .swal2-styled:focus, .wizard>.actions a:focus,
	.btn:hover, .fc button:hover, .ajax-upload-dragdrop .ajax-file-upload:hover,
	.swal2-modal .swal2-buttonswrapper .swal2-styled:hover, .wizard>.actions a:hover,
	.btn:visited, .fc button:visited, .ajax-upload-dragdrop .ajax-file-upload:visited,
	.swal2-modal .swal2-buttonswrapper .swal2-styled:visited, .wizard>.actions a:visited,
	a, a:active, a:checked, a:focus, a:hover, a:visited, body, button,
	button:active, button:hover, button:visited, div, input, input:active,
	input:focus, input:hover, input:visited, select, select:active, select:focus,
	select:visited, textarea, textarea:active, textarea:focus, textarea:hover,
	textarea:visited {
	-webkit-box-shadow: none;
	-moz-box-shadow: none;
	box-shadow: none;
}

a, div, h1, h2, h3, h4, h5, p, span {
	text-shadow: none;
}

* {
	box-sizing: border-box;
}

* {
	box-sizing: border-box;
}

*, *::before, *::after {
	box-sizing: border-box;
}

*, ::after, ::before {
	box-sizing: border-box;
}

user agent stylesheet
div {
	display: block;
}

.dark-mode .dropdown-menu {
	background-color: #1e1e2f;
	color: #fff;
}

.dark-mode .btn-default:focus, .dark-mode .btn-default:hover {
	color: #dee2e6;
	border-color: #1e1e2f;
}

.dark-mode .btn-default:focus, .dark-mode .btn-default:hover {
	color: #dee2e6;
	border-color: #1e1e2f;
	background-color: #1e1e2f;
}
</style>
<style type="text/css">
/* .datetimepicker th span.glyphicon { */
/* 	pointer-events: none color: white; */
/* } */
.glyphicon-arrow-left:after {
	content: '<'; //
	font-size: 55px;
	color: white;
}

.glyphicon-arrow-right:after {
	content: '>'; //
	font-size: 55px;
	color: white;
}

.glyphicon-remove-circle {
	/*     background: white;
    border-radius: 200px;
    font-size: 12px;
    padding: 5px; */
	text: "clear";
}
/* .glyphicon-remove-circle:after */
/* { */
/*  color: white; */
/* } */
/* .glyphicon-remove-circle */
/* { */
/*  color: white; */
/* } */
label


:not

 

(
.form-check-label

 

)
:not

 

(
.custom-file-label

 

)
{
font-size


:

 

0
.75rem

 

!
important


;
}
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.datetimepicker table tr td.day:hover {
	background: #2b1111
}

.datetimepicker thead tr:first-child th:hover, .datetimepicker tfoot th:hover
	{
	background: #2b1111;
}

.datetimepicker table tr td span:hover {
	background: #2b1111;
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

.btn-group {
	height: 36px;
}

.dark-mode .custom-control-label::before, .dark-mode .custom-file-label,
	.dark-mode .custom-file-label::after, .dark-mode .custom-select,
	.dark-mode .form-control:not (.form-control-navbar ):not (.form-control-sidebar
	 ), .dark-mode .input-group-text {
	background-color: #343a40;
	color: #fff;
	background-color: #1e1e2f;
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
	<div class="nirvana-content-bg-color container-scroller"
		style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: 35%;">

					<div id="logreport">
						<div class="col-md-5 " style="width: 100%">
							<div class="nirvana-card-color card" id="siemreportdiv">

								<div class="card-header">
									<center>
										<h3 class="card-title">Single SIEM Report</h3>
									</center>
								</div>
								<div class="card-body">
									<div class="row">


										<div class="col-md-6">
											<label>From Date</label>
											<div class="input-group date">

												<input type="text" readonly="true"
													class="form-control pull-right" autocomplete="off"
													name="FromDate" id="FromDate" data-toggle="tooltip"
													placeholder="Please Select From Date"
													style="background-color: #1e1e2f;">
											</div>
											<br>
										</div>
										<div class="col-md-6">
											<label>To Date</label>
											<div class="input-group date">

												<input type="text" readonly="true"
													class="form-control pull-right" autocomplete="off"
													name="ToDate" id="ToDate" data-toggle="tooltip"
													placeholder="Please Select To Date"
													style="background-color: #1e1e2f;">
											</div>
											<br>
										</div>


									</div>

									<div class="row">


										<div class="col-md-6">
											<label for="device_ip">Device IP</label>
											<div id="device_ipDivvv" style="height: 36px;"
												class="form-group">
												<select class="form-control" id="device_ip" name="device_ip"
													multiple="multiple" data-toggle="tooltip">
												</select>
											</div>
											<br>
										</div>


										

									</div>


									<center>
										<input type="submit" class="btn btn-primary m-t-10"
											id="submit-btn" name="submit" value="Submit"> <input
											type="reset" class="btn btn-primary m-t-10" id="resetbtn"
											onclick="Javascript:resetData();" name="reset" value="Reset">
									</center>



								</div>
							</div>
						</div>
					</div>
					<!-- Datatable -->
					<!----------------- -->


					<div class="nirvana-card-color card-footer" id="countdiv"
						style="margin-left: -25%; width: 89%;">
						<div class="row">
							<input type="hidden" name="srhidden" id="srhidden" /> <input
								type="hidden" name="iphidden" id="iphidden" /> <input
								type="hidden" name="ip_addresshidden1" id="ip_addresshidden1" />

							<div class="col-sm-3 col-6">

								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">Total
											Events</span>
									</div>
									<div class="row">
										<span class="pull-left" id=""
											style="font-size: 12px; color: #9b9b9bd9;">Event count</span>
									</div>
									<div class="row">
										<span class="pull-left" id="EventCountSpan"
											style="font-weight: bold; font-size: 50px; color: white;">
										</span>
									</div>


								</div>
							</div>
							<div class="col-sm-3 col-6">

								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">TOTAL
											THREATS DETECTED</span>
									</div>
									<div class="row">
										<span class="pull-left" id=""
											style="font-size: 12px; color: #9b9b9bd9;">Threat
											count</span>
									</div>


								</div>
							</div>
							<div class="col-sm-3 col-6">
								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">NUMBER
											OF ACTION TAKEN</span>
									</div>
									<div class="row">
										<span class="pull-left" id=""
											style="font-size: 12px; color: #9b9b9bd9;">Action
											count</span>
									</div>


								</div>
							</div>



						</div>
					</div>

					<br> <br>
					<!--  --------------- -->
					<div id="piecharttable">
						<div class="row" style="margin-left: -26%;width: 91%;">
							<div class="col-4">
								<div class="nirvana-card-color card">
									<div class="card-block">
										<br>
										<h4 class="card-title">
											<div class="btn-group pull-right"
												style="margin-left: -25%; margin-top: 0%;">
												<button class="btn dropdown-toggle" data-toggle="dropdown"
													aria-expanded="false" id="buttonchartthreats">
													<a href="#" onclick="get();return false;"><span
														class="nirvana-summary-value" style='color: #71aaf1cc;'><i
															class="fa fa-pie-chart" aria-hidden="true"></i></span></a>
												</button>
												<ul class="dropdown-menu"
													aria-labelledby="dropdownCenterBtn"
													style="min-width: 1%; position: absolute; will-change: transform; top: 0px; left: 56px; transform: translate3d(-50px, 42px, 0px);">
													<li><a class="dropdown-item" href="#"
														onclick="showpiechartthreats();return false;"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-pie-chart" aria-hidden="true"></i></span></a></li>
													<li><a class="dropdown-item" href="#"
														onclick="showtableinfothreats();return false;"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-table" aria-hidden="true"></i></span></a></li>

												</ul>



											</div>


											Top 10 Threats
										</h4>
										<div class="card-text" id="topthreatscardbody">
											<canvas id="pieChartevent"></canvas>

										</div>
										<div class="card-text" id="topthreatscardbody66"
											style="display: none; min-height: 164px;">
											<center style="margin-top: 24%;">
												<span id="pieChartevent66"></span>
											</center>

										</div>
										<div class="card-text" style="display: none; padding: 3%;"
											id="topthreatscardbody2">
											<div class="example customeTable" id="legendTableeventunique"
												style="max-height: 218px; overflow: auto; min-height: 218px;"></div>
										</div>
									</div>
									<div class="nirvana-card-color card-footer"
										id="topthreatscardfooter">
										<div class="example customeTable" id="legendTableevent"
											style="max-height: 68px;overflow: auto;min-height: 68px;"></div>
									</div>
								</div>
							</div>

							<div class="col-4">
								<div class="nirvana-card-color card">
									<div class="card-block">
										<br>
										<h4 class="card-title">

											<div class="btn-group pull-right"
												style="margin-left: -25%; margin-top: 0%;">
												<button class="btn dropdown-toggle" data-toggle="dropdown"
													aria-expanded="false" id="buttonchartSource">
													<a href="#" onclick="get();return false;"><span
														class="nirvana-summary-value" style='color: #71aaf1cc;'><i
															class="fa fa-pie-chart" aria-hidden="true"></i></span></a>
												</button>
												<ul class="dropdown-menu"
													aria-labelledby="dropdownCenterBtn"
													style="min-width: 1%; position: absolute; will-change: transform; top: 0px; left: 56px; transform: translate3d(-50px, 42px, 0px);">
													<li><a class="dropdown-item" href="#"
														onclick="showpiechartSource();return false;"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-pie-chart" aria-hidden="true"></i></span></a></li>
													<li><a class="dropdown-item" href="#"
														onclick="showtableinfoSource();return false;"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-table" aria-hidden="true"></i></span></a></li>

												</ul>



											</div>
											Top 10 Source IP
										</h4>
										<div class="card-text" id="topSourcescardbody">

											<canvas id="pieChartsource"></canvas>
										</div>

										<div class="card-text" id="topthreatscardbody02"
											style="display: none; min-height: 164px;">
											<center style="margin-top: 24%;">
												<span id="pieChartevent02"></span>
											</center>

										</div>





										<div class="card-text" style="display: none; padding: 3%;"
											id="topSourcescardbody2">
											<div class="example customeTable"
												id="legendsourceTableunique"
												style="max-height: 218px; overflow: auto; min-height: 218px;"></div>
										</div>
									</div>
									<div class="nirvana-card-color card-footer"
										id="legendsourceTablefooter">
										<div class="example customeTable" id="legendsourceTable"
											style="max-height: 68px;overflow: auto;min-height: 68px;"></div>
									</div>
								</div>
							</div>
							<div class="col-4">
								<div class="nirvana-card-color card">
									<div class="card-block">
										<br>
										<h4 class="card-title">
											<div class="btn-group pull-right"
												style="margin-left: -25%; margin-top: 0%;">
												<button class="btn dropdown-toggle" data-toggle="dropdown"
													aria-expanded="false" id="buttonchartDestination">
													<a href="#" onclick="get();return false;"><span
														class="nirvana-summary-value" style='color: #71aaf1cc;'><i
															class="fa fa-pie-chart" aria-hidden="true"></i></span></a>
												</button>
												<ul class="dropdown-menu"
													aria-labelledby="dropdownCenterBtn"
													style="min-width: 1%; position: absolute; will-change: transform; top: 0px; left: 56px; transform: translate3d(-50px, 42px, 0px);">
													<li><a class="dropdown-item" href="#"
														onclick="showpiechartDestination();return false;"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-pie-chart" aria-hidden="true"></i></span></a></li>
													<li><a class="dropdown-item" href="#"
														onclick="showtableinfoDestination();return false;"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-table" aria-hidden="true"></i></span></a></li>

												</ul>



											</div>

											Top 10 Destination IP
										</h4>
										<div class="card-text" id="topDestinationbody">
											<canvas id="pieChartDestination"></canvas>
										</div>

										<div class="card-text" id="topDestinationbody04"
											style="display: none; min-height: 164px;">
											<center style="margin-top: 24%;">
												<span id="pieChartDestination04"></span>
											</center>

										</div>

										<div class="card-text" style="display: none; padding: 3%;"
											id="topDestinationbody2">
											<div class="example customeTable"
												id="legendTableDestinationunique"
												style="max-height: 218px; overflow: auto; min-height: 218px;"></div>
										</div>
									</div>
									<div class="nirvana-card-color card-footer"
										id="legendTableDestinationdiv">
										<div class="example customeTable" id="legendTableDestination"
											style="max-height: 68px;overflow: auto;min-height: 68px;"></div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<!-- ------------------------- -->


				</div>

			</div>
		</div>
	</div>

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />

	<script
		src="<%=request.getContextPath()%>/static/assets/js/siemReport.js"></script>


	<!-- Datepickeer -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<!-- datepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>


	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>

	<%-- <script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script> --%>


	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

	<script src="https://code.highcharts.com/highcharts.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>




	<script
		src="https://cdnjs.cloudflare.com/ajax/libs/date-fns/1.30.1/date_fns.js"></script>
	<script
		src="https://cdn.jsdelivr.net/npm/chartjs-adapter-date-fns/dist/chartjs-adapter-date-fns.bundle.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script> --%>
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
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/fnFindCellRowIndexes.js"></script>	
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>

	<script type="text/javascript">
		$(function() {
			$('#datetimepicker').datetimepicker({
				icons : {
					time : "fa fa-clock-o",
					date : "fa fa-calendar",
					up : "fa fa-arrow-up",
					down : "fa fa-arrow-down"
				}
			});
		});
	</script>

</body>
</html>