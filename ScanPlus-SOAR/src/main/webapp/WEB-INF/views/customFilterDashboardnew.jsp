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
<!-- <link rel="stylesheet" -->
<!-- 	href="https://cdnjs.cloudflare.com/ajax/libs/jstree/3.2.1/themes/default/style.min.css" /> -->
<%-- <link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.min.css"
	type="text/css" /> --%>

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/jstree/dist/themes/default/style.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/AdminPro/css/data-table/bootstrap-table.css" />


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
table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td {
    border-bottom-width: 0;
    font-size: 12px;
    color: black !important;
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


.card .card-title {
    color: #000000 !important;
    margin-bottom: 1.125rem;
    text-transform: capitalize;
}

.dark-mode .btn-app, .dark-mode .btn-default {
	background-color: #343a40 !important;
}
</style>
<style type="text/css">
.customeTable table {
	width: 100%;
	border-collapse: collapse;
	font-size: 75%;
}

.customeTable th {
	background-color: rgb(46, 51, 56);
	text-align: left;
	padding: 3px;
}

.customeTable td {
	text-align: left;
	padding: 3px;
	text-align: left;
}

.customeTable tr {
	border-bottom: 1px solid #6c757d;
}

.nirvana-summary-title {
	font-size: 12px;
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

#no-scroll-div1 {
	height: 100%;
	width: 100%;
	border: 1px solid green;
	overflow: hidden;
}

#no-scroll-div2 {
	width: 100%;
	max-height: 68px;
	border: 1px solid blue;
	overflow: auto;
	padding-right: 15px;
}

.scrollable-element {
	scrollbar-width: thin;
}

.example::-webkit-scrollbar {
	display: none;
}

.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

[class*=sidebar-dark-] {
	background-color: #1d2144;
	margin-top: 5%;
	width: 210px;
}

.nav-sidebar .nav-treeview>.nav-item>.nav-link>.nav-icon {
	font-size: 0.75rem;
}

.sidebar .nav {
	/*     overflow: hidden; */
	/*     flex-wrap: nowrap; */
	/*     flex-direction: column; */
	/*     margin-bottom: 60px; */
	padding-top: 20px !important;
}

.nav-pills {
	border-bottom: none !important;
}

.sidebar .nav .nav-item .nav-link {
	color: white;
}

.dark-mode .sidebar-dark-primary .nav-sidebar>.nav-item>.nav-link.active,
	.dark-mode .sidebar-light-primary .nav-sidebar>.nav-item>.nav-link.active
	{
	background-color: #4724da63;
	color: #fff;
	border-block: #142a40;
}

.sidebar .nav:not (.sub-menu ) >.nav-item:hover:not (.nav-category ):not
	 (.account-dropdown ) >.nav-link {
	background: #4724da;
	color: #ffffff;
}

[class*=sidebar-dark-] .nav-treeview>.nav-item>.nav-link {
	color: #c2c7d0;
	background-color: #1d2144;
	border: transparent;
}

#sidebar-a {
	float: left;
	width: 150px;
	background-repeat: no-repeat;
	border-bottom: 1px #993333;
	font-size: 20px;
	font-weight: bold;
	color: #e97531;
	margin-left: 10%;
}

.nirvana-summary-title {
	font-size: 18px;
}

.nirvana-summary-value {
	font-size: 14px;
	color: #e97531;
}
.dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus) {
    border-color: #a4a5a7;
}
.dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus) {
    border-color: #a4a5a7;
    background-color: #a4a5a7;
}
/* .nirvana-card-color { */
/* 	background-color: #13152a !important; */
/* } */

.nirvana-card-color {
    background-color: #ffffff !important;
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




.nirvana-stick-to-top {
	/* border-top: 2px solid #3365f1 !important; */
	padding: 0px 0.75rem !important;
}

/* select option { */
/* 	background-color: #161932; */
/* 	color: #fff; */
/* } */
select option {
    background-color: #a4a5a7;
    color: #fff;
}
.what.green {
	background-color: #018b67;
	font-size: 14px;
	padding: 4px;
	border-radius: 10%;
}

.what.red {
	background-color: #b73909;
	font-size: 14px;
	padding: 4px;
	border-radius: 10%;
}

.dark-mode .bg-light {
	background-color: #a4a5a7 !important;
}

td.details-control {
	background:
		url('https://datatables.net/examples/resources/details_open.png')
		no-repeat center center;
	cursor: pointer;
}

tr.shown td:first-child {
	background:
		url('https://datatables.net/examples/resources/details_close.png')
		no-repeat center center;
}

tr.details td.details-control {
	background:
		url('https://datatables.net/examples/resources/details_close.png')
		no-repeat center center;
}

#wrap {
	width: 200px;
	height: 500px;
	overflow: auto;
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
	<div class="container-scroller" style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<!-- partial -->
			<div class="main-panel">

				<div style="margin-left: -11%; width: 122%"
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper">
					<div class="row">
						<div class="col-2">
						<div style="background: #121218; height: 256%; margin-top: 10%;">
<!--                style="background: #13152a;height: 256%;margin-top: 10%;color: white;" -->
<!-- 							 <div style="background: #ffffff;height: 256%;margin-top: 10%;color: black;"> -->
								<div class="row">
									<div class="card-title">
										<div id="sidebar-a">
											<Span>Custom Filter Dashboard</span>
										</div>
									</div>
								</div>
								<div class="card-body">
									<div class="row">
										<div id="wrap">
											<div id="ttstafftree"></div>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="col-10">
							<div id="addGroupModel" style="display: none;">
								<div class="nirvana-card-color card"
									style="width: 51%; margin-left: 18%; margin-top: 4%;">
									<div class="card-header">
										<center>
											<span class="nirvana-summary-title" style="color: #e97531;">Add
												Group</span>
										</center>
									</div>
									<div class="card-body">
										<div>
											<div class="row">
												<div class="col-6">
													<label>Group Name</label> <input type="text" id="groupName"
														name="groupName" class="form-control"
														placeholder="Enter Group Name" style="background-color: #a4a5a7;">
												</div>
												<div class="col-3">
													<input type="button" class="btn btn-primary" id="addGroup"
														name="addGroup" value="Add"
														style="margin-left: 27%; margin-top: 26%;">
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>

							<div id="addFilterMainModel"
								style="margin-left: 22%; margin-top: 5%; display: none;">
								<div class="nirvana-card-color card" style="width: 51%;">
									<div class="card-header">
										<center>
											<span class="nirvana-summary-title" style="color: #e97531;">Add
												Filter</span>
										</center>
										<input type="hidden" name="groupID" id="groupID" />
									</div>
									<div class="card-body">
										<div>
											<div class="row">
												<div class="col-md-6">
													<label>Filter</label> <input type="text" id="filter25"
														name="filter" class="form-control" style="background-color: #a4a5a7;">
												</div>
											</div>
											<br> <br>
											<div class="row">
												<div id="addfilter_one_div">
													<span id="addFilterBtn" style="margin-left: -7%;"><i
														class="fa fa-plus-circle" aria-hidden="true"
														style="margin-top: 16%;color: #a4a5a7;"></i></span> &nbsp;
												</div>
												<font style="font-size: 13px; color: white;"><b>
														<div id="Condition_Data_Div">
															<!-- <span class="badge rounded-pill bg-light text-dark" ><lable
														style="color: black;" id="conditionData"></lable></span><br> -->
														</div>
											</div>
											</font>
											<div id="first_select_id">
												<!--  <div class='row'>
													Event
													<div class='where' id='event_name'>
														&nbsp;<i class='fa fa-arrow-right' aria-hidden='true'></i>&nbsp;
													</div>
													<span></span>
													<div id="add_filter_data">
													
													</div>
													<div id="add_filter_data2" style="padding: 3%;">
													
													</div>
													
												</div></b> -->
												<div class="row">
													<div class="form-group" id="Setsourcetype">
														<select id="indicator" class="form-control"
															style="background-color: #a4a5a7;" data-toogle="tooltip"
															name="indicator">
															<option value="-1" selected disabled hidden>Select
																Indicator</option>
															<option value="l_source_ip">Source IP</option>
															<option value="l_destination_ip">Destination IP</option>
															<option value="l_facility">Facility</option>
															<option value="l_level">Level</option>
															<option value="l_protocol">Protocol</option>
															<option value="l_severity">Severity</option>
															<option value="l_threat">Threat</option>
														</select>
													</div>

													<div class="form-group" id="Setsourcetype">
														<select id="operator" class="form-control"
															style="background-color:#a4a5a7;"data-toogle="tooltip"
															name="operator">
															<option value="-1" selected disabled hidden>Select
																Source Type</option>
															<option value="=">is equal to</option>
															<option value="!=">is not equal to</option>
														</select>
													</div>

													<div>
														<input type="text" id="value" name="value"
															class="form-control" placeholder="Enter Value"
															style="background-color: #a4a5a7;">
													</div>

													<div style="margin-top: 2%;">
														<span id="addFields"><i class="fa fa-plus-circle"
															aria-hidden="true" style="margin-left: 74%;color: #a4a5a7;"></i></span>
													</div>
												</div>
											</div>


											<div id="second_select_id">
												<br>
												<div class="row">
													<div>
														<div class="form-group" id="Setsourcetype">
															<div id="condition_Div">
																<select id="condition" class="form-control"
																	style="background-color: #a4a5a7;"
																	data-toogle="tooltip" name="condition">
																	<option value="NA">Select Condition</option>
																	<option value="AND">AND</option>
																	<option value="OR">OR</option>
																</select>
															</div>
														</div>
													</div>
													<div>
														<div class="form-group" id="Setsourcetype">
															<select id="indicator2" class="form-control"
																style="background-color: #a4a5a7;" data-toogle="tooltip"
																name="indicator">
																<option value="-1" selected disabled hidden>Select
																	indicator</option>
																<option value="l_source_ip">Source IP</option>
																<option value="l_destination_ip">Destination IP</option>
																<option value="l_facility">Facility</option>
																<option value="l_level">Level</option>
																<option value="l_protocol">Protocol</option>
																<option value="l_severity">Severity</option>
																<option value="l_threat">Threat</option>
															</select>
														</div>
													</div>
													<div>
														<div class="form-group" id="Setsourcetype">
															<select id="operator2" class="form-control"
																data-toogle="tooltip" name="operator"
																style="background-color: #a4a5a7;">
																<option value="-1" selected disabled hidden>Select
																	operator</option>
																<option value="=">is equal to</option>
																<option value="!=">is not equal to</option>
															</select>
														</div>
													</div>

													<div style="width: 18%;">
														<input type="text" id="value2" name="value"
															class="form-control" placeholder="Enter Value" style="background-color: #a4a5a7;">
													</div>


													<div style="margin-top: 2%;">
														<span id="addFields2"><i class="fa fa-plus-circle"
															aria-hidden="true" style="margin-left: 74%;color: #a4a5a7;""></i></span>
													</div>
												</div>
											</div>
										</div>
										<br>
										<div class="row">
											<div class="col-md-6">
												<input type="submit" class="btn btn-primary m-t-10"
													id="generateListing" name="generateListing" value="Submit">
											</div>
										</div>
									</div>
								</div>
							</div>

							<div id="ShowDetailsMainModel"
								style="margin-left: 3%; margin-top: 2%; display: none;">
								<div class="nirvana-card-color card" style="width: 100%;">
									<div class="card-header" id="detailsHead">
										<center>
											<h3 class="card-title" id="tableTital"></h3>
											&nbsp;&nbsp;<font style="font-size: 13px;"><span
												id="eventDetails" style="color: black;"></span></font>
										</center>
									</div>

									<div class="card-body" style="overflow-x: auto">
										<div>
											<table class="table table-bordered table-hover"
												id="windowsAllDetails1">
												<col>
												<col>
												<col>
												<col>
												<col>
												<col>
												<col>
												<col>
												<!-- 																<col style="width: 5%;> -->
												<col>
												<thead>
													<tr>
														<!-- 												    <th>Details</th> -->
														<th></th>
														<th>DATE & TIME</th>
														<th>Log Source</th>
														<th>Magnitude</th>
														<th>Device Type</th>
														<th>Branch Name</th>
														<!-- 																		<th>Data Source</th>  -->
														<th>Source IP</th>
														<th>Source Ports</th>
														<th>Destination IP</th>
														<th>Destination port</th>
														<th>Rule</th>
														<th>PARAM</th>
														<th>VALUE</th>
														<th>COUNT</th>
														<th>MESSAGE</th>
														<!-- 													<th>Action</th> -->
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
				<!-- 			<div class="nirvana-content-bg-color content-wrapper" -->
				<!-- 				style="margin-left: 35%"> -->

				<!-- 								<div style="margin-left: -107%;"> -->
				<!-- 									<div class="row"> -->
				<!-- 										<div class="card-title"> -->
				<!-- 											<div id="sidebar-a"> -->
				<!-- 												<Span>Custom Filter Dashboard</span> -->
				<!-- 											</div> -->
				<!-- 										</div> -->
				<!-- 									</div> -->
				<!-- 									<div class="card-body"> -->
				<!-- 										<div class="row"> -->
				<!-- 											<div id="ttstafftree"></div> -->
				<!-- 										</div> -->
				<!-- 									</div> -->
				<!-- 								</div> -->














			</div>
		</div>
	</div>


	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<script
		src="<%=request.getContextPath()%>/static/assets/js/customFilterDashboardnew.js"></script>

	<!-- <script
		src="https://cdnjs.cloudflare.com/ajax/libs/jstree/3.2.1/jstree.min.js"></script> -->
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/static/assets/js/jstree.min.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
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


	<script
		src="<%=request.getContextPath()%>/static/jstree/dist/jstree.js"></script>




	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<!-- timepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap-timepicker.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table.js"></script>

	<script type="text/javascript">
		window.onload = function() {
			var html = '_$tag_________________________ Admin Panel_$tag__';
			document.getElementById("b1").innerHTML = html;
		}
	</script>
</body>
</html>