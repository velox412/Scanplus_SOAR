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
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">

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
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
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
<!-- <link rel="stylesheet"
	href="http://code.jquery.com/ui/1.12.1/themes/smoothness/jquery-ui.css"> -->

<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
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
	background: url('<%=request.getContextPath()%>/static/img/1.png') no-repeat center
		center;
	cursor: pointer;
}

tr.shown td:first-child {
	background: url('<%=request.getContextPath()%>/static/img/2.png') no-repeat center
		center;
}

tr.details td.details-control {
	background: url('<%=request.getContextPath()%>/static/img/2.png') no-repeat center
		center;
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

.disable-div22 {
	color: #fff;
	opacity: 0.4;
	pointer-events: none;
	cursor: not-allowed;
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
					<div>

						<div class="row" style="margin-left: 0%">

							<div class="col-md-12 grid-margin stretch-card">

								<div class="nirvana-card-color card">
									<div class="card-body">
										<h4 class="card-title">
											Event Summary for all Devices - <span
												class="nirvana-summary-value ">24 hrs</span><i
												class="fa fa-spinner fa-spin" id="headerspinner1"
												style="font-size: 24px"></i>
										</h4>
										<canvas id="areaChart1" width="400" height="110"></canvas>

									</div>
								</div>

							</div>
						</div>
						<div class="row" style="margin-left: 1%">


							<div class="col-sm-9">
								<!-- 	// -->
								<div class="btn-group" style="margin-left: -1%; margin-top: 0%;">
									<!-- 									<button class="btn" data-toggle="dropdown" -->
									<!-- 										aria-expanded="false"> -->
									<!-- 										<a href="#" onclick="get()"><span -->
									<!-- 											class="nirvana-summary-value" style='color: #71aaf1cc;'>Query -->
									<!-- 												Builder</span></a> -->
									<!-- 									</button> -->
									<!-- 									<ul class="dropdown-menu" aria-labelledby="dropdownCenterBtn"> -->
									<!-- 										<li><a class="dropdown-item" href="#" -->
									<!-- 											onclick="validateQueryBuilder()"><span -->
									<!-- 												class="nirvana-summary-value" style='color: #71aaf1cc;'>Query -->
									<!-- 													Builder </span></a></li> -->
									<!-- 										<li><a class="dropdown-item" href="#" -->
									<!-- 											onclick="validateRegularExpression()"><span -->
									<!-- 												class="nirvana-summary-value" style='color: #71aaf1cc;'>Regular -->
									<!-- 													Expression </span></a></li> -->
									<!-- 									</ul> -->
									<input type="hidden" name="ip_addresshidden"
										id="ip_addresshidden" /> <input type="text"
										class="searchBAr-color" name="Event" id="Event"
										style="font-size: small; width: 725px;" class="form-control"
										placeholder="Search" />


								</div>
							</div>
							<div class="col-sm-3">
								<!-- 		// -->

								<!-- <div class="col-md-4"> -->
								<!-- <div class="dropdown"
									style="margin-left: 101%; margin-top: -5%;">
									<br /> <a class="dropdown-toggle" data-toggle="dropdown"
										href="#"><span style='color: #71aaf1cc;'>Last 10 Minutes</span></a>
									<ul class="dropdown-menu" role="menu" id="datebox">
									
										<li><a href="#"><span style='color: #71aaf1cc;'>Last 30 Minutes</span></a></li>
										<li><a href="#"><span style='color: #71aaf1cc;'>Last 1 Hour</span></a></li>
										<li><a href="#"><span style='color: #71aaf1cc;'>Last 7 Days</span></a></li>
										<li><a href="#"><span style='color: #71aaf1cc;'>Last 30 Days</span></a></li>
									</ul>
								</div> -->

								<!-- <div class="input-prepend input-append" style="margin-left: 101%; margin-top: -4%;"> -->
								<!-- <div class="container" > -->

								<div class="btn-group" style="">
									<button class="btn dropdown-toggle" data-toggle="dropdown"
										aria-expanded="false">
										<a href="#"><span class="nirvana-summary-value"
											style='color: #71aaf1cc;' id="default-dropdown">Last
												10 Minutes</span></a>
									</button>
									<ul class="dropdown-menu" aria-labelledby="dropdownCenterBtn">
										<li><a class="dropdown-item" href="#"
											onclick='onclickfordropdwn("Last 10 Minutes");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													10 Minutes</span></a></li>
										<li><a class="dropdown-item" href="#"
											onclick='onclickfordropdwn("Last 30 Minutes");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													30 Minutes</span></a></li>
										<li><a class="dropdown-item" href="#"
											onclick='onclickfordropdwn("Last 1 Hour");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													1 Hour</span></a></li>
										<li><a class="dropdown-item" href="#"
											onclick='onclickfordropdwn("Last 7 Days");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													7 Days</span></a></li>
										<li><a class="dropdown-item" href="#"
											onclick='onclickfordropdwn("Last 30 Days");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													30 Days</span></a></li>
										<li><a class="dropdown-item" href="#"
											onclick='onclickfordropdwn("Last 6 Months");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													6 Months</span></a></li>
										<li><a class="dropdown-item" href="#"
											onclick='onclickfordropdwn("Last 1 year");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													1 year</span></a></li>
										<!-- 										<li><a class="dropdown-item" href="#" onclick="Date1()"><span -->
										<!-- 												class="nirvana-summary-value" style='color: #71aaf1cc;'>Custom_Range -->
										<!-- 													</span></a></li> -->



									</ul>

								</div>


								<button type="submit" class="btn btn-primary m-t-10"
									style="height: 63%; width: 27%;" id="submit-btn"
									name="submit-btn" value="Submit">
									Submit <i class="fa fa-spinner fa-spin" id="submitspinner"
										style="display: none;"></i>
								</button>


								<!-- // -->



								<div class="modal fade bs-example-modal-lg modal-default1111"
									id="modal-Procedure" tabindex="-1" role="dialog"
									aria-labelledby="myLargeModalLabel" aria-hidden="true"
									style="margin-left: 5%">
									<div class="modal-dialog" style="width: 180%;">
										<div class="nirvana-card-color modal-content"
											style="width: 90%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -20%">
											<div class="modal-header" style="background-color: #337AB7;">

												<h4 class="modal-title" id="myLargeModalLabel"
													style="margin-right: 45%">Custom Range</h4>

											</div>
											<div class="modal-body" style="width: fit-content;">

												<div class="row">
													<div class="col-md-6">
														<label>From Date</label>
														<div class="input-group date">

															<input type="text" readonly="true"
																class="form-control pull-right" autocomplete="off"
																name="FromDate" id="FromDate" data-toggle="tooltip"
																placeholder="Please Select From Date">
														</div>
														<br>
													</div>
													<div class="col-md-6">
														<label>To Date</label>
														<div class="input-group date">

															<input type="text" readonly="true"
																class="form-control pull-right" autocomplete="off"
																name="ToDate" id="ToDate" data-toggle="tooltip"
																placeholder="Please Select To Date">
														</div>
														<br>
													</div>
												</div>



												<div class="row">
													<center>
														<input type="button" class="btn btn-primary"
															id="submit_customrange" onclick="submit_customrange();"
															name="submit_customrange" value="Submit" tabindex="9">
													</center>
												</div>

											</div>
										</div>
									</div>
								</div>

								<!-- // -->

								<!-- <button type="button" class="btn btn-flat btn-lg"
									style="width: 12%; margin-left: 128%; margin-top: -14%;"
									data-toggle="dropdown" aria-haspopup="true" aria-expanded="true" id="dropdownMenu1">
																		onclick="VerticleOnclick();">
									<i class="fa fa-ellipsis-v fa-2x" style="color: #999999;"></i>
								</button> -->


								<div class="btn-group"
									style="margin-left: 128%; margin-top: -14%;">
									<button class="btn btn-flat btn-lg" type="button"
										id="dropdownMenu1" data-toggle="dropdown" aria-haspopup="true"
										aria-expanded="true">
										<i class="fa fa-ellipsis-v fa-2x" style="color: #999999;"></i>
									</button>
									<ul class="dropdown-menu" aria-labelledby="dropdownMenu1"
										style="padding: 4px; background-color: snow; position: absolute; transform: translate3d(-23px, 62px, 0px); left: -23px; will-change: transform;">


										<li style="padding: 4px;"><a href="#"
											onclick="onchangeSave();">&nbsp;<i class="fa fa-floppy-o"
												aria-hidden="true"></i>&nbsp;Save
										</a></li>
										<li style="padding: 4px;"><a href="#"
											onclick="onchangeLoad();"> &nbsp;<i class="fa fa-tasks"
												aria-hidden="true"></i>&nbsp;Load
										</a></li>
									</ul>
								</div>



							</div>
							<!-- 	</div> -->

						</div>
						<br>

						<div class="nirvana-card-color card"
							style="width: 99%; margin-left: 1%;" id="tohideonloadid">
							<div class="card-header" id="detailsHead">
								<center>
									<h3 class="card-title">
										Event Summary for all Devices : <span
											class="nirvana-summary-value" id="hrs"><i
											class="fa fa-spinner fa-spin" id="headerspinner"
											style="display: none; font-size: 24px"></i>
									</h3>
								</center>
							</div>
							<!-- 							<div class="box-body"> -->
							<!-- 								<div> -->
							<!-- 									<table class="table" style="margin-left: 1%"> -->
							<!-- 										<thead style="display: inline-block; width: 45%;">
<!-- 												<tr style="color: white;"> -->

							<!-- 													<td style="border: none;"><B style="font-size: 16px;">Filter:</B></td> -->
							<!-- 													<td style="border: none;"> -->
							<!-- 														<div id="typeDiv" style="height: 36px; width: 150px;"> -->
							<!-- 															<select id="type" tabindex="1" class="form-control" -->
							<!-- 																data-toogle="tooltip" name="type" style="height: 41px;"> -->
							<!-- 																<option value="-1">Select Type</option> -->
							<!-- 															</select> -->
							<!-- 														</div> -->
							<!-- 													</td> -->
							<!-- 													<td style="border: none;"></td> -->
							<!-- 													<td style="border: none;"></td> -->

							<!-- 													<td style="border: none;"> -->
							<!-- 														<div id="subTypeDiv" -->
							<!-- 															style="border: solid transparent; height: 40px; width: 155px;"> -->
							<!-- 															<select id="subType" tabindex="2" class="form-control" -->
							<!-- 																style="border: 1px solid #6c757d; height: 36px" -->
							<!-- 																data-toogle="tooltip" name="subType" multipe="multiple"> -->
							<!-- 																<option value="-1">Select Sub-Type</option> -->
							<!-- 															</select> -->
							<!-- 													</td> -->
							<!-- 													<td style="border: none;"></td> -->
							<!-- 													<td style="border: none;"><input type="button" -->
							<!-- 														class="btn btn-primary m-t-10" id="applyfilter" -->
							<!-- 														name="applyfilter" value="Submit" tabindex="9"></td> -->
							<!-- 												</tr> -->

							<!-- 											</thead> -->

							<!-- 									</table> -->

							<!-- 								</div> -->



							<!-- 							</div> -->


							<div class="box-body">
								<i class="fa fa-spinner fa-spin" id="loaderrrr"
									style="font-size: 47px; position: absolute; left: 51%; top: 46%; display: none;"></i>
								<div>
									<table class="table table-bordered table-hover"
										id="windowsAllDetails1" style="width: 100%">

										<col style="width: 5%">
										<col style="width: 5%">
										<col style="width: 5%">
										<col style="width: 5%">
										<col style="width: 5%">
										<col style="width: 5%">
										<col style="width: 5%">
										<col style="width: 5%">
										<!-- 																<col style="width: 5%;> -->
										<col style="width: 5%">
										<thead>
											<tr>
												<!-- 												    <th>Details</th> -->
												<th></th>
												<th>DATE & TIME</th>
												<th>Log Source</th>
												<th>Magnitude</th>
												<th>Device Type</th>
												<th>Branch Name</th>
												<!-- 								<th>Data Source</th>  -->
												<th>Source IP</th>
												<th>Source Ports</th>
												<th>Destination IP</th>
												<th>Destination port</th>
												<th>Rule</th>
												<th>PARAM</th>
												<th>VALUE</th>
												<th>COUNT</th>
												<th>MESSAGE</th>
												<!--<th>Action</th> -->

											</tr>
										</thead>
									</table>

								</div>
								<div class="row" style="width: 8%;">

									<button id="loadmore" type="button"
										class="pull-right btn btn-primary"
										style="display: none; margin-left: 562%; margin-top: -33%; margin-bottom: 3px;"
										onclick="load_more_();">
										<span>Load More</span>

										<!-- 										<span id="headerspinnerload_more"><i -->
										<!-- 											class="fa fa-spinner fa-spin" -->
										<!-- 											style="font-size: 24px"></i></span> -->

									</button>
									
										<button id="loadmoreOQQ" type="button"
										class="pull-right btn btn-primary"
										style="display: none; margin-left: 562%; margin-top: -33%; margin-bottom: 3px;"
										onclick="load_moreQUERY_();">
										<span>Load More</span>

										<!-- 										<span id="headerspinnerload_more"><i -->
										<!-- 											class="fa fa-spinner fa-spin" -->
										<!-- 											style="font-size: 24px"></i></span> -->

									</button>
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
										aria-label="Close" style="margin-right: -60%; margin-top: -6%">
										<span class="nirvana-summary-value" aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 45%">Details</h4>

								</div>
								<div class="modal-body" style="width: fit-content;">
									<table class="table table1 table-striped">

										<tr>

											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">ID :</b><font size="small"
												color='#DCDCDC'> <span class="nirvana-summary-value"
													id="id"></span></font></td>



										</tr>
										<tr></tr>
										<tr>

											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">Name :</b><font size="small"
												color="#DCDCDC"> <span class="nirvana-summary-value"
													id="name"></span></font></td>


										</tr>
										<tr></tr>
										<tr>

											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">Data Source : </b><font size="small"
												color='#DCDCDC'> <span class="nirvana-summary-value"
													id="datasource"></span></font></td>

										</tr>
										<tr></tr>
										<tr>


											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;"> Platforms : </b><font size="small"
												color='#DCDCDC'> <span class="nirvana-summary-value"
													id="platform"></span></font></td>


										</tr>
										<tr></tr>
										<tr>
											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">Detection :</b> <font size="small"
												color='#DCDCDC'> <span class="nirvana-summary-value"
													id="detection"></span></font></td>



										</tr>
										<tr></tr>
										<tr>
											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">Defense Bypassed :</b> <font
												size="small" color='#DCDCDC'> <span
													class="nirvana-summary-value" id="defension"></span></font></td>



										</tr>
										<tr>



										</tr>
										<tr>
											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">Tactic :</b><font size="small"
												color="gray"> <span class="nirvana-summary-value"
													id='#DCDCDC'></span></font></td>
										</tr>
										<tr></tr>
										<tr>
											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white">Description :</b> <font size="small"
												color='#DCDCDC'> <span class="nirvana-summary-value"
													id="description"></span></font></td>



										</tr>
									</table>


									<br>
								</div>
							</div>
						</div>
					</div>












					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="addaliasModel" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 10%">
						<div class="modal-dialog" style="width: 400%;">
							<div class="modal-content"
								style="width: 64%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -8%; margin-top: 18%;">
								<div class="modal-header"
									style="background-color: #337AB7; padding: 0.3rem 1rem">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -64%; margin-top: -3%">
										<span class="nirvana-summary-value" aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" style="margin-right: 42%"
										id="myLargeModalLabel">Add Alias</h4>

								</div>
								<div class="modal-body">

									<div class='row'>
										<div class="col-md-12">
											<label style="font-style: normal; font-size: 14px;">Querry</label>
											<input type="text" id="Querry" name="Querry"
												style="width: 100%" class="form-control" readonly>

										</div>
									</div>
									<br>
									<div class='row'>
										<div class="col-md-12">
											<label style="font-style: normal; font-size: 14px;">Add
												Alias</label> <input type="text" id="Alias" name="Alias"
												style="width: 100%" class="form-control">

										</div>
									</div>


									<br>
									<div class="row">
										<div class="col-md-12">
											<div class="col-md-2"></div>
											<div class="col-md-8" style="margin-left: 29%">
												<input type="button" class="btn btn-primary m-t-10"
													id="AddAlias" name="AddAlias" value="Add"
													onclick="AddAlias();">
											</div>
											<div class="col-md-2"></div>
										</div>
									</div>
									<br>
								</div>
							</div>
						</div>
					</div>

					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="LoadAliasModel" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 10%">
						<div class="modal-dialog" style="width: 400%;">
							<div class="modal-content"
								style="width: 64%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -8%; margin-top: 18%;">
								<div class="modal-header"
									style="background-color: #337AB7; padding: 0.3rem 1rem">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -64%; margin-top: -3%">
										<span class="nirvana-summary-value" aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" style="margin-right: 42%"
										id="myLargeModalLabel">Load Querry</h4>

								</div>
								<div class="modal-body">

									<div class="form-group">
										<label for="region">Select Alias</label>
										<div class="form-group" id="AliasDiv">
											<select class="form-control" id="Selectalias"
												name="Selectalias" style="height: 34px;">

											</select>
										</div>
									</div>
									<br>
									<div class="form-group">
										<label for="region">Querry</label>
										<div class="form-group" id="QuerryDiv">
											<input class="form-control" id="Selectquerry"
												name="Selectquerry" style="height: 34px;">


										</div>
									</div>


									<br>
									<div class="row">
										<div class="col-md-12">
											<div class="col-md-2"></div>
											<div class="col-md-8" style="margin-left: 29%">
												<input type="button" class="btn btn-primary m-t-10"
													id="OnclickGetQuerry" name="OnclickGetQuerry"
													value="Load Querry" onclick="OnclickGetQuerry();">
											</div>
											<div class="col-md-2"></div>
										</div>
									</div>
									<br>
								</div>
							</div>
						</div>
					</div>
















					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="actionTakenModel" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 400%;">
							<div class="modal-content"
								style="width: 150%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -40%; margin-top: -9%;">
								<div class="modal-header"
									style="background-color: #337AB7; padding: 0.3rem 1rem">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -102%; margin-top: -1%">
										<span aria-hidden="true">&times;</span>
									</button>				
									
									<h4 class="modal-title" style="margin-right: 35%"
										id="myLargeModalLabel">Taken Action Details</h4>

								</div>
								<div class="modal-body" style="width: fit-content;">

									<div class="row">
										<table class="table table1 table-striped">
											<!-- 												<tr style="color: white; background-color: #484848"> -->
											<!-- 													<td><h6 style="margin-top: 0; margin-bottom: 0">Event -->
											<!-- 															Parameter</h6></td> -->
											<!-- 	
																							</tr> -->

											<tr style="color: white">

												<td style="border-top: none"><b>Action Taken :</b> <span
													class="nirvana-summary-value" id="takenaction"></span></td>
											</tr>
											<tr style="color: white" id="srip1">
												<td style="border-top: none"><b> Source IP : </b><span
													class="nirvana-summary-value" id="event_srip"></span></td>
											</tr>
											<tr style="color: white" id="srport1">
												<td style="border-top: none"><b> Source Port: </b><span
													class="nirvana-summary-value" id="event_srport"></span></td>
											</tr>
											<tr style="color: white">

												<td style="border-top: none"><b>Event Date :</b> <span
													class="nirvana-summary-value" id="Date1"></span></td>
											</tr>
											<tr style="color: white">
												<td style="border-top: none"><b> Destination : </b><span
													class="nirvana-summary-value" id="ip_address1"></span></td>
											</tr>
											<tr style="color: white">
												<td style="border-top: none"><b> Param : </b><span
													class="nirvana-summary-value" id="event_param"></span></td>
											</tr>
											<tr style="color: white">
												<td style="border-top: none"><b> Threat : </b><span
													class="nirvana-summary-value" id="event_threat"></span></td>
											</tr>
											<tr style="color: white">
												<td style="border-top: none"><b> Value : </b><span
													class="nirvana-summary-value" id="event_value"
													class='text-wrap width-100'></span></td>
											</tr>

											<tr style="color: white">
												<td style="border-top: none"><b> Message : </b><span
													class="nirvana-summary-value" id="event_msg"
													class='text-wrap width-100'></span></td>
											</tr>
										</table>
									</div>
									<br>

								</div>

							</div>

						</div>
					</div>
					
					
					
<!-- 					//////////// actional -->


						<div class="modal fade bs-example-modal-lg modal-default1111"
							id="ActionableModal11" tabindex="-1" role="dialog"
							aria-labelledby="myLargeModalLabel" aria-hidden="true"
							style="margin-left: 5%">
							<div class="modal-dialog" style="width: 180%;">
								<div class="modal-content"
									style="width: 169%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -35%">
									<div class="modal-header" style="background-color: #335476;">
										<button type="button" class="close" data-dismiss="modal"
											aria-label="Close"
											style="margin-right: -102%; margin-top: -1%">
											<span aria-hidden="true">&times;</span>
										</button>
										<h4 class="modal-title" id="myLargeModalLabel"
											style="margin-right: 89%; text-align: center;">Actionable</h4>

									</div>

									<div class="modal-body" style="overflow-y: scroll; margin-right: -140%">
										
											

   					<div class="row">
						<div class="col-md-5 " style="width: 100%">
							<div class="nirvana-card-color card">

<!-- 								<div class="card-header"> -->
<!-- 									<center> -->
<!-- 										<h3 class="nirvana-summary-title">Actionable</h3> -->
<!-- 									</center> -->
<!-- 								</div> -->


								<div class="card-block"
									style="padding-top: 3%; padding-left: 3%; padding-right: 3%;">

									<div class="row">
										<input type="hidden" name="iphidden" id="iphidden" /> <input
											type="hidden" name="branchhidden45" id="branchhidden45" />
										<div class="col-md-6">

										<div class="form-group"> 
												<label for="type">Action :</label> <select id="Action"
													class="form-control"" onClick="getTypeAction(this.value)">
													<option value="">Please Select</option>
													<option value="Account Enrichment">Account Enrichment</option>
													<option value="Block Account">Block Account</option>
													<option value="Block Email">Block Email</option>
													<option value="Block File">Block File</option>
													<option value="Block Indicators">Block Indicators</option>
													<option value="Block IP">Block IP</option>
													<option value="Block URL">Block URL</option>
													<option value="Convert file hash to corresponding hashes">Convert file hash to corresponding hashes</option>
													<option value="CVE Enrichment">CVE Enrichment</option>
													<option value="Detonate File">Detonate File</option>
													<option value="Detonate URL">Detonate URL</option> 
													<option value="Domain Enrichment">Domain Enrichment</option>
													<option value="Email Address Enrichment">Email Address Enrichment</option>
													<option value="Endpoint Enrichment">Endpoint Enrichment</option>
													<option value="Entity Enrichment">Entity Enrichment</option>
													<option value="Extract Indicators From File">Extract Indicators From File</option>
													<option value="File Enrichment - File reputation">File Enrichment - File reputation</option>
													<option value="File Enrichment">File Enrichment</option>
													<option value="Get endpoint details">Get endpoint details</option>
													<option value="Get File Sample By Hash">Get File Sample By Hash</option>
													<option value="Get File Sample From Path">Get File Sample From Path</option>
													<option value="Get host forensics">Get host forensics</option> 
													<option value="Get Original Email">Get Original Email</option>
													<option value="IP Enrichment - External">IP Enrichment - External</option>
													<option value="IP Enrichment">IP Enrichment</option>
													<option value="IP Enrichment - Internal">IP Enrichment - Internal</option>
													<option value="Isolate Endpoint">Isolate Endpoint</option>
													<option value="Retrieve File from Endpoint">Retrieve File from Endpoint</option>
													<option value="Search And Delete Emails">Search And Delete Emails</option>
													<option value="Search Endpoint by CVE">Search Endpoint by CVE</option>
													<option value="Search Endpoints By Hash">Search Endpoints By Hash</option>
													<option value="Threat Hunting">Threat Hunting</option>
													<option value="Unisolate Endpoint">Unisolate Endpoint</option>
													<option value="URL Enrichment">URL Enrichment</option> 
												</select>
											</div>

										</div>

										<div class="col-md-6">
											<div class="form-group">
												<label for="Type">Type :</label>
												<div class="form-group">
													<input type='text' name='Type' class='form-control'
														id='type' placeholder="Enter Response " />
												</div>
											</div>
										</div>
										
										<div class="col-md-6" id="acntenc" style="display: none"> 
											<div class="form-group">
												<label for="uname">Account Enrich :</label>
												<div class="form-group">
													<input type='text' name='accountEnrichment' class='form-control'
														placeholder="Enter Account Enrichment" id='accountEnrichment'
														 />
												</div>
											</div> 
										</div> 
										
										<div class="col-md-6" id="username" style="display: none"> 
											<div class="form-group">
												<label for="uname">Username :</label>
												<div class="form-group">
													<input type='text' name='uname' class='form-control'
														placeholder="Enter user Name" id='username1'
														 />
												</div>
											</div> 
										</div> 
										
<!-- 										======================================== -->
										
										
										
										<div class="col-md-6" id="email" style="display: none"> 
											<div class="form-group">
												<label for="ename">Email :</label>
												<div class="form-group">
													<input type='text' name='Email' class='form-control'
														placeholder="Enter Email" id='Email'
														 />
												</div>
											</div> 
										</div> 
										
										<div class="col-md-6" id="fle" style="display: none"> 
											<div class="form-group">
												<label for="uname">Select File :</label>
												<div class="form-group">
													<input type='file' name='uname' class='form-control'
														 id='file'
														 />
												</div>
											</div> 
										</div> 
										
										<div class="col-md-6" id="bip" style="display: none"> 
											<div class="form-group">
												<label for="bip">IP :</label>
												<div class="form-group">
													<input type='text' name='ip' class='form-control'
														placeholder="Enter IP" id='BlockIp'
														 />
												</div>
											</div> 
										</div> 
										
										<div class="col-md-6" id="ulr" style="display: none"> 
											<div class="form-group">
												<label for="ulr">ULR :</label>
												<div class="form-group">
													<input type='text' name='ulr' class='form-control'
														placeholder="Enter URL" id='URL'
														 />
												</div>
											</div> 
										</div> 
										
										<div class="col-md-6" id="hfile" style="display: none"> 
											<div class="form-group">
												<label for="hfile">File :</label>
												<div class="form-group">
													<input type='file' name='fle' class='form-control'
														placeholder="Enter user Name" id='fle'
														 />
												</div>
											</div> 
										</div> 
										
										
										
										<div class="col-md-6" id="dfile" style="display: none"> 
											<div class="form-group">
												<label for="dfile">File :</label>
												<div class="form-group">
													<input type='file' name='dfile' class='form-control'
														id='dfle'
														 />
												</div>
											</div> 
										</div> 
										
										
										<div class="col-md-6" id="durl" style="display: none"> 
											<div class="form-group">
												<label for="durl">URL :</label>
												<div class="form-group">
													<input type='text' name='durl' class='form-control'
														placeholder="Enter url" id='Durl'
														 />
												</div>
											</div> 
										</div> 
										
										<div class="col-md-6" id="Ademail" style="display: none"> 
											<div class="form-group">
												<label for="Ademail">Email Address :</label>
												<div class="form-group">
													<input type='email' name='Ademail' class='form-control'
														placeholder="Enter Email Address" id='Addemail'
														 />
												</div>
											</div> 
										</div> 
										
										<div class="col-md-6" id="efile" style="display: none"> 
											<div class="form-group">
												<label for="efile">File :</label>
												<div class="form-group">
													<input type='file' name='efle' class='form-control'
														 id='efle'
														 />
												</div>
											</div> 
										</div> 
										 
										
										
										

									</div>
									
									
									
									

										</div>
					

									<div class="row" style="margin-left: -4%; margin-top: 3%;">
										<br> <br>
										<center>
											<input type="button" class="btn btn-primary m-t-10"
												id="submit-action" name="submit-action" value="Submit"
												tabindex="9"><i class="fa fa-spinner fa-spin"
												id="headerspinner" style="font-size: 24px; display: none;"></i></input>&nbsp;
											<input type="reset" class="btn btn-primary m-t-10"
												id="reset-action" name="reset-action" value="Reset"
												tabindex="10">
										</center>
									</div>
													
	</div>
													<br>



												</div>
												<div class="col-md-2"></div>
											</div>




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
										aria-label="Close" style="margin-right: -58%; margin-top: -4%">
										<span class="nirvana-summary-value" aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 40%">Action Details</h4>

								</div>
								<div class="modal-body" style="width: fit-content;">
									<input type="hidden" name="srhidden" id="srhidden" /> <input
										type="hidden" name="iphidden" id="iphidden" /> <input
										type="hidden" name="ip_addresshidden1" id="ip_addresshidden1" />
									<input type="hidden" name="eventNamehidden"
										id="eventNamehidden" /> <input type="hidden"
										name="ip_addresshidden" id="ip_addresshidden" /> <input
										type="hidden" name="eventNamehidden" id="eventNamehidden" />
									<input type="hidden" name="sriphidden" id="sriphidden" /> <input
										type="hidden" name="porthidden" id="porthidden" /> <input
										type="hidden" name="sriphidden" id="sriphidden" /> <input
										type="hidden" name="protocolhidden" id="protocolhidden" /> <input
										type="hidden" name="event_msghidden" id="event_msghidden" />
									<input type="hidden" name="event_threathidden"
										id="event_threathidden" /> <input type="hidden"
										name="paramhidden" id="paramhidden" /> <input type="hidden"
										name="valuehidden" id="valuehidden" /> <input type="hidden"
										name="srporthidden" id="srporthidden" /> <input type="hidden"
										name="destiphidden" id="destiphidden" /> <input type="hidden"
										name="destporthidden" id="destporthidden" />

									<!--<form action="">-->
									<div class="row">
										<table class="table table1 table-striped"
											style="width: 200%; border: 1px solid gray;">
											<tr style="color: white; background-color: #484848">
												<td><h6 style="margin-top: 0; margin-bottom: 0">Event
														Parameter</h6></td>
											</tr>
											<tr style="color: white">

												<td style="border-top: none"><b>Destination :</b> <span
													class="nirvana-summary-value" id="ip_address"></span></td>
											</tr>
											<tr style="color: white">
												<td style="border-top: none"><b> Source : </b><span
													class="nirvana-summary-value" id="srcip"></span></td>
											</tr>
											<tr style="color: white">
												<td style="border-top: none"><b> Threat : </b><span
													class="nirvana-summary-value" id="event_threat"></span></td>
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
													<td><span class="nirvana-summary-value" id="s1"
														style="font-size: 14px"></span> <!-- 															<td></td> -->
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
													<td style="border: 0px"><label for="event_ipaddress">Apply
															For</label></td>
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
															<span class="nirvana-summary-value" id="spinnertest"
																style="display: none;"> <i
																class="fa fa-refresh fa-spin fa-2x"></i> <!-- 														<img -->
																<%-- 												src="<%=request.getContextPath()%>/static/assets/images/LOGO-01.gif" --%>
																<!-- 												alt="" height="10px"/> -->
															</span>
														</div>
													</td>
												</tr>
											</thead>


										</table>
										<!-- 												</div> -->
										<br>
										<!-- 											<div class="row"> -->
										<!-- 												<div style="margin-left: 80%"> -->
										<!-- 													<input type="submit" class="btn btn-primary m-t-10" -->
										<!-- 														id="submitupdate-btn" name="submitupdate-btn" -->
										<!-- 														value="Submit">&nbsp;&nbsp; -->

										<!-- 												</div> -->
										<!-- 												<br> -->
										<!-- 											</div> -->
										<!-- 											</div> -->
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
													<td><b>Message :</b> <span
														class="nirvana-summary-value" id="msg"></span></td>


												</tr>
											</table>


											<br>
										</div>
									</div>
								</div>

							</div>
							
							
							
							
<!-- 			 actional modal				 -->

						
							
							
	<!-- 			 actional modal				 -->
													
							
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



	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
	<!-- <script src="http://code.jquery.com/jquery-1.8.2.min.js"></script> -->
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>
	<%-- <script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/popper.min.js"></script> --%>
	<!-- <script src="https://code.jquery.com/jquery-3.6.0.js"></script>
	<script src="https://code.jquery.com/ui/1.13.1/jquery-ui.js"></script> -->

	<script
		src="<%=request.getContextPath()%>/static/assets/js/QueryBuilder.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/geographdashboard.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<script src="https://code.highcharts.com/highcharts.js"></script>

	<%-- <script
		src="<%=request.getContextPath()%>/static/assets/js/QueryBuilder.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<script
		src="https://cdnjs.cloudflare.com/ajax/libs/date-fns/1.30.1/date_fns.js"></script>
	<script
		src="https://cdn.jsdelivr.net/npm/chartjs-adapter-date-fns/dist/chartjs-adapter-date-fns.bundle.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>

	<!-- inject:js -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>


	<!-- Datepickeer -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<!-- datepicker -->



	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>


	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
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
	<script
		src="<%=request.getContextPath()%>/static/fnFindCellRowIndexes.js"></script>
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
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