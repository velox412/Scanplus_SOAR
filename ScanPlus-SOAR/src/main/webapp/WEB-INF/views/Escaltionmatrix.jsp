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
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap-timepicker.min.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
	
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">		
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
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<!-- inject:css -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.css"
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
										<span class="nirvana-summary-title" style="color: #e97531;">MIS Report Configuration</span>
									</center>
								</div>


								<div class="card-body">

									<div class="row">
										

										<div class="col-md-6">
											<label for="sevieritytype" style="">Customer Name</label>
										
											<div id="sourceSevierity" style="">
												<select id="actionname" name="actionname"
													class="form-control" style="border: 1px solid #6c757d00;"
													data-toogle="tooltip">
													<option value="-1">Please Action Name</option>
													<option value="Add Domain User To Group">Snehal</option>
													<option value="Add Local User To Group">Sakshi</option>
													<option value="Add User-Defined Group Element">Sumukh</option>
													<option value="Add User-Defined Group Element">Payal</option>
													<option value="Add User-Defined Group Element">Akash</option>
												</select>
											</div>
										</div>
										
										<div class="col-md-6">
											<label for="moduleName" style="">Module Name</label>
												<select id="modulename" name="modulename" multiple="multiple"
													class="form-control" style="border: 1px solid #6c757d00;"
													data-toogle="tooltip" >
													<option value="Threat">Threat</option>
													<option value="Alert">Alert</option>
													<option value="Warning">Warning</option>
													<option value="Health">Health</option>
													<option value="SLA">SLA</option>
												</select>
											
										</div>
									</div>
									<br>
									<div class="row">
										<div class="col-md-6">
											<label for="sevieritytype" style="">Criticality</label>
										
											<div id="sourceSevierity" style="">
												<select id="actiontype" name="actiontype"
													class="form-control" style="border: 1px solid #6c757d00;"
													data-toogle="tooltip">
													<option value="-1">Please Select Action Type</option>
													<option value="High">High</option>
													<option value="Low">Low</option>
													<option value="Medium">Medium</option>
													

												</select>
											</div>
										</div>
										<div class="col-md-6">
											<div style="">
												<label for="sourcetype">Send SMS</label>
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
										<div class="col-md-6">
											<label for="sevieritytype" style="">Escalator 1</label>
										
											<div id="sourceSevierity" style="">
												<select id="Escalator1" name="Escalator1"
													class="form-control" style="border: 1px solid #6c757d00;"
													data-toogle="tooltip">
													
												</select>
											</div>
										</div>
										
										<div class="col-md-6">
											<label for="sevieritytype" style="">Escalator 2</label>
										
											<div id="sourceSevierity" style="">
												<select id="Escalator2" name="Escalator2"
													class="form-control" style="border: 1px solid #6c757d00;"
													data-toogle="tooltip">
													
												</select>
											</div>
										</div>
										<div class="col-md-6">
										<br>
													<label>Escalation Time(Hrs and Minutes)</label>
													<div class="input-group date" style="width: 100%">
														<input placeholder="Time" id="startTime" type="text"
															class="form-control timepicker12" name="startTime"
															value="00:00" style="width: 100px;">
													</div>
											
										</div>
										<div class="col-md-6">
										<br>
													<label>Escalation Time(Hrs and Minutes)</label>
													<div class="input-group date" style="width: 100%">
														<input placeholder="Time" id="startTime" type="text"
															class="form-control timepicker12" name="startTime"
															value="00:00" style="width: 100px;">
													</div>
													<br>
											
										</div>
									
										<div class="col-md-6">
											<label for="sevieritytype" style="">Escalator 3</label>
										
											<div id="sourceSevierity" style="">
												<select id="Escalator3" name="Escalator3"
													class="form-control" style="border: 1px solid #6c757d00;"
													data-toogle="tooltip">
													
												</select>
											</div>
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

			
			</div>
		</div>
	</div>
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
     
     
   
	<script
		src="<%=request.getContextPath()%>/static/assets/js/Escalator.js"></script>	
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

	<%-- <script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script> --%>
		<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>


	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>


	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
		
<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
		
		
		
		 <!-- window.onload = function() {
			var html = '<font style="font-size: 13px"> Admin Panel</font>';
			document.getElementById("b1").innerHTML = html;
		} -->
		


</body>
</html>