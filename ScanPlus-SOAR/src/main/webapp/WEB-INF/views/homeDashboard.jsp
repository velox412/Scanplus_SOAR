<%@ page contentType="text/html; charset=UTF-8"%>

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
<!-- pop alert:css -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/dist/css/Lobibox.min.css"> --%>
<%--         <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/dist/css/normalize.css"> --%>
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/dist/css/notifications.css"> --%>
<!-- Font Awesome Icons -->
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

<!-- 	<link rel="stylesheet" -->
<!-- 	href="https://github.com/downloads/lafeber/world-flags-sprite/flags32.css"> -->
<!-- endinject -->
<!-- Plugin css for this page -->

<!-- End plugin css for this page -->

<style type="text/css">
table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.card-footer {
	border-top: 1px solid #343a40 !important;
	background-color: rgba(0, 0, 0, .1);
}

.border-right {
	border-right: 1px solid #ffffff !important;
}

.highcharts-background {
	fill: black;
}

.fa-users-cog {
	color: white;
}
/* .h4 {text-align: center !important;} */
.dark-mode .card .card-footer {
	background-color: #343a40;
}
/* .card-title { */
/*     text-align: center !important; */
/* } */
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}

[class$="-legend"] {
	list-style: none;
	cursor: pointer;
	padding-left: 0;
	font-size: 13px;
}

[class$="-legend"] li {
	display: inline-block;
	padding: 0 5px;
	/* 	width: 250px;  */
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
}

[class$="-legend"] li.hidden {
	text-decoration: line-through;
}

[class$="-legend"] li span {
	border-radius: 5px;
	display: inline-block;
	height: 10px;
	margin-right: 3px;
	width: 10px;
}
</style>
<style>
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

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5%;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

.dataTables_wrapper .dataTable thead th {
	/* animation: none; */
	border-bottom-width: thin !important;
	color: white;
	font-weight: bold;
}
</style>
<style type="text/css">
#container {
	max-width: 400px;
	margin: 0 auto;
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
</style>
<style type="text/css">
.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}
</style>
<style type="text/css">
.card {
	background-color: rgba(0, 0, 0, 0.2);
}

.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}

.fa-network-wired {
	color: white;
}

.f32 .flag {
	height: 20px !important;
	width: 20px !important;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}
</style>

<style type="text/css">
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.table-responsive {
	display: block;
	width: 100%;
	overflow-x: hidden !important;
}

.info-box .info-box-text, .info-box .progress-description {
	color: white;
}
/* .dark-mode { */
/*     background-color: #191c24 !important; */
/*     color: #fff; */
/* } */
body {
	font-size: 140%;
}

a {
	cursor: pointer;
}
</style>
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>


<style type="text/css">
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

.example::-webkit-scrollbar {
	display: none;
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

		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">

				<div style="margin-left: -9%;"
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper">




					<!-- 					<input type="button" id="submitupdate-btn" value="update" -->
					<!-- 						style="display: none;"> -->
					<!-- Info boxes -->
					<%-- <div class="nirvana-card-color card-footer">
						<div class="row">
							<input type="hidden" name="srhidden" id="srhidden" /> <input
								type="hidden" name="iphidden" id="iphidden" /> <input
								type="hidden" name="ip_addresshidden1" id="ip_addresshidden1" />
							<div class="col-sm-2 col-6">
								<div class="description-block border-right">
									<h1 class="nirvana-summary-title "
										onclick="location.href='<%=request.getContextPath()%>/geographicaldashboard/geographicaldashboardhome';"
										style="cursor: pointer;">Total Events</h1>
									<span class="nirvana-summary-value " id="currentsummary"></span>
								</div>
							</div>
							<div class="col-sm-2 col-6">
								<div class="border-right description-block ">

									<h1 class="nirvana-summary-title"
										onclick="location.href='<%=request.getContextPath()%>/dashboard/eventlisting_ip/all';"
										style="cursor: pointer;">Threats</h1>
									<span class="nirvana-summary-value " id="threateventcount"></span>
								</div>
							</div>
							<div class="col-sm-2 col-6">
								<div class="description-block border-right">
									<h1 class="nirvana-summary-title"
										onclick="location.href='<%=request.getContextPath()%>/dashboard/newdashboard';" style="cursor:pointer;">Action
										Taken</h1>
									<span class="nirvana-summary-value " id="currentactiontaken"></span>
								</div>
							</div>
							<div class="col-sm-3 col-6">
								<div class="description-block border-right">
									<h1 class="nirvana-summary-title"
										onclick="location.href='<%=request.getContextPath()%>/devicetypedashboard/devicetypedashboardhome';"
										style="cursor: pointer;">Host</h1>
									<span class="nirvana-summary-value " id="currentdevice"></span>
								</div>
							</div>
						</div>
					</div> --%>
					<!-- 					<div class="row"> -->
					<!-- 						<input type="hidden" name="srhidden" id="srhidden" /> <input -->
					<!-- 							type="hidden" name="iphidden" id="iphidden" /> <input -->
					<!-- 							type="hidden" name="ip_addresshidden1" id="ip_addresshidden1" /> -->

					<!-- 						<div class="col-12 col-sm-6 col-md-3"> -->
					<!-- 							<div class="info-box" -->
					<%-- 								onclick="location.href='<%=request.getContextPath()%>/geographicaldashboard/geographicaldashboardhome';"> --%>
					<!-- 								<span class="info-box-icon bg-info elevation-1"> 								<i class="fas fa-cog"></i> -->
					<!-- 									<i class="far fa-file-alt"></i> -->
					<!-- 								</span> -->

					<!-- 								<div class="info-box-content"> -->

					<!-- 																		<a -->
					<%-- 																			href="<%=request.getContextPath()%>/geographicaldashboard/geographicaldashboardhome"> --%>
					<!-- 									<span class="info-box-text">Total Events</span> </a> <span -->
					<!-- 										class="info-box-number" id="currentsummary"> </span> -->
					<!-- 								</div> -->
					<!-- 								/.info-box-content -->
					<!-- 							</div> -->
					<!-- 							/.info-box -->
					<!-- 						</div> -->
					<!-- 						/.col -->
					<!-- 						<div class="col-12 col-sm-6 col-md-3"> -->
					<!-- 							<div class="info-box mb-3" -->
					<%-- 								onclick="location.href='<%=request.getContextPath()%>/dashboard/eventlisting_ip/all';"> --%>
					<!-- 								<span class="info-box-icon bg-danger elevation-1"> 								<i class="fas fa-thumbs-up"></i> -->
					<!-- 									<i class="fas fa-exclamation-triangle"></i> -->
					<!-- 								</span> -->

					<!-- 								<div class="info-box-content"> -->

					<!-- 																		<a -->
					<%-- 																			href="<%=request.getContextPath()%>/dashboard/eventlisting_ip/all"> --%>
					<!-- 									<span class="info-box-text">Threats</span> -->
					<!-- 																			</a> -->
					<!-- 									<span class="info-box-number" id="threateventcount"></span> -->
					<!-- 								</div> -->
					<!-- 								/.info-box-content -->
					<!-- 							</div> -->
					<!-- 							/.info-box -->
					<!-- 						</div> -->
					<!-- 						/.col -->

					<!-- 						fix for small devices only -->
					<!-- 						<div class="clearfix hidden-md-up"></div> -->

					<!-- 						<div class="col-12 col-sm-6 col-md-3"> -->
					<!-- 							<div class="info-box mb-3" -->
					<%-- 								onclick="location.href='<%=request.getContextPath()%>/dashboard/newdashboard';"> --%>
					<!-- 								<span class="info-box-icon bg-success elevation-1"> 								<i class="fas fa-shopping-cart"></i> -->
					<!-- 									<i class="fas fa-plus-circle"></i> -->
					<!-- 								</span> -->

					<!-- 								<div class="info-box-content"> -->
					<%-- 																		<a href="<%=request.getContextPath()%>/dashboard/newdashboard"> --%>

					<!-- 									<span class="info-box-text">Action Taken</span> -->
					<!-- 																		</a>  -->
					<!-- 									<span class="info-box-number" id="currentactiontaken"></span> -->
					<!-- 								</div> -->
					<!-- 								/.info-box-content -->
					<!-- 							</div> -->
					<!-- 							/.info-box -->
					<!-- 						</div> -->
					<!-- 						/.col -->
					<!-- 						<div class="col-12 col-sm-6 col-md-3"> -->
					<!-- 							<div class="info-box mb-3" -->
					<%-- 								onclick="location.href='<%=request.getContextPath()%>/devicetypedashboard/devicetypedashboardhome';"> --%>
					<!-- 								<span class="info-box-icon bg-warning elevation-1"> 								<i class="fas fa-users"></i> -->
					<!-- 									<i class="fas fa-network-wired"></i> -->
					<!-- 								</span> -->
					<!-- 								<div class="info-box-content"> -->

					<%-- 																		<a href="<%=request.getContextPath()%>/devicetypedashboard/devicetypedashboardhome"> --%>
					<!-- 									<span class="info-box-text">Host</span> -->
					<!-- 																		</a>  -->
					<!-- 									<span class="info-box-number" id="currentdevice"></span> -->
					<!-- 								</div> -->
					<!-- 								/.info-box-content -->
					<!-- 							</div> -->
					<!-- 							/.info-box -->
					<!-- 						</div> -->
					<!-- 						/.col -->
					<!-- 					</div> -->

					<br>
					<div class="row">
						<div class="col-6">
							<div class="row">
								<div class="col-12" id="dashboardparamdiv">
									<span style="font-weight: bold;">Showing Data Since</span><br>
									<span style="color: #ffffffab;"><i
										class="fa fa-calendar" aria-hidden="true"></i>&nbsp;</span><span
										style="color: #ffffffab;" id="dashboardparametersvalues"></span>
								</div>

								<div class="col-12" style="display: none;"
									id="helptosetdashboarddiv">
									<span style="font-weight: bold;">No Dashboard parameters
										are set <a onclick="adminsetdashboardonclick()"><u>Click
												here</u></a> to set parameters....
									</span><br>

								</div>
							</div>
						</div>
					</div>
					<br>
					<!-- 					<div class="container-fluid"> -->
					<div class="row">

						<div class="col-6">
							<div class="row">
								<div class="col-12">
									<div class="nirvana-card-color card" style="height: 98%;">
										<div class="card-body" style="min-height: 285px;">
											<%-- <h4 class="card-title">Event Summary for all Devices -
												24 hrs</h4>
										<canvas id="datehourChart" width="400" height="145%"></canvas> --%>
											<div class="row">
												<input type="hidden" name="srhidden" id="srhidden" /> <input
													type="hidden" name="iphidden" id="iphidden" /> <input
													type="hidden" name="ip_addresshidden1"
													id="ip_addresshidden1" />
												<div class="col-sm-6 col-6">

													<div class="description-block border-right">
														<div class="row">
															<span class="pull-left" style="font-weight: bold;">EVENT
																SUMMARY</span>
														</div>
														<div class="row">
															<span class="pull-left" id=""
																style="font-size: 12px; color: #9b9b9bd9;">Event
																Count</span>
														</div>

														<div class="row">
															<div class="col-sm-6" style="padding: 0%;">
																<span class="pull-left" id="sourceCountSpan"
																	style="font-weight: bold; font-size: 30px;"></span><i
																	class="fa fa-spinner fa-spin" id="headerspinner"
																	style="font-size: 24px"></i>
															</div>
<!-- 															<div class="col-sm-2" style="padding: 0%;"> -->
<!-- 																<span class="pull-left" id="levelsourceCountspan"></span><br> -->
<!-- 																<span id="levelsourcecountspan1" class="pull-left"></span> -->

<!-- 															</div> -->

														</div>
													</div>
												</div>
												<div class="col-sm-6 col-6">
													<div class="description-block">
														<div class="row">
															<span class="pull-left" style="font-weight: bold;">Total
																Events</span>
														</div>
														<div class="row">
															<span class="pull-left" id=""
																style="font-size: 12px; color: #9b9b9bd9;">Event
																count</span>
														</div>

														<div class="row">
															<div class="col-sm-6" style="padding: 0%;">
																<a style="cursor: pointer;"
																	href="<%=request.getContextPath()%>/admin/all_eventDashboard"><span
																	class="pull-left" id="ThreatCountSpan"
																	style="font-weight: bold; font-size: 50px; color: white;"></span></a>
																<i class="fa fa-spinner fa-spin" id="headerspinner2"
																	style="font-size: 24px"></i>
															</div>
<!-- 															<div class="col-sm-2" style="padding: 0%;"> -->
<!-- 																<span class="pull-right" id="levelthreatCountspan" style="display: none;"> -->
<!-- 																	</span><br> <span -->
<!-- 																	id="levelthreatcountspan1" class="pull-right" style="display: none;"></span> -->

<!-- 															</div> -->

														</div>
													</div>
												</div>
												<div class="col-sm-6 col-6">
													<div class="description-block border-right">
														<div class="row">
															<span class="pull-left" style="font-weight: bold;">DISTINCT
																RISK</span>
														</div>
														<div class="row">
															<span class="pull-left" id=""
																style="font-size: 12px; color: #9b9b9bd9;">Risk
																Count</span>
														</div>

														<div class="row">
															<div class="col-sm-6" style="padding: 0%;">
																<span class="pull-left" id="objectcountspan"
																	style="font-weight: bold; font-size: 50px;"></span><i
																	class="fa fa-spinner fa-spin" id="headerspinner3"
																	style="font-size: 24px"></i>
															</div>
<!-- 															<div class="col-sm-2" style="padding: 0%;"> -->
<!-- 																<span class="pull-left" id="objectcountlevelspan" style="display: none;"></span><br> <span -->
<!-- 																	id="objectcountlevelspan1" class="pull-left" style="display: none;"></span> -->

<!-- 															</div> -->

														</div>
													</div>
												</div>
												<div class="col-sm-6 col-6">
													<div class="description-block">
														<div class="row">
															<span class="pull-left" style="font-weight: bold;">Total
																Hosts</span>
														</div>
														<div class="row">
															<span class="pull-left" id=""
																style="font-size: 12px; color: #9b9b9bd9;">Host
																count</span>
														</div>

														<div class="row">
															<div class="col-sm-6" style="padding: 0%;">
																<a style="cursor: pointer;"
																	href="<%=request.getContextPath()%>/devicetypedashboard/devicetypedashboardhome"><span
																	class="nirvana-summary-value pull-left"
																	id="HostCountSpan"
																	style="font-weight: bold; font-size: 55px;"></span></a><i
																	class="fa fa-spinner fa-spin" id="headerspinner4"
																	style="font-size: 24px"></i>
															</div>


														</div>
													</div>
												</div>

												<!-- 												<div class="col-sm-6 col-6" style="display: none;"> -->
												<!-- 													<div class="description-block border-right"> -->
												<!-- 														<div class="row"> -->
												<!-- 															<span class="pull-left" style="font-weight: bold;">SECURITY -->
												<!-- 																RISK SCORE</span> -->
												<!-- 														</div> -->
												<!-- 														<div class="row"> -->
												<!-- 															<span class="pull-left" id="" -->
												<!-- 																style="font-size: 12px; color: #9b9b9bd9;">Overall -->
												<!-- 																Medium Risk</span> -->
												<!-- 														</div> -->

												<!-- 														<div class="row"> -->
												<!-- 															<div class="col-sm-6" style="padding: 0%;"> -->
												<!-- 																<span class="pull-left" id="midiumspan"></span> <span -->
												<!-- 																	class="pull-left" id="" -->
												<!-- 																	style="font-size: 12px; color: #9b9b9bd9;">Currently -->
												<!-- 																	is:</span><span class="pull-left" id="midiumcountspan" -->
												<!-- 																	style="font-size: 12px; color: #9b9b9bd9;">100</span> -->
												<!-- 															</div> -->
												<!-- 															<div class="col-sm-3" style="padding: 0%;"> -->
												<!-- 																<span class="pull-left" id="midiumlevelspan"></span><br> -->
												<!-- 																<span id="midiumlevelspan1" class="pull-left" -->
												<!-- 																	style="color: white;"></span> -->

												<!-- 															</div> -->

												<!-- 														</div> -->
												<!-- 													</div> -->
												<!-- 												</div> -->
												<!-- 												<div class="col-sm-6 col-6" style="display: none;"> -->
												<!-- 													<div class="description-block"> -->
												<!-- 														<div class="row"> -->
												<!-- 															<span class="pull-left" style="font-weight: bold;">System -->
												<!-- 																Risk</span> -->
												<!-- 														</div> -->
												<!-- 														<div class="row"> -->
												<!-- 															<span class="pull-left" id="" -->
												<!-- 																style="font-size: 12px; color: #9b9b9bd9;">Total -->
												<!-- 																user risk</span> -->
												<!-- 														</div> -->

												<!-- 														<div class="row"> -->
												<!-- 															<div class="col-sm-6" style="padding: 0%;"> -->
												<!-- 																<span class="pull-left" id="totaluserspan" -->
												<!-- 																	style="font-weight: bold; font-size: 37px; color: red;"></span> -->
												<!-- 																<span class="pull-left" id="" -->
												<!-- 																	style="font-size: 12px; color: #9b9b9bd9;">Currently -->
												<!-- 																	is:</span><span class="pull-left" id="totalusercountspan" -->
												<!-- 																	style="font-size: 12px; color: #9b9b9bd9;"></span> -->
												<!-- 															</div> -->
												<!-- 															<div class="col-sm-3" style="padding: 0%;"> -->
												<!-- 																<span class="pull-left" id="totaluserlevelspan"></span><br> -->
												<!-- 																<span id="totaluserlevelspan1" class="pull-left" -->
												<!-- 																	style="color: red;"></span> -->

												<!-- 															</div> -->
												<!-- 															----- -->
												<!-- 															<div class="col-sm-3" style="padding: 0%;">
															

<!-- 															</div> -->

												<!-- 															----- -->

												<!-- 														</div> -->
												<!-- 													</div> -->
												<!-- 												</div> -->

											</div>

										</div>
									</div>
								</div>
							</div>
							<div class="row">
								<%-- <div class="col-12">
									<div class="nirvana-card-color card"
										style="height: 97%; margin-top: 2%; margin-bottom: -1%;">
										<div class="card-body">
											<h4 class="card-title">Threat Trends</h4>
											<div class="card-text">
												<canvas id="dataTopUsers" width="400" height="145%"></canvas>
											</div>
										</div>
									</div>
								</div>  --%>


								<div class="col-md-12 grid-margin stretch-card">

									<div class="nirvana-card-color card"
										style="height: 97%; margin-top: 2%; margin-bottom: -1%;">

										<div class="card-body" style="height: 298px;">
											<h4 class="card-title">
												Threat Trends-<span class="nirvana-summary-value">Last
													7 Days</span>&nbsp;<i class="fa fa-spinner fa-spin"
													id="headerspinner5" style="font-size: 28px;position: absolute;left: 51%;top: 45%;"></i>
											</h4>
											<div class="card-text">
												<canvas id="areaChart2" width="575" height="170"></canvas>

											</div>
										</div>
									</div>

								</div>

								<!-- 								<div class="col-6"> -->
								<!-- 									<div class="card"> -->
								<!-- 										<div class="card-block"> -->
								<!-- 											<br> -->
								<!-- 											<h4 class="card-title">Top 10 Hosts</h4> -->
								<!-- 											<div class="card-text"> -->
								<%-- 												<canvas id="pieCharthost"></canvas> --%>
								<!-- 											</div> -->
								<!-- 										</div> -->
								<!-- 										<div class="card-footer"> -->
								<!-- 											<div class="customeTable" id="legendTablehost" -->
								<!-- 												style="max-height: 68px; overflow: auto;"></div> -->
								<!-- 										</div> -->
								<!-- 									</div> -->
								<!-- 								</div> -->
							</div>
						</div>
						<div class="col-6">
							<div class="row">
								<div class="col-6">
									<div class="nirvana-card-color card">
										<div class="card-block">
											<br>
											<h4 class="card-title">
												<div class="btn-group pull-right"
													style="margin-left: -25%; margin-top: 0%;">
													<button class="btn dropdown-toggle" data-toggle="dropdown"
														aria-expanded="false" id="buttonchartthreats">
														<a href="#" onclick="get();return false;"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-pie-chart" aria-hidden="true"></i></span></a>
													</button>
													<ul class="dropdown-menu"
														aria-labelledby="dropdownCenterBtn"
														style="min-width: 1%; position: absolute; will-change: transform; top: 0px; left: 56px; transform: translate3d(-50px, 42px, 0px);">
														<li><a class="dropdown-item" href="#"
															onclick="showpiechartthreats();return false;"><span
																class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																	class="fa fa-pie-chart" aria-hidden="true"></i></span></a></li>
														<li><a class="dropdown-item" href="#"
															onclick="showtableinfothreats();return false;"><span
																class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																	class="fa fa-table" aria-hidden="true"></i></span></a></li>

													</ul>



												</div>


												Top 10 Threats&nbsp; <i class="fa fa-spinner fa-spin"
													id="headerspinner6" style="font-size: 24px"></i>
											</h4>
											<div class="card-text" id="topthreatscardbody">
												<canvas id="pieChartevent"></canvas>


											</div>
											<div class="card-text" id="topthreatscardbody66"
												style="display: none; min-height: 164px;">
												<center style="margin-top: 24%;">
													<span id="pieChartevent66"></span>
												</center>

											</div>
											<div class="card-text" style="display: none; padding: 3%;"
												id="topthreatscardbody2">
												<div class="example customeTable"
													id="legendTableeventunique"
													style="max-height: 218px; overflow: auto; min-height: 218px;"></div>
											</div>
										</div>
										<div class="nirvana-card-color card-footer"
											id="topthreatscardfooter">
											<div class="example customeTable" id="legendTableevent"
												style="max-height: 68px; overflow: auto;"></div>
										</div>
									</div>
								</div>
								<div class="col-6">
									<div class="nirvana-card-color card">
										<div class="card-block">
											<br>
											<h4 class="card-title">
												<div class="btn-group pull-right"
													style="margin-left: -25%; margin-top: 0%;">
													<button class="btn dropdown-toggle" data-toggle="dropdown"
														aria-expanded="false" id="buttonchart">
														<a href="#" onclick="get();return false;"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-pie-chart" aria-hidden="true"></i></span></a>
													</button>
													<ul class="dropdown-menu"
														aria-labelledby="dropdownCenterBtn"
														style="min-width: 1%; position: absolute; will-change: transform; top: 0px; left: 56px; transform: translate3d(-50px, 42px, 0px);">
														<li><a class="dropdown-item" href="#"
															onclick="showpiechart();return false;"><span
																class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																	class="fa fa-pie-chart" aria-hidden="true"></i></span></a></li>
														<li><a class="dropdown-item" href="#"
															onclick="showtableinfo();return false;"><span
																class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																	class="fa fa-table" aria-hidden="true"></i></span></a></li>

													</ul>



												</div>
												<span class='bi bi-square' style='color: red'></span>Top 10
												Log Sources&nbsp; <i class="fa fa-spinner fa-spin"
													id="headerspinner7" style="font-size: 24px"></i>
											</h4>
											<div class="card-text" id="toptargetscardbody">

												<canvas id="pieCharthost"></canvas>


											</div>
											<div class="card-text" id="topthreatscardbody01"
												style="display: none; min-height: 164px;">
												<center style="margin-top: 24%;">
													<span id="pieChartevent01"></span>
												</center>

											</div>
											<div class="card-text" style="display: none; padding: 3%;"
												id="toptargetscardbody2">
												<div class="example customeTable" id="legendTablehostunique"
													style="max-height: 218px; overflow: auto; min-height: 218px;"></div>
											</div>
										</div>
										<div class="nirvana-card-color card-footer"
											id="toptargetscardfooter">
											<div class="example customeTable" id="legendTablehost"
												style="max-height: 68px; overflow: auto;"></div>
										</div>
									</div>
								</div>
								<div class="col-6">
									<div class="nirvana-card-color card">
										<div class="card-block">
											<br>
											<h4 class="card-title">

												<div class="btn-group pull-right"
													style="margin-left: -25%; margin-top: 0%;">
													<button class="btn dropdown-toggle" data-toggle="dropdown"
														aria-expanded="false" id="buttonchartSource">
														<a href="#" onclick="get();return false;"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-pie-chart" aria-hidden="true"></i></span></a>
													</button>
													<ul class="dropdown-menu"
														aria-labelledby="dropdownCenterBtn"
														style="min-width: 1%; position: absolute; will-change: transform; top: 0px; left: 56px; transform: translate3d(-50px, 42px, 0px);">
														<li><a class="dropdown-item" href="#"
															onclick="showpiechartSource();return false;"><span
																class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																	class="fa fa-pie-chart" aria-hidden="true"></i></span></a></li>
														<li><a class="dropdown-item" href="#"
															onclick="showtableinfoSource();return false;"><span
																class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																	class="fa fa-table" aria-hidden="true"></i></span></a></li>

													</ul>



												</div>
												Top 10 Source IP&nbsp; <i class="fa fa-spinner fa-spin"
													id="headerspinner8" style="font-size: 24px"></i>
											</h4>
											<div class="card-text" id="topSourcescardbody">

												<canvas id="pieChartsource"></canvas>

											</div>

											<div class="card-text" id="topthreatscardbody02"
												style="display: none; min-height: 164px;">
												<center style="margin-top: 24%;">
													<span id="pieChartevent02"></span>
												</center>

											</div>





											<div class="card-text" style="display: none; padding: 3%;"
												id="topSourcescardbody2">
												<div class="example customeTable"
													id="legendsourceTableunique"
													style="max-height: 218px; overflow: auto; min-height: 218px;"></div>
											</div>
										</div>
										<div class="nirvana-card-color card-footer"
											id="legendsourceTablefooter">
											<div class="example customeTable" id="legendsourceTable"
												style="max-height: 68px; overflow: auto;"></div>
										</div>
									</div>
								</div>
								<div class="col-6">
									<div class="nirvana-card-color card">
										<div class="card-block">
											<br>
											<h4 class="card-title">
												<div class="btn-group pull-right"
													style="margin-left: -25%; margin-top: 0%;">
													<button class="btn dropdown-toggle" data-toggle="dropdown"
														aria-expanded="false" id="buttonchartDestination">
														<a href="#" onclick="get();return false;"><span
															class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																class="fa fa-pie-chart" aria-hidden="true"></i></span></a>
													</button>
													<ul class="dropdown-menu"
														aria-labelledby="dropdownCenterBtn"
														style="min-width: 1%; position: absolute; will-change: transform; top: 0px; left: 56px; transform: translate3d(-50px, 42px, 0px);">
														<li><a class="dropdown-item" href="#"
															onclick="showpiechartDestination();return false;"><span
																class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																	class="fa fa-pie-chart" aria-hidden="true"></i></span></a></li>
														<li><a class="dropdown-item" href="#"
															onclick="showtableinfoDestination();return false;"><span
																class="nirvana-summary-value" style='color: #71aaf1cc;'><i
																	class="fa fa-table" aria-hidden="true"></i></span></a></li>

													</ul>



												</div>

												Top 10 Destination IP&nbsp; <i class="fa fa-spinner fa-spin"
													id="headerspinner9" style="font-size: 24px"></i>
											</h4>
											<div class="card-text" id="topDestinationbody">
												<canvas id="pieChartDestination"></canvas>

											</div>

											<div class="card-text" id="topDestinationbody04"
												style="display: none; min-height: 164px;">
												<center style="margin-top: 24%;">
													<span id="pieChartDestination04"></span>
												</center>

											</div>

											<div class="card-text" style="display: none; padding: 3%;"
												id="topDestinationbody2">
												<div class="example customeTable"
													id="legendTableDestinationunique"
													style="max-height: 218px; overflow: auto; min-height: 218px;"></div>
											</div>
										</div>
										<div class="nirvana-card-color card-footer"
											id="legendTableDestinationdiv">
											<div class="example customeTable" id="legendTableDestination"
												style="max-height: 68px; overflow: auto;"></div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<!-- 					</div> -->

					<!-- 					<div class="row"> -->
					<!-- 						<div class="col-md-3 grid-margin stretch-card"> -->
					<!-- 							<div class="card"> -->
					<!-- 								<div class="card-block"> -->
					<!-- 									<br> -->
					<!-- 									<h4 class="card-title">Top 10 Hosts</h4> -->
					<!-- 									<div class="card-text"> -->
					<%-- 										<canvas id="pieCharthost"></canvas> --%>
					<!-- 									</div> -->
					<!-- 								</div> -->
					<!-- 								<div class="card-footer"> -->
					<!-- 									<div class="customeTable" id="legendTablehost" -->
					<!-- 										style="max-height: 68px; overflow: auto;"></div> -->
					<!-- 								</div> -->
					<!-- 							</div> -->
					<!-- 						</div> -->
					<!-- 						<div class="col-md-3 grid-margin stretch-card"> -->
					<!-- 							<div class="card"> -->
					<!-- 								<div class="card-block"> -->
					<!-- 									<br> -->
					<!-- 									<h4 class="card-title">Top 10 Events</h4> -->
					<!-- 									<div class="card-text"> -->
					<%-- 										<canvas id="pieChartevent"></canvas> --%>
					<!-- 									</div> -->
					<!-- 								</div> -->
					<!-- 								<div class="card-footer"> -->
					<!-- 									<div class="customeTable" id="legendTableevent" -->
					<!-- 										style="max-height: 68px; overflow: auto;"></div> -->
					<!-- 								</div> -->
					<!-- 							</div> -->
					<!-- 						</div> -->
					<!-- 						<div class="col-md-6 grid-margin stretch-card"> -->
					<!-- 							<div class="col-md-12"> -->
					<!-- 								<div class="col-md-6"> -->
					<!-- 									<div class="card" style="height: 50%; width: 220%;"> -->
					<!-- 										<div class="card-body"> -->
					<!-- 											<h4 class="card-title">Event Summary for all Devices - -->
					<!-- 												24 hrs</h4> -->
					<%-- 											<canvas id="datehourChart" width="400" height="120"></canvas> --%>
					<!-- 										</div> -->
					<!-- 									</div> -->
					<!-- 								</div> -->
					<!-- 								<div class="col-md-6"> -->
					<!-- 									<div class="card" style="height: 50%; width: 220%;"> -->
					<!-- 										<div class="card-body"> -->
					<!-- 											<h4 class="card-title">Event Summary for all Devices - -->
					<!-- 												24 hrs</h4> -->
					<!-- 										</div> -->
					<!-- 									</div> -->
					<!-- 								</div> -->
					<!-- 							</div> -->
					<!-- 						</div> -->
					<!-- 					</div> -->
					<!-- ------------------- -->
					<!-- 	<div class="row" style="margin-left: 0%">
						<div class="col-md-9 grid-margin stretch-card"
							style="margin-left: -1%;">

							<div class="nirvana-card-color card">
								<div class="card-body">
									<h4 class="card-title">Threat by Regions</h4>
									<div id="audience-map" class="vector-map"></div>

								</div>
							</div>
						</div>

						<div class="col-3">
							<div class="nirvana-card-color card"
								style="margin-left: -1%; height: 91%; margin-right: -4%;">
								<div class="card-block">
									<br>
									<h4 class="card-title">Threat By Regions</h4>

								</div>
								<div class="nirvana-card-color card-footer">
									<div class="example customeTable" id="map"
										style="overflow-y: auto; height: 136%;"></div>
								</div>
							</div>
						</div>
					</div> -->











					<!-- 	------------------- -->
					<!-- <div class="row">
						<div class="col-md-4 grid-margin stretch-card">
							<div class="nirvana-card-color card">
								<div class="card-body">
									<h4 class="card-title">Top 10 Events</h4>
									<div class="box-body">
										<div class="table-responsive">
											<table class="table" id="EventAllDetails">

												<thead>
													<tr>
														<th width='350px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Rule
															Name</th>
														<th width='350px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Count</th>

													</tr>
												</thead>
											</table>

										</div>

									</div>
								</div>
							</div>
						</div>


						<div class="col-md-4 grid-margin stretch-card">

							<div class="nirvana-card-color card">
								<div class="card-body">
									<h4 class="card-title">Top 10 Hosts</h4>
									<div class="box-body">
										<div class="table-responsive">
											<table class="table" id="EventAllDetails1">

												<thead>
													<tr>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Log
															Source</th>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Rule
															Count</th>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Total</th>

													</tr>
												</thead>
											</table>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="col-md-4 grid-margin stretch-card">

							<div class="nirvana-card-color card">
								<div class="card-body">
									<h4 class="card-title">Top 10 Source IP</h4>
									<div class="box-body">
										<div class="table-responsive">
											<table class="table" id="EventAllDetailssource">

												<thead>
													<tr>
														<th width='20px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">
														</th>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">
															Source IP</th>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Rule
															Count</th>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Total</th>
													</tr>
												</thead>
											</table>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div> -->


					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="editUser" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="modal-dialog" style="width: 150%;">
							<div class="modal-content" style="width: 150%;">
								<div class="modal-header">
									<!--                     <button type="button" class="close" data-dismiss="modal" -->
									<!--                             aria-label="Close"  style="margin-right:10px"> -->
									<!--                         <span aria-hidden="true">&times;</span> -->
									<!--                     </button> -->
									<h4 class="modal-title" id="myLargeModalLabel">Action
										Details</h4>

								</div>
								<div class="modal-body" style="width: fit-content">

									<input type="hidden" name="ip_addresshidden"
										id="ip_addresshidden" /> <input type="hidden"
										name="eventNamehidden" id="eventNamehidden" /> <input
										type="hidden" name="sriphidden" id="sriphidden" /> <input
										type="hidden" name="protocolhidden" id="protocolhidden" /> <input
										type="hidden" name="event_valuehidden" id="event_valuehidden" />
									<input type="hidden" name="event_threathidden"
										id="event_threathidden" /> <input type="hidden"
										name="paramhidden" id="paramhidden" /> <input type="hidden"
										name="valuehidden" id="valuehidden" />

									<!--<form action="">-->
									<div class="row">
										<table class="table table1 table-striped"
											style="width: 120%; border: 1px solid gray;">
											<tr>
												<td><center>Event Parameter</center></td>
											</tr>
											<tr>

												<td><b>Destination :</b> <span id="ip_address"></span></td>
											</tr>
											<tr>
												<td><b> Source : </b><span id="srcip"></span></td>
											</tr>
											<tr>
												<td><b> Threat : </b><span id="event_threat"></span></td>
											</tr>


										</table>
									</div>
									<br>
									<div class="row">
										<div class="col-md-10">
											<table class="table table1 table-striped"
												style="width: 120%; border: 1px solid gray; margin-top: -85%; margin-left: 150%">
												<tr>
													<td><center>Action</center></td>
												</tr>
												<tr>
													<td><label for="event_name">Action Name</label>
														<div id="eventNameDiv" class="form-group"
															style="width: 97%;; height: 35px; color: white; background-color: #2A3038; border: solid transparent;">
															<select id="eventName" tabindex="2"
																onchange="JavaScript:showactionName5(this.value)"
																class="form-control" class="form-group"
																style="margin-left: 5%; width: 97%;; height: 35px; color: white; background-color: #2A3038; border: solid transparent;"
																data-toogle="tooltip" name="eventName">
																<option value="">Please Select</option>
															</select>
														</div></td>
												</tr>
												<tr>
													<td>
														<div id="eventvalueDiv">
															<label>Value </label> <input type="text"
																style="color: white; background-color: #2A3038; width: 100%"
																id="event_value" name="event_value" class="form-control"
																data-toogle="tooltip" readonly="Yes">
														</div>


														</div>
													</td>
												</tr>
												<tr>
													<td>
														<div class="row">
															<div class="col-md-10">

																<label for="event_ipaddress">For</label>
																<div id="event_ipaddressDiv" class="form-group"
																	style="width: 120%;; height: 35px; color: white; background-color: #2A3038; border: solid transparent;">
																	<select class="form-group"
																		style="width: 120%;; height: 35px; color: white; background-color: #2A3038; border: solid transparent;"
																		class="form-control" multiple="multiple"
																		id="eventipaddress" name="eventipaddress"
																		data-toggle="tooltip">
																		<!-- 													<option value="">Please Select</option> -->
																	</select>
																</div>

															</div>
														</div>
													</td>
												</tr>
												<tr>
													<td>

														<div class="col-md-12" id="actionradio">
															<%-- 											 <div  style="margin-left:8%"> --%>
															<label for="ruleaction1">Apply Action: </label> <input
																type="radio" id="ruleaction" name="ruleaction"
																value="thisevent" tabindex="5" checked="checked">This
															Event <input type="radio" id="ruleaction"
																name="ruleaction" value="allevent" tabindex="6">All
															Event


															<!--                                         </div> -->
														</div>
													</td>
												</tr>


											</table>
											<br>
											<div class="row">
												<div style="margin-left: 80%">
													<input type="submit" class="btn btn-primary m-t-10"
														id="submitupdate-btn" name="submitupdate-btn"
														value="Submit">&nbsp;&nbsp;

												</div>
												<br>
											</div>
										</div>
										<div class="col-md-2"></div>
									</div>
								</div>

							</div>
							<div class="modal fade" id="modal-viewRule">
								<div class="modal-dialog modal-lg">
									<div class="modal-content"
										style="width: 50%; align-content: center">
										<div class="modal-header"
											style="color: white !important; background-color: #3c8dbc;">
											<!--                                     <button type="button" class="close" data-dismiss="modal" -->
											<!--                                             aria-label="Close"> -->
											<!--                                         <span aria-hidden="true">&times;</span> -->
											<!--                                     </button> -->
											<h4 class="modal-title" id="antivirusstatus">View
												Message</h4>
										</div>
										<div class="modal-body" style="overflow-y: scroll;">
											<!--<div class="panel panel-primary">-->
											<!--<div class="panel-heading"><b>Add Device</b></div>-->
											<table class="table table1 table-striped">

												<tr>
													<td><b>Message :</b> <span id="msg"></span></td>


												</tr>
											</table>


											<br>
										</div>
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
		src="<%=request.getContextPath()%>/static/assets/js/homeDashboard.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script> --%>


	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->

	<!-- endinject -->
	<!-- Plugin js for this page -->
	<script src="https://code.highcharts.com/highcharts.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>




	<script
		src="https://cdnjs.cloudflare.com/ajax/libs/date-fns/1.30.1/date_fns.js"></script>
	<script
		src="https://cdn.jsdelivr.net/npm/chartjs-adapter-date-fns/dist/chartjs-adapter-date-fns.bundle.min.js"></script>

	<!-- Layout styles -->


	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>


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
		src="<%=request.getContextPath()%>/static/fnFindCellRowIndexes.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/static/assets/js/geograph.js"></script> --%>

</body>
</html>