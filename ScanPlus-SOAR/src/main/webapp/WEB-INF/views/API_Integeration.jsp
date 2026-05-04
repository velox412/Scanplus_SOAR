<%@ page contentType="text/html; charset=UTF-8"%>

<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>API Integration</title>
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
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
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
										<h3 class="nirvana-summary-title">API Integration</h3>
									</center>
								</div>

                              
								<div class="card-block"
									style="padding-top: 6%; padding-left: 3%; padding-right: 3%;">

									<div class="row">
										<input type="hidden" name="iphidden" id="iphidden" /> <input
											type="hidden" name="branchhidden45" id="branchhidden45" />
										<div class="col-md-6">

											<div class="form-group">
												<label for="firstname">Activity Name</label>
												<div class="form-group">
													<input type='text' name='activityname' class='form-control'
														placeholder="Enter activity Name" id='activityname' >
														
												</div>
											</div>

										</div>
										<div class="col-md-6">

											<div class="form-group">
												<label for="lastname">URL</label>
												<div class="form-group">
													<input type='text' name='URL' class='form-control'
														placeholder="Enter Remote URL" id='URL' >
														
												</div>
											</div>

										</div>
									</div>									
									<div class="row">

										<div class="col-md-6">
											<div class="form-group">																						
												<label for="type">URL Type</label> <select id="urltype"
													class="form-control" onchange="getScopeType();">
													<option value="">Please Select</option>
													<option value="get">GET</option>
													<option value="post">POST</option>

												</select>
											</div>																																				
										</div>	
										
									<div class="col-md-6">
										<div class="form-group">
												<label for="firstname">User Name</label>
												<div class="form-group">
													<input type='text' name='username' class='form-control'
														placeholder="Enter User Name " id='username'>														
												</div>
											</div>
										</div>			
									</div>																																																	
									
									<div class="row">
									
									<div class="col-md-6">
											<label for="password">Password</label>&nbsp;&nbsp;&nbsp;<label
												id="label"></label>
											<div class="form-group">
												<input type="hidden" id="length">

												<div id="wrapper">
													<div class="form-group has-feedback pull-left"
														style='width: 100%;'>
														<input type='password' name='password'
															class='form-control' minlength="8" maxlength="15"
															placeholder="Enter Password" id='password'
															style='width: 100%;' onfocusout="checkPassstrength();"
															data-toogle="tooltip"> <i
															style="margin-left: 90%;" class="mdi mdi-eye"></i></input> <span
															class="nirvana-summary-value" id="note"
															style="display: none;" class="text-danger">Password
															length must be Min 8 characters & Max 15 characters. and
															must contain at least one small & one capital alphabet &
															one special character and numeric digit.</span>

													</div>
												</div>
											</div>
										</div>
																	
										<div class="col-md-6">
										<div class="form-group">
												<label for="firstname">Port</label>
												<div class="form-group">
													<input type='text' name='Port' class='form-control'
														placeholder="Enter Port No" id='Port'>														
												</div>
											</div>
										</div>
									</div>	
									<div class="row">																													
										<div class="col-md-6">
											<div class="form-group">
											<label for="firstname">Description</label>
												<div class="form-group">
													<input type='text' name='Description' class='form-control'
														placeholder="Enter Description" id='Description'>														
												</div>												
											</div>
										</div>									
																											
										<div class="col-md-6">
										<div class="form-group">
												<label for="firstname">Secret Key</label>
												<div class="form-group">
													<input type='text' name='secretkey' class='form-control'
														placeholder="Enter secret key " id='secretkey'>														
												</div>
											</div>
										</div>
								
																																						
										<div class="col-md-6">
											<div class="form-group">
											<label for="firstname">Key Value</label>
												<div class="form-group">
													<input type='text' name='keyvalue' class='form-control'
														placeholder="Enter key value" id='keyvalue'>														
												</div>												
											</div>
										</div>
									</div>
									
									<br>
									<br>
									
									<div class="row" style="margin-left: 30%; margin-top: 3%;">
										<br> <br>
										<center>
											<input type="button" class="btn btn-primary m-t-10"
												id="submit-api" name="submit-api" value="Submit"
												tabindex="9"><i class="fa fa-spinner fa-spin"
												id="headerspinner" style="font-size: 24px; display: none;"></i></input>&nbsp;
											<input type="reset" class="btn btn-primary m-t-10"
												id="reset-user" name="reset-user" value="Reset"
												tabindex="10">
										</center>
									</div>
									
									
									
						
						
													
</div>

</div>
</div>

<br><br><br><br>
					<div class="row">
                     
						<div class="col-md-10" style="width: 100%; margin-top: 27px;">
							<div class="nirvana-card-color card">

								<div class="nirvana-card-color card-header">
									<center>
										<h4 class="nirvana-summary-title" style="color: #e97531;">View
											API Integretion</h4>
									</center>
								</div>

								<div class="card-body">
									<div>
										<table class="table table-bordered table-striped"
											id="viewUserList">
																						
											<thead>
												<tr>

													<th>Activity Name</th>
													<th>URL</th>
													<th>URL Type</th>
													<th>Password</th>
													<th>Port</th>
													<th>Description</th>
													<th>Secret Key</th>
													<th>Key Value</th>
																										
												</tr>
											</thead>
										</table>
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
		src="<%=request.getContextPath()%>/static/assets/js/CreateApiIntegration.js"></script>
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
			$("#submit-api").click(
					function() {
						alert("dghggggggggggg")
				var l = window.location;
				var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
				var serviceUrl = base_url + "/admin/reqAddApiIntegretion";	
				
				$.ajax(
						{
							type : 'POST',
							url : serviceUrl,
							data : "activityname=" + $('#activityname').val()
							        + "&URL="+ $('#URL').val() 
									+ "&urltype="+ $('#urltype').val() ,

						function(data) {
							$('#headerspinner').hide();
							// alert(data)
							if (data === "success") {

								swal({
									background : '#191c24',
									title : "Insert!",
									text : "Record Inserted",
									type : "success",
									width : 300,
									 height: 200,
									 showCancelButton: !0,
									 confirmButtonClass: "btn btn-danger",
									 cancelButtonClass: "btn btn-danger m-l-10",
									confirmButtonClass : "btn btn-success",
								     confirmButtonText: "OK",
							   	}).then(
										function(data) {
											var l = window.location;
											var base_url = l.protocol + "//" + l.host + "/"
													+ l.pathname.split('/')[1];
											window.location.href = base_url + "/admin/adminapiinteg";
							  });
							}  
						}

						})
						
						});
						
						
			
			
			
			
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