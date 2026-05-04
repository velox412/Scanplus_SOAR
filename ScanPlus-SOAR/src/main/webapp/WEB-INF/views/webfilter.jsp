<%@ page contentType="text/html; charset=UTF-8"%>
<%@ page isELIgnored="false"%>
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

<link rel="stylesheet"
	href="https://cdnjs.cloudflare.com/ajax/libs/jstree/3.2.1/themes/default/style.min.css" />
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

.tags-input-wrapper {
	background: transparent;
	padding: 10px;
	border-radius: 4px;
	max-width: 400px;
	border: 1px solid #ccc
}

.tags-input-wrapper input {
	border: none;
	background: transparent;
	outline: none;
	width: 140px;
	margin-left: 8px;
}

.tags-input-wrapper .tag {
	display: inline-block;
	background-color: #3f6790;
	color: white;
	border-radius: 40px;
	padding: 0px 3px 0px 7px;
	margin-right: 5px;
	margin-bottom: 5px;
	box-shadow: 0 0px 9px -3px rgb(255 255 255/ 80%);
}

.tags-input-wrapper .tag a {
	margin: 0 7px 3px;
	display: inline-block;
	cursor: pointer;
}

.toggle-btn {
	background-color: #ffffff3d;
}

.toggle-button {
	margin: 5px 0;
	border-radius: 20px;
	border: 2px solid #D0D0D0;
	height: 24px;
	cursor: pointer;
	width: 50px;
	position: relative;
	display: inline-block;
	user-select: none;
	-webkit-user-select: none;
	-ms-user-select: none;
	-moz-user-select: none;
}

.toggle-button span {
	position: absolute;
	left: 0;
	top: 0;
	border-radius: 100%;
	width: 26px;
	height: 26px;
	background-color: white;
	float: left;
	margin: -3px 0 0 -3px;
	border: 2px solid #D0D0D0;
	transition: left 0.3s;
}

.toggle-button-selected {
	background-color: #83B152;
	border: 2px solid #7DA652;
}

.toggle-button-selected span {
	left: 26px;
	top: 0;
	margin: 0;
	border: none;
	width: 24px;
	height: 24px;
	box-shadow: 0 0 4px rgba(0, 0, 0, 0.1);
}

.toggle-btn-grp.joint-toggle .toggle-btn {
	margin: 5px 0;
	padding: 0.4em 2em;
	border-radius: 0;
	border-right-color: white;
}

.toggle-btn-grp.joint-toggle .toggle-btn:first-child {
	margin-left: 2px;
	border-radius: 10px 0px 0px 10px;
}

.toggle-btn-grp.joint-toggle .toggle-btn:last-child {
	margin-right: 2px;
	border-radius: 0px 10px 10px 0px;
	border-right: solid 1px #CCC;
}

.toggle-btn:hover {
	border: solid 1px #a0d5dc !important;
	background: #f1fdfe;
}

.toggle-btn.success {
	background: lightgreen;
	border: solid 1px green !important;
}

.visuallyhidden {
	border: 0;
	clip: rect(0, 0, 0, 0);
	height: 1px;
	margin: -1px;
	overflow: hidden;
	padding: 0;
	position: absolute;
	width: 1px;
}

.visuallyhidden.focusable:active, .visuallyhidden.focusable:focus {
	clip: auto;
	height: auto;
	margin: 0;
	overflow: visible;
	position: static;
	width: auto;
}

.zui-table {
	border: solid 1px #DDEEEE;
	border-collapse: collapse;
	border-spacing: 0;
}

.zui-table thead th {
	background-color: #1c1d32;
	border: solid 1px #DDEEEE;
	color: #ffffff;
	padding: 10px;
	text-align: left;
	color: #ffffff;
	padding: 10px;
	padding: 10px;
}

.zui-table tbody td {
	border: solid 1px #DDEEEE;
	color: #333;
	padding: 10px;
	color: white;
}

.label {
	font-weight: 100;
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
		<!-- partial:partials/_sidebar.jsp -->
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div
			class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">


				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: 8%">

					<div class="row">
						<div class="col-md-9" style="width: 100%">

							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<span class="nirvana-summary-title"
											style="color: #e97531; font-size: 18px;">Web Filter</span>
									</center>
								</div>

								<div class="card-body">
									<div class="row">

										<div class="col-md-6">
											<label for="WebFilter_Name">Name</label> <input type="text"
												id="WebFilter_Name" style="width: 100%"
												name="WebFilter_Name" class="form-control"
												placeholder="Default">

										</div>
									</div>
									<br>
									<div class="row">

										<div class="col-md-6">
											<label for="WebFilter_Comments">Comments</label> <input
												type="text" id="WebFilter_Comments" style="width: 100%"
												name="WebFilter_Comments" class="form-control"
												placeholder="Default Web filtering..">

										</div>
									</div>
									<br>
									<div class="row">
										<div class="col-md-1">

											<div class="toggle-button">
												<span></span>
											</div>
										</div>
										<div class="col-md-11" style="padding-top: 1%;">

											<label>SecureIT TIP filter</label>

										</div>

									</div>

									<div class="row">
										<div class="col-md-3" style="padding-top: 1%;">

											<label>Pre-configured filters</label>
										</div>
										<div class="col-md-9" style="">

											<div class="toggle-btn-grp joint-toggle">
												<label onclick="" class="toggle-btn"><input
													type="radio" name="group3">Custom</label><label onclick=""
													class="toggle-btn"><input type="radio"
													name="group3">G</label><label onclick="" class="toggle-btn"><input
													type="radio" name="group3">PG-13</label><label onclick=""
													class="toggle-btn"><input type="radio"
													name="group3">R</label>
											</div>
										</div>

									</div>

									<div class="row">
										<div class="card"
											style="background: #20223c; width: 100%; padding: 2%;">
											<div class="row">
												<label for="type" style="padding: 1%;">Show</label>
												&nbsp;&nbsp;&nbsp;<select id="type1" class="form-control"
													style="width: 19%;">
													<option value="all">all</option>
													<option value="Allow">Allow</option>
													<option value="Block">Block</option>
													<option value="Monitor">Monitor</option>
												</select>

											</div>
											<br>
											<div class="row">
												<div class="col-xs-12" id="container-albero">
													<div id="test"></div>
												</div>
											</div>
										</div>



									</div>

									<div class="row">
										<div class="card"
											style="background: #191a2c; width: 100%; padding: 1%;">
											<Span>Static URL Filter</Span>
										</div>
									</div>
									<div class="row">
										<div class="col-md-1">

											<div class="toggle-button">
												<span></span>
											</div>
										</div>
										<div class="col-md-11" style="padding-top: 1%;">

											<label style="font-weight: 100;">URL Filter</label>

										</div>

									</div>

									<div class="row">
										<div class="card"
											style="background: #20223c; width: 100%; padding: 1%;">


											<div class="card-header" style="padding: 1%;">
												<button class="btn" onclick="createonclick()"
													style="background-color: #13152a70; margin-left: 7px; width: fit-content;">
													<a href="#" style="color: #fffffd;"><i
														class="fa fa-plus" aria-hidden="true"></i>Create</a>
												</button>
												<button class="btn" onclick="addmodule();"
													style="background-color: #13152a70; margin-left: 7px; width: fit-content;">
													<a href="#" style="color: #fffffd;"><i
														class="fa fa-pencil" aria-hidden="true"></i>Edit</a>
												</button>
												<button class="btn" onclick="addmodule();"
													style="background-color: #13152a70; margin-left: 7px; width: fit-content;">
													<a href="#" style="color: #fffffd;"><i
														class="fa fa-trash" aria-hidden="true"></i>Delete</a>
												</button>

												<div class="input-group pull-right" style="width: 30%;">
													<input type="search" placeholder="Search......"
														aria-describedby="button-addon1"
														class="form-control border-0 bg-light"
														style="height: 29px;">
													<div class="input-group-append">
														<button id="button-addon1" type="submit"
															class="btn btn-link text-primary">
															<i class="fa fa-search"></i>
														</button>
													</div>
												</div>
											</div>
											<div class="card-body" style="padding: 1%;">

												<table class="zui-table" style="width: 100%;">
													<thead>
														<tr>
															<th>URL</th>
															<th>Type</th>
															<th>Action</th>
															<th>Status</th>

														</tr>
													</thead>
													<tbody>
														<tr>
															<td>www.facebook.com</td>
															<td>Simple</td>
															<td><i class="fa fa-ban" aria-hidden="true"
																style="color: red;"></i>&nbsp;block</td>
															<td><i class="fa fa-check-circle-o"
																aria-hidden="true" style="color: green;"></i>&nbsp;Enable</td>

														</tr>
														<tr>
															<td>facebook.com</td>
															<td>Simple</td>
															<td><i class="fa fa-ban" aria-hidden="true"
																style="color: red;"></i>&nbsp;block</td>
															<td><i class="fa fa-check-circle-o"
																aria-hidden="true" style="color: green;"></i>&nbsp;Enable</td>

														</tr>
														<tr>
															<td>google.com</td>
															<td>Simple</td>
															<td><i class="fa fa-check-circle-o"
																aria-hidden="true" style="color: green;"></i>&nbsp;Allow</td>
															<td><i class="fa fa-check-circle-o"
																aria-hidden="true" style="color: green;"></i>&nbsp;Enable</td>

														</tr>

													</tbody>
												</table>
												<br>
												<div class="row">
													<div class="col-md-6" style="padding-top: 1%;">

														<label style="font-weight: 100;">Block malicious
															URLs discovered by SecureIT TIP </label>

													</div>
													<div class="col-md-1">

														<div class="toggle-button">
															<span></span>
														</div>
													</div>


												</div>

												<div class="row">
													<div class="col-md-6" style="padding-top: 1%;">

														<label style="font-weight: 100;">Web Content
															Filter</label>

													</div>
													<div class="col-md-1">

														<div class="toggle-button">
															<span></span>
														</div>
													</div>


												</div>






											</div>

										</div>



									</div>

									<div class="row">
										<div class="card"
											style="background: #191a2c; width: 100%; padding: 1%;">
											<Span>Rating Options</Span>
										</div>
									</div>

									<div class="row">
										<div class="col-md-6" style="padding-top: 1%;">

											<label style="font-weight: 100;">Allow websites when
												a rating error occurs </label>

										</div>
										<div class="col-md-1">

											<div class="toggle-button">
												<span></span>
											</div>
										</div>


									</div>

									<div class="row">
										<div class="col-md-6" style="padding-top: 1%;">

											<label style="font-weight: 100;">Rate URLs by domain
												and IP Address</label>

										</div>
										<div class="col-md-1">

											<div class="toggle-button">
												<span></span>
											</div>
										</div>


									</div>
									<br>
									<div class="row pull-left" style="margin-left: 0%">
										<button class="btn" onclick=""
											style="background-color: seagreen; margin-left: 7px; width: fit-content;">
											<a href="#" style="color: #fffffd;">Apply</a>
										</button>

									</div>

								</div>
							</div>
						</div>

					</div>





					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-onaddbutton" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="nirvana-card-color modal-dialog" style="width: 100%;">
							<div class="nirvana-card-color modal-content" style="width: 135%">
								<div class="nirvana-card-color modal-header">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -68%">
										<span aria-hidden="true">&times;</span>
									</button>
									<span class="nirvana-card-color modal-title"
										id="myLargeModalLabel"
										style="margin-right: 40%; color: #e97531;">Create</span>

								</div>
								<div class="nirvana-card-color modal-body" style="width: 100%">



									<!--<form action="">-->

									<div class="row">

										<div class="col-md-12">
											<label for="URL">URL</label> <input type="text" id="URL"
												style="width: 100%" name="URL" class="form-control"
												placeholder="Enter URL">
										</div>
									</div>
									<br>
									<div class="row">
										<div class="col-md-3" style="padding-top: 1%;">

											<label>Type</label>
										</div>
										<div class="col-md-9" style="">

											<div class="toggle-btn-grp joint-toggle">
												<label onclick="" class="toggle-btn"><input
													type="radio" name="group3">Simple</label><label onclick=""
													class="toggle-btn"><input type="radio"
													name="group3">Reg.Expression</label><label onclick=""
													class="toggle-btn"><input type="radio"
													name="group3">Wildcard</label>
											</div>
										</div>

									</div>


									<div class="row">
										<div class="col-md-3" style="padding-top: 1%;">

											<label>Action</label>
										</div>
										<div class="col-md-9" style="">

											<div class="toggle-btn-grp joint-toggle">
												<label onclick="" class="toggle-btn"><input
													type="radio" name="group3">Exempt</label><label onclick=""
													class="toggle-btn"><input type="radio"
													name="group3">Block</label><label onclick=""
													class="toggle-btn"><input type="radio"
													name="group3">Allow</label><label onclick=""
													class="toggle-btn"><input type="radio"
													name="group3">Monitor</label>
											</div>
										</div>

									</div>
									<div class="row">
										<div class="col-md-3" style="padding-top: 1%;">

											<label style="font-weight: 100;">Status</label>

										</div>
										<div class="col-md-1">

											<div class="toggle-button">
												<span></span>
											</div>
										</div>


									</div>




									<br>
									<div class="row">
										<center>
											<div class="col-md-8" style="margin-left: 150%">
												<input type="submit" class="btn btn-primary m-t-10"
													id="creatsubmit" onclick="creatsubmit()" name="creatsubmit"
													value="Submit">&nbsp;&nbsp;
												<!--                             <input type="reset" class="btn btn-primary m-t-10" id="cancel-btn" name="cancel-btn" value="Cancel"> -->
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


	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />



	<%-- 	<script
		src="<%=request.getContextPath()%>/static/assets/js/playbook.js"></script> --%>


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
	<script
		src="<%=request.getContextPath()%>/static/assets/js/webfilter.js"></script>
	<!-- End plugin js for this page -->
	<!-- inject:js -->
	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>


	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>

	<script
		src="https://cdnjs.cloudflare.com/ajax/libs/jstree/3.2.1/jstree.min.js"></script>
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
</body>
</html>