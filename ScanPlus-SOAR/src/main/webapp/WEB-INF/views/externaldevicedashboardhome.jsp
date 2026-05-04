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
.dataTables_wrapper .dataTable thead th {
    border-bottom-width: thin !important;
    color: white;
    font-weight: bold;
}
 div.dataTables_wrapper div.dataTables_paginate {
    
    margin-top: 1.5%;
}
 table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child {
    border-right-width: 2px !important;
}
.card-title {

    float: none !important;
   text-align: center !important;
/*     font-weight: 600 !important; */
   color: #fff !important;

/*     margin-bottom: 8% !important; */
}
.card-header:first-child {

    border-bottom: 2px solid #6c757d;
 
}
.dataTables_scrollBody::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #454d55;
}
div.dt-button-info{
background-color:#191c24 !important;
}
h2{
background-color:#191c24 !important;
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
 </style> 

<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<!-- Font Awesome Icons -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
</head>
<body class="dark-mode">
	<div class="container-scroller">
		<!-- partial:partials/_sidebar.jsp -->

		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="content-wrapper" style="margin-left: -9%">
					<!-- Info boxes -->
					<div class="row">
						<input type="hidden" name="srhidden" id="srhidden" /> <input
							type="hidden" name="iphidden" id="iphidden" /> <input
							type="hidden" name="ip_addresshidden1" id="ip_addresshidden1" />
						<div class="col-12 col-sm-6 col-md-3">
							<div class="info-box">
								<span class="info-box-icon bg-info elevation-1"> <i
									class="far fa-file-alt"></i>
								</span>

								<div class="info-box-content">

									<span class="info-box-text">Total Events</span> <span
										class="info-box-number" id="currentsummary"> </span>
								</div>
								<!-- /.info-box-content -->
							</div>
							<!-- /.info-box -->
						</div>
						<!-- /.col -->
						<div class="col-12 col-sm-6 col-md-3">
							<div class="info-box mb-3">
								<span class="info-box-icon bg-danger elevation-1"> <!-- 								<i class="fas fa-thumbs-up"></i> -->
								<i class="fas fa-cube"></i>
								</span>

								<div class="info-box-content">
									<span class="info-box-text">Object Access</span> <span
										class="info-box-number" id="currentexternaldevice"></span>
								</div>
								<!-- /.info-box-content -->
							</div>
							<!-- /.info-box -->
						</div>
						<!-- /.col -->

						<!-- fix for small devices only -->
						<div class="clearfix hidden-md-up"></div>

						<!-- /.col -->
						<!-- 						<div class="col-12 col-sm-6 col-md-3"> -->
						<!-- 							<div class="info-box mb-3"> -->
						<!-- 								<span class="info-box-icon bg-warning elevation-1"><i -->
						<!-- 									class="fas fa-users"></i></span> -->

						<!-- 								<div class="info-box-content"> -->


						<!-- 										<span class="info-box-text">Object Access Type</span> -->
						<!-- 									<span class="info-box-number" id="currentdevicetype"></span> -->
						<!-- 								</div> -->
						<!-- 								/.info-box-content -->
						<!-- 							</div> -->
						<!-- 							/.info-box -->
						<!-- 						</div> -->
						<!-- /.col -->
					</div>
					<!-- 					<div class="row"> -->
					<!-- 						<div class="col-xl-2 col-sm-6 grid-margin stretch-card" id="emer"> -->
					<!-- 							<div class="card" style="cursor: pointer;height:5rem;"> -->
					<!-- 								<div class="card-body"> -->
					<!-- 									<div class="row"> -->
					<!-- 										<div class="col-9"> -->
					<!-- 											<div class="d-flex align-items-center align-self-start"> -->
					<!-- 												<h3 class="mb-0" id="currentsummary"></h3> -->
					<!-- 												<p class="text-success ml-2 mb-0 font-weight-medium"></p> -->
					<!-- 											</div> -->
					<!-- 										</div> -->

					<!-- 									</div> -->
					<!-- 									<h6 class="text-success font-weight-normal">Total Events</h6> -->

					<!-- 								</div> -->
					<!-- 							</div> -->
					<!-- 						</div> -->

					<!-- 						<div class="col-xl-2 col-sm-6 grid-margin stretch-card"> -->
					<!-- 							<div class="card" style="cursor: pointer;height:5rem;"> -->
					<!-- 								<div class="card-body"> -->
					<!-- 									<div class="row"> -->
					<!-- 										<div class="col-9"> -->
					<!-- 											<div class="d-flex align-items-center align-self-start"> -->
					<!-- 												<h3 class="mb-0" id="currentexternaldevice"></h3> -->
					<!-- 												                          <p class="text-danger ml-2 mb-0 font-weight-medium">kps</p> -->
					<!-- 											</div> -->
					<!-- 										</div> -->

					<!-- 									</div> -->
					<!-- 									<h6 class="text-danger font-weight-normal">Object Access -->
					<!-- 										</h6> -->
					<!-- 								</div> -->
					<!-- 							</div> -->
					<!-- 						</div> -->
					<!-- 						<div class="col-xl-2 col-sm-6 grid-margin stretch-card"> -->
					<!-- 							<div class="card" style="height:5rem;"> -->
					<!-- 								<div class="card-body"> -->
					<!-- 									<div class="row"> -->
					<!-- 										<div class="col-9"> -->
					<!-- 											<div class="d-flex align-items-center align-self-start"> -->
					<!-- 												<h3 class="mb-0" id="currentdevicetype"></h3> -->

					<!-- 											</div> -->
					<!-- 										</div> -->

					<!-- 									</div> -->
					<!-- 									<h6 class="text-warning font-weight-normal">Object Access -->
					<!-- 										Type </h6> -->
					<!-- 								</div> -->
					<!-- 							</div> -->
					<!-- 						</div> -->
					<!-- 					</div> -->
					<div class="row">
						<div class="col-md-4 grid-margin stretch-card">
							<div class="card">
								<div class="card-body">
									<h4 class="card-title">Object Access</h4>
									<canvas id="pieChartexternaldevice" height="200"></canvas>


								</div>

							</div>

						</div>

						<div class="col-md-4 grid-margin stretch-card">
							<div class="card">
								<div class="card-body">
									<h4 class="card-title">object Access Event</h4>
									<canvas id="pieChartdevicetypeevent"></canvas>


								</div>

							</div>

						</div>



					</div>
					<div class="row" id="onClickDataTableDiv"
						style="margin-left: 1%; width: 100%; display: none;">

						<div class="col-md-12" style="width: 100%; left: 0%;">
							<div class="card">
								<div class="card-header">
									<center>
										<h3 class="card-title" id="detailsHead"></h3>
									</center>
								</div>

								<div class="card-body" id="devicetypeevent">
									<div>
										<table class="table table-bordered table-hover"
											id="onClickDataTable" style="width: 100%;">
											<!-- 											<col style="width: 5%"> -->
											<!-- 											<col style="width: 5%"> -->
											<!-- 											<col style="width: 5%"> -->
											<!-- 											<col style="width: 5%"> -->
											<!-- 											<col style="width: 5%"> -->
											<!-- 											<col style="width: 5%"> -->
											<!-- 											<col style="width: 65%"> -->
											<!-- 											<col style="width: 5%"> -->
											<thead>
												<tr>
													<th>DATE & TIME</th>

													<th>IP Address</th>
													<th>Device Type</th>

													<th>External Device Type</th>
													<th>Param</th>
													<th>Value</th>
												</tr>
											</thead>
										</table>

									</div>
								</div>
								<!-- 							</div> -->
								<!-- 							<div class="box" id="devicetype" -->
								<!-- 								style="overflow-y: auto; height: auto; width: 85%"> -->
								<div class="card-body" id="devicetype">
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
													<th>IP ADDRESS</th>
													<th>Device Type</th>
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
	<!-- 		<script -->
	<%-- 		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/chartjs-plugin-labels.js"></script> --%>
	<!-- 	  <script -->
	<!--         src="https://cdn.jsdelivr.net/npm/chartjs-plugin-piechart-outlabels" -->
	<!--     ></script> -->
<!-- 	<script -->
<%-- 		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/chartjs-plugin-labels.js"></script> --%>

	<script
		src="<%=request.getContextPath()%>/static/assets/js/externaldevicedashboard.js"></script>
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
		src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min_backup.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>

	<!-- <script src="https://cdn.jsdelivr.net/gh/emn178/chartjs-plugin-labels/src/chartjs-plugin-labels.js"></script> -->
</body>
</html>