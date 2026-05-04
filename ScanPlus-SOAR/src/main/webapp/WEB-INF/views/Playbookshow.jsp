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
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css">


<link
	href="<%=request.getContextPath()%>/resources/css/swiper-bundle.min.css"
	rel="stylesheet" type="text/css">

<!-- <link rel="stylesheet" -->
<!-- 	href="https://cdn.jsdelivr.net/npm/swiper@10/swiper-bundle.min.css" /> -->

<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">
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
font-size


















:









 









0
.75rem









 









!
important


















;
}
.btn-group {
	height: 36px;
}

.card-title {
	float: none !important;
	text-align: center !important;
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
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

*
*
* ========================================== * CUSTOM UTIL CLASSES
* ========================================== *
* /
	/* toggle switches with bootstrap default colors */          
.custom-control-input-success:checked ~ .custom-control-label::before {
	background-color: #28a745 !important;
	border-color: #28a745 !important;
}

.custom-control-input-danger:checked ~ .custom-control-label::before {
	background-color: #dc3545 !important;
	border-color: #dc3545 !important;
}

.custom-control-input-warning:checked ~ .custom-control-label::before {
	background-color: #ffc107 !important;
	border-color: #ffc107 !important;
}

.custom-control-input-info:checked ~ .custom-control-label::before {
	background-color: #17a2b8 !important;
	border-color: #17a2b8 !important;
}

/* Large toggl switches */
.custom-switch-lg .custom-control-label::before {
	left: -2.25rem;
	width: 3rem;
	border-radius: 1.5rem;
}

.custom-switch-lg .custom-control-label::after {
	top: calc(.25rem + 3px);
	left: calc(-2.25rem + 4px);
	width: calc(1.5rem - 6px);
	height: calc(1.5rem - 6px);
	border-radius: 1.5rem;
}

.custom-switch-lg .custom-control-input:checked ~ .custom-control-label::after
	{
	transform: translateX(1.4rem);
}

.custom-switch-lg .custom-control-label::before {
	height: 1.5rem;
}

.custom-switch-lg .custom-control-label {
	padding-left: 1.5rem;
	line-height: 1.7rem;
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

.multiselect-container {
	/* 	width: 100%; */
	max-height: 200px;
	overflow-x: hidden;
	overflow-y: auto;
}

::-webkit-scrollbar {
	width: 5px;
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

.swiper-button-next, .swiper-button-prev {
	position: absolute;
	top: 60%;
	transform: translateY(-50%);
	width: 24px;
	height: 40px;
	/*   background-color: #000; */
	color: grey;
	font-size: 18px;
	text-align: center;
	line-height: 40px;
	cursor: pointer;
}

.swiper-button-next:hover, .swiper-button-prev:hover {
	color: black;
	font-weight: bold;
}

.swiper-button-next {
	right: 10px;
}

.swiper-button-prev {
	left: 10px;
}
</style>
<style>
.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

#password+.mdi {
	cursor: pointer;
	pointer-events: all;
}

#cpassword+.mdi {
	cursor: pointer;
	pointer-events: all;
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

.widget-subheading {
	color: #858a8e;
	font-size: 10px;
	text-align: justify;
}

.nirvana-card-border-r {
	border-right: 0xp solid #ffffff !important;
}

.nirvana-content-bg-color {
	background-color: #1e1e2f !important;
}

i {
	font-style: italic;
}

.nirvana-stick-to-top {
	/* border-top: 2px solid #3365f1 !important; */
	padding: 0px 0.75rem !important;
}

.bg-warning {
	background-color: #f7b924 !important;
}

.todo-indicator {
	position: absolute;
	width: 4px;
	height: 60%;
	border-radius: 0.3rem;
	left: 0.625rem;
	top: 20%;
	opacity: .6;
	transition: opacity .2s;
}

.bg-primary {
	background-color: #007bff !important;
}

.bg-success {
	background-color: #28a745 !important;
}

#allplaybook_data_div {
	height: 420px; /* Set the desired height here (e.g., 300px) */
	/* 	overflow: auto; */
	/* Add scrollbars if the content overflows the height */
}

/* #allplaybook_data_div {
	overflow-x: scroll;
	overflow-y: hidden;
} */
.swiper {
	width: 112%;
	/*     height: auto; */
	margin-top: -12%;
	margin-left: -62px;
}

.swiper-slide {
	text-align: center;
	font-size: 18px;
	/* 	background: #fff; */
	/*       display: flex;  */
	justify-content: center;
	align-items: center;
}

.swiper-slide img {
	display: block;
	width: 100%;
	/* 	height: auto;  */
	object-fit: cover;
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

		<div
			class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />

			<!-- partial -->
			<div class="main-panel">

				<div>
					<a class="btn btn-secondary" href="/ScanPlus-SOAR/dashboard/Alerts"
						style="background: none; border: none; margin-bottom: 0px; margin-top: 9px; color: white; margin-left: -9%;">
						<i class="fa fa-arrow-left" aria-hidden="true"></i>
					</a>
					<!-- 						<h3 style="margin-top: -15px; margin-left: 45%; color: #ebd187;">Playbooks</h3> -->
				</div>

				<div class="nirvana-content-bg-color "
					style="margin-left: -10%; padding-bottom: 155px;">

					<br>
					<div class="row" style="margin-top: -2%;">
						<div class="col-sm-11"></div>
						<div class="col-sm-1" style="max-width: 120px;">
							<select class="form-control" id="statusSelect"
								style="width: 251%; margin-left: -60%;"
								onchange="onclickrule(this.value)">
								<option value="" selected>Please select Playbooks</option>
								<option value="Authentication">Authentication</option>
								<option value="Firewall">Firewall</option>
								<option value="Network">Network</option>
								<!-- "All" is the default selected option -->
							</select>
						</div>
						<input type="submit" class="btn btn-primary m-t-10" id="apisubmit"
							name="apisubmit" style="margin-top: 0%; margin-left: 51px;"
							value="Create Playbook" tabindex="9" onclick="submitplaybook()">
					</div>
					
					<!-- <br> -->
					<div class="d-flex flex-row flex-nowrap"></div>
					<i class="fa fa-spinner fa-spin" id="headerspinner"
						style="font-size: 24px"></i>
				</div>

				<!-- 					slider swipper start -->

				<div>
					<div class="swiper mySwiper">
						<div class="swiper-wrapper" style="width: 102%;"
							 id="allplaybook_data_div"></div>

						<div class="swiper-button-next"></div>
						<div class="swiper-button-prev"></div>
					</div>
				</div>
			</div>


			<div class="modal fade bs-example-modal-lg modal-default1111"
				id="editPlayBook" tabindex="-1" role="dialog"
				aria-labelledby="myLargeModalLabel" aria-hidden="true">
				<div class="modal-dialog" style="width: fit-content;">
					<div class="modal-content" style="width: fit-content"
						style="background-color:#13152a;">
						<div class="modal-header" style="background-color: #335476;">
							<button type="button" class="close" data-dismiss="modal"
								aria-label="Close" style="margin-right: -66%">
								<span aria-hidden="true">&times;</span>
							</button>
							<h5 class="modal-title" id="myLargeModalLabel"
								style="margin-right: 35%;">Edit Playbook Details</h5>

						</div>
						<div class="modal-body" style="width: fit-content;">
							<!--<form action="">-->
							<div class="col-md-6">
								<br> <input type="hidden" id="srno">
								<div class="form-group fullname">
									<label for="fullname">Playbook Name</label> <input type="text"
										id="PlaybookName"
										style="width: 207%; background-color: #ffffffc7"
										placeholder="Please Enter Playbook name"
										style="background-color: #ffffffc7;">
								</div>
								<div class="form-group fullname">
									<label for="description">Description</label><br>
									<textarea id="Action" placeholder="Please Enter Description"
										rows="3" cols="65" style="background-color: #ffffffc7;"></textarea>
								</div>

								<div class="form-group fullname">
									<label for="description">Action</label><br>
									<textarea id="Description" placeholder="Please Enter Action"
										rows="2" cols="65" style="background-color: #ffffffc7;"></textarea>
								</div>

								<div class="form-group fullname">
									<label for="description">Procedure</label><br>
									<textarea id="Others" placeholder="Please Enter Procedure"
										rows="2" cols="65" style="background-color: #ffffffc7;"></textarea>
								</div>

								<div class="form-group fullname">
									<label for="description">Other Steps</label><br>
									<textarea id="Procedure" placeholder="Please Enter Other Steps"
										rows="2" cols="65" style="background-color: #ffffffc7;"></textarea>
								</div>
								<input type="submit" class="btn btn-primary m-t-10"
									id="submitupdate-btn" name="submitupdate-btn" value="Update"
									tabindex="9" style="margin-left: 92%">
							</div>
							<div class="col-md-2"></div>
						</div>
					</div>
				</div>
			</div>


			<div class="modal fade bs-example-modal-lg modal-default1111"
				id="playbookdetails" tabindex="-1" role="dialog"
				aria-labelledby="myLargeModalLabel" aria-hidden="true"
				style="margin-left: 5%">
				<div class="modal-dialog" style="width: 180%;">
					<div class="modal-content"
						style="width: 150%; border: 2px solid #A9A9A9; background-color: #13152a; margin-left: -35%">

						<div class="modal-header" style="background-color: #335476;">
							<button type="button" class="close" data-dismiss="modal"
								aria-label="Close" style="margin-right: -67%; margin-top: -4%">
								<span aria-hidden="true">&times;</span>
							</button>
							<h4 class="modal-title" id="myLargeModalLabel"
								style="margin-right: 45%">Playbook Details</h4>
						</div>
						<div class="modal-body" style="overflow-y: scroll;">
							<div class="row">
								<div class="col-md-3">
									<b>PlaybookName: </b>
								</div>
								<div class="col-md-9">
									<b><span><lable id="PlaybookName1"></lable></span></b>
								</div>
							</div>
							<br>
							<div class="row">
								<div class="col-md-3">
									<b>Description: </b>
								</div>
								<div class="col-md-9">
									<b><span><lable id="Description1"></lable></span></b>
								</div>
							</div>
							<br>
							<div class="row">
								<div class="col-md-3">
									<b>Action: </b>
								</div>
								<div class="col-md-9">
									<b><span><lable id="Action1"></lable></span></b>
								</div>
							</div>
							<br>
							<div class="row">
								<div class="col-md-3">
									<b>Procedure: </b>
								</div>
								<div class="col-md-9">
									<b><span><lable id="Procedure1"></lable></span></b>
								</div>
							</div>
							<br>
							<div class="row">
								<div class="col-md-3">
									<b>Other: </b>
								</div>
								<div class="col-md-9">
									<b><span><lable id="Others1"></lable></span></b>
								</div>
							</div>
							<br>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>



	<jsp:include page="/WEB-INF/views/playbooksFooter.jsp" />
	<script
		src="<%=request.getContextPath()%>/static/assets/js/showallplaybook.js"></script>

	<!-- 	<script -->
	<!-- 		src="https://cdn.jsdelivr.net/npm/swiper@10/swiper-bundle.min.js"></script> -->
	<script
		src="<%=request.getContextPath()%>/resources/js/swiper-bundle/swiper-bundle.min.js"></script>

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
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- End plugin js for this page -->
	<!-- inject:js -->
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
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/tableExport.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/data-table-active.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table-editable.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-editable.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table-resizable.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/colResizable-1.5.source.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table-export.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/jspdf.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/jspdf.plugin.autotable.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script type="text/javascript">
		// 		<script type="text/javascript">
		$(function() {
			$('#datetimepicker').datetimepicker({
				icons : {
					time : "fa fa-clock-o",
					date : "fa fa-calendar",
					up : "fa fa-arrow-up",
					down : "fa fa-arrow-down"
				}
			});
		});
	</script>

</body>
</html>