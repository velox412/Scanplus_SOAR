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

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/assests/css/select2.min.css">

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
	min-height: 37px;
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

/* Fix for dropdown positioning and display */ 
         .navbar .navbar-menu-wrapper .navbar-nav .nav-item.dropdown .dropdown-menu { 
             position: absolute !important; 
             right: 0 !important;
            left: auto !important; 
             top: 100% !important; 
             z-index: 1000 !important; 
         } 
        
         .navbar .navbar-menu-wrapper .navbar-nav .nav-item.dropdown .dropdown-menu.show { 
             display: block !important; 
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
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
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
							href="/ScanPlus-SOAR/dashboard/Alerts"
							style="background: none; border: none; margin-bottom: 0px; margin-top: 9px; color: white; margin-left: -36%;">
							<i class="fa fa-arrow-left" aria-hidden="true"></i>
						</a>
					</div>

					<div class="row">
						<div class="col-md-5 " style="width: 100%">
							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<h3 class="nirvana-summary-title">Create Application User</h3>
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
														placeholder="Enter User Name" id='username' maxlength="12">
												</div>
											</div>
											<div id="confirmpassword"
												style="margin-top: 11%; display: none;">
												<div class="form-group">

													<label for="cpassword2">Confirm Password</label>
													<div class="form-group">
														<input type="hidden" id="passnotmatch2">
														<div id="wrapper">
															<div class="form-group has-feedback pull-left">
																<input type='password' style='width: 116%;'
																	name='cpassword2' id='cpassword2' class='form-control'
																	onfocusout="checkPass2();"
																	placeholder="Enter Confirm Password"> <i
																	style="margin-left: 90%;" class="mdi mdi-eye"></i><span
																	id="note2" style="display: none;"></span>

															</div>
														</div>

													</div>
												</div>
											</div>
										</div>
										<div class="col-md-6">
											<label for="password">Password</label>&nbsp;&nbsp;&nbsp;<label
												id="label"></label>
											<div class="form-group">
												<input type="hidden" id="length">

												<div id="">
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

									<div class="row" id="First_div">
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

										<!-- 										<div class="col-md-6"> -->
										<!-- 											<label for="branch_name45">Branch Name</label> -->
										<!-- 											<div id="branch_Div45" class="form-group" -->
										<!-- 												style="width: 105%;"> -->
										<!-- 												<select class="form-control" id="branch_name45" -->
										<!-- 													name="branch_name45" multiple="multiple" -->
										<!-- 													data-toggle="tooltip"> -->
										<!-- 												</select> -->
										<!-- 											</div> -->
										<!-- 											<br> -->
										<!-- 										</div> -->

									</div>
									<div class="row" id="Second_div" style="display: none;">
										<div class="col-md-6">
											<div class="form-group">
												<label for="type">Type</label> <select id="type_sec"
													class="form-control" onchange="getScopeType();">
													<option value="">Please Select</option>
													<option value="admin">Admin</option>
													<option value="user">User</option>
												</select>
											</div>
										</div>

										<!-- 										<div class="col-md-6"> -->
										<!-- 											<label for="branch_name45_2">Branch Name</label> -->
										<!-- 											<div id="branch_Div45_2" class="form-group" -->
										<!-- 												style="width: 105%;"> -->
										<!-- 												<select class="form-control" id="branch_name45_2" -->
										<!-- 													name="branch_name45_2" multiple="multiple" -->
										<!-- 													data-toggle="tooltip"> -->
										<!-- 												</select> -->
										<!-- 											</div> -->
										<!-- 											<br> -->
										<!-- 										</div> -->




									</div>

									<div class="row">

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



									<div class="modal fade bs-example-modal-lg modal-default1111"
										id="modal-default" tabindex="-1" role="dialog"
										aria-labelledby="myLargeModalLabel" aria-hidden="true">
										<div class="modal-dialog">
											<div class="nirvana-card-color modal-content">

												<!-- 												<div class="modal-header"> -->
												<!-- 													<button type="button" class="close" data-dismiss="modal" -->
												<!-- 														aria-label="Close" style="margin-right: 10px"> -->
												<!-- 														<span aria-hidden="true">&times;</span> -->
												<!-- 													</button> -->
												<!-- 													<h4 class="modal-title" id="myLargeModalLabel" -->
												<!-- 														style="font-size: 0.95rem">Manage Application User -->
												<!-- 														Module</h4> -->
												<!-- 												</div> -->

												<div class="modal-header">
													<button type="button" class="close" data-dismiss="modal"
														aria-label="Close" style="margin-right: -84%">
														<span aria-hidden="true">&times;</span>
													</button>
													<h5 class="modal-title" id="myLargeModalLabel"
														style="margin-right: 30%">Manage Application User
														Module</h5>
												</div>

												<div class="modal-body" style="">
													<div class="row">
														<div class="col-md-12">
															&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
															<br> <br> <input type="checkbox" id="checkAll"
																name="check" class="moduleds1">Check All <br>
															<br>
														</div>
													</div>

													<div class="row">
														<input type="hidden" id="username" name="username">
														<div class="col-md-6">
															<div class="panel-group" id="accordion1" role="tablist"
																aria-multiselectable="true">
																<div class="panel panel-default">
																	<div class="panel-heading" role="tab" id="headingTwo"
																		data-bs-toggle="collapse"
																		data-bs-target="#collapseTwo"
																		style="color: white; background-color: #88a9d53b; padding: 0.56rem 0.75rem; font-size: 0.875rem; font-weight: 450; line-height: 1; border: 1px solid #2c2e33; border-radius: 2px; cursor: pointer;">
																		<span style="color: #e97531;">Admin</span>
																	</div>
																	<div id="collapseTwo" class="accordion-body collapse"
																		role="tabpanel" aria-labelledby="headingTwo"
																		style="width: 100%; color: white; background-color: #2A3038; padding: 0.56rem 0.75rem; font-size: 0.875rem; font-weight: 500; line-height: 1; border: 1px solid #2c2e33; border-radius: 2px;">
																		<div class="panel-body">
																			<table id="Listing_Copy2" style="width: 100%;"
																				class="form-group">
																				<tbody>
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
																					<!-- 																					<tr> -->
																					<!-- 																						<td><input type="checkbox" id="Playbookshow" -->
																					<!-- 																							name="check102" class="moduleds" -->
																					<!-- 																							value="Playbookshow" /></td> -->
																					<!-- 																						<td>Playbook</td> -->
																					<!-- 																					</tr> -->
																					<tr>
																						<td><input type="checkbox" id="PlaybookPage"
																							name="check102" class="moduleds"
																							value="PlaybookPage" /></td>
																						<td>Playbooks Response</td>
																					</tr>
																					<tr>
																						<td><input type="checkbox"
																							id="CreatePlaybookWorkFlow" name="check102"
																							class="moduleds" value="CreatePlaybookWorkFlow" /></td>
																						<td>Playbooks Automation</td>
																					</tr>

																					<tr>
																						<td><input type="checkbox" id="ShowAllCases"
																							name="check102" class="moduleds"
																							value="ShowAllCases" /></td>
																						<td>Cases</td>
																					</tr>
																					<tr>
																						<td><input type="checkbox" id="Actionrule"
																							name="check103" class="moduleds"
																							value="Actionrule" /></td>
																						<td>Rules Configure Dashboard</td>
																					</tr>

																					<tr>
																						<td><input type="checkbox"
																							id="taskListStatus" name="check103"
																							class="moduleds" value="taskListStatus" /></td>
																						<td>Incident Assign Dashboard</td>
																					</tr>

																					<tr>
																						<td><input type="checkbox"
																							id="Vulnerabilitydashboard" name="check103"
																							class="moduleds" value="Vulnerabilitydashboard" /></td>
																						<td>Vulnerability Dashboard</td>
																					</tr>
																				</tbody>
																			</table>
																		</div>
																	</div>
																</div>
															</div>
														</div>
														<div class="col-md-6">
															<div class="panel-group" id="accordion2" role="tablist"
																aria-multiselectable="true">
																<div class="panel panel-default">
																	<div class="panel-heading" role="tab" id="headingThree"
																		data-bs-toggle="collapse"
																		data-bs-target="#collapseThree"
																		style="color: white; background-color: #88a9d53b; padding: 0.56rem 0.75rem; font-size: 0.875rem; font-weight: 450; line-height: 1; border: 1px solid #2c2e33; border-radius: 2px; cursor: pointer;">
																		<span style="color: #e97531;">Report</span>
																	</div>
																	<div id="collapseThree" class="accordion-body collapse"
																		role="tabpanel" aria-labelledby="headingThree"
																		style="width: 100%; color: white; background-color: #2A3038; padding: 0.56rem 0.75rem; font-size: 0.875rem; font-weight: 500; line-height: 1; border: 1px solid #2c2e33; border-radius: 2px;">
																		<div class="panel-body">
																			<table id="Listing_Copy3" style="width: 100%;"
																				class="form-group">
																				<tbody>
																					<tr>
																						<td><input type="checkbox" id="ActionReport"
																							name="check103" class="moduleds"
																							value="ActionReport" /></td>
																						<td>Action Report</td>
																					</tr>

																					<tr>
																						<td><input type="checkbox" id="SLPReport"
																							name="check103" class="moduleds"
																							value="SLPReport" /></td>
																						<td>SLA Report</td>
																					</tr>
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
			</div>
		</div>
	</div>

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<script
		src="<%=request.getContextPath()%>/resources/assests/js/jquery.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/bootstrap.bundle.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/assests/js/select2.min.js"></script>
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
	<script>
		$(document).ready(function() {
			// Toggle collapse on clicking Admin or Report headings
			$('#headingTwo').on('click', function() {
				$('#collapseTwo').collapse('toggle');
			});

			$('#headingThree').on('click', function() {
				$('#collapseThree').collapse('toggle');
			});

			// "Select All" functionality for checkboxes
			$('#checkAll').on('click', function() {
				$('input[name="check102"]').prop('checked', this.checked);
			});
		});
	</script>
<script>
    $(document).ready(function() {
        console.log('Document ready - initializing dropdowns');
        
        // Initialize datetimepicker
        if ($.fn.datetimepicker) {
            $('#datetimepicker').datetimepicker({
                icons: { time: "fa fa-clock-o", date: "fa fa-calendar", up: "fa fa-arrow-up", down: "fa fa-arrow-down" }
            });
        }

        // Manual dropdown initialization as fallback
        $('#profileDropdown').on('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            var $dropdown = $(this).next('.dropdown-menu');
            var isShowing = $dropdown.hasClass('show');
            
            // Close all other dropdowns
            $('.dropdown-menu').removeClass('show');
            $('.dropdown-toggle').attr('aria-expanded', 'false');
            
            if (!isShowing) {
                $dropdown.addClass('show');
                $(this).attr('aria-expanded', 'true');
                console.log('Dropdown shown manually');
            } else {
                $(this).attr('aria-expanded', 'false');
                console.log('Dropdown hidden manually');
            }
        });

        // Close dropdown when clicking outside
        $(document).on('click', function(e) {
            if (!$(e.target).closest('.dropdown').length) {
                $('.dropdown-menu').removeClass('show');
                $('.dropdown-toggle').attr('aria-expanded', 'false');
            }
        });

        // Test if Bootstrap dropdown is working
        if ($.fn.dropdown) {
            console.log('Bootstrap dropdown plugin is available');
            // Initialize Bootstrap dropdowns
            $('.dropdown-toggle').dropdown();
        } else {
            console.warn('Bootstrap dropdown plugin NOT available - using manual implementation');
        }
    });

    // Fallback functions
    window.filterPlaybooks = window.filterPlaybooks || function() {
        console.log('filterPlaybooks function called');
    };
    
    window.clearSearch = window.clearSearch || function() {
        console.log('clearSearch function called');
    };
    
    window.onclickseverity = window.onclickseverity || function(value) {
        console.log('onclickseverity called with:', value);
    };
</script>
</body>
</html>