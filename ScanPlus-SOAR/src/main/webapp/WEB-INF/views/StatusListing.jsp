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
<style type="text/css">
/* width */
.box-body::-webkit-scrollbar {
	width: 5px;
}

/* Track */
.box-body::-webkit-scrollbar-track {
	box-shadow: inset 0 0 5px #3b4046;
	border-radius: 10px;
}

/* Handle */
.box-body::-webkit-scrollbar-thumb {
	background: #3b4046;
	border-radius: 10px;
}

/* Handle on hover */
.box-body::-webkit-scrollbar-thumb:hover {
	background: #272a2e;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
	font-size: 12px;
}

.dataTables_scrollBody::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #454d55;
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

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5% !important;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
}

.card-footer {
	border-top: 1px solid #343a40 !important;
	background-color: rgba(0, 0, 0, .1);
}

#responsive_width.toggled {
	margin-left: -120px;
}

td.details-control {
	background: url('<%=request.getContextPath()%>/static/img/1.png')
		no-repeat center center;
	cursor: pointer;
}

tr.shown td:first-child {
	background: url('<%=request.getContextPath()%>/static/img/2.png')
		no-repeat center center;
}

tr.details td.details-control {
	background: url('<%=request.getContextPath()%>/static/img/2.png')
		no-repeat center center;
}

/* .table-responsive { */
/*     display: table; */
/* } */
/* .dataTables_scrollBody::-webkit-scrollbar-track { */
/*     -webkit-box-shadow: inset 0 0 6px rgba(0,0,0,0.3); */
/*     background-color: #F5F5F5; */
/*     border-radius: 10px; */
/* } */

/* .dataTables_scrollBody::-webkit-scrollbar { */
/*     width: 6px; */
/*     background-color: #F5F5F5; */
/* } */

/* .dataTables_scrollBody::-webkit-scrollbar-thumb { */
/*     background-color: #777; */
/*     border-radius: 10px; */
/* } */
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}
</style>
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/dist/css/Lobibox.min.css">

<link
	href="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.css"
	rel="stylesheet" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.css">
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<!-- endinject -->
<!-- Plugin css for this page -->

<!-- End plugin css for this page -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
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
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/flags32.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">

<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.min.css"
	rel="stylesheet" />
<link
	href="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.css"
	rel="stylesheet" />
<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>

<!-- endinject -->
<style type="text/css">
.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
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

.searchBAr-color {
	background-color: #13152a !important;
	color: white;
	border-block-end-color: grey;
	border-block-start-color: grey;
	border-left-color: grey;
	border-right-color: grey;
}

.table-hover tbody tr:hover td {
	background: #414564;
	color: white;
	/*  opacity: 1; */
}

table.dataTable tbody>tr.selected, table.dataTable tbody>tr>.selected {
	background-color: #414564;
}

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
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

.scrollable-element {
	scrollbar-width: thin;
}

.example::-webkit-scrollbar {
	display: none;
}

::-webkit-scrollbar {
	width: 8px;
	height: 8px;
	background-color: #454d55;
}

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

.white-link {
	color: white; /* Set the text color to white */
	text-decoration: none; /* Remove underline */
}
</style>

<!-- Layout styles -->

<!-- End layout styles -->

<!-- Layout styles -->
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

<style type="text/css">
label








































































































































































































































































































































































































































































































































































































































































:not




































































































































































































































































































































 




































































































































































































































































































































(
.form-check-label




































































































































































































































































































































 




































































































































































































































































































































)
:not




































































































































































































































































































































 




































































































































































































































































































































(
.custom-file-label




































































































































































































































































































































 




































































































































































































































































































































) {
	font-size: 0 .75rem !
important;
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

#modal-viewAssign {
	display: none;
	position: fixed;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	*/
	/*      border: 1px solid #ccc;  */
	*/
	/*        padding: 20px;  */
	/*      max-width: 80%;  */
	/*       max-height: 80%;  */
	/*       overflow-y: auto;  */
}

.custom-modal-content {
	width: 90% !important; /* Adjust as needed */
	margin: 0 auto !important; /* Center the modal content horizontally */
}

@media ( min-width : 48rem) {
	.custom-modal-content {
		width: 104% !important; /* Adjust for larger screens */
	}
}

@media ( min-width : 62rem) {
	.custom-modal-content {
		width: 84% !important; /* Adjust for even larger screens */
	}
}

.highlight {
	background-color: yellow;
}

.dropdown .dropdown-menu {
	margin-top: .75rem;
	font-size: 0.875rem;
	box-shadow: none;
	margin-left: 112px;
}
</style>

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<link rel="stylesheet" href="style.css">

<!-- Fontawesome CDN Link For Icons -->
<!-- <link rel="stylesheet" -->
<!-- 	href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.1/css/all.min.css" /> -->

</head>

<body class="dark-mode">

	<div class="nirvana-content-bg-color container-scroller"
		style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->

		<!-- partial -->
		<div
			class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<%-- 			<jsp:include page="/WEB-INF/views/SoarSidebar.jsp" /> --%>
			<%-- 			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" /> --%>
			<%-- 			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" /> --%>

			<!-- partial -->
			<div class="main-panel">
				<!--               <div> -->
				<!-- 				<a class="btn btn-secondary" href="/ScanPlus-SOAR/dashboard/Alerts" -->
				<!-- 					style="background: none; border: none; margin-bottom: 0px; margin-top: 9px; color: white; margin-left: -9%;"> -->
				<!-- 					<i class="fa fa-arrow-left" aria-hidden="true"></i> -->
				<!-- 				</a> -->
				<!-- 				</div> -->
				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: -9%">



					<div class="row" style="width: 102%; display: none"
						id="ruledetails">


						<input type="hidden" id="rule_add" name="rule_add"
							value="${rule_val}"> <input type="hidden" id="count_add"
							name="count_add" value="${count_val}">
						<div class="col-md-12">
							<div class="nirvana-card-color card" id="tohideonloadid">
								<div class="card-header">
									<center>

										<span class="pull-Center"
											style="font-weight: bold; margin-top: -3%; margin-left: 4%; color: #e97531;">Status</span>

									</center>
								</div>

								<!-- 								<div class="card-body"> -->
								<div class="box-body" style="padding: 2%;">

									<div>
										<table class="table table-bordered table-hover"
											id="Rulelisting" style="width: 100%">

											<thead style="color: white">
												<tr>

												</tr>

											</thead>
											<tbody>
											</tbody>

										</table>

										<!-- 										<center> -->
										<!-- 											<i class="fa fa-spinner fa-spin" id="headerspinner1" -->
										<!-- 												style="font-size: 24px"></i> <i -->
										<!-- 												class="fa fa-spinner fa-spin" id="loaderrrr" -->
										<!-- 												style="font-size: 47px; position: absolute; left: 51%; top: 46%; display: none;"></i> -->
										<!-- 										</center> -->

									</div>
									<div class="row">
										<div class="col-md-5"></div>
										<div class="col-md-2">

											<button id="loadmore" type="button"
												class="pull-right btn btn-primary"
												style="display: none; margin-right: 22%;"
												onclick="load_more_();">
												<span>Load More</span>
											</button>


										</div>
										<div class="col-md-5"></div>

									</div>
								</div>
							</div>
						</div>

					</div>



					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-viewAssign" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="overflow-y: hidden !important;">
						<div class="modal-dialog modal-lg">
							<div class="modal-content custom-modal-content"
								style="border: 2px solid #A9A9A9; background-color: #191c24;">
								<div class="modal-header" style="background-color: #337AB7;">

									<h5 class="modal-title" id="myLargeModalLabel"
										style="font-weight: bold; font-size: 22px;">Logs</h5>
									<div style="position: relative; width: 100%;">
										<div style="position: absolute; right: 1%; top: 0;">
											<button type="button" id="closejson" class="close"
												data-bs-dismiss="modal" aria-label="Close">
												<span class="nirvana-summary-value" aria-hidden="true">×</span>
											</button>
										</div>
									</div>



								</div>
								<div class="modal-body">
									<div class="row">
										<div class="col-md-2">
											<button class="btn btn-primary m-t-10" id="toggle-btn">Toggle</button>
										</div>
										<div class="col-md-4"></div>
										<div class="col-md-1"></div>
										<div class="col-md-3">
											<input type="text" placeholder="Search" id="searching"
												class="form-control"
												style="background-color: #343a40; color: white;">
										</div>
										<div class="col-md-2">
											<button id="searchbtn" class="btn btn-primary"
												style="height: 94%;">Search</button>
										</div>
									</div>
									<br>
									<!-- All Data Content -->
									<div style="height: 390px; overflow-y: auto;">
										<div id="json1"
											style="white-space: pre-wrap; word-wrap: break-word; background: transparent;">
										</div>
										<!-- 												max-height: 68vh; -->
										<!-- 										</div> -->
										<hr id="line" style="display: none;">
										<!-- 										<div class="tab-pane fade" id="filteredTab"> -->
										<div id="json"
											style="white-space: pre-wrap; word-wrap: break-word; background: transparent;">
										</div>
										<!-- 												max-height: 68vh; -->
									</div>
								</div>
							</div>
						</div>
					</div>








					<div class="row" style="width: 102%; display: none"
						id="particularruledetails">
						<input type="hidden" id="rule_add" name="rule_add"
							value="${rule_val}"> <input type="hidden" id="id_add"
							name="id_add" value="${id_val}">
						<div class="col-md-12" style="margin-left: 3%; padding-right: 6%;">
							<div class="nirvana-card-color card">
								<div class="box-body" style="padding: 2%;">
									<div>
										<table class="table table-bordered table-hover"
											style="width: 100%">
											<thead style="color: white">Offense

											</thead>
											<tbody>
												<tr>
													<td>Name</td>
													<td><span id="rulename"
														style="border-style: solid; border-color: #3f6791; background-color: #3f6791; border-radius: 2px;"></span></td>
													<td>Status</td>
													<td id="status"></td>
												</tr>
												<tr>
													<td>Severity</td>
													<td id="severity"></td>
													<td>Start Time</td>
													<td id="starttime"></td>
												</tr>
												<tr>
													<td>Source IP</td>
													<td id="sourceip"></td>
													<td>Event Count</td>
													<td id="eventcount"></td>

												</tr>
												<tr>
													<td>Destination IP</td>
													<td id="destip"></td>
													<td>Playbook Configure</td>
													<td id="playbookconfig"></td>
												</tr>
											</tbody>
										</table>
										
										<center>
											<i class="fa fa-spinner fa-spin" id="headerspinner9"
												style="font-size: 24px"></i> <i
												class="fa fa-spinner fa-spin" id="loaderrrr"
												style="font-size: 47px; position: absolute; left: 51%; top: 46%; display: none;"></i>
										</center>
										
									</div>
									<div class="row">
										<div class="col-md-5"></div>
										<div class="col-md-2">
											<button id="loadmore" type="button"
												class="pull-right btn btn-primary"
												style="display: none; margin-right: 22%;"
												onclick="load_more_();">
												<span>Load More</span>
											</button>
										</div>
										<div class="col-md-5"></div>
									</div>
								</div>
							</div>
						</div>
					</div>






					<div class="row" style="padding: 2%; display: none"
						id="Playbook_Info">
						<div class="col-md-12">

							<div id="Event_log_customize_div">
								<div class="nirvana-card-color card"
									style="width: 99%; margin-left: 1%;" id="tohideonloadid">

									<div class="card-header" id="detailsHead">
										<center>
											<span class="card-title"> <b
												style="font-size: 16px; letter-spacing: 1px;">Playbook
													Summary </b><i class="fa fa-spinner fa-spin"
												id="headerspinner9" style="display: none; font-size: 24px"></i>
										</center>

									</div>


									<div class="box-body" style="padding: 2%;">
										<i class="fa fa-spinner fa-spin" id="loaderrrr2"
											style="font-size: 47px; position: absolute; left: 51%; top: 46%; display: none;"></i>
										<div>
											<table class="table table-bordered table-hover"
												id="eventslisting" style="width: 100%">

											</table>

										</div>


									</div>
								</div>
							</div>



						</div>

					</div>




					<!-- //	 -->
					<!-- //	 -->
					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="RuleAction" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="modal-content"
								style="width: 124%; border: 2px solid #A9A9A9; background-color: #13152a; margin-left: -25%; height: 479px;">

								<div class="modal-header" style="background-color: #335476;">

									<h4 class="modal-title" id="ruleheading"
										style="margin-right: 45%"></h4>
									<div id="cose_div" onclick="close45()" style="cursor: pointer;">x</div>

								</div>
								<div class="modal-body">
									<div class="row" id="Event_log_more_info_div">

										<div class="nirvana-card-color card">
											<!-- 											<div class="card-header" id="detailsHead"> -->
											<!-- 												<center> -->
											<!-- 													<h3 class="card-title" id="ruleheading"></h3> -->
											<!-- 												</center> -->
											<!-- 												<div id="cose_div" onclick="close45()">x</div> -->
											<!-- 											</div> -->
											<div class="card-body" style="height: 367px;">
												<div class="alert alert-dark" role="alert" id="statusupdate"
													style="display: none"></div>
												<div class="row">

													<div class="col-sm-6 col-6">

														<div class="description-block border-right">
															<div class="row">
																<span class="pull-left"
																	style="font-weight: bold; margin-left: -35%; color: #e97531;">STATUS</span>
															</div>
															<div class="row">
																<!-- 																<span id="Status" -->
																<!-- 																<select id="Status" name="Status" -->
																<!-- 																	class="form-control"> -->
																<!-- <!-- 																	<option value="-1">Please Select</option> -->




																<div class="dropdown" id="Status"
																	style="margin-left: -20%"></div>
															</div>


														</div>
													</div>
													<div class="col-sm-6 col-6">
														<div class="description-block">
															<div class="row">
																<span class="pull-left"
																	style="font-weight: bold; margin-left: -32%; color: #e97531;">SEVERITY</span>
															</div>
															<div class="row">
																<span id="severity"
																	style="font-size: 14px; color: #f8f9fa; text-align: initial;"></span>
															</div>


														</div>
													</div>
													<div class="col-sm-6 col-6">
														<div class="description-block border-right">
															<div class="row">
																<span class="pull-left"
																	style="font-weight: bold; margin-left: -28%; color: #e97531;">
																	RISK SCORE</span>
															</div>
															<div class="row">
																<span id="risk_score"
																	style="font-size: 14px; color: #f8f9fa; text-align: initial;">
																</span>
															</div>


														</div>
													</div>
													<div class="col-sm-6 col-6">
														<div class="description-block">
															<div class="row">
																<span class="pull-left"
																	style="font-weight: bold; margin-left: -38%; color: #e97531;">RULE
																</span>
															</div>
															<div class="row">
																<!-- 																<span class="pull-left" id="rule1" -->
																<!-- 																	style="font-size: 14px;color: #f8f9fa;margin-left: -8%;"> -->
																<!-- 																</span> -->

																<span id="rule1"
																	style="font-size: 14px; color: #f8f9fa; text-align: initial;">
																</span>
															</div>
														</div>
													</div>
												</div>
												<hr>
												<div class="row">
													<span class="pull-left"
														style="font-weight: bold; margin-left: 1%;">ALERT
														&nbsp;REASON<br> <br>
													</span>
												</div>
												<div class="row">
													<span class="pull-left" id="reason"
														style="font-size: 14px; color: #f8f9fa; margin-left: 1%;">
													</span>
												</div>

												<!-- 												<br> <br> -->
												<!-- 												<button type="submit" class="btn btn-primary m-t-10" -->
												<!-- 													id="take_action" name="take_action" value="Submit" -->
												<!-- 													style="margin-left: 80%; width: 20%; height: 10%;" -->
												<!-- 													onclick="addtocase()">Add Case</button> -->

											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<!--   // -->
				</div>
			</div>
		</div>
	</div>


	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- 	<script src="https://code.highcharts.com/highcharts.js"></script> -->
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
	<!-- endinject -->
	<!-- Plugin js for this page -->
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/dist/js/Lobibox.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/datejs/moment.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/datejs/moment-timezone-with-data.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>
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
		src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min_backup.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.select.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/fnFindCellRowIndexes.js"></script>
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/StatusListing.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.js"></script>

	<script>
		jQuery(document).ready(
				function(e) {
					function t(t) {
						e(t).bind("click", function(t) {
							t.preventDefault();
							e(this).parent().fadeOut()
						})
					}
					e(".dropdown-toggle").click(
							function() {
								var t = e(this).parents(".button-dropdown")
										.children(".dropdown-menu").is(
												":hidden");
								e(".button-dropdown .dropdown-menu").hide();
								e(".button-dropdown .dropdown-toggle")
										.removeClass("active");
								if (t) {
									e(this).parents(".button-dropdown")
											.children(".dropdown-menu")
											.toggle().parents(
													".button-dropdown")
											.children(".dropdown-toggle")
											.addClass("active")
								}
							});
					e(document).bind("click", function(t) {
						var n = e(t.target);
						if (!n.parents().hasClass("button-dropdown"))
							e(".button-dropdown .dropdown-menu").hide();
					});
					e(document).bind(
							"click",
							function(t) {
								var n = e(t.target);
								if (!n.parents().hasClass("button-dropdown"))
									e(".button-dropdown .dropdown-toggle")
											.removeClass("active");
							})
				});
	</script>
	<script>
		// Get the form element by its ID
		var form = document.getElementById('myForm');

		// Get the reset button element by its ID
		var resetButton = document.getElementById('reset-action');

		// Add an event listener to the reset button
		resetButton.addEventListener('click', function() {
			// Use the form's reset() method to clear all form fields
			form.reset();
		});
	</script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.js"></script>

	<script>
		jQuery(document).ready(
				function(e) {
					function t(t) {
						e(t).bind("click", function(t) {
							t.preventDefault();
							e(this).parent().fadeOut()
						})
					}
					e(".dropdown-toggle").click(
							function() {
								var t = e(this).parents(".button-dropdown")
										.children(".dropdown-menu").is(
												":hidden");
								e(".button-dropdown .dropdown-menu").hide();
								e(".button-dropdown .dropdown-toggle")
										.removeClass("active");
								if (t) {
									e(this).parents(".button-dropdown")
											.children(".dropdown-menu")
											.toggle().parents(
													".button-dropdown")
											.children(".dropdown-toggle")
											.addClass("active")
								}
							});
					e(document).bind("click", function(t) {
						var n = e(t.target);
						if (!n.parents().hasClass("button-dropdown"))
							e(".button-dropdown .dropdown-menu").hide();
					});
					e(document).bind(
							"click",
							function(t) {
								var n = e(t.target);
								if (!n.parents().hasClass("button-dropdown"))
									e(".button-dropdown .dropdown-toggle")
											.removeClass("active");
							})
				});
	</script>
</body>
</html>