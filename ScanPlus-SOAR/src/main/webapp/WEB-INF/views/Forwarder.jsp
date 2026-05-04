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
						<div class="col-md-5 " style="width: 100%">
							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<h3 class="nirvana-summary-title">Forwarder</h3>
									</center>
								</div>


								<div class="card-block"
									style="padding-top: 6%; padding-left: 3%; padding-right: 3%;">
									<div class="row">
										<div class="col-md-12">
											<div class="form-group">
												<label for="type">Forwarder :</label> <select id="Forwarder"
													class="form-control" onclick="forwarderselect()">
													<option value="">Please Select</option>
													<option value="Syslog">Syslog</option>
													<option value="Api">Api</option>
													<option value="FTP">FTP</option>
												</select>
											</div>
										</div>
									</div>
									<div id="hideshow_forward_div">
										<div class="row">

											<div class="col-md-12">
												<div class="form-group">
													<label for="emailid">Server IP</label><label id="Server_lb"></label>
													<div class="form-group">
														<input type='text' name='server_ip' class='form-control'
															placeholder="Enter Server IP(can enter multiple IPs)"
															id='server_ip' style="">
													</div>
												</div>
											</div>


										</div>
										<div class="row">
											<div class="col-md-12">
												<div class="form-group">

													<label for="type">Protocol :</label> <select id="Protocol"
														class="form-control">
														<option value="">Please Select</option>
														<option value="Syslog">TCP</option>
														<option value="Api">UDP</option>

													</select>
												</div>
											</div>
										</div>

										<div class="row">
											<div class="col-md-12">
												<div class="form-group">
													<label for="emailid">Port</label><label id="port_lb"></label>
													<div class="form-group">
														<input type='text' name='Port' class='form-control'
															placeholder="Enter Port" id='Port' style="width: 22%;">
													</div>
												</div>
											</div>
										</div>
									</div>

									<div class="row" style="margin-left: 30%; margin-top: 3%;">
										<br> <br>
										<center>
											<input type="button" class="btn btn-primary m-t-10"
												id="submit-user" name="submit-user" value="Submit"
												tabindex="9">&nbsp; <input type="reset"
												class="btn btn-primary m-t-10" id="reset-user"
												name="reset-user" value="Reset" tabindex="10">
										</center>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>


				<div class="col-md-10" style="width: 100%;">
					<div class="nirvana-card-color card">

						<div class="nirvana-card-color card-header">
							<center>
								<span class="nirvana-summary-title" style="color: #e97531;">Forwarder</span>
							</center>
						</div>
						<div class="nirvana-card-color card-body">
							<!--   multiselect drop-down -->

							<div>
								<table class="table table-bordered table-striped"
									id="devicedetails_table" style="width: 100%">
									<thead>
										<tr>
											<th>Forwarder</th>
											<th>Server IP</th>
											<th>Protocol</th>
											<th>Port</th>
										</tr>
									</thead>
								</table>
								
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<script
		src="<%=request.getContextPath()%>/static/assets/js/Forwarder.js"></script>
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