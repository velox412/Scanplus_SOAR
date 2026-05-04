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
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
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
 	min-height:37px;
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
<%-- 		<jsp:include page="/WEB-INF/views/SoarSidebar.jsp" /> --%>
		<!-- partial -->
		<div
			class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: 18%">

					<div class="row">
						<div class="col-md-5 " style="width: 100%">
							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<h3 class="nirvana-summary-title">Actionable</h3>
									</center>
								</div>


								<div class="card-block"
									style="padding-top: 6%; padding-left: 3%; padding-right: 3%;">

									<div class="row">
										<input type="hidden" name="iphidden" id="iphidden" /> <input
											type="hidden" name="branchhidden45" id="branchhidden45" />
										<div class="col-md-6">

										<div class="form-group"> 
												<label for="type">Action</label> <select id="Action"
													class="form-control"" onClick="getTypeAction(this.value)">
													<option value="">Please Select</option>
													<option value="Account Enrichment">Account Enrichment</option>
													<option value="Block Account">Block Account</option>
													<option value="Block Email">Block Email</option>
													<option value="Block File">Block File</option>
													<option value="Block Indicators">Block Indicators</option>
													<option value="Block IP">Block IP</option>
													<option value="Block URL">Block URL</option>
													<option value="Convert file hash to corresponding hashes">Convert file hash to corresponding hashes</option>
													<option value="CVE Enrichment">CVE Enrichment</option>
													<option value="Detonate File">Detonate File</option>
													<option value="Detonate URL">Detonate URL</option> 
													<option value="Domain Enrichment">Domain Enrichment</option>
													<option value="Email Address Enrichment">Email Address Enrichment</option>
													<option value="Endpoint Enrichment">Endpoint Enrichment</option>
													<option value="Entity Enrichment">Entity Enrichment</option>
													<option value="Extract Indicators From File">Extract Indicators From File</option>
													<option value="File Enrichment - File reputation">File Enrichment - File reputation</option>
													<option value="File Enrichment">File Enrichment</option>
													<option value="Get endpoint details">Get endpoint details</option>
													<option value="Get File Sample By Hash">Get File Sample By Hash</option>
													<option value="Get File Sample From Path">Get File Sample From Path</option>
													<option value="Get host forensics">Get host forensics</option> 
													<option value="Get Original Email">Get Original Email</option>
													<option value="IP Enrichment - External">IP Enrichment - External</option>
													<option value="IP Enrichment">IP Enrichment</option>
													<option value="IP Enrichment - Internal">IP Enrichment - Internal</option>
													<option value="Isolate Endpoint">Isolate Endpoint</option>
													<option value="Retrieve File from Endpoint">Retrieve File from Endpoint</option>
													<option value="Search And Delete Emails">Search And Delete Emails</option>
													<option value="Search Endpoint by CVE">Search Endpoint by CVE</option>
													<option value="Search Endpoints By Hash">Search Endpoints By Hash</option>
													<option value="Threat Hunting">Threat Hunting</option>
													<option value="Unisolate Endpoint">Unisolate Endpoint</option>
													<option value="URL Enrichment">URL Enrichment</option> 
												</select>
											</div>

										</div>

										<div class="col-md-6">
											<div class="form-group">
												<label for="Type">Type</label>
												<div class="form-group">
													<input type='text' name='Type' class='form-control'
														id='type' placeholder="Enter Response " />
												</div>
											</div>
										</div>
										
										<div class="col-md-6" id="acntenc" style="display: none"> 
											<div class="form-group">
												<label for="uname">Account Enrich</label>
												<div class="form-group">
													<input type='text' name='accountEnrichment' class='form-control'
														placeholder="Enter Account Enrichment" id='accountEnrichment'
														 />
												</div>
											</div> 
										</div> 
										
										<div class="col-md-6" id="username" style="display: none"> 
											<div class="form-group">
												<label for="uname">Username</label>
												<div class="form-group">
													<input type='text' name='uname' class='form-control'
														placeholder="Enter user Name" id='username1'
														 />
												</div>
											</div> 
										</div> 
										
<!-- 										======================================== -->
										
										
										
										<div class="col-md-6" id="email" style="display: none"> 
											<div class="form-group">
												<label for="ename">Email</label>
												<div class="form-group">
													<input type='text' name='Email' class='form-control'
														placeholder="Enter Email" id='Email'
														 />
												</div>
											</div> 
										</div> 
										
										<div class="col-md-6" id="fle" style="display: none"> 
											<div class="form-group">
												<label for="uname">Select File</label>
												<div class="form-group">
													<input type='file' name='uname' class='form-control'
														 id='file'
														 />
												</div>
											</div> 
										</div> 
										
										<div class="col-md-6" id="bip" style="display: none"> 
											<div class="form-group">
												<label for="bip">IP</label>
												<div class="form-group">
													<input type='text' name='ip' class='form-control'
														placeholder="Enter IP" id='BlockIp'
														 />
												</div>
											</div> 
										</div> 
										
										<div class="col-md-6" id="ulr" style="display: none"> 
											<div class="form-group">
												<label for="ulr">ulr</label>
												<div class="form-group">
													<input type='text' name='ulr' class='form-control'
														placeholder="Enter URL" id='URL'
														 />
												</div>
											</div> 
										</div> 
										
										<div class="col-md-6" id="hfile" style="display: none"> 
											<div class="form-group">
												<label for="hfile">file</label>
												<div class="form-group">
													<input type='file' name='fle' class='form-control'
														placeholder="Enter user Name" id='fle'
														 />
												</div>
											</div> 
										</div> 
										
										
										
										<div class="col-md-6" id="dfile" style="display: none"> 
											<div class="form-group">
												<label for="dfile">file</label>
												<div class="form-group">
													<input type='file' name='dfile' class='form-control'
														id='dfle'
														 />
												</div>
											</div> 
										</div> 
										
										
										<div class="col-md-6" id="durl" style="display: none"> 
											<div class="form-group">
												<label for="durl">URL</label>
												<div class="form-group">
													<input type='text' name='durl' class='form-control'
														placeholder="Enter url" id='Durl'
														 />
												</div>
											</div> 
										</div> 
										
										<div class="col-md-6" id="Ademail" style="display: none"> 
											<div class="form-group">
												<label for="Ademail">Email Address</label>
												<div class="form-group">
													<input type='email' name='Ademail' class='form-control'
														placeholder="Enter Email Address" id='Addemail'
														 />
												</div>
											</div> 
										</div> 
										
										<div class="col-md-6" id="efile" style="display: none"> 
											<div class="form-group">
												<label for="efile">file</label>
												<div class="form-group">
													<input type='file' name='efle' class='form-control'
														 id='efle'
														 />
												</div>
											</div> 
										</div> 
										 
										
										
										

									</div>
									
									
									
									

										</div>
					

									<div class="row" style="margin-left: 30%; margin-top: 3%;">
										<br> <br>
										<center>
											<input type="button" class="btn btn-primary m-t-10"
												id="submit-action" name="submit-action" value="Submit"
												tabindex="9"><i class="fa fa-spinner fa-spin"
												id="headerspinner" style="font-size: 24px; display: none;"></i></input>&nbsp;
											<input type="reset" class="btn btn-primary m-t-10"
												id="reset-action" name="reset-action" value="Reset"
												tabindex="10">
										</center>
									</div>
													
	</div>
													<br>



												</div>
												<div class="col-md-2"></div>
											</div>
										</div>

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

<%-- 	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>

	<script
		src="<%=request.getContextPath()%>/static/assets/js/Actionable.js"></script>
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
	<script type="text/javascript">
		// 		window.onload = function() {
		// 			$('#admin').show();
		// 			$('#report').hide();

		// 		}
	</script>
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
	<script type="text/javascript">
		// 		window.onload = function() {
		// 			var html = '<font style="font-size: 13px"> Admin Panel</font>';
		// 			document.getElementById("b1").innerHTML = html;
		// 		}
	</script>

</body>
</html>