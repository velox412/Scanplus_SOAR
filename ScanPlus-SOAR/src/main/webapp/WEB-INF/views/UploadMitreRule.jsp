<%@ page language="java" contentType="text/html; charset=ISO-8859-1"
	pageEncoding="ISO-8859-1"%>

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
<!-- endinject -->
<!-- Plugin css for this page -->
<!-- Bootstrap 3.3.7 -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">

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
.card-header:first-child {

     border-bottom: 2px solid #6c757d; 
 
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


h2.swal2-modal .swal2-title {
	color: #000000;
}

.swal2-modal .swal2-content {
	color: #000000;
}
</style>
<style type="text/css">
label:not(.form-check-label):not(.custom-file-label) {
	font-size: 0.75rem !important;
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
<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="content-wrapper" style="margin-left:35%">

					<div class="row">
						<div class="col-md-5 " style=" width: 100%">
							<div class="card">

								<div class="card-header">
									<center>
										<h3 class="card-title">Upload Mitre
													Rule</h3>
									</center>
								</div>


								<div class="card-body">
									
									<div class="row">
										<div class="col-md-10">
											<c:url var="insertdatamitre" value="/admin/insertdatamitre" />
											<form:form method="POST" action="${insertdatamitre}"
												modelAttribute="engg_datamitre" class="form-horizontal"
												enctype="multipart/form-data">


												<div id="error" style="color: red;">
													<s:fielderror fieldName="upload" theme="simple">
													</s:fielderror>
												</div>

												<div style="margin-top: 15px;" class="col-md-6">
													<label for="user">Select File (.XLSX) </label> <input
														type="file" name="myFile" style="width: 280px;"
														tabindex="1" id="myFile" class="form-control"
														data-toogle="tooltip">
												</div>
										</div>
										<div
											style="width: 300px; color: red; margin-left: 5%; padding-top: 3%;font-size:0.75rem"">
											Note:Please make sure all columns are filled properly there
											must not be any space between data.</div>
										<div style="margin-top: 15px;" class="col-md-12">
											<center>
												<input type="submit" tabindex="5" onclick="return valid()"
													class="btn btn-primary m-t-10" tabindex="2"
													id="submit-btn123" name="submit" value="Submit"> <input
													type="reset" tabindex="6" class="btn btn-primary m-t-10"
													tabindex="3" id="resetbtn" name="reset" value="Reset"
													onclick="reload()">
											</center>
										</div>
										</form:form>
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


	<script src="<%=request.getContextPath()%>/static/assets/js/addrule.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->

	<!-- endinject -->
	<!-- Plugin js for this page -->
		<script src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>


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
	<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
	<script type="text/javascript">
		window.onload = function() {
			//	alert($('#myFile').val()==="")

			var html = '<font style="font-size: 13px"> Admin Panel</font>';
			document.getElementById("b1").innerHTML = html;

			var callToolTip3 = function(fieldName, status) {
				if (fieldName === "myFile") {
					var errorMessage = "<span>Please Select File<span>";
				}
				$("#" + fieldName).tooltip({
					trigger : 'manual',
					placement : 'top',
					title : errorMessage,
					animation : true,
					delay : 1000,
					html : true
				});

				if (status === "show") {

					$("#" + fieldName).tooltip('show');

				} else {
					$("#" + fieldName).tooltip('hide');
				}
			};
			var addNodeCheck = function() {
				//alert('ok')
				indexError = 0;

				if ($('#myFile').val() === "") {
					callToolTip3('myFile', 'show');
					if (indexError === 0) {

					}
					indexError = indexError + 1;
				}
				if (indexError > 0) {
					return false;

				} else {

					return true;
				}
			};
			$("#submit-btn123").click(function() {

				if (!addNodeCheck()) {
					event.preventDefault();

				} else if (addNodeCheck()) {
					// alert("inside else")
					// addRule();
				}

			}).show();
			$("#resetbtn").click(function() {
				//alert('ghgfh')
				$('#myFile').val("");
				callToolTip3('myFile', 'hide');
			}).show();
		}
	</script>


</body>
</html>