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
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
	<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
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

<!-- endinject -->
<style type="text/css">
label:not(.form-check-label):not(.custom-file-label) {
	font-size: 0.75rem !important;
}
.form-control {
	font-size: 0.78rem !important;
}
.swal2-icon.swal2-success::after, .swal2-icon.swal2-success::before,
	.swal2-icon.swal2-success .fix {
	background: #191c24;
}

.sweet-warning{ 
 margin-left:-35% !important; 
 background-color:rgb(48, 133, 214) !important;
} 
.sweet-cancel
{
/* margin-left:45% !important; */
 margin-top:-13% !important; 
 margin-left: 45% !important;

background-color:rgb(48, 133, 214) !important;
}

div.dataTables_wrapper div.dataTables_paginate {

    margin-top: 3%;
    }

/* div.dataTables_wrapper div.dataTables_paginate ul.pagination { */
/*     margin-left: 50%; */
/*     white-space: nowrap; */
/* } */
/* div.dataTables_info { */
/*     margin-left: 38%; */
/*     } */
/* div.dataTables_wrapper div.dataTables_filter input { */
/*     margin-left: 0.5em; */
/*     margin-top: 0.3em; */
/*     } */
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

    overflow-x: hidden;
    overflow-y: hidden;
   
 
}
.card-header:first-child {

     border-bottom: 2px solid #6c757d; 
 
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
.card-title {

    float: none !important;
   text-align: center !important;
   
   color: #fff !important;

/*     margin-bottom: 8% !important; */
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
/* .swal2-confirm btn btn-success:not(.btn-light):not(.btn-secondary) { */
/*     color: #ffffff; */
/*     margin-left: -40%; */
/* } */
/* .btn-danger:not(.btn-light):not(.btn-secondary) { */
/*     color: #ffffff; */
/*     margin-left: 60%; */
/*     margin-top: -12%; */
/* } */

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
						<div class="col-md-5 " style=" width: 100%">
						
									<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Add Branch</span>
									</center>
								</div>


								<div class="card-body">
									<div class="row">


										<div style="margin-left: 2%;">
											<label for="branch">Branch Name</label> &nbsp;&nbsp; <input
												type="text" tabindex="2" id="branch" class="form-control"
												
												name="branch" data-toogle="tooltip"
												placeholder="Enter Branch">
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
					<div class="row">

						<div class="modal fade bs-example-modal-lg modal-default1111"
							id="editBranch" tabindex="-1" role="dialog"
							aria-labelledby="myLargeModalLabel" aria-hidden="true">
							<div class="modal-dialog">
								<div class="nirvana-card-color modal-content">
									<div class="modal-header">
									<button type="button" class="close" data-dismiss="modal"
									                            aria-label="Close"  style="margin-right:-73%">
									                        <span aria-hidden="true">&times;</span>
									                    </button>
										<h5 class="modal-title" id="myLargeModalLabel" style="margin-right:33%">Update
											Branch Details</h5>

									</div>
									<div class="modal-body">
										<form action="">

											
												
												
								                     
													<div class="row">

                                                      
														<div style="margin-left: 33%;">
														<center>
															<label for="branchUpdate">Branch Name</label>
															
															&nbsp;&nbsp; <input type="text" tabindex="2"
																id="branchUpdate" class="form-control"
																
																name="branch" data-toogle="tooltip"
																placeholder="Enter Branch">
																</center>
														</div>
														

													</div>


													<div class="row">
														<div class="col-12">
															<div class="col-md-6">
																<!--                                                                <label for="folder_path_update">Folder Path</label>
                                                                                                                                <input type="text" id="folder_path_update" class="form-control" placeholder="Enter Folder Path">-->

															</div>
															<div class="col-md-6">
																<input type="hidden" id="sr_no" name="sr_no" value="" />
															</div>
														</div>
													</div>
													<br>

													<div class="row" style="margin-left: 43%;">
														<center>
															<input type="submit" class="btn btn-primary m-t-10"
																id="update_branch_btn" name="update_drivemonitoring_btn"
																value="Update">

														</center>
													</div>


											

												
											

										</form>



									</div>

								</div>
								<!-- /.modal-content -->
							</div>
							<!-- /.modal-dialog -->
						</div>



					</div>

					<div class="row">

							<div class="col-md-5" style="">
						
							<div class="nirvana-card-color card">
						
							<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Branch Details</span>
									</center>
								</div>
								                                            
								<div class="card-body">
									<div>
										<table class="table table-bordered table-striped" id="dataTable1" style="width:100%">
											
											<thead>
												<tr>
													<th align="center" width="15px;">Delete</th>
													<th align="center">Edit</th>
													<th align="center">Sr No</th>
													<!--                                             <th align="center">Company Type</th> -->
													<th align="center">Branch Name</th>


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
		src="<%=request.getContextPath()%>/static/assets/js/addbranch.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>


	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->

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