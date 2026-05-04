<%@ page language="java" contentType="text/html; charset=ISO-8859-1"
	pageEncoding="ISO-8859-1"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="ISO-8859-1">
<title>ScanPlus-SIEM</title>
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<%-- <link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css"> --%>

<link
	href="<%=request.getContextPath()%>/static/assets/resources/awesomplete/awesomplete.css"
	rel="stylesheet" type="text/css">



<%-- <link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css"> --%>
<%-- <link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/JQueryBuilder/query-builder.default.min.css" --%>
<!-- rel="stylesheet" type="text/css"> -->
<link
	href="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.min.css"
	rel="stylesheet" />
<%-- <link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.css"> --%>

<!-- <link rel="stylesheet"
	href="http://code.jquery.com/ui/1.10.3/themes/smoothness/jquery-ui.css" /> -->




<style type="text/css">
/* .btn-group {
	height: 36px;
} */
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

.query-builder .rules-group-container {
	padding: 10px;
	padding-bottom: 6px;
	border: #6c757d;
	background: rgb(52 58 64/ 80%);
}

.dark-mode .btn-primary:not (:disabled ):not (.disabled ).active {
	color: #fff;
	background-color: #304e6d;
	border-color: #4380cd;
}

.query-builder .rule-container {
	position: relative;
	margin: 4px 0;
	border-radius: 5px;
	padding: 5px;
	border: 1px solid #343a40;
	background: #6c757d;
}

.rules-group-container {
	width: 42%;
	margin-left: -15%;
}
</style>
<style>
.awesomplete {
	display: inline-block;
	position: relative;
	margin-left: 22%;
	margin-top: -90%;
}

input {
	border: 1px solid transparent;
	background-color: #343a40;
	padding: 10px;
	font-size: 16px;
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
.row {
    display: flex;
    flex-wrap: wrap;
    margin-right: -0.75rem;
    margin-left: -0.75rem;
    padding-top: 0.5rem;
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
						<div class="col-md-5 " style="width: 100%">

							<div class="nirvana-card-color card">

								<!-- <div class="card-header">
									<center>
										<h3 class="card-title">Add Branch</h3>
									</center>
								</div> -->


								<div class="card-body">
									<div class="row">


										<div style="margin-left: 2%;">
											<label for="Event">Events</label> &nbsp;&nbsp; <input
												type="text" tabindex="2" id="Event" class="form-control"
												style=""
												name="Event" data-toogle="tooltip" placeholder="All Events">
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
								<div class="modal-content">
									<div class="modal-header">
										<button type="button" class="close" data-dismiss="modal"
											aria-label="Close" style="margin-right: -73%">
											<span aria-hidden="true">&times;</span>
										</button>
										<h5 class="modal-title" id="myLargeModalLabel"
											style="margin-right: 33%">Update Branch Details</h5>

									</div>
									<div class="modal-body">
										<form action="">

											<div class="row">
												<div class="col-md-2"></div>
												<div class="col-md-8">

													<div class="row">


														<div style="margin-left: 2%;">
															<label for="branchUpdate">Branch Name</label>
															&nbsp;&nbsp; <input type="text" tabindex="2"
																id="branchUpdate" class="form-control"
																style="background-color: #343a40; border: 1px solid #6c757d; color: white; border-radius: 2px;"
																name="branch" data-toogle="tooltip"
																placeholder="Enter Branch">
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
															<input type="submit" class="btn btn-primary m-t-10"
																id="update_branch_btn" name="update_drivemonitoring_btn"
																value="Update">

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

					<!-- <div class="row" id="policyloading" style="display: none;">

						<div class="col-md-10" style="left: -15%">

							<div class="card">
								<div class="card-header">
									<center>
										<h3 class="card-title"></h3>
									</center>
								</div>

								<div class="card-body">
									<div>
										<table class="table table-bordered" id="Listingthreate"
											style="width: 100%;">

											<thead>
												<tr>
													<th>IP ADDRESS</th>
													<th>DATA SOURCE</th>
													<th>DESTINATION IP</th>
													<th>DESTINATION PORT</th>
													<th>LEVEL</th>
													<th>MESSAGE</th>
													<th>PARAMETER</th>
													<th>PROTOCOL</th>
													<th>RAW MESSAGE</th>
													<th>SEVERITY</th>
													<th>SOURCE IP</th>
													<th>SOURCE PORT</th>
													<th>SUBTYPE</th>
													<th>THREAT</th>
													<th>VALUE</th>


												</tr>
											</thead>
											<tbody>
											</tbody>
										</table>
									</div>

								</div>
							</div>



						</div>

					</div> -->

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
			<br> <br> <br> <br> <br> <br> <br>
			<br>
		</div>





	</div>
	</div>
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />

	<script src="https://code.jquery.com/jquery-3.6.0.js"></script>
	<script src="https://code.jquery.com/ui/1.13.1/jquery-ui.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<!--  <script src="http://code.jquery.com/jquery-1.9.1.js"></script> -->
	<!--<script src="http://code.jquery.com/ui/1.10.3/jquery-ui.js"></script> -->
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/resources/awesomplete/awesomplete.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/js/QueryBuilder.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- <script>
		$(function() {
			var items = [ 'ip_address', 'l_datasource', 'l_destination_ip',
					'l_destination_port', 'l_level', 'l_msg', 'l_param',
					'l_rawmsg', 'l_severity', 'l_source_ip', 'l_source_port',
					'l_subtype', 'l_threat', '=', '!=', 'IN', 'NOT IN', 'LIKE',
					'NOT LIKE', 'IS NULL', 'IS NOT NULL' ];

			function split(val) {
				return val.split(/\s*/);
			}
			function extractLast(term) {
				return split(term).pop();
			}

			$("#search").autocomplete(
					{
						minLength : 0,
						source : function(request, response) {
							response($.ui.autocomplete.filter(items,
									extractLast(request.term)));
						},
						focus : function() {
							return false;
						},
						select : function(event, ui) {
							var terms = split(this.value);
							// remove the current input
							terms.pop();
							// add the selected item
							terms.push(ui.item.value);
							// add placeholder to get the comma-and-space at the end
							terms.push(" ");
							this.value = terms.join("  ");
							return false;
						}
					});
		});
	</script> -->


	<%-- <script
		src="<%=request.getContextPath()%>/resources/querybuilder/jquery-extendext.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/query-builder.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/query-builder.standalone.min.js"></script> --%>
</body>
</html>