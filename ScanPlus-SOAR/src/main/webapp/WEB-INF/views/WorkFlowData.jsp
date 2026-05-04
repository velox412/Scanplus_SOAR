<%@ page contentType="text/html; charset=UTF-8"%>

<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SOAR</title>
<!-- plugins:css -->


<!-- endinject -->
<!-- Plugin css for this page -->

<!-- End plugin css for this page -->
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
<!-- Daterange picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.css">
<!-- Date Picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css">
<!-- Date Time Picker -->
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.css">
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.min.css"
	rel="stylesheet" />
<!-- <link
	href="http://ajax.googleapis.com/ajax/libs/jqueryui/1.8.16/themes/ui-lightness/jquery-ui.css"
	rel="stylesheet" type="text/css" /> -->

<link
	href="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.css"
	rel="stylesheet" />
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
::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 8px;
	background-color: #454d55;
}

.highcharts-background {
	fill: #5c93b300 !important;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

.table-striped tbody tr:nth-of-type(odd) {
	background-color: white;
}

.ui-widget-content {
	border: 1px solid #aaaaaa;
	background: #343a40;
	color: #ffffff;
	font-size: small;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

::-webkit-scrollbar-thumb {
	border-radius: 8px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #63676b;
}

.sub1 {
	margin-left: 10%;
}

.sub2 {
	border-color: transparent;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

::-webkit-scrollbar {
	width: 8px;
	height: 5px;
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

.highcharts-figure, .highcharts-data-table table {
	min-width: 320px;
	max-width: 800px;
	margin: 1em auto;
}

.highcharts-data-table table {
	font-family: Verdana, sans-serif;
	border-collapse: collapse;
	border: 1px solid #ebebeb;
	margin: 10px auto;
	text-align: center;
	width: 100%;
	max-width: 500px;
}

.highcharts-data-table caption {
	padding: 1em 0;
	font-size: 1.2em;
	color: #555;
}

.highcharts-data-table th {
	font-weight: 600;
	padding: 0.5em;
}

.highcharts-data-table td, .highcharts-data-table th,
	.highcharts-data-table caption {
	padding: 0.5em;
}

.highcharts-data-table thead tr, .highcharts-data-table tr:nth-child(even)
	{
	background: #f8f8f8;
}

.highcharts-data-table tr:hover {
	background: #f1f7ff;
}

.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.dataTables_scrollBody::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #454d55;
}

.dataTables_filter {
	margin-left: -24%;
}

#Table4_filter {
	margin-left: -65%;
}

.focusedRow {
	font-weight: bold;
	text-shadow: 1px 1px 0px #EEE;
	color: #111;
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
	font-size: 14px;
}

td.details-control {
	/* 		url('https://datatables.net/examples/resources/details_open.png') */
	background:
		url('<%=request.getContextPath()%>/static/img/details_open.png')
		no-repeat center center;
	cursor: pointer;
}

tr.shown td:first-child {
	background:
		/* 		url('https://datatables.net/examples/resources/details_close.png') */
		url('<%=request.getContextPath()%>/static/img/details_close.png')
		no-repeat center center;
	cursor: pointer;
}

tr.details td.details-control {
	background:
		/* 		url('https://datatables.net/examples/resources/details_close.png') */
		url('<%=request.getContextPath()%>/static/img/details_close.png')
		no-repeat center center;
	cursor: pointer;
}
  #Table1_filter input[type="search"] {
        height: 25px; 
        /* Adjust the width to your desired size */
    }
/*  th, td {  */
/*  	white-space: nowrap;  */
/*  }  */
/* div.dataTables_wrapper { */
/* 	width: 1000px; */
/* 	/* 	margin: 0 auto; */
* /
	/* } */                                             
	                                                                
	                                                                

.container {
	margin-top: 15px; . details-row { td { padding : 0;
	margin: 0;
	*/
	*/
}

}
}
/* .highcharts-background { */
/* 	background: linear-gradient(45deg, #2196F3, #918282); */
/* } */
.highcharts-grid-line {
	fill: none;
	stroke: black;
}

#Listing_file_count td {
	white-space: normal;
	word-wrap: break-word;
}

#Listing_score_count td {
	white-space: normal;
	word-wrap: break-word;
}

select {
	border: none;
	background: transparent;
	/*background-color: blue;*/
	-webkit-appearance: none;
	-moz-appearance: none;
	appearance: none;
	width: 180px;
	height: 34px;
	padding-top: 0px;
	background-size: 20px;
	color: #ffffff;
	font-size: 30px;
}

select option {
	color: #424146;
	background: #ffffff;
}
</style>
<style type="text/css">
.box::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #191c24;
}

.box::-webkit-scrollbar {
	width: 12px;
	background-color: #191c24;
}

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5% !important;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
}

.box::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #2A3038;
}

.btn-default {
	color: #333;
	background-color: #4C4C4C;
	border-color: none;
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
	box-shadow: 0 1px 3px rgb(0 0 0/ 86%), 0 1px 2px rgb(0 0 0/ 80%)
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

.searchBAr-color {
	background-color: #13152a !important;
	color: white;
	border-block-end-color: grey;
	border-block-start-color: grey;
	border-left-color: grey;
	border-right-color: grey;
}

.table-hover tbody tr:hover td {
	background: #414564;
	color: white;
	/*  opacity: 1; */
}

.border-right_m {
	border-right: 2px solid #fdfdfd52 !important;
}

::placeholder { /* Chrome, Firefox, Opera, Safari 10.1+ */
	color: white;
}

table.dataTable tbody>tr.selected, table.dataTable tbody>tr>.selected {
	background-color: #414564;
}

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
}
/* Apply word wrapping to table cells */
#File td {
	white-space: normal;
}

.nirvana_content-bg-color {
	background-color: #1e1e2f !important /* #1e1e2f */
}

.nirvana-card-color {
	background-color: #13152a !important
}

.border-left-su {
	border-left: 2px solid rgba(255, 255, 255, 0.21) !important;
}

.border-bottom-su {
	border-bottom: 2px solid rgba(255, 255, 255, 0.21) !important;
}

#Listing_file_count {
	width: 100%;
	table-layout: fixed;
}

#Listing_file_count thead th {
	position: sticky;
	top: 0;
	background-color: #f5f5f5;
}

#File td {
	white-space: normal;
}

#online th {
	width: auto; /* Adjust the width as needed */
	white-space: normal;
}

table.dataTable thead th {
	border-bottom: 1px solid #fffdfd47;
	font-size: 14px;
}

table.dataTable tboady td {
	border-bottom: 1px solid #fffdfd47;
	font-size: 12px;
}
</style>
<!-- endinject -->

<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
</head>
<body class="dark-mode">
	<div class="container-scroller">
		<!-- partial:partials/_sidebar.jsp -->
		<%-- 		<jsp:include page="/WEB-INF/views/SoarSidebar.jsp" /> --%>
		<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
		<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">


			<!-- partial -->
			<div class="main-panel" style="width: 100%;">
				<div style="width: 100%; margin-left: 2%; margin-top: 3%;">
					<br> <br>






					<!-- 	style="background-color: #343a40a1;"			 -->
					<div class="row" style="width: 103%;">
						<div class="row " style="margin-bottom: 21px; margin-top: -3%">

<!-- 							<div class="col-md-4" style="height: 299px;"> -->

								<!-- top 10 threads -->

<!-- 								<div class="nirvana-card-color card"> -->
<!-- 									<div class="card-block"> -->
										<br>
										<h4 class="card-title">
											


											Top 10 Threats
										</h4>
<!-- 										<div class="card-text" id="topthreatscardbody"> -->
											<canvas id="pieChartevent"></canvas>


<!-- 										</div> -->
<!-- 										<div class="card-text" id="topthreatscardbody66" -->
<!-- 											style="display: none; min-height: 164px;"> -->
<!-- 											<center style="margin-top: 24%;"> -->
<!-- 												<span id="pieChartevent66"></span> -->
<!-- 											</center> -->

<!-- 										</div> -->
										<!-- 											<div class="card-text" style="display: none; padding: 3%;" -->
										<!-- 												id="topthreatscardbody2"> -->
										<!-- 												<div class="example customeTable" -->
										<!-- 													id="legendTableeventunique" -->
										<!-- 													style="max-height: 218px; overflow: auto; min-height: 218px;"></div> -->
										<!-- 											</div> -->
<!-- 									</div> -->
									<div class="nirvana-card-color card-footer"
										id="topthreatscardfooter">
										<div class="example customeTable" id="legendTableevent_threat"
											style="max-height: 68px; overflow: auto;"></div>
									</div>
<!-- 								</div> -->

<!-- 							</div> -->


						</div>

					</div>

					<br> <br>












				</div>



				<%-- 				<jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>

				<jsp:include page="/WEB-INF/views/alertsFooter.jsp" />
			</div>

		</div>



		<%-- 	</div><jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>
		<script
			src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
		<script
			src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
		<script
			src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>
		<script
			src="<%=request.getContextPath()%>/static/assets/js/QueryBuilder.js"></script>




		<%-- 	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script> --%>
		<script
			src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
		<!-- Datepickeer -->
		<script
			src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
		<!-- datepicker -->
		<script
			src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>


		<!-- 	<script src="https://code.highcharts.com/highcharts.js"></script> -->
		<!-- <script src="https://code.highcharts.com/modules/exporting.js"></script> -->
		<!-- <script src="https://code.highcharts.com/modules/export-data.js"></script> -->
		<!-- <script src="https://code.highcharts.com/modules/accessibility.js"></script> -->


		<!-- <script src="https://code.highcharts.com/highcharts.js"></script> -->
		<script src="<%=request.getContextPath()%>/resources/highcharts.js"></script>

		<script
			src="<%=request.getContextPath()%>/static/assets/js/Workflow.js"></script>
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
		<%-- <script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script> --%>
		<%-- <script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script> --%>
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
			src="<%=request.getContextPath()%>/resources/Listing/dataTables.select.min.js"></script>
		<script
			src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
		<script type="text/javascript"
			src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
		<script
			src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
		<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
		<!-- 	<script -->
		<%-- 		src="<%=request.getContextPath()%>/static/assets/js/observedAttackTechniquesDashboard.js"></script> --%>
		<script
			src="<%=request.getContextPath()%>/static/assets/js/EDRDashboard.js"></script>
		<!-- 	<script -->
		<%-- 		src="<%=request.getContextPath()%>/resources/Listing/highcharts.js"></script> --%>
		<!-- 	<script -->
		<%-- 		src="<%=request.getContextPath()%>/static/assets/js/File_Monitoring.js"></script> --%>
		<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
		<!-- <script type="text/javascript">
		window.onload = function() {
			alert("windows onload")
			//alert('ok')
			var html = '<font style="font-size: 16px"> Admin Panel</font>';
			 document.getElementById("b1").innerHTML = html;
		}
		
		</script> -->
		<!-- <script>
function getPaging(str) {
	alert(str)
  $("#loading-content").load("dataSearch.php?"+str, hideLoader);
}
</script> -->
		<!-- <script>
		$(document).ready(
				function() {
alert("document.ready")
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
		$("#category").multiselect({
			maxHeight : 200,
			enableCaseInsensitiveFiltering : true,
			buttonWidth : '200px',
		});
	</script> -->
</body>
</html>