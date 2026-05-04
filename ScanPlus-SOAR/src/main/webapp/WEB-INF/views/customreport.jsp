<%@ page contentType="text/html; charset=UTF-8"%>

<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SIEM</title>
<!-- plugins:css -->
<!-- endinject -->
<!-- Plugin css for this page -->
<!-- Bootstrap 3.3.7 -->



<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap-timepicker.min.css"
	type="text/css" />
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css"> --%>
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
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
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<!-- Font Awesome Icons -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">
.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5%;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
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
.dark-mo










































































































































.custom-file-la










































































































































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
.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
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
/* .datetimepicker th span.glyphicon { */
/* 	pointer-events: none color: white; */
/* } */
.glyphicon-arrow-left:after {
	content: '<'; //
	font-size: 55px;
	color: white;
}

.glyphicon-arrow-right:after {
	content: '>'; //
	font-size: 55px;
	color: white;
}

.glyphicon-remove-circle {
	/*     background: white;
    border-radius: 200px;
    font-size: 12px;
    padding: 5px; */
	text: "clear";
}
/* .glyphicon-remove-circle:after */
/* { */
/*  color: white; */
/* } */
/* .glyphicon-remove-circle */
/* { */
/*  color: white; */
/* } */
label










































































































































:not










































































































































(
.form-check-label










































































































































)
:not










































































































































(
.custom-file-label










































































































































)
{
font-size










































































































































0
.75rem










































































































































!
important










































































































































;
}
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.datetimepicker table tr td.day:hover {
	background: #2b1111
}

.datetimepicker thead tr:first-child th:hover, .datetimepicker tfoot th:hover
	{
	background: #2b1111;
}

.datetimepicker table tr td span:hover {
	background: #2b1111;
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

.btn-group {
	height: 36px;
}

.nirvana-summary-title {
	font-size: 12px;
}

.nirvana-summary-value {
	font-size: 30px;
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
	background-color: rgb(21 37 48/ 93%) !important;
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

























 

























#6c757d45


















































;
}
/* body{
  background:#eee;
}

.bgWhite{
  background:white;
  box-shadow:0px 3px 6px 0px #cacaca;
}

.title{
  font-weight:600;
  margin-top:20px;
  font-size:24px
}

.customBtn{
  border-radius:0px;
  padding:10px;
}

form input{
  display:inline-block;
  width:50px;
  height:50px;
  text-align:center;
} */
/* .card:hover{

    transform: scale(1.01) translateY(-20px);
  box-shadow: 0 10px 20px rgba(0,0,0,.12), 0 4px 8px rgba(0,0,0,.06);
  transition: 0.5s;
} */
.dark-mode .dropdown-menu {
	background-color: #1e1e2f;
	color: #fff;
}

.dark-mode .btn-default:focus, .dark-mode .btn-default:hover {
	color: #dee2e6;
	border-color: #1e1e2f;
	background-color: #1e1e2f;
}

.dark-mode .custom-control-label::before, .dark-mode .custom-file-label,
	.dark-mode .custom-file-label::after, .dark-mode .custom-select,
	.dark-mode .form-control:not (.form-control-navbar ):not (.form-control-sidebar
	 ), .dark-mode .input-group-text {
	background-color: #343a40;
	color: #fff;
	background-color: #1e1e2f;
}

.textsizeweight5 {
	font-size: 105%;
	font-weight: 100;
}

.texttonewline {
	display: block;
	max-width: 79%;
	word-wrap: break-word;
	width: fit-content;
	border-radius: 15px;
}

.dark-mode .custom-control-label::before, .dark-mode .custom-file-label,
	.dark-mode .custom-file-label::after, .dark-mode .custom-select,
	.dark-mode .form-control:not (.form-control-navbar ):not (.form-control-sidebar
	 ), .dark-mode .input-group-text {
	background-color: #1e1e2f;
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
	<div class="nirvana-content-bg-color container-scroller"
		style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />



			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: 35%">
					<div id="severityreport">
						<div class="row">
							<div class="col-md-5" style="width: 100%; margin-left: -10%;">
								<div id="aliasloading">
									<div class="col-md-8" style="left: 1%"></div>

								</div>


							</div>

							<div class="col-md-5" style="width: 20%; margin-left: -33%;">
								<div class="nirvana-card-color card" style="width: 106%;">

									<div class="card-header">
										<center>
											<h3 class="card-title">Custom Report</h3>
										</center>
									</div>
									<div class="card-body">
										<div class="row">
                                         

											<!-- 	<div class="col-md-6"> -->
											<!-- 	-- -->
											<div class="btn-group">
												<button class="btn dropdown-toggle" data-toggle="dropdown"
													aria-expanded="false" id="buttonselect">
													<a href="#"><span class="nirvana-summary-value"
														style="color: #71aaf1cc; font-size: 16px; margin-left: -3%; font-weight: bold;">Last
															30 Minutes </span></a>
												</button>
												<ul class="dropdown-menu"
													aria-labelledby="dropdownCenterBtn"
													style="background-color: #1e1e2f;">
													<li><a class="dropdown-item" href="#"><span
															class="nirvana-summary-value"
															style="color: #71aaf1cc; font-size: 16px;"
															onclick="Date6()">Last 30 Minutes</span></a></li>

													<li><a class="dropdown-item" href="#"><span
															class="nirvana-summary-value"
															style="color: #71aaf1cc; font-size: 16px;"
															onclick="Date5()">Last 24 Hours</span></a></li>

													<li><a class="dropdown-item" href="#"><span
															class="nirvana-summary-value"
															style="color: #71aaf1cc; font-size: 16px;"
															onclick="Date4()">Last 7 Days</span></a></li>

													<li><a class="dropdown-item" href="#"><span
															class="nirvana-summary-value"
															style="color: #71aaf1cc; font-size: 16px;"
															onclick="Date3()">Last 30 Days</span></a></li>

													<li><a class="dropdown-item" href="#"><span
															class="nirvana-summary-value"
															style="color: #71aaf1cc; font-size: 16px;"
															onclick="Date2()">Last 1 Year</span></a></li>

													<li><a class="dropdown-item" href="#"
														onclick="Date1()"><span class="nirvana-summary-value"
															style="color: #71aaf1cc; font-size: 16px;">Custom Range</span></a></li>
												</ul>

											</div>

											<br> <br> <br>
											<!-- 	-- -->
											<!-- 	</div> -->

										</div>

									<!-- 	<div class="row" id="fromdatetodate"
											style="background-color: #20223c;"> -->
											<div class="row" id="fromdatetodate">
											

											<div class="col-md-6">
												<label>From Date</label> <input type="text" readonly="true"
													class="form-control pull-right" autocomplete="off"
													name="FromDate" id="FromDate" data-toggle="tooltip"
													placeholder="Please Select From Date"
													style="background-color: #1e1e2f;">
											</div>
											<br>

											<div class="col-md-6">
												<label>To Date</label>
												<div class="input-group date">

													<input type="text" readonly="true"
														class="form-control pull-right" autocomplete="off"
														name="ToDate" id="ToDate" data-toggle="tooltip"
														placeholder="Please Select To Date"
														style="background-color: #1e1e2f;">
												</div>
												<br>
											</div>
										</div>
										<br>
										<!-- <div class="row"
											style="background: #20223c; width: 105%; padding: 2%;"> -->
											<div class="row" style="width: 105%;padding: 2%;margin-top: -5%;">
											<label>Add Filter</label><a onclick="filter()"><span></span>&nbsp;&nbsp;<i
												class="fa fa-plus-square" aria-hidden="true"></i></a> <font
												style="font-size: 13px; color: white;"><b>
													<div id="Condition_Data_Div"></div> <!-- <br><br> -->

											</b> </font>



										</div>
										<div>

											<center>
												<input type="submit" class="btn btn-primary m-t-10"
													id="submit2" name="submit" value="Submit"
													style="margin-top: 5%;"> <input type="submit"
													class="btn btn-primary m-t-10" id="SAVE" name="SAVE"
													value="Save" style="margin-top: 5%;"><input
													type="reset" class="btn btn-primary m-t-10" id="rst45"
													onclick="Javascript:resetData();" name="rst45"
													value="Clear" style="margin-top: 5%;margin-left: 1%;">
											</center>

										</div>

										<!-- </q>
 -->
										<div class="modal fade bs-example-modal-lg modal-default1111"
											id="modalsave20" tabindex="-1" role="dialog"
											aria-labelledby="myLargeModalLabel" aria-hidden="true"
											style="margin-left: 5%">
											<div class="modal-dialog" style="width: 180%;">
												<div class="nirvana-card-color modal-content"
													style="width: 90%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -20%">
													<div class="modal-header"
														style="background-color: #337AB7;">
														<button type="button" class="close" data-dismiss="modal"
															aria-label="Close"
															style="margin-right: -3%; margin-top: -6%;">
															<span aria-hidden="true">&times;</span>
														</button>
														<!-- <h4 class="modal-title" id="myLargeModalLabel5"
																	style="margin-right: 45%">IP</h4> -->

													</div>
													<div class="modal-body">
														<div class="row">

															<div class="col-md-6">
																<label for="Alias">Alias</label>
																<div id="alias" class="form-group">
																	<input type='text' name='iinputt' class='form-control'
																		id='iinputt'
																		style="width: 213%; background-color: #1e1e2f;">
																</div>
																<br>
															</div>

														</div>



														<div class="row">
															<center>
																<input type="button" class="btn btn-primary"
																	id="submit_save10" name="submit_save10" value="Submit"
																	tabindex="9" style="margin-left: 252%;">
															</center>
														</div>

													</div>
												</div>
											</div>
										</div>










										<!-- 	-- -->
										<div class="modal fade bs-example-modal-lg modal-default1111"
											id="modalfilter" tabindex="-1" role="dialog"
											aria-labelledby="myLargeModalLabel" aria-hidden="true"
											style="margin-left: 5%;">
											<div class="modal-dialog" style="width: 180%;">
												<div class="nirvana-content-bg-color modal-content"
													style="width: 189%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -55%;">
													<div class="modal-header" style="">
														<button type="button" class="close" data-dismiss="modal"
															aria-label="Close"
															style="margin-right: -58%; margin-top: -2%;">
															<span aria-hidden="true">&times;</span>
														</button>
														<h4 class="modal-title" id="myLargeModalLabel"
															style="margin-right: 42%">Select Your Filter</h4>

													</div>

													<div class="modal-body">

														<div class="row">
															<div class="col-md-6 grid-margin stretch-card"
																id="card15">
																<div class="nirvana-card-color card"
																	style="max-height: 331px;">
																	<div class="card-body">
																		<!-- 	<h4 class="card-title" style="margin-left: -28%;">Filter</h4><hr> -->
																		<div class="box-body"
																			style="overflow-y: auto; height: 104%;">

																			<label style="margin-left: 1%;">Filter</label>

																			<table class="table"width: 100%;display:block;>
																				<!--  <tr>
									       <th> device_all_syslogs</th>
									       
									 </tr> -->
																				<tr>
																					<td id="l_level" data-toggle="tooltip" onclick="l_level();">l_level</td>
																				</tr>
																				<tr>
																					<td onclick="l_datasource();">l_datasource</td>
																				</tr>


																				<!-- 																				<tr> -->
																				<!-- 																					<td onclick="l_date();">l_date</td> -->
																				<!-- 																				</tr> -->


																				<tr>
																					<td onclick="l_destination_ip();">l_destination_ip</td>
																				</tr>
																				<tr>
																					<td onclick="l_destination_port();">l_destination_port</td>
																				</tr>
																				<tr>
																					<td onclick="l_facility();" id="l_facility">l_facility</td>
																				</tr>
																				<tr>
																					<td onclick="ip_address();">ip_address</td>
																				</tr>
																				<tr>
																					<td onclick="l_msg();">l_msg</td>
																				</tr>
																				<tr>
																					<td onclick="l_param();">l_param</td>
																				</tr>
																				<tr>
																					<td onclick="l_protocol();">l_protocol</td>
																				</tr>
																				<tr>
																					<td onclick="l_rawmsg();">l_rawmsg</td>
																				</tr>
																				<tr>
																					<td onclick="l_severity();">l_severity</td>
																				</tr>
																				<tr>
																					<td onclick="l_source_ip();">l_source_ip</td>
																				</tr>
																				<tr>
																					<td onclick="l_source_port();">l_source_port</td>
																				</tr>
																				<tr>
																					<td onclick="l_subtype();">l_subtype</td>
																				</tr>
																				<tr>
																					<td onclick="l_threat();">l_threat</td>
																				</tr>


																				<!-- <tr>
																					<td onclick="l_time();">l_time</td>
																				</tr> -->


																				<tr>
																					<td onclick="l_type();">l_type</td>
																				</tr>
																				<tr>
																					<td onclick="l_value();">l_value</td>
																				</tr>


																				<!-- <tr>
																					<td onclick="r_time();">r_time</td>
																				</tr> -->



																			</table>


																		</div>
																	</div>
																</div>
															</div>

															<!-- 	-- -->
															<div class="col-md-6 grid-margin stretch-card"
																id="card15">
																<div class="nirvana-card-color card"
																	style="max-height: 331px;">
																	<div class="card-body">
																		<div class="box-body">
																			<div id="hideshowDiv" class="form-group">
																				<!-- -- -->
																				<input type='text' name='input2'
																					class='form-control' id='input2'
																					style="background-color: #20253c;">

																				<h6 id='exmpl'
																					style="margin-left: 1%; margin-top: 2%;">
																					Example : 0,1,5-9</h6>
																				<h6 id='exmpl2'
																					style="margin-left: 1%; margin-top: 2%;">
																					Example : 80,443,8080-9000</h6>
																				<!-- -- -->

																				<div class="form-group" id="l_msg1">
																					<select id="operator" class="form-control"
																						style="background-color: #20253c;"
																						data-toogle="tooltip" name="operator">
																						<option value="-1" selected disabled hidden>Select
																							Source Type</option>
																						<option value="==">is equal to</option>
																						<option value="=">contains</option>
																						<option value="!=">not contains</option>
																					</select>
																				</div>
																				<div id="val2">
																					<textarea type="text" id="value" name="value"
																						rows="7" cols="50" class="form-control"
																						placeholder="Enter Value"
																						style="background-color: #20253c;"></textarea>
																				</div>
																				<!-- -- -->
																				<div class="row" id="Fromto">

																					<div class="col-md-6">
																						<label id="label4">From Date</label> <input
																							type="text" readonly="true"
																							class="form-control pull-right"
																							autocomplete="off" name="FromDate" id="FromDate0"
																							data-toggle="tooltip"
																							placeholder="Please Select From Date">
																					</div>
																					<br>

																					<div class="col-md-6">
																						<label id="label5">To Date</label>
																						<div class="input-group date">

																							<input type="text" readonly="true"
																								class="form-control pull-right"
																								autocomplete="off" name="ToDate" id="ToDate0"
																								data-toggle="tooltip"
																								placeholder="Please Select To Date">
																						</div>
																						<br>
																					</div>
																				</div>

																				<!-- -- -->
																				<div class="row" style="display: none" id="timediv">
																					<div class="col-md-6">
																						<label class="" style="">From Interval
																							Time: (HH:MM)</label> <input placeholder="Time"
																							id="timepickerfrom1" type="text"
																							class="form-control timepicker12"
																							name="timepickerfrom" value="00:05" style="">

																					</div>
																					<div class="col-md-6">
																						<label class="" style="">To Interval Time:
																							(HH:MM)</label><input placeholder="Time"
																							id="timepickerto1" type="text"
																							class="form-control timepicker12"
																							name="timepickerto" value="00:05"
																							style="MARGIN-TOP: 7%;">

																					</div>


																				</div>
																				<!-- -- -->



																				<!-- ---- -->
																				<div id="ip">

																					<label>Select</label><a onclick="Select()">&nbsp;&nbsp;<span><i
																							class="fa fa-plus-circle" aria-hidden="true"></i></span></a>
																					<font style="font-size: 13px; color: white;"><b>
																					</b> </font> <br> <br> <label>Range</label><a onclick="Range()"><span></span>&nbsp;&nbsp;<i
																						class="fa fa-plus-square" aria-hidden="true"></i></a>
																					<font style="font-size: 13px; color: white;"><b>
																					</b> </font> <br> <br> <label for="escMail">Custom
																					</label><a onclick="custom7()"><span></span>&nbsp;&nbsp;<i
																						class="fa fa-plus-square" aria-hidden="true"></i></a>
																					<font style="font-size: 13px; color: white;"><b>
																					</b> </font> <input type="text" id="esc_mail"
																						class="form-control" name="esc_mail"
																						data-toogle="tooltip"
																						style="width: 100%; background-color: #20253c;"><br>
																					<label for="escMail">Data :</label><br>
																					<textarea type="text" id="valuett" name="valuett"
																						rows="4" cols="50" class="form-control"
																						oninput='digitValidate(this)'
																						style="background-color: #20253c;"></textarea>
																				</div>
																			</div>
																		</div>

																		<!-- ---- -->


																	</div>
																</div>
															</div>
														</div>
													</div>
													<br> <br> <br>
													<!-- 	-- -->
													<center>
														<input type="submit" class="btn btn-primary m-t-10"
															id="submit-filter" name="submit" value="Add Filter"
															style="margin-left: 1%; margin-top: -7%;""> <input
															type="reset" class="btn btn-primary m-t-10" id="resetbtn"
															onclick="Javascript:resetData();" name="reset"
															value="Clear" style="margin-top: -7%; width: 9%;">
													</center>



													<!-- <div style="margin-top: 2%;">
														<span id="addFields2"><i class="fa fa-plus-circle"
															aria-hidden="true" style="margin-left: 74%;"></i></span>
													</div> -->

													<!-- ---- -->

													<!-- // -->



													<div
														class="modal fade bs-example-modal-lg modal-default1111"
														id="modal-Select" tabindex="-1" role="dialog"
														aria-labelledby="myLargeModalLabel" aria-hidden="true"
														style="margin-left: 5%">
														<div class="modal-dialog" style="width: 180%;">
															<div class="nirvana-card-color modal-content"
																style="width: 90%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -20%">
																<div class="modal-header"
																	style="background-color: #337AB7;">

																	<h4 class="modal-title" id="myLargeModalLabel"
																		style="margin-right: 45%">IP</h4>
																	<button type="button" class="close" aria-label="Close"
																		style="margin-right: -3%; margin-top: -6%;"
																		onclick="ipmodalhide();">
																		<span aria-hidden="true">&times;</span>
																	</button>

																</div>
																<div class="modal-body">
																	<div class="row">

																		<div class="col-md-6">
																			<label for="branch_name">Branch Name</label>
																			<div id="branch_nameDiv" class="form-group">
																				<select class="form-control" id="branch_name"
																					name="branch_name"
																					style="color: white; background-color: #2A3038;"
																					multiple="multiple"
																					onchange="JavaScript:showDeviceName5(this.value)"
																					data-toggle="tooltip">
																				</select>
																			</div>
																			<br>
																		</div>
																		<div class="col-md-6">
																			<label for="device_ip">Device IP</label>
																			<div id="device_ipDiv" class="form-group">
																				<select class="form-control" id="device_ip"
																					name="device_ip"
																					style="color: white; background-color: #2A3038;"
																					multiple="multiple" data-toggle="tooltip">
																				</select>
																			</div>

																		</div>

																	</div>



																	<div class="row">
																		<center>
																			<input type="button" class="btn btn-primary"
																				id="submit_customrange"
																				onclick="submit_customrange();"
																				name="submit_customrange" value="Submit"
																				tabindex="9" style="margin-left: 252%;">
																		</center>
																	</div>

																</div>
															</div>
														</div>
													</div>


													<!-- ----- -->








													<!-- ------- -->
													<div
														class="modal fade bs-example-modal-lg modal-default1111"
														id="modal-Range" tabindex="-1" role="dialog"
														aria-labelledby="myLargeModalLabel" aria-hidden="true"
														style="margin-left: 5%">
														<div class="modal-dialog" style="width: 180%;">
															<div class="nirvana-card-color modal-content"
																style="width: 90%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -20%">
																<div class="modal-header"
																	style="background-color: #337AB7;">

																	<h4 class="modal-title" id="myLargeModalLabel"
																		style="margin-right: 45%">Range</h4>
																	<button type="button" class="close" aria-label="Close"
																		style="margin-right: -3%; margin-top: -6%;"
																		onclick="rangemodalhide()">
																		<span aria-hidden="true">&times;</span>
																	</button>
																</div>
																<div class="modal-body" style="">

																	<div class="row">
																		<div class="col-md-6" style="padding: 0;">
																			<label>IP</label><br>
																			<!-- --- -->

																			<input type="text" oninput='digitValidate(this)'
																				id="Ip1" maxlength=3
																				style="display: inline-block; padding: 0px; width: 46px; height: 33px; text-align: center; background-color: white;">
																			<input type="text" oninput='digitValidate(this)'
																				id="Ip2" maxlength=3
																				style="display: inline-block; padding: 0px; width: 46px; height: 33px; text-align: center; background-color: white;">
																			<input type="text" oninput='digitValidate(this)'
																				id="Ip3" maxlength=3
																				style="display: inline-block; padding: 0px; width: 46px; height: 33px; text-align: center; background-color: white;">
																			<input type="text" oninput='digitValidate(this)'
																				id="Ip4" maxlength=3
																				style="display: inline-block; padding: 0px; width: 46px; height: 33px; text-align: center; background-color: white;">


																			<!-- 	--- -->
																			<br>
																		</div>
																		<div class="col-md-6">
																			<label>Subnet Mask</label> <br> <input
																				type="text" oninput='digitValidate(this)' id="Ip5"
																				maxlength=3
																				style="display: inline-block; padding: 0px; width: 46px; height: 33px; text-align: center; background-color: white;">
																			<input type="text" oninput='digitValidate(this)'
																				id="Ip6" maxlength=3
																				style="display: inline-block; padding: 0px; width: 46px; height: 33px; text-align: center; background-color: white;">
																			<input type="text" oninput='digitValidate(this)'
																				id="Ip7" maxlength=3
																				style="display: inline-block; padding: 0px; width: 46px; height: 33px; text-align: center; background-color: white;">
																			<input type="text" oninput='digitValidate(this)'
																				id="Ip8" maxlength=3
																				style="display: inline-block; padding: 0px; width: 44px; height: 33px; text-align: center; background-color: white;">


																		</div>
																	</div>



																	<div class="row">
																		<center>
																			<br> <br> <input type="button"
																				class="btn btn-primary" id="Range5"
																				onclick="Range5();" name="Range5" value="Submit"
																				tabindex="9"
																				style="margin-left: 252%; margin-top: -26%;">
																		</center>
																	</div>

																</div>
															</div>
														</div>
													</div>

													<!-- ------- -->

												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>




					<div id="logloading" style="display: none;">

						<div class="col-md-10" style="left: -21%">
							<div class="nirvana-card-color card">
								<div class="card-header">
									<center>
										<h3 class="card-title" id="table-container"></h3>
									</center>
								</div>


								<!--                                                                        <div class="box-header">
                                                                                                        <Center><h3 class="box-title"><b><font style="font-size:20px;color:#3c8dbc;"> Windows Event Summary</font></b></h3></Center>
                                                                                                    </div>-->
								<div class="card-body">
									<div>
										<table class="table table-bordered table-striped" id="Listing"
											style="width: 100%;">

											<thead>
												<tr>

													<!--                                             <th>SR NO</th> -->
													<th>IP ADDRESS</th>
													<th>DATASOURCE</th>
													<th>DATE</th>
													<th>DESTINATION IP</th>
													<th>DESTINATION PORT</th>
													<th>FACILITY</th>
													<th>LEVEL</th>
													<th>MSG</th>
													<th>PARAM</th>
													<th>PROTOCOL</th>
													<th>RAW MSG</th>
													<th>SEVERITY</th>
													<th>SOURCE IP</th>

													<th>SOURCE PORT</th>
													<th>SUBTYPE</th>
													<th>THREAT</th>
													<th>TIME</th>
													<th>TYPE</th>
													<th>VALUE</th>
													<th>RTIME</th>







												</tr>
											</thead>
											<tbody>
											</tbody>
										</table>
									</div>
									<div id="loading">
										<center>
											<img
												src="<%=request.getContextPath()%>/static/assets/images/LOGO-01.gif"
												alt="" height="40px" />
										</center>
									</div>
									<!--                  <div id="loading"><center><i class="fa fa-spinner fa-spin" style="font-size:48px;color:#3c8dbc"></i></center></div>-->

								</div>
							</div>


							<!-- Datatable End -->
						</div>

					</div>

				</div>
			</div>
		</div>
	</div>

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<script
		src="<%=request.getContextPath()%>/static/assets/js/AllEvent1.js"></script>


	<!-- Datepickeer -->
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

	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>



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
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
</body>
</html>