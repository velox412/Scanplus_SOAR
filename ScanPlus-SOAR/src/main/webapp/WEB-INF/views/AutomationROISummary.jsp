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

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.css">



<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.css"
	rel="stylesheet" type="text/css">
<!-- Font Awesome Icons -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap-timepicker.min.css"
	type="text/css" />

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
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


/* width */
.box-body::-webkit-scrollbar {
	width: 5px;
}
#responsive_width.toggled
{
   margin-left:-130px;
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


.dataTables_filter {
	display: none;
}

.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}

.dt-buttons {
	float: left;
	margin-right: 10px;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
}
</style>
<style type="text/css">

/*  td { word-wrap: break-word;max-width:2000px; }              */
</style>
<style type="text/css">
.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5% !important;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*      font-weight: 600 !important;  */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.multiselect-container {
	/* 	width: 100%; */
	max-height: 200px;
	overflow-x: hidden;
	overflow-y: auto;
}

::-webkit-scrollbar {
	width: 8px;
	height:5px;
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

.card-title, .info-box-content {
	font-size: 0.95rem !important;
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

.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
}

table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

td.details-control {
	background:
/* 		url('https://datatables.net/examples/resources/details_open.png') */
		no-repeat center center;
	cursor: pointer;
}

tr.details td.details-control {
	background:
/* 		url('https://datatables.net/examples/resources/details_close.png') */
		no-repeat center center;
}

tr.shown td:first-child {
	background:
/* 		url('https://datatables.net/examples/resources/details_close.png') */
		no-repeat center center;
}

/*  th, td {  */
/*  	white-space: nowrap;  */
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
.details-container {
	width: 40%;
}
/* .details-container { */
/* 	width: 100%; */
/* 	height: 100%; */
/* /* 	background-color: #FFF; */
*
/
/* 	padding-top: 5px; */
/* } */
/* .details-table { */
/* 	width: 100%; */
/* 	background-color: #FFF; */
/* 	margin: 5px; */
/* } */
/* .title { */
/* 	font-weight: bold; */
/* } */
/* .iconSettings { */
/* 	margin-top: 5px; */
/* 	margin-bottom: 10px; */
/* 	font-size: 12px; */
/* 	position: relative; */
/* 	top: 1px; */
/* 	display: inline-block; */
/* 	font-family: 'Glyphicons Halflings'; */
/* 	font-style: normal; */
/* 	font-weight: 400; */
/* 	line-height: 1; */
/* 	-webkit-font-smoothing: antialiased; */
/* } */
/*  td.details-control {  */
/* width:40%; */
/*  } */
/* } */
/* tr.shown td.details-control { &:before { @extend .iconSettings; */
/* 	content: '\2212'; */
/* } */
/* } */
</style>
<style type="text/css">
/* table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child, */
/* 	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child */
/* 	{ */
/* 	border-right-width: 1px !important; */
/* } */
.box::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #191c24;
}

.box::-webkit-scrollbar {
	width: 12px;
	background-color: #191c24;
}

.box::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #2A3038;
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
	border-right: 1px solid #a1a3a9 !important;;
}

.nirvana-content-bg-color {
	background-color: #1e1e2f !important;
}

.nirvana-stick-to-top {
	/* border-top: 2px solid #3365f1 !important; */
	padding: 0px 0.75rem !important;
}

#alert_data_div .card:hover {
	/* transform: scale(1.01) translateY(-20px);
	box-shadow: 0 10px 20px rgba(0, 0, 0, .12), 0 4px 8px rgba(0, 0, 0, .06);
	transition: 0.5s; */
	transform: scale(1.01) translateY(-20px);
	box-shadow: 0 10px 20px rgba(0, 0, 0, .12), 0 4px 8px rgba(0, 0, 0, .06);
	transition: 0.5s;
}

.dark-mode .nav-tabs .nav-link {
	background-color: #00000000;
	border-color: #56606a #56606a transparent #56606a;
	color: #fff;
}

.dark-mode .nav-tabs .nav-link.active {
	background-color: #343a40;
	border-color: #56606a #56606a transparent #56606a;
	color: #fff;
}

.border-right {
	border-right: 1px solid #a1a3a9 !important;
}

table {
	margin: 0 auto;
	width: 100%;
	clear: both;
	border-collapse: collapse;
	table-layout: fixed;
	word-wrap: break-word;
}

#bargraph .highcharts-background {
	fill: #121529;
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

.swal2-modal .swal2-input {
	height: 69px;
	padding: 0 12px;
	background-color: #2b2f41;
	color: white;
}

.swal2-modal {
	min-height: 315px;
	-webkit-align-items: center;
	align-items: center;
	-webkit-justify-content: center;
	justify-content: center;
	-webkit-flex-direction: column;
	flex-direction: column;
	border-radius: 10px;
	height: 60%;
}

.swal2-modal .swal2-input {
	height: 69px;
	padding: 0 12px;
	background-color: #2b2f41;
	color: white;
}

.hidden {
	display: none;
}

.visuallyhidden {
	opacity: 0;
}

.col-md-3 {
	transition: all 0.6s linear;
}

.bg-success, .swal2-modal .swal2-buttonswrapper .swal2-styled.swal2-confirm
	{
	background-color: #54c062b5 !important;
}

#Table1_wrapper .dataTables_filter input[type="search"] {
	width: 105px; /* Adjust the width as per your preference */
	
}

#Table3_wrapper .dataTables_filter input[type="search"] {
	width: 105px; /* Adjust the width as per your preference */
}

#Table1 {
	width: 100%;
	table-layout: fixed;
}

#Table1 th, #Table1 td {
	white-space: nowrap;
	overflow: auto;
	text-overflow: ellipsis;
}

#Table3 {
	width: 100%;
	table-layout: fixed;
}

#Table3 th, #Table1 td {
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.button-wrapper {
	display: flex;
	justify-content: flex-start;
}

.small-button {
	padding: 5px 5px;
	background-color: #888888;
	color: #ffffff;
	border: none;
	border-radius: 20px;
	font-size: 14px;
	cursor: pointer;
	margin-right: 5px;
	font-size: 12px;
	margin-bottom: 3px:
}

#bargraph {
	background-color: #121529;
}

.dataTables_info {
	display: none;
}

.dataTable>thead>tr>th[class*="sort"]:before, .dataTable>thead>tr>th[class*="sort"]:after
	{
	content: "" !important;
}

div.dataTables_wrapper div.dataTables_filter label {
	font-weight: normal;
	white-space: nowrap;
	text-align: left;
	margin-right: 6%;
}

#table1 td {
	white-space: normal !important;
	word-wrap: break-word !important;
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
	<div class="container-scroller">
<%-- 		<jsp:include page="/WEB-INF/views/SoarSidebar.jsp" /> --%>
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<!-- partial:partials/_navbar.jsp -->
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
			<!-- partial -->


			<div class="main-panel" style="margin-left: 12%; margin-right: 1%">
				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: -4%">
					<div id="responsive_width">


                     <div>
					<div class="nirvana-card-color card-footer">
						<div class="row">

							<div class="col-sm-12">

								<div class="description-block border-right">
									<div class="row">
										<span class="pull-Center"
											style="font-weight: bold; margin-left: 38%">Automation
											ROI Summary</span>
									</div>

								</div>
							</div>





						</div>
					</div>




					<div class="nirvana-card-color card-footer">
						<div class="row">
							<input type="hidden" name="srhidden" id="srhidden" /> <input
								type="hidden" name="iphidden" id="iphidden" /> <input
								type="hidden" name="ip_addresshidden1" id="ip_addresshidden1" />

							<div class="col-sm-2 col-6">

								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">Resolved
											Events</span>
									</div>
									<br>
									<div class="row">
										<span class="pull-left" id=""
											style="font-size: 12px; color: #9b9b9bd9;"></span>
									</div>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="ThreatCountSpan"
												style="font-weight: bold; font-size: 50px;">1773</span>
										</div>
										<div class="col-sm-2" style="padding: 0%;">
											<span class="pull-left" id="levelthreatCountspan"></span><br>
											<span id="levelthreatcountspan1" class="pull-left"
												style="color: red;"></span>

										</div>

									</div>
								</div>
							</div>
							<div class="col-sm-2 col-6">

								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">Mean
											dwell time</span>
									</div>
									<br>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="sourceCountSpan"
												style="font-weight: bold; font-size: 50px;">0m</span>

										</div>
										<div class="col-sm-2" style="padding: 0%;">
											<span class="pull-left" id="levelsourceCountspan"></span><br>
											<span id="levelsourcecountspan1" class="pull-left"
												style="color: red;"></span>

										</div>

									</div>
								</div>
							</div>
							<div class="col-sm-2 col-6">
								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">Mean
											time resolve</span>
									</div>
									<br>
									<div class="row"></div>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="objectcountspan"
												style="font-weight: bold; font-size: 50px;"></span><i
												class="fa fa-spinner fa-spin" id="headerspinner2"
												style="font-size: 24px"></i>
										</div>
										<div class="col-sm-2" style="padding: 0%;">
											<span class="pull-left" id="objectcountlevelspan"
												style="display: none;"> </span><br> <span
												id="objectcountlevelspan1" class="pull-left"
												style="color: red; display: none;"></span>

										</div>

									</div>
								</div>
							</div>
							<div class="col-sm-2 col-6">

								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">FTE
											Gained</span>
									</div>
									<br>
									<div class="row"></div>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="TargetCountSpan"
												style="font-weight: bold; font-size: 50px;">27</span>
											<!-- 												<i class="fa fa-spinner fa-spin" id="headerspinner1" style="font-size: 24px"></i> -->
										</div>
										<div class="col-sm-2" style="padding: 0%;">
											<span class="pull-left" id="levelTargetCountspan"
												style="display: none;"></span><br> <span
												id="levelTargetcountspan1" class="pull-left"
												style="color: red; display: none;"></span>

										</div>

									</div>
								</div>
							</div>


							<div class="col-sm-2 col-6">

								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">Time
											Saved</span>
									</div>
									<br>
									<div class="row"></div>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="timesaved"
												style="font-weight: bold; font-size: 50px;">30m</span>
										</div>
										<div class="col-sm-2" style="padding: 0%;">
											<span class="pull-left" id="levelTargetCountspan"></span><br>
											<span id="levelTargetcountspan1" class="pull-left"
												style="color: red;"></span>

										</div>

									</div>
								</div>
							</div>

							<div class="col-sm-2 col-6">

								<div class="description-block ">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">Money
											Saved</span>
									</div>
									<br>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="dollarsaved"
												style="font-weight: bold; font-size: 50px;">4,337</span>
										</div>
										<div class="col-sm-2" style="padding: 0%;">
											<span class="pull-left" id="levelTargetCountspan"></span><br>
											<span id="levelTargetcountspan1" class="pull-left"
												style="color: red;"></span>

										</div>

									</div>
								</div>
							</div>


						</div>
					</div>

					<br> <br>





					<!-- Tab panes -->


					<div class="row">
					
					
					<div class="col-md-4">
							<div class="nirvana-card-color card">
								<div class="card-block">
									<br>
									<h4 class="card-title">
										<div class="btn-group pull-right"
											style="margin-left: -25%; margin-top: 0%; margin-left: 8%;">
											
											<ul class="dropdown-menu" aria-labelledby="dropdownCenterBtn"
												style="min-width: 1%; position: absolute; will-change: transform; top: 0px; left: 56px; transform: translate3d(-50px, 42px, 0px);">
												<li><a class="dropdown-item" href="#"
													onclick="showpiechartthreats();return false;"><span
														class="nirvana-summary-value" style='color: #71aaf1cc;'><i
															class="fa fa-pie-chart" aria-hidden="true"></i></span></a></li>
												<li><a class="dropdown-item" href="#"
													onclick="showtableinfothreats();return false;"><span
														class="nirvana-summary-value" style='color: #71aaf1cc;'><i
															class="fa fa-table" aria-hidden="true"></i></span></a></li>

											</ul>



										</div>


										Executed Action&nbsp;
									</h4>
									<div class="card-text" id="topthreatscardbody">
										<canvas id="pieChartevent" style="margin-left: 22%; display: block;box-sizing: border-box;height: 149.889px;width: 226.889px; height="179"></canvas>


									</div>
									<div class="card-text" id="topthreatscardbody66"
										style="display: none; min-height: 164px;">
										<center style="margin-top: 24%;">
											<span id="pieChartevent66"></span>
										</center>

									</div>
									<div class="card-text" style="display: none; padding: 3%;"
										id="topthreatscardbody2">
										<div class="example customeTable" id="legendTableeventunique"
											style="max-height: 218px; overflow: auto; min-height: 218px;"></div>
									</div>
									
									
								</div>
								<div class="nirvana-card-color card-footer"
									id="topthreatscardfooter">
									<div class="example customeTable" id="legendTableevent"
										style="max-height: 68px; overflow: auto;"></div>
								</div>
								<div class="box-body" >
								<div style="max-height: 125px;overflow: auto;">
											<table class="table" id="Table4" style="width: 100%">

												<thead>
													<tr style="width: 30%;">
														<th style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;width: 90px;">Action Name</th>
														<th style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;width: 100px;">Count</th>
														
													</tr>
												</thead>
											</table>

										</div>
								
								</div>
								
							</div>
						</div>



						<div class="col-md-4">
							<div class="nirvana-card-color card">
								<div class="card-block">
									<br>
									<h4 class="card-title">
										<div class="btn-group pull-right"
											style="margin-left: -25%; margin-top: 0%;"></div>
										<span class='bi bi-square' style='color: red'></span>Top
										Playbook And Actions&nbsp;
									</h4>


									<div class="box-body" >
										<div style="max-height: 176px;overflow: auto;" >
											<table class="table" id="Table1" style="width: 100%; margin-right: -2%;">
												
												<thead>
													<tr style="width: 30%;">
														<th
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Top
															Playbook</th>
														<th
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Action</th>

														<th
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;"white;>Execute
															Time</th>

													</tr>
												</thead>
											</table>


										</div>


									</div>

								</div>

							</div>
						</div>

                            

						<div class="col-md-4">
							<div class="nirvana-card-color card" style="margin-right: 2px;">
								<div class="card-block" style="margin-right: 0%;">
									<br>
									<h4 class="card-title">
										<div class="btn-group pull-right"
											style="margin-left: -25%; margin-top: 0%;"></div>
										<span class='bi bi-square' style='color: red'></span>Asset
										Health &nbsp;
										<!-- 										<i class="fa fa-spinner fa-spin" -->
										<!-- 											id="headerspinner7" style="font-size: 24px"></i> -->
									</h4>


									<div class="box-body" >
										<div style="max-height: 176px;overflow: auto;">
											<table class="table" id="Table3"
												style="width: 150%; margin-right: -2%;">

												<thead>
													<tr style="width: 30%;">
														<th style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;width: 10px;">SR_NO</th>
														<th style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;width: 80px;">Asset</th>
														<th style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;width: 70px;">Last Attempt</th>
														<th style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;width: 30px;">Status</th>
													</tr>
												</thead>
											</table>


										</div>


									</div>

								</div>

							</div>
						</div>




					</div>

					<!-- main-panel ends -->
				</div>
				<!-- content-wrapper ends -->
				<!-- partial:partials/_footer.jsp -->

				<!-- 					<div> -->

				<!-- 					</div> -->
				<!-- partial -->

				<!-- page-body-wrapper ends -->

			</div>
			</div>
<!-- 			main class close -->
			
			<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modelviewIpAddresslistingdata" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="modal-content"
								style="width: 150%; border: 2px solid #A9A9A9; background-color: #13152a; margin-left: -35%">

								<div class="modal-header" style="background-color: #335476;">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close"
										style="margin-right: -67%; margin-top: -4%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 33%">View Executed Action Report</h4>
								</div>
								<div class="modal-body">
                                                <div class="row">
                                                        <div class="col-md-12">


                                                                <table class="table table1 table-striped"
                                                                        id="ipAddresslistingdataTable" style="width: 100%">
                                                                        <thead>
                                                                                <tr>
<!--                                                                                         <th>SR NO</th> -->
                                                                                        <th>ACTION</th>
                                                                                        <th>TYPE</th>
                                                                                        <th>Suspicious</th>
                                                                                        
                                                                                </tr>
                                                                        </thead>
                                                                        <tbody>

                                                                        </tbody>

                                                                </table>
                                                                <br>
                                                        </div>
                                                </div>
                                        </div>
								

							</div>
						</div>
					</div>
					
			
			
		</div>
		
	</div>
	</div>
	
	
	
	<!-- Model               -->
	
	 
                
               <!-- Model View --> 
                
                
               
					
		
	
	<jsp:include page="/WEB-INF/views/RoiFooter.jsp" />
	


	<script
		src="<%=request.getContextPath()%>/static/assets/js/AutomationROISummary.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>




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

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- 	<script src="https://code.highcharts.com/highcharts.js"></script> -->
	<script
		src="<%=request.getContextPath()%>/static/assets/js/highcharts.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<!-- inject:js -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js">
		
	</script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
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
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.select.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.js"></script>

	<!-- 		<script src="https://code.highcharts.com/highcharts.js"></script> -->
<!-- 	<script src="https://code.highcharts.com/modules/exporting.js"></script> -->
<!-- 	<script src="https://code.highcharts.com/modules/export-data.js"></script> -->
<!-- 	<script src="https://code.highcharts.com/modules/accessibility.js"></script> -->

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