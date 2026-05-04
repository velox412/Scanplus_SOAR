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

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
	
	<script src="https://code.highcharts.com/highcharts.js"></script>
	<script src="https://code.highcharts.com/modules/exporting.js"></script>
	<script src="https://code.highcharts.com/modules/export-data.js"></script>
	<script src="https://code.highcharts.com/modules/accessibility.js"></script>
	
	

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.css">

<!-- <script src="https://code.highcharts.com/highcharts.js"></script> -->
<!-- <script src="https://code.highcharts.com/modules/series-label.js"></script> -->
<!-- <script src="https://code.highcharts.com/modules/exporting.js"></script> -->
<!-- <script src="https://code.highcharts.com/modules/export-data.js"></script> -->
<!-- <script src="https://code.highcharts.com/modules/accessibility.js"></script> -->
<!-- <!-- inject:css --> 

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
		url('https://datatables.net/examples/resources/details_open.png')
		no-repeat center center;
	cursor: pointer;
}

tr.details td.details-control {
	background:
		url('https://datatables.net/examples/resources/details_close.png')
		no-repeat center center;
}

tr.shown td:first-child {
	background:
		url('https://datatables.net/examples/resources/details_close.png')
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

table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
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

.graph-button2 {
			  padding: 5px 10px;
			  font-size: 12px;
			  border: 20px;
			  background-color: #007bff;
			  color: #fff;
			  cursor: pointer;
			  border-radius: 10px;
			}
			
			.graph-button2:hover {
			  background-color: #0056b3;
			}
</style>

<style>
body {
  font-family: Arial;
}

* {
  box-sizing: border-box;
}

form.example input[type=text] {
  padding: 10px;
  font-size: 17px;
  border: 1px solid grey;
  float: left;
  width: 62%;
  background: #f1f1f1;
}

form.example button {
  float: left;
  width: 20%;
  padding: 10px;
  background: #2196F3;
  color: white;
  font-size: 17px;
  border: 1px solid grey;
  border-left: none;
  cursor: pointer;
}

form.example button:hover {
  background: #0b7dda;
}

form.example::after {
  content: "";
  clear: both;
  display: table;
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
<body class="dark-mode" >
	<div class="container-scroller" style="margin-bottom: -20px;overflow:auto  " >
		<!-- partial:partials/_sidebar.jsp -->
		<jsp:include page="/WEB-INF/views/SoarSidebar.jsp" />

		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<!-- partial:partials/_navbar.jsp -->
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<!-- partial -->
			<div class="main-panel" style="margin-right: 16%;">
				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: 9%">
					
					<form class="example"  style="margin-left:72%;max-width:300px;">				
					 <input type="text" placeholder="Search.." name="search2" id="myinput">
                     <button type="submit"><i class="fa fa-search"></i></button>
					</form>	
					<br>									
					<div class="row">
					
					
						<div class="col-md-12 grid-margin stretch-card  border-right" >
							<div class="nirvana-card-color card">
								<div class="card-block">
									<br>

									<h3>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;System |&nbsp;<button id="ul" class="graph-button2">UL</button>&nbsp;<button id="Email" class="graph-button2">Email</button>
									<button id="colimgserver" class="graph-button2">Collector Img server</button>&nbsp;<button id="Eventworker" class="graph-button2">Event Worker</button>&nbsp;<button id="queryworker" class="graph-button2">Query Worker</button>
									&nbsp;<button id="dataupdateserv" class="graph-button2">Data Update Server</button>&nbsp;<button id="lookup" class="graph-button2">Lookup</button>
									<button id="kafka" class="graph-button2">Kafka</button>&nbsp;<button id="dashboardslide" class="graph-button2">Dashboard Slide</button>
									&nbsp;<button id="paygreport" class="graph-button2">PAYG</button></h3>
									<br>
									<h3>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Analytics |&nbsp;<button id="schdulereport" class="graph-button2">Scheduled Report</button>&nbsp;<button id="incidentnoti" class="graph-button2">Incident Notification</button>
									&nbsp;<button id="subvategory" class="graph-button2">SubCategory</button>&nbsp;<button id="riskfilter" class="graph-button2">Risk Filter</button>&nbsp;<button id="uebahighriskent" class="graph-button2">EUBA High Risk Entities</button>
									&nbsp;<button id="UEBATAGS" class="graph-button2">UEBA Tags</button></h3><br>
									<h3>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Discovery |&nbsp;<button id="generics" class="graph-button2">Generics</button>&nbsp;<button id="devicefilter" class="graph-button2">Device Filter</button>
									&nbsp;<button id="appfilter" class="graph-button2">Application Filter</button>&nbsp;<button id="location" class="graph-button2">Location</button>&nbsp;<button id="cmdbgrp" class="graph-button2">CMDB Groups</button></h3><br>
									<h3>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Monitoring |&nbsp;<button id="impprocess" class="graph-button2">Important Process</button>&nbsp;<button id="impport" class="graph-button2">Important Ports</button>&nbsp;<button id="impinterface" class="graph-button2">Important Interface</button>
									&nbsp;<button id="excludeDisk" class="graph-button2">Excluded Disks</button>&nbsp;<button id="windowwmifilter" class="graph-button2">Windows WMI Filter</button></h3><br>
									<h3>&nbsp;&nbsp;Event Handling |&nbsp;<button id="dropping" class="graph-button2">Dropping</button>&nbsp;<button id="forwarding" class="graph-button2">Forwarding</button>&nbsp;<button id="multilinesyslog" class="graph-button2">Multiline SysLog</button></h3><br>
									<h3>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Database |&nbsp;<button id="replication" class="graph-button2">Replication</button>&nbsp;<button id="retpolicy" class="graph-button2">Retention Policy</button>&nbsp;<button id="onlinedata" class="graph-button2">Online Data</button>
									&nbsp;<button id="arcdata" class="graph-button2">Archive Data</button>&nbsp;<button id="eventintegrity" class="graph-button2">Event Integrity</button></h3><br>
									<h3>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Role |&nbsp;<button id="rolemanagement" class="graph-button2">Role Management</button>&nbsp;<button id="adgrprole" class="graph-button2">AD Group Role</button></h3><br>
									<h3>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Compliance |&nbsp;<button id="PCI" class="graph-button2">PCI &nbsp;</button></h3><br>
									<h3>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;General |&nbsp;<button id="exterauthent" class="graph-button2">External Authentication</button>&nbsp;<button id="notifipolicy" class="graph-button2">Notification Policy</button>&nbsp;<button id="exterIntegration" class="graph-button2">External Integration</button>
									&nbsp;<button id="caseExclation" class="graph-button2">Case Exclation</button><br></h3>
									
									
								</div>
								</div>							
						  </div>
					  </div>					
					</div>							
                 </div>   
                 
                 
                 
<!--                  ////////// -->
                 <div class="modal fade bs-example-modal-lg modal-default1111"
						id="ApplyPolicyMainModel" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						
						<div class="modal-dialog">
						
							<div class="nirvana-card-color modal-content" style="width: 190%; margin-left: -32%; height: 120%;">
							
								<div class="modal-header">

									<h3 class="modal-title" id="ApplyPolicyModel"
										style="text-align: center;">UEBA Higher Risk Entities</h3>

									<button type="button" class="close" id="close-ApplyPolicy"
										name="close-ApplyPolicy" data-dismiss="modal"
										aria-label="Close" style="margin-right: 10px">
										<span aria-hidden="true">&times;</span>
									</button>

								</div>
								
								<div class="modal-body" style="">								
							<div class="row">
								<div class="col-md-6">

											<div class="form-group">
												<label for="title">A File type may contain a period
													(.doc, .txt , xls,etc) Enter one file type at a time.</label>
												<div class="form-group">									
													<h5>
														<b>File Types :</b>
													</h5>
													<input type='text' name='filetypes' class='form-control'
														id='filetypes'>
													<button>
														<i class="fa fa-plus" aria-hidden="true"></i>
													</button>
													<button>
														<i class="fa fa-minus" aria-hidden="true"></i>
													</button>
												</div>
											</div>
									   </div>
								      <div class="col-md-6">
                                          <div class="form-group">
												<label for="title">A File Path needs to be absolute (c:\temp\folder\etc)Enter one file path at a time.</label>
												<div class="form-group">
												<h5><b>File Path :</b></h5>
													<input type='text' name='filepath' class='form-control'id='filepath' >
													<button><i class="fa fa-plus" aria-hidden="true"></i></button><button><i class="fa fa-minus" aria-hidden="true"></i></button>
												</div>
											</div>											
										</div>
							    </div>
									<br><br><br>
									<div class="row">
										<div class="col-md-6">

											<div class="form-group">
												<label for="title">A User Account must be the form windomain_user for Enterprise deployment or orgid_windomain_user for service provider deploy, Enter one Account user at a time.</label>
												<div class="form-group">
												<h5><b>User Account :</b></h5>											
													<input type='text' name='useraccnt' class='form-control'id='useraccnt' >
													<button><i class="fa fa-plus" aria-hidden="true"></i></button><button><i class="fa fa-minus" aria-hidden="true"></i></button>
												</div>
											</div>

										</div>
										<div class="col-md-6">
                                          <div class="form-group">
												<label for="title">A Group Name can be Active Directory user group name. Enter one group name at a time. <br><br></label>
												<div class="form-group">
												<h5><b>Group Names :</b></h5>
													<input type='text' name='grpnames' class='form-control'id='grpnames' >
													<button><i class="fa fa-plus" aria-hidden="true"></i></button><button><i class="fa fa-minus" aria-hidden="true"></i></button>
												</div>
											</div>											
										</div>
									</div>		
										
										<br> <br>
										<center>
											<input type="button" class="btn btn-primary m-t-10"
												id="submit-user" name="submit-user" value="Submit"
												tabindex="9"><i class="fa fa-spinner fa-spin"
												id="headerspinner" style="font-size: 24px; display: none;"></i></input>&nbsp;
										</center>																		
									</div>
									
								</div>
							</div>
						</div>
					</div>
                 
                         
			</div>
		</div>
	</div>
	

	
	
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />


<!-- 	<script -->
<%-- 		src="<%=request.getContextPath()%>/static/assets/js/SecurityDashboard.js"></script> --%>

	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>

    	<script
		src="<%=request.getContextPath()%>/static/assets/js/UEBAEvents.js"></script>
	<script>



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
	<script src="https://code.highcharts.com/highcharts.js"></script>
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