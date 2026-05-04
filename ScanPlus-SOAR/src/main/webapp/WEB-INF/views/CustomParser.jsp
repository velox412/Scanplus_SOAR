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
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />



<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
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
<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">
.sweet-warning {
	margin-left: -35% !important;
	background-color: rgb(48, 133, 214) !important;
}

.sweet-cancel {
	/* margin-left:45% !important; */
	margin-top: -13% !important;
	margin-left: 45% !important;
	background-color: rgb(48, 133, 214) !important;
}

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5%;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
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
</style>
<style type="text/css">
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
	padding: 0px;
}

.swal2-modal {
	border: 2px solid gray;
	margin-left: 48%;
	margin-top: 10%;
	padding: 0px;
}
</style>
<style type="text/css">
.form-control {
	font-size: 0.75rem !important;
}

.form-group {
	font-size: 0.78rem !important;
}

.modal-body {
	font-size: 0.80rem !important;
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
<!-- endinject -->
<style type="text/css">
.swal2-modal {
	overflow-x: hidden;
	overflow-y: hidden;
}

.card-title {
	float: none !important;
	text-align: center !important;
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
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

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
}

.row {
	display: flex;
	flex-wrap: wrap;
	margin-right: -0.75rem;
	margin-left: -0.75rem;
	padding: 7px;
}

.dark-mode select {
	background-color: #343a40;
	color: #fff;
	border-color: #6c757d;
}

.dark-mode .dt-button {
	color: #fff;
	background-color: #335476;
	border-color: #304e6d;
	height: 28px;
	border-radius: 5px;
}

.file-upload input[type='file'] {
	display: none;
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
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div
			class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: 10%">




					<button class="btn" aria-expanded="false"
						style="background-color: seagreen; margin-left: 7px;"
						onclick="showAddfield()">
						<a><i class="fa fa-plus-square-o" aria-hidden="true"></i>Add
							Type</a>
					</button>

					<div class="row" style="margin-left: 0%">
						<div class="col-md-10 grid-margin stretch-card">


							<div class="nirvana-card-color card" id="firststep_div"
								style="height: 107%;">

								<div class="nirvana-card-color card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Advanced
											Parser Rule</span>
									</center>
								</div>

								<div class="box-body" style="padding: 22px; height: 650px;">


									<div class="row">

										<div class="col-md-12">
											<label for="parser_name">Name</label> <input type="text"
												id="parser_name" name="parser_name" class="form-control"
												style="width: 100%;" placeholder="Enter Name"
												onchange="myFunctionname()">
										</div>

									</div>

									<div class="row">

										<div class="col-md-12">
											<label for="ruleassignType">Rule Assign Type:</label>
											<div>
												<select name="ruleassignType" id="ruleassignType"
													class="form-control"
													style="color: white; background-color: #2A3038; width: 100%;">
													<option value="Field1">Custom Field - 1 (short)</option>
													<option value="Field2">Custom Field - 2 (short)</option>
													<option value="Field3">Custom Field - 3 (short)</option>
													<option value="Field4">Custom Field - 4 (short)</option>
													<option value="Field5">Custom Field - 5 (short)</option>

												</select>
											</div>
										</div>
									</div>
									<br> <span>Enter One or more regular expressions to
										match on incomming log data</span>

									<div class="row">
										<div class="col-md-12" style="padding: 0px">
											<div>
												<div class="nirvana-card-color card"
													style="width: 100%; overflow-x: auto; overflow-y: auto">
													<div class="card-body" style="padding: 0%; height: 211px;">

														<button class="btn"
															style="background-color: #2e8b5700; margin-left: 79%;"
															onclick="openmodalforaddex();">
															<a><i class="fa fa-plus-square-o" aria-hidden="true"></i>Add
																Regex</a>
														</button>




														<table class="table table-bordered table-striped"
															id="regularExpressionTable">

															<thead>
																<tr>

																	<th>Regular Expressions</th>
																	<th>Key</th>
																	<th>Value</th>


																</tr>

															</thead>
															<thead id="Regular_expression_tableData">
															</thead>

														</table>
														<br>
													</div>
												</div>
											</div>
											<div class="row">
												<div class="col-md-12">

													<div>
														<div class="nirvana-card-color card"
															style="width: 100%; overflow-x: auto;">
															<div class="card-body" style="padding: 0%;">



																<div class="form-group">
																	<label for="SampleLogData">Sample Log Data</label>
																	<input class="form-control"
																		style="background-color: #242642a3;"
																		id="SampleLogData" rows="4" value="${name}">
																</div>

															</div>
														</div>



													</div>
												</div>
											</div>
										</div>

									</div>
									<div class="row">

										<label for="fileUpload"
											class="file-upload btn btn-primary btn-block rounded-pill shadow pull-right"
											style="margin-left: 79%; width: 20%;"><i
											class="fa fa-upload mr-2"></i>Browse from file... <input
											id="fileUpload" type="file"> </label>

									</div>

									<div class="row">
										<center>

											<input type="submit" class="btn btn-primary m-t-10"
												id="Submit_LOGPARS" onclick="Submit_LOGPARS()"
												name="Submit_LOGPARS" value="Next">
										</center>
									</div>


								</div>


							</div>




							<div class="nirvana-card-color card" id="secondstep_div">

								<div class="nirvana-card-color card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Advanced
											Parser Rule</span>
									</center>
								</div>

								<div class="box-body" style="padding: 22px; height: 650px;">



									<div class="row">

										<div class="col-md-12">
											<label for="parser_name">Name :</label>&nbsp;<span
												id="nameId"></span>
										</div>

									</div>

									<div class="row">

										<div class="col-md-12">
											<label for="ruleassignType">Rule Assign Type:</label>&nbsp;<span
												id="ruleassignTypeID"></span>

										</div>
									</div>


									<div class="row">
										<div class="col-md-12" style="padding: 0px">
											<div>
												<div class="nirvana-card-color card"
													style="width: 100%; overflow-x: auto; overflow-y: auto">
													<div class="card-body" style="padding: 0%; height: 211px;">


														<table class="table table-bordered table-striped"
															id="regularExpressionTable2">

															<thead>
																<tr>

																	<th>Regular Expressions</th>
																	<th>Key</th>
																	<th>Value</th>
																	<th></th>


																</tr>

															</thead>
															<thead id="Regular_expression_tableDataForType">
															</thead>

														</table>
														<br>
													</div>
												</div>
											</div>

										</div>

									</div>

									<div class="row">
										<center>

											<input type="submit" class="btn btn-primary m-t-10"
												id="Submit_LOGPARSData" onclick="Submit_LOGPARSData()"
												name="Submit_LOGPARSData" value="Submit">
										</center>
									</div>



								</div>


							</div>




						</div>
					</div>
				</div>

















				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="modal-COST_LOG" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true">
					<div class="nirvana-card-color modal-dialog"
						style="width: fit-content;">
						<div class="nirvana-card-color modal-content" style="width: 250%">
							<div class="nirvana-card-color modal-header">
								<button type="button" class="close" data-dismiss="modal"
									aria-label="Close" style="margin-right: -68%">
									<span aria-hidden="true">&times;</span>
								</button>
								<span class="nirvana-card-color modal-title"
									id="myLargeModalLabel"
									style="margin-right: 40%; color: #e97531;">Add Custom
									Type</span>

							</div>
							<div class="nirvana-card-color modal-body"
								style="width: fit-content">
								<!--<form action="">-->
								<div class="row">

									<div class="col-md-12">
										<label for="COSTLOG_name">Name</label> <input type="text"
											id="COSTLOG_name" name="COSTLOG_name" class="form-control"
											style="width: 285%;" placeholder="Enter Name">
									</div>

								</div>
								<!-- 								</div> -->

								<div class="row">

									<div class="col-md-12">
										<div style="">
											<label for="CSTLOG_DataType">Data Type</label>

											<div>
												<select name="CSTLOG_DataType" id="CSTLOG_DataType"
													class="form-control"
													style="color: white; background-color: #2A3038; width: 285%;">
													<option value="Number">Number</option>
													<option value="String">String</option>
													<option value="Date">Date</option>
													<option value="Decimal">Decimal</option>
													<option value="IP">IP</option>
													<option value="IP_V4">IP V4</option>
													<option value="Word">Word</option>
													<option value="Config">Config</option>
													<option value="Pattern">Pattern</option>

												</select>
											</div>
										</div>
									</div>

								</div>
								<br>
								<div class="row">

									<div class="col-md-12">
										<label for="CSTLOG_EventField">Event Fields</label>
										<div>
											<select name="CSTLOG_EventField" id="CSTLOG_EventField"
												class="form-control"
												style="color: white; background-color: #2A3038; width: 285%;">
												<option value="Field1">Custom Field - 1 (short)</option>
												<option value="Field2">Custom Field - 2 (short)</option>
												<option value="Field3">Custom Field - 3 (short)</option>
												<option value="Field4">Custom Field - 4 (short)</option>
												<option value="Field5">Custom Field - 5 (short)</option>

											</select>
										</div>
									</div>

								</div>



								<br>

								<div class="row">

									<div class="col-md-12">


										<label for="CSTLOG_Flowsfield">Flows Fields</label>
										<div>
											<select name="CSTLOG_Flowsfield" id="CSTLOG_Flowsfield"
												class="form-control"
												style="color: white; background-color: #2A3038; width: 285%">
												<option value="Enable">None</option>
												<option value="Disable">Enable</option>
											</select>

										</div>
									</div>
								</div>
								<br>

								<div class="row">
									<div class="col-md-12">


										<label for="CSTLOG_index">Index Data</label> <input
											type="checkbox" id="CSTLOG_index" style=""
											name="CSTLOG_index">


									</div>
								</div>


								<div class="row">

									<div class="col-md-12">

										<label for="CSTLog_Des">Description</label> <input type="text"
											id="CSTLog_Des" name="CSTLog_Des" class="form-control"
											placeholder="Please Enter Description" style="width: 285%;">


									</div>

								</div>



								<br>
								<div class="row">
									<center>

										<input type="submit" class="btn btn-primary m-t-10"
											id="Submit_CSTLOG" onclick="Submit_CSTLOG()"
											name="Submit_CSTLOG" value="Submit">
									</center>
								</div>
							</div>

						</div>
					</div>
				</div>







				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="modal-ForAddRegex" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true">
					<div class="nirvana-card-color modal-dialog"
						style="width: fit-content;">
						<div class="nirvana-card-color modal-content" style="width: 250%">
							<div class="nirvana-card-color modal-header">
								<button type="button" class="close" data-dismiss="modal"
									aria-label="Close" style="margin-right: -68%">
									<span aria-hidden="true">&times;</span>
								</button>
								<span class="nirvana-card-color modal-title"
									id="myLargeModalLabel"
									style="margin-right: 40%; color: #e97531;">Add Regular
									Expression</span>

							</div>
							<div class="nirvana-card-color modal-body"
								style="width: fit-content">

								<div class="row">

									<div class="col-md-12">

										<label for="Addkey">Key</label> <input type="text" id="Addkey"
											name="Addkey" class="form-control"
											placeholder="Please Enter Key value" style="width: 320%;">


									</div>

								</div>

								<div class="row">

									<div class="col-md-12">

										<label for="REgex">Enter Your Regex Expression</label>
										<textarea class="form-control"
											style="background-color: #242642a3; width: 320%;" id="REgex"
											rows="6"></textarea>


									</div>

								</div>




								<br>
								<div class="row">
									<center>

										<input type="submit" class="btn btn-primary m-t-10"
											id="Submit_regex" onclick="Submit_regex()"
											name="Submit_regex" value="Add">
									</center>
								</div>
							</div>
						</div>

					</div>
				</div>
			</div>


















		</div>











	</div>








	</div>
	<!-- content-wrapper ends -->
	<!-- partial:<%=request.getContextPath()%>/partials/_footer.jsp -->
	<!-- 				<div> -->
	<%-- 					<jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>
	<!-- 				</div> -->
	<!-- partial -->
	</div>
	<!-- main-panel ends -->
	</div>
	<!-- page-body-wrapper ends -->

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<!-- container-scroller -->


	<!-- End plugin js for this page -->
	<!-- inject:js -->

	<script
		src="<%=request.getContextPath()%>/static/assets/js/Customparser.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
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

</body>
</html>