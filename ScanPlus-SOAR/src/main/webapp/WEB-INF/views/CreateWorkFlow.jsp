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
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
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
.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

[class*=sidebar-dark-] {
	background-color: #1b1c1d;
	margin-top: 3% !important;
	width: 210px;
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

.multiselect-container {
	/* 	width: 100%; */
	max-height: 200px;
	overflow-x: hidden;
	overflow-y: auto;
}
 .btn-group { 
 	min-height:37px;
 }
.swal2-modal .swal2-content {
	color: #000000;
}

.swal2-modal {
	border: 2px solid gray;
	margin-left: 48%;
	margin-top: 10%
}

.form-group {
	font-size: 0.78rem !important;
}

.modal-body {
	font-size: 0.80rem !important;
}
</style>
<style type="text/css">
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
	color: #e97531;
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

.dark-mode .btn-app, .dark-mode .btn-default {
	border-color: #6c757d00;
	background-color: #6c757d45;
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
<%-- 		<jsp:include page="/WEB-INF/views/sidebar1.jsp" /> --%>
		<!-- partial -->
		<div
			class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: 18%">
					
					<div>
					<a class="btn btn-secondary"
							href="/SecureIT-SIEM/dashboard/Alerts"
							style="background: none;border: none;margin-bottom: 0px;margin-top: 9px;color: white;margin-left: -36%;">
							<i class="fa fa-arrow-left" aria-hidden="true"></i>
						</a>
					</div>

					<div class="row">
						<div class="col-md-5 " style="width: 100%">
							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<h3 class="nirvana-summary-title">Create Workflow</h3>
									</center>
								</div>


								<div class="card-block"
									style="padding-top: 6%; padding-left: 3%; padding-right: 3%;">

									<div class="row">
										<input type="hidden" name="iphidden" id="iphidden" /> <input
											type="hidden" name="branchhidden45" id="branchhidden45" />
										<div class="col-md-6">

											<div class="form-group">
												<label for="firstname">First Name</label>
												<div class="form-group">
													<input type='text' name='firstname' class='form-control'
														placeholder="Enter First Name" id='firstname'
														onkeypress="return (event.charCode > 64 && event.charCode < 91) || (event.charCode > 96 && event.charCode < 123)">
												</div>
											</div>

										</div>
										<div class="col-md-6">

											<div class="form-group">
												<label for="lastname">Last Name</label>
												<div class="form-group">
													<input type='text' name='lastname' class='form-control'
														placeholder="Enter Last Name" id='lastname'
														onkeypress="return (event.charCode > 64 && event.charCode < 91) || (event.charCode > 96 && event.charCode < 123)">
												</div>
											</div>

										</div>


									</div>
									<div class="row">

										<div class="col-md-6">
											<div class="form-group">
												<label for="emailid">Email ID</label><label id="email"></label>
												<div class="form-group">
													<input type='text' name='emailid' class='form-control'
														placeholder="Enter Email ID" id='emailid' style="">
												</div>
											</div>
										</div>
										<div class="col-md-6">

											<div class="form-group">
												<label for="contact">Contact Number</label><label
													id="phnnno"></label>
												<div class="form-group">
													<input type='text' name='contact' class='form-control'
														placeholder="Enter Contact Number" id='contact'
														maxlength="10" onkeypress='return isNumber(event)'>
												</div>
											</div>

										</div>

									</div>
									<div class="row">

										<div class="col-md-6">
											<div class="form-group">
												<label for="username">User Name</label>
												<div class="form-group">
													<input type='text' name='username' class='form-control'
														placeholder="Enter User Name" id='username'>
												</div>
											</div>
										</div>
										<div class="col-md-6">
											<label for="password">Password</label>&nbsp;&nbsp;&nbsp;<label
												id="label"></label>
											<div class="form-group">
												<input type="hidden" id="length">

												<div id="wrapper">
													<div class="form-group has-feedback pull-left"
														style='width: 100%;'>
														<input type='password' name='password'
															class='form-control' minlength="8" maxlength="15"
															placeholder="Enter Password" id='password'
															style='width: 100%;' onfocusout="checkPassstrength();"
															data-toogle="tooltip"> <i
															style="margin-left: 90%;" class="mdi mdi-eye"></i></input> <span
															class="nirvana-summary-value" id="note"
															style="display: none;" class="text-danger">Password
															length must be Min 8 characters & Max 15 characters. and
															must contain at least one small & one capital alphabet &
															one special character and numeric digit.</span>

													</div>
												</div>
											</div>
										</div>

									</div>
									<div class="row">

										<div class="col-md-6">
											<div class="form-group">

												<label for="cpassword">Confirm Password</label>
												<div class="form-group">
													<input type="hidden" id="passnotmatch">
													<div id="wrapper">
														<div class="form-group has-feedback pull-left">
															<input type='password' style='width: 116%;'
																name='cpassword' id='cpassword' class='form-control'
																onfocusout="checkPass();"
																placeholder="Enter Confirm Password"> <i
																style="margin-left: 90%;" class="mdi mdi-eye"></i><span
																id="note1" style="display: none;"></span>

														</div>
													</div>

												</div>
											</div>
										</div>
										<div class="col-md-6">

											<div class="form-group">
												<label for="type">Type</label> <select id="type"
													class="form-control" onchange="getScopeType();">
													<option value="">Please Select</option>
													<option value="admin">Admin</option>
													<option value="user">User</option>

												</select>
											</div>

										</div>

										<div class="col-md-6">
											<label for="branch_name45">Branch Name</label>
											<div id="branch_Div45" class="form-group" style="width: 105%;">
												<select class="form-control" id="branch_name45"
													name="branch_name45" multiple="multiple"
													data-toggle="tooltip">
												</select>
											</div>
											<br>
										</div>
										<div class="col-md-8">
											<div class="form-group">
												<label for="bname">Manage Modules</label>
												<div class="form-group" id="manage1">
													<button type="button" id="manage" data-toggle="modal"
														data-target="#modal-default"
														class="btn btn-block btn-default"
														style="font-size: 0.80rem !important; height: 36px;">Manage
														Application User Modules</button>
												</div>
											</div>
										</div>

									</div>

									<div class="row" style="margin-left: 30%; margin-top: 3%;">
										<br> <br>
										<center>
											<input type="button" class="btn btn-primary m-t-10"
												id="submit-user" name="submit-user" value="Submit"
												tabindex="9"><i class="fa fa-spinner fa-spin"
												id="headerspinner" style="font-size: 24px; display: none;"></i></input>&nbsp;
											<input type="reset" class="btn btn-primary m-t-10"
												id="reset-user" name="reset-user" value="Reset"
												tabindex="10">
										</center>
									</div>

									<!-- 									<div class="form-group-inner"> -->
									<!-- 										<div class="login-btn-inner"> -->
									<!-- 											<div class="row"> -->
									<!-- 												<div class="col-lg-4"></div> -->
									<!-- 												<div class="col-lg-4"> -->
									<!-- 													<div class="login-horizental" id="my_centered_buttons"> -->
									<!-- 														<button id="submit-user" -->
									<!-- 															class="btn btn-sm btn-primary login-submit-cs" -->
									<!-- 															type="submit"> -->
									<!-- 															Submit<span id="spinner" style="display: none"><i -->
									<!-- 																class="fa fa-refresh fa-spin fa-10x"></i></span> -->
									<!-- 														</button> -->

									<!-- 														<button id="reset-user" -->
									<!-- 															class="btn btn-sm btn-primary login-submit-cs" -->
									<!-- 															type="reset">Reset</button> -->
									<!-- 													</div> -->

									<!-- 												</div> -->
									<!-- 												<div class="col-lg-4"></div> -->
									<!-- 											</div> -->
									<!-- 										</div> -->
									<!-- 									</div> -->

									<div class="modal fade bs-example-modal-lg modal-default1111"
										id="modal-default" tabindex="-1" role="dialog"
										aria-labelledby="myLargeModalLabel" aria-hidden="true">
										<div class="modal-dialog">
											<div class="nirvana-card-color modal-content">
												<div class="modal-header">
													<!--                     <button type="button" class="close" data-dismiss="modal" -->
													<!--                             aria-label="Close"  style="margin-right:10px"> -->
													<!--                         <span aria-hidden="true">&times;</span> -->
													<!--                     </button> -->
													<h4 class="modal-title" id="myLargeModalLabel"
														style="font-size: 0.95rem">Manage Application User
														Module</h4>

												</div>
												<div class="modal-body" style="">
													<div class="row">
														<div class="col-md-12">
															&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;

															<!-- 									<div id="dynamic-read" style="margin-left: 40%"> -->
															<!-- 										<input type="submit" class="btn btn-primary m-t-10" -->
															<!-- 											id="submitupdatescope-btn" name="ubmitupdatescope-btn" -->
															<!-- 											value="Update">&nbsp;&nbsp; -->
															<!-- 									</div> -->
															<br> <br> <input type="checkbox" id="checkAll"
																name="check" class="moduleds1">Check All <br>
															<br>
														</div>
													</div>
													<div class="row">

														<input type="hidden" id="username" name="username">

														<!-- 														<div class="col-md-6"> -->

														<!-- 															<div class="panel-group" id="accordion" role="tablist" -->
														<!-- 																aria-multiselectable="true"> -->
														<!-- 																<div class="panel panel-default"> -->
														<!-- 																	<div class="panel-heading" role="tab" id="headingOne" -->
														<!-- 																		style="color: white; background-color: #88a9d53b; padding: 0.56rem 0.75rem; font-size: 0.875rem; font-weight: 450; line-height: 1; border: 1px solid #2c2e33; border-radius: 2px;"> -->
														<!-- 																		<span> <a role="button" data-toggle="collapse" -->
														<!-- 																			data-parent="#accordion" href="#collapseOne" -->
														<!-- 																			aria-expanded="false" aria-controls="collapseOne" -->
														<!-- 																			style="color: #e97531;"> Dashboards </a> -->
														<!-- 																		</span> -->
														<!-- 																	</div> -->
														<!-- 																	<div id="collapseOne" class="accordion-body collapse" -->
														<!-- 																		role="tabpanel" aria-labelledby="headingOne" -->
														<!-- 																		style="color: white; background-color: #88a9d53b; padding: 0.56rem 0.75rem; font-size: 0.875rem; font-weight: 450; line-height: 1; border: 1px solid #2c2e33; border-radius: 2px;"> -->
														<!-- 																		<div class="panel-body"> -->
														<!-- 																			<table id="Listing_Copy" style="width: 100%;" -->
														<!-- 																				class="form-group"> -->

														<!-- 																				<tbody> -->
														<!-- 																																						<tr> -->
														<!-- 																																							<td><input type="checkbox" id="aaa" name="check1" -->
														<!-- 																																								class="moduleds" /></td> -->
														<!-- 																																							<td>All</td> -->
														<!-- 																					
																						
<!-- 																																					</tr> -->

														<!-- 																					<tr> -->
														<!-- 																						<td><input type="checkbox" id="homedashboard" -->
														<!-- 																							name="check101" class="moduleds" -->
														<!-- 																							value="Home-Dashboard" /></td> -->
														<!-- 																						<td>Home Dashboard</td> -->
														<!-- 																					</tr> -->
														<!-- 																					<tr> -->
														<!-- 																						<td><input type="checkbox" -->
														<!-- 																							id="healthdashboard" name="check101" -->
														<!-- 																							class="moduleds" value="Health-Dashboard" /></td> -->
														<!-- 																						<td>Health Dashboard</td> -->
														<!-- 																					</tr> -->


														<!-- 																					<tr> -->
														<!-- 																						<td><input type="checkbox" id="geographic" -->
														<!-- 																							name="check101" class="moduleds" -->
														<!-- 																							value="Geographic-Dashboard" /></td> -->
														<!-- 																						<td>All Event Dashboard</td> -->
														<!-- 																					</tr> -->

														<!-- 																					<tr> -->
														<!-- 																						<td><input type="checkbox" id="devicetype" -->
														<!-- 																							name="check101" class="moduleds" -->
														<!-- 																							value="Deviceetype-Dashboard" /></td> -->
														<!-- 																						<td>Device Dashboard</td> -->
														<!-- 																					</tr> -->
														<!-- 																					<tr> -->
														<!-- 																						<td><input type="checkbox" id="devicetype" -->
														<!-- 																							name="check101" class="moduleds" -->
														<!-- 																							value="ExternalDevice-Dashboard" /></td> -->
														<!-- 																						<td>Object Access Dashboard</td> -->
														<!-- 																					</tr> -->
														<!-- 																					<tr> -->
														<!-- 																						<td><input type="checkbox" id="geographical" -->
														<!-- 																							name="check101" class="moduleds" -->
														<!-- 																							value="Geographical-Dashboard" /></td> -->
														<!-- 																						<td>Geographical Dashboard</td> -->
														<!-- 																					</tr> -->
														<!-- 																					<tr> -->
														<!-- 																						<td><input type="checkbox" id="compliance" -->
														<!-- 																							name="check101" class="moduleds" -->
														<!-- 																							value="Compliance-Dashboard" /></td> -->
														<!-- 																						<td>Compliance Monitoring Dashboard</td> -->
														<!-- 																					</tr> -->
														<!-- 																				</tbody> -->

														<!-- 																			</table> -->

														<!-- 																		</div> -->
														<!-- 																	</div> -->
														<!-- 																	<br> -->

														<!-- 																</div> -->


														<!-- 															</div> -->
														<!-- 														</div> -->


														<div class="col-md-6">
															<div class="panel-group" id="accordion" role="tablist"
																aria-multiselectable="true">
																<div class="panel panel-default">
																	<div class="panel-heading" role="tab" id="headingTwo"
																		style="color: white; background-color: #88a9d53b; padding: 0.56rem 0.75rem; font-size: 0.875rem; font-weight: 450; line-height: 1; border: 1px solid #2c2e33; border-radius: 2px;">
																		<span> <a role="button" data-toggle="collapse"
																			data-parent="#accordion" href="#collapseTwo"
																			aria-expanded="false" aria-controls="collapseTwo"
																			style="color: #e97531;"> Admin </a>
																		</span>
																	</div>
																	<div id="collapseTwo" class="accordion-body collapse"
																		role="tabpanel" aria-labelledby="headingTwo"
																		style="width: 100%; color: white; background-color: #2A3038; padding: 0.56rem 0.75rem; font-size: 0.875rem; font-weight: 500; line-height: 1; border: 1px solid #2c2e33; border-radius: 2px;">
																		<div class="panel-body">
																			<table id="Listing_Copy2" style="width: 100%;"
																				class="form-group">

																				<tbody>
																					<!-- 																	<tr> -->
																					<!-- 																		<td><input type="checkbox" id="bbb" name="check2" -->
																					<!-- 																			class="moduleds" /></td> -->
																					<!-- 																		<td>All</td> -->
																					<!-- 																	</tr> -->
																					<tr>
																						<td><input type="checkbox"
																							id="CreateApplicationUser" name="check102"
																							class="moduleds" value="CreateApplicationUser" /></td>
																						<td>Create Application User</td>
																					</tr>
																					<tr>
																						<td><input type="checkbox"
																							id="ViewApplicationUser" name="check102"
																							class="moduleds" value="ViewApplicationUser" /></td>
																						<td>View Application User</td>
																					</tr>
																					<!-- 																						<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="Create_Group" name="check102" -->
																					<!-- 																							class="moduleds" value="Create_Group" /></td> -->
																					<!-- 																						<td>Create Group</td> -->
																					<!-- 																					</tr> -->

																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="CreateUser" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="CreateUser" /></td> -->
																					<!-- 																						<td>Create User</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="ADIntegration" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="ADIntegration" /></td> -->
																					<!-- 																						<td>AD Integration</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="VAIntegration" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="VAIntegration" /></td> -->
																					<!-- 																						<td>VA Integration</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="Forwarder" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="Forwarder" /></td> -->
																					<!-- 																						<td>Forwarder</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="APIIntegration" name="check102" -->
																					<!-- 																							class="moduleds" value="APIIntegration" /></td> -->
																					<!-- 																						<td>API Integration</td> -->
																					<!-- 																					</tr> -->
																					<tr>
																						<td><input type="checkbox" id="AddNode"
																							name="check102" class="moduleds" value="AddNode" /></td>
																						<td>Add Node</td>
																					</tr>

																					<tr>
																						<td><input type="checkbox" id="ViewNode"
																							name="check102" class="moduleds" value="ViewNode" /></td>
																						<td>View Node</td>
																					</tr>
																					<tr>
																						<td><input type="checkbox" id="Connectors"
																							name="check102" class="moduleds"
																							value="Connectors" /></td>
																						<td>Connectors</td>
																					</tr>
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="QueryBuilder" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="QueryBuilder" /></td> -->
																					<!-- 																						<td>Query Builder</td> -->
																					<!-- 																					</tr> -->

																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="UploadDevice" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="UploadDevice" /></td> -->
																					<!-- 																						<td>Upload Device Data</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="UploadBlacklistedIPData" name="check102" -->
																					<!-- 																							class="moduleds" value="UploadBlacklistedIPData" /></td> -->
																					<!-- 																						<td>Upload Blacklisted IP Data</td> -->
																					<!-- 																					</tr> -->
																					<tr>
																						<td><input type="checkbox" id="Playbook"
																							name="check102" class="moduleds" value="Playbook" /></td>
																						<td>Playbook</td>
																					</tr>
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="Backuponfig" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="Backuponfig" /></td> -->
																					<!-- 																						<td>Backup Config</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="alertconfig" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="AlertConfig" /></td> -->
																					<!-- 																						<td>Alert Config</td> -->
																					<!-- 																					</tr> -->


																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="mailconfig" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="MailConfig" /></td> -->
																					<!-- 																						<td>Mail Config</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="SMSMConfig" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="SMSMConfig" /></td> -->
																					<!-- 																						<td>SMS Config</td> -->
																					<!-- 																					</tr> -->
																					<tr>
																						<td><input type="checkbox" id="AddBranch"
																							name="check102" class="moduleds"
																							value="AddBranch" /></td>
																						<td>Add Branch</td>
																					</tr>
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="eMatrix" -->
																					<!-- 																							name="check102" class="moduleds" value="eMatrix" /></td> -->
																					<!-- 																						<td>Escalation Matrix</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="cTenant" -->
																					<!-- 																							name="check102" class="moduleds" value="cTenant" /></td> -->
																					<!-- 																						<td>Create Tenant</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="tip" -->
																					<!-- 																							name="check102" class="moduleds" value="tip" /></td> -->
																					<!-- 																						<td>TIP</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="ShortListedip" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="ShortListedip" /></td> -->
																					<!-- 																						<td>View BlackListed IP</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="SetNotification" name="check102" -->
																					<!-- 																							class="moduleds" value="SetNotification" /></td> -->
																					<!-- 																						<td>Set Notification</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="AddFilter" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="AddFilter" /></td> -->
																					<!-- 																						<td>Add Filter</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="AddRule" -->
																					<!-- 																							name="check102" class="moduleds" value="AddRule" /></td> -->
																					<!-- 																						<td>Add Rule</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="ViewRule" -->
																					<!-- 																							name="check102" class="moduleds" value="ViewRule" /></td> -->
																					<!-- 																						<td>View Rule</td> -->
																					<!-- 																					</tr> -->
																					<tr>
																						<td><input type="checkbox"
																							id="FilterRuleMaster" name="check102"
																							class="moduleds" value="FilterRuleMaster" /></td>
																						<td>Filter Rule Master</td>
																					</tr>
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="AddAction" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="AddAction" /></td> -->
																					<!-- 																						<td>Add Action</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="License" -->
																					<!-- 																							name="check102" class="moduleds" value="License" /></td> -->
																					<!-- 																						<td>License</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="AddLogSource" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="AddLogSource" /></td> -->
																					<!-- 																						<td>Add Log Source</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="SetTicketAction" name="check102" -->
																					<!-- 																							class="moduleds" value="SetTicketAction" /></td> -->
																					<!-- 																						<td>Set Ticket Action</td> -->
																					<!-- 																					</tr> -->
																					<tr>
																						<td><input type="checkbox" id="Setparameter"
																							name="check102" class="moduleds"
																							value="Setparameter" /></td>
																						<td>Data Retention Period</td>
																					</tr>


																					<tr>
																						<td><input type="checkbox" id="Set_Levels"
																							name="check102" class="moduleds"
																							value="Set_Levels" /></td>
																						<td>Set Levels</td>
																					</tr>



















																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="setscanning" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="setscanning" /></td> -->
																					<!-- 																						<td>Compliance Monitoring</td> -->
																					<!-- 																					</tr> -->

																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="ViewRuleDesc" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="ViewRuleDesc" /></td> -->
																					<!-- 																						<td>View Events Details</td> -->
																					<!-- 																					</tr> -->

																				</tbody>

																			</table>
																		</div>
																	</div>
																</div>


															</div>
														</div>



														<div class="col-md-6">
															<div class="panel-group" id="accordion" role="tablist"
																aria-multiselectable="true">
																<div class="panel panel-default">
																	<div class="panel-heading" role="tab" id="headingThree"
																		style="color: white; background-color: #88a9d53b; padding: 0.56rem 0.75rem; font-size: 0.875rem; font-weight: 450; line-height: 1; border: 1px solid #2c2e33; border-radius: 2px;">

																		<span> <a role="button" data-toggle="collapse"
																			data-parent="#accordion" href="#collapseThree"
																			style="color: #e97531;" aria-expanded="false"
																			aria-controls="collapseThree"> Report </a>
																		</span>
																	</div>
																	<div id="collapseThree" class="accordion-body collapse"
																		role="tabpanel" aria-labelledby="headingThree"
																		style="width: 100%; color: white; background-color: #2A3038; padding: 0.56rem 0.75rem; font-size: 0.875rem; font-weight: 500; line-height: 1; border: 1px solid #2c2e33; border-radius: 2px;">
																		<div class="panel-body">
																			<table id="Listing_Copy3" style="width: 100%;"
																				class="form-group">

																				<tbody>
																					<tr>
																						<td><input type="checkbox" id="logreport"
																							name="check103" class="moduleds"
																							value="LogReport" /></td>
																						<td>Log Report</td>
																					</tr>
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="compliancemonitoring" name="check103" -->
																					<!-- 																							class="moduleds" value="compliancemonitoring" /></td> -->
																					<!-- 																						<td>Compliance Monitoring</td> -->
																					<!-- 																					</tr> -->
																					<tr>
																						<td><input type="checkbox" id="threatreport"
																							name="check103" class="moduleds"
																							value="ThreatReport" /></td>
																						<td>Threat Report</td>
																					</tr>
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="AllEvents" -->
																					<!-- 																							name="check103" class="moduleds" -->
																					<!-- 																							value="AllEvents" /></td> -->
																					<!-- 																						<td>All Events</td> -->
																					<!-- 																					</tr> -->
																					<tr>
																						<td><input type="checkbox"
																							id="severityreport" name="check103"
																							class="moduleds" value="SeverityReport" /></td>
																						<td>Severity Report</td>
																					</tr>

																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="userwisereport" name="check103" -->
																					<!-- 																							class="moduleds" value="UserWiseReport" /></td> -->
																					<!-- 																						<td>User Wise Report</td> -->
																					<!-- 																					</tr> -->

																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="mitrereport" -->
																					<!-- 																							name="check103" class="moduleds" -->
																					<!-- 																							value="MitreReport" /></td> -->
																					<!-- 																						<td>Mitre Report</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="anomalyreport" -->
																					<!-- 																							name="check103" class="moduleds" -->
																					<!-- 																							value="AnomalyReport" /></td> -->
																					<!-- 																						<td>Anomaly Detection Report</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="networkreport" -->
																					<!-- 																							name="check103" class="moduleds" -->
																					<!-- 																							value="NetworkReport" /></td> -->
																					<!-- 																						<td>Network Traffic Report</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="UserEventsReport" name="check103" -->
																					<!-- 																							class="moduleds" value="UserEventsReport" /></td> -->
																					<!-- 																						<td>User Events Report</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="activedirreport" name="check103" -->
																					<!-- 																							class="moduleds" value="ActiveDirReport" /></td> -->
																					<!-- 																						<td>Active Directory Report</td> -->
																					<!-- 																					</tr> -->

																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="usereventreport" name="check103" -->
																					<!-- 																							class="moduleds" value="UserEventReport" /></td> -->
																					<!-- 																						<td>User Event Activity Report</td> -->
																					<!-- 																					</tr> -->

																					<tr>
																						<td><input type="checkbox"
																							id="sharefilereport" name="check103"
																							class="moduleds" value="ShareFileReport" /></td>
																						<td>Shared files access and authorization
																							monitoring</td>
																					</tr>
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="dnsreport" -->
																					<!-- 																							name="check103" class="moduleds" -->
																					<!-- 																							value="DnsReport" /></td> -->
																					<!-- 																						<td>DNS Report</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="remediationreport" name="check103" -->
																					<!-- 																							class="moduleds" value="RemediationReport" /></td> -->
																					<!-- 																						<td>Remediation Recommendation Reports</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="threatcorrelation" name="check103" -->
																					<!-- 																							class="moduleds" value="ThreatCorrelationReport" /></td> -->
																					<!-- 																						<td>Threat Correlation Report</td> -->
																					<!-- 																					</tr> -->
																					<tr>
																						<td><input type="checkbox"
																							id="useractivityreport" name="check103"
																							class="moduleds" value="UserActivityReport" /></td>
																						<td>User Activity Report</td>
																					</tr>
																					<tr>
																						<td><input type="checkbox"
																							id="userauthenticationreport" name="check103"
																							class="moduleds" value="UserAuthenticationReport" /></td>
																						<td>User Authentication Report</td>
																					</tr>
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="actiontakenreport" name="check103" -->
																					<!-- 																							class="moduleds" value="ActionTakenReport" /></td> -->
																					<!-- 																						<td>Action Taken Report</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="maliciousnetworkreport" name="check103" -->
																					<!-- 																							class="moduleds" value="MaliciousNetworkReport" /></td> -->
																					<!-- 																						<td>Malicious Network Communication Report</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="filedeletionreport" name="check103" -->
																					<!-- 																							class="moduleds" value="FileDeletionReport" /></td> -->
																					<!-- 																						<td>File Deletion Alerts and User -->
																					<!-- 																							Identification Report</td> -->
																					<!-- 																					</tr> -->
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="UserAuditReport" name="check103" -->
																					<!-- 																							class="moduleds" value="UserAuditReport" /></td> -->
																					<!-- 																						<td>User Audit Report</td> -->

																					<!-- 																					</tr> -->


																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" -->
																					<!-- 																							id="misreport" name="check103" -->
																					<!-- 																							class="moduleds" value="MISReport" /></td> -->
																					<!-- 																						<td>MIS Report</td> -->
																					<!-- 																					</tr> -->
																				</tbody>

																			</table>
																		</div>
																	</div>
																</div>


															</div>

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
						</div>

					</div>
				</div>



				<!-- content-wrapper ends -->
				<!-- partial:partials/_footer.jsp -->
				<!-- 				<div> -->
				<%-- 					<jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>
				<!-- 				</div> -->
				<!-- partial -->

				<!-- main-panel ends -->

				<!-- page-body-wrapper ends -->
			</div>
		</div>
	</div>

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />

	<script
		src="<%=request.getContextPath()%>/static/assets/js/CreateApplicationUser.js"></script>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/highcharts.js"></script> --%>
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
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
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
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
	<script type="text/javascript">
		// 		window.onload = function() {
		// 			$('#admin').show();
		// 			$('#report').hide();

		// 		}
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
			$('#treeDiv').hide();
		});
	</script>
	<script type="text/javascript">
		// 		window.onload = function() {
		// 			var html = '<font style="font-size: 13px"> Admin Panel</font>';
		// 			document.getElementById("b1").innerHTML = html;
		// 		}
	</script>

</body>
</html>