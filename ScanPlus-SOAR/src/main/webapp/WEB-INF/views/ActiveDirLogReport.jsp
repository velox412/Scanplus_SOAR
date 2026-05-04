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

.btn-group, .fc .fc-button-group, .btn-group-vertical {
	position: relative;
	display: inline-flex;
	vertical-align: bottom;
	flex-direction: column;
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
.nirvana-card-color {
    background-color: #13152a !important;
}
.nirvana-content-bg-color {
	background-color: #1e1e2f !important;
}
.dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus) {
    border-color: #6c757d00;
    background-color: #6c757d45;
}
.dark-mode .btn-app, .dark-mode .btn-default {
    background-color: #6c757d00;
    border-color: #6c757d45;
}
.dark-mode .custom-control-label::before, .dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .custom-select, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar), .dark-mode .input-group-text {
    background-color: #343a40;
    color: #fff;
    background-color: #1e1e2f;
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
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper" style="margin-left: 35%;">

					<!-- 					<div id="logreport"> -->
					<!-- 						<div class="col-md-10 " style="width: 100%"> -->
					<!-- 							<div class="card"> -->
					<!-- 								<div class="card-header"> -->
					<!-- 									<center> -->
					<!-- 										<h3 class="card-title">Malicious Network Communication -->
					<!-- 											Report</h3> -->
					<!-- 									</center> -->
					<!-- 								</div> -->
					<!-- 								<div class="card-body"> -->
					<!-- 									<div class="row"> -->
					<!-- 										<input type="hidden" name="iphidden" id="iphidden" /> <input -->
					<!-- 											type="hidden" name="branchhidden" id="branchhidden" /> -->

					<!-- 										<div class="col-md-6"> -->
					<!-- 											<label>From Date</label> -->
					<!-- 											<div class="input-group date"> -->
					<!-- 												<input type="text" readonly="true" -->
					<!-- 													class="form-control pull-right" autocomplete="off" -->
					<!-- 													name="FromDate" id="FromDate" data-toggle="tooltip" -->
					<!-- 													placeholder="Please Select From Date"> -->
					<!-- 											</div> -->
					<!-- 											<br> -->
					<!-- 										</div> -->
					<!-- 										<div class="col-md-6"> -->
					<!-- 											<label>To Date</label> -->
					<!-- 											<div class="input-group date"> -->
					<!-- 																								<div class="input-group-addon"> -->
					<!-- 																									<i class="fa fa-calendar"></i> -->
					<!-- 																								</div> -->
					<!-- 												<input type="text" readonly="true" -->
					<!-- 													class="form-control pull-right" autocomplete="off" -->
					<!-- 													name="ToDate" id="ToDate" data-toggle="tooltip" -->
					<!-- 													placeholder="Please Select To Date"> -->
					<!-- 											</div> -->
					<!-- 											<br> -->
					<!-- 										</div> -->


					<!-- 									</div> -->

					<!-- 									<div class="row"> -->

					<!-- 										<div class="col-md-6"> -->
					<!-- 											<label for="branch_name">Branch Name</label> -->
					<!-- 											<div id="branch_nameDiv" class="form-group"> -->
					<!-- 												<select class="form-control" id="branch_name" -->
					<!-- 													name="branch_name" multiple="multiple" -->
					<!-- 													onchange="JavaScript:showDeviceName5(this.value)" -->
					<!-- 													data-toggle="tooltip"> -->
					<!-- 												</select> -->
					<!-- 											</div> -->

					<!-- 										</div> -->
					<!-- 										<div class="col-md-6"> -->
					<!-- 											<label for="device_ip">Device IP</label> -->
					<!-- 											<div id="device_ipDiv" style="height: 36px;" -->
					<!-- 												class="form-group"> -->
					<!-- 												<select class="form-control" id="device_ip" name="device_ip" -->
					<!-- 													multiple="multiple" data-toggle="tooltip"> -->
					<!-- 												</select> -->
					<!-- 											</div> -->
					<!-- 											<br> -->
					<!-- 										</div> -->

					<!-- 									</div> -->


					<!-- 									<center> -->
					<!-- 										<input type="submit" class="btn btn-primary m-t-10" -->
					<!-- 											id="submit-btn" name="submit" value="Submit"> <input -->
					<!-- 											type="reset" class="btn btn-primary m-t-10" id="resetbtn" -->
					<!-- 											onclick="Javascript:resetData();" name="reset" value="Reset"> -->
					<!-- 									</center> -->



					<!-- 								</div> -->
					<!-- 							</div> -->
					<!-- 						</div> -->
					<!-- 					</div> -->
					<!-- Datatable -->



					<div class="row" id="logloading">
						<div class="col-md-10" style="left: -23%">
							<div class='nirvana-card-color card'>
								<div class='card-header'>

									<div class='sparkline13-hd'
										style='padding: 2px 0px; height: 40px;'>
										<div class='main-sparkline13-hd'>
											<h3 class="card-title">
												<label>Active Directory Summary</label>

												&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp; <label
													for="chkYes"> <input type="radio" id="chkYes"
													name="chkPassPort" onclick="reportType('all')"
													checked="checked" /> Last 7 Days
												</label> <label for="chkNo"> <input type="radio" id="chkNo"
													name="chkPassPort" onclick="reportType('datwise')" /> Date
													Wise &nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp; <i
													class="fa fa-spinner fa-spin" id="headerspinner"
													style="display: none; font-size: 24px"></i> <span id="hrs"></label>
											</h3>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="col-md-10" style="left: -23%">
							<div class="row">
								<div class="col-md-6 grid-margin stretch-card"
									id="firstDivChart">
									<div class="nirvana-card-color card">
										<div class="card-body">
											<h4 class="card-title">IP Wise Summary</h4>
											<canvas id="doughnutChart" height="180"></canvas>
										</div>
									</div>
								</div>
								<div class="col-md-6 grid-margin stretch-card"
									id="secondDivChart">
									<div class="nirvana-card-color card">
										<div class="card-body">
											<h4 class="card-title">IP Wise Summary</h4>
											<canvas id="doughnutChart1" height="180"></canvas>
										</div>
									</div>
								</div>
								<div class="col-md-6 grid-margin stretch-card" id="firstDiv">
									<div class="nirvana-card-color card">
										<div class="card-body">
											<h4 class="card-title">Event Wise Summary</h4>
											<canvas id="destIpChar" height="180"></canvas>
										</div>
										
									</div>

								</div>
								<div class="col-md-6 grid-margin stretch-card" id="secondDiv">
									<div class="nirvana-card-color card">
										<div class="card-body">
											<h4 class="card-title">Event Wise Summary</h4>
											<canvas id="destIpChar1" height="180"></canvas>
										</div>
										
									</div>
									<div class="card-footer">
										<div id="legendhost"></div>
									</div>
								</div>
							</div>
							<div class="row">
								<div class="col-md-12 grid-margin stretch-card" id="firstDivBar">
									<div class="nirvana-card-color card">
										<div class="card-body">
											<h4 class="card-title">Day Wise Summary</h4>
											<canvas id="datehourChart" width="400" height="120"></canvas>
										</div>
									</div>
								</div>
								<div class="col-md-12 grid-margin stretch-card"
									id="secondDivBar">
									<div class="nirvana-card-color card">
										<div class="card-body">
											<h4 class="card-title">Day Wise Summary</h4>
											<canvas id="datehourChart1" width="400" height="120"></canvas>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="col-md-10" style="left: -23%">
							<div id="table-container"></div>
						</div>
						<div class="col-md-10" style="left: -23%">
							<div class="nirvana-card-color card">
								<div class="card-header">
									<center>
										<h3 class="card-title">Active Directory Report</h3>
									</center>
								</div>
								<div class="card-body">
									<div>
										<table class="table table-bordered table-striped" id="Listing"
											style="width: 100%;">
											<thead>
												<tr>
													<th>DATE & TIME</th>
													<th>DATA SOURCE</th>
													<th>TYPE</th>
													<th>USER</th>
													<th>SOURCE IP</th>
													<th>EVENT BY</th>
													<th>EVENT ON</th>
													<th>THREAT</th>
													<th>MESSAGE</th>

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
								</div>
							</div>
						</div>
					</div>

					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="selectDate" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="modal-dialog" style="width: fit-content;">
							<div class="nirvana-card-color card modal-content" style="width: fit-content">
								<div class="modal-header">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -75%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h5 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 35%">Select Date Interval</h5>

								</div>
								<div class="modal-body" style="width: fit-content">
									<!--<form action="">-->
									<div class="row">
										<input type="hidden" name="iphidden" id="iphidden" /> <input
											type="hidden" name="branchhidden" id="branchhidden" />

										<div class="col-md-6">
											<label>From Date</label>
											<div class="input-group date">
												<input type="text" readonly="true"
													class="form-control pull-right" autocomplete="off"
													name="FromDate" id="FromDate" data-toggle="tooltip"
													placeholder="Please Select From Date">
											</div>
											<br>
										</div>
										<div class="col-md-6">
											<label>To Date</label>
											<div class="input-group date">

												<input type="text" readonly="true"
													class="form-control pull-right" autocomplete="off"
													name="ToDate" id="ToDate" data-toggle="tooltip"
													placeholder="Please Select To Date">
											</div>
											<br>
										</div>
									</div>

									<div class="row">

										<div class="col-md-6">
											<label for="branch_name">Branch Name</label>
											<div id="branch_nameDiv" class="form-group">
												<select class="form-control" id="branch_name"
													name="branch_name" multiple="multiple"
													onchange="JavaScript:showDeviceName5(this.value)"
													data-toggle="tooltip">
												</select>
											</div>
										</div>
										<div class="col-md-6">
											<label for="device_ip">Device IP</label>
											<div id="device_ipDiv" style="height: 36px;"
												class="form-group">
												<select class="form-control" id="device_ip" name="device_ip"
													multiple="multiple" data-toggle="tooltip">
												</select>
											</div>
											<br>
										</div>
									</div>
									<br>
									<div class="row">
										<div style="margin-left: 30%">
											<center>
												<input type="submit" class="btn btn-primary m-t-10"
													id="submitupdate-btn" name="submitupdate-btn"
													value="Submit" onclick="getDatewiseRport();"> <input
													type="reset" class="btn btn-primary m-t-10" id="resetbtn"
													onclick="Javascript:resetData();" name="reset"
													value="Reset">


											</center>
										</div>
										<br>
									</div>
								</div>
								<div class="col-md-2"></div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />

	<script
		src="<%=request.getContextPath()%>/static/assets/js/ActiveDirLogReport.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>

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

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>


	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script> --%>
	<%-- <script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script> --%>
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
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>

	<script type="text/javascript">
		$(function() {
			$('#datetimepicker').datetimepicker({
				icons : {
					/* time : "fa fa-clock-o", */
					date : "fa fa-calendar",
					up : "fa fa-arrow-up",
					down : "fa fa-arrow-down"
				}
			});
		});
	</script>
</body>
</html>