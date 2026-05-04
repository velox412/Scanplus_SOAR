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
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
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
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />

</head>
<body class="dark-mode">
	<div class="nirvana-content-bg-color container-scroller"
		style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->

		<!-- partial -->
		<div
			class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: -9%">




					<div class="nirvana-card-color card-footer">
						<div class="row">
							<input type="hidden" name="srhidden" id="srhidden" /> <input
								type="hidden" name="iphidden" id="iphidden" /> <input
								type="hidden" name="ip_addresshidden1" id="ip_addresshidden1" />
							<div class="col-sm-2 col-6">
								<div class="description-block border-right">
									<h1 class="nirvana-summary-title ">Total Events</h1>
									<span class="nirvana-summary-value " id="currentsummary"></span><i
										class="fa fa-spinner fa-spin" id="headerspinner"
										style="font-size: 24px"></i>
								</div>
							</div>
							<div class="col-sm-2 col-6">
								<div class="border-right description-block ">

									<h1 class="nirvana-summary-title">Host</h1>
									<span class="nirvana-summary-value " id="currentdevice"></span><i
										class="fa fa-spinner fa-spin" id="headerspinner1"
										style="font-size: 24px"></i>
								</div>
							</div>
							<div class="col-sm-2 col-6">
								<div class="description-block border-right">
									<h1 class="nirvana-summary-title">Host Type</h1>
									<span class="nirvana-summary-value " id="currentdevicetype"></span><i
										class="fa fa-spinner fa-spin" id="headerspinner3"
										style="font-size: 24px"></i>
								</div>
							</div>

						</div>
					</div>

										<div class="row">
<!-- 											<div class="col-xl-2 col-sm-6 grid-margin stretch-card" id="emer"> -->
<!-- 												<div class="card" style="cursor: pointer;height:5rem;"> -->
<!-- 													<div class="card-body"> -->
<!-- 														<div class="row"> -->
<!-- 															<div class="col-9"> -->
<!-- 																<div class="d-flex align-items-center align-self-start"> -->
<!-- 																	<h3 class="mb-0" id="currentsummary"></h3> -->
<!-- 																	<p class="text-success ml-2 mb-0 font-weight-medium"></p> -->
<!-- 																</div> -->
<!-- 															</div> -->

<!-- 														</div> -->
<!-- 														<h6 class="text-success font-weight-normal">Total Events</h6> -->

<!-- 													</div> -->
<!-- 												</div> -->
<!-- 											</div> -->

											<div class="col-xl-2 col-sm-6 grid-margin stretch-card">
												<div class="card" style="cursor: pointer;height:5rem;">
													<div class="card-body">
														<div class="row">
															<div class="col-9">
																<div class="d-flex align-items-center align-self-start">
																	<h3 class="mb-0" id="currentdevice"></h3>
																	                          <p class="text-danger ml-2 mb-0 font-weight-medium">kps</p>
																</div>
															</div>

														</div>
														<h6 class="text-danger font-weight-normal">Device </h6>
													</div>
												</div>
											</div>
											<div class="col-xl-2 col-sm-6 grid-margin stretch-card">
												<div class="card" style="height:5rem;">
													<div class="card-body">
														<div class="row">
															<div class="col-9">
																<div class="d-flex align-items-center align-self-start">
																	<h3 class="mb-0" id="currentdevicetype"></h3>

																</div>
															</div>

														</div>
														<h6 class="text-warning font-weight-normal">Device Type
															</h6>
													</div>
												</div>
											</div>
										</div>
					<br>

					<div class="row">
						<div class="col-md-5 grid-margin stretch-card" style="max-height: 347px;">
							<div class="nirvana-card-color card">
								<div class="card-block">
									<br>
									<h4 class="card-title">
										Host Type &nbsp; <i class="fa fa-spinner fa-spin"
											id="headerspinner4" style="font-size: 24px"></i>
									</h4>

									<div class="card-text">
										<center>
											<canvas id="pieChartdevicetype"></canvas>

										</center>

									</div>
									<div class="card-text" style="display: none; padding: 3%;"
										id="topthreatscardbody8">
										<div class="example customeTable" id="legendTablepieunique"
											style="max-height: 218px; overflow: auto; min-height: 218px;"></div>
									</div>
								</div>
								<div class="nirvana-card-color card-footer"
									id="topthreatscardfooter1">
									<div class="example customeTable" id="legendhost"
										style="max-height: 97px;overflow: auto;"></div>
								</div>
							</div>

						</div>
						<div class="col-md-7 grid-margin stretch-card" style="max-height: 347px;">

							<div class="nirvana-card-color card" style="max-height: 98%;">
								<div class="card-body">
									<h4 class="card-title">
										Host status&nbsp; <i class="fa fa-spinner fa-spin"
											id="headerspinner5" style="font-size: 24px"></i>
									</h4>



									<div class="box-body" style="height: 92%; overflow-y: auto;">
										<div class="table-responsive">
											<table class="table" id="EventAllDetails1"
												style="width: 100%">


												<thead>
													<tr>
														<th width='200px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Host
														</th>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Host
															Type</th>

														<th width='200px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Last
															Event</th>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Status</th>

													</tr>
												</thead>
											</table>


										</div>


									</div>
								</div>
							</div>
						</div>
					</div>
					<div class="row">
						<div class="col-md-7 grid-margin stretch-card">
							<div class="nirvana-card-color card" style="">
								<div class="card-body">
									<h4 class="card-title">
										Host Event Count&nbsp; <i class="fa fa-spinner fa-spin"
											id="headerspinner6" style="font-size: 28px; position: absolute; left: 51%; top: 45%;"></i>
									</h4>
									<canvas id="pieChartdevicetypeevent"></canvas>



								</div>

							</div>

						</div>



					</div>
					<div class="row" id="onClickDataTableDiv"
						style="width: 102%; display: none;">

						<div class="col-md-12" style="width: 100%; left: 0%;">
							<div class="nirvana-card-color card">
								<div class="card-header">
									<center>
										<h3 class="card-title" id="detailsHead"></h3>
									</center>
								</div>

								<div class="card-body" id="devicetypeevent">
									<div>
										<table class="table table-bordered table-hover"
											id="onClickDataTable" style="width: 100%">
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

													<th>Host</th>
													<th>Host Type</th>
													<th>Branch Name</th>
													<th>Source IP</th>
													<th>Destination</th>
													<th>PARAM</th>
													<th>VALUE</th>
													<th>COUNT</th>
													<th>MESSAGE</th>

												</tr>
											</thead>
										</table>

									</div>
								</div>
								<!-- 							</div> -->
								<!-- 								<div class="card"> -->
								<!-- 								<div class="card-header"  > -->
								<!-- 							<center><h3 class="card-title" id="detailsHead"></h3></center> -->
								<!-- 						</div> -->
								
								
								<div class="card-body" id="devicetype"
									style="overflow-y: auto; height: auto; width: 100%">
									<div>
										<table class="table table-bordered table-hover"
											id="onClickDataTable1">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">
											<col style="width: 5%">

											<col style="width: 5%">
											<thead>
												<tr>
													<th>Host</th>
													<th>Host Type</th>
													<th>Branch Name</th>
													<th>Region Name</th>
													<th>City</th>
													<th>Customer</th>
													<th>Sub Customer</th>
												</tr>
											</thead>
										</table>

									</div>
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

				</div>

				<!-- content-wrapper ends -->
				<!-- partial:partials/_footer.jsp -->

				<!-- 				<div> -->
				<%-- 					<jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>
				<!-- 				</div> -->
				<!-- partial -->

				<!-- main-panel ends -->

				<!-- page-body-wrapper ends -->
			</div>
		</div>
	</div>
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />




	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- endinject -->
	<!-- Plugin js for this page -->
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<!-- Font Awesome Icons -->
	<link rel="stylesheet"
		href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">

	<script
		src="<%=request.getContextPath()%>/static/assets/js/devicetypedashboard.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>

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

</body>
</html>