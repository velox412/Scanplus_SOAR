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


.highcharts-background{
    fill: #13152A;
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
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div>
					<a class="btn btn-secondary" href="/ScanPlus-SOAR/dashboard/Alerts"
						style="background: none; border: none; margin-bottom: 0px; margin-top: 9px; color: white; margin-left: -9%;">
						<i class="fa fa-arrow-left" aria-hidden="true"></i>
					</a>
				</div>
				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: -9%">

<%-- 					<form action="<%=request.getContextPath()%>/Playbook/ShowAllCases" --%>
<!-- 						method="get"> -->
<!-- 						<button type="submit" class="btn btn-primary">Show Cases</button> -->
<!-- 					</form> -->



					<div class="row" style="margin-left: 4%;">
						<div class="col-6">
							<div class="row" style="margin-top: 0%; margin-left: -131px;">
								<div class="col-12" id="dashboardparamdiv"
									style="margin-left: 20%; margin-top: 2%;">
									<span style="font-weight: bold; margin-left: -13%;"> </span><span
										id="datetime"
										style="font-weight: bold; color: #e97531; display: none;"></span><i
										class="fa fa-calendar" aria-hidden="true"
										style="margin-left: 16%; cursor: pointer;"
										title="Date quick select" onclick="showdate_time()"></i>&nbsp;&nbsp;<span
										id="selected_time"></span><br>

								
								</div>

								<div class="col-12" style="display: none;"
									id="helptosetdashboarddiv">
									<span style="font-weight: bold;">No Dashboard parameters
										are set <a onclick="adminsetdashboardonclick()"><u>Click
												here</u></a> to set parameters....
									</span><br>
								</div>
							</div>
						</div>
					</div>
					
					
					


					<div id="responsive_width">
						<br>
						<div class="row">
							<div class="col-sm-12">
								<div class="description-block">
									<div class="row" style="margin-left: -18%;">
										
<!-- 										<span class="pull-Center" -->
<!-- 											style="font-weight: bold; margin-top: -3%; margin-left: 7%; color: #e97531;">Recent -->
<!-- 											Incident </span> -->

										
									</div>
								</div>
							</div>
						</div>


					
					
					
					<div class="row" style="margin-top: -1%; width: 272%; height: 36%; margin-left: -2%">
					<div class="col-md-4">
							<div id="" class="nirvana-card-color card" style="margin-left: 11%; height: 87%;">


                               <div id="container102" style="height: 383px; width: 1000px;  margin: 0 auto">
								


							</div>

						</div>
					</div>
					</div>
					
					

					<div class="row" style="margin-top: -2%; margin-left: 8%; width: 80%">
						<div class="nirvana-card-color card"
							style="width: 99%; margin-left: 1%;" id="tohideonloadid">
							<div class="box-body" style="height: -1%; overflow-y: auto;">
								<i class="fa fa-spinner fa-spin" id="loaderrrrlist"
									style="font-size: 30px; position: absolute; left: 51%; top: 46%; display: none;"></i>
									
									<center>
									<h4 class=""
										style="color: #e97531; width: 18%">Recent Incidents</h4>
										<hr>
								</center>
								
								<div>
									<table class="table table-bordered table-hover"
										id="Rulelisting" style="width: 100%">

										<col style="width: 1%">
										<col style="width: 1%">
										<col style="width: 1%">
										<col style="width: 1%">
										<col style="width: 5%">
										
										
										
										<thead>
									  </thead>
									</table>

								</div>
							</div>
						</div>
					</div>
				</div>
</div>

				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="Addcase" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true"
					style="margin-left: 5%">
					<div class="modal-dialog" style="width: 180%;">
						<div class="modal-content"
							style="width: 150%; border: 2px solid #A9A9A9; background-color: #13152a; margin-left: -35%">

							<div class="modal-header" style="background-color: #335476;">
								<button type="button" class="close" data-bs-dismiss="modal"
									aria-label="Close" style="margin-right: -59%; margin-top: -4%">
									<span aria-hidden="true">&times;</span>
								</button>
								<h4 class="modal-title" id="myLargeModalLabel"
									style="margin-right: 45%">Add Case</h4>

							</div>
							<div class="modal-body" style="overflow-y: scroll;">
								<div class="row">
									<div class="col-md-12">
										<div class="form-group">
											<label for="case_Name">Rule Name</label>
											<div class="form-group">
												<input type='text' name='case_Name' class='form-control'
													placeholder="Enter  Name" id='case_Name'>
											</div>
										</div>
									</div>
								</div>
								<div class="row">
									<div class="col-md-12">
										<div class="form-group">
											<label for="sub_case_Name">Reason</label>
											<div class="form-group">
												<input type='text' name='sub_case_Name' class='form-control'
													placeholder="Enter Sub Case Name" id='sub_case_name'>
											</div>
										</div>
									</div>
								</div>
								<div class="row">
									<div class="col-md-6">
										<label for="cars">Priority:</label>&nbsp;&nbsp;&nbsp; <br>
										<select name="cars" id="case_priority"
											style="width: 101%; height: 59%; margin-top: 0%;">
											<option value="1">level - 1</option>
											<option value="2">level - 2</option>
											<option value="3">level - 3</option>
											<option value="4">level - 4</option>
											<option value="5">level - 5</option>

										</select>
									</div>
									<div class="col-md-6">
										<label for="case_Name_duetime">Due Date:</label><input
											type="text" class="form-control" placeholder="date...."
											id="case_Name_duetime" name="case_Name_duetime">
									</div>
								</div>
								<div class="row">
									<div class="col-md-12">

										<label for="case_summery" style="margin-top: 2%;">Summary:</label>
										<input type="text" class="form-control"
											placeholder="summary..." id="case_summery"
											name="case_summery">
									</div>
								</div>
								<br>
								<div class="row">

									<input type="submit" class="btn btn-primary" id="Submit_case"
										name="Submit_case" value="submit"
										style="width: 11%; margin-left: 43%; height: 52%;">
								</div>
							</div>
						</div>
					</div>
				</div>
				<!--   // -->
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
									<!-- 	</div> -->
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
									aria-label="Close" style="margin-right: -102%; margin-top: -1%"
									id="backbutton">
									<span aria-hidden="true">&times;</span>
								</button>
								<h4 class="modal-title" id="myLargeModalLabel"
									style="margin-right: 89%; text-align: center;">Actionable</h4>
							</div>

							<div class="modal-body"
								style="overflow-y: scroll; margin-right: -140%">

								<form id="myForm">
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
																<label for="Type">Type :</label>
																<div class="form-group">
																	<input type='text' name='Type' class='form-control'
																		id='type' placeholder="Enter Response " />
																</div>
															</div>
														</div>

														<div class="col-md-6">
															<div class="form-group">
																<label for="Action">Action :</label> <select id="Action"
																	class="form-control"
																	onClick="getTypeAction(this.value)">
																	<option value="Please Select">Please Select</option>
																	<option value="Block Account">Block Account</option>
																	<option value="Unblock Account">Unblock
																		Account</option>
																	<option value="Block IP">Block IP</option>
																	<option value="Unblock IP">Unblock IP</option>
																	<option value="Application Blacklist">Application
																		Blacklist</option>
																	<option value="Application Whitelist">Application
																		Whitelist</option>
																	<option value="Enable Firewall">Enable
																		Firewall</option>
																	<option value="Disable Firewall">Disable
																		Firewall</option>
																		
																	<option value="Reset Password">Reset Password</option>	

																</select>
															</div>
														</div>

														<div class="row" id="actionmodal" style="display: none;">
															<div class="col-md-6" id="userSelect"
																style="display: none;">
																<div class="form-group">
																	<label for="uname">Username :</label>
																	<div class="form-group">
																		<select id="username1" class="form-control">
																		</select>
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


															<div class="col-md-6" id="UBA" style="display: none">
																<div class="form-group">
																	<label for="UBA">Username:</label>
																	<div class="form-group">
																		<input type='text' name='usernameAC'
																			class='form-control' placeholder="Enter user Name"
																			id='usernameAC' />
																	</div>
																</div>
															</div>


															<div class="col-md-6" id="ubl" style="display: none">
																<div class="form-group">
																	<label for="ubl">Username :</label>
																	<div class="form-group">
																		<input type='text' name='uname' class='form-control'
																			placeholder="Enter user Name" id='usernameunblock' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="passur" style="display: none">
																<div class="form-group">
																	<label for="passur">Username :</label>
																	<div class="form-group">
																		<input type='text' name='passuser' class='form-control'
																			placeholder="Enter user Name" id='passuser' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="hashppath"
																style="display: none">
																<div class="form-group">
																	<label for="hashppath">Application Path/ Name :</label>
																	<div class="form-group">
																		<input type='text' name='HASHPPATH'
																			class='form-control'
																			placeholder="Enter Application Path/ Name"
																			id='HASHPPATH' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="startservice"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Enter Start Service:</label>
																	<div class="form-group">
																		<input type='text' name='startservice'
																			class='form-control'
																			placeholder="Enter Start Service Name" id='startser' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="stopservice"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Enter Stop Service:</label>
																	<div class="form-group">
																		<input type='text' name='stopservice'
																			class='form-control'
																			placeholder="Enter Stop Service Name" id='stopser' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="startprocess"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Enter Start Process:</label>
																	<div class="form-group">
																		<input type='text' name='startprocess'
																			class='form-control'
																			placeholder="Enter Start Process Name" id='startpro' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="stoprocess"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Enter Stop Process:</label>
																	<div class="form-group">
																		<input type='text' name='stoprocess'
																			class='form-control'
																			placeholder="Enter Stop Process Name" id='stoppro' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="deletefil"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Delete File:</label>
																	<div class="form-group">
																		<input type='text' name='deletefil'
																			class='form-control'
																			placeholder="Enter delete fil Path" id='delfil' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="blockfile"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Block File :</label>
																	<div class="form-group">
																		<input type='text' name='blockfile'
																			class='form-control'
																			placeholder="Enter Block File Name" id='BLOCKFILE' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="Unblockfile"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Unblock File :</label>
																	<div class="form-group">
																		<input type='text' name='Unblockfile'
																			class='form-control'
																			placeholder="Enter Unblock File Name"
																			id='UNBLOCKFILE' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="resetpass"
																style="display: none">
																<div class="form-group">
																	<label for="resetpass">Reset Password:</label>
																	<div class="form-group">
																		<input type='text' name='Repass' class='form-control'
																			placeholder="Enter Password" id='Repass' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="serenable"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Service enable :</label>
																	<div class="form-group">
																		<input type='text' name='serenable'
																			class='form-control' placeholder="Enter Service"
																			id='Serenb' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="serdisable"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Service disable:</label>
																	<div class="form-group">
																		<input type='text' name='serdisable'
																			class='form-control' placeholder="Enter Service"
																			id='Serdis' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="portblock"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Port:</label>
																	<div class="form-group">
																		<input type='text' name='portblock'
																			class='form-control' placeholder="Enter Port"
																			id='PortB' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="portallow"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Port:</label>
																	<div class="form-group">
																		<input type='text' name='portallow'
																			class='form-control' placeholder="Enter Port"
																			id='PORTALLOW' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="installpkg"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Install package:</label>
																	<div class="form-group">
																		<input type='text' name='installpkg'
																			class='form-control' placeholder="Enter package name"
																			id='INSTALLPKG' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="uninstallpkg"
																style="display: none">
																<div class="form-group">
																	<label for="ubl">Uninstall package:</label>
																	<div class="form-group">
																		<input type='text' name='uninstallpkg'
																			class='form-control' placeholder="Enter package name"
																			id='UNINSTALLPKG' />
																	</div>
																</div>
															</div>

															<!-- ======================================== -->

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

															<div class="col-md-6" id="eip" style="display: none">
																<div class="form-group">
																	<label for="eip">Host IP :</label>
																	<div class="form-group">
																		<input type='text' name='EnableHostIp'
																			class='form-control' placeholder="Enter IP"
																			id='EnableHostIp' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="hdip" style="display: none">
																<div class="form-group">
																	<label for="hdip">Host IP :</label>
																	<div class="form-group">
																		<input type='text' name='DisableHostIp'
																			class='form-control' placeholder="Enter IP"
																			id='DisableHostIp' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="dnip" style="display: none">
																<div class="form-group">
																	<label for="dnip">Host IP :</label>
																	<div class="form-group">
																		<input type='text' name='DisableNetwork'
																			class='form-control' placeholder="Enter IP"
																			id='DisableNetwork' />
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

															<!-- 														<div class="col-md-6" id="ulr" style="display: none"> -->
															<!-- 															<div class="form-group"> -->
															<!-- 																<label for="ulr">URL :</label> -->
															<!-- 																<div class="form-group"> -->
															<!-- 																	<input type='text' name='ulr' class='form-control' -->
															<!-- 																		placeholder="Enter URL" id='URL' /> -->
															<!-- 																</div> -->
															<!-- 															</div> -->
															<!-- 														</div> -->

															<div class="col-md-6" id="blapppath"
																style="display: none">
																<div class="form-group">
																	<label for="blapppath">Application Path/ Name :</label>
																	<div class="form-group">
																		<input type='text' name='APPPATH' class='form-control'
																			placeholder="Enter Application Path/ Name"
																			id='APPPATH' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="wlapppath"
																style="display: none">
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
																		<input type='email' name='Ademail'
																			class='form-control'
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

															<div class="col-md-6" id="refile" style="display: none">
																<div class="form-group">
																	<label for="refile">Rename file:</label>
																	<div class="form-group">
																		<input type='text' name='REFILE' class='form-control'
																			placeholder="Enter Rename File " id='REFILE' />
																	</div>
																</div>
															</div>


															<div class="col-md-6" id="renameFile"
																style="display: none">
																<div class="form-group">
																	<label for="renameFile"> Filename/path :</label>
																	<div class="form-group">
																		<input type='text' name='RENAMEFILE'
																			class='form-control' placeholder="FILE NAME"
																			id='RENAMEFILE' />
																	</div>
																</div>
															</div>

															<div class="col-md-6" id="regrecovery"
																style="display: none">
																<div class="form-group">
																	<label for="regrecovery">Registry recovery:</label>
																	<div class="form-group">
																		<input type='text' name='REGRECOVERY'
																			class='form-control' placeholder="FILE NAME"
																			id='REGRECOVERY' />
																	</div>
																</div>
															</div>
														</div>



														<!-- 														<div class="col-md-12" id="addrule" style="display: none">											 -->
														<!-- 															<div class="row">														 -->
														<!-- 																<div class="col-md-6"> -->
														<!-- 																	<div class="form-group"> -->
														<!-- 																		<label for="addrule">Add rule :</label> <select -->
														<!-- 																			name="ruleAction" class="form-control" -->
														<!-- 																			id="ruleAction"> -->
														<!-- 																			<option value="Please Select">Please Select -->
														<!-- 																			</option> -->
														<!-- 																			<option value="allow">Allow Action</option> -->
														<!-- 																			<option value="block">Block Action</option> -->
														<!-- 																			<option value="notify">Notify Action</option> -->
														<!-- 																		</select> -->
														<!-- 																	</div> -->
														<!-- 																</div> -->


														<!-- 																<div class="col-md-6"> -->
														<!-- 																	<div id="inputField" style="display: none"> -->
														<!-- 																		<div class="form-group"> -->
														<!-- 																			<label for="inputValue">Rule Name:</label> <input -->
														<!-- 																				type="text" class="form-control" id="inputValue"> -->
														<!-- 																		</div> -->
														<!-- 																	</div> -->
														<!-- 																</div>																															 -->
														<!-- 															</div>															 -->
														<!-- 														</div> -->

													</div>
												</div>


												<!-- 												<div class="col-md-6" id="start_service" -->
												<!-- 													style="display: none"> -->
												<!-- 													<div class="form-group"> -->
												<!-- 														<label for="startService">Enter Service :</label> -->
												<!-- 														<div class="form-group"> -->
												<!-- 															<input type='text' name='start_service' -->
												<!-- 																class='form-control' placeholder="Enter Service " -->
												<!-- 																id='start_ser' /> -->
												<!-- 														</div> -->
												<!-- 													</div> -->
												<!-- 												</div> -->


												<!-- 												<div class="col-md-6" id="stop_service" -->
												<!-- 													style="display: none"> -->
												<!-- 													<div class="form-group"> -->
												<!-- 														<label for="stopService">Enter Service :</label> -->
												<!-- 														<div class="form-group"> -->
												<!-- 															<input type='text' name='stop_service' -->
												<!-- 																class='form-control' placeholder="Enter Service" -->
												<!-- 																id='stop_ser' /> -->
												<!-- 														</div> -->
												<!-- 													</div> -->
												<!-- 												</div> -->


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
								</form>
							</div>
						</div>
					</div>
				</div>


				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="modal-Procedure" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true"
					style="margin-left: 5%">
					<div class="modal-dialog" style="width: 180%;">
						<div class="nirvana-card-color modal-content"
							style="width: 64%; border: 2px solid #A9A9A900; background-color: #191c24; margin-left: -8%; overflow-x: auto; height: 100%; margin-top: 27%;">
							<div class="modal-header" style="background-color: #20223c;">

								<h4 class="modal-title" id="myLargeModalLabel"
									style="margin-right: 45%">Select Date</h4>
								<button type="button" id="closedate" class="close"
									data-dismiss="modal" aria-label="Close"
									style="margin-top: -6%; margin-right: -4%;">
									<span class="nirvana-summary-value" aria-hidden="true">×</span>
								</button>

							</div>
							<div class="modal-body">

								<div class="row">
									<div class="col-md-6">
										<a href="#" onclick='onclickdropdwn("Today");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Today</span></a><br>
										<br> <a href="#"
											onclick='onclickdropdwn("1w");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>This
												week</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("15m");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												15 minutes</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("30m");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												30 minutes</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("1h");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												1 hour</span></a><br> <br>
									</div>

									<div class="col-md-6">
										<a href="#" onclick='onclickdropdwn("24h");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												24 hours</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("7d");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												7 days</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("30d");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												30 days</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("90d");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												90 days</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("1y");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												1 year</span></a><br> <br>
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
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- 	<script src="https://code.highcharts.com/highcharts.js"></script> -->
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
<%-- 	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script> --%>
	<!-- endinject -->
	<!-- Plugin js for this page -->
<!-- 	<script -->
<%-- 		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script> --%>

     <script src="<%=request.getContextPath()%>/resources/highcharts.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/resources/dist/js/Lobibox.js"></script>
	<!-- Font Awesome Icons -->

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

	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>


	<!-- Datepickeer -->
	<script
		src="<%=request.getContextPath()%>
			/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js">
		
	</script>
	<!-- datepicker -->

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
		src="<%=request.getContextPath()%>/static/assets/js/RecentIncident.js"></script>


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

</body>
</html>