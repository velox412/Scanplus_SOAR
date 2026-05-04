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

<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/dist/css/Lobibox.min.css"> --%>
<%--         <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/dist/css/normalize.css"> --%>
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/dist/css/notifications.css"> --%>
<!-- Font Awesome Icons -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/flags32.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/flags32.css">


<!-- 	<link rel="stylesheet" -->
<!-- 	href="https://github.com/downloads/lafeber/world-flags-sprite/flags32.css"> -->
<!-- endinject -->
<!-- Plugin css for this page -->

<!-- End plugin css for this page -->

<style type="text/css">
.nav-tabs .nav-item:first-child .nav-link {
    border-radius: 4px 0 0 0;
}
.dark-mode .nav-tabs .nav-link.active {
  background-color: #00000000;
    border-color: #56606a #56606a transparent #56606a;
    color: #fff;
}
.dark-mode .nav-tabs .nav-link {
  background-color: #343a40;
    
    border-color: #56606a #56606a transparent #56606a;
    color: #fff;
}
.dark-mode .page-item:not(.active) .page-link {
    background-color: #343a40;
    border-color: #6c757d;
}
.dark-mode .page-item .page-link {
    color: #3f6791;
}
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

.highcharts-background {
	fill: black;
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
	border-bottom: 1px solid #484f54;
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

.datTable table {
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

.card-body::-webkit-scrollbar {
	width: 5px;
}

/* Track */
.card-body::-webkit-scrollbar-track {
	box-shadow: inset 0 0 5px #3b4046;
	border-radius: 10px;
}

/* Handle */
.card-body::-webkit-scrollbar-thumb {
	background: #3b4046;
	border-radius: 10px;
}

/* Handle on hover */
.card-body::-webkit-scrollbar-thumb:hover {
	background: #272a2e;
}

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

.l-bg-cyan {
	background: linear-gradient(135deg, #289cf5, #84c0ec) !important;
	color: #fff;
}

.l-bg-green {
	background: linear-gradient(135deg, #1ec75a 0%, #73e3ab 100%) !important;
	color: #fff;
}

.l-bg-orange {
	background: linear-gradient(to right, #fd9617, #f1b866) !important;
	color: #fff;
}

.l-bg-red {
	background: linear-gradient(135deg, #ff0303, #fd9494) !important;
	color: #fff;
}

.highcharts-background {
	fill: #13152a;
}

#container {
	width: 391px;
	height: 300px;
	margin: 0em;
}

.highcharts-grid {
	display: none;
}
/* ---- */

/* ul, li, div { */
/* 	background: hsla(0, 0%, 0%, 0); */
/* 	border: 0; */
/* 	font-size: 100%; */
/* 	margin: 0; */
/* 	outline: 0; */
/* 	padding: 0; */
/* 	vertical-align: baseline; */
/* 	font: 13px/20px "Droid Sans", Arial, "Helvetica Neue", "Lucida Grande", */
/* 		sans-serif; */
/* 	text-shadow: 0 1px 0 hsl(0, 100%, 100%); */
/* } */


/* li {
	display: list-item;
	text-align: -webkit-match-parent;
}
 */
/* .tabs-nav { */
/* 	list-style: none; */
/* 	margin: 0; */
/* 	padding: 0; */
/* } */

/* .tabs-nav li:first-child a { */
/* 	border-right: 0; */
/* 	-moz-border-radius-topleft: 6px; */
/* 	-webkit-border-top-left-radius: 6px; */
/* 	border-top-left-radius: 6px; */
/* } */

/* .tabs-nav .tab-active a { */
/* 	background: hsl(0, 100%, 100%); */
/* 	border-bottom-color: hsla(0, 0%, 0%, 0); */
/* 	color: hsl(85, 54%, 51%); */
/* 	cursor: default; */
/* } */

/* .tabs-nav a { */
/* 	background: hsl(120, 11%, 96%); */
/* 	border: 1px solid hsl(210, 6%, 79%); */
/* 	color: hsl(215, 6%, 57%); */
/* 	display: block; */
/* 	font-size: 11px; */
/* 	font-weight: bold; */
/* 	height: 40px; */
/* 	line-height: 44px; */
/* 	text-align: center; */
/* 	text-transform: uppercase; */
/* 	width: 140px; */
/* } */











/* .tabs-nav li { */
/* 	float: left; */
/* } */

/* .tabs-stage { */
/* 	border: 1px solid hsl(210, 6%, 79%); */
/* 	-webkit-border-radius: 0 0 6px 6px; */
/* 	-moz-border-radius: 0 0 6px 6px; */
/* 	-ms-border-radius: 0 0 6px 6px; */
/* 	-o-border-radius: 0 0 6px 6px; */
/* 	border-radius: 0 0 6px 6px; */
/* 	border-top: 0; */
/* 	clear: both; */
/* 	margin-bottom: 20px; */
/* 	position: relative; */
/* 	top: -1px; */
/* 	width: 281px; */
/* } */

/* .tabs-stage p { */
/* 	margin: 0; */
/* 	padding: 20px; */
/* 	color: hsl(0, 0%, 33%); */
/* } */


/* --- */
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
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper">

					<!-- <div class="nirvana-card-color card-footer" -->
					<div style="height: 13%; margin-top: 2%;">
						<ul class="nav nav-tabs" role="tablist">
							<li><a class="nav-link active"
								data-toggle="tab" role="tab" href="#container0"
								onclick="logononclick()">Logon Failure</a></li>
							<li><a class="nav-link" href="#container5"
								data-toggle="tab" role="tab" onclick="Badpaswrdonclik()">Bad
									Password</a></li>
							<li><a class="nav-link" href="#container6"
								data-toggle="tab" role="tab" onclick="BadUserpaswrdonclik()">Bad
									UserName Failure</a></li>
							<li><a class="nav-link" href="#container7"
								data-toggle="tab" role="tab" onclick="lokoutonlick()">LockOut</a></li>
						</ul>
						<div class="tab-content"
							style="background-color: #1e1e2f !important;margin-top: -1%;">
							<div class="tab-pane active" role="tabpanel" id="container0">


								<div class="row">
									<div class="col-md-3">
										<div id=""></div>
									</div>
									<div class="col-md-6">
										<div id="container1"></div>
									</div>
									<div class="col-md-3">
										<div id=""></div>
									</div>
								</div>
								<div class="row">
									<div class="col-md-12" style="width: 80%; margin-top: 1%;"
										id="tablelisting">
										<div class="nirvana-card-color card">
											<div class="card-header">
												<center>
													<span class="nirvana-summary-title"
														style="font-size: 18px;">Logon Failure</span>
												</center>
											</div>

											<table class="table table-bordered table-striped"
												id="cybedetails_table" style="width: 100%">

												<thead>
													<tr>
														<th>UserName</th>
														<th>IP Address</th>
														<th>Domain Name</th>
														<th>Host Name</th>
														<th>Event Time</th>
														<th>Event Type</th>
														<th>Event Log Type</th>
														<th>Failure Reason</th>
													</tr>
												</thead>
											</table>
										</div>
									</div>
								</div>

							</div>
							<div class="tab-pane" role="tabpanel" id="container5">
								<!-- 								<div id="container2"></div> -->
								<div class="row">
									<div class="col-md-3">
										<div id=""></div>
									</div>
									<div class="col-md-6">
										<div id="container2"></div>
									</div>
									<div class="col-md-3">
										<div id=""></div>
									</div>
								</div>
								<div class="row">

									<div class="col-md-12" style="width: 80%; margin-top: 1%;"
										id="tablelisting2">
										<div class="nirvana-card-color card">
											<div class="card-header">
												<center>
													<span class="nirvana-summary-title"
														style="font-size: 18px;">Bad Password Logon</span>
												</center>
											</div>

											<table class="table table-bordered table-striped"
												id="cybedetails_table2" style="width: 100%">

												<thead>
													<tr>
														<th>Sr NO</th>
														<th>UserName</th>
														<th>IP Address</th>
														<th>Host Name</th>
														<th>Count</th>

													</tr>
												</thead>
											</table>
										</div>
									</div>
								</div>
							</div>
							<div class="tab-pane" role="tabpanel" id="container6">
								<!-- 								<div id="container3"></div> -->
								<div class="row">
									<div class="col-md-3">
										<div id=""></div>
									</div>
									<div class="col-md-6">
										<div id="container3"></div>
									</div>
									<div class="col-md-3">
										<div id=""></div>
									</div>
								</div>
								<div class="row">

									<div class="col-md-12" style="width: 80%; margin-top: 1%;"
										id="tablelisting3">
										<div class="nirvana-card-color card">
											<div class="card-header">
												<center>
													<span class="nirvana-summary-title"
														style="font-size: 18px;">Bad Username Logon</span>
												</center>
											</div>

											<table class="table table-bordered table-striped"
												id="cybedetails_table3" style="width: 100%">

												<thead>
													<tr>
														<th>Sr NO</th>
														<th>UserName</th>
														<th>IP Address</th>
														<th>Host Name</th>
														<th>Count</th>

													</tr>
												</thead>
											</table>
										</div>
									</div>
								</div>

							</div>
							<div class="tab-pane" role="tabpanel" id="container7">
								<!-- 								<div id="container4"></div> -->
								<div class="row">
									<div class="col-md-3">
										<div id=""></div>
									</div>
									<div class="col-md-6">
										<div id="container4"></div>
									</div>
									<div class="col-md-3">
										<div id=""></div>
									</div>
								</div>
								<div class="row">

									<div class="col-md-12" style="width: 80%; margin-top: 1%;"
										id="tablelisting4">
										<div class="nirvana-card-color card">
											<div class="card-header">
												<center>
													<span class="nirvana-summary-title"
														style="font-size: 18px;">Lockout</span>
												</center>
											</div>

											<table class="table table-bordered table-striped"
												id="cybedetails_table4" style="width: 100%">

												<thead>
													<tr>
														<th>Sr NO</th>
														<th>UserName</th>
														<th>IP Address</th>
														<th>Host Name</th>
														<th>Domain Name</th>
														<th>Event Time</th>
													</tr>
												</thead>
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


	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />

	<script src="<%=request.getContextPath()%>/static/assets/js/cyber.js"></script>


	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- endinject -->
	<!-- Plugin js for this page -->

	<!-- <script src="https://code.highcharts.com/highcharts.js"></script>
	<script src="https://code.highcharts.com/modules/networkgraph.js"></script>
	<script src="https://code.highcharts.com/modules/exporting.js"></script>
	<script src="https://code.highcharts.com/modules/accessibility.js"></script>
 -->
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/highcharts.js"></script>
	<!-- Font Awesome Icons -->
	<link rel="stylesheet"
		href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">


	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>

</body>
</html>