

<%@ page contentType="text/html; charset=UTF-8"%>
<%@ page isELIgnored="false"%>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="sec"
	uri="http://www.springframework.org/security/tags"%>

<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>Shift Management System</title>
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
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
<style>
.chart-container {
	min-height: 280px !important;
	margin-bottom: 20px;
	padding: 15px;
	border-radius: 8px;
	background-color: #13152a;
	box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
	transition: all 0.3s ease;
	border: 1px solid #2d3250;
}

@media ( max-width : 992px) {
	.chart-container {
		min-height: 250px !important;
	}
}

@media ( max-width : 768px) {
	.chart-container {
		min-height: 220px !important;
	}
}

.highcharts-title {
	font-size: 20px !important;
	font-weight: 600 !important;
	fill: #e97531 !important;
}

.row {
	margin-bottom: 20px !important;
}

.col-md-6 {
	padding: 0 15px;
}

/* .container {
    max-width: 100% !important;
    padding: 0 30px !important;
}
 */
.chart-loading {
	opacity: 0;
	transform: translateY(20px);
	transition: opacity 0.6s ease, transform 0.6s ease;
}

.chart-loaded {
	opacity: 1;
	transform: translateY(0);
}

.highcharts-legend-item text {
	font-weight: normal !important;
}

.highcharts-data-label text {
	font-weight: normal !important;
	fill: #ffffff !important;
}

.highcharts-point {
	stroke-width: 0;
}

.highcharts-legend-item rect {
	rx: 0 !important;
	ry: 0 !important;
}

.chart-loading {
	opacity: 0;
	transform: translateY(20px);
	transition: opacity 0.6s ease, transform 0.6s ease;
}

.chart-loaded {
	opacity: 1;
	transform: translateY(0);
}

.chart-loading {
	opacity: 0;
	transform: translateY(20px);
	transition: opacity 0.5s ease, transform 0.5s ease;
}

.chart-loaded {
	opacity: 1;
	transform: translateY(0);
}

.upload-section {
	background-color: #13152a !important;
	border: 1px solid #2d3250;
	border-radius: 10px;
	padding: 25px;
	margin-bottom: 30px;
	box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
	transition: all 0.3s ease;
}

.upload-section:hover {
	box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
}

#file.form-control {
	background-color: #191c2c;
	border: 1px solid #2d3250;
	border-radius: 6px;
	color: #ffffff;
	padding: 10px;
	transition: all 0.3s ease;
}

#file.form-control:focus {
	border-color: #e97531;
	box-shadow: 0 0 0 0.2rem rgba(233, 117, 49, 0.25);
}

.input-group .btn-primary {
	background-color: #e97531;
	border-color: #e97531;
	border-radius: 6px;
	padding: 10px 20px;
	font-weight: bold;
	transition: all 0.3s ease;
}

.input-group .btn-primary:hover {
	background-color: #d86a2b;
	border-color: #d86a2b;
	transform: translateY(-2px);
}

@media ( max-width : 992px) {
	.chart-container {
		min-height: 300px;
	}
}

@media ( max-width : 768px) {
	.chart-container {
		min-height: 250px;
	}
}

.highcharts-title {
	font-size: 18px !important;
	font-weight: 600 !important;
	fill: #e97531 !important;
}

#result p {
	padding: 10px;
	border-radius: 5px;
	margin-top: 15px;
	font-weight: 500;
	animation: fadeIn 0.5s ease;
}

@
keyframes fadeIn {from { opacity:0;
	transform: translateY(-10px);
}

to {
	opacity: 1;
	transform: translateY(0);
}

}
.table thead th {
	background-color: #1e2340;
	border-bottom: 2px solid #e97531 !important;
	font-weight: 600;
	padding: 12px 10px;
}

.table tbody tr:hover {
	background-color: #2a2f4a;
	transition: background-color 0.3s ease;
}

.main-panel {
	padding-bottom: 30px;
}

:root { -
	-dark-bg: #191c2c; -
	-card-bg: #1e2340; -
	-header-bg: #1e2340; -
	-title-color: #e97531; -
	-text-color: #ffffff; -
	-border-color: #2d3250; -
	-hover-bg: #2a2f4a; -
	-pagination-active: #e97531; -
	-button-blue: #007bff;
}

.pagination .page-item.active .page-link {
	background-color: #444c66 !important; /* Or any other neutral color */
	color: #fff !important;
	border-color: #444c66 !important;
}

.modal-body {
	font-size: 0.80rem !important;
}

.nirvana-card-color {
	background-color: #13152a !important;
}

body {
	background-color: #212529;
	color: var(- -text-color);
	font-family: Arial, sans-serif;
	margin: 0;
	padding: 0;
}

.navbar-dark {
	background-color: #191c2c;
	box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.navbar-brand img {
	height: 30px;
	margin-right: 10px;
}

.navbar-dark .navbar-nav .nav-link {
	color: var(- -text-color);
	padding: 10px 15px;
}

.navbar-dark .navbar-nav .nav-link:hover {
	color: var(- -title-color);
}

.nav-item.dropdown .dropdown-toggle::after {
	vertical-align: middle;
}

/* /* Container adjustments */
/* .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
}
 */
* /
.page-title {
	color: var(- -title-color);
	font-size: 24px;
	font-weight: 600;
	margin: 20px 0;
	text-align: center;
}

.upload-section {
	background-color: var(- -card-bg);
	border: 1px solid var(- -border-color);
	border-radius: 4px;
	padding: 20px;
	margin-bottom: 30px;
}

.input-group {
	margin-bottom: 0;
}

.input-group .form-control {
	background-color: var(- -dark-bg);
	border: 1px solid var(- -border-color);
	color: var(- -text-color);
}

.input-group .form-control::placeholder {
	color: rgba(255, 255, 255, 0.5);
}

.input-group .btn-primary {
	background-color: var(- -button-blue);
	border-color: var(- -button-blue);
}

.input-group .btn-primary:hover {
	background-color: #0069d9;
	border-color: #0062cc;
}

/* Card styles for the table container */
.nirvana-content-bg-color {
	background-color: var(- -dark-bg);
	padding: 0;
}

.nirvana-card-color {
	background-color: #13152a;
	border-radius: 4px;
	box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
	border: 1px solid var(- -border-color);
	margin-bottom: 30px;
}

.card-header {
	background-color: var(- -header-bg);
	border-bottom: 1px solid var(- -border-color);
	padding: 15px;
}

.nirvana-summary-title {
	color: var(- -title-color);
	font-size: 18px;
	margin: 0;
	font-weight: 600;
}

.card-body {
	padding: 15px;
}

.table {
	color: var(- -text-color);
	margin-bottom: 0;
	border-collapse: separate;
	border-spacing: 0;
	width: 100%;
}

.table thead th {
	background-color: var(- -header-bg);
	border-color: var(- -border-color);
	color: var(- -text-color);
	padding: 10px;
	font-weight: 600;
	border-bottom: 2px solid var(- -border-color);
	text-align: left;
	vertical-align: bottom;
	cursor: pointer;
}

.table thead th:hover {
	background-color: var(- -hover-bg);
}

.table-bordered {
	border: 1px solid var(- -border-color);
}

.table-bordered td, .table-bordered th {
	border: 1px solid var(- -border-color);
}

.table tbody tr:hover {
	background-color: var(- -hover-bg);
}

.table td {
	padding: 8px 10px;
	vertical-align: middle;
}

/* DataTables specific styling */
.dataTables_wrapper .dataTables_filter {
	text-align: right;
	margin-bottom: 35px;
}

.dataTables_wrapper .dataTables_filter label {
	color: var(- -text-color);
	font-weight: normal;
	display: inline-flex;
	align-items: center;
}

.dataTables_wrapper .dataTables_filter input {
	background-color: var(- -dark-bg);
	border: 1px solid var(- -border-color);
	border-radius: 3px;
	color: var(- -text-color);
	margin-left: 8px;
	padding: 5px 10px;
}

.dataTables_info {
	color: var(- -text-color);
	padding-top: 10px;
}

/* Pagination styling */
.pagination {
	display: flex;
	justify-content: flex-end;
}

.pagination .page-item .page-link {
	background-color: var(- -card-bg);
	border-color: var(- -border-color);
	color: var(- -text-color);
}

.pagination .page-item.active .page-link {
	background-color: var(- -pagination-active);
	border-color: var(- -pagination-active);
	color: white;
}

.pagination .page-item.disabled .page-link {
	background-color: var(- -card-bg);
	border-color: var(- -border-color);
	color: #6c757d;
}

.pagination .page-item:not(.active) .page-link:hover {
	background-color: var(- -hover-bg);
}

/* Logo and branding */
.logo-container {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 10px 0;
}

.scanplus-logo {
	height: 40px;
}

/* Chart containers */
.chart-container {
	height: 300px;
	margin-bottom: 15px;
}

/* Responsive adjustments */
@media ( max-width : 768px) {
	.dataTables_wrapper .dataTables_filter {
		text-align: left;
		margin-top: 10px;
	}
	.pagination {
		justify-content: center;
		margin-top: 15px;
	}
	.chart-col {
		margin-bottom: 20px;
	}
}

/* Notification icon */
.notification-badge {
	position: relative;
	top: -8px;
	right: 8px;
	background-color: var(- -title-color);
	color: white;
	border-radius: 50%;
	padding: 2px 6px;
	font-size: 12px;
}

/* Form button styling */
.btn-upload {
	background-color: var(- -button-blue);
	color: white;
	border: none;
	padding: 8px 16px;
	border-radius: 3px;
	cursor: pointer;
}

.btn-upload:hover {
	background-color: #0069d9;
}

/* File input styling */
.file-input-container {
	position: relative;
	display: inline-block;
	width: 100%;
}

.custom-file-input {
	background-color: var(- -dark-bg);
	border: 1px solid var(- -border-color);
	color: var(- -text-color);
	padding: 10px;
	border-radius: 3px 0 0 3px;
}

.dark-mode {
	background-color: #171A2B !important;
}

.chart-col {
	padding: 0 10px;
}

.container {
	max-width: 100% !important;
	padding: 10px 15px !important;
	margin: 0 auto !important;
}

.main-panel {
	width: 100% !important;
	padding-bottom: 0 !important;
}

/* Chart container adjustments */
.chart-container {
	min-height: 300px;
	margin-bottom: 20px;
	border-radius: 4px !important;
	box-shadow: none !important;
	border: 1px solid #2d3250 !important;
}

.row {
	margin-right: 0 !important;
	margin-left: 0 !important;
}

/* Add padding to the main content area */
.page-body-wrapper {
	padding-top: 15px;
}

/* Match the card style to incident UI */
.nirvana-card-color {
	background-color: #13152a !important;
	border-radius: 4px !important;
	box-shadow: none !important;
	border: 1px solid #2d3250 !important;
	margin-bottom: 15px !important;
}

/* Header styling to match incident UI */
.nirvana-card-color .card-header {
	background-color: #13152a !important;
	border-bottom: 1px solid #2d3250 !important;
	padding: 10px 15px !important;
}

.nirvana-summary-title {
	text-align: left !important;
	font-size: 16px !important;
	margin: 0 !important;
	font-weight: 500 !important;
	color: #e97531 !important;
}

/* Upload section adjustments */
.upload-section {
	background-color: #13152a !important;
	border: 1px solid #2d3250 !important;
	border-radius: 4px !important;
	padding: 15px !important;
	margin-bottom: 20px !important;
	box-shadow: none !important;
}

/* Table adjustments */
.table thead th {
	background-color: #13152a !important;
	border-bottom: 1px solid #2d3250 !important;
	font-weight: 500 !important;
	padding: 10px !important;
	color: #fff !important;
}

.table-bordered {
	border: none !important;
}

.table-bordered td, .table-bordered th {
	border: 1px solid #2d3250 !important;
}

/* Search box styling */
.dataTables_wrapper .dataTables_filter {
	text-align: right !important;
	margin-bottom: 20px !important;
}

.dataTables_wrapper .dataTables_filter input {
	background-color: #191c2c !important;
	border: 1px solid #2d3250 !important;
	border-radius: 4px !important;
	color: #fff !important;
	margin-left: 8px !important;
	padding: 5px 10px !important;
}

/* Full width table container */
.table-responsive {
	width: 100% !important;
}

/* Adjust button styling to match incident UI */
.btn-primary {
	background-color: #007bff !important;
	border-color: #007bff !important;
	border-radius: 4px !important;
}

/* Make sure the header uses full width like in the incident UI */
.col-md-12 {
	padding-right: 0 !important;
	padding-left: 0 !important;
}

/* Fix for center alignment issues */
center {
	text-align: left !important;
}

/* Match the chart title positioning */
.highcharts-title {
	margin-top: 10px !important;
}

/* Remove extra margins around card header */
.nirvana-card-color .card-header .row {
	margin-right: 0 !important;
	margin-left: 0 !important;
	margin-bottom: 0 !important;
	margin-top: 0 !important;
}

/* File input styling to match incident UI */
#file.form-control {
	background-color: #191c2c !important;
	border: 1px solid #2d3250 !important;
	border-radius: 4px !important;
	color: #ffffff !important;
	padding: 8px 10px !important;
}

.pagination {
	margin-top: 10px !important;
}

/* Fix back button positioning */
.btn-secondary {
	margin-left: 0 !important;
}
</style>

<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script
	src="https://cdn.datatables.net/1.11.5/js/jquery.dataTables.min.js"></script>
<script src="https://code.highcharts.com/highcharts.js"></script>
<script src="https://code.highcharts.com/modules/exporting.js"></script>
<script src="https://code.highcharts.com/modules/export-data.js"></script>
<script src="https://code.highcharts.com/modules/accessibility.js"></script>

</head>

<body class="dark-mode">
	<!-- partial -->
	<div class="container-fluid page-body-wrapper">
		<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
		<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
		<div class="main-panel">
			<div>
				<a class="btn btn-secondary" href="/ScanPlus-SOAR/dashboard/Alerts"
					style="background: none; border: none; margin-bottom: 0px; margin-top: 9px; color: white; margin-left: -9%;">
					<i class="fa fa-arrow-left" aria-hidden="true"></i>
				</a>
			</div>
			<div class="container mt-3">

				<div class="row">
					<div class="col-md-12">
						<div class="upload-section">
							<div class="row justify-content-center">
								<div class="col-md-8">
									<form id="uploadForm" method="post"
										enctype="multipart/form-data">
										<div class="input-group">
											<input type="file" name="file" id="file"
												class="form-control text-danger" accept=".pdf,.xls,.xlsx"
												required />
											<button type="submit" class="btn btn-primary">Upload</button>
										</div>
									</form>
								</div>
							</div>
							<div class="row justify-content-center">
								<div class="col-md-8 text-center">
									<div id="result" class="fw-bold text-success"></div>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div class="row">

					<div class="col-md-6">

						<div id="barChartContainer" class="chart-container"></div>

					</div>

					<div class="col-md-6">

						<div id="pieChartContainer" class="chart-container"></div>
					</div>
				</div>

				<div class="row">
					<div class="col-md-12">
						<div class="nirvana-content-bg-color">
							<div class="nirvana-card-color">
								<div class="nirvana-card-color card-header">
									<div class="row"
										style="margin-right: -15%; margin-left: -5%; margin-bottom: 29px; margin-top: -1%;">
										<div class="col-md-12" style="width: 100%; margin-top: 27px;">
											<center>
												<h4 class="nirvana-summary-title"
													style="color: #e97531; text-align: center !important;">Shift
													Management</h4>
											</center>
										</div>
									</div>
								</div>
								<div class="card-body">
									<div class="table-responsive">
										<div class="dataTables_wrapper dt-bootstrap4">
											<!-- Search field aligned right -->
											<div class="row mb-3">
												<div class="col-md-12 text-right"></div>
											</div>

											<!-- Table -->
											<table id="Listing_Copy"
												class="table table-bordered table-hover dataTable"
												style="width: 100%">
												<thead>
													<tr>
														<th>Employee Name</th>
														<th>Shift Date</th>
														<th>Shift Type</th>
														<th>Shift Time</th>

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
					</div>
				</div>
			</div>
		</div>
	</div>

	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap-timepicker1.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/highcharts.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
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
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.select.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/report.js"></script>


</body>
</html>