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




<style type="text/css">
/* width */
.box-body::-webkit-scrollbar {
	width: 5px;
}

/* Track */
.box-body::-webkit-scrollbar-track {
	box-shadow: inset 0 0 5px #3b4046;
	border-radius: 10px;
}

/* Handle */
.box-body::-webkit-scrollbar-thumb {
	background: #3b4046;
	border-radius: 10px;
}

/* Handle on hover */
.box-body::-webkit-scrollbar-thumb:hover {
	background: #272a2e;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
	font-size: 12px;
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

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5% !important;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
}

.card-footer {
	border-top: 1px solid #343a40 !important;
	background-color: rgba(0, 0, 0, .1);
}

#responsive_width.toggled {
	margin-left: -120px;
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

/* .table-responsive { */
/*     display: table; */
/* } */
/* .dataTables_scrollBody::-webkit-scrollbar-track { */
/*     -webkit-box-shadow: inset 0 0 6px rgba(0,0,0,0.3); */
/*     background-color: #F5F5F5; */
/*     border-radius: 10px; */
/* } */

/* .dataTables_scrollBody::-webkit-scrollbar { */
/*     width: 6px; */
/*     background-color: #F5F5F5; */
/* } */

/* .dataTables_scrollBody::-webkit-scrollbar-thumb { */
/*     background-color: #777; */
/*     border-radius: 10px; */
/* } */
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}
</style>
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/dist/css/Lobibox.min.css">

<link
	href="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.css"
	rel="stylesheet" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.css">
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<!-- endinject -->
<!-- Plugin css for this page -->

<!-- End plugin css for this page -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<!-- Daterange picker -->
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.css"> --%>

<!-- Date Picker -->
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css"> --%>
<!-- Date Time Picker -->
<!-- <link rel="stylesheet" type="text/css" -->
<%-- 	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.css"> --%>
<!-- <link rel="stylesheet" type="text/css" -->
<%-- 	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.min.css"> --%>

<link rel="stylesheet"
	href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-datepicker/1.9.0/css/bootstrap-datepicker.min.css">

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
<link
	href="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.css"
	rel="stylesheet" />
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

.nirvana-summary-title {
	font-size: 19px;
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

table.dataTable tbody>tr.selected, table.dataTable tbody>tr>.selected {
	background-color: #414564;
}

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
}


/* tr:nth-child(even) { */
/*             background-color: #000; /* Black color */ */
/*             color: #fff; /* White text for better contrast */ */
/*         } */

#no-scroll-div1 {
	height: 100%;
	width: 100%;
	border: 1px solid green;
	overflow: hidden;
}

#no-scroll-div2 {
	width: 100%;
	max-height: 68px;
	border: 1px solid blue;
	overflow: auto;
	padding-right: 15px;
}

.scrollable-element {
	scrollbar-width: thin;
}

.scrollable-element {
	scrollbar-width: thin;
}

.example::-webkit-scrollbar {
	display: none;
}

::-webkit-scrollbar {
	width: 8px;
	height: 8px;
	background-color: #454d55;
}

.customeTable table {
	width: 100%;
	border-collapse: collapse;
	font-size: 75%;
}

.customeTable th {
	background-color: rgb(46, 51, 56);
	text-align: left;
	padding: 3px;
}

.customeTable td {
	text-align: left;
	padding: 3px;
	text-align: left;
}

.customeTable tr {
	border-bottom: 1px solid #6c757d;
}

.white-link {
	color: white; /* Set the text color to white */
	text-decoration: none; /* Remove underline */
}
</style>

<!-- Layout styles -->

<!-- End layout styles -->

<!-- Layout styles -->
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
<!-- timepicker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap-timepicker.min.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">

<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">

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

/* ::-webkit-scrollbar { */
/* 	width: 8px; */
/* 	background-color: #454d55; */
/* } */

/* ::-webkit-scrollbar-track { */
/* 	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3); */
/* 	border-radius: 8px; */
/* 	background-color: #454d55; */
/* } */

/* ::-webkit-scrollbar-thumb { */
/* 	border-radius: 8px; */
/* 	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3); */
/* 	background-color: #63676b; */
/* } */
.content-wrapper {
	color: #000000;
}
</style>

<style>
.switch {
	position: relative;
	display: inline-block;
	width: 60px;
	height: 34px;
}

.switch input {
	opacity: 0;
	width: 0;
	height: 0;
}

.slider {
	position: absolute;
	cursor: pointer;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background-color: #ccc;
	transition: .4s;
	border-radius: 34px;
}

.slider:before {
	position: absolute;
	content: "";
	height: 26px;
	width: 26px;
	left: 4px;
	bottom: 4px;
	background-color: white;
	transition: .4s;
	border-radius: 50%;
}

input:checked+.slider {
	background-color: #2196F3;
}

input:checked+.slider:before {
	transform: translateX(26px);
}

.slider.round {
	border-radius: 34px;
}

.slider.round:before {
	border-radius: 50%;
}

#Scandata_wrapper {
	margin-top: 2%;
	padding: 1%;
}










.dropzone-container {
    border: 2px dashed #152b4b;
    border-radius: 10px;
    background-color: #101f37;
    padding: 20px;
    text-align: center;
    cursor: pointer;
    color: #a0a0a0;
}

.dropzone-container:hover {
    border-color: #ffffff;
    color: #ffffff;
}

.icon {
    font-size: 2.6rem;
    display: block;
    margin-bottom: 10px;
}

.dropzone-text {
    font-size: 1.1rem;
}











.report-container {
    display: flex;
    background-color: #1a253c;
    padding: 20px;
    border-radius: 10px;
    width: 800px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
}

.left-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-right: 20px;
}

.score-circle {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: conic-gradient(red 0% 76%, green 76% 100%);
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    margin-bottom: 10px;
}

.score {
    font-size: 1.5em;
    color: #fff;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
}

.score-total {
    font-size: 0.8em;
    color: #ddd;
    position: absolute;
    bottom: 10px;
}

.community-score {
    font-size: 0.9em;
    color: #ccc;
}

.right-section {
    flex: 1;
}

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
}

.alert-text {
    font-size: 1em;
    color: #ff5f56;
    font-weight: bold;
}

.actions span {
    margin-left: 10px;
    color: #66afe9;
    cursor: pointer;
}

.file-details {
    background-color: #2F3D5C;
    padding: 10px;
    border-radius: 5px;
}

.file-info {
    margin-bottom: 5px;
}

.hash {
    color: #a8a8a8;
    font-size: 0.9em;
    display: block;
}

.file-type, .attachment {
    background-color: #444;
    border-radius: 5px;
    padding: 2px 5px;
    margin-right: 5px;
    color: #fff;
    display: inline-block;
}

.file-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.9em;
}

.size, .analysis-date, .file-type-icon {
    background-color: #444;
    border-radius: 5px;
    padding: 2px 5px;
    margin-right: 5px;
    color: #fff;
}
















.details {
    margin: 20px;
}

table {
    width: 100%;
    border-collapse: collapse;
}

th, td {
    border: 1px solid #ddd;
    padding: 8px;
}

th {
    background-color: #f2f2f2;
    text-align: left;
}

/* tr:nth-child(even) { */
/*     background-color: #f9f9f9; */
/* } */

tr:hover {
    background-color: #ddd;
}






header {
  height: 10vh;
  color: Linen;
  text-align: center;
}
header p {
  padding: 0.5em;
}
p {
  font-size:5vw;
  color:linen;
  text-align:center;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
#wrapper {
  display: flex;
  flex-direction:column;
  align-items: center;
  /*height: 80vh;
  min-height:20em;*/
  width:80%;
  margin:0 auto;
  
}
.innerdiv{
  display: flex;
  flex-direction:column;
  align-items: center;
  outline: none;
}
svg {
  width:50%
}
circle {
  fill: none;
  stroke-width: 3;
  stroke: #24303a;
}
path {
  fill: transparent;
  stroke-width: 3;
  stroke-linecap: round;
}

#aPath {
  stroke: #ff5a50;
}
#bPath {
  stroke: #f61ed5;
}
#gPath {
  stroke: #d5f61e;
}

text {
  dominant-baseline: central;
  text-anchor: middle;
  font-size: 5px;
  fill: Linen;
}

@media only screen and (min-width:480px) {
  #wrapper {
  display: flex;
  flex-direction:row;
  height: 60vh;
  min-height:20em;
}
  p {
    font-size:3vw;}
}

 

</style>


<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<link rel="stylesheet" href="style.css">
<!-- Fontawesome CDN Link For Icons -->
<!-- <link rel="stylesheet" -->
<!-- 	href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.1/css/all.min.css" /> -->
</head>
<body class="dark-mode">

	<%
		HttpSession htt = request.getSession(true);
		String username = (String) htt.getAttribute("username");
		System.out.println("usernamemeeem" + username);
	%>
	<div class="nirvana-content-bg-color container-scroller"
		style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->

		<!-- partial -->
		<div
			class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<%-- 			<jsp:include page="/WEB-INF/views/SoarSidebar.jsp" /> --%>
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />

			<!-- partial -->
			<div class="main-panel">




				<div>
					<a class="btn btn-secondary" href="/ScanPlus-SOAR/dashboard/Alerts"
						style="background: none; border: none; margin-bottom: 0px; margin-top: 9px; color: white; margin-left: -9%;">
						<i class="fa fa-arrow-left" aria-hidden="true"></i>
					</a>
				</div>

				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: -6%">




					<div class="form-group">
						<div class="row d-flex align-items-center">
							<h3
								style="margin-top: 21px; color: #e97531; flex: 1; text-align: center;">Scan
								File</h3>
							<div class="col-md-6" style="margin-right: 96px;">
								<label for="hashid">Hash</label> <select
									class="form-control" id="hashid"
									onchange="getHashValue(value)">
									
								</select>
							</div>
						</div>
					</div>



					<div class="report-container" style="margin-left: 3%; width: 90%;">
						<div class="left-section">
							<div class="innerdiv">
								<svg viewBox="10 10 30 30" style="pointer-events: none;">
                                <g id="alpha" transform="translate(25 25) rotate(-90)">
                                    <circle id="aCirc" r="10" /> 
                                       <path id="aPath" d=""></path>
                                           </g>
                                          <text id="aText" x="25" y="25" style="pointer-events: none;"></text>
                                           </svg>

							</div>
							<div class="community-score">Community Score</div>
						</div>
						<div class="right-section">
							<div class="header">
								<div class="alert-text">
									<span id="malacious1"></span>/<span id="total1"></span>
									security vendors flagged this file as malicious
								</div>
								<div class="actions">
									<span>Reanalyze</span> <span>Similar</span> <span>More</span>
								</div>
							</div>
							<div class="file-details">
								<div class="file-info">
									<span class="hash" id="hash256"></span>
									<span class="file-type" style="color: green">rar</span> <span class="attachment">attachment</span>
								</div>
<!-- 								<div class="file-info"> -->
<!-- 									<span class="hash">15e029c3834435150c7f6741e714540fcb799662db8cc2d61ba4fe192a781727b(1)</span> -->
<!-- 								</div> -->
								<div class="file-meta">
									<span class="size">Size: 420.04 KB</span> <span
										class="analysis-date" id="analysis-date"></span>
									<span class="file-type-icon">RAR</span>
								</div>
							</div>
						</div>
					</div>
					
					
					
					
					<div class="row"
						style="margin-right: -12%; margin-left: 2%; margin-bottom: 21px; margin-top: -1%;">
						<div class="col-md-10" style="width: 100%; margin-top: 27px;">
							<div class="nirvana-card-color card">
								<div class="card-header">
									<center>
										<i 
											style="margin-left: -98%; cursor: pointer;"
											title="New Integrations" onclick="CreatePlaybook();"><h4
												class="nirvana-summary-title"
												style="margin-top: -19px; margin-right: 80%; color: #e97531;">Security vendors' analysis
												</h4></i>
									</center>


								</div>




								<div class="box-body" style="height: -1%; overflow-y: auto;">

									<i class="fa fa-spinner fa-spin" id="headerspinner6"
										style="font-size: 24px; margin-left: 50%;"></i>
									<div>

										<table class="table table-bordered table-hover"
											id="Scandata" style="width: 100%">
											<col style="width: 100%; background-color: #1c1d33">
											<col style="width: 100%; background-color: #1c1d33">
											
											
											

										</table>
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
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- 	<script src="https://code.highcharts.com/highcharts.js"></script> -->
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
	<!-- endinject -->
	<!-- Plugin js for this page -->
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/dist/js/Lobibox.js"></script>

	

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>

	
	<script
		src="<%=request.getContextPath()%>/resources/datejs/moment.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/datejs/moment-timezone-with-data.min.js"></script>
	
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
		src="<%=request.getContextPath()%>/static/assets/js/ScaningData.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.js"></script>

	<script
		src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-datepicker/1.9.0/js/bootstrap-datepicker.min.js"></script>

</body>
</html>