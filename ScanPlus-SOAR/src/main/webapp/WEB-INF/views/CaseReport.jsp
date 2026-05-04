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

.nirvana-summary-title {
	font-size: 12px;
}

.nirvana-summary-value {
	font-size: 30px;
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
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="content-wrapper" style="margin-left: 35%">

					<div id="severityreport">
						<div class="col-md-5 " style="width: 100%">

							<div class="card">

								<div class="card-header">
									<center>
										<h3 class="card-title">Case Report</h3>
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
													placeholder="Please Select From Date">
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
													placeholder="Please Select To Date">
											</div>
											<br>
										</div>


									</div>

									<div class="row">

										<div class="col-md-6">
											<label for="branch_name">User Name</label>
											<div id="branch_nameDiv" class="form-group">
												<select class="form-control" id="branch_name"
													name="branch_name"
													style="color: white; background-color: #2A3038;"
													multiple="multiple" data-toggle="tooltip"
													onchange="JavaScript:sethiddenpolicy1()">
													<!-- onchange="JavaScript:showDeviceName5(this.value)" -->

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


									<center>
										<input type="submit" class="btn btn-primary m-t-10"
											id="submit-btnseverity" name="submit" value="Submit">
										<input type="reset" class="btn btn-primary m-t-10"
											id="resetbtn" onclick="Javascript:resetData();" name="reset"
											value="Reset">
									</center>



								</div>
							</div>

















						</div>
					</div>
					<!-- Datatable -->
					<!-- <div class="col-md-10" style="left: -22%">
						<div id="table-container"></div>
					</div>
 -->

					<div class="row" id="serverityloading" style="Display: none">

						<div class="col-md-10" style="left: -21%">

							<div class="card">
								<div class="card-header">
									<center>
										<h3 class="card-title" id="table-container"></h3>
									</center>
								</div>

								<div class="card-body">

									<div class="row">

										<div class="col-md-5">
											<div class="description-block border-right">
												<span style="font-size: 18px;">Total Alerts</span><br>
												<span class="nirvana-summary-value " id="TotalAlerts"></span>
											</div>
										</div>
										<div class="col-md-7">
											<div>

												<span style="font-size: 18px;">Total Smart
													Action Taken</span><br> <span class="nirvana-summary-value "
													id="SmartActionTaken"></span>
											</div>
										</div>

									</div>
									<br>


									<div>

										<table class="table table-bordered table-striped"
											id="Listingseverity" style="width: 100%;">

											<thead>
												<tr>
													<!-- <th>SR NO</th> -->
													<th>Action</th>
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






					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-viewAssign" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="modal-content"
								style="width: 120%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -20%">
								<div class="modal-header" style="background-color: #337AB7;">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -60%; margin-top: -6%">
										<span class="nirvana-summary-value" aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 45%">Case Report</h4>

								</div>
								<div class="modal-body" style="width: fit-content;">



									<table class="table table-bordered table-striped"
										id="ListingAssign" style="width: 100%;">

										<thead>
											<tr>
												<!-- <th>SR NO</th> -->
												<th>Alert Name</th>
												<th>Approved Time</th>
												<th>Smart Action Name</th>
												<th>Assigned By</th>

												<!-- 													<th>DATE</th> -->
												<!-- 													<th>TIME</th> -->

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
		src="<%=request.getContextPath()%>/static/assets/js/CaseReport.js"></script>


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
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
</body>
</html>