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
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">
.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5%;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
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

.dark-mode








 








.custom-file-label
,
.dark-mode








 








.custom-file-label
















:
















:after
,
.dark-mode








 








.form-control
















:not








 








(
.form-control-navbar








 








)
:not








 








(
.form-control-sidebar









	








)
:not








 








(
.is-invalid








 








)
:not








 








(
:focus








 








)
{
/* border-color: #6c757d; */
border
















:








 








1
px








 








solid








 








#6c757d
















;
}
.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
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

.btn-group, .fc .fc-button-group, .btn-group-vertical {
	position: relative;
	display: inline-flex;
	vertical-align: bottom;
	flex-direction: column;
}
.nirvana-card-color {
    background-color: #13152a !important;
}
.nirvana-content-bg-color {
	background-color: #1e1e2f !important;
}
.dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus) {
    border-color: #6c757d00;
    background-color: #6c757d45;
}
.dark-mode .btn-app, .dark-mode .btn-default {
    background-color: #6c757d00;
    border-color: #6c757d45;
}			
</style>
<style type="text/css">
/* .datetimepicker th span.glyphicon { */
/* 	pointer-events: none color: white; */
/* } */
.glyphicon-arrow-left:after {
	content: '<'; //
	font-size: 55px;
	color: white;
}

.glyphicon-arrow-right:after {
	content: '>'; //
	font-size: 55px;
	color: white;
}

.glyphicon-remove-circle {
	/*     background: white;
    border-radius: 200px;
    font-size: 12px;
    padding: 5px; */
	text: "clear";
}
/* .glyphicon-remove-circle:after */
/* { */
/*  color: white; */
/* } */
/* .glyphicon-remove-circle */
/* { */
/*  color: white; */
/* } */
label:not(.form-check-label):not(.custom-file-label)
{
font-size:0.75rem !important;
}
.datetimepicker table tr td.day:hover {
	background: #2b1111
}

.datetimepicker thead tr:first-child th:hover, .datetimepicker tfoot th:hover
	{
	background: #2b1111;
}

.datetimepicker table tr td span:hover {
	background: #2b1111;
}

.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.card-title {
	float: none !important;
	text-align: center !important;
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

.btn-group {
	height: 37px;
}

.dt-buttons btn-group flex-wrap {
	display: inline-flex;
	
    height: 30px;

}

.btn-group, .fc .fc-button-group, .btn-group-vertical {
	display: inline-flex;
}
.nirvana-card-color {
    background-color: #13152a !important;
}
.nirvana-content-bg-color {
	background-color: #1e1e2f !important;
}
.dark-mode .dropdown-menu {
    background-color: #1e1e2f;
    color: #fff;
}
.dark-mode .btn-default:focus, .dark-mode .btn-default:hover {
    color: #dee2e6;
    border-color: #1e1e2f;
    background-color: #1e1e2f;
}
.dark-mode .custom-control-label::before, .dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .custom-select, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar), .dark-mode .input-group-text {
    background-color: #1e1e2f;
    color: #fff;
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
	<div class="nirvana-content-bg-color container-scroller" style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper" style="margin-left: 35%">

					<div id="userauthenticationreport">
						<div class="col-md-5 " style="width: 100%">

							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<h3 class="card-title">User Authentication Report</h3>
									</center>
								</div>
								<div class="card-body">
									<div class="row">
										<input type="hidden" name="iphidden" id="iphidden" /> <input
											type="hidden" name="branchhidden" id="branchhidden" /> <input
											type="hidden" name="policynamehidden" id="policynamehidden" />

										<div class="col-md-6">
											<label>From Date</label>
											<div class="input-group date">
												<!-- 												<div class="input-group-addon"> -->
												<!-- 													<i class="fa fa-calendar"></i> -->
												<!-- 												</div> -->
												<input type="text" readonly="true"
													class="form-control pull-right" autocomplete="off"
													name="FromDate" id="FromDate" data-toggle="tooltip"
													placeholder="Please Select From Date" style="background-color: #1e1e2f;">
											</div>
											<br>
										</div>
										<div class="col-md-6">
											<label>To Date</label>
											<div class="input-group date">
												<!-- 												<div class="input-group-addon"> -->
												<!-- 													<i class="fa fa-calendar"></i> -->
												<!-- 												</div> -->
												<input type="text" readonly="true"
													class="form-control pull-right" autocomplete="off"
													name="ToDate" id="ToDate" data-toggle="tooltip"
													placeholder="Please Select To Date" style="background-color: #1e1e2f;">
											</div>
											<br>
										</div>


									</div>

									<div class="row">

										<div class="col-md-6">
											<label for="typeName">Type</label>
											<div id="typeNameDiv" class="form-group">
												<select class="form-control pull-right" class="form-control"
													id="typeName" name="typeName" data-toggle="tooltip"
													style="border: 1px solid #6c757d;"
													onchange="showTypeName(this.value)">
													<option value="-1">Please Select</option>
													<option value="Authentication">Authentication</option>
													<!-- <option value="info">Information</option>
													<option value="tcpf">TCP Flood</option> -->

												</select>
											</div>
											<br>
										</div>
										<div class="col-md-6">
											<label for="sub_type">Sub-Type</label>
											<div id="subtypeDiv" class="form-group">
												<select class="form-control" id="subtype" name="subtype"
													multiple="multiple" data-toggle="tooltip">


													<!-- <option value="User Login Successful">User Login Successful</option>
													<option value="User Logout Successful">User Logout Successful</option>
													<option value="User Login Failure">User Login Failure</option>
													<option value="User Account Removed">User Account Removed</option>
													<option value="User Account Lock">User Account Lock</option>
													<option value="User Account Enabled">User Account Enabled</option>
													<option value="User Account Changed">User Account Changed</option>
													<option value="User Account Added">User Account Added</option>
													<option value="Policy Change">Policy Change</option>
													<option value="Password Change Succeeded">Password Change Succeeded</option>
													<option value="MITRE">MITRE</option>
													<option value="General Authentication Successful">General Authentication Successful</option>
													<option value="Host Logout">Host Logout</option>
													<option value="General Authentication Successful">General Authentication Successful</option>
													<option value="General Authentication Failed">General Authentication Failed</option> -->


												</select>
											</div>
											<br>
										</div>

									</div>


									<center>
										<input type="submit" class="btn btn-primary m-t-10"
											id="submit-btnuser" name="submit" value="Submit"> <input
											type="reset" class="btn btn-primary m-t-10" id="resetbtn"
											onclick="Javascript:resetData();" name="reset" value="Reset">
									</center>



								</div>
							</div>
						</div>
					</div>
					<!-- Datatable -->


					<div class="row" id="userauthenticationloading"
						style="Display: none">



						<div class="col-md-10" style="left: -22%">

							<!-- <div class="card" id="datediv">
								<div class="card-header">
									<center>
										<h3 class="card-title"><label id="FromDate"></label> &nbsp;&nbsp;&nbsp; <b> - </b>&nbsp;&nbsp;&nbsp;
										<label id="ToDate"></label>
												</h3>
									</center>

								</div>
							</div> -->
							<div id="table-container">
								<%-- <a class="nav-link"
									href="<%=request.getContextPath()%>/report/userauthenticationreport"> <i
												class="pull-right fa fa-arrow-left" style="color: white"
												aria-hidden="true"></i>

								</a> --%>
								<%--<a href="<c:url value='/report/userauthenticationreport'/>">
								<button type="button" class="close" data-dismiss="modal"
									aria-label="Close" onclick="refreshpage()">
									<span aria-hidden="true">&times;</span>
								</button>
							</a>
							<!-- <a href="/userauthenticationreport'/>"><i
												class="pull-right fa fa-arrow-left" style="color: white"
												aria-hidden="true"></i></a> -->
							<a href="<c:url value='/report/userauthenticationreport'/>"><i class="pull-right fa fa-arrow-left" style="color: white" aria-hidden="true"></i></a>
							--%>
							</div>



						</div>
						<div class="col-md-10" style="left: -23%">
							<div class="col-md-6 grid-margin stretch-card">

								<div class="nirvana-card-color card">
									<div class="card-body">
										<h4 class="card-title">Top 10 Users</h4>
										<div class="box-body">
											<div class="table-responsive">
												<table class="table" id="EventUserDetails">


													<thead>
														<tr>
															<th width='300px'
																style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">User
																Name</th>
															<th width='300px'
																style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Count
															</th>
															<!-- <th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Event Type</th> -->

														</tr>
													</thead>
												</table>

											</div>

										</div>
									</div>
								</div>
								<div class="nirvana-card-color card" style="margin-left: 50px;">
									<div class="card-body">
										<h4 class="card-title">Top 10 Source IP</h4>
										<div class="box-body">
											<div class="table-responsive">
												<table class="table" id="EventSourceIPDetails">

													<thead>
														<tr>
															<th width='300px'
																style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Source
																IP</th>
															<th width='300px'
																style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Count
															</th>
															<!-- <th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Event Type</th> -->

														</tr>
													</thead>
												</table>

											</div>

										</div>
									</div>
								</div>
							</div>


							<div class="nirvana-card-color card">
								<div class="card-header">
									<center>
										<h3 class="card-title">User Authentication Report</h3>
									</center>
								</div>

								<div class="card-body">


									<div>
										<table class="table table-bordered table-striped"
											id="Listinguserauth" style="width: 100%">

											<thead>
												<tr>


													<th>DATE & TIME</th>
													<th>LOG SOURCE</th>
													<th>SEVERITY</th>
													<th>FACILITY</th>
													<th>TYPE</th>
													<th>SOURCE IP</th>
													<th>SOURCE PORT</th>
													<th>DESTINATION IP</th>
													<th>DESTINATION PORT</th>
													<th>PROTOCOL</th>
													<th>DATA SOURCE</th>
													<th>PARAMETER</th>
													<th>VALUE</th>
													<th>MESSAGE</th>
													<th>THREAT</th>
													<th>COUNT</th>


												</tr>
											</thead>
											<tbody>
											</tbody>
										</table>
									</div>
									<div id="loading">
										<center>
											<img
												src="<%=request.getContextPath()%>/static/assets/images/LOGO-01.gif"
												alt="" height="40px" />
										</center>
									</div>
									<!--                             <div id="loading"><center><img  src="../resources/img/LOGO-01.gif" alt="" height="50px"/></center></div> -->
									<!--                  <div id="loading"><center><i class="fa fa-spinner fa-spin" style="font-size:48px;color:#3c8dbc"></i></center></div>-->

								</div>
							</div>


							<!-- Datatable End -->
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
		src="<%=request.getContextPath()%>/static/assets/js/UserAuthenticationReport.js"></script>


	<!-- Datepickeer -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<!-- datepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>


	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>


	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>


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
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/fnFindCellRowIndexes.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>

</body>
</html>