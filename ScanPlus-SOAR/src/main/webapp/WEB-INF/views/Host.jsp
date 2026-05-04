<%@ page contentType="text/html; charset=UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SIEM</title>
<%--<link rel="stylesheet" href="<%=request.getContextPath()%>/static/assets/css/font-awesome.min.css"> --%>
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<%-- <link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css"> --%>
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

<style type="text/css">

/*  td { word-wrap: break-word;max-width:2000px; }              */
</style>
<style type="text/css">
.ui-widget-content {
	border: 1px solid #aaaaaa;
	background: #343a40;
	color: #ffffff;
	font-size: small;
}

.dt-buttons {
	float: left;
	margin-right: 10px;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}
/* div.dataTables_wrapper div.dataTables_paginate { */
/* 	margin-left: 20%; */
/* 	margin-top: 3%; */
/* } */
.card-header:first-child {
	border-bottom: 2px solid #6c757d;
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
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.dataTables_scrollBody::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #454d55;
}

.focusedRow {
	font-weight: bold;
	text-shadow: 1px 1px 0px #EEE;
	color: #111;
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

.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
	font-size: 12px;
}

td.details-control {
	background:
		url('https://datatables.net/examples/resources/details_open.png')
		no-repeat center center;
	cursor: pointer;
}

tr.shown td:first-child {
	background:
		url('https://datatables.net/examples/resources/details_close.png')
		no-repeat center center;
}

tr.details td.details-control {
	background:
		url('https://datatables.net/examples/resources/details_close.png')
		no-repeat center center;
}
/*  th, td {  */
/*  	white-space: nowrap;  */
/*  }  */
/* div.dataTables_wrapper { */
/* 	width: 1000px; */
/* 	/* 	margin: 0 auto; */
* /
	/* } */    
	                                                                

.container {
	margin-top: 15px; . details-row { td { padding : 0;
	margin: 0;
	*/
	*/
}

}
}
.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

select {
	border: none;
	background: transparent;
	/*background-color: blue;*/
	-webkit-appearance: none;
	-moz-appearance: none;
	appearance: none;
	width: 180px;
	height: 34px;
	padding-top: 0px;
	background-size: 20px;
	color: #ffffff;
	font-size: 30px;
}

select option {
	color: #424146;
	background: #ffffff;
}
</style>
<style type="text/css">
.box::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #191c24;
}

.box::-webkit-scrollbar {
	width: 12px;
	background-color: #191c24;
}

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5% !important;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
}

.box::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #2A3038;
}

.btn-default {
	color: #333;
	background-color: #4C4C4C;
	border-color: none;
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

.searchBAr-color {
	background-color: #13152a !important;
	color: white;
	border-block-end-color: grey;
	border-block-start-color: grey;
	border-left-color: grey;
	border-right-color: grey;
}

.table-hover tbody tr:hover td {
	background: #414564;
	color: white;
	/*  opacity: 1; */
}

.btn-primary
























































:not




























 




























(
.btn-light




























 




























)
:not




























 




























(
.btn-secondary




























 




























),
.wizard
>
.actions




























 




























a
























































:not





























	




























(
.btn-light




























 




























)
:not




























 




























(
.btn-secondary




























 




























)
{
color
























































:




























 




























#ffffff
























































;
background
























































:




























 




























seagreen
























































;
border-block-color
























































:




























 




























revert
























































;
border-left-color
























































:




























 




























revert
























































;
border-right-color
























































:




























 




























revert
























































;
}
::placeholder { /* Chrome, Firefox, Opera, Safari 10.1+ */
	color: white;
}

table.dataTable tbody>tr.selected, table.dataTable tbody>tr>.selected {
	background-color: #414564;
}

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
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
body {
	padding: 10px;
}

.dark-mode .nav-tabs .nav-link {
	background-color: #00000000;
	border-color: #56606a #56606a transparent #56606a;
	color: #fff;
}

.dark-mode .nav-tabs .nav-link.active {
	background-color: #343a40;
	border-color: #56606a #56606a transparent #56606a;
	color: #fff;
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

		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<!-- partial:partials/_navbar.jsp -->
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: -9%;">


					<div class="row" style="margin-left: 0%">
						<div class="col-md-12 grid-margin stretch-card">

							<div class="nirvana-card-color card">
								<br> <br>

								<ul class="nav nav-tabs" role="tablist">
									<li class="nav-item"><a class="nav-link active"
										data-toggle="tab" href="#tabs-1" role="tab">Health</a></li>
									<li class="nav-item"><a class="nav-link" data-toggle="tab"
										href="#tabs-2" role="tab">Performance</a></li>
									<li class="nav-item"><a class="nav-link" data-toggle="tab"
										href="#tabs-3" role="tab">Storage</a></li>
								</ul>
								<!-- Tab panes -->
								<div class="tab-content">
									<div class="tab-pane active" id="tabs-1" role="tabpanel">


										<div>
											<table class="table table-bordered table-hover"
												id="addSysloglist" style="width: 100%">




												<thead>
													<tr>

														<th style="width: 10%;">Layer</th>
														<th style="width: 25%;">CPU</th>
														<th style="width: 25%;">Memory</th>
														<th style="width: 25%;">Storage</th>
													</tr>
													<tr>

														<td>Collector</td>
														<td>
															<div class="progress"
																style="background-color: #575a7c7a;">
																<div class="progress-bar bg-info" role="progressbar"
																	style="width: 20%" aria-valuenow="25" aria-valuemin="0"
																	aria-valuemax="100">20%</div>

															</div>
														</td>
														<td>
															<div class="progress"
																style="background-color: #575a7c7a;">
																<div class="progress-bar bg-info" role="progressbar"
																	style="width: 30%" aria-valuenow="25" aria-valuemin="0"
																	aria-valuemax="100">30%</div>

															</div>
														</td>
														<td>
															<div class="progress"
																style="background-color: #575a7c7a;">
																<div class="progress-bar bg-danger" role="progressbar"
																	style="width: 80%" aria-valuenow="25" aria-valuemin="0"
																	aria-valuemax="100">80%</div>

															</div>
														</td>
													</tr>
													<tr>

														<td>Analyzer</td>
														<td>
															<div class="progress"
																style="background-color: #575a7c7a;">
																<div class="progress-bar bg-warning" role="progressbar"
																	style="width: 40%" aria-valuenow="25" aria-valuemin="0"
																	aria-valuemax="100">40%</div>

															</div>
														</td>
														<td>
															<div class="progress"
																style="background-color: #575a7c7a;">
																<div class="progress-bar bg-info" role="progressbar"
																	style="width: 10%" aria-valuenow="25" aria-valuemin="0"
																	aria-valuemax="100">10%</div>

															</div>
														</td>
														<td>
															<div class="progress"
																style="background-color: #575a7c7a;">
																<div class="progress-bar bg-danger" role="progressbar"
																	style="width: 90%" aria-valuenow="25" aria-valuemin="0"
																	aria-valuemax="100">90%</div>

															</div>
														</td>
													</tr>
													<tr>

														<td>Storage</td>
														<td>
															<div class="progress"
																style="background-color: #575a7c7a;">
																<div class="progress-bar bg-info" role="progressbar"
																	style="width: 5%" aria-valuenow="25" aria-valuemin="0"
																	aria-valuemax="100">5%</div>

															</div>
														</td>
														<td>
															<div class="progress"
																style="background-color: #575a7c7a;">
																<div class="progress-bar bg-warning" role="progressbar"
																	style="width: 60%" aria-valuenow="25" aria-valuemin="0"
																	aria-valuemax="100">60%</div>

															</div>
														</td>
														<td>
															<div class="progress"
																style="background-color: #575a7c7a;">
																<div class="progress-bar bg-danger" role="progressbar"
																	style="width: 75%" aria-valuenow="25" aria-valuemin="0"
																	aria-valuemax="100">75%</div>

															</div>
														</td>
													</tr>
													<tr>

														<td>Management</td>
														<td>
															<div class="progress"
																style="background-color: #575a7c7a;">
																<div class="progress-bar bg-warning" role="progressbar"
																	style="width: 70%" aria-valuenow="25" aria-valuemin="0"
																	aria-valuemax="100">70%</div>

															</div>
														</td>
														<td>
															<div class="progress"
																style="background-color: #575a7c7a;">
																<div class="progress-bar bg-info" role="progressbar"
																	style="width: 14%" aria-valuenow="25" aria-valuemin="0"
																	aria-valuemax="100">14%</div>

															</div>
														</td>
														<td>
															<div class="progress"
																style="background-color: #575a7c7a;">
																<div class="progress-bar bg-danger" role="progressbar"
																	style="width: 80%" aria-valuenow="25" aria-valuemin="0"
																	aria-valuemax="100">80%</div>

															</div>
														</td>
													</tr>
												</thead>
											</table>
										</div>



									</div>
									<div class="tab-pane" id="tabs-2" role="tabpanel">
										<div class="row">
											<div class="col-md-2 " style="margin-top: 54px;">
												<span>Collector</span>
											</div>
											<div class="col-md-10" style="height: 113px;">


												<canvas id="myChart"></canvas>
											</div>
										</div>
										<br> <br>
										<div class="row">
											<div class="col-md-2" style="margin-top: 54px;">
												<span>Analyzer</span>
											</div>
											<div class="col-md-10" style="height: 113px;">


												<canvas id="myChart1"></canvas>
											</div>
										</div>
										<br> <br>
										<div class="row">
											<div class="col-md-2" style="margin-top: 54px;">
												<span>Storage</span>
											</div>
											<div class="col-md-10" style="height: 113px;">


												<canvas id="myChart2"></canvas>
											</div>
										</div>
										<br> <br>
										<div class="row">
											<div class="col-md-2" style="margin-top: 54px;">
												<span>Management</span>
											</div>
											<div class="col-md-10" style="height: 113px;">


												<canvas id="myChart3"></canvas>
											</div>
										</div>



									</div>


									<div class="tab-pane" id="tabs-3" role="tabpanel">
										<p>Third Panel</p>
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


	<script src="<%=request.getContextPath()%>/static/assets/js/Host.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>


	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>






	<!-- Layout styles -->


	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>


	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script>
	<%-- <script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script> --%>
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

</body>
</html>