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
					<input type="hidden" id="ip_add" name="ip_add" value="${ip_val}">
					<div class="box"
						style="width: 100%; height: 100%; overflow-x: auto; overflow-y: auto;">
						<div class="box-header">
							<table>
								<tr>
									<td>
										<h1 class="box-title">
											<b>Threats Summary</b>
										</h1>
									</td>
								</tr>
							</table>
						</div>
						<div class="box-body">

							<button class='btn btn-sm btn-primary login-submit-cs'
								data-toggle='modal' data-target='#modelAction'>Apply
								Action</button>
							<br> <br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <input
								type="checkbox" id="checkAll" name="check11" class="moduleds">Check
							All
							<table class="table table1 table-striped" id="dataTable12"
								data-pagination="false">
								<col style="width: 5%; color: white;">
								<col style="width: 5%; color: white;">
								<col style="width: 5%; color: white;">
								<col style="width: 5%; color: white;">
								<col style="width: 5%; color: white;">
								<col style="width: 5%; color: white;">
								<col style="width: 5%; color: white;">
								<col style="width: 60%; color: white;">
								<thead>
									<tr>
										<th></th>
										<th data-sortable="true" data-field="r_time">DATE & TIME</th>
										<th data-sortable="true" data-field="l_datasource">IP
											Address</th>
										<th data-sortable="true" data-field="device_type">Device
											Type</th>
										<th data-sortable="true" data-field="branch_name">Branch
											Name</th>
										<th data-sortable="true" data-field="l_source_ip">Source
											IP</th>
										<th data-sortable="true" data-field="l_dest_ip">Destination</th>
										<th data-sortable="true" data-field="l_policy">Policy</th>
										<th data-sortable="true" data-field="l_target">Target</th>
										<th data-sortable="true" data-field="l_msg">MESSAGE</th>
										<th data-sortable="true" data-field="l_action">Action</th>
									</tr>
								</thead>
								<tbody>


									<c:forEach items="${threatdetails}" var="ThreatDetails"
										varStatus="counter">

										<tr>


											<td style="text-align: center;"><input type="checkbox"
												class="check2" id="check" name="check"
												value="${counter.count}"></td>
											<td style="text-align: center;"><input type='hidden'
												name='r_time${counter.count}' id='r_time${counter.count}'
												value='${ThreatDetails.r_time}' />${ThreatDetails.r_time}</td>
											<td style="text-align: center;"><input type='hidden'
												name='l_datasource${counter.count}'
												id='l_datasource${counter.count}'
												value='${ThreatDetails.l_datasource}' />${ThreatDetails.l_datasource}</td>
											<td style="text-align: center;"><input type='hidden'
												name='device_type${counter.count}'
												id='device_type${counter.count}'
												value='${ThreatDetails.device_type}' />${ThreatDetails.device_type}</td>
											<td style="text-align: center;"><input type='hidden'
												name='branch_name${counter.count}'
												id='branch_name${counter.count}'
												value='${ThreatDetails.branch_name}' />${ThreatDetails.branch_name}</td>

											<td style="text-align: center;"><input type='hidden'
												name='l_source_ip${counter.count}'
												id='l_source_ip${counter.count}'
												value='${ThreatDetails.l_source_ip}' />${ThreatDetails.l_source_ip}</td>
											<td style="text-align: center;"><input type='hidden'
												name='l_dest_ip${counter.count}'
												id='l_dest_ip${counter.count}'
												value='${ThreatDetails.l_dest_ip}' />${ThreatDetails.l_dest_ip}</td>
											<td style="text-align: center;"><input type='hidden'
												name='l_policy${counter.count}'
												id='l_policy${counter.count}'
												value='${ThreatDetails.l_policy}' />${ThreatDetails.l_policy}</td>
											<td style="text-align: center;"><input type='hidden'
												name='l_target${counter.count}'
												id='l_target${counter.count}'
												value='${ThreatDetails.l_target}' />${ThreatDetails.l_target}</td>
											<td style="text-align: center;"><div
													class='text-wrap width-500'>
													<input type='hidden' name='l_msg${counter.count}'
														id='l_msg${counter.count}' value='${ThreatDetails.l_msg}' />${ThreatDetails.l_msg}</div></td>
											<td style="text-align: center;"><input type='hidden'
												name='l_action${counter.count}'
												id='l_action${counter.count}'
												value='${ThreatDetails.l_action}' />${ThreatDetails.l_action}</td>

										</tr>
									</c:forEach>

								</tbody>
							</table>
						</div>

					</div>

					<div class="modal fade" id="modelAction" tabindex="-1"
						role="dialog" aria-labelledby="exampleModalLabel"
						aria-hidden="true">
						<div class="modal-dialog" role="document">
							<div class="modal-content">
								<div class="modal-body">
									<!-- Datatable -->
									<div class="box" style="width: 100%;">
										<div class="box-header">
											<table>
												<tr>
													<td>
														<h3 class="box-title">
															<b>Action</b>
														</h3>
													</td>
												</tr>
											</table>
										</div>
										<div class="box-body"></div>
										<div class="col-md-12">
											<div class="form-group">
												<label>Action type</label>
												<div id="branchdiv">
													<select id="actiontype" name="actiontype"
														class="form-control" style="width: 100%; color: white;"
														onchange="setAction()">
														<option value="-1">Select Action Type</option>
														<option value="block">Block Threat</option>
														<option value="discard">Discard</option>
													</select>
												</div>
											</div>
										</div>
										<div class="col-md-12" id="action_blochdiv"
											style="display: none;">
											<div class="form-group">
												<label>Select Source</label>
												<div id="branchdiv">
													<select id="sourceType" name="sourceType"
														class="form-control" style="width: 100%; color: white;"
														onchange="setSource()">
														<option value="-1">Select Source Type</option>
														<option value="block">Block Source IP</option>
														<option value="discard">Block Source Port</option>
													</select>
												</div>
											</div>

										</div>

										<div class="col-md-12">
											<div class="form-group">
												<center>
													<input type="button" class="btn btn-primary m-t-10"
														id="action_button" name="action_button" value="Submit"
														tabindex="9" onclick='threatAction()'>
												</center>
											</div>
										</div>

									</div>


									<!-- Datatable End -->

								</div>
								<div class="modal-footer">
									<button type="button" class="btn btn-secondary"
										data-dismiss="modal">Close</button>
									<!--         <button type="button" class="btn btn-primary">Save changes</button> -->
								</div>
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
		src="<%=request.getContextPath()%>/static/assets/js/threatDetails.js"></script>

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
	<script>
		
	</script>
	
</body>
</html>