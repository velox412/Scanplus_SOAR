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
<!-- Bootstrap 3.3.7 -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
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
<!-- timepicker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap-timepicker.min.css">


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
.btn-group {
    height: 36px;
   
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

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

::-webkit-scrollbar-thumb {
	border-radius: 8px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #63676b;
}

label:not(.form-check-label):not(.custom-file-label) {
	font-size: 0.75rem !important;
}

.form-control {
	font-size: 0.75rem !important;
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
.dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus) {
    border-color: #6c757d00;
    background-color: #6c757d38;
}
.btn, .fc .fc-button-group > .btn, .fc .btn-group > button, .fc .fc-button-group > button, .ajax-upload-dragdrop .btn-group > .ajax-file-upload, .fc .ajax-upload-dragdrop .fc-button-group > .ajax-file-upload, .ajax-upload-dragdrop .fc .fc-button-group > .ajax-file-upload, .swal2-modal .swal2-buttonswrapper .btn-group > .swal2-styled, .fc .swal2-modal .swal2-buttonswrapper .fc-button-group > .swal2-styled, .swal2-modal .swal2-buttonswrapper .fc .fc-button-group > .swal2-styled, .wizard > .actions .btn-group > a, .fc .wizard > .actions .fc-button-group > a, .wizard > .actions .fc .fc-button-group > a, .btn-group-vertical > .btn, .fc .btn-group-vertical > button, .ajax-upload-dragdrop .btn-group-vertical > .ajax-file-upload, .swal2-modal .swal2-buttonswrapper .btn-group-vertical > .swal2-styled, .wizard > .actions .btn-group-vertical > a {
    position: relative;
    flex: 1 1 auto;
}
button:not(:disabled), [type="button"]:not(:disabled), [type="reset"]:not(:disabled), [type="submit"]:not(:disabled) {
    cursor: pointer;
    border-color: #6c757d00;
    background-color: #6c757d38;
}
.row {
    display: flex;
    flex-wrap: wrap;
    margin-right: -0.75rem;
    margin-left: -0.75rem;
    padding-top: 0.5rem;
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
	<div class="nirvana-content-bg-color container-scroller" style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper" style="margin-left: 35%">

					<div class="row">
						<div class="col-md-6 " style="width: 100%">
							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Add Action</span>
									</center>
								</div>


								<div class="card-body">

									<div class="row">
										<div class="col-md-6">
											<div style="">
												<label for="rulenameupdate">Action ID</label> <input
													type="text" id="actionid" tabindex="1" style=""
													name="actionid" class="form-control"
													placeholder="Enter Action ID" tabindex="2">
											</div>
										</div>

										<div class="col-md-6">
											<label for="sevieritytype" style="">Action Name</label>
											<!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
											<div id="sourceSevierity" style="">
												<select id="actionname" name="actionname"
													class="form-control" style="border: 1px solid #6c757d00;"
													data-toogle="tooltip">
													<option value="-1">Please Action Name</option>
													<option value="Add Domain User To Group">Add
														Domain User To Group</option>
													<option value="Add Local User To Group">Add Local
														User To Group</option>
													<option value="Add User-Defined Group Element">Add
														User-Defined Group Element</option>
													<option value="Append Test To File">Append Test To
														File</option>
													<option value="Block IP">Block IP</option>
														<option value="Block Port">Block Port</option>
													<option value="Create User Account">Create User
														Account</option>
													<option value="Create User Group">Create User
														Group</option>
													<option value="Delete User Account">Delete User
														Account</option>
													<option value="Delete User Group">Delete User
														Group</option>
													<option value="Detach USB Device">Detach USB
														Device</option>
													<option value="Disable Domain User Account">Disable
														Domain User Account</option>
													<option value="Disable Local User Account">Disable
														Local User Account</option>
													<option value="Disable Networking">Disable
														Networking</option>
													<option value="Disable Window Machine Account">Disable
														Window Machine Account</option>
													<option value="Enable Domain User Account">Enable
														Domain User Account</option>
													<option value="Enable Local User Account">Enable
														Local User Account</option>
													<option value="Enable Windows Machine Account">Enable
														Windows Machine Account</option>
													<option value="Incident Alert">Incident Alert</option>
													<option value="Infer Alert">Infer Alert</option>
													<option value="Kill Process By ID">Kill Process By
														ID</option>
													<option value="Kill Process By Name">Kill Process
														By Name</option>
													<option value="Log Off User">Log Off User</option>
													<option value="Remove Domain User From Group">Remove
														Domain User From Group</option>
													
													<option value="Remove Local User From Group">Remove
														Local User From Group</option>
													<option value="Remove User-Defined Group Element">Remove
														User-Defined Group Element</option>
													<option value="Reset User Account Password">Reset
														User Account Password</option>
													<option value="Restart Machine">Restart Machine</option>
													<option value="Restart Windows Service">Restart
														Windows Service</option>
													<option value="Send Email Message">Send Email
														Message</option>
													<option value="Send Popup Message">Send Popup
														Message</option>
													<option value="Send SNMP Trap Alert">Send SNMP
														Trap Alert</option>
												</select>
											</div>
										</div>
									</div>
									<br>
									<div class="row">
										<div class="col-md-6">
											<label for="sevieritytype" style="">Action Type</label>
											<!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
											<div id="sourceSevierity" style="">
												<select id="actiontype" name="actiontype"
													class="form-control" style="border: 1px solid #6c757d00;"
													data-toogle="tooltip">
													<option value="-1">Please Select Action Type</option>
													<option value="prevent">Prevent</option>
													<option value="allow">Allow</option>
													<option value="drop">Drop</option>
													<option value="raise">Raised</option>

												</select>
											</div>
										</div>
										<div class="col-md-6">
											<div style="">
												<label for="sourcetype">Action SubType</label>
												<div class="form-group" id="Setsourcetype" style="">
													<div id="sourceSevierity" style="">
														<select id="actionsubtype" name="actionsubtype"
															class="form-control"
															style="width: 100%; height: 36px; margin-left: 0%; border: 1px solid #6c757d00;"
															data-toogle="tooltip">
															<option value="-1">Please Select Action SubType</option>
															<option value="source_ip">SourceIP</option>
															<option value="source_port">SourcePort</option>
															<option value="process">Process</option>
															<option value="user">User</option>
															<option value="group">Group</option>
															<option value="window">Window</option>
															<option value="alert">Alert</option>
															<option value="message">Message</option>
															<option value="usb">USB</option>
															<option value="ticket">Ticket</option>

														</select>
													</div>
												</div>
											</div>
										</div>

										<div class="row">

											<div class="col-md-6">
												<label for="sevieritytype" style="margin-left: 6%">Message
												</label>
												<!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
												<div class="col-md-6" style="margin-left: 1%">
													<!-- 													<input type="text" id="msg" name="msg" value="" /> -->
													<textarea rows="" cols="" id="msg" name="msg"
														style="width: 381%; height: 36px;" class="form-control"
														placeholder="Enter Message"></textarea>
												</div>
											</div>
											<div class="col-md-6" style="margin-left: 57%; margin-top: -14%;">
												<label for="sevieritytype" style="margin-left: 35%">Param
												</label>
												<!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
												<div class="col-md-6">
													<input type="text" id="param" tabindex="1"
														style="margin-left: 75%; width: 381%; height: 36px;"
														name="param" class="form-control"
														placeholder="Enter Param" tabindex="2">
												</div>
											</div>
											<br> <br>
										</div>

										<div class="row" style="margin-left: 37%; margin-top: 3%;">
											<br> <br>
											<center>
												<input type="button" class="btn btn-primary m-t-10"
													id="addaction1" name="addaction1" value="Submit"
													tabindex="9">&nbsp; <input type="reset"
													class="btn btn-primary m-t-10" id="resetaction"
													name="resetaction" value="Reset" tabindex="10">
											</center>
										</div>
										<br>
									</div>
								</div>
								<br>
								<div class="col-md-2"></div>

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
		src="<%=request.getContextPath()%>/static/assets/js/addaction1.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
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
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<!-- timepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap-timepicker.js"></script>
	<script type="text/javascript">
		window.onload = function() {
			var html = '<font style="font-size: 13px"> Admin Panel</font>';
			document.getElementById("b1").innerHTML = html;
		}
	</script>


</body>
</html>