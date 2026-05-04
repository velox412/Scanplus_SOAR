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
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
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

.swal2-modal .swal2-content {
	color: #000000;
}

.swal2-modal {
	border: 2px solid gray;
	margin-left: 48%;
	margin-top: 10%
}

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






























































































































































:















































































 















































































0
.75rem















































































 















































































!
important






























































































































































;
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
border-color
























































































































































:












































































 












































































#6c757d00
























































































































































;
background-color
























































































































































:












































































 












































































#6c757d45
























































































































































;
}
.dark-mode .btn-app, .dark-mode .btn-default {
	border-color: #6c757d00;
	background-color: #6c757d45;
}
.dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus) {
    border-color: #6c757d00;
    background-color: #6c757d45;
}
.dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus) {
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
	<div
		class="nirvana-content-bg-color nirvana-stick-to-top container-scroller"
		style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div
			class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: 18%">

					<div class="row">
						<div class="col-md-5 " style="width: 100%; margin-top: 4%;">
							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<h3 class="nirvana-summary-title">Vulnerability
											Assessment Integration</h3>
									</center>
								</div>


								<div class="card-block"
									style="padding-top: 6%; padding-left: 3%; padding-right: 3%;">



									<div class="row">
										<div class="col-md-6">

											<div class="form-group">
												<label for="type">Select VA</label> <select id="type"
													class="form-control" onchange='Tip()'>
													<option value="-1">Please Select</option>
													<!-- <option value="virustotal">Virus Total</option>
													<option value="Alienvault">Alienvault</option> -->
													<option value="Qualys">Qualys</option>
													<option value="Rapid 7">Rapid 7</option>
													<option value="Nessus">Nessus</option>
												</select>
											</div>

										</div>


									</div>
									<!-- 	// -->
									<div class="card"
										style="display: none; background-color: #1b1d34; padding: 2%;"
										id="qualysdiv">

										<div class="row">
											<div class="col-md-6">


												<label for="qualys_name">Name</label> <input type="text"
													id="qualys_name" style="width: 100%" name="qualys_name"
													class="form-control" placeholder="Please Enter Name">
											</div>
										</div>
										<br>
										<div class="row">
											<div class="col-md-6">


												<label for="qualys_name">Username</label> <input type="text"
													style="border: 1px solid #6c757d;" id="qualys_name"
													name="qualys_name" class="form-control"
													placeholder="Enter Username">
											</div>



											<div class="col-md-6">


												<label for="qualys_Password">Password</label> <input
													type="password" id="qualys_Password" style="width: 100%"
													name="qualys_Password" class="form-control"
													placeholder="Please Enter Password">


											</div>

										</div>
										<br>

										<div class="row">

											<div class="col-md-6">


												<label for="qualys_API">API</label> <select id="qualys_API"
													name="qualys_API"
													style="height: 35px; width: 100%; margin-left: 1px; font-size: 13px;"
													data-toogle="tooltip">
													<option value="-1">Please Select API</option>

													<option value="Controls">Controls</option>
													<option value=""></option>



												</select>
											</div>

										</div>
										<br>

										<div class="row">
											<div class="col-md-6">

												<input type="checkbox" id="qualys_checkbox"
													name="qualys_checkbox" value="Bike"> <label
													for="qualys_checkbox"> Save response as file</label><br>
												<input type="checkbox" id="qualys_checkbox2"
													name="qualys_checkbox2" value="Car"> <label
													for="qualys_checkbox2"> Echo Request</label>

											</div>
										</div>
										<br>

										<div class="row">
											<div class="col-md-6">

												<label for="qualys_APIlocation">API location</label> <input
													type="text" id="qualys_APIlocation" style="width: 100%"
													name="qualys_APIlocation" class="form-control"
													placeholder="Please Enter API location">

											</div>
										</div>
										<br>


									</div>

									<!-- 	--------------------------------- -->

									<div class="card"
										style="display: none; background-color: #1b1d34; padding: 2%;"
										id="nessasdiv">

										<div class="row">
											<div class="col-md-6">


												<label for="nessas_name">Name</label> <input type="text"
													id="nessas_name" style="width: 100%" name="nessas_name"
													class="form-control" placeholder="Please Enter Name">
											</div>
										</div>
										<br>

										<div class="row">
											<div class="col-md-12">


												<label for="nessas_Authentication">Authentication
													method</label><select id="nessas_Authentication"
													name="nessas_Authentication"
													style="height: 35px; width: 100%; margin-left: 1px; font-size: 13px;"
													data-toogle="tooltip">
													<option value="-1">Please Select Authentication
														method</option>

													<option value="password">password</option>
													<option value="Thycotic">Thycotic Secret Server</option>
													<option value="Beyond Trust">Beyond Trust</option>
													<option value="Lieberman">Lieberman</option>
													<option value="Hashicorp vault">Hashicorp vault</option>
													<option value="Certrify">Certrify</option>
													<option value="Arcon">Arcon</option>



												</select>
											</div>





										</div>
										<br>

										<div class="row">
											<div class="col-md-6">

												<label for="nessas_Username">Username</label> <input
													type="text" id="nessas_Username" style="width: 100%"
													name="nessas_Username" class="form-control"
													placeholder="Please Enter Username">



											</div>


											<div class="col-md-6">


												<label for="nessas_Password">Password</label> <input
													type="password" id="nessas_Password" style="width: 100%"
													name="nessas_Password" class="form-control"
													placeholder="Please Enter Password">


											</div>

										</div>
										<br>

										<div class="row">

											<div class="col-md-6">


												<label for="nessas_Domain">Domain</label> <input type="text"
													id="nessas_Domain" style="width: 100%" name="nessas_Domain"
													class="form-control" placeholder="Please Enter Domain">


											</div>

										</div>

										<br>

										<div class="row">
											<div class="col-md-12">

												<input type="checkbox" id="nessas_checkbox"
													name="nessas_checkbox" value="Bike"> <label
													for="nessas_checkbox">Never send credentials in the
													clear</label><br> <input type="checkbox" id="nessas_checkbox2"
													name="nessas_checkbox2" value="Car"> <label
													for="nessas_checkbox2"> Do not use NTLMv1
													authenticationj</label><br> <input type="checkbox"
													id="nessas_checkbox3" name="nessas_checkbox3" value="Bike">
												<label for="nessas_checkbox3">Start the remote
													registry</label><br> <input type="checkbox"
													id="nessas_checkbox4" name="nessas_checkbox4" value="Car">
												<label for="nessas_checkbox4">Enable administrative
													shares during the scan</label>

											</div>
										</div>
										<br>


									</div>



									<!-- >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> -->


									<div class="card"
										style="display: none; background-color: #1b1d34; padding: 2%;"
										id="rapid7">

										<div class="row">
											<div class="col-md-6">


												<label for="rapid7_name">Name</label> <input type="text"
													id="rapid7_name" style="width: 100%" name="rapid7_name"
													class="form-control" placeholder="Please Enter Name">
											</div>






											<div class="col-md-6">

												<label for="rapid7_Username">Username</label> <input
													type="text" id="rapid7_Username" style="width: 100%"
													name="rapid7_Username" class="form-control"
													placeholder="Please Enter Username">



											</div>
										</div>
										<br>

										<div class="row">

											<div class="col-md-6">


												<label for="rapid7_Password">Password</label> <input
													type="password" id="rapid7_Password" style="width: 100%"
													name="rapid7_Password" class="form-control"
													placeholder="Please Enter Password">


											</div>



											<div class="col-md-6">


												<label for="rapid7_Host">Host</label> <input type="text"
													id="rapid7_Host" style="width: 100%" name="rapid7_Host"
													class="form-control" placeholder="Please Enter Host">


											</div>

										</div>

										<br>

										<div class="row">

											<div class="col-md-6">


												<label for="rapid7_Silo">Silo ID(optional)</label> <input
													type="text" id="rapid7_Silo" style="width: 100%"
													name="rapid7_Silo" class="form-control"
													placeholder="Please Enter Silo ID">


											</div>

										</div>

										<br>

										<div class="row">
											<div class="col-md-12">

												<input type="checkbox" id="rapid7_checkbox"
													name="rapid7_checkbox" value="Bike"> <label
													for="rapid7_checkbox">Use Kenna Virtual Tunnel</label><br>
												<input type="checkbox" id="rapid7_checkbox2"
													name="rapid7_checkbox2" value="Car"> <label
													for="rapid7_checkbox2">Use Kenna Agent</label>

											</div>
										</div>
										<br>


									</div>


									<!-- >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> -->

									<div class="row">

										<div class="col-md-6" id='Server_Ip'>
											<div class="form-group">
												<label for="maxeps">Server Ip</label>
												<div class="form-group">
													<input type='text' name='Maxeps' class='form-control'
														id='Maxeps'>
												</div>
											</div>
										</div>
										<div class="col-md-6" id='Port'>

											<div class="form-group">
												<label for="dailystrge">Port</label>
												<div class="form-group">
													<input type='text' name='Dailystrge' class='form-control'
														id='Dailystrge' maxlength="10">
												</div>
											</div>

										</div>

									</div>
									<!--  // -->
									<div class="row">
										<div class="col-md-12" id='Auth_Key'>
											<div class="form-group">
												<label for="maxeps">Auth_Key</label>
												<div class="form-group">
													<input type='text' name='Maxeps' class='form-control'
														id='Maxeps'>
												</div>
											</div>
										</div>
									</div>

									<div class="row">
										<div class="col-md-6" id='TIPServer'>
											<div class="form-group">
												<label for="maxeps">TIP Server</label>
												<div class="form-group">
													<input type='text' name='Maxeps' class='form-control'
														id='Maxeps'>
												</div>
											</div>
										</div>

										<!-- 				<div class="row">
										<div class="col-md-6" id='Maxeps1'>
											<div class="form-group">
												
												<div class="form-group">
													  <input type="checkbox" id="check1" name="check1" value="check1">
												</div>
											</div>
										</div>
									</div> -->
									</div>
									<br>
									<div class="row" style="margin-left: 30%; margin-top: 3%;">
										<br> <br>
										<center>
											<input type="button" class="btn btn-primary m-t-10"
												id="submit-user" name="submit-user" value="Submit"
												tabindex="9" style="margin-top: -38%;">&nbsp; <input
												type="reset" class="btn btn-primary m-t-10" id="reset-user"
												name="reset-user" value="Reset" tabindex="10"
												style="margin-top: -38%; margin-right: -29%;">
										</center>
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

	<script src="<%=request.getContextPath()%>/static/assets/js/va.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>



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
</body>
</html>