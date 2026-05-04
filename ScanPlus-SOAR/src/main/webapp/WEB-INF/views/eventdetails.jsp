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

/* div.dataTables_wrapper div.dataTables_paginate { */
/* 	margin-left: 20%; */
/* 	margin-top: 3%; */
/* } */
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
	border-right: 0xp solid #ffffff !important;
}

.nirvana-content-bg-color {
	background-color: #1e1e2f !important;
}

.nirvana-stick-to-top {
	/* border-top: 2px solid #3365f1 !important; */
	padding: 0px 0.75rem !important;
}

.card:hover {
	transform: scale(1.01) translateY(-20px);
	box-shadow: 0 10px 20px rgba(0, 0, 0, .12), 0 4px 8px rgba(0, 0, 0, .06);
	transition: 0.5s;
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
	margin-left: 40%;
	margin-top: 10%;
}
.swal2-modal .swal2-buttonswrapper .swal2-styled.swal2-confirm {
    font-weight: initial;
    margin-top: 32px;
    width: 170%;
    font-size: 80%;
    margin-left: -15px;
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
				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: -9%">


					<div>


						<div class="row" style="margin-left: 0%; width: 0%;">

<!-- 														<input type="submit" class="btn btn-primary" -->
<!-- 															id="Show_all_playbook" name="Show_all_playbook" -->
<!-- 															onclick="Show_all_playbook1()" style="margin-top: -40%;" -->
<!-- 															value="Show playbooks">&nbsp;&nbsp;&nbsp;  -->

							<input type="submit" class="btn btn-primary" id="Show_all_cases"
								name="Show_all_cases" onclick="Show_all_cases()" style=""
								value="Show Cases">

						</div>

						<br> <br>

						<div class="row" style="width: 102%; margin-left: 0%;">
							<span style="font-size: 20px; font-weight: bold;">Total
								Alert Count</span>&nbsp; <span id="alert_count_data"
								style="font-size: 20px; font-weight: bold; color: #c6332a;"></span><i
								class="fa fa-spinner fa-spin" id="headerspinner10"
								style="font-size: 24px"></i>
						</div>

						<br>
						<div class="row" style="width: 102%;" id="alert_data_div"></div>
						<i class="fa fa-spinner fa-spin" id="headerspinnerrrrrrrP"
							style="font-size: 24px; position: absolute; top: 62%; left: 50%;"></i>
						<br>
						<div class="row" style="width: 102%;">
							<button type="button" class="pull-right btn btn-primary"
								style="margin-left: auto;" onclick="load_more_click();">Load
								More</button>
						</div>

						<!-- --------- -->

						<div class="modal fade bs-example-modal-lg modal-default1111"
							id="modal-loginfomodal" tabindex="-1" role="dialog"
							aria-labelledby="myLargeModalLabel" aria-hidden="true"
							style="margin-left: 5%">
							<div class="modal-dialog" style="width: 180%;">
								<div class="modal-content"
									style="width: 120%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -20%">
									<div class="modal-header" style="background-color: #337AB7;">
										<button type="button" class="close" data-dismiss="modal"
											aria-label="Close"
											style="margin-right: -58%; margin-top: -4%">
											<span aria-hidden="true">&times;</span>
										</button>
										<h4 class="modal-title" id="myLargeModalLabel"
											style="margin-right: 45%">Details</h4>

									</div>
									<div class="modal-body" style="width: fit-content;">
										<table class="table table1 table-striped" style="width: 102%;">
											<tr>

												<td class="text-wrap width-100"><b
													style="color: white;">Log Source : </b><font size="small"
													color='#DCDCDC'> <span id="ip"></span></font></td>

											</tr>
											<tr></tr>
											<tr>

												<td class="text-wrap width-100"><b
													style="color: white;">Source IP: </b><font size="small"
													color='#DCDCDC'> <span id="sourceip"></span></font></td>

											</tr>
											<tr></tr>
											<tr>

												<td class="text-wrap width-100"><b
													style="color: white;">Destination Ip: </b><font
													size="small" color='#DCDCDC'> <span id="destionip"></span></font></td>

											</tr>
											<tr></tr>
											<tr>

												<td class="text-wrap width-100"><b
													style="color: white;">Parameter : </b><font size="small"
													color='#DCDCDC'> <span id="param"></span></font></td>

											</tr>
											<tr></tr>
											<tr>

												<td class="text-wrap width-100"><b
													style="color: white;">Device :</b><font size="small"
													color="#DCDCDC"> <span id="device"></span></font></td>


											</tr>
											<tr></tr>
											<tr>

												<td class="text-wrap width-100"><b
													style="color: white;">Branch : </b><font size="small"
													color='#DCDCDC'> <span id="branch"></span></font></td>

											</tr>
											<tr></tr>
											<tr>


												<td class="text-wrap width-100"><b
													style="color: white;"> Message : </b><font size="small"
													color='#DCDCDC'> <span id="msg"></span></font></td>


											</tr>
											<tr></tr>


											<tr>
												<td class="text-wrap width-100"><b
													style="color: white;">Rule :</b><font size="small"
													color="#DCDCDC"> <span id='rule'></span></font></td>
											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100"><b style="color: white">Level
														:</b> <font size="small" color='#DCDCDC'> <span
														id="Level"></span></font></td>



											</tr>
											<tr></tr>


											<tr>

												<td class="text-wrap width-100"><b
													style="color: white;">Value : </b><font size="small"
													color='#DCDCDC'> <span id="value"></span></font></td>

											</tr>
											<tr></tr>
											<tr>

												<td class="text-wrap width-100"><b
													style="color: white;">Count : </b><font size="small"
													color='#DCDCDC'> <span id="count"></span></font></td>

											</tr>
											<tr></tr>
											<!-- 											<tr> -->

											<!-- 												<td class="text-wrap width-100"><b -->
											<!-- 													style="color: white;">Sr_no : </b><font size="small" -->
											<!-- 													color='#DCDCDC'> <span id="Sr_no"></span></font></td> -->

											<!-- 											</tr> -->
											<!-- 											<tr></tr> -->


											<tr>

												<td class="text-wrap width-100"><b
													style="color: white;">Date: </b><font size="small"
													color='#DCDCDC'> <span id="date"></span></font></td>

											</tr>
											<tr></tr>
										</table>


										<br>
									</div>
								</div>
							</div>
						</div>



						<!-- ------ -->












						<div class="row" style="width: 102%;" hidden>
							<input type="hidden" id="rule" name="rule" value="${rule_val}">
							<input type="hidden" id="ip_add" name="ip_add" value="${ip_val}">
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


						<%-- <!-- <div class="row" id="ipwisedata" style="display: none">

							<div class="col-md-4 grid-margin stretch-card">
								<div class="card">
									<div class="card-header">
										<center>
											<h3 class="card-title" id="detailschartHead2"></h3>
										</center>
									</div>
									<div class="card-body">

										<table class="table table1 table-striped">

											<tr>

												<td class="text-wrap width-100"><b
													style="color: white;">Log Source :</b><font size="small"
													color="#DCDCDC"> <span id="ipaddress"></span></font></td>


											</tr>
											<tr></tr>
											<tr>

												<td class="text-wrap width-100"><b
													style="color: white;">Device Type : </b><font size="small"
													color='#DCDCDC'> <span id="device_type"></span></font></td>

											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100"><b style="color: white">Branch
														Name :</b> <font size="small" color='#DCDCDC'> <span
														id="branch_name"></span></font></td>



											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100"><b style="color: white">City
														:</b> <font size="small" color='#DCDCDC'> <span
														id="city"></span></font></td>



											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100"><b style="color: white">Region
														:</b> <font size="small" color='#DCDCDC'> <span
														id="region"></span></font></td>



											</tr>
											<tr></tr>
											<tr>
												<td class="text-wrap width-100"><b style="color: white">Customer
														Name :</b> <font size="small" color='#DCDCDC'> <span
														id="cust"></span></font></td>



											</tr>
											<tr></tr>

											<tr>
												<td class="text-wrap width-100"><b style="color: white">SubCustomer
														Name :</b> <font size="small" color='#DCDCDC'> <span
														id="subcust"></span></font></td>



											</tr>
											<tr></tr>
											<tr></tr>




										</table>
																			<h4 class="card-title">Event of Source IP</h4>
																													<canvas id="pieChartsourceip"  height="200"></canvas>

									</div>
								</div>
							</div>
														<div class="col-md-8 grid-margin stretch-card">
															<div class="card">
																<div class="card-header">
																	<center>
																		<h3 class="card-title" id="detailschartHead1"></h3>
																	</center>
																</div>
																<div class="card-body">
																										<h4 class="card-title">Event of Source IP</h4>
																										<canvas id="pieChartsourceip"></canvas>
																	style="height:100px"
																	<canvas id="lineChartsourceip" height=100></canvas>
																</div>
															</div>
														</div>
							<div class="col-md-8 grid-margin stretch-card">
								<div class="card">
									<div class="card-header">
										<center>
											<h3 class="card-title" id="detailschartHead1"></h3>
										</center>
									</div>
									<div class="card-body">
																			<h4 class="card-title">Event of Source IP</h4>
																			<canvas id="pieChartsourceip"></canvas>
										style="height:100px"
										<canvas id="lineChartsourceiphrs" height=100></canvas>
									</div>
								</div>
							</div>
						</div> -->
						<div class="row" style="width: 102%;" id="windowsAllDetailsdiv">
							<input type="hidden" id="rule" name="rule" value="${rule_val}">
							<input type="hidden" id="ip_add" name="ip_add" value="${ip_val}">
							<div class="col-md-12">
								<div class="card">
									<div class="card-header">
										<center>
											<h3 class="card-title" id="detailsHead"></h3>
										</center>
									</div>

									<div class="card-body">
										<div>
											<table class="table table-bordered table-hover"
												id="windowsAllDetails1" style="width: 100%">

												<thead style="color: white">
													<tr>
														<!-- 														<th></th> -->
														<!-- 														<th>DATE & TIME</th> -->
														<!-- 														<th>Log Source</th> -->
														<!-- 														<th>Magnitude</th> -->
														<!-- 														<th>Device Type</th> -->
														<!-- 														<th>Branch Name</th> -->
														<!-- 														<th>Source IP</th> -->
														<!-- 														<th>Destination</th> -->
														<!-- 														<th>Rule</th> -->
														<!-- 														<th>PARAM</th> -->
														<!-- 														<th>VALUE</th> -->
														<!-- 														<th>COUNT</th> -->
														<!-- 														<th>MESSAGE</th> -->
														<!-- 														<th>Action</th> -->

													</tr>

												</thead>
												<tbody>
												</tbody>

											</table>

										</div>
									</div>
								</div>
							</div>

						</div> --%>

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
													style="color: white;">Data Source : </b><font size="small"
													color='#DCDCDC'> <span id="datasource"></span></font></td>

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
											name="srporthidden" id="srporthidden" /> <input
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
																<span id="spinnertest" style="display: none;"> <i
																	class="fa fa-refresh fa-spin fa-2x"></i> <!-- 														<img -->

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
												<!--                                     <button type="button" class="close" data-dismiss="modal" -->
												<!--                                             aria-label="Close"> -->
												<!--                                         <span aria-hidden="true">&times;</span> -->
												<!--                                     </button> -->
												<h4 class="modal-title" id="antivirusstatus">View
													Message</h4>
											</div>
											<div class="modal-body" style="overflow-y: scroll;">
												<!--<div class="panel panel-primary">-->
												<!--<div class="panel-heading"><b>Add Device</b></div>-->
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
																<span id="Playbook_Description" style="font-size: 15px;"></span>
																<br> <br>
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






						<!-- <div class="modal fade"
							id="assign_task">
							<div class="modal-dialog" style="width: 180%;">
								<div class="modal-content"
									style="background-color: #191c24;">
									<div class="modal-header" style="">
										<h4 class="modal-title" id="myLargeModalLabel"
											style="margin-right: 40%">Assign task</h4>

									</div>
									<div class="modal-body"></div>

								</div>
							</div>
						</div> -->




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
													onkeyup="myFunction()" placeholder="Search for playbook..">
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
																	class="form-control" style="border: 1px solid #f8f9fa;"
																	data-toogle="tooltip">


																	<option value="PayalS">Analyst 1</option>
																	<option value="Snehal">Analyst 2</option>
																	<option value="PayalS">Analyst 3</option>
																	<option value="Snehal">Analyst 4</option>
																	<option value="PayalS">Analyst 5</option>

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
																id='smartaction_Dis' style="height: 100px; width: 100%;"></textarea>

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
									style="width: 150%; border: 2px solid #A9A9A9; background-color: #13152a; margin-left: -35%">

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

											<div class="col-md-12">

												<div class="form-group">
													<label for="sub_case_Name">Sub Case Name</label>
													<div class="form-group">
														<input type='text' name='sub_case_Name' class='form-control'
															placeholder="Enter Sub Case Name" id='sub_case_name'>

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

											<input type="submit" class="btn btn-primary" id="Submit_case"
												name="Submit_case" value="submit" style="margin-left: 46%;">

										</div>


									</div>

								</div>
							</div>
						</div>
						<!--   // -->
							<div class="modal fade bs-example-modal-lg modal-default1111"
						id="playbookdetails" tabindex="-1" role="dialog"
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
										style="margin-right: 45%">Playbook Details</h4>
								</div>
								<div class="modal-body" style="overflow-y: scroll;">
									<div class="row">
									<div class="col-md-3"><b>PlaybookName: </b> </div>
									<div class="col-md-9"><b><span><lable id="PlaybookName1"></lable></span></b> </div>
									</div><br>
                                    <div class="row">
                                    <div class="col-md-3"><b>Description: </b></div>
                                    <div class="col-md-9"> <b><span><lable
									id="Description1"></lable></span></b></div>
									</div><br>
									<div class="row">
									<div class="col-md-3"><b>Action: </b></div>
									<div class="col-md-9"> <b><span><lable
									id="Action1"></lable></span></b></div>
									</div><br>
                                    <div class="row">
                                    <div class="col-md-3"><b>Procedure: </b></div>
                                   <div class="col-md-9">  <b><span><lable
									id="Procedure1"></lable></span></b></div>
									</div><br>
									<div class="row">
									<div class="col-md-3"><b>Others: </b></div>
									<div class="col-md-9"> <b><span><lable
									id="Others1"></lable></span></b></div>
									</div>
								</div>

	                       <div class="row">
										<div class="col-md-5"></div>
										<div class="col-md-0">
											<button type="button" id="blockButton"
												class="btn btn-primary" style="margin-bottom: 5%;">Action</button>
										</div>
										<div class="col-md-5"></div>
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
		src="<%=request.getContextPath()%>/static/assets/js/eventdetails.js"></script>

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