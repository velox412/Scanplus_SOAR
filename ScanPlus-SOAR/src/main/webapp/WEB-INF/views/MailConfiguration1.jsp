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
label:not (.form-check-label ):not (.custom-file-label ) {
	font-size: 0.75rem !important;
}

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
</style>
<style type="text/css">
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

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

.dark-mode .custom-file-label, .dark-mode .custom-file-label::after,
	.dark-mode .form-control:not (.form-control-navbar ):not (.form-control-sidebar
	):not (.is-invalid ):not (:focus ) {
	/* border-color: #6c757d; */
	border: 1px solid #6c757d;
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

.dark-mode .custom-file-label, .dark-mode .custom-file-label::after,
	.dark-mode .form-control:not (.form-control-navbar ):not (.form-control-sidebar
	):not (.is-invalid ):not (:focus ) {
	border-color: #6c757d00;
	background-color: #6c757d38;
}

.btn, .fc .fc-button-group>.btn, .fc .btn-group>button, .fc .fc-button-group>button,
	.ajax-upload-dragdrop .btn-group>.ajax-file-upload, .fc .ajax-upload-dragdrop .fc-button-group>.ajax-file-upload,
	.ajax-upload-dragdrop .fc .fc-button-group>.ajax-file-upload,
	.swal2-modal .swal2-buttonswrapper .btn-group>.swal2-styled, .fc .swal2-modal .swal2-buttonswrapper .fc-button-group>.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group>.swal2-styled,
	.wizard>.actions .btn-group>a, .fc .wizard>.actions .fc-button-group>a,
	.wizard>.actions .fc .fc-button-group>a, .btn-group-vertical>.btn, .fc .btn-group-vertical>button,
	.ajax-upload-dragdrop .btn-group-vertical>.ajax-file-upload,
	.swal2-modal .swal2-buttonswrapper .btn-group-vertical>.swal2-styled,
	.wizard>.actions .btn-group-vertical>a {
	position: relative;
	flex: 1 1 auto;
}

button:not (:disabled ), [type="button"]:not (:disabled ), [type="reset"]:not
	(:disabled ), [type="submit"]:not (:disabled ) {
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

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
}
/* Add this CSS to fix table alignment */
#dataTable2 {
    width: 100% !important;
}

#dataTable2 thead th {
    text-align: center;
    vertical-align: middle;
}

#dataTable2 tbody td {
    text-align: center;
    vertical-align: middle;
}

/* Fix DataTables wrapper */
.dataTables_wrapper {
    width: 100%;
}
#dataTable2 tbody td {
    text-align: left;
    vertical-align: middle;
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
	<div class="nirvana-content-bg-color nirvana-stick-to-top container-scroller"
		style="margin-bottom: -20px">


		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper" style="margin-left: 25%">

					<div class="row">
						<div class="col-md-5 " style="width: 100%">
							<div class="nirvana-card-color card">
								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Mail
											Configuration</span>
									</center>
								</div>
								<div class="card-body">

									<div class="row">

										<div class="col-md-6">

											<label for="hostname11" style="">Host Name</label>
											<div class="form-group">
												<input type="text" tabindex="1"
													placeholder="Enter Host Name" class="form-control" style=""
													id="hostname" name="hostname" />
											</div>
										</div>

										<div class="col-md-6">
											<label for="authentication11" style=""> Activate</label>
											<div class="form-group" id="auth" style="">
												<select class="form-control" tabindex="2"
													id="authentication" name="authentication"
													style="border: 1px solid #6c757d00;">
													<option value="-1">-- Please Select--</option>
													<option value="Yes">Yes</option>
													<option value="No">No</option>
												</select>
											</div>
										</div>
									</div>
									<div class="row">
										<div class="col-md-6">

											<label for="port11" style="">Port</label>
											<div class="form-group">
												<input type="text" tabindex="3" placeholder="Enter Port"
													class="form-control" style=""
													onkeypress="return ValidateNumberOnly()" id="port"
													name="port" />


											</div>
										</div>

										<div class="col-md-6">

											<label for="mailid11" style="">Sender Email </label><label
												id="sendEmaillable"></label>
											<div class="form-group">
												<input type="text" tabindex="4"
													placeholder="Enter Sender's Email" class="form-control"
													style="" id="mailid" name="mailid" />

											</div>
										</div>
									</div>
									<div class="row">
										<div class="col-md-6">

											<label for="senderid11" style="">Sender ID </label><label
												id="sendidlable"></label>
											<div class="form-group">
												<input type="text" tabindex="4"
													placeholder="Enter Sender's ID" class="form-control"
													style="" id="senderid" name="senderid" />

											</div>
										</div>

										<div class="col-md-6">
											<label for="pass11" style="">Password</label>
											<div class="form-group">
												<input type="password" tabindex="5"
													placeholder="Enter Password" class="form-control" style=""
													id="pass" name="pass" /> <br>
											</div>
										</div>
									</div>

									<center>

										<button id="submit_blacklist" type="submit"
											class="btn btn-primary m-t-10">
											<span tabindex="6" class="ladda-label">Submit</span>
										</button>
										<button id="resetbtn" type="reset"
											class="btn btn-primary m-t-10">
											<span tabindex="6" class="ladda-label">Reset</span>
										</button>
										<!-- <button id="test_button" type="Test"
											class="btn btn-primary m-t-10">
											<span tabindex="6" class="ladda-label">Test</span>
										</button> -->
										<br>
									</center>
									<br>

								</div>
							</div>

						</div>

					</div>
					<div class="row">

						<div class="modal fade bs-example-modal-lg modal-default1111"
							id="modelSendmail" tabindex="-1" role="dialog"
							aria-labelledby="myLargeModalLabel" aria-hidden="true">
							<div class="modal-dialog">
								<div class="nirvana-card-color modal-content">
									<div class="modal-header">
										<!--                                         <button type="button" class="close" data-dismiss="modal" -->
										<!--                                                 aria-label="Close"  style="margin-right:10px"> -->
										<!--                                             <span aria-hidden="true">&times;</span> -->
										<!--                                         </button> -->
										<span class="nirvana-summary-title" style="color: #e97531;"
											id="myLargeModalLabel">Send Mail</span>

									</div>
									<div class="modal-body">
										<form action="">

											<div class="row">
												<div class="col-md-2"></div>
												<div class="col-md-8">
													<!--                                                     <div class="row"> -->
													<!--                                                         <div class="col-12"> -->

													<!--                                                             <div class="col-md-6"> -->
													<!--                                                                 <label for="branchUpdate">Branch Name</label> -->
													<!--                                                                 <input type="text" id="branchUpdate"  name="branchUpdate" data-toogle="tooltip" placeholder="Enter Branch" > -->

													<!--                                                             </div> -->
													<!--                                                         </div> -->

													<!--                                                     </div> -->
													<div class="row">

														<div class="col-md-6">

															<label for="tomail1" id="tomaillabel">To</label>
															<div class="form-group" style="margin-left: 2%;"
																id="tmail">

																<input type="text" tabindex="2"
																	style="padding: 0.56rem 0.75rem; font-size: 0.875rem; font-weight: 400; line-height: 1; border: 1px solid #2c2e33; border-radius: 2px;"
																	placeholder="Enter Receiver Mail ID" id="tomail"
																	class="form-control" name="tomail" />
															</div>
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


													<div class="row">
														<center>
															<button id="send_btn" type="submit"
																data-style="expand-right"
																class="btn btn-primary m-t-10 ">
																<span tabindex="6" class="ladda-label">Send</span>
															</button>
															<!--                                        <button id="cancelbtn" type="Cancel"  data-style="expand-right" class="btn btn-primary m-t-10 ladda-button float-right"><span tabindex="6" class="ladda-label">Cancel</span></button>-->
															<button type="button" class="btn btn-primary m-t-10"
																data-dismiss="modal">Cancel</button>
															<!--                                         <input type="cancel" tabindex="7" class="btn btn-primary m-t-10" id="cancelbtn" name="cancelbtn" value="Cancel">-->


														</center>
													</div>


												</div>

												<div class="col-md-2"></div>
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

						<div class="modal fade bs-example-modal-lg modal-default1111"
							id="modelSendmail1" tabindex="-1" role="dialog"
							aria-labelledby="myLargeModalLabel" aria- hidden="true"
							style="display: none;">
							<div class="modal-dialog">
								<div class="nirvana-card-color modal-content">
									<div class="modal-header">
										<button type="button" class="close" data-dismiss="modal"
											aria-label="Close">
											<span aria-hidden="true">&times;</span>
										</button>
										<span class="nirvana-summary-title" style="color: #e97531;"
											id="myLargeModalLabel">Send Mail</span>

									</div>
									<div class="modal-body">



										<div class="row">
											<div class="col-md-3"></div>

											<div class="col-md-6">

												<label for="tomail1" id="tomaillabel">To</label>
												<div class="form-group" id="tmail">

													<input type="text" tabindex="2"
														placeholder="Enter Receiver Mail ID" class="form-control"
														id="tomail" name="tomail" />
												</div>
											</div>
											<div class="col-md-3"></div>



										</div>


										<div class="row">
											<div class="col-md-6">
												<input type="hidden" id="sr_no" name="sr_no" value="" />
											</div>
										</div>

										<br>
										<div class="row">
											<center>
												<button id="send_btn" type="submit"
													data-style="expand-right" class="btn btn-primary m-t-10 ">
													<span tabindex="6" class="ladda-label">Send</span><span
														id="spinnertest" style="display: none"><i
														class="fa fa-refresh fa-spin fa-10x"></i></span>
												</button>
												<!--                                        <button id="cancelbtn" type="Cancel"  data-style="expand-right" class="btn btn-primary m-t-10 ladda-button float-right"><span tabindex="6" class="ladda-label">Cancel</span></button>-->
												<button type="button" class="btn btn-primary m-t-10"
													data-dismiss="modal">Cancel</button>
												<!--                                         <input type="cancel" tabindex="7" class="btn btn-primary m-t-10" id="cancelbtn" name="cancelbtn" value="Cancel">-->


											</center>
										</div>


									</div>

									<div class="col-md-2"></div>
								</div>





							</div>
						</div>
					</div>
					<div class="row">

						<div class="col-md-10" style="width: 80%; left: -20%">


							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Mail
											Configuration Details</span>
									</center>
								</div>

								<div class="card-body">
									<div>
										<table class="table  table-bordered table-striped"
											id="dataTable2">
											<!--                                                         <table class="table table1 table-striped" id="dataTable1" > -->
											<thead>
												<tr>

													<th align="center">Host</th>
													<th align="center">Authentication</th>
													<!--                                    <th>Drive</th>-->
													<th align="center">Port</th>
													<!--                                    <th>Mount Drive</th>-->
													<th align="center">Sender Email</th>
													<th align="center">Sender ID</th>


												</tr>
											</thead>
												<tbody>
												<!-- Dynamic content will be added here -->
											</tbody>
										</table>
									</div>
								</div>
							</div>
						</div>
					</div>

				</div>

			</div>
		</div>
	</div>
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />

	<script
		src="<%=request.getContextPath()%>/static/assets/js/mailconfig.js"></script>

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
	<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
	<script type="text/javascript">
// WRITE THE VALIDATION SCRIPT.
function isNumber(evt) {
    var iKeyCode = (evt.which) ? evt.which : evt.keyCode
    if (iKeyCode != 46 && iKeyCode > 31 && (iKeyCode < 48 || iKeyCode > 57))
        return false;

    return true;
</script>
</body>
</html>