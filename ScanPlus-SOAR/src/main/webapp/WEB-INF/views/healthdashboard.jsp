<%@ page contentType="text/html; charset=UTF-8"%>

<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SIEM</title>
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

<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<!-- <style type="text/css">
table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}
.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}
.card-footer {
	border-top: 1px solid #343a40 !important;
}
.highcharts-background {
	fill: black;
}

.fa-users-cog {
	color: white;
}
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}
.highcharts-grid-line {
	fill: none;
	stroke: black;
}
.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}


</style> -->
<style type="text/css">
table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.card-footer {
	border-top: 1px solid #343a40 !important;
}

.highcharts-background {
	fill: black;
}

.fa-users-cog {
	color: white;
}
/* .h4 {text-align: center !important;} */
.dark-mode .card .card-footer {
	background-color: #343a40;
}
/* .card-title { */
/*     text-align: center !important; */
/* } */
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

/* ul {
	-moz-column-count: 2;
	/* 	-moz-column-gap: 20px; */
-webkit-column-count
:
 
2;
/* 	-webkit-column-gap: 20px; */
column-count
:
 
2;
/* 	column-gap: 20px; */
}
* /

.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}

[class$="-legend"] {
	list-style: none;
	cursor: pointer;
	padding-left: 0;
	font-size: 13px;
}

[class$="-legend"] li {
	display: inline-block;
	padding: 0 5px;
	/* 	width: 250px;  */
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
}

[class$="-legend"] li.hidden {
	text-decoration: line-through;
}

[class$="-legend"] li span {
	border-radius: 5px;
	display: inline-block;
	height: 10px;
	margin-right: 3px;
	width: 10px;
}
</style>
<!-- endinject -->
<style>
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

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5%;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

.dataTables_wrapper .dataTable thead th {
	/* animation: none; */
	border-bottom-width: thin !important;
	color: white;
	font-weight: bold;
}
</style>
<style type="text/css">
#container {
	max-width: 400px;
	margin: 0 auto;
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
</style>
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
</style>
<!-- Layout styles -->


<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
</head>

</style>
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<!-- <link rel="shortcut icon" -->
<%-- 	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" /> --%>
</head>
<body class="dark-mode">
	<div class="container-scroller" style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->

		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<!-- partial:partials/_navbar.jsp -->
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<!-- partial -->
			<div class="main-panel">
				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: -9%">
					<!-- Info boxes -->






					<div class="nirvana-card-color card-footer">
						<div class="row">
							<input type="hidden" name="srhidden" id="srhidden" /> <input
								type="hidden" name="iphidden" id="iphidden" /> <input
								type="hidden" name="ip_addresshidden1" id="ip_addresshidden1" />
							<div class="col-sm-2 col-6">
								<div class="description-block border-right">
									<h1 class="nirvana-summary-title ">Total Event</h1>
									<span class="nirvana-summary-value " id="currentsummary"></span>
								</div>
							</div>
							<div class="col-sm-2 col-6">
								<div class="border-right description-block ">

									<h1 class="nirvana-summary-title">Source IP</h1>
									<span class="nirvana-summary-value " id="sourceipcount"></span>
								</div>
							</div>
							<div class="col-sm-2 col-6">
								<div class="description-block border-right">
									<h1 class="nirvana-summary-title">Destination IP</h1>
									<span class="nirvana-summary-value " id="destipcount"></span>
								</div>
							</div>

							<!-- <div class="col-sm-2 col-6">
								<div class="description-block border-right">
									<h1 class="nirvana-summary-title">User Of Events</h1>
									<span class="nirvana-summary-value " id="usercount"></span>
								</div>
							</div> -->

						</div>
					</div>

					<br>

					<div class="row">
						<div class="col-md-4 grid-margin stretch-card">
							<div class="nirvana-card-color card">



								<div class="card-block">
									<br>
									<h4 class="card-title">Top 10 Message Rules</h4>
									<!-- <button onclick="downloadImage('threat')"
										class="btn btn-primary m-t-10" style="margin-left: 78%">View
										All</button> -->
									<div class="card-text">
									<center>
										<canvas id="pieChartthreat"></canvas>
										</center>
									</div>
								</div>
								<div class="nirvana-card-color card-footer">
									<div class="example customeTable" id="legendhost"
										style="max-height: 68px; overflow: auto;"></div>
								</div>
							</div>
						</div>
						<div class="col-md-4 grid-margin stretch-card">
							<div class="nirvana-card-color card">


								<div class="card-block">
									<br>
									<h4 class="card-title">Top 10 User</h4>
									<!-- <button onclick="downloadImage('top_user')"
										class="btn btn-primary m-t-10" style="margin-left: 78%">View
										All</button> -->
									<div class="card-text">
										<center>
											<canvas id="pieChartuser"></canvas>
										</center>
									</div>
								</div>
								<div class="nirvana-card-color card-footer">
									<div class="example customeTable" id="legenduser"
										style="max-height: 68px; overflow: auto;"></div>
								</div>
							</div>
						</div>
						<div class="col-md-4 grid-margin stretch-card">
							<div class="nirvana-card-color card">


								<div class="card-block">
									<br>
									<h4 class="card-title">Top 10 Source IP</h4>
									<!-- <button onclick="downloadImage('src_ip')"
										class="btn btn-primary m-t-10" style="margin-left: 78%">View
										All</button> -->
									<div class="card-text">
										<center>
											<canvas id="pieChartsrpip"></canvas>
										</center>
									</div>
								</div>
								<div class="nirvana-card-color card-footer">
									<div class="example customeTable" id="legendsrpip"
										style="max-height: 68px; overflow: auto;"></div>
								</div>
							</div>
						</div>

					</div>
					<div class="row">
						<div class="col-md-4 grid-margin stretch-card">
							<div class="nirvana-card-color card">


								<div class="card-block">
									<br>
									<h4 class="card-title">Top 10 Destination IP</h4>
									<!-- <button onclick="downloadImage('dest_ip')"
										class="btn btn-primary m-t-10" style="margin-left: 78%">View
										All</button> -->
									<div class="card-text">
										<center>
											<canvas id="pieChartdesip"></canvas>
										</center>
									</div>
								</div>
								<div class="nirvana-card-color card-footer">
									<div class="example customeTable" id="legenddesip"
										style="max-height: 68px; overflow: auto;"></div>
								</div>
							</div>
						</div>
						<div class="col-md-4 grid-margin stretch-card">
							<div class="nirvana-card-color card">


								<div class="card-block">
									<br>
									<h4 class="card-title">Top 10 Destination Port</h4>
									<!-- <button onclick="downloadImage('dest_port')"
										class="btn btn-primary m-t-10" style="margin-left: 78%">View
										All</button> -->
									<div class="card-text">
										<center>
											<canvas id="pieChartdesport"></canvas>
										</center>
									</div>
								</div>
								<div class="nirvana-card-color card-footer">
									<div class="example customeTable" id="legenddesport"
										style="max-height: 68px; overflow: auto;"></div>
								</div>
							</div>
						</div>
						<div class="col-md-4 grid-margin stretch-card">
							<div class="nirvana-card-color card">


								<div class="card-block">
									<br>
									<h4 class="card-title">Top 10 Impacted Host</h4>
									<!-- <button onclick="downloadImage('impact_host')"
										class="btn btn-primary m-t-10" style="margin-left: 78%">View
										All</button> -->
									<div class="card-text">
									<center>
										<canvas id="pieCharthost"
											></canvas>
											</center>

									</div>

								</div>
								<div class="nirvana-card-color card-footer">
									<div class="example customeTable" id="legendthreat"
										style="max-height: 68px; overflow: auto;"></div>
								</div>
							</div>
						</div>

					</div>

					<div class="row" id="onClickDataTableDiv"
						style="width: 102%; display: none;">

						<div class="col-12" style="width: 100%; left: 0%;">
							<!-- 							<br> <br> -->
							<div class="nirvana-card-color card">
								<div class="card-header">
									<h3 class="card-title" id="detailsHead"></h3>
								</div>
								<!-- 							<div class="box-header with-border" id="detailsHead" -->
								<!-- 								style="height: 34px; width: 100%;"></div> -->

								<div class="card-body">
									<div>
										<table class="table table-bordered table-hover"
											id="onClickDataTable">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<thead>
												<tr>

													<th>DATE & TIME</th>

													<th>Log Source</th>
													<th>Device Type</th>
													<th>Branch Name</th>
													<th>Source IP</th>
													<th>Destination</th>
													<th>Magnitude</th>
													<th>PARAM</th>
													<th>VALUE</th>
													<th>COUNT</th>
													<th>MESSAGE</th>

												</tr>
											</thead>
										</table>

									</div>
								</div>
							</div>
						</div>

					</div>
					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-viewRule1" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="nirvana-card-color modal-content"
								style="width: 120%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -20%">
								<div class="modal-header" style="background-color: #337AB7;">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -60%; margin-top: -6%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 45%">Details</h4>

								</div>
								<div class="modal-body" style="width: fit-content;">
									<table class="table table1 table-striped">

										<tr>

											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">ID :</b><font size="small"
												color='#DCDCDC'> <span id="id"></span></font></td>



										</tr>
										<tr></tr>
										<tr>

											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">Name :</b><font size="small"
												color="#DCDCDC"> <span id="name"></span></font></td>


										</tr>
										<tr></tr>
										<tr>

											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">Data Source : </b><font size="small"
												color='#DCDCDC'> <span id="datasource"></span></font></td>

										</tr>
										<tr></tr>
										<tr>


											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;"> Platforms : </b><font size="small"
												color='#DCDCDC'> <span id="platform"></span></font></td>


										</tr>
										<tr></tr>
										<tr>
											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">Detection :</b> <font size="small"
												color='#DCDCDC'> <span id="detection"></span></font></td>



										</tr>
										<tr></tr>
										<tr>
											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">Defense Bypassed :</b> <font
												size="small" color='#DCDCDC'> <span id="defension"></span></font></td>



										</tr>
										<tr>



										</tr>
										<tr>
											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">Tactic :</b><font size="small"
												color="gray"> <span id='#DCDCDC'></span></font></td>
										</tr>
										<tr></tr>
										<tr>
											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white">Description :</b> <font size="small"
												color='#DCDCDC'> <span id="description"></span></font></td>



										</tr>
									</table>


									<br>
								</div>
							</div>
						</div>
					</div>
					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-viewRule" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="nirvana-card-color modal-content"
								style="width: 120%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -20%">
								<div class="modal-header" style="background-color: #337AB7;">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -60%; margin-top: -6%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 35%">Multiport Details</h4>

								</div>
								<div class="modal-body" style="width: fit-content;">
									<table class="table table1 table-striped">

										<tr>

											<td class="text-wrap width-100" style="border-top: none"><b
												style="color: white;">Destination Port :</b><br> <font
												size="small" color='#DCDCDC'> <span id="port"></span></font></td>



										</tr>
										<tr></tr>




									</table>


									<br>
								</div>
							</div>
						</div>
					</div>
					<!-- 					<div> -->
					<%-- <jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>
					<!-- </div> -->
				</div>
				<div>
					<%-- <jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>
				</div>
			</div>
		</div>
	</div>
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<!-- container-scroller -->
	<!-- plugins:js -->

	<!-- endinject -->
	<!-- Plugin js for this page -->

	<!-- End plugin js for this page -->
	<!-- inject:js -->

	<!-- endinject -->
	<!-- Custom js for this page -->

	<!-- 		<script -->
	<%-- 			src="<%=request.getContextPath()%>/static/assets/js/dashboard.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/static/assets/js/devicetypedashboard.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/healthdashboard.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script> --%>


	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->

	<!-- endinject -->
	<!-- Plugin js for this page -->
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
	<%-- <script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script> --%>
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
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>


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