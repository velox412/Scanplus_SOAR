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

/* h2 { */
/* 	background-color: #191c24 !important; */
/* } */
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
</head>
<body class="dark-mode">
	<div class="nirvana-content-bg-color container-scroller"
		style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
<%-- 		<jsp:include page="/WEB-INF/views/SoarSidebar.jsp" /> --%>
		<!-- partial -->
		<div
			class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
			<div class="main-panel" style="margin-right: 16%;">
				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: 10%">
					<div class="border-right description-block ">
						<!-- 						<h2> -->
						<!-- 							<b>KPI And Metrics Dashboard</b> -->
						<!-- 						</h2> -->

						<span class="pull-Center"
							style="font-weight: bold; margin-left: -6%">KPI And Metrics Dashboard</span>
					</div>
					<br>
					<div class="row">
						<div class="col-md-2 grid-margin stretch-card"
							style="max-height: 130px;">
							<div class="nirvana-card-color card">
								<br>
								<div style="margin-left: 20%;">
									<b>Assigned</b>
								</div>
								<br>

								<div style="margin-left: 19%;">
									<h1 class=" font-weight-normal" style="color: #d96f02;">
										<b>5</b>
									</h1>
								</div>
							</div>
						</div>
						<div class="col-md-10 grid-margin stretch-card"
							style="max-height: 130px;">

							<div class="nirvana-card-color card">

								<!-- 								<div class="card-block"> -->
								<!-- 								 <i class="fa fa-spinner fa-spin" id="headerspinner" -->
								<!-- 									style="font-size: 24px"></i> -->

								<!-- 								</div> -->

								<div id="mycontanor" style="height: 200px; width: 100%;"></div>
							</div>
						</div>
					</div>
					<div class="row">
						<div class="col-md-4 grid-margin stretch-card"
							style="max-height: 390px;">
							<div class="nirvana-card-color card">
								<!-- 							<div class="card-block" style="margin-left: 44%"> -->
								<!-- 								 <i class="fa fa-spinner fa-spin" id="headerspinner1" -->
								<!-- 									style="font-size: 24px"></i>  -->
								<!-- 								</div> -->
								<div id="container"></div>
							</div>
						</div>
						<div class="col-md-4 grid-margin stretch-card"
							style="max-height: 375px;">
							<div class="nirvana-card-color card">
								<!-- 							<div class="card-block" style="margin-left: 44%"> -->
								<!-- 								 <i class="fa fa-spinner fa-spin" id="headerspinner2" -->
								<!-- 									style="font-size: 24px"></i>  -->
								<!-- 								</div> -->
								<div id="container2"></div>
							</div>
						</div>
						<div class="col-md-4 grid-margin stretch-card"
							style="max-height: 375px;">
							<div class="nirvana-card-color card">
								<!-- 								<div class="card-block" style="margin-left: 44%"> -->
								<!-- 								 <i class="fa fa-spinner fa-spin" id="headerspinner3" -->
								<!-- 									style="font-size: 24px"></i>  -->
								<!-- 								</div> -->
								<div id="container3"></div>
							</div>
						</div>
					</div>
					<div>
						<b>ROI Calculator</b>
					</div>

					<!-- 					<div class="col-md-2 grid-margin stretch-card" -->
					<!-- 							style="max-height: 130px;"> -->
					<!-- 							<div class="nirvana-card-color card"> -->
					<!-- 								<br> -->
					<!-- 								<div style="margin-left: 20%;"> -->
					<!-- 									<b>Assigned</b> -->
					<!-- 								</div> -->
					<!-- 								<br> -->

					<!-- 								<div style="margin-left: 19%;"> -->
					<!-- 								<h1 class=" font-weight-normal"  style="color: #d96f02;"> -->
					<!-- 										<b>5</b> -->
					<!-- 									</h1></div> -->
					<!-- 							</div> -->
				</div>
				<br>
				<div class="row" style="margin-right: -28%; margin-left: 10%;">
					<div class="col-xl-3 col-sm-6 grid-margin stretch-card">
						<div class="nirvana-card-color card" style="cursor: pointer;">
							<div class="card-body">
								<div class="row">
									<div style="font-size: 100%;">Automatic Performed All
										Time</div>
									<br> <br>
									<br>
								</div>
								<h1 class="font-weight-normal" style="color: #d96f02;">
									<b>123,20,794</b>
								</h1>
							</div>
						</div>
					</div>
					<div class="col-xl-3 col-sm-6 grid-margin stretch-card">
						<div class="nirvana-card-color card" style="cursor: pointer;">
							<div class="card-body">
								<div class="row">
									<div style="font-size: 100%;">Record Created All Time</div>
									<br> <br> <br>
								</div>
								<h1 class="font-weight-normal" style="color: #d96f02;">
									<b>345,20,794</b>
								</h1>
							</div>
						</div>
					</div>
					<div class="col-xl-3 col-sm-6 grid-margin stretch-card">
						<div class="nirvana-card-color card" style="cursor: pointer;">
							<div class="card-body">
								<div class="row">
									<div style="font-size: 100%;">Hours Saved All Time</div>
									<br>
									<br>
									<br>
								</div>
								<h1 class="font-weight-normal" style="color: #d96f02;">
									<b>79,7894:56</b>
								</h1>
							</div>
						</div>
					</div>
					<div class="col-xl-3 col-sm-6 grid-margin stretch-card">
						<div class="nirvana-card-color card" style="cursor: pointer;">
							<div class="card-body">
								<div class="row">
									<div style="font-size: 100%;">Cost Saving All Time</div>
									<br> <br> <br>
								</div>
								<h1 class=" font-weight-normal" style="color: #d96f02;">
									<b>₹20,794</b>
								</h1>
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
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- endinject -->
	<!-- Plugin js for this page -->
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<!-- Font Awesome Icons -->
	<link rel="stylesheet"
		href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">

	<script
		src="<%=request.getContextPath()%>/static/assets/js/KPIMatrics.js"></script>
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

</body>
</html>