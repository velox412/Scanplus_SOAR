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
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css"> --%>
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
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<!-- inject:css -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">

<!-- chartJs -->


<!-- Font Awesome Icons -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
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

.dark-mode .custom-file-label, .dark-mode .custom-file-label::after,
	.dark-mode .form-control:not (.form-control-navbar ):not (.form-control-sidebar
	):not (.is-invalid ):not (:focus ) {
	/* border-color: #6c757d; */
	border: 1px solid #6c757d;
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

.dark-mode .custom-file-label, .dark-mode .custom-file-label::after,
	.dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus)
	{
	border-color: #6c757d00;
	background-color: #6c757d45;
}

.dark-mode .btn-app, .dark-mode .btn-default {
	background-color: #6c757d00;
	border-color: #6c757d45;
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
label:not(.form-check-label):not(.custom-file-label) {
	font-size: 0.75rem !important;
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

.dark-mode .dropdown-menu {
	background-color: #1e1e2f;
	color: #fff;
}

.dark-mode .btn-default:focus, .dark-mode .btn-default:hover {
	color: #dee2e6;
	border-color: #1e1e2f;
	background-color: #1e1e2f;
}

.dark-mode .custom-control-label::before, .dark-mode .custom-file-label,
	.dark-mode .custom-file-label::after, .dark-mode .custom-select,
	.dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar),
	.dark-mode .input-group-text {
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
					style="margin-left: 35%">

					<div id="mitrereport">
						<div class="col-md-5 " style="width: 100%">

							<div class="nirvana-card-color card">

								<div class="card-header">

									<center>
										<h3 class="card-title">MITRE Log Report</h3>
									</center>
								</div>
								<div class="card-body">
									<div class="row">
										<input type="hidden" name="iphidden" id="iphidden" /> <input
											type="hidden" name="branchhidden" id="branchhidden" /> <input
											type="hidden" name="policynamehidden" id="policynamehidden" />

										<div class="col-md-6">
											<label>From Date</label>
											<div class="input-group date">
												<!-- 												<div class="input-group-addon"> -->
												<!-- 													<i class="fa fa-calendar"></i> -->
												<!-- 												</div> -->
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
												<!-- 												<div class="input-group-addon"> -->
												<!-- 													<i class="fa fa-calendar"></i> -->
												<!-- 												</div> -->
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
											<label for="branch_name">Branch Name</label>
											<div id="branch_nameDiv" class="form-group">
												<select class="form-control" id="branch_name"
													name="branch_name"
													style="color: white; background-color: #2A3038;"
													multiple="multiple"
													onchange="JavaScript:showDeviceName5(this.value)"
													data-toggle="tooltip">
												</select>
											</div>
											<br>
										</div>
										<div class="col-md-6">
											<label for="device_ip">Device IP</label>
											<div id="device_ipDiv" class="form-group">
												<select class="form-control" id="device_ip" name="device_ip"
													style="color: white; background-color: #2A3038;"
													multiple="multiple" data-toggle="tooltip">
												</select>
											</div>

										</div>

									</div>
									<div class="row">

										<div class="col-md-6">
											<label for="subType123">Sub-Type:</label>
											<div id="subTypeDiv" class="form-group">
												<select class="form-control" id="subType123"
													name="subType123"
													style="color: white; background-color: #2A3038;"
													multiple="multiple" data-toggle="tooltip">
												</select>
											</div>

										</div>


									</div>
									<!-- <div class="row">
																				<div class="col-md-12">
										<div class="col-md-6" id="severity_nameDiv">
											<label for="policy_name">Severity Name</label>
											<div class="form-group">
												<select class="form-control" id="severity_name"
													name="severity_name" multiple="multiple"
													onchange="JavaScript:sethiddenpolicy1()"
													data-toggle="tooltip">
													<option value="emergency">Emergency</option>
													<option value="alert">Alert</option>
													<option value="critical">Critical</option>
													<option value="error">Error</option>
													<option value="warning">Warning</option>
													<option value="notice">Notice</option>
													<option value="info">Information</option>
													<option value="debug">Debug</option>

												</select>
											</div>
											<br>
										</div>

																				</div>
									</div> -->

									<center>
										<input type="submit" class="btn btn-primary m-t-10"
											id="submit-btnmitre" name="submit" value="Submit"> <input
											type="reset" class="btn btn-primary m-t-10" id="resetbtn"
											onclick="Javascript:resetData();" name="reset" value="Reset">
									</center>



								</div>
							</div>
						</div>
					</div>
					<!-- Datatable -->

					<div class="row" id="mitreloading" style="Display: none">

						<!-- <div class="row" style="margin-left: -271px;">
						<div class="col-md-4 grid-margin stretch-card">
							<div class="card">


								<div class="card-block">
									<br>
									<h4 class="card-title">Top 10 Impacted Host</h4>
									<button onclick="downloadImage('impact_host')" class="btn btn-primary m-t-10" style="margin-left:78%">View All</button>
									<div class="card-text">
										<canvas id="pieCharthost" style="display: block; width: 100%; height: 100%; cursor: default;"></canvas>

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
									<h4 class="card-title">Top 10 User</h4>
									<button onclick="downloadImage('top_user')" class="btn btn-primary m-t-10" style="margin-left:75%">View All</button>
									<div class="card-text">
										<canvas id="pieChartuser" style="display: block; width: 100%; height: 100%; cursor: default;"></canvas>
									</div>
								</div>
								<div class="card-footer">
									<div id="legenduser"></div>
								</div>
							</div>
						</div>
						<div class="col-md-4 grid-margin stretch-card">
							<div class="card">


								<div class="card-block">
									<br>
									<h4 class="card-title">Top 10 Source IP</h4>
									<button onclick="downloadImage('src_ip')" class="btn btn-primary m-t-10" style="margin-left:78%">View All</button>
									<div class="card-text">
										<canvas id="pieChartsrpip" style="display: block; width: 100%; height: 100%; cursor: default;"></canvas>
									</div>
								</div>
								<div class="card-footer">
									<div id="legendsrpip"></div>
								</div>
							</div>
						</div>

					</div>-->
						<div class="col-md-10" style="left: -21%">

							<div class="nirvana-card-color card">
								<div class="card-header">
									<center>
										<h3 class="card-title">MITRE Report</h3>
									</center>
								</div>

								<div class="card-body">


									<div>

										<table class="table table-bordered table-striped"
											id="Listingmitre">

											<thead>
												<tr>
													<!-- <th>SR NO</th> -->
													<th>DATE & TIME</th>
													<th>LOG SOURCE</th>
													<th>SEVERITY</th>
													<th>FACILITY</th>
													<th>TYPE</th>
													<th>SOURCE IP</th>
													<th>SOURCE PORT</th>
													<th>DESTINATION IP</th>
													<th>DESTINATION PORT</th>
													<th>PROTOCOL</th>

													<th>DATA SOURCE</th>
													<th>PARAMETER</th>
													<th>VALUE</th>
													<th>MESSAGE</th>
													<th>THREAT</th>
													<th>COUNT</th>
													<!-- 													<th>DATE</th> -->
													<!-- 													<th>TIME</th> -->

												</tr>
											</thead>
											<tbody>
											</tbody>
										</table>
									</div>
									<div id="loading">
										<center>
											<img
												src="<%=request.getContextPath()%>/static/assets/images/LOGO-01.gif"
												alt="" height="40px" />
										</center>
									</div>
									<!--                             <div id="loading"><center><img  src="../resources/img/LOGO-01.gif" alt="" height="50px"/></center></div> -->
									<!--                  <div id="loading"><center><i class="fa fa-spinner fa-spin" style="font-size:48px;color:#3c8dbc"></i></center></div>-->

								</div>
							</div>


							<!-- Datatable End -->
						</div>

					</div>



				</div>
				<!-- content-wrapper ends -->
				<!-- partial:partials/_footer.jsp -->
				<!-- 				<div> -->
				<%-- 					<jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>
				<!-- 				</div> -->
				<!-- partial -->

				<!-- main-panel ends -->

				<!-- page-body-wrapper ends -->
			</div>
		</div>
	</div>
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />

	<script
		src="<%=request.getContextPath()%>/static/assets/js/Mitrelog.js"></script>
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

	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>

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
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
</body>
</html>