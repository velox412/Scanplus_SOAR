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
.multiselect-container {
/* 	width: 100%; */
	max-height: 200px;
	overflow-x: hidden;
	overflow-y: auto;
	
}
.btn-group {
    height: 36px;
   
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
.card-title {

    float: none !important;
   text-align: center !important;
   
   color: #fff !important;

/*     margin-bottom: 8% !important; */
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
				<div class="nirvana-content-bg-color content-wrapper" style="margin-left:35%">

					<div class="row">
						<div class="col-md-6 " style="width: 100%">
							<div class="nirvana-card-color card">
								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Mail Alert</span>
									</center>
								</div>
								<div class="card-body">
									
									<div class="row">

										<div class="col-md-6">

											<label for="function1">Function Name</label>
											<div id="func2"
												style="border: 1px solid #2c2e33; border-radius: 2px;">
												<select
													style=" border: 1px solid #2c2e33; border-radius: 2px;"
													class='form-control' name='functionname'
													id='functionname' placeholder='Please Select function name'
													multiple="multiple">
													<option value="Network">Network</option>
													<option value="ProcessExecution">ProcessExecution</option>
													<option value="configchange">Configchange</option>
													<option value="RegWrite">RegWrite</option>
													<option value="Malware">Malware</option>
													


												</select>
											</div>
										</div>
										<div class="col-md-6">

											<label for="bname">Branch Name</label>
											<div id="branch1"
												style="  border: 1px solid #2c2e33; border-radius: 2px;">
												<select
													style=" border: 1px solid #2c2e33; border-radius: 2px;"
													class="form-control" id="branchname1" name="branchname1"
													multiple="multiple">
													<!--                                                <option value="">-- Please Select --</option>-->
												</select>
											</div>
										</div>
									</div>
								
									<div class="row">
										<div class="col-md-6">
											<label for="escMail">Escalator Email ID</label><label
												id="escmaillabel"></label>
											<div id="esc_mailID">
												<input 
													type="text" id="esc_mail" class="form-control"
													name="esc_mail" data-toogle="tooltip"
													placeholder="Enter Escalator Mail">
											</div>
										</div>
										<div class="col-md-6">
											<label for="escMailcc">Escalator Email CC ID</label><label
												id="escmailcclable1"></label>
											<div id="esc_mailccID">
												<input type="text"
													
													id="esc_mailcc" class="form-control" name="esc_mailcc"
													data-toogle="tooltip" placeholder="Enter Escalator Mail CC">
											</div>
										</div>
									</div>
								
									<div class="row">
										<div class="col-md-6">
											<label for="cname2">Contact Number</label>
											<div id="phnno">
												<input type="text" id="cname"
													
													class="form-control" name="cname" data-toogle="tooltip"
													placeholder="Enter Contact number">
											</div>
										</div>
										<div class="col-md-6">
											<label for="Time1">Time(HH:MM)</label><label id="lesstime"></label>

											<input type="text" id="Time"
												
												class="form-control timepicker12" name="Time" value="00:07"
												data-toogle="tooltip" placeholder="Enter Time">

										</div>
									</div>
									<br>
									<div class="row">
										<div class="col-md-6">
											<label for="mailActive1">Mail Active:</label>
											<!--                                                <input type="text"  id="mailActive" tabindex="6" class="form-control" name="mailActive" data-toogle="tooltip" placeholder="Enter Mail Active" >-->
											Yes: <input type="radio" name="mail" value="yes" checked>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
											No: <input type="radio" name="mail" value="No">
										</div>
										<div class="col-md-6">
											<label for="smsActive1">SMS Active:</label>

											<!--                                                <input type="radio" id="smsActive" tabindex="7" class="form-control" name="smsActive"  data-toogle="tooltip" placeholder="Enter SMS Active">-->
											Yes: <input type="radio" name="SMS" value="yes" checked>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
											No: <input type="radio" name="SMS" value="No">
										</div>
									</div>


									<br> <br>
									<div class="row">
										<div class="col-lg-4"></div>
										<div class="col-lg-4">
											<div class="login-horizental" id="my_centered_buttons">
												<input type="button" class="btn btn-primary m-t-10"
													id="submit-btnAlert" name="submit-btnAlert" value="Submit">&nbsp;&nbsp;
												<input type="button" class="btn btn-primary m-t-10"
													id="resetbtnAlert" name="resetbtnAlert" value="Reset">
											</div>

										</div>
									</div>
									<br>
								</div>
							</div>
							<br>
							<div class="col-md-2"></div>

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
		src="<%=request.getContextPath()%>/static/assets/js/alertconfig1.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->

	<!-- endinject -->
	<!-- Plugin js for this page -->
		<script src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>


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