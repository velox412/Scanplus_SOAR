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

<!-- plugins:css -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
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
.table {
	border-collapse: collapse;
}
</style>
<style type="text/css">
.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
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

.box::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #2A3038;
}
</style>
<style>
table {
  border-collapse: collapse;
  width: 100%;
}

th, td {
  text-align: left;
  padding: 8px;
}

/* tr:nth-child(odd) {background-color: #2A3038;} */
</style>
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
</head>
<body>
	<div class="container-scroller">
		<!-- partial:<%=request.getContextPath()%>/partials/_sidebar.jsp -->

		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<!-- partial:<%=request.getContextPath()%>/partials/_navbar.jsp -->
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<!-- partial -->
			<div class="main-panel">
				<div class="content-wrapper">
					<div class="row">
						<div class="col-6">
							<div class="card">
								<div class="card-body">
									<h4 class="card-title">Top Events occures</h4>
									<div class="row">
										<div class="col-md-5">
											<div class="table-responsive">

												<table class="table">
													<tbody>

<!-- 														<tr> -->

															<th data-sortable="true" data-field="l_threat"
																style="border: 2px inset '#2E3338'; background-color: #2E3338;color:white">Rule</th>
															<th data-sortable="true" data-field="l_count"
																style="border: 2px inset '#2E3338'; background-color: #2E3338;color:white">Count</th>

<!-- 														</tr> -->
														<c:forEach items="${eventdetails}" var="EventDetails"
															varStatus="counter">
															<tr>

																<td><input type='hidden'
																	name='l_threat${counter.count}'
																	id='l_threat${counter.count}'
																	value='${EventDetails.l_threat}' />${EventDetails.l_threat}</td>

																<td><input type='hidden'
																	name='l_count${counter.count}'
																	id='l_count${counter.count}'
																	value='${EventDetails.l_count}' />${EventDetails.l_count}</td>

															</tr>

														</c:forEach>
													</tbody>
												</table>
											</div>
										</div>
										<div class="col-md-7">
											<div id="audience-map" class="vector-map"></div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<input type="hidden" id="ip_add" name="ip_add" value="${ip_val}">
					<div class="box"
						style="width: 100%; height: 100%; overflow-x: auto; overflow-y: auto;">
						<div class="box-header">
							<table>
								<tr>
									<td>
										<h5 class="box-title">
											<b>Events Summary</b>
										</h5>
									</td>
								</tr>
							</table>
						</div>
						<div class="box-body">
							<div class="col-md-4 grid-margin stretch-card">
								<table>
									<tr>

										<td>
											<h6 class="box-title">
												<b>Host IP Address</b>
											</h6>

											<table class="table table1 table-striped" id="dataTable12"
												data-pagination="false">
												<col style="width: 5%; color: white;">
												<col style="width: 5%; color: white;">
												<col style="width: 5%; color: white;">
												<col style="width: 5%; color: white;">
												<thead>
													<tr>


														<th data-sortable="true" data-field="ip_address">IP
															Address</th>
														<th data-sortable="true" data-field="l_threat">Rule</th>
														<th data-sortable="true" data-field="l_count">Count</th>
													</tr>
												</thead>
												<tbody>


													<c:forEach items="${eventdetails}" var="EventDetails"
														varStatus="counter">

														<tr>


															<td style="text-align: center;"><input type='hidden'
																name='ip_address${counter.count}'
																id='ip_address${counter.count}'
																value='${EventDetails.ip_address}' />${EventDetails.ip_address}</td>

															<td style="text-align: center;"><input type='hidden'
																name='l_threat${counter.count}'
																id='l_threat${counter.count}'
																value='${EventDetails.l_threat}' />${EventDetails.l_threat}</td>
															<td style="text-align: center;"><input type='hidden'
																name='l_count${counter.count}'
																id='l_count${counter.count}'
																value='${EventDetails.l_count}' />${EventDetails.l_count}</td>

														</tr>
													</c:forEach>

												</tbody>
											</table>
										</td>
									</tr>
								</table>
								<table>
									<tr>
										<td>
											<h6 class="box-title">
												<b>Host Source IP Address</b>
											</h6>

											<table class="table table1 table-striped" id="dataTable13"
												data-pagination="false">


												<thead>
													<tr>

														<th data-sortable="true" data-field="l_source_ip">Source
															IP</th>
														<th data-sortable="true" data-field="l_threat">Rule</th>
														<th data-sortable="true" data-field="l_count">Count</th>
													</tr>
												</thead>
												<tbody>


													<c:forEach items="${eventdetails}" var="EventDetails1"
														varStatus="counter">

														<tr>

															<td style="text-align: center;"><input type='hidden'
																name='l_source_ip${counter.count}'
																id='l_source_ip${counter.count}'
																value='${EventDetails1.l_source_ip}' />${EventDetails1.l_source_ip}</td>

															<td style="text-align: center;"><input type='hidden'
																name='l_threat${counter.count}'
																id='l_threat${counter.count}'
																value='${EventDetails1.l_threat}' />${EventDetails1.l_threat}</td>
															<td style="text-align: center;"><input type='hidden'
																name='l_count${counter.count}'
																id='l_count${counter.count}'
																value='${EventDetails1.l_count}' />${EventDetails1.l_count}</td>

														</tr>
													</c:forEach>

												</tbody>
											</table>
										</td>
									</tr>
								</table>
								<table>
									<tr>
										<td>
											<h6 class="box-title">
												<b>Host Destination IP Address</b>
											</h6>
											<table class="table table1 table-striped" id="dataTable14"
												data-pagination="false">

												<thead>

													<tr>

														<th data-sortable="true" data-field="l_destination_ip">Destination
															IP</th>
														<th data-sortable="true" data-field="l_threat">Rule</th>
														<th data-sortable="true" data-field="l_count">Count</th>
													</tr>
												</thead>
												<tbody>


													<c:forEach items="${eventdetails}" var="EventDetails2"
														varStatus="counter">

														<tr>

															<td style="text-align: center;"><input type='hidden'
																name='l_destination_ip${counter.count}'
																id='l_destination_ip${counter.count}'
																value='${EventDetails2.l_destination_ip}' />${EventDetails2.l_destination_ip}</td>
															<td style="text-align: center;"><input type='hidden'
																name='l_threat${counter.count}'
																id='l_threat${counter.count}'
																value='${EventDetails2.l_threat}' />${EventDetails2.l_threat}</td>
															<td style="text-align: center;"><input type='hidden'
																name='l_count${counter.count}'
																id='l_count${counter.count}'
																value='${EventDetails2.l_count}' />${EventDetails2.l_count}</td>

														</tr>
													</c:forEach>

												</tbody>
											</table>
										</td>
									</tr>
								</table>
							</div>
						</div>


					</div>


				</div>
				<!-- content-wrapper ends -->
				<!-- partial:<%=request.getContextPath()%>/partials/_footer.jsp -->
				<div>
					<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
				</div>
				<!-- partial -->
			</div>
			<!-- main-panel ends -->
		</div>
		<!-- page-body-wrapper ends -->
	</div>
	<!-- container-scroller -->

	<script
		src="<%=request.getContextPath()%>/static/assets/js/dashboard.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/eventdetails.js"></script>

	<%-- 	<script src="<%=request.getContextPath()%>/resources/highcharts.js"></script> --%>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/highcharts-3d.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/variable-pie.js"></script> --%>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/js/exporting.js"></script> --%>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/js/export-data.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script> --%>

	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>

	<!-- End plugin js for this page -->
	<!-- inject:js -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js">
		
	</script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>


	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>



	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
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
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

</body>
</html>
