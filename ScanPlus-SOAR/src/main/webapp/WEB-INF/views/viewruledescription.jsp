<%@ page contentType="text/html; charset=UTF-8"%>

<%@ page isELIgnored="false"%>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="sec"
	uri="http://www.springframework.org/security/tags"%>
<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SIEM</title>
<!-- plugins:css -- <style type="text/css"> 
<!-- </style> -->
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.png" />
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
<script
	src="<%=request.getContextPath()%>/resources/js/highchart/highcharts.js"></script>
<script
	src="<%=request.getContextPath()%>/resources/js/highchart/sunburst.js"></script>
<script
	src="<%=request.getContextPath()%>/resources/js/highchart/exporting.js"></script>
<script
	src="<%=request.getContextPath()%>/resources/js/highchart/export-data.js"></script>
<script
	src="<%=request.getContextPath()%>/resources/js/highchart/accessibility.js"></script>
<style type="text/css">
table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5%;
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
/* .collapsible { */
/* 	background-color: #343a40; */
/* 	color: #fff; */
/* 	cursor: pointer; */
/* 	padding: 5px; */
/* 	width: 100%; */
/* 	border: none; */
/* 	text-align: left; */
/* 	outline: none; */
/* 	font-size: 14px; */
/* } */

/* .active, .collapsible:hover { */
/* 	background-color: #343a40; */
/* } */

/* .collapsible:after { */
/* 	content: '\002B'; */
/* 	color: white; */
/* 	font-weight: bold; */
/* 	float: right; */
/* 	margin-left: 5px; */
/* } */

/* .content { */
/* 	max-height: 0; */
/* 	font-size: 12px; */
/* 	transition: max-height 0.2s ease-out; */
/* 	padding: 0 3px; */
/* 	overflow: hidden; */
/* 	background-color: #343a40; */
/* } */


.highcharts-figure, .highcharts-data-table table {
	min-width: 320px;
	max-width: 800px;
	margin: 1em auto;
}

.highcharts-data-table table {
	font-family: Verdana, sans-serif;
	border-collapse: collapse;
	border: 1px solid #EBEBEB;
	margin: 10px auto;
	text-align: center;
	width: 100%;
	max-width: 500px;
}

.highcharts-data-table caption {
	padding: 1em 0;
	font-size: 1.2em;
	color: #555;
}

.highcharts-data-table th {
	font-weight: 600;
	padding: 0.5em;
}

.highcharts-data-table td, .highcharts-data-table th,
	.highcharts-data-table caption {
	padding: 0.5em;
}

.highcharts-data-table thead tr, .highcharts-data-table tr:nth-child(even)
	{
	background: #f8f8f8;
}

.highcharts-data-table tr:hover {
	background: #f1f7ff;
}

.li {
	background-color: rgba(255, 81, 49, 0.5);
	border-radius: 5px;
	display: inline-block;
	height: 10px;
	margin-right: 3px;
	width: 10px;
}

ul {
	list-style-type: none;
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
.highcharts-background {
    fill: #343a4000 !important;
}
.table-hover tbody tr:hover td {
    background:#414564;
    color:white;
   /*  opacity: 1; */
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
				<div class="nirvana-content-bg-color content-wrapper" style="margin-left: 10%">
					<div class="row">
						<div class="col-md-6 grid-margin stretch-card">
							<div class="nirvana-card-color card">
								<div class="card-body">

									<div class="box-body">
										<div class="table-responsive">
											<figure class="highcharts-figure">
												<div id="container"
													style="height: 480px; width: 500px; margin-left: -5%;"></div>
												<button onclick="downloadImage()"
													class="btn btn-primary m-t-10"
													style="margin-left: 84%; margin-top: -168%">View
													All</button>
											</figure>

										</div>

									</div>
								</div>
							</div>
						</div>


						<div class="col-md-4 grid-margin stretch-card">

							<div class="nirvana-card-color card">
								<div class="card-body">
									<h4 class="card-title">Events Rule</h4>
									<div class="box-body">
										<div class="table-responsive">
											<table class="table" id="EventAllDetails1">

												<thead>
													<tr>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: rgb(46 51 56 / 39%); color: white;">Rule
														</th>
														<th width='100px'
															style="border: 2px inset '#2E3338'; background-color: rgb(46 51 56 / 39%); color: white;">Rule
															Count</th>


													</tr>
												</thead>
											</table>

										</div>

									</div>
								</div>
							</div>
						</div>
					</div>

					<!-- 					<div class="row"> -->

					<!-- 						<div class="col-10"> -->

					<!-- 							<div class="card" style="height: 500px;"> -->

					<!-- 								<figure class="highcharts-figure"> -->
					<!-- 									<div id="container" -->
					<!-- 										style="height: 480px; width: 500px; margin-left: -45%"></div> -->
					<!-- 										<button onclick="downloadImage()" class="btn btn-primary m-t-10" style="margin-left:55%;margin-top: -187%">View All</button> -->


					<!-- <!-- 									<div style="margin-left: 65%; margin-top: -70%"> -->
					<!-- <!-- 									<span style="font: bold 16px Trebuchet MS, Verdana, sans-serif">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Event Categories<br></span> -->

					<!-- <!-- 										<ul> -->
					<!-- <!-- 											<li> -->
					<!-- <!-- 												<span style="background-color: rgb(149,206,255);border-radius: 5px;  display: inline-block;height: 10px;margin-right: 3px;width: 10px;"></span><span style="font-size:13px">Authentication(7) 
<!-- <!-- 											</span></li> 
<!-- <!-- 											<li> -->
					<!-- <!-- 												<span style="background-color: rgb(144,237,125);border-radius: 5px;  display: inline-block;height: 10px;margin-right: 3px;width: 10px;"></span><span style="font-size:13px">Access(3)</span> -->
					<!-- <!-- 											</li> -->
					<!-- <!-- 											<li> -->
					<!-- <!-- 												<span style="background-color:rgb(244,91,91);border-radius: 5px;  display: inline-block;height: 10px;margin-right: 3px;width: 10px;"></span><span style="font-size:13px">DoS(4)</span> -->
					<!-- <!-- 											</li> -->
					<!-- <!-- 											<li> -->
					<!-- <!-- 												<span style="background-color: rgb(241,92,128);border-radius: 5px;  display: inline-block;height: 10px;margin-right: 3px;width: 10px;"></span><span style="font-size:13px">System(4)</span> -->
					<!-- <!-- 											</li> -->
					<!-- <!-- 											<li> -->
					<!-- <!-- 												<span style="background-color: rgb(170,255,250);border-radius: 5px;  display: inline-block;height: 10px;margin-right: 3px;width: 10px;"></span><span style="font-size:13px">Recon(4)</span> -->
					<!-- <!-- 											</li> -->
					<!-- <!-- 											<li> -->
					<!-- <!-- 												<span style="background-color: rgb(67,67,72);border-radius: 5px;  display: inline-block;height: 10px;margin-right: 3px;width: 10px;"></span><span style="font-size:13px">Application(4)</span> 
<!-- <!-- 											</li> -->
					<!-- <!-- 											<li> -->
					<!-- <!-- 												<span style="background-color:rgb(128,133,233);border-radius: 5px;  display: inline-block;height: 10px;margin-right: 3px;width: 10px;"></span><span style="font-size:13px">Audit(4)</span> -->
					<!-- <!-- 											</li> -->
					<!-- <!-- 											<li> -->
					<!-- <!-- 												<span style="background-color: rgb(67,67,72);border-radius: 5px;  display: inline-block;height: 10px;margin-right: 3px;width: 10px;"></span><span style="font-size:13px">Control(4)</span> -->
					<!-- <!-- 											</li> -->
					<!-- <!-- 											<li> -->
					<!-- <!-- 												<span style="background-color: rgb(43,144,143);border-radius: 5px;  display: inline-block;height: 10px;margin-right: 3px;width: 10px;"></span><span style="font-size:13px">Risk(4)</span> -->
					<!-- <!-- 											</li> -->
					<!-- <!-- 										</ul> -->
					<!-- <!-- 									</div> -->
					<!-- 								</figure> -->


					<!-- 							</div> -->
					<!-- 						</div> -->
					<!-- 					</div> -->

					<div class="row" id="onClickDataTableDiv"
						style="width: 102%; display: none">

						<div class="col-md-10" style="width: 100%; left: 0%;">

							<div class="nirvana-card-color card">
								<div class="card-header">
									<h3 class="card-title" id="detailsHead"></h3>
								</div>

								<div class="card-body">
									<div>
										<table class="table table-bordered table-hover"
											id="onClickDataTable">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<thead>
												<tr>
													<th>Rule</th>
													<th>Param</th>
													<th>Severity</th>
													<th>Message</th>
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
		</div>
		<!--    <div> -->
		<%-- 					<jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>
		<!-- 				</div> -->
	</div>

	<!--   
				 </div>
				<!-- content-wrapper ends -->
	<!-- partial:<%=request.getContextPath()%>/partials/_footer.jsp -->

	<!-- partial -->
	</div>
	<!-- main-panel ends -->
	</div>
	<!-- page-body-wrapper ends -->
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<!-- container-scroller -->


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
		src="<%=request.getContextPath()%>/static/assets/js/viewRuldesc.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>


	<script type="text/javascript">
		window.onload = function() {
			var html = '<font style="font-size: 13px"> Admin Panel</font>';
			document.getElementById("b1").innerHTML = html;
		}
	</script>
</body>
</html>