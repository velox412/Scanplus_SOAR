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
<!-- Font Awesome Icons -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<!--  <link rel="stylesheet" -->
<!-- 	href="https://cdnjs.cloudflare.com/ajax/libs/jstree/3.2.1/themes/default/style.min.css" /> -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/jstree/dist/themes/default/style.css"
	type="text/css" />

<!-- <link -->
<%-- 	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css" --%>
<!-- 	rel="stylesheet" type="text/css"> -->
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

/* .form-group btn-group{ */
/* 	width: 216%; */
/* } */
.multiselect-container {
	/* 	width: 100%; */
	max-height: 160px;
	overflow-x: hidden;
	overflow-y: auto;
}

.
.multiselect.dropdown-toggle {
	width: 100%; /* Set the desired width */
}

/* Increase the width of the multiselect container */
.multiselect-container {
	width: 100%; /* Set the desired width */
	max-width: none; /* Override any max-width restriction */
}

/* Increase the width of the search input field */
.multiselect-search {
	width: 100%; /* Set the desired width */
}

/* Increase the width of the selected text area */
.multiselect-selected-text {
	width: 100%; /* Set the desired width */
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

/* .dark-mode .custom-file-label, .dark-mode .custom-file-label::after, */
/* 	.dark-mode .form-control:not (.form-control-navbar ):not (.form-control-sidebar */
/* 	):not (.is-invalid ):not (:focus ) { */
/* 	/* border-color: #6c757d; */
/* 	border: 1px solid #6c757d; */
/* } */
.dark-mode


 


.custom-file-label, .dark-mode


 


.custom-file-label




:




:after, .dark-mode


 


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


 


) {
	border-color: #6c757d00;
	background-color: #6c757d45;
}

.dark-mode .btn-app, .dark-mode .btn-default {
	background-color: #6c757d45;
	border-color: #6c757d00;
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

#branch_Div45d .btn-group {
	min-height: 39px;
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

.nirvana-card-color {
	background-color: #13152a !important;
}

.nirvana-content-bg-color {
	background-color: #1e1e2f !important;
}

element.style {
	display: block;
}

.datetimepicker>div {
	display: none;
}

.datetimepicker>div {
	display: none;
}

.btn, .fc button, .ajax-upload-dragdrop .ajax-file-upload, .swal2-modal .swal2-buttonswrapper .swal2-styled,
	.swal2-modal .swal2-buttonswrapper .swal2-styled.swal2-confirm,
	.swal2-modal .swal2-buttonswrapper .swal2-styled.swal2-cancel, .wizard>.actions a,
	.btn-group.open .dropdown-toggle, .fc .open.fc-button-group .dropdown-toggle,
	.btn:active, .fc button:active, .ajax-upload-dragdrop .ajax-file-upload:active,
	.swal2-modal .swal2-buttonswrapper .swal2-styled:active, .wizard>.actions a:active,
	.btn:focus, .fc button:focus, .ajax-upload-dragdrop .ajax-file-upload:focus,
	.swal2-modal .swal2-buttonswrapper .swal2-styled:focus, .wizard>.actions a:focus,
	.btn:hover, .fc button:hover, .ajax-upload-dragdrop .ajax-file-upload:hover,
	.swal2-modal .swal2-buttonswrapper .swal2-styled:hover, .wizard>.actions a:hover,
	.btn:visited, .fc button:visited, .ajax-upload-dragdrop .ajax-file-upload:visited,
	.swal2-modal .swal2-buttonswrapper .swal2-styled:visited, .wizard>.actions a:visited,
	a, a:active, a:checked, a:focus, a:hover, a:visited, body, button,
	button:active, button:hover, button:visited, div, input, input:active,
	input:focus, input:hover, input:visited, select, select:active, select:focus,
	select:visited, textarea, textarea:active, textarea:focus, textarea:hover,
	textarea:visited {
	-webkit-box-shadow: none;
	-moz-box-shadow: none;
	box-shadow: none;
}

a, div, h1, h2, h3, h4, h5, p, span {
	text-shadow: none;
}

* {
	box-sizing: border-box;
}

* {
	box-sizing: border-box;
}

*, *::before, *::after {
	box-sizing: border-box;
}

*, ::after, ::before {
	box-sizing: border-box;
}

user agent stylesheet
div {
	display: block;
}

.dark-mode .dropdown-menu {
	background-color: #1e1e2f;
	color: #fff;
}

.dark-mode .btn-default:focus, .dark-mode .btn-default:hover {
	color: #dee2e6;
	border-color: #1e1e2f;
}

.dark-mode .btn-default:focus, .dark-mode .btn-default:hover {
	color: #dee2e6;
	border-color: #1e1e2f;
	background-color: #1e1e2f;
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

/* #conctrtype_Div .btn-group { */
/* 	min-height: 39px; */
/* 	width: 102% */
/* } */
#subconctrtype_Div .btn-group {
	min-height: 39px;
	width: 102%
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

/* toggle button */
.switch {
	position: relative;
	display: inline-block;
	width: 34px;
	height: 20px;
}

/* Hide default HTML checkbox */
.switch input {
	opacity: 0;
	width: 0;
	height: 0;
}

/* The slider */
.slider {
	position: absolute;
	cursor: pointer;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background-color: #ccc;
	transition: 0.4s;
	border-radius: 50px;
}

/* The slider when checked */
.slider:before {
	position: absolute;
	content: "";
	height: 12px;
	width: 12px;
	border-radius: 50px;
	left: 4px;
	bottom: 4px;
	background-color: white;
	transition: 0.4s;
}

/* When the checkbox is checked, change the slider background */
input:checked+.slider {
	background-color: #4CAF50;
}

/* When the checkbox is checked, move the slider */
input:checked+.slider:before {
	transform: translateX(14px);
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

		<!-- partial -->
		<div
			class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />


			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: 35%">

					<div class="row" style="margin-bottom: 5%;">
						<div class="col-md-5 " style="width: 100%; margin-left: -39px;">

							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<h3 class="nirvana-summary-title" style="color: #e97531;">API
											Integration</h3>
									</center>
								</div>


								<div class="card-body">
									<!-- ------------------------steppperrr  start ------------ -->



									<!-- ------------------------step1  start ------------ -->

									<div id="step-1">


										<!-- 										<div class="row"> -->
										<!-- 											<div class="col-md-12" -->
										<!-- 												style="border-bottom: 1px solid #b3b7bf !important;"> -->
										<!-- 												<span style="font-size: 17px;">Create 3rd Party Connector</span> -->
										<!-- 											</div> -->
										<!-- 										</div> -->


										<!-- 										<div class="row"> -->
										<!-- 											<div class="col-md-12"> -->
										<!-- 																								<label for="deviceSource" style="font-size: 96%;">Device -->
										<!-- 																									Type</label> -->
										<!-- 												<div> -->
										<!-- 													<label for="" style="font-size: 96%;">Connector For</label> <select id="connectorFor" -->
										<!-- 														name="connectorFor" style="width: 100%" -->
										<!-- 														class="form-control" onchange="change(this.value)" -->
										<!-- 														aria-describedby="tooltip266952"> -->
										<!-- 														<option value="">--- Please Select ---</option> -->
										<!-- 														<option value="Nessus">Nessus</option> -->
										<!-- 														<option value="Acunetix">Acunetix</option> -->
										<!-- 														</select> -->
										<!-- 												</div> -->

										<!-- 											</div> -->
										<!-- 											</div> -->


										<div class="row" id="mailInputsDiv">
											<div class="col-md-12">
												<div id="applicationNameDiv">
													<label for="" style="font-size: 96%;">Application
														Name:</label> <input type="text" id="applicationName"
														name="applicationName" style="width: 100%"
														class="form-control" placeholder="Enter Application Name"
														data-original-title="" title=""
														aria-describedby="tooltip266952">
												</div>
											</div>

											<div class="col-md-12" style="margin-top: 2%;">
												<label for="" style="font-size: 96%;">API Url :</label> <input
													type="text" id="APIurl" name="APIurl" style="width: 100%"
													class="form-control" placeholder="Enter API URL"
													data-original-title="" title=""
													aria-describedby="tooltip266952">
											</div>


											<div class="col-md-12" style="margin-top: 2%;">
												<div style="margin-top: 0%;">
													<label for="" style="font-size: 96%;">API Key :</label> <input
														type="text" id="APIkey" name="APIkey" style="width: 100%"
														class="form-control" placeholder="Enter API Key"
														aria-describedby="tooltip266952">
												</div>
											</div>




											<!-- 											<div class="col-md-3" style="margin-top: 2%;"> -->
											<!-- 												<label for="" style="font-size: 96%;">Authentication:</label> -->
											<!-- 												    <label class="switch" > -->
											<!-- 												        <input type="checkbox" id="authenticationBtn" name="authenticationBtn"  > -->
											<!-- 												        <span class="slider round"></span> -->
											<!-- 												    </label> -->
											<!-- 											</div> -->

											<!-- 												<div style="margin-top: 2%;" class="col-md-6"> -->
											<!-- 													<label for="" style="font-size: 96%;">Username :</label> <input type="text" id="usernameApp" -->
											<!-- 														name="usernameApp" style="width: 100%" -->
											<!-- 														class="form-control" placeholder="Enter Username" -->
											<!-- 														aria-describedby="tooltip266952" > -->
											<!-- 												</div> -->
											<!-- 												<div style="margin-top: 2%;" class="col-md-6"> -->
											<!-- 													<label for="" style="font-size: 96%;">Password :</label> <input type="password" id="passwordApp" -->
											<!-- 														name="passwordApp" style="width: 100%" -->
											<!-- 														class="form-control" placeholder="Enter Password" -->
											<!-- 														aria-describedby="tooltip266952" > -->
											<!-- 												</div> -->

											<!-- 												<div style="margin-top: 2%;" class="col-md-6"> -->
											<!-- 													<label for="" style="font-size: 96%;">Apply Scanning</label> <select id="scanning" -->
											<!-- 														name="scanning" style="width: 100%" -->
											<!-- 														class="form-control"  -->
											<!-- 														aria-describedby="tooltip266952"> -->
											<!-- 														<option value="">--- Please Select ---</option> -->
											<!-- 														<option value="Yes">Yes</option> -->
											<!-- 														<option value="No">No</option> -->
											<!-- 														</select> -->
											<!-- 												</div> -->



										</div>




									</div>


									<div class="row" style="margin-top: 4%">

										<div class="col-md-12">
											<input type="submit"
												class="btn btn-primary m-t-10 pull-center"
												style="margin-left: 42%;" id="Store" onclick="Save()"
												name="Save" value="Save">&nbsp;&nbsp;

										</div>


									</div>
								</div>




								<!-- >>>>>>>>step-4 enddssssssssss -->



								<!-- >>>>>>>>step-5 enddssssssssss -->

							</div>
							<!-- >>>>>>>>card body enddssssssssss -->

							<!-- 								<div class="card-footer" style="padding: 0;"> -->
							<!-- 									<div style="height: 8px" class="progress rounded-pill" -->
							<!-- 										id="progressbardiv"> -->
							<!-- 										<div role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" style="width: 50%" class="progress-bar progress-bar-striped progress-bar-animated rounded-pill"></div> -->
							<!-- 									</div> -->
							<!-- 								</div> -->
						</div>
					</div>

				</div>
				<!-- content-main row ends -->















			</div>
		</div>


		<!-- page-body-wrapper ends -->
	</div>
	</div>

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />


	<script
		src="<%=request.getContextPath()%>/static/assets/js/addTpIntegration.js"></script>

	<!-- 	<script src="https://cdnjs.cloudflare.com/ajax/libs/jstree/3.2.1/jstree.min.js"></script> -->



	<%-- 	<script src="<%=request.getContextPath()%>/static/assets/js/SysLog.js"></script> --%>


	<!-- Datepickeer -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<!-- datepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>


	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>

	<%-- <script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script> --%>

	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script> --%>

	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
		
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script> --%>
	<%-- <script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script> --%>
		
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
		
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/jstree/dist/jstree.js"></script>
	<script src="<%=request.getContextPath()%>/resources/highcharts.js"></script>
	<script src="<%=request.getContextPath()%>/resources/highcharts-3d.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/variable-pie.js"></script>
	<script src="<%=request.getContextPath()%>/resources/js/exporting.js"></script>
	<script src="<%=request.getContextPath()%>/resources/js/export-data.js"></script>

	<script type="text/javascript">
		$(function() {
			$('#datetimepicker').datetimepicker({
				icons : {
					time : "fa fa-clock-o",
					date : "fa fa-calendar",
					up : "fa fa-arrow-up",
					down : "fa fa-arrow-down"
				}
			});
		});
	</script>

</body>
</html>