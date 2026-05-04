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
label:not(.form-check-label):not(.custom-file-label) {
	font-size: 0.75rem !important;
}
.btn-group {
    height: 36px;
   
}
.card-title {

    float: none !important;
   text-align: center !important;
   
   color: #fff !important;

/*     margin-bottom: 8% !important; */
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

::-webkit-scrollbar-thumb {
    border-radius: 8px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #63676b;
}


</style>
<style>
.card-header:first-child {

     border-bottom: 2px solid #6c757d; 
 
 } 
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
table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td {
    border-bottom-width: 0;
    font-size: 12px;
}
.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
	font-size: 12px;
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
.dark-mode .custom-control-label::before, .dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .custom-select, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar), .dark-mode .input-group-text {
    background-color: #343a40;
    color: #fff;
    background-color: #1e1e2f;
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

					<div id="logreport">
						<div class="col-md-5 " style="width: 100%">
							<div class="nirvana-card-color card">
								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Compliance Monitoring</span>
									</center>
								</div>
								<div class="card-body">
									<!-- 									<h4 class="card-title">Compliance Monitoring</h4> -->



									<div class="row">
										<input type="hidden" name="iphidden" id="iphidden" /> <input
											type="hidden" name="branchhidden" id="branchhidden" />
										<div class="col-md-6">
											<label for="branch_name" style="margin-left: 7%;">Branch
												Name</label>
											<div id="branch_nameDiv"
												style="margin-left: 7%; width: 95%;; height: 36px;  border: solid transparent;"
												class="form-group">
												<select class="form-control" id="branch_name"
													name="branch_name" style="" multiple="multiple"
													onchange="JavaScript:showDeviceName5(this.value)"
													data-toggle="tooltip">
												</select>
											</div>
											<br>
										</div>
										<div class="col-md-6">
											<label for="device_ip" style="margin-left: 7%;">Device
												IP</label>
											<div id="device_ipDiv"
												style="margin-left: 7%; width: 95%;; height: 36px; border: solid transparent;"
												class="form-group">
												<select class="form-control" id="device_ip" name="device_ip"
													style="color: white; background-color: #2A3038;"
													multiple="multiple" data-toggle="tooltip">
												</select>
											</div>
											<br>
										</div>

									</div>


									<center>
										<input type="submit" class="btn btn-primary m-t-10"
											id="submit-btn" name="submit" value="Submit"> <input
											type="reset" class="btn btn-primary m-t-10" id="resetbtn"
											onclick="Javascript:resetData();" name="reset" value="Reset">
									</center>



								</div>
							</div>
						</div>
					</div>
					<div class="row" id="successdiv"
						style="display: none; margin-left: -5%;">

						<!-- 						<div class="col-md-2"></div> -->
						<!-- 						<div class="col-md-8"> -->
						<!-- 							<div class="sparkline11-list shadow-reset mg-t-30" -->
						<!-- 								style="width: 1070px"> -->
						<!-- 												<div class="sparkline11-hd"> -->
						<!-- 													<div class="main-sparkline11-hd"> -->
						<!-- 														<h1>Compliance Report</h1> -->

						<!-- 													</div> -->
						<!-- 												</div> -->
						<!-- 								<div class="box-header with-border" -->
						<!-- 									style="height: 30px; background-color: #337AB7; width: 100%;"> -->
						<!-- 									<Center> -->
						<!-- 										<h3 class="box-title" style="margin-left: -81px"> -->
						<!-- 											<b style="font-size: 14px; color: white;">Compliance Scanning Report</b> -->
						<!-- 										</h3> -->
						<!-- 									</Center> -->
						<!-- 								</div> -->
						<!-- <!-- 								<div class="sparkline11-graph" style="padding: 5%;"> -->
					
						<!-- <div class="box" -->
						<!-- 								style="overflow-y: auto;overflow-x: auto; height: 90%; width: 100%"> -->
						<div class="nirvana-card-color card">

							<div class="card-header">
								<center>
									<span class="nirvana-summary-title" style="color: #e97531;">Compliance Report</span>
								</center>
							</div>

							<div class="card-body">
								<div class="form-group-inner" style="margin-top: -20px">
									<!-- 						<div id="toolbar" style="margin-top: 10px; margin-left: 10px;"> -->
									<!-- 							<button id="stop_applying_policy" -->
									<!-- 								class="btn btn-sm btn-danger login-submit-cs" type="submit"> -->
									<!-- 								Stop Applying <span id="spinner" style="display: none"><i -->
									<!-- 									class="fa fa-refresh fa-spin fa-10x"></i></span> -->
									<!-- 							</button> -->
									<!-- 						</div> -->
									<div class="table table-striped">

										<table id="Listing_Copy" data-toggle="table"
											data-search="true" data-toolbar="#toolbar"
											data-maintain-selected="true" data-click-to-select="true">
											<thead>
												<tr>

													<th data-sortable="true" style="text-align: center;">Sr
														No</th>
													<th data-sortable="true" style="text-align: center;">IP
														Address</th>
													<th data-sortable="true" style="text-align: center;">Branch
														Name</th>
													<th data-sortable="true" style="text-align: center;">Device
														Name</th>

													<th data-sortable="true" style="text-align: center;">Customer</th>

													<th data-sortable="true" style="text-align: center;">Status</th>
<!-- 													<th data-sortable="true" style="text-align: center;">View</th> -->
											</thead>
											<tbody></tbody>
										</table>
									</div>
								</div>


							</div>
						</div>

						<%--                         </form:form> --%>
					</div>


				</div>
				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="editUser" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true">
					<div class="modal-dialog" style="width: fit-content;">
						<div class="modal-content" style="width: fit-content">
							<div class="modal-header">
								<!--                     <button type="button" class="close" data-dismiss="modal" -->
								<!--                             aria-label="Close"  style="margin-right:10px"> -->
								<!--                         <span aria-hidden="true">&times;</span> -->
								<!--                     </button> -->
								<h4 class="modal-title" id="myLargeModalLabel">Reset
									Password</h4>

							</div>
							<div class="modal-body" style="width: fit-content">
								<!--<form action="">-->
								<div class="row">
									<div class="col-md-12">
										<div class="card card-primary card-outline card-outline-tabs">
											<div class="card-header p-0 border-bottom-0">
												<ul class="nav nav-tabs" id="custom-tabs-four-tab"
													role="tablist">
													<li class="nav-item active"><a
														class="nav-link navcustom"
														id="custom-tabs-four-general-tab" data-toggle="pill"
														href="#custom-tabs-four-general" role="tab"
														aria-controls="#custom-tabs-four-general"
														aria-selected="false">User List</a></li>
													<li class="nav-item"><a class="nav-link navcustom"
														id="custom-tabs-four-dest-tab" data-toggle="pill"
														href="#custom-tabs-four-dest" role="tab"
														aria-controls="#custom-tabs-four-dest"
														aria-selected="true">Destination</a></li>
													<li class="nav-item"><a class="nav-link navcustom"
														id="custom-tabs-four-srcdata-tab" data-toggle="pill"
														href="#custom-tabs-four-srcdata" role="tab"
														aria-controls="#custom-tabs-four-srcdata"
														aria-selected="true">Source Data</a></li>
													<li class="nav-item"><a class="nav-link navcustom"
														id="custom-tabs-four-schedule-tab" data-toggle="pill"
														href="#custom-tabs-four-schedule" role="tab"
														aria-controls="#custom-tabs-four-schedule"
														aria-selected="true">Schedule</a></li>
													<li class="nav-item"><a class="nav-link navcustom"
														id="custom-tabs-four-option-tab" data-toggle="pill"
														href="#custom-tabs-four-option" role="tab"
														aria-controls="#custom-tabs-four-option"
														aria-selected="true">Options</a></li>

												</ul>
											</div>
											<div class="card-body">
												<div class="tab-content" id="custom-tabs-four-tabContent">
													<div class="tab-pane fade  active in"
														id="custom-tabs-four-general" role="tabpanel"
														aria-labelledby="custom-tabs-four-general-tab">
														<br>
														<div class="row">
															<div class="col-md-12">
																<div class="col-md-5">
																	<div class="form-group">
																		<div class="main-sparkline13-hd">
																			<h1 style="color: green;">User List</h1>
																		</div>
																	</div>
																</div>
															</div>
															<br>




														</div>

													</div>
													<div class="tab-pane fade" id="custom-tabs-four-dest"
														role="tabpanel"
														aria-labelledby="custom-tabs-four-dest-tab">
														<br>
														<div class="row">
															<div class="col-md-12">
																<div class="col-md-5">
																	<div class="form-group">
																		<div class="main-sparkline13-hd">
																			<h1 style="color: green;">Backup Destination</h1>
																		</div>
																	</div>
																</div>
															</div>
															<br>
															<div class="col-md-12">
																<div class="col-md-1">
																	<div class="form-group" id="destpath">
																		<label class="control-label">Storage Type </label>
																	</div>
																</div>
																<div class="col-md-4">
																	<div class="form-group">
																		<select class="form-control" id="destypetpath"
																			tabindex="2" name="destypetpath">
																			<option value="-1">Select Storage Type</option>
																			<option value="local">Local</option>
																			<option value="cloud">Cloud</option>
																			<option value="local_cloud">Local And Cloud</option>
																		</select>
																	</div>
																</div>

															</div>
															<div class="col-md-12">
																<div class="col-md-1">
																	<div class="form-group">
																		<label class="control-label"> Folder Path </label>
																	</div>
																</div>
																<div class="col-md-4">
																	<div class="form-group">
																		<input type="text" class="form-control" tabindex="3"
																			id="folderpath" name="folderpath"
																			placeholder="Enter Folder Path">
																	</div>
																</div>

															</div>
															<div class="col-md-12">
																<div class="col-md-5">
																	<div class="form-group">
																		<div class="main-sparkline13-hd">
																			<h1 style="color: green;">Advance Option ></h1>
																		</div>
																	</div>
																</div>
															</div>
														</div>
														<div class="col-md-12">
															<div class="col-md-5">
																<div class="form-group-inner">
																	<div class="login-btn-inner">
																		<div class="row" align="right">
																			<a class="nav-link navcustom"
																				id="custom-tabs-four-general-tab" data-toggle="pill"
																				href="#custom-tabs-four-general" role="tab"
																				aria-controls="#custom-tabs-four-general"
																				aria-selected="false">
																				<button id="submit"
																					style="height: 33px; font-size: 14px;"
																					class="btn btn-sm btn-primary login-submit-cs"
																					type="button">Previous</button>
																			</a> &nbsp;&nbsp; <a class="nav-link navcustom"
																				id="custom-tabs-four-srcdata-tab" data-toggle="pill"
																				href="#custom-tabs-four-srcdata" role="tab"
																				aria-controls="#custom-tabs-four-srcdata"
																				aria-selected="false"><button id="submit"
																					style="height: 33px; font-size: 14px;"
																					class="btn btn-sm btn-primary login-submit-cs"
																					type="button">Next</button></a>
																		</div>
																	</div>
																</div>
															</div>
														</div>

													</div>
													<div class="tab-pane fade" id="custom-tabs-four-srcdata"
														role="tabpanel"
														aria-labelledby="custom-tabs-four-srcdata-tab">
														<br>
														<div class="row">
															<div class="col-md-12">
																<div class="col-md-6">
																	<div class="form-group">
																		<div class="main-sparkline13-hd">
																			<h1 style="color: green;">Source Data</h1>
																		</div>
																	</div>
																</div>
															</div>

															<br>
															<div class="col-md-12">
																<div class="col-md-2">
																	<div class="form-group">
																		<label class="control-label"> Add a path
																			directory</label>
																	</div>
																</div>
																<div class="col-md-4">
																	<div class="form-group">
																		<input type="text" id="srcdirectory"
																			name="srcdirectory" class="form-control" value=""
																			class="tags" data-role="tagsinput">
																	</div>
																</div>

															</div>
															<div class="col-md-12">
																<div class="col-md-6">
																	<div class="form-group">
																		<div class="main-sparkline13-hd">
																			<a class="nav-link navcustom" id="custom-filter-tab"
																				data-toggle="pill" href="#" onclick="getFilter();"><h1
																					style="color: green;">Filters</h1></a>
																		</div>
																	</div>
																</div>
															</div>
															<br> <br>

															<div class="col-md-12" id="custom-filter"
																style="display: none;">
																<div class="col-md-4">
																	<div class="form-group" id="destpath">
																		<select class="form-control" id="filter" tabindex="2"
																			name="filter">
																			<option value="-1">Exclude directories whose
																				name contains</option>
																			<option value="Exclude_files_name">Exclude
																				files whose name contains</option>
																			<option value="Exclude_folder">Exclude
																				folder</option>
																			<option value="Exclude_files">Exclude files</option>
																			<option value="Exclude_file_extension">Exclude
																				file extension</option>
																			<option value="Exclude_regular_expression">Exclude
																				regular expression</option>
																			<option value="Include_regular_expression">Include
																				regular expression</option>
																		</select>
																	</div>
																</div>
																<div class="col-md-2">
																	<div class="form-group">
																		<input type="text" id="rgrex" name="rgrex"
																			class="form-control" value=""
																			placeholder="Enter regular expression">
																	</div>
																</div>
															</div>


															<div class="col-md-12">
																<div class="col-md-6">
																	<div class="main-sparkline13-hd">
																		<h1 style="color: green;">Exclude</h1>
																	</div>
																	<br>
																	<div class="form-check">
																		<input class="form-check-input" type="checkbox"
																			name="hiddencheck" id="hiddencheck"> <label
																			class="form-check-label" style="font-weight: 400;">Hidden
																			Files</label>
																	</div>
																	<div class="form-check">
																		<input class="form-check-input" type="checkbox"
																			name="systemcheck" id="systemcheck"> <label
																			class="form-check-label" style="font-weight: 400;">System
																			Files</label>
																	</div>
																	<div class="form-check">
																		<input class="form-check-input" type="checkbox"
																			name="tempcheck" id="tempcheck"> <label
																			class="form-check-label" style="font-weight: 400;">Temp
																			Files</label>
																	</div>
																	<div class="form-check">
																		<input class="form-check-input" type="checkbox"
																			name="filesizecheck" id="filesizecheck"> <label
																			class="form-check-label" style="font-weight: 400;">File
																			Larger than</label>
																	</div>
																	<div class="col-md-6">
																		<input type="text" id="filesize" name="filesize"
																			class="form-control" value=""
																			placeholder="Enter max file size ">
																	</div>
																</div>
															</div>
															<div class="col-md-12">
																<div class="col-md-6">
																	<div class="form-group-inner">
																		<div class="login-btn-inner">
																			<div class="row" align="right">
																				<a class="nav-link navcustom"
																					id="custom-tabs-four-dest-tab" data-toggle="pill"
																					href="#custom-tabs-four-dest" role="tab"
																					aria-controls="#custom-tabs-four-srcdata"
																					aria-selected="false">
																					<button id="submit"
																						style="height: 33px; font-size: 14px;"
																						class="btn btn-sm btn-primary login-submit-cs"
																						type="button">Previous</button>
																				</a> &nbsp;&nbsp; <a class="nav-link navcustom"
																					id="custom-tabs-four-schedule-tab"
																					data-toggle="pill"
																					href="#custom-tabs-four-schedule" role="tab"
																					aria-controls="#custom-tabs-four-schedule"
																					aria-selected="false"><button id="submit"
																						style="height: 33px; font-size: 14px;"
																						class="btn btn-sm btn-primary login-submit-cs"
																						type="button">Next</button> </a>
																			</div>
																		</div>
																	</div>
																</div>
															</div>
														</div>
													</div>

													<div class="tab-pane fade" id="custom-tabs-four-schedule"
														role="tabpanel"
														aria-labelledby="custom-tabs-four-schedule-tab">
														<br>
														<div class="row">
															<div class="col-md-12">
																<div class="col-md-6">
																	<div class="form-group">
																		<div class="main-sparkline13-hd">
																			<h1 style="color: green;">Schedule</h1>
																		</div>
																	</div>
																</div>
															</div>

															<br>
															<div class="col-md-12">
																<div class="col-md-5">
																	<div class="form-check">
																		<input class="form-check-input" type="checkbox"
																			checked="checked" name="radio1" id="r1"> <label
																			class="form-check-label" style="font-weight: 400;">Automatically
																			Run Backup </label>
																	</div>
																</div>
															</div>
															<div class="col-md-12">
																<div class="col-md-1">
																	<div class="form-group">
																		<label class="control-label"> Next Time </label>
																	</div>
																</div>
																<div class="col-md-4">
																	<div class="form-group">
																		<div class="input-group date">
																			<div class="input-group-addon">
																				<i class="fa fa-calendar"></i>
																			</div>
																			<input type="text" readonly
																				class="form-control pull-right" tabindex="1"
																				autocomplete="off" name="fromDate" id="fromDate"
																				data-toggle="tooltip"
																				placeholder="Please Select From Date">
																		</div>
																	</div>
																</div>
															</div>
															<div class="col-md-12">
																<div class="form-check">
																	<div class="col-md-1">
																		<div class="form-group">
																			<label class="control-label">Run Every </label>
																		</div>
																	</div>
																	<div class="col-md-3">

																		<div class="form-group" id="destpath">
																			<select class="form-control" id="intervaltype"
																				tabindex="2" name="intervaltype">
																				<option value="min">Minutes</option>
																				<option value="hrs">Hours</option>
																				<option value="days">Days</option>
																				<option value="weeks">Weeks</option>
																				<option value="months">Months</option>
																				<option value="yrs">Years</option>
																			</select>
																		</div>
																	</div>

																	<div class="col-md-1">
																		<div class="form-group">
																			<input type="text" id="intervalcnt"
																				name="intervalcnt" class="form-control" value=""
																				placeholder="">
																		</div>
																	</div>

																</div>
															</div>
															<div class="col-md-12">
																<div class="form-group">
																	<label class="control-label"> Allowed Days </label>
																</div>
																<div class="form-check">
																	<input class="form-check-input" type="checkbox"
																		name="sun" id="sun"> <label
																		class="form-check-label" style="font-weight: 400;">Sun
																	</label>
																</div>
																<div class="form-check">
																	<input class="form-check-input" type="checkbox"
																		name="mon" id="mon"> <label
																		class="form-check-label" style="font-weight: 400;">Mon
																	</label>
																</div>
																<div class="form-check">
																	<input class="form-check-input" type="checkbox"
																		name="tus" id="tus"> <label
																		class="form-check-label" style="font-weight: 400;">Tus
																	</label>
																</div>
																<div class="form-check">
																	<input class="form-check-input" type="checkbox"
																		name="wed" id="wed"> <label
																		class="form-check-label" style="font-weight: 400;">Wed
																	</label>
																</div>
																<div class="form-check">
																	<input class="form-check-input" type="checkbox"
																		name="thru" id="thru"> <label
																		class="form-check-label" style="font-weight: 400;">Thru
																	</label>
																</div>
																<div class="form-check">
																	<input class="form-check-input" type="checkbox"
																		name="fri" id="fri"> <label
																		class="form-check-label" style="font-weight: 400;">Fri
																	</label>
																</div>
																<div class="form-check">
																	<input class="form-check-input" type="checkbox"
																		name="sat" id="sat"> <label
																		class="form-check-label" style="font-weight: 400;">Sat
																	</label>
																</div>

															</div>
														</div>
														<div class="col-md-12">
															<div class="col-md-5">
																<div class="form-group-inner">
																	<div class="login-btn-inner">
																		<div class="row" align="right">
																			<a class="nav-link navcustom"
																				id="custom-tabs-four-srcdata-tab" data-toggle="pill"
																				href="#custom-tabs-four-srcdata" role="tab"
																				aria-controls="#custom-tabs-four-srcdata"
																				aria-selected="false">
																				<button id="submit"
																					style="height: 33px; font-size: 14px;"
																					class="btn btn-sm btn-primary login-submit-cs"
																					type="button">Previous</button>
																			</a> &nbsp;&nbsp; <a class="nav-link navcustom"
																				id="custom-tabs-four-option-tab" data-toggle="pill"
																				href="#custom-tabs-four-option" role="tab"
																				aria-controls="#custom-tabs-four-option"
																				aria-selected="false"><button id="submit"
																					style="height: 33px; font-size: 14px;"
																					class="btn btn-sm btn-primary login-submit-cs"
																					type="button">Next</button></a>
																		</div>
																	</div>
																</div>
															</div>
														</div>
													</div>
													<div class="tab-pane fade" id="custom-tabs-four-option"
														role="tabpanel"
														aria-labelledby="custom-tabs-four-option-tab">
														<br>
														<div class="row">
															<div class="col-md-12">
																<div class="col-md-6">
																	<div class="form-group">
																		<div class="main-sparkline13-hd">
																			<h1 style="color: green;">General Options</h1>
																		</div>
																	</div>
																</div>
															</div>

															<br>
															<div class="col-md-12">
																<div class="col-md-2">
																	<div class="form-group">
																		<label class="control-label">Remote volume
																			size </label>
																	</div>
																</div>
																<div class="col-md-2">
																	<div class="form-group">
																		<input type="text" id="rtmsize" name="rtmsize"
																			class="form-control" value="" placeholder="">
																	</div>
																</div>
																<div class="col-md-2">
																	<div class="form-group" id="destpath">
																		<select class="form-control" id="rtmsizetype"
																			tabindex="2" name="rtmsizetype">
																			<option value="kb">KB</option>
																			<option value="mb">MB</option>
																			<option value="gb">GB</option>
																			<option value="tb">TB</option>
																		</select>
																	</div>
																</div>
															</div>

															<div class="col-md-12">
																<div class="form-check">
																	<div class="col-md-2"></div>
																	<div class="col-md-4">
																		<label class="control-label" style="font-weight: 400;">This
																			option does not relate to your maximum backup of file
																			size,nor does it affect duplication backup rate </label>
																	</div>
																</div>
															</div>
															<div class="col-md-12">
																<div class="form-check">
																	<div class="col-md-2"></div>
																	<div class="col-md-4">
																		<label class="form-check-label"
																			style="font-weight: 400;"> </label>
																	</div>
																</div>
															</div>
															<br>
															<div class="col-md-12">
																<div class="col-md-2">
																	<div class="form-group">
																		<label class="control-label">Back retention </label>
																	</div>
																</div>
																<div class="col-md-2">
																	<div class="form-group" id="destpath">
																		<select class="form-control" id="retention"
																			tabindex="2" name="retention">
																			<option value="-1">KB</option>
																			<option value="-1">MB</option>
																			<option value="-1">GB</option>
																			<option value="-1">TB</option>
																		</select>
																	</div>
																</div>

															</div>
														</div>
														<div class="col-md-12">
															<div class="col-md-6">
																<div class="form-group-inner">
																	<div class="login-btn-inner">
																		<div class="row" align="right">
																			<a class="nav-link navcustom"
																				id="custom-tabs-four-profile-tab" data-toggle="pill"
																				href="#custom-tabs-four-profile" role="tab"
																				aria-controls="#custom-tabs-four-profile"
																				aria-selected="false">
																				<button id="submit"
																					style="height: 33px; font-size: 14px;"
																					class="btn btn-sm btn-primary login-submit-cs"
																					type="button">Previous</button>
																			</a> &nbsp;&nbsp; <a class="nav-link navcustom" id="save"
																				data-toggle="pill" href="#" onclick="saveBackup();"><button
																					id="submit" style="height: 33px; font-size: 14px;"
																					class="btn btn-sm btn-primary login-submit-cs"
																					type="button" onclick="saveBackup();">Save</button></a>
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
								<br>

							</div>
							<div class="col-md-2"></div>
						</div>
					</div>

				</div>


			</div>
			<!-- content-wrapper ends -->
			<!-- partial:partials/_footer.jsp -->
<!-- 			<div> -->
<%-- 				<jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>
<!-- 			</div> -->

			<!-- partial -->

			<!-- main-panel ends -->

			<!-- page-body-wrapper ends -->
		</div>
	</div>
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />



	<script
		src="<%=request.getContextPath()%>/static/assets/js/Scanning.js"></script>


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
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- End plugin js for this page -->
	<!-- inject:js -->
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
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/tableExport.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/data-table-active.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table-editable.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-editable.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table-resizable.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/colResizable-1.5.source.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table-export.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/jspdf.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/jspdf.plugin.autotable.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script type="text/javascript">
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