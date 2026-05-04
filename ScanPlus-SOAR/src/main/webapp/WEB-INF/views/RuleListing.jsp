<%@ page contentType="text/html; charset=UTF-8"%>
<%@ page contentType="text/html; charset=UTF-8"%>

<%@ page isELIgnored="false"%>
<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SOAR</title>
<%--<link rel="stylesheet" href="<%=request.getContextPath()%>/static/assets/css/font-awesome.min.css"> --%>
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.css">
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
<!-- <link
	href="http://ajax.googleapis.com/ajax/libs/jqueryui/1.8.16/themes/ui-lightness/jquery-ui.css"
	rel="stylesheet" type="text/css" /> -->
<link
	href="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.css"
	rel="stylesheet" />
<link
	href="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.css"
	rel="stylesheet" />

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/assests/css/select2.min.css">

<!-- <link rel="stylesheet"

	href="http://code.jquery.com/ui/1.12.1/themes/smoothness/jquery-ui.css"> -->

<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>


<!-- <script src="https://cdn.jsdelivr.net/npm/chart.js"></script> -->
<style type="text/css">

/*  td { word-wrap: break-word;max-width:2000px; }              */
</style>
<style type="text/css">
.ui-widget-content {
	border: 1px solid #aaaaaa;
	background: #343a40;
	color: #ffffff;
	font-size: small;
}

.dt-buttons {
	float: left;
	margin-right: 10px;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}
/* div.dataTables_wrapper div.dataTables_paginate { */
/* 	margin-left: 20%; */
/* 	margin-top: 3%; */
/* } */
.card-header:first-child {
	border-bottom: 2px solid #6c757d;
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

.ui-autocomplete {
	max-height: 250px; /* Set your desired maximum height here */
	overflow-y: auto;
	/* Add a vertical scrollbar when the content exceeds the maximum height */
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
	/* border-color: #6c757d; */
	border: 1 px solid #6c757d;
}

.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.dataTables_scrollBody::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #454d55;
}

.focusedRow {
	font-weight: bold;
	text-shadow: 1px 1px 0px #EEE;
	color: #111;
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

.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
	font-size: 12px;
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
/*  th, td {  */
s /*  	white-space: nowrap;  */
	/*  }  */
	/* div.dataTables_wrapper { */
	/* 	width: 1000px; */
	/* 	/* 	margin: 0 auto; */                         
* /
	/* } */        
	                                                                

.container {
	margin-top: 15px; . details-row { td { padding : 0;
	margin: 0;
	*/
	*/
}

}
}
.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

select {
	border: none;
	background: transparent;
	/*background-color: blue;*/
	-webkit-appearance: none;
	-moz-appearance: none;
	appearance: none;
	width: 180px;
	height: 34px;
	padding-top: 0px;
	background-size: 20px;
	color: #ffffff;
	font-size: 30px;
}

select option {
	color: #424146;
	background: #ffffff;
}
</style>
<style type="text/css">
.box::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #191c24;
}

.box::-webkit-scrollbar {
	width: 12px;
	background-color: #191c24;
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

.box::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #2A3038;
}

.btn-default {
	color: #333;
	background-color: #4C4C4C;
	border-color: none;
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

.disable-div22 {
	color: #fff;
	opacity: 0.4;
	pointer-events: none;
	cursor: not-allowed;
}

.btn-primary
























































:not




























 




























(
.btn-light




























 




























)
:not




























 




























(
.btn-secondary




























 




























), .wizard>.actions




























 




























a
























































:not





























	




























(
.btn-light




























 




























)
:not




























 




























(
.btn-secondary




























 




























) {
	color: #ffffff;
	background: seagreen;
	border-block-color: revert;
	border-left-color: revert;
	border-right-color: revert;
}

::placeholder { /* Chrome, Firefox, Opera, Safari 10.1+ */
	color: white;
}

table.dataTable tbody>tr.selected, table.dataTable tbody>tr>.selected {
	background-color: #414564;
}

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
}

.dark-mode



























 



























.custom-file-label, .dark-mode



























 



























.custom-file-label






















































:






















































:after, .dark-mode



























 



























.form-control






















































:not



























 



























 ( .form-control-navbar



























 



























 ) :not



























 



























 ( .form-control-sidebar




























	



























 ) :not



























 



























 ( .is-invalid



























 



























 ) :not



























 



























 ( :focus



























 



























 ) {
	border-color: #6c757d00;
	background-color: #6c757d38; pre { background : #00000061;
	padding: 15px;
	font-size: 14px;
	color: #fff;
}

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
</style>

<!-- endinject -->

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
			<!-- partial:partials/_navbar.jsp -->
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: -9%;">





					<div class="row" style="width: 102%;">

						<a class="btn btn-secondary"
							href="/ScanPlus-SOAR/dashboard/Alerts"
							style="background: none; border: none; margin-bottom: 0px; margin-top: 5px; color: white; margin-left: -28%;">
							<i class="fa fa-arrow-left" aria-hidden="true"
							style="margin-left: -46%;"></i>
						</a> <input type="hidden" id="rule_add" name="rule_add"
							value="${rule_val}">
						<%-- 							<input type="hidden" id="ip_add" name="ip_add" value="${ip_val}"> --%>
						<div class="col-md-12" style="margin-top: -3%;">
							<div class="nirvana-card-color card" id="tohideonloadid">
								<div class="card-header">
									<center>
										<h3 class="card-title" id="detailsHead85">
											<span></span>
										</h3>
									</center>
								</div>

								<div class="card-body">

									<div>
										<table class="table table-bordered table-hover"
											id="windowsAllDetails1" style="width: 100%">

											<thead style="color: white">
												<tr>
													<!-- 														<th></th> -->
													<!-- 														<th>DATE & TIME</th> -->
													<!-- 														<th>Log Source</th> -->
													<!-- 														<th>Magnitude</th> -->
													<!-- 														<th>Device Type</th> -->
													<!-- 														<th>Branch Name</th> -->
													<!-- 														<th>Source IP</th> -->
													<!-- 														<th>Destination</th> -->
													<!-- 														<th>Rule</th> -->
													<!-- 														<th>PARAM</th> -->
													<!-- 														<th>VALUE</th> -->
													<!-- 														<th>COUNT</th> -->
													<!-- 														<th>MESSAGE</th> -->
													<!-- 														<th>Action</th> -->

												</tr>

											</thead>
											<tbody>
											</tbody>

										</table>

										<center>
											<i class="fa fa-spinner fa-spin" id="headerspinner1"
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

					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="ActionableModal11" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="modal-content"
								style="width: 169%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -35%">
								<div class="modal-header" style="background-color: #335476;">
									<button type="button" class="close" data-bs-dismiss="modal"
										aria-label="Close"
										style="margin-right: -102%; margin-top: -1%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 89%; text-align: center;">Actionable</h4>

								</div>

								<div class="modal-body"
									style="overflow-y: scroll; margin-right: -140%">



									<div class="row">
										<div class="col-md-5 " style="width: 100%">
											<div class="nirvana-card-color card"
												style="width: 100%; height: 100%;">



												<div class="card-block"
													style="padding-top: 3%; padding-left: 3%; padding-right: 3%;">

													<div class="row">
														<input type="hidden" name="iphidden" id="iphidden" /> <input
															type="hidden" name="branchhidden45" id="branchhidden45" />
														<div class="col-md-6">

															<div class="form-group">
																<label for="type">Action :</label> <select id="Action"
																	class="form-control"
																	" onClick="getTypeAction(this.value)">
																	<option value="">Please Select</option>
																	<!-- 													<option value="Account Enrichment">Account Enrichment</option> -->
																	<option value="Block Account">Block Account</option>
																	<option value="Unblock Account">Unblock
																		Account</option>
																	<!-- 													<option value="Block Email">Block Email</option> -->
																	<!-- 													<option value="Block File">Block File</option> -->
																	<!-- 													<option value="Block Indicators">Block Indicators</option> -->
																	<option value="Block IP">Block IP</option>
																	<option value="Block URL">Block URL</option>
																	<option value="Unblock IP">Unblock IP</option>
																	<option value="Application Blacklist">Application
																		Blacklist</option>
																	<option value="Application Whitelist">Application
																		Whitelist</option>
																	<!-- 													<option value="CVE Enrichment">CVE Enrichment</option> -->
																	<!-- 													<option value="Detonate File">Detonate File</option> -->
																	<!-- 													<option value="Detonate URL">Detonate URL</option>  -->
																	<!-- 													<option value="Domain Enrichment">Domain Enrichment</option> -->
																	<!-- 													<option value="Email Address Enrichment">Email Address Enrichment</option> -->
																	<!-- 													<option value="Endpoint Enrichment">Endpoint Enrichment</option> -->
																	<!-- 													<option value="Entity Enrichment">Entity Enrichment</option> -->
																	<!-- 													<option value="Extract Indicators From File">Extract Indicators From File</option> -->
																	<!-- 													<option value="File Enrichment - File reputation">File Enrichment - File reputation</option> -->
																	<!-- 													<option value="File Enrichment">File Enrichment</option> -->
																	<!-- 													<option value="Get endpoint details">Get endpoint details</option> -->
																	<!-- 													<option value="Get File Sample By Hash">Get File Sample By Hash</option> -->
																	<!-- 													<option value="Get File Sample From Path">Get File Sample From Path</option> -->
																	<!-- 													<option value="Get host forensics">Get host forensics</option>  -->
																	<!-- 													<option value="Get Original Email">Get Original Email</option> -->
																	<!-- 													<option value="IP Enrichment - External">IP Enrichment - External</option> -->
																	<!-- 													<option value="IP Enrichment">IP Enrichment</option> -->
																	<!-- 													<option value="IP Enrichment - Internal">IP Enrichment - Internal</option> -->
																	<!-- 													<option value="Isolate Endpoint">Isolate Endpoint</option> -->
																	<!-- 													<option value="Retrieve File from Endpoint">Retrieve File from Endpoint</option> -->
																	<!-- 													<option value="Search And Delete Emails">Search And Delete Emails</option> -->
																	<!-- 													<option value="Search Endpoint by CVE">Search Endpoint by CVE</option> -->
																	<!-- 													<option value="Search Endpoints By Hash">Search Endpoints By Hash</option> -->
																	<!-- 													<option value="Threat Hunting">Threat Hunting</option> -->
																	<!-- 													<option value="Unisolate Endpoint">Unisolate Endpoint</option> -->
																	<!-- 													<option value="URL Enrichment">URL Enrichment</option>  -->
																</select>
															</div>

														</div>

														<div class="col-md-6">
															<div class="form-group">
																<label for="Type">Type :</label>
																<div class="form-group">
																	<input type='text' name='Type' class='form-control'
																		id='type' placeholder="Enter Response " />
																</div>
															</div>
														</div>



														<div class="col-md-6" id="acntenc" style="display: none">
															<div class="form-group">
																<label for="uname">Account Enrich :</label>
																<div class="form-group">
																	<input type='text' name='accountEnrichment'
																		class='form-control'
																		placeholder="Enter Account Enrichment"
																		id='accountEnrichment' />
																</div>
															</div>
														</div>

														<div class="col-md-6" id="username" style="display: none">
															<div class="form-group">
																<label for="uname">Username :</label>
																<div class="form-group">
																	<input type='text' name='uname' class='form-control'
																		placeholder="Enter user Name" id='username1' />
																</div>
															</div>
														</div>

														<!-- 										======================================== -->



														<div class="col-md-6" id="email" style="display: none">
															<div class="form-group">
																<label for="ename">Email :</label>
																<div class="form-group">
																	<input type='text' name='Email' class='form-control'
																		placeholder="Enter Email" id='Email' />
																</div>
															</div>
														</div>

														<div class="col-md-6" id="fle" style="display: none">
															<div class="form-group">
																<label for="uname">Select File :</label>
																<div class="form-group">
																	<input type='file' name='uname' class='form-control'
																		id='file' />
																</div>
															</div>
														</div>

														<div class="col-md-6" id="bip" style="display: none">
															<div class="form-group">
																<label for="bip">IP :</label>
																<div class="form-group">
																	<input type='text' name='ip' class='form-control'
																		placeholder="Enter IP" id='BlockIp' />
																</div>
															</div>
														</div>



														<div class="col-md-6" id="ubip" style="display: none">
															<div class="form-group">
																<label for="bip">IP :</label>
																<div class="form-group">
																	<input type='text' name='ip' class='form-control'
																		placeholder="Enter IP" id='UnblockIP' />
																</div>
															</div>
														</div>

														<div class="col-md-6" id="dip" style="display: none">
															<div class="form-group">
																<!-- 												<label for="bip">Block IP :</label> -->
																<div class="form-group">
																	<!-- 													<input type='hidden' name='ip' value="192.168.0.224" class='form-control' -->
																	<!-- 														placeholder="Enter IP" id='clientip' -->
																	<!-- 														 /> -->
																</div>
															</div>
														</div>

														<div class="col-md-6" id="ulr" style="display: none">
															<div class="form-group">
																<label for="ulr">URL :</label>
																<div class="form-group">
																	<input type='text' name='ulr' class='form-control'
																		placeholder="Enter URL" id='URL' />
																</div>
															</div>
														</div>

														<div class="col-md-6" id="blapppath" style="display: none">
															<div class="form-group">
																<label for="blapppath">Application Path/ Name :</label>
																<div class="form-group">
																	<input type='text' name='APPPATH' class='form-control'
																		placeholder="Enter Application Path/ Name"
																		id='APPPATH' />
																</div>
															</div>
														</div>

														<div class="col-md-6" id="wlapppath" style="display: none">
															<div class="form-group">
																<label for="wlapppath">Application Path/ Name :</label>
																<div class="form-group">
																	<input type='text' name='WLAPPPATH'
																		class='form-control'
																		placeholder="Enter Application Path/ Name"
																		id='WLAPPPATH' />
																</div>
															</div>
														</div>

														<div class="col-md-6" id="hfile" style="display: none">
															<div class="form-group">
																<label for="hfile">File :</label>
																<div class="form-group">
																	<input type='file' name='fle' class='form-control'
																		placeholder="Enter user Name" id='fle' />
																</div>
															</div>
														</div>



														<div class="col-md-6" id="dfile" style="display: none">
															<div class="form-group">
																<label for="dfile">File :</label>
																<div class="form-group">
																	<input type='file' name='dfile' class='form-control'
																		id='dfle' />
																</div>
															</div>
														</div>


														<div class="col-md-6" id="durl" style="display: none">
															<div class="form-group">
																<label for="durl">URL :</label>
																<div class="form-group">
																	<input type='text' name='durl' class='form-control'
																		placeholder="Enter url" id='Durl' />
																</div>
															</div>
														</div>

														<div class="col-md-6" id="Ademail" style="display: none">
															<div class="form-group">
																<label for="Ademail">Email Address :</label>
																<div class="form-group">
																	<input type='email' name='Ademail' class='form-control'
																		placeholder="Enter Email Address" id='Addemail' />
																</div>
															</div>
														</div>

														<div class="col-md-6" id="efile" style="display: none">
															<div class="form-group">
																<label for="efile">File :</label>
																<div class="form-group">
																	<input type='file' name='efle' class='form-control'
																		id='efle' />
																</div>
															</div>
														</div>





													</div>





												</div>


												<div class="row" style="margin-left: -4%; margin-top: 3%;">
													<br> <br>
													<center>
														<input type="button" class="btn btn-primary m-t-10"
															id="submit-action" name="submit-action" value="Submit"
															tabindex="9"><i class="fa fa-spinner fa-spin"
															id="headerspinner"
															style="font-size: 24px; display: none;"></i></input>&nbsp; <input
															type="reset" class="btn btn-primary m-t-10"
															id="reset-action" name="reset-action" value="Reset"
															tabindex="10">
													</center>
												</div>
											</div>
											<br>
										</div>
										<div class="col-md-2"></div>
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

	<script
		src="<%=request.getContextPath()%>/resources/assests/js/jquery.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/bootstrap.bundle.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/assests/js/select2.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
	<!-- <script src="http://code.jquery.com/jquery-1.8.2.min.js"></script> -->
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>
	<%-- <script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/popper.min.js"></script> --%>
	<!-- <script src="https://code.jquery.com/jquery-3.6.0.js"></script>
	<script src="https://code.jquery.com/ui/1.13.1/jquery-ui.js"></script> -->

	<%-- <script
		src="<%=request.getContextPath()%>/static/assets/js/QueryBuilder.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/RuleSummary.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- 	<script src="https://code.highcharts.com/highcharts.js"></script> -->

	<%-- <script
		src="<%=request.getContextPath()%>/static/assets/js/QueryBuilder.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<!-- 	<script -->
	<!-- 		src="https://cdnjs.cloudflare.com/ajax/libs/date-fns/1.30.1/date_fns.js"></script> -->
	<!-- 	<script -->
	<!-- 		src="https://cdn.jsdelivr.net/npm/chartjs-adapter-date-fns/dist/chartjs-adapter-date-fns.bundle.min.js"></script> -->

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>

	<!-- inject:js -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js">

		<!-- Datepickeer -->
		
		<script
			src="<%=request.getContextPath()%>
			/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js" >
		</script>
	<!-- datepicker -->

	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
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
		src="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
	<script>
		$(document).ready(
				function() {

					/* Centering the modal vertically */
					function alignModal() {
						var modalDialog = $(this).find(".modal-dialog");
						modalDialog.css("margin-top", Math.max(0, ($(window)
								.height() - modalDialog.height()) / 2));

					}
					$(".modal").on("shown.bs.modal", alignModal);

					/* Resizing the modal according the screen size */
					$(window).on("resize", function() {
						$(".modal:visible").each(alignModal);
					});

				});
	</script>
</body>
</html>