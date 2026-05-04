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
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<%-- <link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css"> --%>
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<!-- Daterange picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.css">
<!-- Date Picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css">
<!-- Date Time Picker -->
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.css">
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">	
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
	rel="stylesheet" type="text/css">							
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/dist/css/Lobibox.min.css"> --%>
<%--         <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/dist/css/normalize.css"> --%>
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/dist/css/notifications.css"> --%>
<!-- Font Awesome Icons -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.min.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/flags32.css">
<link
	href="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.css"
	rel="stylesheet" />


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


.dark-mode .btn-primary:not(:disabled):not(.disabled).active, .dark-mode .btn-primary:not(:disabled):not(.disabled):active, .show>.dark-mode .btn-primary.dropdown-toggle {
    color: #fff;
    background-color: seagreen;
    border-color: #2c4765;
    
}
    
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
									<h3 class="nirvana-summary-title">Add Event Source</h3>
								</div>


								<div class="card-block"
									style="padding-top: 6%; padding-left: 3%; padding-right: 3%;">



									<div class="row">
										<div class="col-md-12">

											<div class="form-group">
												<label for="type">Collector</label> <select id="type"
													class="form-control" onchange='Tip()'>
													<option value="">Aws-Lab-Collector</option>
													<option value="virustotal">Virus Total</option>
													<option value="Alienvault">Alienvault</option>
												</select>
											</div>
										</div>
									</div>
									<div class="row">
										<div class="col-md-12">

											<div class="form-group">
												<label for="type">Event Source</label> <select id="type"
													class="form-control" onchange='Tip()'>
													<option value="">Rapid7 Raw Data</option>
													<option value="virustotal">Virus Total</option>
													<option value="Alienvault">Alienvault</option>
												</select>
											</div>
										</div>
									</div>

									<div class="row">
										<div class="col-md-12" id='TIPServer'>
											<div class="form-group">
												<label for="maxeps">Display Name(Optional)</label>
												<div class="form-group">
													<input type='text' name='Maxeps' class='form-control'
														id='Maxeps'>
												</div>
											</div>
										</div>
                                     </div>
										<div class="row">
											<div class="col-md-12" id='Maxeps1'>
												<div class="form-group">

													
														<label>TimeZone</label> <br><input type="checkbox" id="check1"
															name="check1" value="check1"> <label>Show
															Only U.S time Zones</label>

													</div>
												</div>
											</div>
										</div>
								
									<div class="row">
										<div class="col-md-12">

											<div>
												<select id="type" class="form-control" onchange='Tip()' style="width: 94%; margin-left: 3%;">
													<option value="">(UTC-04:00)Eastern Time</option>
													<option value="virustotal">Virus Total</option>
													<option value="Alienvault">Alienvault</option>
												</select>
											</div>
											<br>
										</div>
									</div>
									<div class="row">
                                 <div class="col-md-12">

										<div class="form-group" style="margin-left: 3%;">
											<label for="emailid">Collection Method</label><label
												id="email"></label> <br>
										</div>
								</div>
											<div class="container">
												<div class="container">
													<div class="row">
														<div class="col-md-4">
															<a href="#home" data-toggle="tab" class="btn btn-primary" style="height: 92%;width: 98%;margin-left: 3%;"><i class="fa fa-folder-open" aria-hidden="true"></i><br>Watch
																Directory</a>
														</div>
														<div class="col-md-4">
															<a href="#profile" data-toggle="tab"
																class="btn btn-primary" style="height: 92%;width: 98%;"><i class="fa fa-file" aria-hidden="true" style="padding-bottom: 5%;"></i><br><span>Tail File</span></a>
														</div>
														<div class="col-md-4">
															<a href="#messages" data-toggle="tab"
																class="btn btn-primary" style="height: 92%;width: 98%;"><i class="fa fa-share" aria-hidden="true"></i><br>Listen For Syslog</a>
														</div>
													</div>
													<div class="row">
														<div class="col-md-4">
															<a href="#higher" data-toggle="tab"
																class="btn btn-primary" style="height: 111%;width: 98%;margin-left: 3%;"><i class="fa fa-share" aria-hidden="true"></i><br>SQS Messages</a>
														</div>
														<div class="col-md-4">
															<a href="#Log" data-toggle="tab" class="btn btn-primary" style="height: 111%;width: 98%;"><i class="fa fa-chevron-right" aria-hidden="true"></i><br>Log
																Aggregator</a>
														</div>

													</div>


													<!-- Tab panes -->
													<div class="tab-content">
														<!-- default tab -->
														<div role="tabpanel" class="tab-pane in fade active"
															id="image">
															
														</div>
														<div role="tabpanel" class="tab-pane fade" id="home">

															<div class="row">
																<div class="col-md-12">
																	<div class="form-group">
																		<label for="emailid">Folder Path</label><label
																			id="email"></label>
																		<div class="form-group">
																			<input type='text' name='Maxeps' class='form-control'
																				id='Maxeps'>
																		</div>
																	</div>
																</div>
															</div>


															<div class="row">
																<div class="col-md-12" id='ScanInterval'>
																	<div class="form-group">
																		<label for="emailid">Scan Interval</label><label
																			id="email"></label>
																		<div class="form-group">
																			<input type='text' name='Maxeps' class='form-control'
																				id='Maxeps'>
																		</div>
																	</div>
																</div>
															</div>


															<div class="row">
																<div class="col-md-12" id='FilePattern'>
																	<div class="form-group">
																		<label for="emailid">File Pattern(Optional)</label><label
																			id="email"></label>
																		<div class="form-group">
																			<input type='text' name='Maxeps' class='form-control'
																				id='Maxeps'>
																		</div>
																	</div>
																</div>
															</div>





														</div>
														<div role="tabpanel" class="tab-pane fade" id="profile">




														</div>
														<div role="tabpanel" class="tab-pane fade" id="messages">




														</div>
														<div role="tabpanel" class="tab-pane" id="higher"></div>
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
					</div>
					</div>
					</div>
					

					<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
					
					<script src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
					
					<script src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
					
					<script src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>

					<script src="<%=request.getContextPath()%>/static/assets/js/ads.js"></script>

					<script
						src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
                    
                    <script src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	                <script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>

					<script
						src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>






					<!-- Layout styles -->


					<script
						src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
						
					<!-- Datepickeer -->
		         <script 
		            src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
		<!-- datepicker -->
		            
		<script
			src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>
			


					<script
						src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
					<script
						src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
					<script
						src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script>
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
						src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min.js"></script>
					<script
						src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
					<script
						src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
					<script
		                src="<%=request.getContextPath()%>/resources/Listing/dataTables.select.min.js"></script>
					<script
						src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
					<script
						src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>



					<script
						src="<%=request.getContextPath()%>/static/fnFindCellRowIndexes.js"></script>
					<!-- mutliple selecteed -->
					<script type="text/javascript"
						src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
						<script
		                 src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
</body>
</html>