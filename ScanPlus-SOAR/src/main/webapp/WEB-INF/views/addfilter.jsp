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

label:not(.form-check-label):not(.custom-file-label)
{
font-size:0.75rem!important;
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
	border-color: #6c757d00;
    background-color: #6c757d38;
}
.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
	font-size: 12px;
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
.modal-header .close {
    
    background-color: transparent;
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
				<div class="nirvana-content-bg-color content-wrapper" style="margin-left: 35%">

					<div class="row">
						<div class="col-md-6 " style="width: 100%">

							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Add Filter</span>
									</center>
								</div>


								<div class="card-body">

									<div class="row">

										<div class="col-md-6">
											<label for="sourcetype">Event Source</label>
											<!--<input type="text" id="rulesource" name="rulesource" class="form-control" placeholder="Enter Source">-->
											<div class="form-group" id="Setsourcetype">
												<div id="source">
													<select id="setsource" tabindex="2" class="form-control"
														style="" data-toogle="tooltip" name="setsource"
														multiple="multiple">

													</select>
												</div>
											</div>

										</div>
										<div class="col-md-6">

											<div id="customsource_divofSorceIp" style="">
												<label for="rulemsgupdate"> Custom Source IP</label>
												<div class="form-group" id="customsource_div">
													<input type="text" id="custom_source_ipval"
														name="custom_source_ipval" class="form-control"
														placeholder=" Enter Source IP" tabindex="4">

												</div>
											</div>

										</div>


										<br> <br>
										<!--                                 </div> -->


										<!--                                 <br><br><br><br> -->
										<!--                                   <div class="row"> -->

										<div class="col-lg-12" style="margin-left: 35%">

											<input type="submit" class="btn btn-primary m-t-10"
												id="addfiltersubmit" name="addfiltersubmit" value="Submit"
												tabindex="9">&nbsp; <input type="reset"
												class="btn btn-primary m-t-10" id="addfilterreset"
												name="addfilterreset" value="Reset" tabindex="10">




										</div>
										<br>
										<br>
										<div class="col-md-6" id="loading1"
											style="margin-left: 145px;">
											<center>
												<img
													src="<%=request.getContextPath()%>/static/assets/images/LOGO-01.gif"
													alt="" height="40px" />
											</center>
										</div>



									</div>


								</div>
							</div>
						</div>
						<br>
						<div class="col-md-2"></div>

					</div>

					<div class="row" id="listmodel" style="Display: none" style="max-width: 100%;">
					<!-- style="max-width: 100%; display: none;" -->


						<div class="col-md-10" style="left: -20%">

							<div class="nirvana-card-color card">
								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Filter IP List</span>
									</center>
								</div>

								<div class="card-body">


									<div>

										<table class="table table-bordered table-striped"
											id="ListingIp" style="width:100%;">

											<thead>
												<tr>
													<th>SR NO</th>
													<th>EVENT SOURCE</th>
													<th>CUSTOM SOURCE IP</th>
													<th>EDIT</th>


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

					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="editIP" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="modal-dialog" style="width: fit-content;">
							<div class="nirvana-card-color modal-content" style="width: fit-content">
								<div class="modal-header">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -68%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h5 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 35%">Edit IP Details</h5>

								</div>
								<div class="modal-body" style="width: fit-content">
									<!--<form action="">-->
									<div class="row">
										<div class="col-12">
											<div class="col-md-3">
												<label for="srnoEdit">SR.No</label> <input type="text"
													id="srnoEdit" name="srnoEdit" class="form-control"
													data-toogle="tooltip" readonly="Yes">
											</div>
										</div>
									</div>
									<br>
									<div class="row">

										<div class="col-md-6">
											<label for="eventSrcEdit">Event Source</label> <input
												type="text" id="eventSrcEdit" name="eventSrcEdit"
												class="form-control" data-toogle="tooltip"
												placeholder="Enter Event Source">
										</div>
										<div class="col-md-6">
											<label for="custIpEdit">Custom Source IP</label> <input
												type="text" id="custIpEdit" name="custIpEdit"
												class="form-control" data-toogle="tooltip"
												placeholder="Enter Custom Source IP">
										</div>

									</div>

									<br>
									<div class="row">
										<div style="margin-left: 30%">
											<input type="submit" class="btn btn-primary m-t-10"
												id="submitupdate-btn" name="submitupdate-btn" value="Update">&nbsp;&nbsp;
											<input type="submit" class="btn btn-primary m-t-10"
												id="cancelupdate-btn" name="cancelupdate-btn" value="Cancel">
											<!-- 											<input type="submit" class="btn btn-primary m-t-10" -->
											<!-- 												id="cancel-btn" name="cancel-btn" value="Cancel"> -->
										</div>
										<br>
										
									</div>
									<div id="loading2">
										<center>
											<img
												src="<%=request.getContextPath()%>/static/assets/images/LOGO-01.gif"
												alt="" height="40px" />
										</center>
									</div>
								</div>
								<div class="col-md-2"></div>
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
		src="<%=request.getContextPath()%>/static/assets/js/addfilter.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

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
			var html = '<font style="font-size: 13px"> Admin Panel</font>';
			document.getElementById("b1").innerHTML = html;
		}
	</script>


</body>
</html>