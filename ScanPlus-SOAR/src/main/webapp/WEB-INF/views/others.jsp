<%@ page contentType="text/html; charset=UTF-8"%>

<%@ page isELIgnored="false"%>

<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SOAR</title>

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />

<!-- 	<script src="https://code.highcharts.com/highcharts.js"></script> -->
<!-- 	<script src="https://code.highcharts.com/modules/exporting.js"></script> -->
<!-- 	<script src="https://code.highcharts.com/modules/export-data.js"></script> -->
<!-- 	<script src="https://code.highcharts.com/modules/accessibility.js"></script> -->
<script src="<%=request.getContextPath()%>/resources/highcharts.js"></script>
<%-- 	<script src="<%=request.getContextPath()%>/resources/series-label.js"></script> --%>
<script
	src="<%=request.getContextPath()%>/resources/js/highchart/exporting.js"></script>
<script
	src="<%=request.getContextPath()%>/resources/js/highchart/export-data.js"></script>
<script
	src="<%=request.getContextPath()%>/resources/js/highchart/accessibility.js"></script>

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.css">

<!-- <script src="https://code.highcharts.com/highcharts.js"></script> -->
<!-- <script src="https://code.highcharts.com/modules/series-label.js"></script> -->
<!-- <script src="https://code.highcharts.com/modules/exporting.js"></script> -->
<!-- <script src="https://code.highcharts.com/modules/export-data.js"></script> -->
<!-- <script src="https://code.highcharts.com/modules/accessibility.js"></script> -->
<!-- <!-- inject:css -->

<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.css"
	rel="stylesheet" type="text/css">
<!-- Font Awesome Icons -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap-timepicker.min.css"
	type="text/css" />

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
	rel="stylesheet" type="text/css">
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

.dataTable > thead > tr > th[class*="sort"]:before,
.dataTable > thead > tr > th[class*="sort"]:after {
    content: "" !important;
}

/* .customeTable { */
/*     border-collapse: collapse; */
/*     width: 100%; */
/* } */

tr {
    border-bottom: 1px solid #ccc;
}

/* th { */
/*     text-align: left;     */
/* } */

th, td {
  border-bottom: 1px solid #ddd;
}


#Status_wrapper {
	overflow-x: hidden !important;
}

#Severity_wrapper {
	overflow-x: hidden !important;
}

#Devices_wrapper {
	overflow-x: hidden !important;
}

.webkit-scrollbar {
	width: 1px;
	background-color: #454d55;
}

.card-footer {
	background-color: cyan;
}

#caseovertime .highcharts-background {
	fill: #13152a;
}

#thirdpiechart .highcharts-background {
	fill: #13152a;
}

#caseovertime {
	height: 294px;
}

#thirdpiechart {
	height: 297px;
}

#caseovertime {
	background-color: #121529;
}

.dark-mode {
	background-color: #121529 !important;
	color: #fff;
}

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
</style>
<style type="text/css">

/*  td { word-wrap: break-word;max-width:2000px; }              */
</style>
<style type="text/css">
.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5% !important;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*      font-weight: 600 !important;  */
	color: #e97531";
	font-size: 25px;
	/*     margin-bottom: 8% !important; */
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

.card-title, .info-box-content {
	font-size: 1.15rem !important;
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

.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
}

table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

td.details-control {
	background:
		/* 		url('https://datatables.net/examples/resources/details_open.png') */
		no-repeat center center;
	cursor: pointer;
}

tr.details td.details-control {
	background:
		/* 		url('https://datatables.net/examples/resources/details_close.png') */
		no-repeat center center;
}

tr.shown td:first-child {
	background:
/* 		url('https://datatables.net/examples/resources/details_close.png') */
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
.details-container {
	width: 40%;
}
/* .details-container { */
/* 	width: 100%; */
/* 	height: 100%; */
/* /* 	background-color: #FFF; */
*
/
/* 	padding-top: 5px; */
/* } */
/* .details-table { */
/* 	width: 100%; */
/* 	background-color: #FFF; */
/* 	margin: 5px; */
/* } */
/* .title { */
/* 	font-weight: bold; */
/* } */
/* .iconSettings { */
/* 	margin-top: 5px; */
/* 	margin-bottom: 10px; */
/* 	font-size: 12px; */
/* 	position: relative; */
/* 	top: 1px; */
/* 	display: inline-block; */
/* 	font-family: 'Glyphicons Halflings'; */
/* 	font-style: normal; */
/* 	font-weight: 400; */
/* 	line-height: 1; */
/* 	-webkit-font-smoothing: antialiased; */
/* } */
/*  td.details-control {  */
/* width:40%; */
/*  } */
/* } */
/* tr.shown td.details-control { &:before { @extend .iconSettings; */
/* 	content: '\2212'; */
/* } */
/* } */
</style>
<style type="text/css">
/* table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child, */
/* 	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child */
/* 	{ */
/* 	border-right-width: 1px !important; */
/* } */
.box::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #191c24;
}

.box::-webkit-scrollbar {
	width: 12px;
	background-color: #191c24;
}

.box::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #2A3038;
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
	border-right: 1px solid #a1a3a9 !important;;
}

.nirvana-content-bg-color {
	background-color: #1e1e2f !important;
}

.nirvana-stick-to-top {
	/* border-top: 2px solid #3365f1 !important; */
	padding: 0px 0.75rem !important;
}

#alert_data_div .card:hover {
	/* transform: scale(1.01) translateY(-20px);
	box-shadow: 0 10px 20px rgba(0, 0, 0, .12), 0 4px 8px rgba(0, 0, 0, .06);
	transition: 0.5s; */
	transform: scale(1.01) translateY(-20px);
	box-shadow: 0 10px 20px rgba(0, 0, 0, .12), 0 4px 8px rgba(0, 0, 0, .06);
	transition: 0.5s;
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

.border-right {
	border-right: 1px solid #a1a3a9 !important;
}

table {
	margin: 0 auto;
	width: 100%;
	clear: both;
	border-collapse: collapse;
	table-layout: fixed;
	word-wrap: break-word;
}

.highcharts-background {
	fill: #13152a;
}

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

.swal2-modal .swal2-input {
	height: 69px;
	padding: 0 12px;
	background-color: #2b2f41;
	color: white;
}

.swal2-modal {
	min-height: 315px;
	-webkit-align-items: center;
	align-items: center;
	-webkit-justify-content: center;
	justify-content: center;
	-webkit-flex-direction: column;
	flex-direction: column;
	border-radius: 10px;
	height: 60%;
}

.swal2-modal .swal2-input {
	height: 69px;
	padding: 0 12px;
	background-color: #2b2f41;
	color: white;
}

.hidden {
	display: none;
}

.visuallyhidden {
	opacity: 0;
}

.col-md-3 {
	transition: all 0.6s linear;
}

.bg-success, .swal2-modal .swal2-buttonswrapper .swal2-styled.swal2-confirm
	{
	background-color: #54c062b5 !important;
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
	<div class="container-scroller"
		>
		<!-- partial:partials/_sidebar.jsp -->
<%-- 		<jsp:include page="/WEB-INF/views/SoarSidebar.jsp" /> --%>

		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<!-- partial:partials/_navbar.jsp -->
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
			<!-- partial -->


			<div class="main-panel" style="margin-right: 16%;margin-left: -18%;"">
				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: 10%">

					<div class="row" id="div3">

						<div class="col-md-4">
							<div class="nirvana-card-color card"
								style="margin-right: -6%; height: 167px;">
								<div class="card-block">
									<br>

									<div class="box-body" style="height: 92%; margin-bottom: 7%;">
										<div
											style="margin-bottom: 5%; text-align: center; color: white">Mean
											Time To Detect By source</div>
										<div class="row">
											<div class="col-md-4 ">
												<div class="nirvana-card-color card"
													style="margin-right: -18%; height: 76%;">
													<div class="card-block">
														<div class="box-body">
															<h5>6 Days</h5>
															<br>
															<h5>Email</h5>
														</div>
													</div>
													<div class="card-footer "
														style="background-color: #4bc0c0; padding: 4px;">
														<div id="shahidfoot1"></div>
													</div>
												</div>
											</div>

											<div class="col-md-4">
												<div class="nirvana-card-color card"
													style="margin-right: -18%; height: 76%;">
													<div class="card-block">
														<div class="box-body">
															<h5>2 Months</h5>
															<br>
															<h5>Phishing</h5>
														</div>
														<div class="card-footer"
															style="background-color: #e83e8e; padding: 4px;">
															<div id="shahidfoot12"></div>
														</div>
													</div>
												</div>
											</div>

											<div class="col-md-4">
												<div class="nirvana-card-color card">
													<div class="card-block">
														<div class="box-body">
															<h5>32 Minute</h5>
															<br>
															<h5>SIEM</h5>
														</div>
														<div class="card-footer"
															style="background-color: #99de40; padding: 4px;">
															<div id="shahidfoot123"></div>
														</div>
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>

							</div>
						</div>

						<div class="col-md-4">
							<div class="nirvana-card-color card"
								style="margin-right: -6%; height: 167px;">
								<div class="card-block">
									<br>

									<div class="box-body" style="height: 92%; margin-bottom: 7%;">
										<div
											style="margin-bottom: 5%; text-align: center; color: white">Mean
											Time To Respond By Source</div>
										<div class="row">


											<div class="col-md-4">
												<div class="nirvana-card-color card"
													style="margin-right: -19%; height: 76%;">
													<div class="card-block">
														<div class="box-body">
															<h5>12 Minutes</h5>
															<br>
															<h5>Email</h5>
														</div>
														<div class="card-footer"
															style="background-color: #4bc0c0; padding: 4px;">
															<div id="shahidfoot17"></div>
														</div>
													</div>
												</div>
											</div>

											<div class="col-md-4">
												<div class="nirvana-card-color card"
													style="margin-right: -19%;">
													<div class="card-block">
														<div class="box-body">
															<h5>2 Hours</h5>
															<br>
															<h5>Phishing</h5>
														</div>
														<div class="card-footer"
															style="background-color: #e83e8e; padding: 4px;">
															<div id="shahidfoot129"></div>
														</div>
													</div>
												</div>
											</div>

											<div class="col-md-4">
												<div class="nirvana-card-color card">
													<div class="card-block">
														<div class="box-body">
															<h5>6 Minutes</h5>
															<br>
															<h5>SIEM</h5>
														</div>
														<div class="card-footer"
															style="background-color: #99de40; padding: 4px;">
															<div id="shahidfoot1289"></div>
														</div>
													</div>
												</div>
											</div>


										</div>
									</div>

								</div>

							</div>
						</div>


						<div class="col-md-4">
							<div class="nirvana-card-color card" style="height: 167px;">
								<div class="card-block">
									<br>
									<div class="box-body" style="height: 92%; margin-bottom: 7%;">
										<div
											style="margin-bottom: 5%; text-align: center; color: white">Dwell
											Time By source</div>
										<div class="row">
											<div class="col-md-4">
												<div class="nirvana-card-color card"
													style="margin-right: -19%; height: 76%;">
													<div class="card-block">
														<div class="box-body">
															<h5>6 Days</h5>
															<br>
															<h5>Email</h5>
														</div>
														<div class="card-footer"
															style="background-color: #4bc0c0; padding: 4px;">
															<div id="shahidfoot128888"></div>
														</div>
													</div>
												</div>
											</div>

											<div class="col-md-4">
												<div class="nirvana-card-color card"
													style="margin-right: -19%; background-color: cyan;">
													<div class="card-block">
														<div class="box-body">
															<h5>2 Months</h5>
															<br>
															<h5>Phishing</h5>
														</div>
														<div class="card-footer"
															style="background-color: #e83e8e; padding: 4px;">
															<div id="shahidfoot17545"></div>
														</div>
													</div>
												</div>
											</div>

											<div class="col-md-4">
												<div class="nirvana-card-color card">
													<div class="card-block">
														<div class="box-body">
															<h5>38 Minute</h5>
															<br>
															<h5>SIEM</h5>
														</div>
														<div class="card-footer"
															style="background-color: #99de40; padding: 4px;">
															<div id="shahidfo9"></div>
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

					<br>



					<div class="row">
						<div class="col-md-6 grid-margin stretch-card"
							style="margin-right: -0.5%; margin-top: -2%;">
							<div class="nirvana-card-color card">
								<div class="card-block">

									<div id="caseovertime"></div>

								</div>

							</div>

						</div>


						<!-- true false start  -->

						<!--                                  <div class="col-3" style="margin-left: -1.5%; margin-top: 0%;" > -->
						<!-- 									<div class="nirvana-card-color card" style="margin-right: -6%; margin-top: -12%;"> -->
						<!-- 										<div class="card-block"> -->

						<div class="col-md-6 grid-margin stretch-card">
							<div class="nirvana-card-color card"
								style="margin-right: -0.5%; margin-left: 1%; margin-top: -4%;">
								<div class="card-block">
									<div id="thirdpiechart"></div>



								</div>
							</div>
						</div>


						<!-- true false end -->


						<div class="row">



							<!-- new severity -->

							<div class="col-4">
								<div class="nirvana-card-color card"
									style="margin-right: -2%; margin-left: 3%; margin-top: -7%;">
									<div class="card-block">
										<br>
										<h4 class="card-title">
											<div class="btn-group pull-right"
												style="margin-left: -25%; margin-top: 0%;">

												<ul class="dropdown-menu"
													aria-labelledby="dropdownCenterBtn"
													style="min-width: 1%; position: absolute; will-change: transform; top: 0px; left: 56px; transform: translate3d(-50px, 42px, 0px);">
													<li><a class="dropdown-item" href="#"
														onclick="showpiechartthreats();return false;"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-pie-chart" aria-hidden="true"></i></span></a></li>
													<li><a class="dropdown-item" href="#"
														onclick="showtableinfothreats();return false;"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-table" aria-hidden="true"></i></span></a></li>

												</ul>



											</div>


											Severity Wise

										</h4>
										<div class="card-text" id="topthreatscardbody">
											<canvas id="pieChartevent"
												style="margin-left: 17%; display: block; box-sizing: border-box; height: 145px; width: 214px;"></canvas>
											<!--    shivam -->
											<div class="example customeTable" id="mainTable"
												style="max-height: 60px; overflow: auto;">
												<div>
													<table class="customeTable" id="Severity"
														style="width: 100%">
														<div class="button-wrapper">
															<!-- 											  <button class="small-button">Top Playbooks &nbsp;&nbsp;</button> -->
															<!-- 											  <button class="small-button">Top Actions</button> -->
														</div>
														<thead>
															<tr style="width: 30%;" class="customeTable">

																<th class="customeTable"
																	style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Severity</th>

																<th class="customeTable" st
																	yle="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;"white;>Count
																</th>

															</tr>
														</thead>
													</table>


												</div>


											</div>

										</div>
										<div class="card-text" id="topthreatscardbody66"
											style="display: none; min-height: 164px;">
											<center style="margin-top: 24%;">
												<span id="pieChartevent66"></span>
											</center>

										</div>
										<div class="card-text" style="display: none; padding: 3%;"
											id="topthreatscardbody2">
											<div class="example customeTable" id="legendTableeventunique"
												style="max-height: 218px; overflow: auto; min-height: 218px;"></div>
										</div>
									</div>
									<div class="nirvana-card-color card-footer"
										id="topthreatscardfooter">
										<div class="example customeTable" id="legendTableevent"
											style="max-height: 68px; overflow: auto; margin-right: -5%; margin-left: -5%;"></div>
									</div>
								</div>
							</div>






							<!--end new severity -->


							<!-- start status  -->

							<div class="col-4">
								<div class="nirvana-card-color card"
									style="margin-right: 6%; margin-top: -7%; margin-left: -1%;">
									<div class="card-block">
										<br>
										<h4 class="card-title">
											<div class="btn-group pull-right"
												style="margin-left: -25%; margin-top: 0%;">

												<ul class="dropdown-menu"
													aria-labelledby="dropdownCenterBtn"
													style="min-width: 1%; position: absolute; will-change: transform; top: 0px; left: 56px; transform: translate3d(-50px, 42px, 0px);">
													<li><a class="dropdown-item" href="#"
														onclick="showpiechart();return false;"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-pie-chart" aria-hidden="true"></i></span></a></li>
													<li><a class="dropdown-item" href="#"
														onclick="showtableinfo();return false;"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-table" aria-hidden="true"></i></span></a></li>

												</ul>



											</div>


											Status Wise

										</h4>
										<div class="card-text" id="toptargetscardbody">
											<canvas id="pieCharthost"
												style="margin-left: 17%; display: block; box-sizing: border-box; height: 145px; width: 214px;"></canvas>

											<!--    shivam -->
											<div class="example customeTable" id="mainTable"
												style="max-height: 60px; overflow: auto;">
												<div>
													<table class="customeTable" id="Status" style="width: 100%">
														<thead>
															<tr style="width: 30%;; class="border-bottom">

																<th class="customeTable"
																	style="border: 2px inset '#2E3338';  background-color: #2E3338; color: white;">Status</th>

																<th class="customeTable" 
																style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Count
																</th>

															</tr>
														</thead>
													</table>


												</div>


											</div>
										</div>
										<div class="card-text" id="topthreatscardbody01"
											style="display: none; min-height: 164px;">
											<center style="margin-top: 24%;">
												<span id="pieChartevent01"></span>
											</center>

										</div>
										<div class="card-text" style="display: none; padding: 3%;"
											id="toptargetscardbody2">
											<div class="example customeTable" id="legendTablehostunique"
												style="max-height: 218px; overflow: auto; min-height: 218px;"></div>
										</div>
									</div>
									<div class="nirvana-card-color card-footer"
										id="toptargetscardfooter" style="margin-bottom: -0.5%;">
										<div class="example customeTable" id="legendTablehost"
											style="max-height: 68px; overflow: auto; margin-left: -5%; margin-right: -5%;"></div>
									</div>
								</div>
							</div>




							<!--end status  -->






							<div class="col-md-4" style="margin-left: -1.5%; margin-top: 0%;">
								<div class="nirvana-card-color card"
									style="margin-right: -1%; margin-top: -7%; margin-left: -4%;">
									<div class="card-block">
										<br>
										<h4 class="card-title">
											<div class="btn-group pull-right"
												style="margin-left: -25%; margin-top: 0%;">

												<ul class="dropdown-menu"
													aria-labelledby="dropdownCenterBtn"
													style="min-width: 1%; position: absolute; will-change: transform; top: 0px; left: 56px; transform: translate3d(-50px, 42px, 0px);">
													<li><a class="dropdown-item" href="#"
														onclick="showpiechartDestination();return false;"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-pie-chart" aria-hidden="true"></i></span></a></li>
													<li><a class="dropdown-item" href="#"
														onclick="showtableinfoDestination();return false;"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-table" aria-hidden="true"></i></span></a></li>

												</ul>

											</div>
											True/False Rate
											<!-- 												 <i class="fa fa-spinner fa-spin" -->
											<!-- 													id="headerspinner6" style="font-size: 24px"></i> -->
										</h4>
										<div class="card-text" id="topDestinationbody">
											<canvas id="pieChartDestination"
												style="margin-left: 17%; display: block; box-sizing: border-box; height: 145px; width: 214px;"></canvas>
											<!--    shivam -->
											<div class="example customeTable" id="mainTable"
												style="max-height: 60px; overflow: auto;">
												<div>
													<table class="customeTable" id="Devices"
														style="width: 100%">
														
														<thead>
															<tr style="width: 30%;" class="customeTable">

																<th class="customeTable"
																	style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Percentage</th>

																<th class="customeTable" 
																	style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Rate
																</th>

															</tr>
														</thead>
													</table>


												</div>


											</div>

										</div>
										<div class="card-text" id="topDestinationbody04"
											style="display: none; min-height: 164px;">
											<center style="margin-top: 24%;">
												<span id="pieChartDestination04"></span>
											</center>

										</div>
										<div class="card-text" style="display: none; padding: 3%;"
											id="topDestinationbody2">
											<div class="example customeTable"
												id="legendTableDestinationunique"
												style="max-height: 218px; overflow: auto; min-height: 218px;"></div>
										</div>
									</div>
									<div class="nirvana-card-color card-footer"
										id="legendTableDestinationdiv">
										<div class="example customeTable" id="legendTableDestination"
											style="max-height: 68px; overflow: auto; margin-left: -7%; margin-right: -0.8%;"></div>
									</div>

								</div>

							</div>
						</div>
						
						
						<!-- Model -->
			
			                <div class="modal fade bs-example-modal-lg modal-default1111"
						id="modelviewseveritywiseListingdata" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="modal-content"
								style="width: 150%; border: 2px solid #A9A9A9; background-color: #13152a; margin-left: -35%">

								<div class="modal-header" style="background-color: #335476;">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close"
										style="margin-right: -67%; margin-top: -4%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 43%">View Severity Wise</h4>
								</div>
								<div class="modal-body">
                                                <div class="row">
                                                        <div class="col-md-12">


                                                                <table class="table table1 table-striped"
                                                                        id="severitywiseListingdataTable" style="width: 100%">
                                                                        <thead>
                                                                                <tr>
                                                                                         <th>Count</th>
                                                                                        <th>Severity</th>
                                                                                  
                                                                                </tr>
                                                                        </thead>
                                                                        <tbody>

                                                                        </tbody>

                                                                </table>
                                                                <br>
                                                        </div>
                                                </div>
                                        </div>
								

							</div>
						</div>
					</div>
			
			<!-- Model -->
		       
		        <div class="modal fade bs-example-modal-lg modal-default1111"
						id="modelviewStatuswiseListingdata" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="modal-content"
								style="width: 150%; border: 2px solid #A9A9A9; background-color: #13152a; margin-left: -35%">

								<div class="modal-header" style="background-color: #335476;">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close"
										style="margin-right: -67%; margin-top: -4%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 45%">View Status Wise</h4>
								</div>
								<div class="modal-body">
                                                <div class="row">
                                                        <div class="col-md-12">


                                                                <table class="table table1 table-striped"
                                                                        id="statuswiseListingdataTable" style="width: 100%">
                                                                        <thead>
                                                                                <tr>
                                                                                      
                                                                                        <th>Count</th>
                                                                                        <th>Status</th>
                                                                                        
                                                                                       
                                                                                        
                                                                                </tr>
                                                                        </thead>
                                                                        <tbody>

                                                                        </tbody>

                                                                </table>
                                                                <br>
                                                        </div>
                                                </div>
                                        </div>
								

							</div>
						</div>
					</div>
			
			         
			         <!-- Model -->
			         
			         <div class="modal fade bs-example-modal-lg modal-default1111"
						id="modelviewDevicesListingdata" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="modal-content"
								style="width: 150%; border: 2px solid #A9A9A9; background-color: #13152a; margin-left: -35%">

								<div class="modal-header" style="background-color: #335476;">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close"
										style="margin-right: -67%; margin-top: -4%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 50%">View Devices</h4>
								</div>
								<div class="modal-body">
                                                <div class="row">
                                                        <div class="col-md-12">


                                                                <table class="table table1 table-striped"
                                                                        id="devicesListingdataTable" style="width: 100%">
                                                                        <thead>
                                                                                <tr>
                                                                                         <th>Rate</th>
                                                                                        <th>Percentage</th>
                                                                               
                                                                                        
                                                                                </tr>
                                                                        </thead>
                                                                        <tbody>

                                                                        </tbody>

                                                                </table>
                                                                <br>
                                                        </div>
                                                </div>
                                        </div>
						
							</div>
						</div>
					</div>
			
			         
			         
			      
						
						
					</div>
					
					
					<jsp:include page="/WEB-INF/views/othersFooter.jsp" />
				</div>




				


				<!-- 	<script -->
				<%-- 		src="<%=request.getContextPath()%>/static/assets/js/SecurityDashboard.js"></script> --%>

				<script
					src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
				<script
					src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>

				<script
					src="<%=request.getContextPath()%>/static/assets/js/newone.js"></script>
				




<%-- 		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script> --%>
	<!-- datepicker -->
	
	          <script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js">
	          
	          </script>
	
				<script
					src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap-timepicker1.js"></script>


				<script
					src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>
				<script
					src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>

				<script
					src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
				<!-- 	<script src="https://code.highcharts.com/highcharts.js"></script> -->
				<script src="<%=request.getContextPath()%>/resources/highcharts.js"></script>
				<script
					src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
				<script
					src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
				<script
					src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>

				<script
					src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
				<!-- inject:js -->
				<script
					src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js">
		
	</script>
				<script
					src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>

				<!-- <script src="https://code.highcharts.com/modules/no-data-to-display.js"></script> -->
				<script
					src="<%=request.getContextPath()%>/src/main/webapp/resources/no-data-to-display.js"></script>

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
				<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
				<script>
		$(document).ready(
				function() {

					/* Centering the modal vertically */
					function alignModal() {
						var modalDialog = $(this).find(".modal-dialog");
						modalDialog.css("margin-top", Math.max(0, ($(window)
								.height() - modalDialog.height()) / 2));

					}
					$(".modal").on("shown.bs.modal", alignModal);

					/* Resizing the modal according the screen size */
					$(window).on("resize", function() {
						$(".modal:visible").each(alignModal);
					});
				});
	</script>
</body>
</html>