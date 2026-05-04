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
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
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
border


























:













 













1
px













 













solid













 













#6c757d


























;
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

.health-card {
	background: #151620;
	color: white;
	border-radius: 10px;
	padding: 15px;
	min-height: 150px; /* or 180px, 200px, etc. */
	box-shadow: 0 0 5px #000;
}

.health-title {
	font-size: 20px;
	font-weight: 600;
	color: #e97531;
	margin-bottom: 6px;
}

.health-value {
	font-size: 20px;
	font-weight: bold;
}

.page-body-wrapper {
	margin-top: 4% !important;
	margin-left: -8% !important;
	width: calc(100% - 0px) !important;
}

.health-card {
	background: #13152a;
	border-radius: 12px;
	padding: 24px 20px;
	position: relative;
	overflow: hidden;
	min-height: 120px;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
}

.health-card::before {
	content: '';
	position: absolute;
	left: 0;
	top: 0;
	bottom: 0;
	width: 4px;
}
/* 
        .health-card:nth-child(1)::before {
            background: #ef4444;
        }
 */
.health-card:nth-child(2)::before {
	background: #dc2626;
}

.health-card:nth-child(3)::before {
	background: #eab308;
}

.health-card:nth-child(4)::before {
	background: #22c55e;
}

.health-title {
	color: white;
	font-size: 20px;
	font-weight: 500;
	display: block;
	margin-bottom: 12px;
	text-transform: capitalize;
}

.metric-value {
	font-size: 22px;
	font-weight: 600;
	line-height: 1;
}

.metric-value.critical {
	color: #ef4444;
}

.metric-value.high {
	color: #dc2626;
}

.metric-value.medium {
	color: #eab308;
	font-size:20px !important;
}

.metric-value.low {
	color: #22c55e;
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
				<div class="section-header" style="margin-bottom: 20px;">
					<span style="margin-left: 46%; color: #e97531; font-size: 30px;">
						System Health </span>
				</div>

				<div style="text-align: center; margin-bottom: 15px;">
					<span style="color: #e97531; font-size: 18px; margin-left: 2%;">
						System IP Address: <span id="systemIp">Loading...</span>
					</span>
					<!-- 
					<button class="btn btn-sm btn-warning" style="margin-left: 5%;"
						onclick="refreshSystemHealth()">Refresh to get latest
						status</button> -->
				</div>

				<!-- ========================================================= -->
				<!-- ======================= ROW 1 ============================ -->
				<!-- ========================================================= -->
				<div class="row">

					<div class="col-12 col-md-3 mb-3">
						<div class="health-card">
							<span class="health-title">System Status</span> <span
								id="systemStatus" class="metric-value medium"></span>
						</div>
					</div>

					<div class="col-12 col-md-3 mb-3">
						<div class="health-card">
							<span class="health-title">System Uptime</span> <span
								id="systemUptime" class="metric-value medium"></span>
						</div>
					</div>

					<div class="col-12 col-md-3 mb-3">
						<div class="health-card">
							<span class="health-title">Warnings</span> <span id="warnings"
								class="metric-value high">0</span>
						</div>
					</div>

					<div class="col-12 col-md-3 mb-3">
						<div class="health-card">
							<span class="health-title">Internet Status</span> <span
								id="internetStatus" class="metric-value low"></span>
						</div>
					</div>

				</div>



				<!-- ========================================================= -->
				<!-- ======================= ROW 2 ============================ -->
				<!-- ========================================================= -->

				<div class="row">

					<!-- Windows Defender -->
					<div class="col-12 col-md-4 mb-3">
						<div class="health-card" style="padding: 20px;">
							<div class="health-title">Windows Defender</div>

							<div id="defenderStatus" class="health-value"></div>
							<br>
							<div id="firewallInlineStatus" class="health-value"></div>
						</div>
					</div>

					<!-- Operating System Info -->
					<div class="col-12 col-md-4 mb-3">
						<div class="health-card" style="padding: 20px;">
							<div class="health-title">OS Information</div>
							<div id="osInfo" class="health-value"></div>
						</div>
					</div>

					<!-- Firewall Detailed Status -->
					<div class="col-12 col-md-4 mb-3">
						<div class="health-card" style="padding: 20px;">
							<div class="health-title">Firewall Status</div>

							<div id="firewallStatus"></div>
						</div>
					</div>

				</div>

				<!-- ======================= ROW 3 ============================ -->


				<div class="row" id="usageRow">

					<div class="col-12 col-md-6 mb-3">
						<div class="health-card cpu-mem-card" style="text-align: center;">
							<span class="health-title">CPU Usage</span><br>
							<div id="cpuChart" style="height: 250px;"></div>
						</div>
					</div>


					<div class="col-12 col-md-6 mb-3">
						<div class="health-card cpu-mem-card" style="text-align: center;">
							<span class="health-title">Memory Usage</span><br>
							<div id="memoryChart" style="height: 250px;"></div>
						</div>
					</div>
				</div>

				<div class="row">
					<div class="col-md-12">
						<div class="health-card" style="padding: 20px;">

							<h4 class="text-center">Disk Usage</h4>

							<div class="row">

								<!-- LEFT: DONUT -->
								<div class="col-md-5 text-center">
									<div id="overallDiskDonut" style="height: 280px;"></div>
								</div>

								<!-- RIGHT: LIST OF DRIVES -->
								<div class="col-md-7" id="driveList">
									<!-- JS will append drive rows here -->
								</div>

							</div>
						</div>
					</div>
				</div>


			</div>
			<!-- content-wrapper end -->
			<div id="systemWarningToast"
				style="position: fixed; top: 20px; right: 10px; background: #e97531; color: white; padding: 25px 35px; border-radius: 8px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.3); display: none; z-index: 999999; font-size: 16px;">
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
		src="<%=request.getContextPath()%>/static/assets/js/systemHealth.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.js"></script>

	<script src="https://code.highcharts.com/highcharts.js"></script>

	<script>
		var cpuChart = Highcharts.chart('cpuChart', {
			chart : {
				type : 'line',
				height : 250
			// Increase height here
			},
			title : {
				text : ''
			},

			credits : {
				enabled : false
			}, // REMOVE HIGHCHARTS MARK

			xAxis : {
				categories : [],
				labels : {
					style : {
						color : '#ffffff' // ❗ WHITE COLOR FOR X LABELS
					}
				}
			},
			yAxis : {
				max : 100,
				title : {
					text : 'CPU (%)',
					style : {
						color : '#ffffff'
					}
				},
				labels : {
					style : {
						color : '#ffffff' // ❗ WHITE COLOR FOR Y LABELS
					}
				}
			},

			series : [ {
				name : 'CPU',
				data : []
			} ]
		});

		var memoryChart = Highcharts.chart('memoryChart', {
			chart : {
				type : 'line',
				height : 250
			// Increase height here
			},
			title : {
				text : ''
			},

			credits : {
				enabled : false
			}, // REMOVE HIGHCHARTS MARK

			xAxis : {
				categories : [],
				labels : {
					style : {
						color : '#ffffff' // ❗ WHITE COLOR FOR X LABELS
					}
				}
			},
			yAxis : {
				max : 100,
				title : {
					text : 'Memory (%)',
					style : {
						color : '#ffffff'
					}
				},
				labels : {
					style : {
						color : '#ffffff' // ❗ WHITE COLOR FOR Y LABELS
					}
				}
			},
			series : [ {
				name : 'Memory',
				data : []
			} ]
		});
	</script>
</body>
</html>