<%@ page contentType="text/html; charset=UTF-8"%>

<%@ page isELIgnored="false"%>

<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SOAR</title>

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.css">



<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.css"
	rel="stylesheet" type="text/css">
<!-- Font Awesome Icons -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap-timepicker.min.css"
	type="text/css" />

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
	rel="stylesheet" type="text/css">
<!-- Date Picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css">
<!-- Date Time Picker -->
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.css">
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.min.css">

<!-- Daterange picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.css">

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
.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}

.dt-buttons {
	float: left;
	margin-right: 10px;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
}
</style>
<style type="text/css">

/*  td { word-wrap: break-word;max-width:2000px; }              */
</style>
<style type="text/css">
.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5% !important;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*      font-weight: 600 !important;  */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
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

table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

td.details-control {
	background:
		/* url('https://datatables.net/examples/resources/details_open.png') */
		no-repeat center center;
	cursor: pointer;
}

tr.details td.details-control {
	background:
		/* url('https://datatables.net/examples/resources/details_close.png') */
		no-repeat center center;
}

tr.shown td:first-child {
	background:
		/* url('https://datatables.net/examples/resources/details_close.png') */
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
.details-container {
	width: 40%;
}
/* .details-container { */
/* 	width: 100%; */
/* 	height: 100%; */
/* /* 	background-color: #FFF; */
*
/
/* 	padding-top: 5px; */
/* } */
/* .details-table { */
/* 	width: 100%; */
/* 	background-color: #FFF; */
/* 	margin: 5px; */
/* } */
/* .title { */
/* 	font-weight: bold; */
/* } */
/* .iconSettings { */
/* 	margin-top: 5px; */
/* 	margin-bottom: 10px; */
/* 	font-size: 12px; */
/* 	position: relative; */
/* 	top: 1px; */
/* 	display: inline-block; */
/* 	font-family: 'Glyphicons Halflings'; */
/* 	font-style: normal; */
/* 	font-weight: 400; */
/* 	line-height: 1; */
/* 	-webkit-font-smoothing: antialiased; */
/* } */
/*  td.details-control {  */
/* width:40%; */
/*  } */
/* } */
/* tr.shown td.details-control { &:before { @extend .iconSettings; */
/* 	content: '\2212'; */
/* } */
/* } */
</style>
<style type="text/css">
/* table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child, */
/* 	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child */
/* 	{ */
/* 	border-right-width: 1px !important; */
/* } */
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
	border-right: 1px solid #a1a3a9 !important;;
}

.nirvana-content-bg-color {
	background-color: #1e1e2f !important;
}

.nirvana-stick-to-top {
	/* border-top: 2px solid #3365f1 !important; */
	padding: 0px 0.75rem !important;
}

#alert_data_div .card:hover {
	/* transform: scale(1.01) translateY(-20px);
	box-shadow: 0 10px 20px rgba(0, 0, 0, .12), 0 4px 8px rgba(0, 0, 0, .06);
	transition: 0.5s; */
	transform: scale(1.01) translateY(-20px);
	box-shadow: 0 10px 20px rgba(0, 0, 0, .12), 0 4px 8px rgba(0, 0, 0, .06);
	transition: 0.5s;
}

.dark-mode .nav-tabs .nav-link {
	background-color: #00000000;
	border-color: #56606a #56606a transparent #56606a;
	color: #fff;
}

.dark-mode .nav-tabs .nav-link.active {
	background-color: #343a40;
	border-color: #56606a #56606a transparent #56606a;
	color: #fff;
}

.border-right {
	border-right: 1px solid #a1a3a9 !important;
}

table {
	margin: 0 auto;
	width: 100%;
	clear: both;
	border-collapse: collapse;
	table-layout: fixed;
	word-wrap: break-word;
}

.highcharts-background {
	fill: #13152a;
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

.swal2-modal .swal2-input {
	height: 69px;
	padding: 0 12px;
	background-color: #2b2f41;
	color: white;
}

.swal2-modal {
	min-height: 315px;
	-webkit-align-items: center;
	align-items: center;
	-webkit-justify-content: center;
	justify-content: center;
	-webkit-flex-direction: column;
	flex-direction: column;
	border-radius: 10px;
	height: 60%;
}

.swal2-modal .swal2-input {
	height: 69px;
	padding: 0 12px;
	background-color: #2b2f41;
	color: white;
}

.hidden {
	display: none;
}

.visuallyhidden {
	opacity: 0;
}

.col-md-3 {
	transition: all 0.6s linear;
}

.bg-success, .swal2-modal .swal2-buttonswrapper .swal2-styled.swal2-confirm
	{
	background-color: #54c062b5 !important;
}


/* Date:- 09-jun-2023 */
#container1 .highcharts-background {
    fill: #121529;
}

#container1,#container2 .highcharts-background {
    fill: #121529;
}

#container3 .highcharts-background {
    fill: #121529;
}
#aadabar .highcharts-background {
    fill: #121529;
}

#twad1 .highcharts-background {
    fill: #121529;
}

#twad2 .highcharts-background {
    fill: #121529;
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
<body class="dark-mode">
	<div class="container-scroller" style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
<%-- 		<jsp:include page="/WEB-INF/views/SoarSidebar.jsp" /> --%>

		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<!-- partial:partials/_navbar.jsp -->
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
			
			<div class="main-panel"  style="margin-right: 16%;">
				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: 10%;">

					<div class="nirvana-card-color card-footer">
						<div class="row">
							<input type="hidden" name="srhidden" id="srhidden" /> <input
								type="hidden" name="iphidden" id="iphidden" /> <input
								type="hidden" name="ip_addresshidden1" id="ip_addresshidden1" />

							<div class="col-sm-3 col-6">

								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">AUTOMATION PERFORMED</span>
										<span class="pull-left" style="font-weight: bold;"> THIS YEAR</span>
									</div><br>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="ThreatCountSpan"
												style="font-weight: bold; font-size: 45px;">35</span>
										</div>

									</div>
								</div>
							</div>
							
							<div class="col-sm-3 col-6">

								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">HOURS SAVED THIS YEAR</span>
									</div><br>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="ThreatCountSpan"
												style="font-weight: bold; font-size: 45px;">7172:40</span>
										</div>

									</div>
								</div>
							</div>
							
							<div class="col-sm-3 col-6">

								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">COST SAVING THIS YEAR</span>
									</div><br>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="ThreatCountSpan"
												style="font-weight: bold; font-size: 45px;">399,936 </span>
										</div>

									</div>
								</div>
							</div>
							
							<div class="col-sm-3 col-6">

								<div class="description-block">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">RECORD
											CREATED THIS YEAR</span>
									</div><br>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="ThreatCountSpan"
												style="font-weight: bold; font-size: 45px;">5,955</span>
										</div>

									</div>
								</div>
							</div>
							

						</div>
					</div><br>

					<div class="row">
						<div class="col-md-4">
							<figure class="highcharts-figure">
								<div id="container1"></div>


							</figure>
						</div>
						<div class="col-md-4" style="background-color: #121529;">


							<div style="height: 35%; width: 35%; position: absolute;">
								<div id="container2"></div>
							</div>

							<div style="position: absolute; left: 53%; top: 45%;">
								<div class="row">
									<span style="font-size: 30px;">4596</span><br> <span
										style="font-size: 10px;">total sum</span>
								</div>
								<div class="row">
									<div class="col-md-6" style="border-left: 2px solid #334eff;">
										<span style="">4107</span><br> <span
											style="font-size: 10px;">Fully Automated </span>
									</div>
									<div class="col-md-6" style="border-left: 2px solid red;">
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

					<br>

<!-- 					<div class="row"> -->
					
<!-- 						<div class="col-md-4"> -->
<!-- 								<div class="row"> -->
<!-- 								<span style="font-weight: bolder;margin-left: 12px;margin-right: 30px;padding-bottom: 17px;" -->
<!-- 								class="col text-center  nirvana-card-color">MTTR in minutes</span> -->
<!-- 							</div> -->
<!-- 							<div class="col-md-4"> -->
							
<!-- 							<div class="row" style="margin-right: -253%"> -->
<!-- 								<div class="col-md-4" -->
<!-- 									style="padding-right: 4px; padding-left: 0;"> -->
<!-- 									<div class="card" -->
<!-- 										style="height: 120px; background: #121529; justify-content: center; padding: 10%;"> -->
<!-- 										<span>Network Alert</span> -->
<!-- 										<div id="tests" style="font-size: 25px; font-weight: bolder;">68.57</div> -->
										
<!-- 									</div> -->
<!-- 								</div> -->
<!-- 								<div class="col-md-4" -->
<!-- 									style="padding-right: 4px; padding-left: 0;"> -->
<!-- 									<div class="card" -->
<!-- 										style="height: 120px; background: #121529; justify-content: center; padding: 10%;"> -->
<!-- 										<span>Phishing Alert</span> -->
<!-- 										<div id="tests1" style="font-size: 25px; font-weight: bolder;">56.89</div> -->
										
<!-- 									</div> -->
<!-- 								</div> -->
<!-- 								<div class="col-md-4" -->
<!-- 									style="padding-right: 4px; padding-left: 0;"> -->
<!-- 									<div class="card" -->
<!-- 										style="height: 120px; background: #121529; justify-content: center; padding: 10%;"> -->
<!-- 										<span>UEBA Alert</span> -->
<!-- 										<div id="tests2" style="font-size: 25px; font-weight: bolder;">89.45</div> -->
										
<!-- 									</div> -->
<!-- 								</div> -->


<!-- 							</div> -->
<!-- 						</div> -->
<!-- 						</div>	 -->
						
<!-- 					</div> -->
<!-- 					<br>   -->
					
					
					
					
					<div class="nirvana-card-color card-footer">
						<div class="row">
							<input type="hidden" name="srhidden" id="srhidden" /> <input
								type="hidden" name="iphidden" id="iphidden" /> <input
								type="hidden" name="ip_addresshidden1" id="ip_addresshidden1" />

							<div class="col-sm-4 col-6">

								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">Network Alert</span>
										
									</div><br>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="ThreatCountSpan"
												style="font-weight: bold; font-size: 45px;">68.57</span>
										</div>

									</div>
								</div>
							</div>
							
							<div class="col-sm-4 col-6">

								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">Phishing Alert</span>
									</div><br>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="ThreatCountSpan"
												style="font-weight: bold; font-size: 45px;">56.89</span>
										</div>

									</div>
								</div>
							</div>
							
							<div class="col-sm-4 col-6">

								<div class="description-block ">
									<div class="row">
										<span class="pull-left" style="font-weight: bold;">UEBA Alert</span>
									</div><br>

									<div class="row">
										<div class="col-sm-6" style="padding: 0%;">
											<span class="pull-left" id="ThreatCountSpan"
												style="font-weight: bold; font-size: 45px;">89.45</span>
										</div>

									</div>
								</div>
							</div>
							
						</div>
					</div><br>
					

					
					
					<div class="row">											
						<div class="col-md-4">

							<figure class="highcharts-figure">
										<div id="aadabar"></div>
									</figure>
							
						</div>

						<div class="col-md-4">
							<figure class="highcharts-figure">
										<div id="twad1"></div>
									</figure>

							<div id="aadabar"></div>
						</div>


						<div class="col-md-4">
									<figure class="highcharts-figure">
										<div id="twad2"></div>
									</figure>
	
						</div>
					</div>


				</div>




















			</div>
			
		
				
			
				
		

			</div>
		</div>
	
	

	
	
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />


	<script
		src="<%=request.getContextPath()%>/static/assets/js/ManagementDashboard.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>




	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<!-- datepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap-timepicker1.js"></script>


	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/highcharts.js"></script>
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
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.select.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.js"></script>
	<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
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