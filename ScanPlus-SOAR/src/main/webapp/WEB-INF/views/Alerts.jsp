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


<!-- endinject -->
<!-- Plugin css for this page -->

<!-- End plugin css for this page -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/dist/css/Lobibox.min.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<!-- Daterange picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.css">
<!-- Date Picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css">
<!-- Date Time Picker -->
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.css">
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.min.css"
	rel="stylesheet" />
<!-- <link
	href="http://ajax.googleapis.com/ajax/libs/jqueryui/1.8.16/themes/ui-lightness/jquery-ui.css"
	rel="stylesheet" type="text/css" /> -->

<link
	href="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.css"
	rel="stylesheet" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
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
::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 8px;
	background-color: #454d55;
}

.highcharts-background {
	fill: #5c93b300 !important;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

.table-striped tbody tr:nth-of-type(odd) {
	background-color: white;
}

.ui-widget-content {
	border: 1px solid #aaaaaa;
	background: #343a40;
	color: #ffffff;
	font-size: small;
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

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

::-webkit-scrollbar-thumb {
	border-radius: 8px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #63676b;
}

.sub1 {
	margin-left: 10%;
}

.sub2 {
	border-color: transparent;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

::-webkit-scrollbar {
	width: 8px;
	height: 5px;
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

.highcharts-figure, .highcharts-data-table table {
	min-width: 320px;
	max-width: 800px;
	margin: 1em auto;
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

.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.dataTables_scrollBody::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #454d55;
}

.dataTables_filter {
	margin-left: -24%;
}

#Table4_filter {
	margin-left: -65%;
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
	font-size: 14px;
}

td.details-control {
	/* 		url('https://datatables.net/examples/resources/details_open.png') */
	background:
		url('<%=request.getContextPath()%>/static/img/details_open.png')
		no-repeat center center;
	cursor: pointer;
}

tr.shown td:first-child {
	background:
		/* 		url('https://datatables.net/examples/resources/details_close.png') */
		url('<%=request.getContextPath()%>/static/img/details_close.png')
		no-repeat center center;
	cursor: pointer;
}

tr.details td.details-control {
	background:
		/* 		url('https://datatables.net/examples/resources/details_close.png') */
		url('<%=request.getContextPath()%>/static/img/details_close.png')
		no-repeat center center;
	cursor: pointer;
}

#Table1_filter input[type="search"] {
	height: 25px;
	/* Adjust the width to your desired size */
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
/* .highcharts-background { */
/* 	background: linear-gradient(45deg, #2196F3, #918282); */
/* } */
.highcharts-grid-line {
	fill: none;
	stroke: black;
}

#Listing_file_count td {
	white-space: normal;
	word-wrap: break-word;
}

#Listing_score_count td {
	white-space: normal;
	word-wrap: break-word;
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
	box-shadow: 0 1px 3px rgb(0 0 0/ 86%), 0 1px 2px rgb(0 0 0/ 80%)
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

.border-right_m {
	border-right: 2px solid #fdfdfd52 !important;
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
/* Apply word wrapping to table cells */
#File td {
	white-space: normal;
}

.nirvana_content-bg-color {
	background-color: #1e1e2f !important /* #1e1e2f */
}

.nirvana-card-color {
	background-color: #13152a !important
}

.border-left-su {
	border-left: 2px solid rgba(255, 255, 255, 0.21) !important;
}

.border-bottom-su {
	border-bottom: 2px solid rgba(255, 255, 255, 0.21) !important;
}

#Listing_file_count {
	width: 100%;
	table-layout: fixed;
}

#Listing_file_count thead th {
	position: sticky;
	top: 0;
	background-color: #f5f5f5;
}

#File td {
	white-space: normal;
}

#online th {
	width: auto; /* Adjust the width as needed */
	white-space: normal;
}

table.dataTable thead th {
	border-bottom: 1px solid #fffdfd47;
	font-size: 14px;
}

table.dataTable tboady td {
	border-bottom: 1px solid #fffdfd47;
	font-size: 12px;
}

.fa-spin {
	-webkit-animation: fa-spin 3s infinite linear;
	animation: fa-spin 3s infinite linear;
}

/* Alerts Show */
@
keyframes slide { 0% {
	background-position: 0 0;
}

100








%
{
background-position








:








-120








px
,
60








px








;
}
#InfoBanner {
	margin-bottom: 10px;
	position: absolute;
	left: -15px;
	top: 115px;
	text-align: center;
	width: 100%;
}

.reversed {
	display: inline-block;
	padding: 0.3em;
	padding-left: 0.3em;
	margin-left: 0.8em;
	position: relative;
	text-align: center;
	vertical-align: middle;
	line-height: 1;
	color: #fff;
	font-size: 15px;
	background-color: #2E79B4;
}

.reversed:before, .reversed:after {
	content: '';
	width: 0;
	height: 0;
	right: -0.8em;
	position: absolute;
	top: 0;
	border-top: 0.8em solid #2E79B4;
}

.reversed:after {
	top: auto;
	bottom: 0;
	border-top: none;
	border-bottom: 0.8em solid #2E79B4;
}

.reversedRight:before, .reversedRight:after {
	border-right: 0.8em solid transparent;
	right: -0.8em;
}

.reversedRight {
	width: 17px;
	border-radius: 5px 0px 0px 5px;
	animation: tilt 2s infinite;
}

@
keyframes tilt { 0% {
	left: 0%;
}

50








%
{
left








9








px








;
}
100








%
{
left








:








0








px








;
}
}
.reversedLeft {
	margin-left: 15px;
	border-radius: 0px 5px 5px 0px;
}

.reversedLeft:before, .reversedLeft:after {
	content: '';
	width: 0;
	height: 0;
	border-left: 0.8em solid transparent;
	left: -0.8em;
	position: absolute;
}

.reversedLeft:after {
	top: auto;
	bottom: 0;
	border-top: 0.8em solid #2E79B4;
	border-bottom: none;
}

.reversedLeft:before {
	bottom: auto;
	top: 0;
	border-bottom: 0.8em solid #2E79B4;
	border-top: none;
}

.bgAnimation {
	background-color: #ef5350;
	background-image: linear-gradient(45deg, #e57373 25%, transparent 25%, transparent 75%,
		#e57373 75%, #e57373),
		linear-gradient(-45deg, #e57373 25%, transparent 25%, transparent 75%,
		#e57373 75%, #e57373);
	background-size: 60px 60px;
	animation: slide 4s infinite linear;
}

/* end Alerts */
</style>


<style type="text/css">
.swal2-icon.swal2-success::after, .swal2-icon.swal2-success::before,
	.swal2-icon.swal2-success .fix {
	background: #191c24;
}

.swal2-modal {
	overflow-x: hidden;
	overflow-y: hidden;
}

.swal2-icon.swal2-success .placeholder {
	border: 6px solid green;
}

/* h2.swal2-modal .swal2-title { */
/* 	color: #000000; */
/* } */

/* .swal2-modal .swal2-content { */
/* 	color: #000000; */
/* 	padding: 0px; */
/* } */
.swal2-modal {
	border: 2px solid gray;
	/* 	margin-left: 40%; */
	/* 	margin-top: 10%; */
	/* 	background: rgb(0, 0, 0) !important; */
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

.swal-button--confirm {
	background-color: #dd6b55; /* confirmButtonColor: "#DD6B55", */
}

.dropdown-menu {
	z-index: 9999;
}
</style>

<style type="text/css">
.dashboard {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 20px;
	border-radius: 8px;
	width: 454px;
	height: 222px;
}

.data-point {
	text-align: center;
	margin-top: 79px;
}

.value {
	font-size: 48px;
	font-weight: bold;
	display: block;
}

.label {
	font-size: 14px;
	margin-top: 10px;
}

.chart-container {
	width: 100px;
}
</style>

<style>
#ExecutedpieChartevent {
	cursor: pointer;
	/* Changes the cursor to a pointer (finger) when hovering over the chart */
}
</style>

<style>
#pieCharthost {
	cursor: pointer;
	/* Changes the cursor to a pointer (finger) when hovering over the chart */
}
</style>
<style>
#pieChartevent {
	cursor: pointer;
	/* Changes the cursor to a pointer (finger) when hovering over the chart */
}
</style>
<style>
#pieChartStatus {
	cursor: pointer;
	/* Changes the cursor to a pointer (finger) when hovering over the chart */
}
</style>
<style>
/* Fix for logout dropdown */
.navbar-dropdown {
    z-index: 999999 !important;
    position: absolute !important;
    min-width: 200px !important;
}

.dropdown-menu {
    z-index: 999999 !important;
    position: absolute !important;
    display: none;
}

.dropdown-menu.show {
    display: block !important;
    z-index: 999999 !important;
}

.nav-item.dropdown {
    position: relative !important;
}

/* Ensure dropdown appears above other content */
.navbar-dropdown.preview-list {
    z-index: 1000000 !important;
    position: absolute !important;
    top: 100% !important;
    right: 0 !important;
    left: auto !important;
}

/* Fix for Bootstrap dropdown */
.dropdown {
    position: relative !important;
}

.navbar .dropdown-menu {
    position: absolute !important;
    z-index: 1001 !important;
}


</style>

<!-- endinject -->

<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
</head>
<body class="dark-mode">
	<div class="container-scroller">
		<!-- partial:partials/_sidebar.jsp -->
		<%-- 		<jsp:include page="/WEB-INF/views/SoarSidebar.jsp" /> --%>
		<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
		<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<!-- partial -->
			<div class="main-panel" style="width: 100%;">
				<div style="width: 100%; margin-left: 2%; margin-top: 5%;">

					<div class="row" style="margin-left: 4%;">
						<div class="col-6">
							<div class="row" style="margin-top: -4%;">
								<div class="col-12" id="dashboardparamdiv">
									<span style="font-weight: bold; margin-left: -13%;"> </span><span
										id="datetime"
										style="font-weight: bold; color: #e97531; display: none;"></span><i
										class="fa fa-calendar" aria-hidden="true"
										style="margin-left: 2%; cursor: pointer;"
										title="Date quick select" onclick="showdate_time()"></i>&nbsp;&nbsp;<span
										id="selected_time"></span><br>

									<!-- 							<span style="color: #ffffffab;"><i -->
									<!-- 							class="fa fa-calendar" aria-hidden="true"></i>&nbsp;</span><span -->
									<!-- 							style="color: #ffffffab;" id="dashboardparametersvalues"></span> -->

								</div>
								<div class="col-12" style="display: none;"
									id="helptosetdashboarddiv">
									<span style="font-weight: bold;">No Dashboard parameters
										are set <a onclick="adminsetdashboardonclick()"><u>Click
												here</u></a> to set parameters....
									</span><br>

								</div>
							</div>
						</div>
					</div>

					<br>

					<!-- 	style="background-color: #343a40a1;"			 -->
					<div class="row" style="width: 103%;">
						<div class="row " style="margin-bottom: 21px; margin-top: -1%">
							<div class="col-md-8 nirvana-card-color"
								style="background: linear-gradient(90deg, #1e848b, #253d5b);">
								<div class="row">
									<div class="col-md-7" style="margin-top: 5%;">
										<div class="">
											<div class="row">
												<div class="col-md-12 " id="Total_end">
													<div style="padding: 1%;">
														<!-- <div class="row">nirvana-card-color -->

														<div class="description-block">
															<div class="row">
																<span
																	style="font-weight: bold; font-size: 26px; letter-spacing: 1px;">Alerts
																</span><span
																	style="font-weight: bold; font-size: 12px; color: #ffffff99;">
																</span>
															</div>


															<div class="row">
																<center>
																	<div class="col-sm-6" style="padding: 0%;">
																		<a style="cursor: pointer;"
																			href="<%=request.getContextPath()%>/admin/all_eventDashboardData">
																			<span id="ThreatCountSpan"
																			style="margin-left: -13px; font-weight: bold; font-size: 28px; color: white;">0</span>
																		</a> <i class="fa fa-spinner fa-spin" id="headerspinner1"
																			style="font-size: 24px; display: none;"></i>
																	</div>
																</center>
															</div>

														</div>
													</div>
												</div>
											</div>

											<br>
											<div class="row">
												<div class="col-md-6" id="onlinedevice">
													<div style="padding: 1%;">
														<div class="description-block ">
															<div class="row">
																<span style="font-weight: bold; font-size: 20px;">Distinct
																	Alerts</span> <span
																	style="font-weight: bold; font-size: 12px; color: #ffffff99;">
																</span>
															</div>


															<div class="row">
																<center>
																	<div class="col-sm-6" style="padding: 0%;">
																		<a style="cursor: pointer;"
																			href="<%=request.getContextPath()%>/admin/all_eventDashboard">
																			<span id="objectcountspan"
																			style="margin-left: -13px; font-weight: bold; font-size: 36px; color: #f8d7da;">0</span>
																		</a> <i class="fa fa-spinner fa-spin" id="headerspinner2"
																			style="font-size: 24px; display: none;"></i>
																	</div>
																</center>
															</div>

														</div>
														<div class="container">
															<!-- Modal -->
															<div
																class="modal fade
									                                      "
																id="online_device" role="dialog">
																<div class="modal-dialog">

																	<!-- Modal content-->
																	<div class="modal-content">
																		<div class="modal-header">
																			<h4 class="modal-title" style="margin-left: 159px;">Online
																				End Point</h4>
																		</div>
																		<div class="modal-body">
																			<table class="table table-bordered" id="online"
																				style="width: 100%">
																				<thead>
																					<tr>
																						<th>Device Name</th>
																						<th>Ip Address</th>
																						<th>Connection Time</th>

																					</tr>
																				</thead>
																			</table>
																		</div>
																		<div class="modal-footer">

																			<button type="button" class="btn btn-secondary"
																				data-bs-dismiss="modal">Close</button>

																		</div>
																	</div>
																</div>
															</div>
														</div>
													</div>
												</div>


												<div class="col-md-6" id="offline1">
													<div style="padding: 1%;">
														<div class="description-block ">
															<div class="row">
																<span style="font-weight: bold; font-size: 20px;">Integration</span><span
																	style="font-weight: bold; font-size: 12px; color: #ffffff99;">
																</span>
															</div>


															<div class="row">
																<center>
																	<div class="col-sm-6" style="padding: 0%;">
																		<span id="Offline1"
																			style="font-weight: bold; font-size: 36px; color: #27d127; cursor: pointer;"
																			onclick="integrationData()">1</span> <i
																			class="fa fa-spinner fa-spin" id="headerspinner3"
																			style="font-size: 24px; display: none;"></i>
																	</div>
																</center>
															</div>
														</div>

														<div class="container">
															<!-- Modal -->
															<div class="modal fade" id="offline_device" role="dialog">
																<div class="modal-dialog">

																	<!-- Modal content-->
																	<div class="modal-content">
																		<div class="modal-header">
																			<h4 class="modal-title" style="margin-left: 159px;">Offline
																				Device</h4>
																		</div>
																		<div class="modal-body">
																			<table class="table table-bordered" id="offline"
																				style="width: 100%">
																				<thead>
																					<tr>
																						<th>Device Name</th>
																						<th>Ip Address</th>
																						<th>Connection Time</th>
																					</tr>
																				</thead>
																			</table>
																		</div>
																		<div class="modal-footer">
																			<button type="button" class="btn btn-secondary"
																				data-bs-dismiss="modal">Close</button>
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
									<div class="col-sm-4 ">
										<div class="row">
											<div class="col-sm-12" style="padding: 0%;">
												<center>
													<div
														style="display: flex; justify-content: center; align-items: center; position: relative; margin-top: 30px;">
														<span
															style="font-weight: bold; font-size: 18px; margin-left: 15%">Status</span>
														<i class="fa fa-spinner fa-spin" id="headerspinner9"
															style="font-size: 24px; display: none; margin-left: 10px;"></i>
													</div>

													<div style="position: relative;">
														<canvas id="pieChartStatus"
															style="position: relative; margin-top: 10px;"></canvas>
														<div id="centerText"
															style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 16px; color: white;">
														</div>
													</div>

												</center>
											</div>
										</div>
									</div>
								</div>
							</div>
							<div class="col-md-4" style="height: 299px;">
								<!-- top 10 threads -->


								<div class="nirvana-card-color card">
									<div class="card-block">
										<br>
										<h4 class="card-title">
											<div class="btn-group pull-right"
												style="margin-left: -25%; margin-top: 0%;">
												<button class="btn dropdown-toggle" data-toggle="dropdown"
													aria-expanded="false" id="buttonchartthreats">
													<a href="#" onclick="get();return false;"><span
														class="nirvana-summary-value" style='color: #71aaf1cc;'><i
															class="fa fa-pie-chart" aria-hidden="true"></i></span></a>
												</button>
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


											Top 10 Threats&nbsp; <i class="fa fa-spinner fa-spin"
												id="headerspinner6" style="font-size: 24px"></i>
										</h4>
										<div class="card-text" id="topthreatscardbody">
											<canvas id="pieChartevent"
												style="display: block; box-sizing: border-box; height: 150px; width: 300px; margin-left: 6%;"></canvas>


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
										<div class="example customeTable" id="legendTableevent_threat"
											style="max-height: 68px; overflow: auto;"></div>
									</div>
								</div>





							</div>
						</div>
					</div>
					<br> <br>
					<div class="row" style="margin-top: -3%;">
						<div class="col-md-3" style="margin-left: -1%;">
							<div class="nirvana-card-color card">
								<div class="card-block">
									<br>
									<h4 class="card-title">
										<div class="btn-group pull-right"
											style="margin-left: -25%; margin-top: 0%;">
											<button class="btn dropdown-toggle" data-toggle="dropdown"
												aria-expanded="false" id="buttonchart">
												<a href="#" onclick="get();return false;"><span
													class="nirvana-summary-value" style='color: #71aaf1cc;'><i
														class="fa fa-pie-chart" aria-hidden="true"></i></span></a>
											</button>
											<ul class="dropdown-menu" aria-labelledby="dropdownCenterBtn"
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
										Top Host IP&nbsp; <i class="fa fa-spinner fa-spin"
											id="headerspinner4" style="font-size: 24px"></i>
									</h4>
									<div class="card-text" id="toptargetscardbody222">
										<canvas id="pieCharthost" style="margin-left: -8%;"></canvas>

									</div>
									<div class="card-text" id="topthreatscardbody444"
										style="display: none; min-height: 164px;">
										<center style="margin-top: 24%;">
											<span id="pieChartevent555"></span>
										</center>

									</div>
									<div class="card-text" style="display: none; padding: 3%;"
										id="topthreatscardbody8">
										<div class="example customeTable" id="legendTablehostunique"
											style="max-height: 218px; overflow: auto; min-height: 218px;"></div>
									</div>
								</div>
								<div class="nirvana-card-color card-footer"
									id="toptargetscardfooter" style="padding: 7px;">
									<div class="example customeTable" id="legendTablehost"
										style="max-height: 97px; overflow: auto;"></div>
								</div>
							</div>
						</div>
						<div class="col-md-5">
							<!-- 							 table listing -->
							<div class="nirvana-card-color card">
								<div class="card-block">
									<br>
									<h4 class="card-title">
										<div class="btn-group pull-right"
											style="margin-left: -25%; margin-top: 0%;"></div>
										<span class='bi bi-square' style='color: red'></span>Playbooks&nbsp;
									</h4>

									<div class="dashboard">
										<div class="data-point" style="cursor: pointer;">
											<span class="value"
												onclick="PlaybookActiveCount(this.textContent)">0</span> <span
												class="label">Active Playbooks</span>
										</div>

										<div class="chart-container">
											<canvas id="playbooksChart" width="100" height="150"></canvas>
										</div>

										<div class="data-point" style="cursor: pointer;">
											<span class="value" onclick="PlaybookActiveCountTotal()">0</span>
											<span class="label">Total Playbooks</span>
										</div>
									</div>
								</div>
							</div>
						</div>


						<div class="col-md-4">
							<div class="nirvana-card-color card">
								<div class="card-block">
									<h4 class="card-title">
										<div class="btn-group pull-right"
											style="margin-left: -25%; margin-top: 0%;">
											<button class="btn dropdown-toggle" data-toggle="dropdown"
												aria-expanded="false" id="buttonchartaction">
												<a href="#" onclick="get();return false;"><span
													class="nirvana-summary-value" style='color: #71aaf1cc;'><i
														class="fa fa-pie-chart" aria-hidden="true"></i></span></a>
											</button>
											<ul class="dropdown-menu" aria-labelledby="dropdownCenterBtn"
												style="min-width: 1%; position: absolute; will-change: transform; top: 0px; left: 56px; transform: translate3d(-50px, 42px, 0px);">
												<li><a class="dropdown-item" href="#"
													onclick="showpiechartaction();return false;"><span
														class="nirvana-summary-value" style='color: #71aaf1cc;'><i
															class="fa fa-pie-chart" aria-hidden="true"></i></span></a></li>
												<li><a class="dropdown-item" href="#"
													onclick="showtableinfoaction();return false;"><span
														class="nirvana-summary-value" style='color: #71aaf1cc;'><i
															class="fa fa-table" aria-hidden="true"></i></span></a></li>

											</ul>



										</div>


										Executed Action&nbsp; <i class="fa fa-spinner fa-spin"
											id="headerspinner10" style="font-size: 24px"></i>
									</h4>
									<div class="card-text" id="topthreatscardbody2323">
										<canvas id="ExecutedpieChartevent"
											style="margin-left: 7%; display: block; box-sizing: border-box; height: 151.889px; height: 150.889px; h: 311.889px;"></canvas>


									</div>
									<div class="card-text" id="topthreatscardbody6633"
										style="display: none; min-height: 164px;">
										<center style="margin-top: 24%;">
											<span id="pieChartevent66332"></span>
										</center>

									</div>
									<div class="card-text" style="display: none; padding: 3%;"
										id="topthreatscardbody2666">
										<div class="example customeTable"
											id="legendTableactiontunique"
											style="max-height: 218px; overflow: auto; min-height: 218px;"></div>
									</div>
								</div>

								<div class="nirvana-card-color card-footer"
									id="toptargetscardfooter4" style="padding: 7px;">
									<div class="example customeTable" id="Table4"
										style="max-height: 84px; overflow: auto;"></div>
								</div>
							</div>
						</div>





					</div>
					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modelviewIpAddresslistingdata" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="modal-content"
								style="width: 150%; border: 2px solid #A9A9A9; background-color: #13152a; margin-left: -35%">

								<div class="modal-header" style="background-color: #335476;">
									<button type="button" class="close" data-bs-dismiss="modal"
										aria-label="Close" style="margin-right: -67%; margin-top: -4%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 33%">View Executed Action Report</h4>
								</div>
								<div class="modal-body">
									<div class="row">
										<div class="col-md-12">
											<table class="table table1 tablestriped"
												id="ipAddresslistingdataTable" style="width: 100%">
												<thead>
													<tr>
														<!--<th>SR NO</th> -->
														<th>ACTION</th>
														<th>TYPE</th>
														<th>Suspicious</th>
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


					<!-- Status Listing Data  -->

					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modalstatuslistingdata" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog modal-sm" style="width: 180%;">
							<div class="modal-content"
								style="width: 147%; height: 38%; height: 1; order: 2px solid #A9A9A9; background-color: #13152a; margin-left: -33%;">

								<div class="modal-header" style="background-color: #335476;">
									<button type="button" class="close" data-bs-dismiss="modal"
										aria-label="Close" style="margin-right: -71%; margin-top: -4%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 44%">View Status</h4>
								</div>
								<div class="modal-body">
									<div class="row">
										<div class="col-md-12">
											<table class="table table1 tablestriped"
												id="statuslistingdataTable" style="width: 100%">
												<thead>
													<tr>
														<th>Sr No</th>
														<th>Integration Name</th>
														<th>Status</th>
														<!--  <th>Last Check</th> -->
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

					<!-- Status Listing Data  -->
					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modalintegration" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog modal-sm" style="width: 180%;">
							<div class="modal-content"
								style="width: 147%; height: 38%; height: 1; order: 2px solid #A9A9A9; background-color: #13152a; margin-left: -33%;">

								<div class="modal-header" style="background-color: #335476;">
									<button type="button" class="close" data-bs-dismiss="modal"
										aria-label="Close" style="margin-right: -71%; margin-top: -4%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 44%">View Integration</h4>
								</div>
								<div class="modal-body">
									<div class="row">
										<div class="col-md-12">
											<table class="table table1 tablestriped"
												id="integrationdataTable" style="width: 100%">
												<thead>
													<tr>
														<th>Sr No</th>
														<th>Integration Name</th>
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




					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="playbookdetails" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="modal-content"
								style="width: 150%; border: 2px solid #A9A9A9; background-color: #13152a; margin-left: -35%">

								<div class="modal-header" style="background-color: #335476;">
									<button type="button" class="close" data-bs-dismiss="modal"
										aria-label="Close" style="margin-right: -67%; margin-top: -4%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 45%">Playbook Details</h4>
								</div>
								<div class="modal-body" style="overflow-y: scroll;">
									<div class="row">
										<div class="col-md-3">
											<b>PlaybookName: </b>
										</div>
										<div class="col-md-9">
											<b><span><lable id="PlaybookName1"></lable></span></b>
										</div>
									</div>
									<br>
									<div class="row">
										<div class="col-md-3">
											<b>Description: </b>
										</div>
										<div class="col-md-9">
											<b><span><lable id="Action1"></lable></span></b>
										</div>
									</div>
									<br>
									<div class="row">
										<div class="col-md-3">
											<b>Action: </b>
										</div>
										<div class="col-md-9">
											<b><span><lable id="Description1"></lable></span></b>
										</div>
									</div>
									<br>
									<div class="row">
										<div class="col-md-3">
											<b>Procedure: </b>
										</div>
										<div class="col-md-9">
											<b><span><lable id="Others1"></lable></span></b>
										</div>
									</div>
									<br>
									<div class="row">
										<div class="col-md-3">
											<b>Others: </b>
										</div>
										<div class="col-md-9">
											<b><span><lable id="Procedure1"></lable></span></b>
										</div>
									</div>
								</div>

							</div>
						</div>
					</div>



					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-Procedure" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="nirvana-card-color modal-content"
								style="width: 64%; border: 2px solid #A9A9A900; background-color: #191c24; margin-left: -8%; overflow-x: auto; height: 100%; margin-top: 27%;">
								<div class="modal-header" style="background-color: #20223c;">

									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 45%">Select Date</h4>
									<button type="button" id="closedate" class="close"
										data-bs-dismiss="modal" aria-label="Close"
										style="margin-top: -6%; margin-right: -4%;">
										<span class="nirvana-summary-value" aria-hidden="true">×</span>
									</button>

								</div>
								<div class="modal-body">
									<div class="row">
										<div class="col-md-6">
											<a href="#" onclick='onclickdropdwn("Today");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Today</span></a><br>
											<br> <a href="#"
												onclick='onclickdropdwn("1w");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>This
													week</span></a><br> <br> <a href="#"
												onclick='onclickdropdwn("15m");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													15 minutes</span></a><br> <br> <a href="#"
												onclick='onclickdropdwn("30m");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													30 minutes</span></a><br> <br> <a href="#"
												onclick='onclickdropdwn("1h");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													1 hour</span></a><br> <br>
										</div>

										<div class="col-md-6">
											<a href="#" onclick='onclickdropdwn("24h");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													24 hours</span></a><br> <br> <a href="#"
												onclick='onclickdropdwn("7d");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													7 days</span></a><br> <br> <a href="#"
												onclick='onclickdropdwn("30d");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													30 days</span></a><br> <br> <a href="#"
												onclick='onclickdropdwn("90d");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													90 days</span></a><br> <br> <a href="#"
												onclick='onclickdropdwn("1y");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													1 year</span></a><br> <br>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

				<%-- 				<jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>

				<jsp:include page="/WEB-INF/views/alertsFooter.jsp" />
			</div>
		</div>
	</div>

	<%-- 	</div><jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/QueryBuilder.js"></script>

	<%-- 	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<!-- Datepickeer -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<!-- datepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>

	<script src="<%=request.getContextPath()%>/resources/highcharts.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/soaralerts.js"></script>
		
	<%-- 	<script src="<%=request.getContextPath()%>/resources/highcharts-3d.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/variable-pie.js"></script> --%>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/js/exporting.js"></script> --%>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/js/export-data.js"></script> --%>
	
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->
	<!-- endinject -->
	<!-- Plugin js for this page -->

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
		
	<%-- <script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script> --%>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/dist/js/Lobibox.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/dist/js/notification-active.js"></script>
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
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.select.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<script
		src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js"></script>
		
</body>
</html>