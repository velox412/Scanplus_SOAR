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
<!-- endinject -->
<!-- Plugin css for this page -->
<!-- Bootstrap 3.3.7 -->
<!-- Bootstrap 3.3.7 -->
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
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">
.btn-group {
	height: 36px;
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

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

::-webkit-scrollbar-thumb {
	border-radius: 8px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #63676b;
}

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
/* FONT-WEIGHT: 100; */
/* font-weight: 700; */
font-size


































































































:

















































 

















































0
.75rem

















































 

















































!
important


































































































;
}
.form-control {
	font-size: 0.75rem !important;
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
</style>
<style>
#password+.mdi {
	cursor: pointer;
	pointer-events: all;
}

#cpassword+.mdi {
	cursor: pointer;
	pointer-events: all;
}

.card-title {
	float: none !important;
	text-align: center !important;
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.dark-mode .btn-app, .dark-mode .btn-default {
	background-color: #343a40 !important;
}
</style>
<style type="text/css">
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

.example::-webkit-scrollbar {
	display: none;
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
		<%-- <jsp:include page="/WEB-INF/views/sidebar1.jsp" /> --%>
		<!-- partial -->
		<div
			class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: -6%">

					<div class="row">
						<div class="col-md-6 " style="width: 100%">

							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Create
											Dashboard</span>
									</center>
								</div>
								<div class="card-body">
									<div class="row">
										<div class="col-md-6">
											<label>Group By</label>
											<!--<input type="text" id="rulesource" name="rulesource" class="form-control" placeholder="Enter Source">-->
											<div class="form-group" id="Setsourcetype">
												<div id="GroupByDiv">
													<select id="groupBy" class="form-control" style=""
														data-toogle="tooltip" name="groupBy">
														<option value="-1">Please Select</option>
														<option value="l_source_ip">Source IP</option>
														<option value="l_destination_ip">Destination IP</option>
														<option value="l_facility">Facility</option>
														<option value="l_level">Level</option>
														<option value="l_protocol">Protocol</option>
														<option value="l_severity">Severity</option>
														<option value="l_threat">Threat</option>
													</select>
												</div>
											</div>
										</div>
										<div class="col-md-6">
											<div id="customsource_divofSorceIp" style="">
												<label>Limit</label>
												<div class="form-group" id="limit_div">
													<select id="limit" class="form-control" style=""
														data-toogle="tooltip" name="limit">
														<option value="-1">Please Select</option>
														<option value="1">1</option>
														<option value="2">2</option>
														<option value="3">3</option>
														<option value="4">4</option>
														<option value="5">5</option>
														<option value="6">6</option>
														<option value="7">7</option>
														<option value="8">8</option>
														<option value="9">9</option>
														<option value="10">10</option>
													</select>
												</div>
											</div>
										</div>
										<br> <br>
										<div class="col-lg-12" style="margin-left: 35%">
											<input type="submit" class="btn btn-primary m-t-10"
												id="createPieSubmit" name="createPieSubmit" value="Submit"
												tabindex="9">&nbsp; <input type="reset"
												class="btn btn-primary m-t-10" id="createPieReset"
												name="createPieReset" value="Reset" tabindex="10">
										</div>
									</div>
									<br> <br> <br>
									<!-- 									<div id="conditionData"></div> -->
									<div class="row">
										<font style="font-size: 13px; color: white;"><b><span><lable
														style="color: white;" id="conditionData"></lable></span></b></font>
									</div>
								</div>
							</div>
						</div>
						<br>
						<div class="col-md-4" id="top10IpPieShow_div">
						<div class="nirvana-card-color card">
							<div class="card-header">
								<center>
									<span class="nirvana-summary-title" style="color: #e97531;">Top
										10 Destination IP</span>
								</center>
							</div>
							<div class="card-block">
								<br>

								<div class="card-text">
								<center>
									<canvas id="pieChartData"></canvas>
								</center>	
								</div>
								<div class="nirvana-card-color card-footer">
									<div class="example customeTable" id="legendTableData"
										style="max-height: 68px; overflow: auto;"></div>
								</div>
							</div>
						</div>
						</div>


					</div>

					<div class="row">
						
					</div>

					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="addFilterModel" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 400%;">
							<div class="modal-content"
								style="width: 115%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -8%; margin-top: 18%;">
								<div class="modal-header"
									style="background-color: #337AB7; padding: 0.3rem 1rem">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -56%; margin-top: -3%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" style="margin-right: 42%"
										id="myLargeModalLabel">Add Filter</h4>

								</div>
								<div class="modal-body">
									<div>
										<div class="row">
											<div class="col-3">
												<label>Indicator</label>
												<div class="form-group" id="Setsourcetype">
													<div id="indicatorDiv">
														<select id="indicator" class="form-control" style=""
															data-toogle="tooltip" name="indicator">
															<option value="-1">Please Select</option>
															<option value="l_source_ip">Source IP</option>
															<option value="l_destination_ip">Destination IP</option>
															<option value="l_facility">Facility</option>
															<option value="l_level">Level</option>
															<option value="l_protocol">Protocol</option>
															<option value="l_severity">Severity</option>
															<option value="l_threat">Threat</option>
														</select>
													</div>
												</div>
											</div>
											<div class="col-3">
												<label>Operator</label>
												<div class="form-group" id="Setsourcetype">
													<div id="operatorDiv">
														<select id="operator" class="form-control" style=""
															data-toogle="tooltip" name="operator">
															<option value="-1">Please Select</option>
															<option value="=">is equal to</option>
															<option value="!=">is not equal to</option>
														</select>
													</div>
												</div>
											</div>
											<div class="col-3">
												<label>Value</label> <input type="text" id="value"
													name="value" class="form-control" placeholder="Enter Value">
											</div>
											<div class="col-3" id="conditionDiv" style="display: none;">
												<label>Condition</label>
												<div class="form-group" id="Setsourcetype">
													<div id="condition_Div">
														<select id="condition" class="form-control" style=""
															data-toogle="tooltip" name="condition">
															<option value="NA">Please Select</option>
															<option value="AND">AND</option>
															<option value="OR">OR</option>
														</select>
													</div>
												</div>
											</div>
										</div>
										<div class="row">
											<input type="button" class="btn btn-primary" id="addFields"
												name="addFields" value="Add" style="margin-left: 2%;">
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<!-- content-wrapper ends -->
			<!-- partial:partials/_footer.jsp -->
			<!-- 			<div> -->
			<%-- 			<jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>
			<!-- 			</div> -->
			<!-- partial -->

			<!-- main-panel ends -->

			<!-- page-body-wrapper ends -->
		</div>
	</div>
	</div>
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />



	<script
		src="<%=request.getContextPath()%>/static/assets/js/adminDashboard.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->

	<!-- endinject -->
	<!-- Plugin js for this page -->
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
		src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<!-- timepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap-timepicker.js"></script>
	<script type="text/javascript">
		window.onload = function() {
			var html = '_$tag_________________________ Admin Panel_$tag__';
			document.getElementById("b1").innerHTML = html;
		}
	</script>


</body>
</html>