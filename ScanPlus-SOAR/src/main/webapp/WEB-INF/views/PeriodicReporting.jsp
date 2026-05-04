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
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
 <link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico.png" />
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
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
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
<!-- endinject -->
<style type="text/css">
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
.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

h2.swal2-modal .swal2-title {
	color: #000000;
}

.swal2-modal .swal2-content {
	color: #000000;
}
</style>
<style>
#password+.mdi {
	cursor: pointer;
	pointer-events: all;
}

#cpassword+.mdi {
	cursor: pointer;
	pointer-events: all;
}
</style>
<style type="text/css">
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

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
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
border:1px solid #6c757d;
}
.card-title {
	float: none !important;
	text-align: center !important;
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.nirvana-summary-title {
	font-size: 18px;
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
.form-control-navbar)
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
border-color:


#6c757d00

;
background-color
:
#6c757d38

;
}
.btn, .fc .fc-button-group>.btn, .fc .btn-group>button, .fc .fc-button-group>button,
	.ajax-upload-dragdrop .btn-group>.ajax-file-upload, .fc .ajax-upload-dragdrop .fc-button-group>.ajax-file-upload,
	.ajax-upload-dragdrop .fc .fc-button-group>.ajax-file-upload,
	.swal2-modal .swal2-buttonswrapper .btn-group>.swal2-styled, .fc .swal2-modal .swal2-buttonswrapper .fc-button-group>.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group>.swal2-styled,
	.wizard>.actions .btn-group>a, .fc .wizard>.actions .fc-button-group>a,
	.wizard>.actions .fc .fc-button-group>a, .btn-group-vertical>.btn, .fc .btn-group-vertical>button,
	.ajax-upload-dragdrop .btn-group-vertical>.ajax-file-upload,
	.swal2-modal .swal2-buttonswrapper .btn-group-vertical>.swal2-styled,
	.wizard>.actions .btn-group-vertical>a {
	position: relative;
	flex: 1 1 auto;
}

button

:not
(
:disabled


),
[
type
=
"button"
]




:not

(
:disabled



),
[
type
=
"reset"
]




:not



(
:disabled





),
[
type
=
"submit"
]




:not




(
:disabled



)
{
cursor



:



pointer



;
border-color



:


#6c757d00


;
background-color


:

#6c757d38


;
}
.row {
	display: flex;
	flex-wrap: wrap;
	margin-right: -0.75rem;
	margin-left: -0.75rem;
	padding-top: 0.5rem;
	justify-content: space-around;
}


.page-body-wrapper {
	margin-top: 4% !important;
	margin-left: -8% !important;
	width: calc(100% - 0px) !important;
}




@media ( max-width : 768px) {
	.row {
		grid-template-columns: 1fr;
	}
}

.section-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	flex-wrap: wrap;
}

.section-header h2 {
	font-size: 20px;
	margin: 0 0 10px 0;
}

#warnings {
	font-size: 22px;
}

 .health-card .mt-2 {
	margin-top: -4% !important;
} 
.cpu-mem-card {
	min-height: 260px !important; /* increase height as you want */
}

.disk-gauge {
	height: 220px !important; /* Increase HEIGHT */
	width: 100% !important; /* Increase WIDTH */
}

/* ===== TOGGLE SWITCH ===== */
.switch {
    position: relative;
    display: inline-block;
    width: 46px;
    height: 22px;
}

.switch input {
    opacity: 0;
    width: 0;
    height: 0;
}

.slider {
    position: absolute;
    cursor: pointer;
    inset: 0;
    background-color: #ccc;
    transition: 0.4s;
    border-radius: 34px;
}

.slider:before {
    position: absolute;
    content: "";
    height: 18px;
    width: 18px;
    left: 2px;
    bottom: 2px;
    background-color: white;
    transition: 0.4s;
    border-radius: 50%;
}

input:checked + .slider {
    background-color: #22c55e; /* green */
}

input:checked + .slider:before {
    transform: translateX(24px);
}

/* optional hover */
.slider:hover {
    box-shadow: 0 0 2px #22c55e;
}

/* ===== DATATABLE FIX ===== */
#reportTable {
    table-layout: fixed !important;
    width: 100% !important;
}

#reportTable th,
#reportTable td {
    white-space: nowrap;
    vertical-align: middle;
}


/* header color */
#reportTable thead th {
    color: #b9c1ff;
    font-weight: 600;
    background: #0f172a;
}

/* body */
#reportTable tbody td {
    color: #ffffff;
}

/* 🔥 FIX DATATABLE HEADER WIDTH ISSUE */
.dataTables_scrollHeadInner,
.dataTables_scrollHeadInner table {
    width: 100% !important;
}

.dataTables_scrollBody table {
    width: 100% !important;
}

.dataTables_scrollHead table {
    table-layout: fixed !important;
}

#reportTable {
    table-layout: fixed !important;
}
/* Action buttons padding fix */
.action-btn {
    padding: 7px 11px !important;
    line-height: 1;
}


</style>
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />

</head>
<body class="dark-mode">
	<div
		class="nirvana-content-bg-color nirvana-stick-to-top container-scroller"
		style="margin-bottom: -20px">

		<div class="container-fluid page-body-wrapper">

			<!-- NAVIGATION -->
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />


			<!-- ================== PAGE CONTENT ================== -->
			<div class="content-wrapper nirvana-content-bg-color"
				style="padding: 20px;">


				<!-- ================== BACK BUTTON ================== -->
				<div>
					<a class="btn btn-secondary" href="/ScanPlus-SOAR/dashboard/Alerts"
						style="background: none; border: none; margin-bottom: 5px; margin-top: 5px; color: white; margin-left: -2%;">
						<i class="fas fa-arrow-left"></i>
					</a>
				</div>


				<!-- ================== PAGE HEADING ================== -->
						<div class="main-panel" style="padding-top: 0px;">
<!-- 				<div>
					<a class="btn btn-secondary" href="/ScanPlus-SOAR/dashboard/Alerts"
						style="background: none; border: none; margin-bottom: 0px; margin-top: 9px; color: white; margin-left: -9%;">
						<i class="fa fa-arrow-left" aria-hidden="true"></i>
					</a>
				</div> -->
				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: 10%">
					<div class="row"
						style="margin-left: -6%; margin-bottom: 100px; margin-top: 1%; width: 78%;">
						<div class="col-md-10" style="width: 100%; margin-top: -3px;">
							<div class="nirvana-card-color card" style="margin-top: -2%;">

								<div class="nirvana-card-color card-header">
									<center>
										<h4 class="nirvana-summary-title" style="color: #e97531;">Periodic
											Reporting</h4>
									</center>
								</div>


								<div style="padding: 10px;">
									<form>
												<div id="emailAlert"
     class="alert alert-warning"
     style="display:none;">
    ⚠️ This email already exists. Please use a different email.
</div>
										<div class="row">
											<div class="col-md-4" style="margin-left: 5%;">
												<div class="form-group">
													<label for="reportName">Report Name</label>
													<div class="form-group">
														<select class="form-control" id="reportName">
															<option value="" disabled selected>--Choose
																Fields--</option>
															<option value="Action Report">Action Report</option>
															<option value="Playbook Response">Playbook
																Response</option>
															<option value="View Application Users">View
																Application Users</option>

														</select>
													</div>
												</div>
											</div>

											<div class="col-md-4" style="margin-left: 24%;">
												<div class="form-group">
													<label for="recipientName">Recipient Name</label> <input
														type="text" id="recipientName"
														placeholder="e.g., Shubham Jadhav" class="form-control" />

												</div>
											</div>
										</div>

										<div class="row">
											<div class="col-md-4" style="margin-left: 5%;">
												<div class="form-group">
													<label for="scheduleTime">Scheduler Time</label> <input
														type="time" class="form-control" id="scheduleTime"
														style="text-transform: uppercase;" />
												</div>
											</div>

											<div class="col-md-4" style="margin-left: 24%;">
												<div class="form-group">
													<label for="reportType">Report Type</label>
													<div class="form-group">
														<select class="form-control" id="reportType">
															<option value="daily">Daily</option>
															<option value="weekly">Weekly</option>
														</select>
													</div>
													<!-- 	<label for="recipientName">Recipient Name</label> <input
														type="text" id="recipientName"
														placeholder="e.g., Shubham Jadhav" class="form-control"
														/> -->
												</div>
											</div>
										</div>


										<div class="row">
											<div class="col-md-4" style="margin-left: 5%;">
												<div class="form-group">
													<label for="recipientEmail">Recipient Email</label> <input
														type="email" id="recipientEmail"
														placeholder="e.g., shubham@example.com"
														class="form-control" />
												</div>
											</div>

											<div class="col-md-4" style="margin-left: 24%;">
												<div class="form-group" id="daysRow" style="display: none;">
													<label for="scheduleDays">Select Day</label> <select
														id="scheduleDays" class="form-control">
														<option value="">-- Select Day --</option>
														<option value="Sunday">Sunday</option>
														<option value="Monday">Monday</option>
														<option value="Tuesday">Tuesday</option>
														<option value="Wednesday">Wednesday</option>
														<option value="Thursday">Thursday</option>
														<option value="Friday">Friday</option>
														<option value="Saturday">Saturday</option>
														
													</select>
												</div>
											</div>

										</div>

										<div class="form-group row">
											<div
												class="col-sm-12 text-center d-flex justify-content-center">
												<button type="button" class="btn btn-primary mx-2"
													id="submitBtn" style="max-width:21%;">Submit /
													Update</button>
<!-- onclick="getSLPreport()" -->
												<!-- 	<button type="button" class="btn btn-primary mx-2"
													id="resetbtn">Clear</button> -->
											</div>
										</div>
									</form>
								</div>
							</div>

						</div>

						<div
							class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
							style="margin-left: -11%">
							<div class="row"
								style="margin-right: -15%; margin-left: -5%; margin-bottom: 29px; margin-top: -1%;">
								<div class="col-md-10" style="width: 100%; margin-top: 27px;">
									<div class="nirvana-card-color card" style="display: none;">

										<div class="card-header">
											<center>
												<h4 class="nirvana-summary-title" style="color: #e97531;">
													Scheduled Reports</h4>
											</center>
										</div>



										<div class="card-body">
										
											<table class="table  table-bordered table-striped"
												id="reportTable" style="width: 100%;">

												<thead>
													<tr class="">
														<th>REPORT NAME</th>
														<th>TYPE</th>
														<th>TIME</th>
														<th>DAY</th>
														<th>RECIPIENT</th>
														<th>ACTIONS</th>
														<th>STATUS</th> <!-- ✅ NEW -->
													</tr>
												</thead>
												<tbody>
													<!-- Dynamic content will be added here -->
												</tbody>
											</table>
										
										</div>

									</div>
								</div>
							</div>
						</div>

					</div>
					<!-- 						</div> -->
				</div>
		
	
			</div>

			
		
</div>
		</div>
		<!-- page-body-wrapper end -->
	</div>

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />

	<script
		src="<%=request.getContextPath()%>/resources/assests/js/jquery.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/bootstrap.bundle.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/assests/js/select2.min.js"></script>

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
		src="<%=request.getContextPath()%>
			/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js">
		
	</script>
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
		src="<%=request.getContextPath()%>/static/assets/js/PeriodicReporting.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.js"></script>

	<script src="https://code.highcharts.com/highcharts.js"></script>


</body>
</html>