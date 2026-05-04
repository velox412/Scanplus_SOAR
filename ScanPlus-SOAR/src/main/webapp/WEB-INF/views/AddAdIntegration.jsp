<%@ page contentType="text/html; charset=UTF-8"%>

<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SOAR</title>
<!-- plugins:css -->
<!-- endinject -->
<!-- Plugin css for this page -->
<!-- Bootstrap 3.3.7 -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/assests/css/select2.min.css">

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

[class*=sidebar-dark-] {
	background-color: #1b1c1d;
	margin-top: 3% !important;
	width: 210px;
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

.multiselect-container {
	/* 	width: 100%; */
	max-height: 200px;
	overflow-x: hidden;
	overflow-y: auto;
}

.btn-group {
	min-height: 37px;
}

.swal2-modal .swal2-content {
	color: #000000;
}

.swal2-modal {
	border: 2px solid gray;
	margin-left: 48%;
	margin-top: 10%
}

.form-group {
	font-size: 0.78rem !important;
}

.modal-body {
	font-size: 0.80rem !important;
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

.nirvana-summary-title {
	font-size: 20px;
	color: #e97531;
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

.dark-mode .btn-app, .dark-mode .btn-default {
	border-color: #6c757d00;
	background-color: #6c757d45;
}

::-webkit-scrollbar {
	width: 8px;
	height: 5px;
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
			class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<section class="content-header">
					<div class="row">
						<div class="col-md-1"></div>
						<div class="col-md-8">
							<br>
							<br>

							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<h3 class="nirvana-summary-title">AD Integration</h3>
									</center>
								</div>

								<div class="card-block"
									style="padding-top: 6%; padding-left: 3%; padding-right: 3%;">

									<!-- Row 1 -->
									<div class="row">
										<div class="col-md-6">
											<div class="form-group">
												<label for="username">User Name</label>
												<div class="form-group">
													<input type="text" placeholder="Please Enter User Name"
														tabindex="1" class="form-control" id="username"
														name="username" />
												</div>
											</div>
										</div>

										<div class="col-md-6">
											<div class="form-group">
												<label for="passW">Password</label>
												<div class="form-group">
													<input type="password" placeholder="Please Enter Password"
														tabindex="1" class="form-control" id="passW" name="passW" />
												</div>
											</div>
										</div>
									</div>

									<!-- Row 2 -->
									<div class="row">
										<div class="col-md-6">
											<div class="form-group">
												<label for="hostORip">AD Host Name / IP Address</label>
												<div class="form-group">
													<input type="text" placeholder="Please Enter Host or IP"
														tabindex="1" class="form-control" id="hostORip"
														name="hostORip" />
												</div>
											</div>
										</div>

										<div class="col-md-6">
											<div class="form-group">
												<label for="port">Port</label>
												<div class="form-group">
													<input type="text" placeholder="Please Enter Port"
														tabindex="1" class="form-control" value="389" id="port"
														name="port" />
												</div>
											</div>
										</div>
									</div>

									<!-- Row 3 -->
									<div class="row">
										<div class="col-md-6">
											<div class="form-group">
												<label for="DName">Domain Name</label>
												<div class="form-group">
													<input type="text" placeholder="Please Enter Domain Name"
														tabindex="1" class="form-control" id="DName" name="DName" />
												</div>
											</div>
										</div>
										<div class="col-md-6"></div>
									</div>

									<!-- Buttons -->
									<div class="row" style="margin-left: 37%; margin-top: 3%;">
										<center>
											<button type="button" tabindex="2"
												class="btn btn-primary m-t-10" id="submit_blacklist"
												name="submit_blacklist">Submit</button>

											<span class="spinner" style="display: none"> <i
												class="fa fa-refresh fa-spin fa-10x"></i>
											</span>

											<button type="reset" tabindex="3"
												class="btn btn-primary m-t-10" id="resetbtn" name="resetbtn">
												Reset</button>

											<button type="reset" tabindex="3"
												class="btn btn-primary m-t-10" id="test_button"
												name="test_button">Test</button>

											<button type="reset" tabindex="3"
												class="btn btn-primary m-t-10" id="l_button" name="l_button">
												<i class="fas fa-spinner fa-spin" id="spin" name="spin"></i>
												Please Wait..
											</button>
										</center>
									</div>

								</div>
							</div>
						</div>

						<div class="col-md-3"></div>
					</div>
					<br>
					<div class="row">
						 <div class="col-md-1"></div> 
						<div class="col-md-10"
							style="margin-left: -10%; margin-right: 6%;">
							<div class="nirvana-card-color card">

								<div class="nirvana-card-color card-header">
									<br>
									<center>
										<h4 class="nirvana-summary-title" style="color: #e97531;">AD Integration Details</h4>
									</center>
								</div>

								<div class="card-body">
									<div>
										<table class="table table-bordered table-hover" id="datatype" style="width:100%">

											<thead>
												<tr>
													<th>Sr No</th>
													<th>Edit</th>
													<th>Delete</th>

													<th>User Name</th>

													<th>Host Name</th>

													<th>Domain Name</th>
													<th>Port</th>
													<th>Test</th>
													<th>Sync</th>
												</tr>
											</thead>
										</table>
									</div>
								</div>
							</div>
						</div>


						 <div class="col-md-1"></div> 
					</div>
					<br>

					<div class="row">
						 <div class="col-md-1"></div> 

						<div class="col-md-10"
							style="margin-left: -10%; margin-right: 6%;">
							<div class="nirvana-card-color card">

								<div class="nirvana-card-color card-header">
									<br>
									<center>
										<h4 class="nirvana-summary-title" style="color: #e97531;">AD
											Sync Log Details</h4>
									</center>
								</div>

								<div class="card-body">
									<div>
										<div class="row" id="preLoader2">
											<div class="col-md-12 text-center font-weight-bold h6">
												Loading <i class="fas fa-sync fa-spin"></i>
											</div>
										</div>
										<table class="table table-bordered table-hover" id="logtable" style="width:100%">

											<%--                                     <col style="width:2%"> --%>
											<%--                                      <col style="width:2%"> --%>
											<%--                                       <col style="width:2%">  --%>
											<%--                                       <col style="width:2%">  --%>
											<%--                                       <col style="width:2%"> --%>
											<%--                                        <col style="width:2%">  --%>
											<%--                                        <col style="width:2%"> --%>
											<%--                                         <col style="width:2%">  --%>
											<%--                                         <col style="width:2%"> --%>

											<thead>
												<tr>
													<th>Sr No</th>
													<th>Username</th>
													<th>User Count</th>
													<th>Status</th>
													<th>Activity Start Date Time</th>
													<th>Activity End Date Time</th>
												</tr>
											</thead>
										</table>
									</div>
								</div>
							</div>
						</div>




						 <div class="col-md-1"></div>
					</div>



				</section>
			</div>

			<div class="row">

				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="modeldesignation" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true">

					<div class="modal-dialog">
						<div class="modal-content">
							<div class="modal-header bg-secondary">
								<h4 class="modal-title" id="myLargeModalLabel">Update
									Designation</h4>
								<button type="button" class="close" data-dismiss="modal"
									aria-label="Close" style="margin-right: 10px">
									<span aria-hidden="true">&times;</span>
								</button>



							</div>
							<div class="modal-body">
								<!--<form action="">-->

								<div class="row">

									<div class="col-md-6">
										<label for="user">User Name</label> <input type="text"
											id="user" class="form-control" data-toogle="tooltip"
											style="margin-left: 0%;" readonly>


									</div>
									<div class="col-md-6">
										<label for="pass"> Password</label> <input type="password"
											id="password" class="form-control" data-toogle="tooltip"
											style="margin-left: 0%;">


									</div>
								</div>
								<br>
								<div class="row">

									<div class="col-md-6">
										<label for="host">Host Name</label> <input type="text"
											id="host" class="form-control" data-toogle="tooltip"
											style="margin-left: 0%;">


									</div>
									<div class="col-md-6">
										<label for="port_no">Port No</label> <input type="text"
											id="port_no" class="form-control" data-toogle="tooltip"
											style="margin-left: 0%;">


									</div>
								</div>
								<br>
								<div class="row">

									<div class="col-md-6">
										<label for="dName">Domain Name</label> <input type="text"
											id="dName" class="form-control" data-toogle="tooltip"
											style="margin-left: 0%;">


									</div>
								</div>
								<br>
								<div class="row">
									<div class="col-md-12">
										<center>
											<input type="submit" class="btn btn-primary m-t-10"
												id="update_AdIntegration_btn"
												name="update_AdIntegration_btn" value="Update">

										</center>
									</div>
								</div>

							</div>

							<div class="col-md-2"></div>
						</div>

						<!--</form>-->



					</div>

				</div>
				<!-- /.modal-content -->
			</div>
		</div>
	</div>

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<script
		src="<%=request.getContextPath()%>/resources/assests/js/jquery.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/bootstrap.bundle.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/assests/js/select2.min.js"></script>
	<%-- <script
		src="<%=request.getContextPath()%>/static/assets/js/CreateApplicationUser.js"></script> --%>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/highcharts.js"></script> --%>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/highcharts-3d.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/variable-pie.js"></script> --%>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/js/exporting.js"></script> --%>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/js/export-data.js"></script> --%>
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
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/adintegr.js"></script>

	<script>
		$("#password + .mdi").on("click", function() {
			$(this).toggleClass("mdi-eye-off");
			var type = $("#password").attr("type");
			if (type == "text") {
				$("#password").attr("type", "password");
			} else {
				$("#password").attr("type", "text");
			}
		});

		$("#cpassword + .mdi").on("click", function() {
			$(this).toggleClass("mdi-eye-off");
			var type = $("#cpassword").attr("type");
			if (type == "text") {
				$("#cpassword").attr("type", "password");
			} else {
				$("#cpassword").attr("type", "text");
			}
		});

		$(function() {
			$('#treeDiv').hide();
		});
	</script>
	<script>
		$(document).ready(function() {
			// Toggle collapse on clicking Admin or Report headings
			$('#headingTwo').on('click', function() {
				$('#collapseTwo').collapse('toggle');
			});

			$('#headingThree').on('click', function() {
				$('#collapseThree').collapse('toggle');
			});

			// "Select All" functionality for checkboxes
			$('#checkAll').on('click', function() {
				$('input[name="check102"]').prop('checked', this.checked);
			});
		});
	</script>

</body>
</html>