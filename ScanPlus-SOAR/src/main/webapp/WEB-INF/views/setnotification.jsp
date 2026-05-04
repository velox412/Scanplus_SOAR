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
<!-- multiselect-->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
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
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">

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
.multiselect-container {
/* 	width: 100%; */
	max-height: 200px;
	overflow-x: hidden;
	overflow-y: auto;
	
}
.btn-group {
    height: 36px;
   
}
div.dataTables_wrapper div.dataTables_paginate {

    margin-top: 1.5%;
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

.card-header:first-child {

     border-bottom: 2px solid #6c757d; 
 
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

label:not(.form-check-label):not(.custom-file-label) {
	font-size: 0.75rem !important;
}
.card-title {

    float: none !important;
   text-align: center !important;
   
   color: #fff !important;

/*     margin-bottom: 8% !important; */
}
</style>
<style type="text/css">
.dataTables_scrollBody::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #454d55;
}

.dataTables_scrollBody::-webkit-scrollbar {
	width: 12px;
	background-color:#454d55;
}

.dataTables_scrollBody::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #63676b;
}
</style>
<style type="text/css">
.dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus) {
    /* border-color: #6c757d; */
    border: 1px solid #6c757d;
}
.dataTables_wrapper .dataTable thead th{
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
	background-color:#454d55;
}

.dataTables_scrollBody::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #63676b;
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
.form-control {
	font-size: 0.78rem !important;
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
    padding: 1rem 1rem;
    margin: -19px -29px -41px auto;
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
				<div class="nirvana-content-bg-color content-wrapper" style="margin-left:35%">

					<div class="row">
						<div class="col-md-5 " style="width: 100%">
							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Set
													Notification</span>
									</center>
								</div>


								<div class="card-body">
									
									<div class="row">
										<input type="hidden" name="policynamehidden"
											id="policynamehidden" /> <input type="hidden"
											name="branchhidden" id="branchhidden" />
										<div class="col-md-6">
											<div style="margin-left: 2%;">
												<label for="action">Set Notification</label> &nbsp;&nbsp; <select
													id="action" class="form-control"
													style="border: 1px  solid  #6c757d;"
													onchange="JavaScript:showseveritytype(this.value)">
													<option value="">Please Select</option>
													<option value="on">ON</option>
													<option value="off">OFF</option>

												</select>
											</div>
										</div>
										<div class="col-md-6" id="severity_typeDiv1"
											style="display: none;">
											<label for="severity_type">Severity Type</label>
											<div id="severity_typeDiv"
												style="margin-left: 7%; width: 95%; height: 36px;  border: solid transparent;"
												class="form-group">
												<select class="form-control" id="severity_type" name="="
													severity_type"  
													multiple="multiple" data-toggle="tooltip">
												</select>
											</div>

										</div>
									</div>

									<br>
									<center>
										<input type="submit" tabindex="3"
											class="btn btn-primary m-t-10" id="submit-btn" name="submit"
											value="Submit"> <input type="reset" tabindex="4"
											class="btn btn-primary m-t-10" id="resetbtn" name="reset"
											value="Reset">
									</center>
								</div>
							</div>
						</div>

					</div>

					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="editUser" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="modal-dialog" style="width: fit-content;">
							<div class="nirvana-card-color modal-content" style="width: fit-content">
								<div class="modal-header">
									<button type="button" class="close" data-dismiss="modal"
									                            aria-label="Close"  style="margin-right:-83%">
									                        <span aria-hidden="true">&times;</span>
									                    </button>
									                 
									<h5 class="modal-title" id="myLargeModalLabel" style="margin-right:25%">Edit
										Notification Details</h5>

								</div>
								<div class="modal-body" style="width: fit-content">
									<!--<form action="">-->
									<div class="row">
										<input type="hidden" name="policynameedithidden"
											id="policynameedithidden" />
										<div class="col-md-6">
											<label for="actionEdit">Action:</label> <input type="text"
												
												id="actionEdit" name="actionEdit" class="form-control"
												data-toogle="tooltip" readonly="Yes">
										</div>

										<div class="col-md-6" id="severity_typeeditDiv1"
											style="display: none;">
											<label for="severity_typeedit">Severity Type</label>
											<div id="severity_typeeditDiv"
												style="margin-left: 7%; width: 95%; height: 36px; border: solid transparent;"
												class="form-group">
												<select class="form-control" id="severity_typeedit" name="="
													severity_typeedit"  style=""
													multiple="multiple" data-toggle="tooltip">
												</select>
											</div>

										</div>
									</div>

									<br>
									<div class="row">
										<div style="margin-left: 30%">
											<input type="submit" class="btn btn-primary m-t-10"
												id="submitupdate-btn" name="submitupdate-btn" value="Update">&nbsp;&nbsp;
											<input type="submit" class="btn btn-primary m-t-10"
												id="cancel-btn" name="cancel-btn" value="Cancel">
										</div>
										<br>
									</div>
								</div>
								<div class="col-md-2"></div>
							</div>
						</div>

					</div>
					<div class="row">

						<div class="col-md-8" style="width: 60%; left: -12%;">
							<div class="nirvana-card-color card">
						
							<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Set Notification
											Details</span>
									</center>
								</div>
								                                            
							
									<div>
										<table class="table table-bordered table-striped"
											id="dataTable1" style="width: 100%;">
											<!--                                                         <table class="table table1 table-striped" id="dataTable1" > -->
											<thead>

												<th align="center">Sr No</th>

												<th align="center">Action</th>
												<th align="center">Severity Type</th>
												<th align="center">Edit</th>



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
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />



	<script
		src="<%=request.getContextPath()%>/static/assets/js/notification.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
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
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
	<script type="text/javascript">
		window.onload = function() {
			$('#admin').show();
			$('#report').hide();

		}
	</script>
	<script type="text/javascript">
		window.onload = function() {
			var html = '<font style="font-size: 13px"> Admin Panel</font>';
			document.getElementById("b1").innerHTML = html;
		}
	</script>

</body>
</html>