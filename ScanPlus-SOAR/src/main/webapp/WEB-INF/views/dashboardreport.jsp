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

<!-- End plugin css for this page -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<!-- Font Awesome Icons -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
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
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.nirvana-card-color {
	background-color: #13152a !important;
	font-size: 0.95rem !important;
}

.nirvana-content-bg-color {
	background-color: #1e1e2f !important;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}
/* [class*=sidebar-dark-] { */
/*     background-color: #1b1c1d; */
/*     margin-top: 5%; */
/*         width: 210px; */
/* } */
/* .sidebar .nav { */
/* /*     overflow: hidden; */
*
/
/* /*     flex-wrap: nowrap; */



 



*
/
/* /*     flex-direction: column; */



 



*
/
/* /*     margin-bottom: 60px; */



 



*
/
/*     padding-top:20px !important; */
/* } */
/* .nav-pills { */
/*      border-bottom: none !important;  */
/* } */
/* .sidebar .nav .nav-item .nav-link{ */
/*  color:white; */
/*  } */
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
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: 15%">


					<div class="row" style="height: 100px">
						<div class="col-lg-9 grid-margin stretch-card">
							<div class="nirvana-card-color card">
								<div class="card-body">
									<h4 class="card-title">Device Event History &nbsp;<i class="fa fa-spinner fa-spin" id="headerspinner11"
										style="font-size: 24px"></i></h4>
									<canvas id="areaChart8" height=100></canvas>
									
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
		src="<%=request.getContextPath()%>/static/assets/js/geograph.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>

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
	<script type="text/javascript">
		window.onload = function() {
			var html = '<font style="font-size: 13px"> Report Panel</font>';
			document.getElementById("b1").innerHTML = html;
		}
	</script>
</body>
</html>