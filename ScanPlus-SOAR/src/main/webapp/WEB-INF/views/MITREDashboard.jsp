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

<%-- <link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/AdminPro/css/c3.min1.css">	 --%>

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
	border-right: 1px solid #707583 !important;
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

/* ul {
	-moz-column-count: 2;
	/* 	-moz-column-gap: 20px; */
-webkit-column-count














































































































































































































:







































































































 







































































































2;
/* 	-webkit-column-gap: 20px; */
column-count














































































































































































































:







































































































 







































































































2;
/* 	column-gap: 20px; */
}
* /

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
</style>
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>


<style type="text/css">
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

.progressbar {
	display: inline-block;
	width: 100px;
	margin: 25px;
}

.progress .progress-bar {
	border-radius: 1000px;
}

.highcharts-figure, .highcharts-data-table table {
	min-width: 320px;
	max-width: 500px;
	margin: 1em auto;
}

#percentagehalfpiechart {
	height: 400px;
}

.highcharts-data-table table {
	font-family: Verdana, sans-serif;
	border-collapse: collapse;
	border: 1px solid #ebebeb;
	margin: 10px auto;
	text-align: center;
	width: 100%;
	max-width: 500px;
}

.highcharts-data-table caption {
	padding: 1em 0;
	font-size: 1.2em;
	color: #555;
}

.highcharts-data-table th {
	font-weight: 600;
	padding: 0.5em;
}

.highcharts-data-table td, .highcharts-data-table th,
	.highcharts-data-table caption {
	padding: 0.5em;
}

.highcharts-data-table thead tr, .highcharts-data-table tr:nth-child(even)
	{
	background: #f8f8f8;
}

.highcharts-data-table tr:hover {
	background: #f1f7ff;
}

.highcharts-background {
	fill: #13152a;
}

.highcharts-title {
	color: rgb(255, 255, 255);
	font-size: 18px;
	fill: rgb(255, 252, 252);
}
.value {
    position:absolute;
    bottom: 86px;
    left: -6px;
    right:0px;
    text-align: center;
    font-family: helvetica;
    font-size: 40px;
    color: #777;
    font-weight: normal;    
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
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">

				<div style="margin-left: -9%;"
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper">

					<br> <br>
					<div class="row">
						<div class="col-md-12">
							<div class="nirvana-card-color card">
								<div class="card-block">

									<div class="card-text">

										<div class="row">

											<div class="col-sm-2 col-6">
												<div class="description-block border-right">

													<span id="cases" style="font-size: 46px; color: #ffffff8c;"></span><br>
													<h1 style="color: #ffffff8c;" class="nirvana-summary-title">Cases</h1>
												</div>
											</div>
											<div class="col-sm-2 col-6">
												<div class="border-right description-block ">

													<span style="font-size: 46px; color: #ffffff8c;">45</span>
													<h1 style="color: #ffffff8c;" class="nirvana-summary-title">Alerts</h1>
												</div>
											</div>
											<div class="col-sm-3 col-6">
												<div class="description-block border-right">
													<span style="font-size: 46px; color: seagreen;">25</span>
													<h1 style="color: #ffffff8c;" class="nirvana-summary-title">Important
														cases</h1>
												</div>
											</div>
											<div class="col-sm-3 col-6">
												<div class="description-block border-right">
													<span class="nirvana-summary-value "
														style="font-size: 46px;">18</span>
													<h1 style="color: #ffffff8c;" class="nirvana-summary-title">case
														exceeded</h1>
												</div>
											</div>
											<div class="col-sm-2 col-6">
												<div class="description-block">
													<span style="font-size: 46px; color: #ffffff8c;">7</span>
													<h1 style="color: #ffffff8c;" class="nirvana-summary-title">Incidents</h1>
												</div>
											</div>
										</div>




									</div>
								</div>

							</div>

						</div>



					</div>




					<div class="row">
						<div class="col-md-4">

							<div class="nirvana-card-color card">
								<div class="card-block">
									<br>
									<h4 class="card-title">
										<span class='bi bi-square' style='color: red'></span>Top
										Reporting IP Addresses
									</h4>
									<div class="card-text">
									<center>
									    <canvas id="pieCharthost1"></canvas>
									</center>	
									</div>
								</div>
								<div class="nirvana-card-color card-footer">
									<div class="example customeTable" id="legendTablehost2"
										style="max-height: 68px; overflow: auto;"></div>
								</div>
							</div>

						</div>
						<div class="col-md-4">

							<div class="nirvana-card-color card">
								<div class="card-block">
									<br>
									<h4 class="card-title">
										<span class='bi bi-square' style='color: red'></span>Top Alert
										Distribution
									</h4>
									<div class="card-text">
									<center>
										<canvas id="Piechartalerdis"></canvas>
									</center>	
									</div>
								</div>
								<div class="nirvana-card-color card-footer">
									<div class="example customeTable" id="legendTablealerdis"
										style="max-height: 68px; overflow: auto;"></div>
								</div>
							</div>

						</div>
						<div class="col-md-4">

							<div class="nirvana-card-color card">
								<div class="card-block">
									<br>
									<h4 class="card-title">
									
										<span class='bi bi-square' style='color: red'></span>MITRE
										Attack Distribution
									</h4>
									<div class="card-text">
									<center>
										<canvas id="Piechartattackdis"></canvas>
									</center>	
									</div>
								</div>
								<div class="nirvana-card-color card-footer">
									<div class="example customeTable" id="legendTattackdis"
										style="max-height: 68px; overflow: auto;"></div>
								</div>
							</div>

						</div>

					</div>


					<div class="row">

						<div class="col-md-4">
							<div class="nirvana-card-color card">
								<div class="card-block">
									<br>
									<h4 class="card-title">
										<span class='bi bi-square' style='color: red'></span>Case
										Distribution By Priority
									</h4>
									<div class="card-text">
									<center>
										<canvas id="PiechartCasedispri"></canvas>
									</center>	
									</div>
								</div>
								<div class="nirvana-card-color card-footer">
									<div class="example customeTable" id="legendCasedispri"
										style="max-height: 68px; overflow: auto;"></div>
								</div>

							</div>
						</div>
						<div class="col-md-8">
							<div class="nirvana-card-color card">
								<div class="card-block" style="min-height: 298px;">
									<br>
									<h4 class="card-title">
										<span class='bi bi-square' style='color: red'></span>Top
										Entries Appearing in Alerts
									</h4>
									<br>

									<div class="card-text" style="margin-top: 4%;">
										<div class="row"
											style="padding-left: 4%; padding-right: 4%; padding-bottom: 1%;">
											<div class="col-md-3">
												<span class="pull-right" style="font-size: 14px;">Development</span>
											</div>
											<div class="col-md-9">
												<div class="progress"
													style="background-color: #575a7c7a; height: 25%; margin-top: 1%;">
													<div class="progress-bar bg-info" role="progressbar"
														style="width: 0%; border-radius: 1000px;"
														aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
												</div>
											</div>
										</div>
										
										<!-- <div class="row"
											style="padding-left: 4%; padding-right: 4%; padding-bottom: 1%;">
											<div class="col-md-3">
												<span class="pull-right" style="font-size: 14px;">192.168.0.165</span>
											</div>
											<div class="col-md-9">
												<div class="progress"
													style="background-color: #575a7c7a; height: 25%; margin-top: 1%;">
													<div class="progress-bar bg-info" role="progressbar"
														style="width: 80%; border-radius: 1000px;"
														aria-valuenow="80" aria-valuemin="0" aria-valuemax="100"></div>

												</div>
											</div>
										</div> -->
										
										<div class="row"
											style="padding-left: 4%; padding-right: 4%; padding-bottom: 1%;">
											<div class="col-md-3">
												<span class="pull-right" style="font-size: 14px;">reconnaissance</span>
											</div>
											<div class="col-md-9">
												<div class="progress"
													style="background-color: #575a7c7a; height: 25%; margin-top: 1%;">
													<div class="progress-bar bg-info" role="progressbar"
														style="width: 0%; border-radius: 1000px;"
														aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>

												</div>
											</div>
										</div>
										<div class="row"
											style="padding-left: 4%; padding-right: 4%; padding-bottom: 1%;">
											<div class="col-md-3">
												<span class="pull-right" style="font-size: 14px;">execution</span>
											</div>
											<div class="col-md-9">
												<div class="progress"
													style="background-color: #575a7c7a; height: 25%; margin-top: 1%;">
													<div class="progress-bar bg-info" role="progressbar"
														style="width: 0%; border-radius: 1000px;"
														aria-valuenow="92" aria-valuemin="0" aria-valuemax="100"></div>

												</div>
											</div>
										</div>
										<div class="row"
											style="padding-left: 4%; padding-right: 4%; padding-bottom: 1%;">
											<div class="col-md-3">
												<span class="pull-right" style="font-size: 14px;">discovery</span>
											</div>
											<div class="col-md-9">
												<div class="progress"
													style="background-color: #575a7c7a; height: 25%; margin-top: 1%;">
													<div class="progress-bar bg-info" role="progressbar"
														style="width: 0%; border-radius: 1000px;"
														aria-valuenow="35" aria-valuemin="0" aria-valuemax="100"></div>

												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div class="row">
						<div class="col-md-6">
							<div class="nirvana-card-color card">
								<div class="card-block">
									<br>
									<h4 class="card-title">
										<span class='bi bi-square' style='color: red'></span> Alert
										Reduction Percentage
									</h4>
									<div class="card-text">						
											<div id="perhalfpi"
												style="min-width: 300px; height: 300px; margin: 0 auto; ">
											
											<div class="value">0%</div>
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
		src="<%=request.getContextPath()%>/static/assets/js/MITREDashboard.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script> --%>


	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->

	<!-- endinject -->
	<!-- Plugin js for this page -->
	<script src="https://code.highcharts.com/highcharts.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>

	<%-- <script src="<%=request.getContextPath()%>/static/assets/js/c3.min1.js"></script> --%>









	<!-- Layout styles -->


	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>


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