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
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<!-- inject:css -->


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
.card-header:first-child {

     border-bottom: 2px solid #6c757d; 
 
 } 
.form-group
{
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
/* .card-title { */

/*     float: none !important; */
/*    text-align: center !important; */
   
/*    color: #fff !important; */

/* /*     margin-bottom: 8% !important; */ */
/* } */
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
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<%
	String insCount = " ";
String updcount = " ";
String Fail = " ";
String delete = "";
//  String values=request.getParameter("values");
// System.out.println("JSP pe values" + values);
if (request.getAttribute("inscount") != null) {
	insCount = request.getAttribute("inscount").toString();
	System.out.println("Dupicate Count " + insCount);
}
if (request.getAttribute("updatecount") != null) {
	updcount = request.getAttribute("updatecount").toString();
	System.out.println("Success Count " + updcount);
}
if (request.getAttribute("Faildcount") != null) {
	Fail = request.getAttribute("Faildcount").toString();
	System.out.println("Fail Count Count " + Fail);
}
if (request.getAttribute("Deletecount") != null) {
	delete = request.getAttribute("Deletecount").toString();
	System.out.println("Fail Count Count " + delete);
}
%>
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
						<div class="col-md-5 " style="width: 100%">
							<div class="card">
								<div class="card-body">

									<div class="row">


										<div class="col-md-2"></div>
										<div class="col-md-8">
											<div class="sparkline11-list shadow-reset mg-t-30">
												<!-- 														<div class="sparkline11-hd"> -->
												<!-- 															<div class="main-sparkline11-hd"> -->
												<!-- 																<h2>Upload Details</h2> -->

												<!-- 															</div> -->
												<!-- 														</div> -->
<!-- 												<div class="card-header"> -->
<%-- 													<center> --%>
<!-- 														<h3 class="card-title">Upload Details</h3> -->
<%-- 													</center> --%>
<!-- 												</div> -->
												<c:url var="insertenggdata" value="" />
												<form:form method="POST" modelAttribute="engg_data"
													class="form-horizontal" enctype="multipart/form-data">


													<div class="sparkline11-graph">

														<div class="input-knob-dial-wrap">

															<div class="col-12 ">
<!-- 																<br> -->

																<center>
																	<h5 style="color: #fff">
																		Uploaded Successfully																	</h5>
																</center>
																<br>
																<center>
																	<table class="form-group">
																		<tr>
																			<td><b>Inserted Records = <%=insCount%></b></td>
																		</tr>
																		<tr>
																			<td><b>Updated Records = <%=updcount%></b></td>
																		</tr>
																		<tr>
																			<td><b>Deleted Records = <%=delete%></b></td>
																		</tr>
																		<tr>
																			<td><b>Failed To Insert Records = <%=Fail%></b>
																			</td>
																		</tr>
																		<tr>
																			<td><b>Failed Record Details:</b> <a
																				href="<c:url value='/admin/download'/>"><img
																					style="width: 80px;"
																					src="<%=request.getContextPath()%>/static/img/download.jpg"
																					alt="" /></a></td>
																		</tr>
																	</table>
																</center>
																<a></center> <br> <br> <%--                         <center><button class="btn btn-primary" type="button" id="back">Back</button></center> --%>
																	<br> <br>
															</div>
														</div>




														<!-- 								<button type="submit" id="submit-branch" -->
														<!-- 									> -->
														<!-- 									<i class="fa fa-dot-circle-o"></i> Submit -->
														<!-- 								</button> -->
														<!-- 								<button type="reset" id="reset-form" -->
														<!-- 									> -->
														<!-- 									<i class="fa fa-ban"></i> Reset -->
														<!-- 								</button> -->
													</div>

												</form:form>

											</div>
											<c:if test="${add != null}">
												<div class="col-sm-4"></div>
												<div class="col-sm-4">
													<div
														class="alert  alert-success alert-dismissible fade show"
														role="alert">
														<span class="badge badge-pill badge-success">Success</span>
														Customer Successfully added
														<button type="button" class="close" data-dismiss="alert"
															aria-label="Close">
															<span aria-hidden="true">&times;</span>
														</button>
													</div>
												</div>
												<div class="col-sm-4"></div>
											</c:if>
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
			var html = '<font style="font-size: 13px"> Admin Panel</font>';
			document.getElementById("b1").innerHTML = html;

		}
	</script>
</body>
</html>