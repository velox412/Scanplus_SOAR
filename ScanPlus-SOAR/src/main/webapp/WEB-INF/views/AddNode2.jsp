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
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap-timepicker.min.css"
	type="text/css" />





<!-- Date Time Picker -->
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.css">
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.min.css">

<!-- Daterange picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">


<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
	
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />	
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<!-- inject:css -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">

<!--  <link rel="stylesheet" -->
<!-- 	href="https://cdnjs.cloudflare.com/ajax/libs/jstree/3.2.1/themes/default/style.min.css" /> -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/jstree/dist/themes/default/style.css"
	type="text/css" />

<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">
.multiselect-container {
	/* 	width: 100%; */
	max-height: 200px;
	overflow-x: auto;
	overflow-y: auto;
}

.form-control {
	overflow: scroll;
}
/* div#forscroll{
overflow:scroll;
} */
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

.swal2-icon.swal2-success::after, .swal2-icon.swal2-success::before,
	.swal2-icon.swal2-success .fix {
	background: #191c24;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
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

.swal2-modal {
	border: 2px solid gray;
	margin-left: 48%;
	margin-top: 10%
}
</style>
<!-- endinject -->
<style type="text/css">
.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

h2.swal2-modal .swal2-title {
	color: #000000;
}

.swal2-modal .swal2-content {
	color: #000000;
}
 .btn-group { 
 	min-height:37px;
 }
</style>

<style>
#password+.mdi {
	cursor: pointer;
	pointer-events: all;
}

#cpassword+.mdi {
	cursor: pointer;
	pointer-events: all;
}

.card-title {
	float: none !important;
	text-align: center !important;
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.nirvana-summary-title {
	font-size: 20px;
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

.row {
	display: flex;
	flex-wrap: wrap;
	margin-right: -0.75rem;
	margin-left: -0.75rem;
	padding: 10px;
}

.card .card-body {
	padding: 0.75rem 0.5625rem;
}
</style>
<style>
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
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div
			class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: 35%">

					<div class="row">
						<div class="col-md-5 " style="width: 100%; margin-left: -75px;">

							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<h3 class="nirvana-summary-title" style="color: #e97531;">Add
											Device</h3>
									</center>
								</div>


								<div class="card-body">
									<!-- ------------------------steppperrr  start ------------ -->



									<!-- ------------------------step1  start ------------ -->
									<div id="step-1">
										<div class="row">
											<div class="col-md-12"
												style="border-bottom: 1px solid #b3b7bf !important;">
												<span style="font-weight: 800; font-size: 23px;">Step
													1 : </span><span style="font-size: 20px;">Log Source
													Extension</span>
											</div>
										</div>



										<div class="row" style="padding-bottom: 0%; padding-top: 0%;">
											<div class="card"
												style="background: #343656; width: 100%; padding: 1%;">
												<Span style="font-weight: 600;">Log Sources :</Span>
											</div>
										</div>

										<div class="row" style="padding-bottom: 0%; padding-top: 0%;">
											<div class="card"
												style="background: #20223c; width: 100%; padding: 2%;">

												<div class="row">
													<div class="col-xs-12" id="hideshowaddgroup2">

														<button class="btn" onclick="Addnewgroup1();"
															style="background-color: #20a534; margin-left: 7px; width: fit-content;">
															<a href="#" style="color: #fffffd;"><i
																class="fa fa-plus-square-o" aria-hidden="true"></i>New
																Group</a>
														</button>

													</div>
													<div class="col-md-12" style="display: none; padding: 0%;"
														id="hideshowaddgroup">
														<div class="row">
															<div class="col-md-5">
																<input type="text" id="group_name" style="width: 110%"
																	name="group_name" class="form-control"
																	placeholder="Add group name...">&nbsp;&nbsp;
															</div>
															<div class="col-md-7">
																<button class="btn" onclick="Addnewgroup();"
																	style="background-color: #20a534; margin-left: 7px; width: fit-content;">
																	<a href="#" style="color: #fffffd;"><i
																		class="fa fa-plus-square-o" aria-hidden="true"></i>Add</a>
																</button>

															</div>
														</div>
													</div>


												</div>

												<br>
												<div class="row">
													<div class="col-xs-12" id="container-albero">
														<div id="test"></div>
													</div>
												</div>
												<div id="fornoval" style="display: none;">
													<div class="row">
														<div class="col-md-12">
															<span id="fornoval2" style="color: red; display: none;">Please
																Select Log Sources</span>
														</div>
													</div>

												</div>
											</div>



										</div>



										<!-- <div class="row" style="padding-bottom: 0%; padding-top: 0%;">
											<div class="card"
												style="background: #343656; width: 100%; padding: 1%;">
												<Span style="font-weight: 600;">Time Stamp Options :</Span>
											</div>
										</div>

										<div class="row" style="padding-bottom: 0%; padding-top: 0%;">
											<div class="row"
												style="width: 100%; padding-bottom: 0%; padding-top: 0%;">
												<div class="col-md-12">
													<input type="radio" id="timestamp1" name="timestamp"
														value="Realtime">&nbsp;<label for="timestamp1">Real
														Time(Streaming)</label>
												</div>
											</div>
											<br>
											<div class="row"
												style="width: 100%; padding-bottom: 0%; padding-top: 0%;">
												<div class="col-md-12">
													<input type="radio" id="timestamp2" name="timestamp"
														value="Interval">&nbsp;<label for="timestamp2">Last
														Interval(Auto Refresh)</label>
												</div>
											</div>
											<br>
											<div class="row"
												style="width: 100%; padding-bottom: 0%; padding-top: 0%;">
												<div class="col-md-12">
													<input type="radio" id="timestamp3" name="timestamp"
														value="Recent">&nbsp;<label for="timestamp3">Recent</label>
												</div>
											</div>
											<br>
											<div class="row"
												style="width: 100%; padding-bottom: 0%; padding-top: 0%;">
												<div class="col-md-12">
													<input type="radio" id="timestamp4" name="timestamp"
														value="SpecificInterval">&nbsp;<label
														for="timestamp4">Specific Interval</label>
												</div>
											</div>

										</div>

										<div class="row"
											style="width: 100%; padding-bottom: 0%; padding-top: 0%; display: none;"
											id="starttimeendtimediv">
											<div class="col-md-6">
												<label>Start time</label>
												<div class="input-group date">

													<input type="text" readonly="true"
														class="form-control pull-right" autocomplete="off"
														name="FromDate" id="FromDate" data-toggle="tooltip"
														placeholder="Please Select Start time">
												</div>
												<br>
											</div>
											<div class="col-md-6">
												<label>End time</label>
												<div class="input-group date">

													<input type="text" readonly="true"
														class="form-control pull-right" autocomplete="off"
														name="ToDate" id="ToDate" data-toggle="tooltip"
														placeholder="Please Select End time">
												</div>

											</div>
										</div>
										<br>

										<div class="row"
											style="width: 100%; padding-bottom: 0%; padding-top: 0%;">

											<div class="row"
												style="width: 100%; padding-bottom: 0%; padding-top: 0%;">
												<div class="col-md-12">
													<input type="checkbox" id="checkbox1" name="checkbox1"
														value="Bike">&nbsp;<label for="checkbox1">
														Include in my quick searches</label>
												</div>
											</div>
											<div class="row"
												style="width: 100%; padding-bottom: 0%; padding-top: 0%;">
												<div class="col-md-12">
													<input type="checkbox" id="checkbox2" name="checkbox2"
														value="Car">&nbsp;<label for="checkbox2">Set
														as default</label>
												</div>
											</div>
											<div class="row"
												style="width: 100%; padding-bottom: 0%; padding-top: 0%;">
												<div class="col-md-12">
													<input type="checkbox" id="checkbox3" name="checkbox3"
														value="Boat">&nbsp;<label for="checkbox3">
														Share with Everyone</label>
												</div>
											</div>
											<div class="row"
												style="width: 100%; padding-bottom: 0%; padding-top: 0%;">
												<div class="col-md-12">
													<input type="checkbox" id="checkbox4" name="checkbox4"
														value="Boat">&nbsp;<label for="checkbox4">
														Include in my Dashboard</label>
												</div>
											</div>

										</div> -->
										<br>



										<div class="row">

											<div class="col-md-12" style="">
												<input type="submit"
													class="btn btn-primary m-t-10 pull-right" id="Add_Next1"
													onclick="Add_Next1()" name="Add_Next1" value="Next">&nbsp;&nbsp;

											</div>


										</div>
									</div>
									<!-- -------------end of step 1        >>>>>>>>>> -->


									<div id="step-2" style="display: none;">
										<div class="row">
											<div class="col-md-12"
												style="border-bottom: 1px solid #b3b7bf !important;">
												<span style="font-weight: 800; font-size: 23px;">Step
													2 : </span><span style="font-size: 20px;">Device Settings</span>
											</div>
										</div>

										<div class="row">

											<div class="col-md-6">

												<label for="deviceipupdate">Device IP</label> <input
													type="text" id="deviceip" name="deviceip"
													style="width: 100%" class="form-control"
													placeholder="Enter Device IP">

											</div>

										</div>


										<div class="row">

											<div class="col-md-6">
												<label for="criticalityupdate" style="width: 91%;">Criticality</label>
												<select id="criticality" name="criticality"
													class="form-control" style="margin-left: -1%; width: 101%;">
													<option value="-1">Please Select</option>
													<option value="high">High</option>
													<option value="low">Low</option>

												</select>
											</div>

											<div class="col-md-6">
												<div style="">
													<label for="assetupdate">Asset Type</label> <input
														type="text" id="asset" name="asset" class="form-control"
														placeholder="Asset Type"
														style="margin-left: 0%; width: 99%;">
												</div>
											</div>

										</div>


										<div class="row">
											<div class="col-md-6">
												<div style="">
													<label for="description">Description</label> <input
														type="text" id="description" name="description"
														class="form-control" placeholder="Description"
														style="height: 48px; width: 212%;">
												</div>
											</div>

										</div>


										<div class="row">

											<div class="col-md-6">
												<div style="">
													<label for="deviceipupdate">Device ID</label> <input
														type="text" id="deviceid_1" name="deviceid_1"
														class="form-control" placeholder="Enter Device ID">
												</div>
											</div>
											<div class="col-md-6">
												<label for="siteaddressupdate">Site Address</label> <input
													type="text" id="siteaddress" name="siteaddress"
													class="form-control" placeholder="Enter Site Address">
											</div>

										</div>
										<div class="row">
											<div class="col-md-6">
												<div style="">
													<label for="branch_name45nupdate">Branch Name</label>
													<div id="branch_Div45d" class="form-group" style="width: 103%;">
														<select class="form-control" id="branch_name45n"
															name="branch_name45n" multiple="multiple"
															data-toggle="tooltip">
														</select>
													</div>
													<br>
												</div>
											</div>
											<div class="col-md-6">
												<label for="regionnameupdate">Region Name</label> <br>
												<select id="regionname" name="regionname"
													class="form-control">
													<option value="-1">Please Select</option>
													<option value="east">East</option>
													<option value="west">West</option>
													<option value="north">North</option>
													<option value="south">South</option>
												</select>
											</div>

										</div>
										<div class="row" style="margin-top: -8%;">
											<div class="col-md-6">
												<div style="">
													<label for="cityupdate">City</label> <input type="text"
														id="city" name="city" class="form-control"
														placeholder="Enter City">
												</div>

											</div>
											<div class="col-md-6">
												<label for="pincodeupdate">Pin Code</label> <input
													type="number" id="pincode" name="pincode"
													class="form-control" placeholder="Enter Pin Code">
											</div>
										</div>
										<div class="row">
											<div class="col-md-6">
												<div>
													<label for="customerupdate">Customer</label> <input
														type="text" id="customer" name="customer"
														class="form-control" placeholder="Enter Customer Name">
												</div>
											</div>
											<div class="col-md-6">
												<label for="subcustomerupdate">Sub Customer</label> <input
													type="text" id="subcustomer" name="subcustomer"
													class="form-control" placeholder="Enter Sub Cutomer Name">
											</div>
										</div>

										<!-- <div class="row">
											<div class="col-md-6">
												<div style="">
													<label for="customerupdate">Tenant</label><select
														id="Tenant" name="Tenant" class="form-control">
														<option value="-1">Please Select</option>
														<option value="Tenant1">Tenant1</option>
														<option value="Tenant2">Tenant2</option>
														<option value="Tenant3">Tenant3</option>
														<option value="Tenant4">Tenant4</option>
													</select>
												</div>
											</div>

										</div> -->
										<br>
										<div class="row">

											<div class="col-md-12" style="">

												<input type="submit"
													class="btn btn-primary m-t-10 pull-left" id="Add_Pre2"
													onclick="Add_Pre2()" name="Add_Pre2" value="Previous">
												<input type="submit"
													class="btn btn-primary m-t-10 pull-right" id="Add_Next2"
													onclick="Add_Next2()" name="Add_Next2" value="Next">

											</div>


										</div>
									</div>

									<!-- 	>>>>>>>>>steep --2 ends-------- -->
									<div id="step-3" style="display: none;">
										<div class="row">
											<div class="col-md-12"
												style="border-bottom: 1px solid #b3b7bf !important;">
												<span style="font-weight: 800; font-size: 23px;">Step
													3 : </span><span style="font-size: 20px;">Source Type
													Settings</span>
											</div>
										</div>

										<div class="row">
											<div class="col-md-12">

												<label for="deviceidupdate">Source Type</label>

												<div id="forscroll">
													<select id="deviceid" name="deviceid" class="form-control"
														onchange="getDeviceType(this.value);">

													</select>
												</div>
											</div>
										</div>

										<div class="row">
											<div class="col-md-6">
												<label for="sevieritytype">Source SubType</label>
												<!--                                                                          <div  id="SetsevieritytypeOfSource" class="form-control" >  -->
												<div id="sourceSevierity">
													<select id="devicesubtype" name="devicesubtype"
														style="height: 35px; width: 212%; font-size: 13px; background-color: #2A3038; border-color: #6c757d00;"
														data-toogle="tooltip">
														<option value="-1">Please Select Device SubType</option>

													</select>
												</div>

											</div>
										</div>
										<div class="row">

											<div class="col-md-12" style="">

												<input type="submit"
													class="btn btn-primary m-t-10 pull-left" id="Add_Pre3"
													onclick="Add_Pre3()" name="Add_Pre3" value="Previous">
												<input type="submit"
													class="btn btn-primary m-t-10 pull-right" id="Add_Next3"
													onclick="Add_Next3()" name="Add_Next3" value="Next">

											</div>


										</div>
									</div>

									<!-- >>>>>>>>step-3 enddssssssssss -->

									<div id="step-4" style="display: none;">
										<div class="row">
											<div class="col-md-12"
												style="border-bottom: 1px solid #b3b7bf !important;">
												<span style="font-weight: 800; font-size: 23px;">Step
													4 : </span><span style="font-size: 20px;">Protocol
													Selection</span>
											</div>
										</div>
										<div class="row">
											<div class="col-md-12">

												<label for="deviceidupdate">Protocol:</label>

												<div id="forscroll">
													<select id="Protocol" name="Protocol" class="form-control"
														onchange="Protocol(this.value);">
														<option value="-1">Please Select Protocol</option>
														<option value="SysLog">SysLog</option>
														<option value="WMIC" disabled>WMIC</option>
														<option value="HTTP" disabled>HTTP</option>
														<option value="MySQL" disabled>MySQL</option>
														<option value="SNMP" disabled>SNMP</option>
														<option value="SMTP" disabled>SMTP</option>
														<option value="TCP/UDP" disabled>TCP/UDP</option>
														<option value="SMB" disabled>SMB</option>
														<option value="Oracle" disabled>Oracle</option>
														<option value="AMQP" disabled>AMQP</option>
													</select>
												</div>
											</div>
										</div>
										<div class="row">

											<div class="col-md-12" style="">

												<input type="submit"
													class="btn btn-primary m-t-10 pull-left" id="Add_Pre4"
													onclick="Add_Pre4()" name="Add_Pre4" value="Previous">
												<input type="submit"
													class="btn btn-primary m-t-10 pull-right" id="Add_Next4"
													onclick="Add_Next4()" name="Add_Next4" value="Next">

											</div>


										</div>
									</div>

									<!-- >>>>>>>>step-4 enddssssssssss -->


									<div id="step-5" style="display: none;">
										<div class="row">
											<div class="col-md-12"
												style="border-bottom: 1px solid #b3b7bf !important;">
												<span style="font-weight: 800; font-size: 23px;">Step
													5 : </span><span style="font-size: 20px;">Protocol
													Configuration</span>
											</div>
										</div>

										<div id="syslog">
											<div class="row">
												<div class="col-md-12">

													<span>Configure a new token for receiving data over
														syslog</span>
												</div>
											</div>

											<div class="row">

												<div class="col-md-6">
													<label for="deviceipupdate">Name</label> <input type="text"
														style="border: 1px solid #6c757d;" id="Syslog_name"
														name="Syslog_name" class="form-control"
														placeholder="Enter Name">
												</div>
												<div class="col-md-6">
													<label for="deviceipupdate">Source Ip</label> <input
														type="text" style="border: 1px solid #6c757d;"
														id="Syslog_sourceIp" name="Syslog_sourceIp"
														class="form-control" placeholder="Enter Souce Ip">
												</div>
											</div>


											<div class="row">
												<div class="col-md-12">
													<div style="">
														<label for="siteaddressupdate">Port</label> <input
															type="text" id="SysLog_port" style="width: 100%"
															name="SysLog_port" class="form-control"
															placeholder="Please Enter Port">
													</div>
												</div>


											</div>



											<div class="row">
												<div class="col-md-6">
													<div style="">
														<label for="siteaddressupdate">Version</label> <input
															type="text" id="SysLog_Version" style="width: 100%"
															name="SysLog_Version" class="form-control"
															placeholder="Please Enter Version">
													</div>
												</div>

											</div>



										</div>
										<!-- >>>>>>>>Syslog enddssssssssss -->

										<div id="WMIC">

											<div class="row">
												<div class="col-md-12">

													<span>Configure a new token for receiving data over
														WMIC</span>
												</div>
											</div>

											<div class="row">


												<label for="WMIC_name">Name</label> <input type="text"
													style="border: 1px solid #6c757d;" id="WMIC_name"
													name="WMIC_name" class="form-control"
													placeholder="Enter Name">


											</div>

											<div class="row">


												<label for="WMIC_Domain">Domain</label> <input type="text"
													id="WMIC_Domain" style="width: 100%" name="WMIC_Domain"
													class="form-control" placeholder="Please Enter Domain">




											</div>

											<div class="row">


												<label for="WMIC_AdminUser">Admin User</label> <input
													type="text" id="WMIC_AdminUser" style="width: 100%"
													name="WMIC_AdminUser" class="form-control"
													placeholder="Please Enter Admin User"> </select>


											</div>

											<div class="row">

												<label for="WMIC_password">Password</label> <input
													type="text" id="WMIC_password" style="width: 100%"
													name="WMIC_password" class="form-control"
													placeholder="Please Enter Password">


											</div>


											<div class="row">

												<label for="WMIC_Host">Host</label> <input type="text"
													id="WMIC_Host" style="width: 100%" name="WMIC_Host"
													class="form-control" placeholder="Please Enter Host">


											</div>
										</div>

										<!-- >>>>>>>>WMIC enddssssssssss -->

										<div id="HTTP">
											<div class="row">
												<div class="col-md-12">

													<span>Configure a new token for receiving data over
														HTTP</span>
												</div>
											</div>


											<div class="row">

												<div class="col-md-12">
													<label for="HTTP_name">Name</label> <input type="text"
														style="border: 1px solid #6c757d;" id="HTTP_name"
														name="HTTP_name" class="form-control"
														placeholder="Enter Name">
												</div>
											</div>
											<div class="row">
												<div class="col-md-12">
													<label for="HTTP_sourceov">Source Name override</label> <input
														type="text" style="border: 1px solid #6c757d;"
														id="HTTP_sourceov" name="HTTP_sourceov"
														class="form-control"
														placeholder="Enter Souce Name override">
												</div>
											</div>


											<div class="row">
												<div class="col-md-12">
													<div style="">
														<label for="Http_Description">Description</label> <input
															type="text" id="Http_Description" style="width: 100%"
															name="Http_Description" class="form-control"
															placeholder="Please Enter Description">
													</div>
												</div>
											</div>
											<div class="row">
												<div class="col-md-12">
													<div style="">
														<label for="http_source">Source</label> <input type="text"
															id="http_source" style="width: 100%" name="http_source"
															class="form-control" placeholder="Please Enter Source">
													</div>
												</div>

											</div>

											<div class="row">

												<div class="col-md-12">
													<label for="HTTP_sourceType">Source Type</label> <select
														id="HTTP_sourceType" name="HTTP_sourceType"
														style="height: 35px; width: 100%; margin-left: 1px; font-size: 13px;"
														data-toogle="tooltip">
														<option value="-1">Please Select Device SubType</option>

														<option value="GET">GET</option>
														<option value="POST">POST</option>
														<option value="PUT">PUT</option>
														<option value="PATCH">PATCH</option>
														<option value="DELETE">DELETE</option>


													</select>

												</div>
											</div>

											<div class="row">
												<div class="col-md-12">
													<div class="form-check">
														<input class="form-check-input" type="checkbox" value=""
															id="flexCheckDefault"> <label
															class="form-check-label" for="flexCheckDefault">
															enable indexer </label>
													</div>

												</div>

											</div>

										</div>

										<!-- >>>>>>>>HTTP enddssssssssss -->

										<div id="MySQL">
											<div class="row">
												<div class="col-md-12">

													<span>Configure a new token for receiving data over
														MySQL</span>
												</div>
											</div>


											<div class="row">

												<div class="col-md-12">
													<label for="mysql_networktype">Network Type</label> <select
														id="mysql_networktype" name="mysql_networktype"
														style="height: 35px; width: 100%; margin-left: 1px; font-size: 13px;"
														data-toogle="tooltip">
														<option value="-1">Please Select Network Type</option>

														<option value="TCP/IP">TCP/IP</option>
														<option value="named pipe">named pipe</option>
														<option value="SSH tunnel">SSH tunnel</option>



													</select>
												</div>
											</div>
											<div class="row">
												<div class="col-md-12">
													<label for="mysql_library">Library</label> <select
														id="mysql_library" name="mysql_library"
														style="height: 35px; width: 100%; margin-left: 1px; font-size: 13px;"
														data-toogle="tooltip">
														<option value="-1">Please Select Library</option>

														<option value="libmariadb.dll">libmariadb.dll</option>
														<option value="libmaysql-6.1.dll">libmaysql-6.1.dll</option>
														<option value="libmysql.dll">libmysql.dll</option>



													</select>
												</div>
											</div>

											<div class="row">
												<div class="col-md-12">
													<div style="">
														<label for="mysql_host">Host name/IP</label> <input
															type="text" id="mysql_host" style="width: 100%"
															name="mysql_host" class="form-control"
															placeholder="Please Enter Host name/IP">
													</div>
												</div>
											</div>
											<div class="row">
												<div class="col-md-12">
													<div style="">
														<label for="mysql_User">User</label> <input type="text"
															id="mysql_User" style="width: 100%" name="mysql_User"
															class="form-control" placeholder="Please Enter User">
													</div>
												</div>

											</div>

											<div class="row">

												<div class="col-md-3">
													<label for="mysql_Port">Port</label> <input type="text"
														style="border: 1px solid #6c757d;" id="mysql_Port"
														name="mysql_Port" class="form-control"
														placeholder="Enter Port">

												</div>
											</div>

											<div class="row">
												<div class="col-md-12">
													<label for="mysql_Database">Database</label> <input
														type="text" style="border: 1px solid #6c757d;"
														id="mysql_Database" name="mysql_Database"
														class="form-control" placeholder="Enter Database">

												</div>

											</div>

											<div class="row">
												<div class="col-md-12">
													<label for="mysql_Comment">Comment</label> <input
														type="text" style="border: 1px solid #6c757d;"
														id="mysql_Comment" name="mysql_Comment"
														class="form-control" placeholder="Optional">

												</div>

											</div>
										</div>

										<!-- >>>>>>>>MySQL enddssssssssss -->

										<div id="SNMP">


											<div class="row">
												<div class="col-md-12">

													<span>Configure a new token for receiving data over
														SNMP</span>
												</div>
											</div>

											<div class="row">
												<div class="col-md-6">


													<label for="SNMP_name">Name</label> <input type="text"
														style="border: 1px solid #6c757d;" id="SNMP_name"
														name="SNMP_name" class="form-control"
														placeholder="Enter Name">
												</div>
												<div class="col-md-6">

													<label for="SNMP_Location">Location</label> <input
														type="text" id="SNMP_Location" style="width: 100%"
														name="SNMP_Location" class="form-control"
														placeholder="Please Enter Location">
												</div>


											</div>

											<div class="row">

												<div class="col-md-6">
													<label for="SNMP_Contact">Contact</label> <input
														type="text" id="SNMP_Contact" style="width: 100%"
														name="SNMP_Contact" class="form-control"
														placeholder="Please Enter Contact"> </select>
												</div>
												<div class="col-md-6">



													<label for="SNMP_Discription">System Discription</label> <input
														type="text" id="SNMP_Discription" style="width: 100%"
														name="SNMP_Discription" class="form-control"
														placeholder="Please Enter DDiscription">




												</div>


											</div>




											<div class="row">
												<div class="col-md-12">

													<label for="SNMP_SystemId">System ID</label> <input
														type="text" id="SNMP_SystemId" style="width: 100%"
														name="SNMP_SystemId" class="form-control"
														placeholder="Please Enter ID">
												</div>


											</div>
											<div class="row">
												<div class="col-md-6">

													<label for="SNMP_Port">SNMP Port Number</label> <input
														type="text" id="SNMP_Port" style="width: 100%"
														name="SNMP_Port" class="form-control"
														placeholder="Please Enter Port">
												</div>
												<div class="col-md-6">
													<label for="TRAP_Port">TRAP Port Number</label> <input
														type="text" id="TRAP_Port" style="width: 100%"
														name="TRAP_Port" class="form-control"
														placeholder="Please Enter Port">


												</div>


											</div>
											<br>

											<div class="row">
												<div class="col-md-12">

													<label for="SNMP_MODE1">SNMP Type :</label>
													&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<select
														name="SNMP_MODE1" id="SNMP_MODE1">
														<option value="1">1</option>
														<option value="2">2</option>
														<option value="3">3</option>

													</select>
												</div>


											</div>
										</div>
										<!-- >>>>>>>>SNMP enddssssssssss -->
										<div id="SMTP">
											<div class="row">
												<div class="col-md-12">

													<span>Configure a new token for receiving data over
														SMTP</span>
												</div>
											</div>

											<div class="row">

												<div class="col-md-12">
													<label for="SMTP_server">SMTP Server</label> <input
														type="text" id="SMTP_server" style="width: 100%"
														name="SMTP_server" class="form-control"
														placeholder="Please Enter SMTP Server">
												</div>
											</div>
											<div class="row">
												<div class="col-md-12">
													<label for="SMTP_Port">SMTP Port</label> <input type="text"
														id="SMTP_Port" style="width: 100%" name="SMTP_Port"
														class="form-control" placeholder="Please Enter SMTP Port">
												</div>
											</div>


											<div class="row">
												<div class="col-md-12">
													<div style="">
														<label for="SMTP_email">Source Email Address</label> <input
															type="text" id="SMTP_email" style="width: 100%"
															name="SMTP_email" class="form-control"
															placeholder="Please Enter Source Email Address">
													</div>
												</div>
											</div>
											<div class="row">
												<div class="col-md-12">
													<div class="form-check">
														<input class="form-check-input" type="checkbox" value=""
															id="smtp_authentication_check"> <label
															class="form-check-label" for="smtp_authentication_check"><u>
																SMTP server requires authentication</u></label>
													</div>
												</div>

											</div>

											<div class="row">

												<div class="col-md-12">
													<label for="SMTP_username">Username</label> <input
														type="text" style="border: 1px solid #6c757d;"
														id="SMTP_username" name="SMTP_username"
														class="form-control" placeholder="Enter Username">

												</div>
											</div>

											<div class="row">
												<div class="col-md-12">
													<label for="smtp_password">password</label> <input
														type="password" style="border: 1px solid #6c757d;"
														id="smtp_password" name="smtp_password"
														class="form-control" placeholder="Enter password">

												</div>

											</div>

											<div class="row">
												<div class="col-md-12">
													<div class="form-check">
														<input class="form-check-input" type="checkbox" value=""
															id="smtp_configuration_check"> <label
															class="form-check-label" for="smtp_configuration_check">
															<u>SMTP configuration</u>
														</label>
													</div>
												</div>

											</div>

											<div class="row">
												<div class="col-md-12">
													<input type="radio" id="SMTP_radio" name="SMTP_radio"
														value="30"> <label for="SMTP_radio">Trust
														any certificate</label><br> <input type="radio"
														id="SMTP_radio2" name="SMTP_radio" value="60"> <label
														for="SMTP_radio2">Trusy only the Certificate below</label><br>
													<textarea id="SMTP_textarea" name="w3review" rows="4"
														cols="50"></textarea>

												</div>
											</div>

											<div class="row">
												<div class="col-md-12">

													<label class="form-check-label"
														for="smtp_configuration_check"> <u>Secure
															Track server name</u>
													</label>

												</div>

											</div>

											<div class="row">

												<div class="col-md-12">
													<label for="SMTP_servername">Server name</label> <input
														type="text" style="border: 1px solid #6c757d;"
														id="SMTP_servername" name="SMTP_servername"
														class="form-control" placeholder="Enter Server name">

												</div>
											</div>

										</div>
										<!-- >>>>>>>>SMTP enddssssssssss -->

										<div id="TCP">

											<div class="row">
												<div class="col-md-12">

													<span>Configure a new token for receiving data over
														TCP</span>
												</div>
											</div>

											<div class="row">

												<div class="col-md-12">
													<label for="tcp_Port">Port</label> <input type="text"
														id="tcp_Port" style="width: 100%" name="tcp_Port"
														class="form-control" placeholder="Example:514">
												</div>
											</div>
											<div class="row">
												<div class="col-md-12">
													<label for="TCP_over">Source name override</label> <input
														type="text" id="TCP_over" style="width: 100%"
														name="TCP_over" class="form-control"
														placeholder="host:port(optional)">
												</div>
											</div>

											<div class="row">
												<div class="col-md-12">
													<div style="">
														<label for="TCP_AccptConn">only accept connection
															from</label> <input type="text" id="TCP_AccptConn"
															style="width: 100%" name="TCP_AccptConn"
															class="form-control" placeholder="Example: 10.1.2.3">
													</div>
												</div>
											</div>
										</div>
										<!-- >>>>>>>>TCP enddssssssssss -->

										<div id="SMB">
											<div class="row">
												<div class="col-md-12">

													<span>Configure a new token for receiving data over
														SMB</span>
												</div>
											</div>

											<div class="row">

												<div class="col-md-12">
													<input type="radio" id="SMB_radio1" name="SMB_radio"
														value="30" onchange="radioonchange()"> <label
														for="SMB_radio1">Domain</label><br> <input
														type="radio" id="SMB_radio2" name="SMB_radio" value="60"
														onchange="radioonchange()"> <label
														for="SMB_radio2">Standalone</label><br>


												</div>

											</div>
											<div class="row" id="SMB_Standalone_div">

												<div class="col-md-12">
													<label for="SMB_Domain">Domain</label> <input type="text"
														id="SMB_Domain" style="width: 100%" name="SMB_Domain"
														class="form-control" placeholder="Enter Domain">
												</div>
											</div>
											<div class="row" id="SMB_Domain_div">
												<div class="col-md-12">
													<label for="SMB_Domain1">Domain</label> <input type="text"
														id="SMB_Domain1" style="width: 100%" name="SMB_Domain1"
														class="form-control" placeholder="Enter Domain">
												</div>

												<div class="col-md-12">
													<label for="SMB_Domainrealm">Full domain
														name(realm)</label> <input type="text" id="SMB_Domainrealm"
														style="width: 100%" name="SMB_Domainrealm"
														class="form-control"
														placeholder="Enter Full domain name(realm)">
												</div>
											</div>
										</div>
										<!-- >>>>>>>>SMB enddssssssssss -->

										<div id="oracle">
											<div class="row">
												<div class="col-md-12">

													<span>Configure a new token for receiving data over
														Oracle</span>
												</div>
											</div>

											<div class="row" id="SMB_Standalone_div">

												<div class="col-md-12">
													<label for="oracle_name">Connection name</label> <input
														type="text" id="oracle_name" style="width: 100%"
														name="oracle_name" class="form-control"
														placeholder="Enter Connection name">
												</div>
											</div>
											<div class="row">
												<div class="col-md-12">
													<label for="oracle_Username">Username</label> <input
														type="text" id="oracle_Username" style="width: 100%"
														name="oracle_Username" class="form-control"
														placeholder="Enter Username">
												</div>
											</div>
											<div class="row">

												<div class="col-md-12">
													<label for="oracle_Password">Password</label> <input
														type="password" id="oracle_Password" style="width: 100%"
														name="oracle_Password" class="form-control"
														placeholder="Enter Password">
												</div>
											</div>

											<div class="row">

												<div class="col-md-12">
													<label for="oracle_conn_type">Connection Type</label> <select
														id="oracle_conn_type" name="oracle_conn_type"
														style="height: 35px; width: 100%; margin-left: 1px; font-size: 13px;"
														data-toogle="tooltip">
														<option value="-1">Please Select Connection Type</option>

														<option value="Direct">Direct</option>
														<option value="Oracle Client">Oracle Client</option>



													</select>

												</div>
											</div>

											<div class="row">

												<div class="col-md-12">
													<label for="oracle_hostname">Host name</label> <input
														type="text" id="oracle_hostname" style="width: 100%"
														name="oracle_hostname" class="form-control"
														placeholder="Enter Host name">
												</div>
											</div>

											<div class="row">

												<div class="col-md-3">
													<label for="oracle_port">Port</label> <input type="text"
														id="oracle_port" style="width: 100%" name="oracle_port"
														class="form-control" placeholder="Enter Port">
												</div>
											</div>

											<div class="row">

												<div class="col-md-12">
													<input type="radio" id="oracle_radio1" name="SMB_radio"
														value="30" onchange="oracleradioonchange()"> <label
														for="oracle_radio1">SID</label><br> <input
														type="text" id="oracle_SID" style="width: 100%"
														name="oracle_SID" class="form-control"
														placeholder="Enter Port"> <br> <input
														type="radio" id="oracle_radio2" name="SMB_radio"
														value="60" onchange="oracleradioonchange()"> <label
														for="oracle_radio2">Service name</label><br> <input
														type="text" id="oracle_Servicename" style="width: 100%"
														name="oracle_Servicename" class="form-control"
														placeholder="Enter Service name"> <br>


												</div>

											</div>



										</div>
										<!-- >>>>>>>>oracle enddssssssssss -->

										<div id="AMQP">

											<div class="row">
												<div class="col-md-12">

													<span>Configure a new token for receiving data over
														AMQP</span>
												</div>
											</div>

											<div class="row" id="SMB_Standalone_div">

												<div class="col-md-12">
													<label for="AMQP_Username">Username</label> <input
														type="text" id="AMQP_Username" style="width: 100%"
														name="AMQP_Username" class="form-control"
														placeholder="Enter Username">
												</div>
											</div>
											<div class="row">
												<div class="col-md-12">
													<label for="AMQP_password">Password</label> <input
														type="password" id="AMQP_password" style="width: 100%"
														name="AMQP_password" class="form-control"
														placeholder="Enter Password">
												</div>
											</div>
											<div class="row">

												<div class="col-md-12">
													<label for="AMQP_Vhost">Virtual Host</label> <input
														type="text" id="AMQP_Vhost" style="width: 100%"
														name="AMQP_Vhost" class="form-control"
														placeholder="Enter Virtual Host">
												</div>
											</div>

											<div class="row">

												<div class="col-md-12">
													<label for="AMQP_host">Host</label> <input type="text"
														id="AMQP_host" style="width: 100%" name="AMQP_host"
														class="form-control" placeholder="Enter Host">
												</div>
											</div>

											<div class="row">

												<div class="col-md-3">
													<label for="AMQP_Port">Port</label> <input type="text"
														id="AMQP_Port" style="width: 100%" name="AMQP_Port"
														class="form-control" placeholder="Enter Port">
												</div>
											</div>



											<div class="row">

												<div class="col-md-12">


													<label for="AMQP_radio1">Use SSL :</label> &nbsp; <input
														type="radio" id="AMQP_radio1" name="AMQP_radio" value="30"
														onchange=""> <label for="AMQP_radio1">Yes</label>&nbsp;&nbsp;
													<input type="radio" id="AMQP_radio2" name="AMQP_radio"
														value="30" onchange=""> <label for="AMQP_radio2">No</label>




												</div>

											</div>
											<div class="row">

												<div class="col-md-12">

													<label for="AMQP_Parameter">Querry Parameter</label>
													<Textarea type="text" id="AMQP_Parameter"
														style="width: 100%" name="AMQP_Parameter"
														class="form-control" placeholder="Enter Querry Parameter"
														rows="4"></Textarea>




												</div>
											</div>



										</div>
										<!-- >>>>>>>>AMQP enddssssssssss -->

										<div class="row">

											<div class="col-md-12" style="">

												<input type="submit"
													class="btn btn-primary m-t-10 pull-left" id="Add_Pre5"
													onclick="Add_Pre5()" name="Add_Pre5" value="Previous">
												<!-- <input type="submit"
													class="btn btn-primary m-t-10 pull-right" id="Add_Next5"
													onclick="Add_Next5()" style="background-color: #20a534;"
													name="Add_Next5" value="Add"> -->

												<input type="submit"
													class="btn btn-primary m-t-10 pull-right" id="Add_Next5"
													style="background-color: #20a534;" name="Add_Next5"
													value="Add">

											</div>


										</div>


									</div>
									<!-- >>>>>>>>step-5 enddssssssssss -->

								</div>
								<!-- >>>>>>>>card body enddssssssssss -->

								<div class="card-footer" style="padding: 0;">
									<div style="height: 8px" class="progress rounded-pill"
										id="progressbardiv">
										<div role="progressbar" aria-valuenow="20" aria-valuemin="0"
											aria-valuemax="100" style="width: 20%"
											class="progress-bar progress-bar-striped progress-bar-animated rounded-pill  bg-warning"></div>
									</div>
								</div>
							</div>
						</div>

					</div>
					<!-- content-main row ends -->















				</div>
			</div>




			<!-- content-wrapper ends -->
			<!-- partial:partials/_footer.jsp -->
			<!-- 			<div> -->
			<%-- 			<jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>
			<!-- 			</div> -->
			<!-- partial -->

			<!-- main-panel ends -->

			<!-- page-body-wrapper ends -->
		</div>
	</div>

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />


	<script
		src="<%=request.getContextPath()%>/static/assets/js/AddNode2.js"></script>

	<!-- 	<script src="https://cdnjs.cloudflare.com/ajax/libs/jstree/3.2.1/jstree.min.js"></script> -->

	<script
		src="<%=request.getContextPath()%>/static/jstree/dist/jstree.js"></script>




	<script src="<%=request.getContextPath()%>/resources/highcharts.js"></script>
	<script src="<%=request.getContextPath()%>/resources/highcharts-3d.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/variable-pie.js"></script>
	<script src="<%=request.getContextPath()%>/resources/js/exporting.js"></script>
	<script src="<%=request.getContextPath()%>/resources/js/export-data.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>


	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->

	<!-- endinject -->
	<!-- Plugin js for this page -->

	</script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>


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
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap-timepicker1.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>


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
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>	
	<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
	<script type="text/javascript">
		window.onload = function() {
			$('#admin').show();
			$('#report').hide();

		}
	</script>
	<script>
		$("#password + .mdi").on("click", function() {
			$(this).toggleClass("mdi-eye-off");
			var type = $("#password").attr("type");
			if (type == "text") {
				$("#password").attr("type", "password");
			} else {
				$("#password").attr("type", "text");
			}
		});

		$("#cpassword + .mdi").on("click", function() {
			$(this).toggleClass("mdi-eye-off");
			var type = $("#cpassword").attr("type");
			if (type == "text") {
				$("#cpassword").attr("type", "password");
			} else {
				$("#cpassword").attr("type", "text");
			}
		});

		$(function() {
			w3
			$('#treeDiv').hide();
		});
	</script>
	<script type="text/javascript">
		window.onload = function() {
			var html = '<font style="font-size: 13px"> Admin Panel</font>';
			document.getElementById("b1").innerHTML = html;
		}
	</script>
</body>
</html>