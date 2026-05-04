<%@ page contentType="text/html; charset=UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SIEM</title>
<%--<link rel="stylesheet" href="<%=request.getContextPath()%>/static/assets/css/font-awesome.min.css"> --%>
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">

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
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/flags32.css">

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
<!-- <link rel="stylesheet"
	href="http://code.jquery.com/ui/1.12.1/themes/smoothness/jquery-ui.css"> -->

<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">
.highcharts-button-box {
	display: none;
}
/*  td { word-wrap: break-word;max-width:2000px; }              */
</style>
<style type="text/css">
.ui-widget-content {
	border: 1px solid #aaaaaa;
	background: #343a40;
	color: #ffffff;
	font-size: small;
}

.dt-buttons {
	float: left;
	margin-right: 10px;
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
/* div.dataTables_wrapper div.dataTables_paginate { */
/* 	margin-left: 20%; */
/* 	margin-top: 3%; */
/* } */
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

.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.dataTables_scrollBody::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #454d55;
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
	font-size: 12px;
}

td.details-control {
	background: url('<%=request.getContextPath()%>/static/img/1.png')
		no-repeat center center;
	cursor: pointer;
}

tr.shown td:first-child {
	background: url('<%=request.getContextPath()%>/static/img/2.png')
		no-repeat center center;
}

tr.details td.details-control {
	background: url('<%=request.getContextPath()%>/static/img/2.png')
		no-repeat center center;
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
.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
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

.disable-div22 {
	color: #fff;
	opacity: 0.4;
	pointer-events: none;
	cursor: not-allowed;
}
</style>
<!-- endinject -->

<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
</head>
<body class="dark-mode" style="overflow: auto">
	<div class="container-scroller" style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->

		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<!-- partial:partials/_navbar.jsp -->
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: -9%;">

					<div class="nirvana-card-color card-footer">
						<div class="row">
							<input type="hidden" name="srhidden" id="srhidden" /> <input
								type="hidden" name="iphidden" id="iphidden" /> <input
								type="hidden" name="ip_addresshidden1" id="ip_addresshidden1" />

							<div class="col-sm-3 col-6">

								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left"
											style="font-weight: bold; font-size: 50px;" id="automatic">332,467</span>
									</div>
									<div class="row">
										<span class="pull-left" id=""
											style="font-size: 9px; color: #9b9b9bd9;">AUTOMATION
											PERFORMED</span> <span class="pull-left" id=""
											style="font-size: 9px; color: #9b9b9bd9;">THIS YEAR </span>
									</div>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="ThreatCountSpan"
												style="font-weight: bold; font-size: 50px;"></span>
											<!-- 												<i -->
											<!-- 												class="fa fa-spinner fa-spin" id="headerspinner" -->
											<!-- 												style="font-size: 24px"></i> -->
										</div>
										<!-- 										<div class="col-sm-2" style="padding: 0%;"> -->
										<!-- 											<span class="pull-left" id="levelthreatCountspan" style="display: none;"></span><br> -->
										<!-- 											<span id="levelthreatcountspan1" class="pull-left" -->
										<!-- 												style="color: red;display: none;"></span> -->

										<!-- 										</div> -->

									</div>
								</div>
							</div>
							<div class="col-sm-3 col-6">

								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left"
											style="font-weight: bold; font-size: 50px;">7171:11</span>
									</div>
									<div class="row">
										<span class="pull-left" id=""
											style="font-size: 9px; color: #9b9b9bd9;">HOURS SAVED
										</span> <span class="pull-left" id=""
											style="font-size: 9px; color: #9b9b9bd9;">THIS YEAR </span>
									</div>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="sourceCountSpan"
												style="font-weight: bold; font-size: 50px;"></span>
											<!-- 												<i class="fa fa-spinner fa-spin" id="headerspinner6" -->
											<!-- 												style="font-size: 24px"></i> -->

										</div>
										<div class="col-sm-2" style="padding: 0%;">
											<span class="pull-left" id="levelsourceCountspan"
												style="display: none;"></span><br> <span
												id="levelsourcecountspan1" class="pull-left"
												style="color: red; display: none;"></span>

										</div>

									</div>
								</div>
							</div>
							<div class="col-sm-3 col-6">
								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left"
											style="font-weight: bold; font-size: 50px;">399,936 </span>
									</div>
									<div class="row">
										<span class="pull-left" id=""
											style="font-size: 9px; color: #9b9b9bd9;">COST SAVING
										</span> <span class="pull-left" id=""
											style="font-size: 9px; color: #9b9b9bd9;">THIS YEAR </span>
									</div>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="objectcountspan"
												style="font-weight: bold; font-size: 50px;"></span>
											<!-- 												<i class="fa fa-spinner fa-spin" id="headerspinner2" -->
											<!-- 												style="font-size: 24px"></i> -->
										</div>
										<div class="col-sm-2" style="padding: 0%;">
											<span class="pull-left" id="objectcountlevelspan"
												style="display: none;"> </span><br> <span
												id="objectcountlevelspan1" class="pull-left"
												style="color: red; display: none;"></span>

										</div>

									</div>
								</div>
							</div>
							<div class="col-sm-3 col-6">

								<div class="description-block ">
									<div class="row">
										<span class="pull-left"
											style="font-weight: bold; font-size: 50px;">5,955 </span>
									</div>
									<div class="row">
										<span class="pull-left" id=""
											style="font-size: 9px; color: #9b9b9bd9;">RECORD
											CREATED </span> <span class="pull-left" id=""
											style="font-size: 9px; color: #9b9b9bd9;">THIS YEAR </span>
									</div>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="TargetCountSpan"
												style="font-weight: bold; font-size: 50px;"></span>
											<!-- 												<i class="fa fa-spinner fa-spin" id="headerspinner1" -->
											<!-- 												style="font-size: 24px"></i> -->
										</div>
										<div class="col-sm-2" style="padding: 0%;">
											<span class="pull-left" id="levelTargetCountspan"
												style="display: none;"></span><br> <span
												id="levelTargetcountspan1" class="pull-left"
												style="color: red; display: none;"></span>

										</div>

									</div>
								</div>
							</div>

						</div>
					</div>

					<div class="row">
						<div class="col-md-4">
							<figure class="highcharts-figure">
								<div id="container1"></div>


							</figure>
						</div>
						<div class="col-md-4" style="background-color: black;">


							<div style="height: 35%; width: 35%; position: absolute;">
								<div id="container2"></div>
							</div>

							<div style="position: absolute; left: 53%; top: 45%;">
								<div class="row">
									<span style="font-size: 30px;">4596</span><br> <span
										style="font-size: 10px;">total som</span>
								</div>
								<div class="row">
									<div class="col-md-6" style="border-left: 2px solid #334eff;">
										<span style="">4107</span><br> <span
											style="font-size: 10px;">Full Automated </span>
									</div>
									<div class="col-md-6" style="border-left: 2px solid #10e3d5;">
										<span style="font-size: 22px;">489</span><br> <span
											style="font-size: 10px;">Partially Automated</span>
									</div>
								</div>
								<div class="row">
									<div class="col-md-6">
										<span style="font-size: 12px;">89%</span>
									</div>
									<div class="col-md-6">
										<span style="font-size: 12px;">11%</span>
									</div>
								</div>
							</div>




						</div>
						<div class="col-md-4">
							<figure class="highcharts-figure">
								<div id="container3"></div>
	

							</figure>
						</div>

					</div>

					<br> <br>

					<div class="row">
						<div class="col-md-4">
							<div class="row" style="margin-right: -253%">
						
<!-- 								<h4 style="font-weight: bolder;">MTTR in Minutes</h4> -->
								</div>
							
							<div class="row">
								<div class="col-md-4"
									style="padding-right: 4px; padding-left: 0;">
									<div class="card"
										style="height: 282px; background: black; justify-content: center; padding: 10%;">
										<div id="tests" style="font-size: 35px; font-weight: bolder;">68.57</div>
										<span>Network Alert</span>
									</div>
								</div>
								<div class="col-md-4"
									style="padding-right: 4px; padding-left: 0;">
									<div class="card"
										style="height: 282px; background: black; justify-content: center; padding: 10%;">
										<div id="tests1" style="font-size: 35px; font-weight: bolder;">56.89</div>
										<span>Phishing Alert</span>
									</div>
								</div>
								<div class="col-md-4"
									style="padding-right: 4px; padding-left: 0;">
									<div class="card"
										style="height: 282px; background: black; justify-content: center; padding: 10%;">
										<div id="tests2" style="font-size: 35px; font-weight: bolder;">89.45</div>
										<span>UEBA Alert</span>
									</div>
								</div>


							</div>
						</div>
						<div class="col-md-4"
							style="background-color: black; height: 300px;">

							<div style="height: 25%; width: 80%; position: absolute;">
								<div id="aadabar"></div>
							</div>
						</div>




						<div class="col-md-4">
							<div class="row">
								<div class="col-md-6" style="padding-right: 0;">
									<figure class="highcharts-figure">
										<div id="twad1"></div>
									</figure>
								</div>
								<div class="col-md-6" style="padding-right: 0;">

									<figure class="highcharts-figure">
										<div id="twad2"></div>
									</figure>
								</div>

							</div>
						</div>
					</div>
				</div>
			</div>
			<!-- main-panel ends -->
		</div>
		<!-- content-wrapper ends -->
		<!-- partial:partials/_footer.jsp -->

		<!-- 					<div> -->

		<!-- 					</div> -->
		<!-- partial -->

		<!-- page-body-wrapper ends -->

	</div>




	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />


	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
	<!-- <script src="http://code.jquery.com/jquery-1.8.2.min.js"></script> -->
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>
	<%-- <script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/popper.min.js"></script> --%>
	<!-- <script src="https://code.jquery.com/jquery-3.6.0.js"></script>
	<script src="https://code.jquery.com/ui/1.13.1/jquery-ui.js"></script> -->

	<script
		src="<%=request.getContextPath()%>/static/assets/js/QueryBuilder.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/ManagementDashboard.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- 	<script src="https://code.highcharts.com/highcharts.js"></script> -->

	<%-- <script
		src="<%=request.getContextPath()%>/static/assets/js/QueryBuilder.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

	<script
		src="https://cdn.jsdelivr.net/npm/chartjs-adapter-date-fns/dist/chartjs-adapter-date-fns.bundle.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>

	<!-- inject:js -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>


	<!-- Datepickeer -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<!-- datepicker -->



	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>


	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/jszip.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min_backup.js"></script>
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
	<script
		src="<%=request.getContextPath()%>/static/fnFindCellRowIndexes.js"></script>
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
<!-- 	<script src="https://code.highcharts.com/highcharts.js"></script> -->
<script
		src="<%=request.getContextPath()%>/static/assets/js/highcharts.js"></script>
	<script src="https://code.highcharts.com/modules/exporting.js"></script>
	<script src="https://code.highcharts.com/modules/export-data.js"></script>
	<script src="https://code.highcharts.com/modules/accessibility.js"></script>

</body>
</html>