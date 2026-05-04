<%@ page contentType="text/html; charset=UTF-8"%>

<%@ page isELIgnored="false"%>

<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SIEM</title>

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.css">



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
.dark-mode {
	background-color: #191c24 !important;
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
	color: #fff !important;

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
		url('https://datatables.net/examples/resources/details_open.png')
		no-repeat center center;
	cursor: pointer;
}

tr.details td.details-control {
	background:
		url('https://datatables.net/examples/resources/details_close.png')
		no-repeat center center;
}

tr.shown td:first-child {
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
	<div class="container-scroller" style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->

		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<!-- partial:partials/_navbar.jsp -->
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<!-- partial -->


			<div class="main-panel">
				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: -9%">



					<div class="nirvana-card-color card-footer">
						<div class="row">
							<input type="hidden" name="srhidden" id="srhidden" /> <input
								type="hidden" name="iphidden" id="iphidden" /> <input
								type="hidden" name="ip_addresshidden1" id="ip_addresshidden1" />

							<div class="col-sm-3 col-6">

								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">Total
											Events</span>
									</div>
									<div class="row">
										<span class="pull-left" id=""
											style="font-size: 12px; color: #9b9b9bd9;">Event count</span>
									</div>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="ThreatCountSpan"
												style="font-weight: bold; font-size: 50px;"></span><i
												class="fa fa-spinner fa-spin" id="headerspinner"
												style="font-size: 24px"></i>
										</div>
										<!-- 										<div class="col-sm-2" style="padding: 0%;"> -->
										<!-- 											<span class="pull-left" id="levelthreatCountspan" style="display: none;"></span><br> -->
										<!-- 											<span id="levelthreatcountspan1" class="pull-left" -->
										<!-- 												style="color: red;display: none;"></span> -->

										<!-- 										</div> -->

									</div>
								</div>
							</div>
							<div class="col-sm-3 col-6">

								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">DISTINCT
											SOURCES</span>
									</div>
									<div class="row">
										<span class="pull-left" id=""
											style="font-size: 12px; color: #9b9b9bd9;">Source
											count</span>
									</div>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="sourceCountSpan"
												style="font-weight: bold; font-size: 50px;"></span><i
												class="fa fa-spinner fa-spin" id="headerspinner6"
												style="font-size: 24px"></i>

										</div>
										<div class="col-sm-2" style="padding: 0%;">
											<span class="pull-left" id="levelsourceCountspan"
												style="display: none;"></span><br> <span
												id="levelsourcecountspan1" class="pull-left"
												style="color: red; display: none;"></span>

										</div>

									</div>
								</div>
							</div>
							<div class="col-sm-3 col-6">
								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">DISTINCT
											RISK</span>
									</div>
									<div class="row">
										<span class="pull-left" id=""
											style="font-size: 12px; color: #9b9b9bd9;">Object
											count</span>
									</div>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="objectcountspan"
												style="font-weight: bold; font-size: 50px;"></span><i
												class="fa fa-spinner fa-spin" id="headerspinner2"
												style="font-size: 24px"></i>
										</div>
										<div class="col-sm-2" style="padding: 0%;">
											<span class="pull-left" id="objectcountlevelspan"
												style="display: none;"> </span><br> <span
												id="objectcountlevelspan1" class="pull-left"
												style="color: red; display: none;"></span>

										</div>

									</div>
								</div>
							</div>
							<div class="col-sm-3 col-6">

								<div class="description-block ">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">DISTINCT
											Targets</span>
									</div>
									<div class="row">
										<span class="pull-left" id=""
											style="font-size: 12px; color: #9b9b9bd9;">Target
											count</span>
									</div>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="TargetCountSpan"
												style="font-weight: bold; font-size: 50px;"></span><i
												class="fa fa-spinner fa-spin" id="headerspinner1"
												style="font-size: 24px"></i>
										</div>
										<div class="col-sm-2" style="padding: 0%;">
											<span class="pull-left" id="levelTargetCountspan"
												style="display: none;"></span><br> <span
												id="levelTargetcountspan1" class="pull-left"
												style="color: red; display: none;"></span>

										</div>

									</div>
								</div>
							</div>

							<!-- 							<div class="col-sm-3 col-6"> -->
							<!-- 								<div class="description-block border-right"> -->
							<!-- 									<div class="row"> -->
							<!-- 										<span class="pull-left" style="font-weight: bold;">MEDIUM -->
							<!-- 											RISK SCORE</span> -->
							<!-- 									</div> -->
							<!-- 									<div class="row"> -->
							<!-- 										<span class="pull-left" id="" -->
							<!-- 											style="font-size: 12px; color: #9b9b9bd9;">Overall -->
							<!-- 											Medium Risk</span> -->
							<!-- 									</div> -->

							<!-- 									<div class="row"> -->
							<!-- 										<div class="col-sm-6" style="padding: 0%;"> -->
							<!-- 											<span class="pull-left" id="midiumspan" -->
							<!-- 												style="font-weight: bold; font-size: 37px;"></span> <span -->
							<!-- 												class="pull-left" id="" -->
							<!-- 												style="font-size: 12px; color: #9b9b9bd9;">Currently -->
							<!-- 												is:</span><span class="pull-left" id="midiumcountspan" -->
							<!-- 												style="font-size: 12px; color: #9b9b9bd9;"></span> -->
							<!-- 										</div> -->
							<!-- 										<div class="col-sm-3" style="padding: 0%;"> -->
							<!-- 											<span class="pull-left" id="midiumlevelspan"></span><br> -->
							<!-- 											<span id="midiumlevelspan1" class="pull-left" -->
							<!-- 												style="color: green;"></span> -->

							<!-- 										</div> -->

							<!-- 									</div> -->
							<!-- 								</div> -->
							<!-- 							</div> -->
							<!-- 							<div class="col-sm-3 col-6"> -->
							<!-- 								<div class="description-block border-right"> -->
							<!-- 									<div class="row"> -->
							<!-- 										<span class="pull-left" style="font-weight: bold;">SYSTEM -->
							<!-- 											RISK</span> -->
							<!-- 									</div> -->
							<!-- 									<div class="row"> -->
							<!-- 										<span class="pull-left" id="" -->
							<!-- 											style="font-size: 12px; color: #9b9b9bd9;">Total user -->
							<!-- 											risk</span> -->
							<!-- 									</div> -->

							<!-- 									<div class="row"> -->
							<!-- 										<div class="col-sm-6" style="padding: 0%;"> -->
							<!-- 											<span class="pull-left" id="totaluserspan" -->
							<!-- 												style="font-weight: bold; font-size: 37px; color: red;"></span> -->
							<!-- 											<span class="pull-left" id="" -->
							<!-- 												style="font-size: 12px; color: #9b9b9bd9;">Currently -->
							<!-- 												is:</span><span class="pull-left" id="totalusercountspan" -->
							<!-- 												style="font-size: 12px; color: #9b9b9bd9;"></span> -->
							<!-- 										</div> -->
							<!-- 										<div class="col-sm-3" style="padding: 0%;"> -->
							<!-- 											<span class="pull-left" id="totaluserlevelspan"></span><br> -->
							<!-- 											<span id="totaluserlevelspan1" class="pull-left" -->
							<!-- 												style="color: red;"></span> -->

							<!-- 										</div> -->

							<!-- 									</div> -->
							<!-- 								</div> -->
							<!-- 							</div> -->
							<!-- 							<div class="col-sm-2 col-6"> -->
							<!-- 								<div class="description-block "> -->
							<!-- 									<div class="row"> -->
							<!-- 										<span class="pull-left" style="font-weight: bold;">OTHER -->
							<!-- 											RISKS</span> -->
							<!-- 									</div> -->
							<!-- 									<div class="row">
<!-- 										 <span class="pull-left" id="" -->
							<!-- 											style="font-size: 12px; color: #9b9b9bd9;">Total other -->
							<!-- 											user </span>  -->
							<!-- 									</div>-->


							<!-- 									<div class="row"> -->

							<!-- 											<span class="pull-left" id="totalotherriskspan"
<!-- 											style="font-weight: bold; font-size: 50px;"></span> -->
							<!--  -->

							<!-- 										<div class="card-text"> -->


							<!-- 											<div id="perhalfpi1" -->
							<!-- 												style="height: 82px; margin: 0px auto; width: 198px;"> -->
							<!-- 											</div> -->

							<!-- 											<div class="value" -->
							<!-- 												style="position: absolute; top: 79%; left: 27%;">35%</div> -->


							<!-- 										</div> -->
							<!-- 									</div> -->




							<!-- 								</div> -->
							<!-- 							</div> -->
						</div>
					</div>

					<br> <br>




					<!-- 					<ul class="nav nav-tabs" role="tablist"> -->
					<!-- 						<li class="nav-item"><a class="nav-link active" -->
					<!-- 							data-toggle="tab" href="#tabs-1" role="tab">Alerts</a></li> -->
					<!-- <!-- 						<li class="nav-item"><a class="nav-link" data-toggle="tab" -->
					<!-- <!-- 							href="#tabs-2" role="tab" onclick="onclickthreattab()">Threats</a></li> -->

					<!-- 					</ul> -->
					<!-- Tab panes -->
					<div class="tab-content"
						style="padding: 2%; background-color: #1e1e2f !important;">
						<div class="tab-pane active" id="tabs-1" role="tabpanel">


							<div class="row">
								<div class="col-md-3" style="padding: 1px;">

									<div class="card">

										<div class="card-body"
											style="background: linear-gradient(90deg, #d22824, #da3a36); padding: 3%;">
											<div class="card-title" style="padding-top: 8px;">
												<span style="font-size: 18px;">Critical Severity
													Alert</span>
											</div>


											<center>
												<span style="font-weight: bolder; font-size: 45px;"
													id="CriticalAlertCount"></span><i
													class="fa fa-spinner fa-spin" id="headerspinner3"
													style="font-size: 24px"></i>
											</center>

										</div>
									</div>


								</div>
								<div class="col-md-3" style="padding: 1px;">
									<div class="card">

										<div class="card-body"
											style="background: linear-gradient(107deg, rgb(255, 67, 5) 11.1%, rgb(245, 135, 0) 95.3%); padding: 3%;">
											<div class="card-title" style="padding-top: 8px;">
												<span style="font-size: 18px;">High Severity Alert</span>
											</div>

											<center>
												<span style="font-weight: bolder; font-size: 45px;"
													id="HighAlertCount"></span><i class="fa fa-spinner fa-spin"
													id="headerspinner4" style="font-size: 24px"></i>
											</center>
										</div>
									</div>

								</div>
								<div class="col-md-3" style="padding: 1px;">
									<div class="card">

										<div class="card-body"
											style="background: radial-gradient(circle at 10% 20%, rgb(255, 200, 124) 0%, rgb(252, 251, 121) 90%); padding: 3%;">

											<div class="card-title" style="padding-top: 8px;">
												<span style="font-size: 18px; color: #9d9d9d;">Medium
													Severity Alert</span>
											</div>

											<center>
												<span
													style="font-weight: bolder; font-size: 45px; color: #9d9d9d;"
													id="MediumAlertCount"></span><i
													class="fa fa-spinner fa-spin" id="headerspinner5"
													style="font-size: 24px"></i>
											</center>
										</div>
									</div>

								</div>
								<div class="col-md-3" style="padding: 1px;">

									<div class="card">

										<div class="card-body"
											style="background: linear-gradient(to right, #868f96 0%, #596164 100%); padding: 3%;">

											<div class="card-title" style="padding-top: 8px;">
												<span style="font-size: 18px;">Low Severity Alert</span>
											</div>

											<center>
												<span style="font-weight: bolder; font-size: 45px;"
													id="LowAlertCount"></span><i class="fa fa-spinner fa-spin"
													id="headerspinner7" style="font-size: 24px"></i>
											</center>
										</div>
									</div>

								</div>

							</div>

							<div class="row">

								<div class="col-md-12" style="padding: 0%;">

									<div class="nirvana-card-color card"
										style="width: 99%; margin-left: 1%;">
										<div class="card-header" id="detailsHead">
											<center>
												<h3 class="card-title">
													Top 20 Error messages <i class="fa fa-spinner fa-spin"
														id="headerspinner"
														style="display: none; font-size: 24px; color: white;"></i>
													<span class="nirvana-summary-value" id="hrs">&nbsp;
														<i class="fa fa-spinner fa-spin" id="headerspinner8"
														style="font-size: 24px"></i>
												</h3>
											</center>
										</div>

										<div class="box-body">
											<div>
												<table class="table table-bordered table-hover"
													id="windowsAllDetails1" style="width: 100%">
													<col style="width: 22%">
													<col style="width: 4%">
													<col style="width: 4%">
													<col style="width: 4%">

													<thead>
														<tr>
															<th>MESSAGE</th>
															<th>Log Sources</th>
															<th>Magnitude</th>
															<th>COUNT</th>
														</tr>
													</thead>
												</table>
											</div>
										</div>
									</div>
								</div>

								<!-- 	<div class="col-md-6" style="padding-right: 0%;">
									<div class="row">
										<div class="col-md-12">
											<div class="nirvana-card-color card">
												<div class="card-body">
													<h4 class="card-title">Threat by Regions</h4>
													<div id="audience-map" class="vector-map"></div>

												</div>
											</div>
										</div>
									</div>
									<div class="row">
										<div class="col-md-12">
											<div class="nirvana-card-color card"
												style="max-height: 178%;">
												<div class="card-block">
													<br>
													<h4 class="card-title">Threat By Regions</h4>

												</div>
												<div class="nirvana-card-color card-footer">
													<div class="example customeTable" id="map"
														style="overflow-y: auto; height: 136%;"></div>
												</div>
											</div>
										</div>

									</div>
								</div>
 -->


							</div>








						</div>
						<div class="tab-pane" id="tabs-2" role="tabpanel">




							<div>



								<div class="row" style="width: 102%; margin-left: 0%;">
									<span style="font-size: 20px; font-weight: bold;">Total
										Alert Count</span>&nbsp; <span id="alert_count_data"
										style="font-size: 20px; font-weight: bold; color: #c6332a;"></span><i
										class="fa fa-spinner fa-spin" id="headerspinner9"
										style="font-size: 24px"></i>
								</div>

								<br>
								<div class="row" style="width: 102%;" id="alert_data_div"></div>
								<i class="fa fa-spinner fa-spin" id="headerspinnerrrrrrr"
									style="font-size: 24px; position: absolute; top: 52%; left: 50%;"></i>
								<br>
								<div class="row" style="width: 102%;">
									<button type="button" class="pull-right btn btn-primary"
										style="margin-left: auto;" onclick="load_more_click();">Load
										More</button>
								</div>

								<div class="row" style="width: 102%;" hidden>
									<input type="hidden" id="rule" name="rule" value="${rule_val}">
									<input type="hidden" id="ip_add" name="ip_add"
										value="${ip_val}">
									<div class="col-md-12">
										<div class="card">
											<div class="card-header">
												<center>
													<h3 class="card-title" id="detailsHead"></h3>
												</center>
											</div>
										</div>
									</div>
								</div>


								<div class="modal fade bs-example-modal-lg modal-default1111"
									id="modal-viewRule" tabindex="-1" role="dialog"
									aria-labelledby="myLargeModalLabel" aria-hidden="true"
									style="margin-left: 5%">
									<div class="modal-dialog" style="width: 180%;">
										<div class="modal-content"
											style="width: 120%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -20%">
											<div class="modal-header" style="background-color: #337AB7;">
												<button type="button" class="close" data-dismiss="modal"
													aria-label="Close"
													style="margin-right: -60%; margin-top: -6%">
													<span aria-hidden="true">&times;</span>
												</button>
												<h4 class="modal-title" id="myLargeModalLabel"
													style="margin-right: 45%">Details</h4>

											</div>
											<div class="modal-body" style="width: fit-content;">
												<table class="table table1 table-striped">

													<tr>

														<td class="text-wrap width-100" style="border-top: none"><b
															style="color: white;">ID :</b><font size="small"
															color='#DCDCDC'> <span id="id"></span></font></td>



													</tr>
													<tr></tr>
													<tr>

														<td class="text-wrap width-100" style="border-top: none"><b
															style="color: white;">Name :</b><font size="small"
															color="#DCDCDC"> <span id="name"></span></font></td>


													</tr>
													<tr></tr>
													<tr>

														<td class="text-wrap width-100" style="border-top: none"><b
															style="color: white;">Data Source : </b><font
															size="small" color='#DCDCDC'> <span
																id="datasource"></span></font></td>

													</tr>
													<tr></tr>
													<tr>


														<td class="text-wrap width-100" style="border-top: none"><b
															style="color: white;"> Platforms : </b><font size="small"
															color='#DCDCDC'> <span id="platform"></span></font></td>


													</tr>
													<tr></tr>
													<tr>
														<td class="text-wrap width-100" style="border-top: none"><b
															style="color: white;">Detection :</b> <font size="small"
															color='#DCDCDC'> <span id="detection"></span></font></td>



													</tr>
													<tr></tr>
													<tr>
														<td class="text-wrap width-100" style="border-top: none"><b
															style="color: white;">Defense Bypassed :</b> <font
															size="small" color='#DCDCDC'> <span id="defension"></span></font></td>



													</tr>
													<tr>



													</tr>
													<tr>
														<td class="text-wrap width-100" style="border-top: none"><b
															style="color: white;">Tactic :</b><font size="small"
															color="gray"> <span id='#DCDCDC'></span></font></td>
													</tr>
													<tr></tr>
													<tr>
														<td class="text-wrap width-100" style="border-top: none"><b
															style="color: white">Description :</b> <font size="small"
															color='#DCDCDC'> <span id="description"></span></font></td>



													</tr>
												</table>


												<br>
											</div>
										</div>
									</div>
								</div>
								<div class="modal fade bs-example-modal-lg modal-default1111"
									id="editUser" tabindex="-1" role="dialog"
									aria-labelledby="myLargeModalLabel" aria-hidden="true"
									style="margin-left: 5%">
									<div class="modal-dialog" style="width: 180%;">
										<div class="modal-content"
											style="width: 150%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -35%">
											<div class="modal-header" style="background-color: #337AB7;">
												<button type="button" class="close" data-dismiss="modal"
													aria-label="Close"
													style="margin-right: -58%; margin-top: -4%">
													<span aria-hidden="true">&times;</span>
												</button>
												<h4 class="modal-title" id="myLargeModalLabel"
													style="margin-right: 40%">Action Details</h4>

											</div>
											<div class="modal-body" style="width: fit-content;">
												<input type="hidden" name="srhidden" id="srhidden" /> <input
													type="hidden" name="iphidden" id="iphidden" /> <input
													type="hidden" name="ip_addresshidden1"
													id="ip_addresshidden1" /> <input type="hidden"
													name="eventNamehidden" id="eventNamehidden" /> <input
													type="hidden" name="ip_addresshidden" id="ip_addresshidden" />
												<input type="hidden" name="eventNamehidden"
													id="eventNamehidden" /> <input type="hidden"
													name="sriphidden" id="sriphidden" /> <input type="hidden"
													name="porthidden" id="porthidden" /> <input type="hidden"
													name="sriphidden" id="sriphidden" /> <input type="hidden"
													name="protocolhidden" id="protocolhidden" /> <input
													type="hidden" name="event_msghidden" id="event_msghidden" />
												<input type="hidden" name="event_threathidden"
													id="event_threathidden" /> <input type="hidden"
													name="paramhidden" id="paramhidden" /> <input
													type="hidden" name="valuehidden" id="valuehidden" /> <input
													type="hidden" name="srporthidden" id="srporthidden" /> <input
													type="hidden" name="destiphidden" id="destiphidden" /> <input
													type="hidden" name="destporthidden" id="destporthidden" />

												<!--<form action="">-->
												<div class="row">
													<table class="table table1 table-striped"
														style="width: 200%; border: 1px solid gray;">
														<tr style="color: white; background-color: #484848">
															<td><h6 style="margin-top: 0; margin-bottom: 0">Event
																	Parameter</h6></td>
														</tr>
														<tr style="color: white">

															<td><b>Destination :</b> <span id="ip_address"></span></td>
														</tr>
														<tr style="color: white">
															<td style="border-top: none"><b> Source : </b><span
																id="srcip"></span></td>
														</tr>
														<tr style="color: white">
															<td style="border-top: none"><b> Threat : </b><span
																id="event_threat"></span></td>
														</tr>
														<!-- 												<tr> -->
														<!-- 													<td><b> Message : </b><span id="event_msg"></span></td> -->
														<!-- 												</tr> -->


													</table>
												</div>
												<br>
												<div class="row">
													<!-- 											<div class="col-md-10"> -->
													<!-- 										 margin-top: -40%; margin-left: 120%	 margin-top: -85%; margin-left: 150% -->
													<table class="table table1 table-striped"
														style="width: 130%; border: 1px solid gray;">
														<thead
															style="display: inline-block; width: 100%; background-color: #484848;">
															<tr style="color: white;">
																<td style="font-size: 18px"><label for="event_name">Actions</label>
																</td>
																<td>

																	<div id="eventNameDiv" class="form-group"
																		style="width: 110%; height: 35px; color: white; border: solid transparent;">

																		<select id="eventName" tabindex="2"
																			onchange="JavaScript:showactionName5()"
																			class="form-control" class="form-group"
																			multiple="multiple"
																			style="margin-left: 5%; width: 80%; height: 35px; color: white; border: solid transparent;"
																			data-toogle="tooltip" name="eventName">
																			<!-- 																	<option value="">Please Select</option> -->
																		</select>
																	</div>
																</td>
																<td></td>
																<td></td>
																<td></td>
																<td></td>
																<td><input type="submit" class="btn btn-primary"
																	id="add-btn" name="add-btn" style="margin-top: -40%;"
																	value="Add"></td>


															</tr>
														</thead>
														<tbody
															style="height: 80px; display: inline-block; width: 100%; overflow: auto;">
															<tr style="color: white;">
																<td><span id="s1" style="font-size: 14px"></span> <!-- 															<td></td> -->
																	<!-- 															<td></td> -->
															</tr>
														</tbody>
													</table>
													<br>

													<!-- 													margin-top: -20%; margin-left: 140% -->
													<!-- 												<div class="row"> -->
													<table class="table table1 table-striped"
														style="width: 200%; border: 1px solid gray;">
														<thead style="display: inline-block; width: 100%;">
															<tr style="color: white">
																<td style="border: 0px"><label
																	for="event_ipaddress">Apply For</label></td>
																<td style="border: 0px">
																	<div id="event_ipaddressDiv" class="form-group"
																		style="width: 120%;; height: 35px; color: white; border: solid transparent;">
																		<select class="form-group"
																			style="width: 120%;; height: 35px; color: white; border: solid transparent;"
																			class="form-control" multiple="multiple"
																			id="eventipaddress" name="eventipaddress"
																			data-toggle="tooltip">
																			<!-- 													<option value="">Please Select</option> -->
																		</select>
																	</div>


																</td>
																<td style="border: 0px"></td>
																<td style="border: 0px">
																	<!-- margin-left: 80%; margin-top: -25%-->
																	<div style="margin-left: 30%; margin-top: 80%">
																		<input type="submit" class="btn btn-primary m-t-10"
																			id="submitupdate-btn" name="submitupdate-btn"
																			value="Submit">&nbsp;&nbsp;

																	</div>
																</td>
																<!-- 														<td style="border: 0px"></td> -->
																<!-- 														<td style="border: 0px"></td> -->
																<td style="border: 0px"></td>
																<!-- 														</td> -->
																<td style="border: 0px"></td>
																<td style="border: 0px">
																	<div style="margin-left: 20%; margin-top: 280%">
																		<span id="spinnertest" style="display: none;">
																			<i class="fa fa-refresh fa-spin fa-2x"></i> <!-- 														<img -->

																		</span>
																	</div>
																</td>
															</tr>
														</thead>


													</table>

													<br>

													<div class="col-md-2"></div>
												</div>
											</div>

										</div>
										<div class="modal fade" id="modal-viewRule">
											<div class="modal-dialog modal-lg">
												<div class="modal-content"
													style="width: 50%; align-content: center">
													<div class="modal-header"
														style="color: white !important; background-color: #3c8dbc;">

														<h4 class="modal-title" id="antivirusstatus">View
															Message</h4>
													</div>
													<div class="modal-body" style="overflow-y: scroll;">

														<table class="table table1 table-striped">

															<tr>
																<td><b>Message :</b> <span id="msg"></span></td>


															</tr>
														</table>


														<br>
													</div>
												</div>
											</div>

										</div>
									</div>
								</div>




								<div class="modal fade bs-example-modal-lg modal-default1111"
									id="showplaybook" tabindex="-1" role="dialog"
									aria-labelledby="myLargeModalLabel" aria-hidden="true"
									style="margin-left: 5%">
									<div class="modal-dialog" style="width: 180%;">
										<div class="modal-content"
											style="width: 150%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -35%">
											<div class="modal-header" style="">
												<button type="button" class="close" data-dismiss="modal"
													aria-label="Close"
													style="margin-right: -58%; margin-top: -4%">
													<span aria-hidden="true">&times;</span>
												</button>
												<h4 class="modal-title" id="myLargeModalLabel"
													style="margin-right: 40%">Playbook</h4>

											</div>
											<div class="modal-body" style="overflow-y: scroll;">


												<div class="container">
													<div class="row">



														<div class="card card-margin">
															<div class="card-header no-border">
																<h4 class="card-title">
																	<span id="Playbook_name" style="font-size: 15px;"></span>
																</h4>
															</div>
															<div class="card-body pt-0">
																<div class="widget-49">
																	<div class="widget-49-title-wrapper">
																		<span id="Playbook_Description"
																			style="font-size: 15px;"></span> <br> <br>
																		<div class="row">
																			<label class="p1" for="Publisher"></label>
																			<div id="assign_task_toDiv"></div>
																		</div>
																		<div class="row">
																			<span>Steps To Follow</span>
																		</div>
																		<br>
																		<div id="playbook_steps"></div>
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




								<div class="modal fade bs-example-modal-lg modal-default1111"
									id="addplaybookvalue" tabindex="-1" role="dialog"
									aria-labelledby="myLargeModalLabel" aria-hidden="true"
									style="margin-left: 5%">
									<div class="modal-dialog" style="width: 180%;">
										<div class="modal-content"
											style="width: 150%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -35%">
											<div class="modal-header" style="">
												<button type="button" class="close" data-dismiss="modal"
													aria-label="Close"
													style="margin-right: -58%; margin-top: -4%">
													<span aria-hidden="true">&times;</span>
												</button>
												<h4 class="modal-title" id="myLargeModalLabel"
													style="margin-right: 40%">Add Playbook</h4>

											</div>
											<div class="modal-body" style="overflow-y: scroll;"
												id="addplaybookvalue_div"></div>

										</div>
									</div>
								</div>


								<div class="modal fade bs-example-modal-lg modal-default1111"
									id="All_playbooks" tabindex="-1" role="dialog"
									aria-labelledby="myLargeModalLabel" aria-hidden="true"
									style="margin-left: 5%">
									<div class="modal-dialog" style="width: 180%;">
										<div class="modal-content"
											style="width: 150%; background-color: #191c24; margin-left: -35%;">
											<div class="modal-header" style="">
												<button type="button" class="close" data-dismiss="modal"
													aria-label="Close"
													style="margin-right: -58%; margin-top: -4%">
													<span aria-hidden="true">&times;</span>
												</button>
												<h4 class="modal-title" id="myLargeModalLabel"
													style="margin-right: 40%">Available Playbooks</h4>

											</div>
											<div class="modal-body">
												<div class="row">
													<div class="col-sm-12 mb-3">
														<input type="text" id="myFilter" class="form-control"
															onkeyup="myFunction()"
															placeholder="Search for playbook..">
													</div>
												</div>
												<div id="playbook_all_show_div"></div>
											</div>

										</div>
									</div>
								</div>



								<div class="modal fade bs-example-modal-lg modal-default1111"
									id="SmartAction" tabindex="-1" role="dialog"
									aria-labelledby="myLargeModalLabel" aria-hidden="true"
									style="margin-left: 5%">
									<div class="modal-dialog" style="width: 180%;">
										<div class="modal-content"
											style="width: 189%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -55%">
											<div class="modal-header" style="">
												<button type="button" class="close" data-dismiss="modal"
													aria-label="Close"
													style="margin-right: -102%; margin-top: -1%">
													<span aria-hidden="true">&times;</span>
												</button>
												<h4 class="modal-title" id="myLargeModalLabel"
													style="margin-right: 89%">Smart Action</h4>

											</div>

											<div class="modal-body" style="overflow-y: scroll;">
												<!--  // -->
												<div class="row">
													<div class="col-md-4 grid-margin stretch-card" id="card15">
														<div class="card">
															<div class="card-body">
																<h4 class="card-title" style="margin-left: -28%;">Raise
																	Ticket</h4>
																<hr>
																<div class="box-body">
																	<!-- <hr>
										<h3>Add Item To List</h3>									
										<hr> -->
																	<span
																		style="font-size: 15px; font-weight: bold; color: #f75037de;">Assign
																		To : </span><br> <br>

																	<div style="">

																		<select id="actiontype" name="actiontype"
																			class="form-control"
																			style="border: 1px solid #f8f9fa;"
																			data-toogle="tooltip">

																			<option value="P0c">P0c</option>
																			<option value="PayalS">PayalS</option>
																			<option value="Snehal">Snehal</option>
																		</select>
																	</div>
																	<br> <span
																		style="font-size: 15px; font-weight: bold; color: #f75037de;">Time
																		: </span><br> <br>
																	<div class="input-group date" style="width: 100%">
																		<input placeholder="Time" id="startTime" type="text"
																			class="form-control timepicker12" name="startTime"
																			value="00:00" style="width: 100px;">
																	</div>
																	<br> <br> <label for="description">Description</label>

																	<textarea name='smartaction_Dis' class='form-control'
																		placeholder="Smartaction  Description.........."
																		id='smartaction_Dis'
																		style="height: 100px; width: 100%;"></textarea>

																	<br> <br> <input type="button"
																		class="btn btn-primary m-t-10" id="submitdevice2"
																		name="submitdevice2" value="Raise Ticket">&nbsp;&nbsp;
																	<input type="button" class="btn btn-primary m-t-10"
																		id="resetid" name="resetid" value="Cancel">
																</div>
															</div>
														</div>
													</div>
													<div class="col-md-4 grid-margin stretch-card" id="card121"></div>
												</div>
											</div>
										</div>
									</div>
								</div>

								<!-- //	 -->
								<div class="modal fade bs-example-modal-lg modal-default1111"
									id="Addcase" tabindex="-1" role="dialog"
									aria-labelledby="myLargeModalLabel" aria-hidden="true"
									style="margin-left: 5%">
									<div class="modal-dialog" style="width: 180%;">
										<div class="modal-content"
											style="width: 150%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -35%">
											<div class="modal-header" style="background-color: #335476;">
												<button type="button" class="close" data-dismiss="modal"
													aria-label="Close"
													style="margin-right: -102%; margin-top: -4%">
													<span aria-hidden="true">&times;</span>
												</button>
												<h4 class="modal-title" id="myLargeModalLabel"
													style="margin-right: 45%">Add Case</h4>

											</div>
											<div class="modal-body" style="overflow-y: scroll;">

												<div class="row">

													<div class="col-md-12">

														<div class="form-group">
															<label for="case_Name">Name</label>
															<div class="form-group">
																<input type='text' name='case_Name' class='form-control'
																	placeholder="Enter  Name" id='case_Name'>

															</div>
														</div>

													</div>
												</div>
												<div class="row">

													<div class="col-md-6">
														<label for="cars">Priority:</label>&nbsp;&nbsp;&nbsp; <br>
														<select name="cars" id="case_priority"
															style="width: 101%; height: 59%; margin-top: 0%;">
															<option value="1">level - 1</option>
															<option value="2">level - 2</option>
															<option value="3">level - 3</option>
															<option value="4">level - 4</option>
															<option value="5">level - 5</option>

														</select>
													</div>


													<div class="col-md-6">
														<label for="case_Name_duetime">Due Date:</label><input
															type="text" class="form-control" placeholder="date...."
															id="case_Name_duetime" name="case_Name_duetime">
													</div>
												</div>
												<div class="row">
													<div class="col-md-12">

														<label for="case_summery" style="margin-top: 2%;">Summary:</label>
														<input type="text" class="form-control"
															placeholder="summary..." id="case_summery"
															name="case_summery">
													</div>
												</div>
												<br>
												<div class="row">
													<input type="submit" class="btn btn-primary"
														id="Submit_case" name="Submit_case" value="submit"
														style="margin-left: 46%;">
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<!-- main-panel ends -->
				</div>
				<!-- content-wrapper ends -->
				<!-- partial:partials/_footer.jsp -->

				<!-- 					<div> -->

				<!-- 					</div> -->
				<!-- partial -->

				<!-- page-body-wrapper ends -->

			</div>
		</div>
	</div>
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />

	<script
		src="<%=request.getContextPath()%>/static/assets/js/SecurityDashboard.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<!-- datepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap-timepicker1.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	
	<script src="https://code.highcharts.com/highcharts.js"></script>
	
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
		
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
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