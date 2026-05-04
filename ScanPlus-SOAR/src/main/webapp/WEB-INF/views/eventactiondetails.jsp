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
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
	
	<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.css"
	rel="stylesheet" type="text/css">

<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>

<!-- endinject -->
<style type="text/css">
/* .dark-mode .table td, .dark-mode .table th { */
/*     border-top-color: #6c757d; */
/*     border-top: none !important; */
/* } */
.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}
</style>
<style type="text/css">
.card-header:first-child {
	border-bottom: 2px solid #6c757d;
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

/* div.dataTables_wrapper div.dataTables_paginate { */
/* 	margin-left: 20%; */
/* 	margin-top: 3%; */
/* } */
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
.card-title, .info-box-content {
	font-size: 0.95rem !important;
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
	background-color: #454d55;
}

.dataTables_scrollBody::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #63676b;
}

.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
}

.box::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #191c24;
}

.box::-webkit-scrollbar {
	width: 12px;
	background-color: #191c24;
}

.box::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #2A3038;
}

.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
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
	<div class="container-scroller" style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->

		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<!-- partial:partials/_navbar.jsp -->
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<!-- partial -->
			<div class="main-panel">
				<div class="content-wrapper" style="margin-left: -9%">


					<div>
						<!-- 						<div class="card-body"> -->
						<!-- 							<h4 class="card-title">Events Action</h4> -->
						<!-- 							<div class="box-body"> -->
						<div class="card">
							<div class="card-header">
								<center>
									<h3 class="card-title">Events Action</h3>
								</center>
							</div>

							<div class="card-body">
								<div class="">
									<table class="table table-bordered table-hover"
										id="EventAllActionDetails">
										<input type="hidden" name="acidhidden" id="acidhidden" />
										<thead>
											<tr>
												<th width='350px'
													style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Date
													& Time</th>
												<th width='350px'
													style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">
													Log Source</th>
												<th width='350px'
													style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Rule</th>
												<th width='350px'
													style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Source
													IP</th>
												<th width='350px'
													style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Destination
													IP</th>
												<th width='350px'
													style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Action</th>

												<th width='350px'
													style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;"></th>


											</tr>
										</thead>
									</table>

								</div>

							</div>
						</div>
						<div class="modal fade bs-example-modal-lg modal-default1111"
							id="editUseraction" tabindex="-1" role="dialog"
							aria-labelledby="myLargeModalLabel" aria-hidden="true"
							style="margin-left: 5%">
							<div class="modal-dialog" style="width: 400%;">
								<div class="modal-content"
									style="width: 150%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -35%">
									<div class="modal-header"
										style="background-color: #337AB7; padding: 0.3rem 1rem">
										<button type="button" class="close" data-dismiss="modal"
											aria-label="Close"
											style="margin-right: -60%; margin-top: -3%">
											<span aria-hidden="true">&times;</span>
										</button>
										<h4 class="modal-title" style="margin-right: 35%"
											id="myLargeModalLabel">Taken Action Details</h4>

									</div>
									<div class="modal-body" style="width: fit-content;">

										<div class="row">
											<table class="table table1 table-striped">
												<!-- 												<tr style="color: white; background-color: #484848"> -->
												<!-- 													<td><h6 style="margin-top: 0; margin-bottom: 0">Event -->
												<!-- 															Parameter</h6></td> -->
												<!-- 	
																							</tr> -->

												<tr style="color: white">

													<td style="border-top: none"><b>Action Taken :</b> <span
														id="takenaction"></span></td>
												</tr>
												<tr style="color: white" id="srip1">
													<td style="border-top: none"><b> Source IP : </b><span
														id="event_srip"></span></td>
												</tr>
												<tr style="color: white" id="srport1">
													<td style="border-top: none"><b> Source Port: </b><span
														id="event_srport"></span></td>
												</tr>
												<tr style="color: white">

													<td style="border-top: none"><b>Event Date :</b> <span
														id="Date1"></span></td>
												</tr>
												<tr style="color: white">
													<td style="border-top: none"><b> Destination : </b><span
														id="ip_address1"></span></td>
												</tr>
												<tr style="color: white">
													<td style="border-top: none"><b> Param : </b><span
														id="event_param"></span></td>
												</tr>
												<tr style="color: white">
													<td style="border-top: none"><b> Threat : </b><span
														id="event_threat"></span></td>
												</tr>
												<tr style="color: white">
													<td style="border-top: none"><b> Value : </b><span
														id="event_value" class='text-wrap width-100'></span></td>
												</tr>

												<tr style="color: white">
													<td style="border-top: none"><b> Message : </b><span
														id="event_msg" class='text-wrap width-100'></span></td>
												</tr>
											</table>
										</div>
										<br>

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
	</div>
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<!-- container-scroller -->


	<script
		src="<%=request.getContextPath()%>/static/assets/js/actionDetails.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
		
		<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.js"></script>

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
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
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
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<script>
		$(document).ready(
				function() {

					/* Centering the modal vertically */
					function alignModal() {
						var modalDialog = $(this).find(".modal-dialog");
						modalDialog.css("margin-top", Math.max(0, ($(window)
								.height() - modalDialog.height()) / 2));

					}
					$(".modal").on("shown.bs.modal", alignModal);

					/* Resizing the modal according the screen size */
					$(window).on("resize", function() {
						$(".modal:visible").each(alignModal);
					});
				});
	</script>
</body>
</html>