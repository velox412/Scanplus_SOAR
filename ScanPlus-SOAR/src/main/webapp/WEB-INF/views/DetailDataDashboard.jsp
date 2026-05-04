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
<title>ScanPlus-SIEM</title>
<!-- plugins:css -->
<!-- pop alert:css -->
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
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/dist/css/Lobibox.min.css"> --%>
<%--         <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/dist/css/normalize.css"> --%>
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/dist/css/notifications.css"> --%>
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

<!-- 	<link rel="stylesheet" -->
<!-- 	href="https://github.com/downloads/lafeber/world-flags-sprite/flags32.css"> -->
<!-- endinject -->
<!-- Plugin css for this page -->

<!-- End plugin css for this page -->

<style type="text/css">
table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.card-footer {
	border-top: 1px solid #343a40 !important;
	background-color: rgba(0, 0, 0, .1);
}

.border-right {
	border-right: 1px solid #ffffff !important;
}

.fa-users-cog {
	color: white;
}
/* .h4 {text-align: center !important;} */
.dark-mode .card .card-footer {
	background-color: #343a40;
}
/* .card-title { */
/*     text-align: center !important; */
/* } */
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}

[class$="-legend"] {
	list-style: none;
	cursor: pointer;
	padding-left: 0;
	font-size: 13px;
}

[class$="-legend"] li {
	display: inline-block;
	padding: 0 5px;
	/* 	width: 250px;  */
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
}

[class$="-legend"] li.hidden {
	text-decoration: line-through;
}

[class$="-legend"] li span {
	border-radius: 5px;
	display: inline-block;
	height: 10px;
	margin-right: 3px;
	width: 10px;
}
</style>
<style>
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

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5%;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

.dataTables_wrapper .dataTable thead th {
	/* animation: none; */
	border-bottom-width: thin !important;
	color: white;
	font-weight: bold;
}
</style>
<style type="text/css">
#container {
	max-width: 400px;
	margin: 0 auto;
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
</style>
<style type="text/css">
.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}
</style>
<style type="text/css">
.card {
	background-color: rgba(0, 0, 0, 0.2);
}

.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}

.fa-network-wired {
	color: white;
}

.f32 .flag {
	height: 20px !important;
	width: 20px !important;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}
</style>

<style type="text/css">
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.table-responsive {
	display: block;
	width: 100%;
	overflow-x: hidden !important;
}

.info-box .info-box-text, .info-box .progress-description {
	color: white;
}
/* .dark-mode { */
/*     background-color: #191c24 !important; */
/*     color: #fff; */
/* } */
body {
	font-size: 140%;
}

a {
	cursor: pointer;
}

.card-body .row .col-md-5::-webkit-scrollbar {
	width: 5px;
}

/* Track */
.card-body .row .col-md-5::-webkit-scrollbar-track {
	box-shadow: inset 0 0 5px #3b4046;
	border-radius: 10px;
}

/* Handle */
.card-body .row .col-md-5::-webkit-scrollbar-thumb {
	background: #3b4046;
	border-radius: 10px;
}

/* Handle on hover */
.card-body .row .col-md-5::-webkit-scrollbar-thumb:hover {
	background: #272a2e;
}
</style>
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>


<style type="text/css">
.customeTable1 table {
	width: 100%;
	font-size: 90%;
	border-collapse: separate;
}

.customeTable1 th {
	background-color: rgb(46, 51, 56);
	text-align: left;
	padding: 5px;
}

.customeTable1 td {
	text-align: left;
	padding: 7px;
	text-align: left;
}

.customeTable1 tr {
	border-bottom: 1px solid #6c757d33;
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

.example::-webkit-scrollbar {
	display: none;
}

.highcharts-background {
	fill: #13152a;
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
	<div class="container-scroller" style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->

		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include
				page="/WEB-INF/views/CyberresonanceDashboardNavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">

				<div style="margin-left: -9%;"
					class="nirvana-content-bg-color content-wrapper">

					<input type="hidden" id="valueofdetails" name="valueofdetails"
						value="${valueofdetails}">
					<div class="row">

						<div class="col-12">
							<span id="detailvalueget"></span>
						</div>
					</div>
					<br>

					<div class="row">

						<div class="col-12">

							<div class="nirvana-card-color card" style="height: 98%;">
								<div class="card-body" style="min-height: 285px;">
									<div class="row" id="assetpiechartsDiv" style="display: none;">
										<div class="col-sm-4 col-4">

											<div class="description-block border-right">

												<div class="row">
													<span class="" id=""
														style="font-size: 16px; padding-left: 27%; padding-bottom: 7%; color: #9b9b9bd9; text-align: center;">Windows</span>
												</div>

												<div class="row" style="padding-bottom: 7%;">
													<canvas id="pieChartWindows"></canvas>
													<i class="fa fa-windows fa-2x" aria-hidden="true"
														style="position: absolute; top: 34%; left: 33%; color: #f36fa0;"></i>

												</div>
												<div class="row">
													<span class="" id=""
														style="font-size: 23px; padding-left: 27%; padding-bottom: 7%; color: #f36fa0; text-align: center; font-family: sans-serif">48</span>
													<span
														style="color: #9b9b9bd9; padding-top: 2%; font-size: 79%;">&nbsp;/
														Attacks</span>
												</div>
												<div class="row">
													<span class="" id=""
														style="font-size: 16px; padding-left: 20%; padding-bottom: 7%; color: #29b56f; text-align: center; font-family: sans-serif"><i
														class="fa fa-caret-down" aria-hidden="true"></i>&nbsp;&nbsp;0%</span><span>&nbsp;
														Last 30 days</span>

												</div>
											</div>
										</div>
										<div class="col-sm-4 col-4">

											<div class="description-block border-right">

												<div class="row">
													<span class="" id=""
														style="font-size: 16px; padding-left: 27%; padding-bottom: 7%; color: #9b9b9bd9; text-align: center; margin-left: 5%;">Linux</span>
												</div>

												<div class="row" style="padding-bottom: 7%;">
													<canvas id="pieChartLinux"></canvas>
													<i class="fa fa-linux fa-2x" aria-hidden="true"
														style="position: absolute; top: 34%; left: 33%; color: #10b4d3;"></i>

												</div>
												<div class="row">
													<span class="" id=""
														style="font-size: 23px; padding-left: 27%; padding-bottom: 7%; color: #10b4d3; text-align: center; font-family: sans-serif">20</span>
													<span
														style="color: #9b9b9bd9; padding-top: 2%; font-size: 79%;">&nbsp;/
														Attacks</span>
												</div>
												<div class="row">
													<span class="" id=""
														style="font-size: 16px; padding-left: 20%; padding-bottom: 7%; color: #29b56f; text-align: center; font-family: sans-serif"><i
														class="fa fa-caret-down" aria-hidden="true"></i>&nbsp;&nbsp;0%</span><span>&nbsp;
														Last 30 days</span>

												</div>
											</div>
										</div>
										<div class="col-sm-4 col-4">

											<div class="description-block">

												<div class="row">
													<span class="" id=""
														style="font-size: 16px; padding-left: 27%; padding-bottom: 7%; color: #9b9b9bd9; text-align: center; margin-left: 5%;">Mac</span>
												</div>

												<div class="row" style="padding-bottom: 7%;">
													<canvas id="pieChartMac"></canvas>
													<i class="fa fa-apple fa-2x" aria-hidden="true"
														style="position: absolute; top: 34%; left: 33%; color: #faba2a;"></i>

												</div>
												<div class="row">
													<span class="" id=""
														style="font-size: 23px; padding-left: 27%; padding-bottom: 7%; color: #faba2a; text-align: center; font-family: sans-serif">30</span>
													<span
														style="color: #9b9b9bd9; padding-top: 2%; font-size: 79%;">&nbsp;/
														Attacks</span>
												</div>
												<div class="row">
													<span class="" id=""
														style="font-size: 16px; padding-left: 20%; padding-bottom: 7%; color: #29b56f; text-align: center; font-family: sans-serif"><i
														class="fa fa-caret-down" aria-hidden="true"></i>&nbsp;&nbsp;0%</span><span>&nbsp;
														Last 30 days</span>

												</div>
											</div>
										</div>
									</div>
									<br>
									<div class="row">
										<div class="col-md-12">
											<div class="example customeTable1" id="tablefordatadetails"></div>
										</div>
									</div>

									<div class="row" id="topologynoderowdiv" style="display: none;">
										<div class="col-md-5"
											style="padding: 0; overflow: auto; height: 697px;">
											&nbsp;<span style="font-weight: 600;">Network tree
												data</span><br>
											<div class="example customeTable1"
												id="containertopologytable"></div>
										</div>
										<div class="col-md-7" style="padding: 0;">
											<div id="containertopologynode"></div>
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

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />

	<script
		src="<%=request.getContextPath()%>/static/assets/js/DetailsDataDashboard.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>


	<!-- 	<script src="https://code.highcharts.com/highcharts.js"></script> -->
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/highcharts.js"></script>

	<script src="https://code.highcharts.com/modules/networkgraph.js"></script>
	<script src="https://code.highcharts.com/modules/exporting.js"></script>
	<script src="https://code.highcharts.com/modules/accessibility.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>




	<script
		src="https://cdnjs.cloudflare.com/ajax/libs/date-fns/1.30.1/date_fns.js"></script>
	<script
		src="https://cdn.jsdelivr.net/npm/chartjs-adapter-date-fns/dist/chartjs-adapter-date-fns.bundle.min.js"></script>

	<!-- Layout styles -->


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
		src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>



	<script
		src="<%=request.getContextPath()%>/static/fnFindCellRowIndexes.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/static/assets/js/geograph.js"></script> --%>
</body>
</html>