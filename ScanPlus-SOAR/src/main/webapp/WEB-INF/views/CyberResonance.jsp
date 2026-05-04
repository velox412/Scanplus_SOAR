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
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/flags32.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/flags32.css">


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
	border-bottom: 1px solid #484f54;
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
.customeTable1 table {
	width: 100%;
	font-size: 90%;
	border-collapse: separate;
}

.datTable table {
	width: 100%;
	font-size: 90%;
	border-collapse: separate;
}

.customeTable1 th {
	background-color: rgb(46, 51, 56);
	text-align: left;
	padding: 5px;
}

.customeTable1 td {
	text-align: left;
	padding: 7px;
	text-align: left;
}

.customeTable1 tr {
	border-bottom: 1px solid #6c757d33;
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

.card-body::-webkit-scrollbar {
	width: 5px;
}

/* Track */
.card-body::-webkit-scrollbar-track {
	box-shadow: inset 0 0 5px #3b4046;
	border-radius: 10px;
}

/* Handle */
.card-body::-webkit-scrollbar-thumb {
	background: #3b4046;
	border-radius: 10px;
}

/* Handle on hover */
.card-body::-webkit-scrollbar-thumb:hover {
	background: #272a2e;
}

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

.l-bg-cyan {
	background: linear-gradient(135deg, #289cf5, #84c0ec) !important;
	color: #fff;
}

.l-bg-green {
	background: linear-gradient(135deg, #1ec75a 0%, #73e3ab 100%) !important;
	color: #fff;
}

.l-bg-orange {
	background: linear-gradient(to right, #fd9617, #f1b866) !important;
	color: #fff;
}

.l-bg-red {
	background: linear-gradient(135deg, #ff0303, #fd9494) !important;
	color: #fff;
}

.highcharts-background {
	fill: #13152a;
}

#container {
	width: 391px;
	height: 300px;
	margin: 0em;
}

.highcharts-grid {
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
			<jsp:include
				page="/WEB-INF/views/CyberresonanceDashboardNavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">

				<div style="margin-left: -9%;"
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper">

					<div class="nirvana-card-color card-footer">
						<div class="row">

							<div class="col-sm-4 col-6">

								<div class="description-block border-right">
									<div class="row" style="padding-left: 1%;">
										<span class="pull-left"
											style="font-weight: bold; font-size: 23px; color: #e97531;">Overall
											Risk Summary</span>
									</div>

									<div class="row" style="padding-right: 12%; width: 98%;">
										<span class="pull-left" id=""
											style="font-size: 13px; color: #9b9b9bd9; padding-top: 1%;">Current
											risk</span>&nbsp;&nbsp;&nbsp;<span class="pull-left"
											style="font-weight: bold; font-size: 18px; color: #ffffff9e;">62/100</span>
									</div>
									<br>
									<div class="row" style="padding: 0%">
										<div class="col-md-6" style="padding: 0;">


											<div class="row" style="width: 100%; padding-left: 3%">

												<div class="col-sm-8" style="padding: 2%;">

													<a onclick="directtodetailpage('Total incidence')"><span
														class="pull-left"
														style="font-size: 16px; text-align: left; color: floralwhite;">Total
															incidence</span></a>
												</div>
												<div class="col-sm-2" style="padding: 0%;">
													<a onclick="directtodetailpage('Total incidence')"><span
														class="pull-left"
														style="font-weight: bold; font-size: 27px; color: #d72b1c;">259</span></a>

												</div>
												<div
													style="border-bottom: 1px solid #575c66 !important; width: 89%;"></div>


											</div>

											<div class="row"
												style="width: 98%; padding-left: 3%; padding-top: 2%;">
												<div class="col-sm-9" style="padding: 2%;">
													<a onclick="directtodetailpage('Resolve incidence')"><span
														class="pull-left"
														style="font-size: 16px; text-align: left; color: floralwhite;">Resolve
															incidence</span></a>
												</div>
												<div class="col-sm-2" style="padding: 0%;">
													<a onclick="directtodetailpage('Resolve incidence')"><span
														class="pull-left"
														style="font-weight: bold; font-size: 27px; color: #29b56f;">68</span></a>

												</div>

											</div>
										</div>
										<div class="col-md-6">
											<div class="row">
												<span class="pull-left"><i
													class="fa fa-level-up fa-2x" aria-hidden="true"
													style="color: #d72b1c;"></i></span>
											</div>
											<div class="row">
												<div class="col-md-12" style="padding: 0;">
													<span class="pull-left" style="color: #d72b1c;">increasing</span>
												</div>
												<div class="col-md-12" style="padding: 0;">
													<span class="pull-left" style="color: #d72b1c;">Extremely</span>
												</div>

											</div>
										</div>

									</div>
								</div>

							</div>

							<div class="col-sm-4 col-6">
								<div class="description-block border-right">
									<div class="row">
										<span class="pull-left"
											style="font-weight: bold; font-size: 23px; color: #e97531;">Asset
											Summary</span>
									</div>

									<div class="row" style="padding-right: 12%; width: 98%;">
										<span class="pull-left" id=""
											style="font-size: 13px; color: #9b9b9bd9; padding-top: 1%;">non-compliant</span>&nbsp;&nbsp;&nbsp;<span
											class="pull-left"
											style="font-weight: bold; font-size: 18px; color: #ffffff9e;">59</span>
									</div>
									<br>

									<div class="row" style="padding: 0%">
										<div class="col-md-6" style="padding: 0;">

											<div class="row" style="width: 100%; padding-left: 3%">

												<div class="col-sm-8" style="padding: 2%;">

													<a onclick="directtodetailpage('Unsecured')"><span
														class="pull-left"
														style="font-size: 16px; text-align: left; color: floralwhite;">Unsecured</span></a>
												</div>
												<div class="col-sm-2" style="padding: 0%;">
													<a onclick="directtodetailpage('Unsecured')"><span
														class="pull-left"
														style="font-weight: bold; font-size: 27px; color: #d72b1c;">158</span></a>

												</div>
												<div
													style="border-bottom: 1px solid #575c66 !important; width: 89%;"></div>


											</div>
											<div class="row"
												style="width: 98%; padding-left: 3%; padding-top: 2%;">
												<div class="col-sm-9" style="padding: 2%;">
													<a onclick="directtodetailpage('Unprotected')"><span
														class="pull-left"
														style="font-size: 16px; text-align: left; color: floralwhite;">Unprotected</span></a>
												</div>
												<div class="col-sm-2" style="padding: 0%;">
													<a onclick="directtodetailpage('Unprotected')"><span
														class="pull-left"
														style="font-weight: bold; font-size: 27px; color: #d72b1c;">48</span></a>

												</div>

											</div>
										</div>
										<div class="col-md-6">
											<div class="row">
												<span class="pull-left"><i
													class="fa fa-level-down fa-2x" aria-hidden="true"
													style="color: #29b56f;"></i></span>
											</div>
											<div class="row">
												<div class="col-md-12" style="padding: 0;">
													<span class="pull-left" style="color: #29b56f;">Decreasing</span>
												</div>
												<div class="col-md-12" style="padding: 0;">
													<span class="pull-left" style="color: #29b56f;">minimally</span>
												</div>

											</div>
										</div>

									</div>

								</div>
							</div>

							<div class="col-sm-4 col-6">
								<div style="margin: 10px 0;">
									<div class="row">
										<span class="pull-left"
											style="font-weight: bold; font-size: 23px; color: #e97531;">Policy
											violation</span>
									</div>

									<div class="row" style="padding-right: 12%; width: 98%;">
										<span class="pull-left" id=""
											style="font-size: 13px; color: #9b9b9bd9; padding-top: 1%;">Total
											violation</span>&nbsp;&nbsp;&nbsp;<span class="pull-left"
											style="font-weight: bold; font-size: 18px; color: #ffffff9e;">256</span>
									</div>
									<br>

									<div class="row" style="padding: 0%">
										<div class="col-md-7" style="padding: 0;">

											<div class="row" style="width: 100%; padding-left: 3%">

												<div class="col-sm-8" style="padding: 2%;">

													<a onclick="directtodetailpage('Assets in violation')"><span
														class="pull-left"
														style="font-size: 16px; text-align: left; color: floralwhite;">Assets
															in violation</span></a>
												</div>
												<div class="col-sm-2" style="padding: 0%;">
													<a onclick="directtodetailpage('Assets in violation')"><span
														class="pull-left"
														style="font-weight: bold; font-size: 27px; color: #d72b1c;">25</span></a>

												</div>
												<div
													style="border-bottom: 1px solid #575c66 !important; width: 89%;"></div>


											</div>
											<div class="row"
												style="width: 98%; padding-left: 3%; padding-top: 2%;">
												<div class="col-sm-9" style="padding: 2%;">
													<a onclick="directtodetailpage('Accounts in violation')"><span
														class="pull-left"
														style="font-size: 16px; text-align: left; color: floralwhite;">Accounts
															in violation</span></a>
												</div>
												<div class="col-sm-2" style="padding: 0%;">
													<a onclick="directtodetailpage('Accounts in violation')"><span
														class="pull-left"
														style="font-weight: bold; font-size: 27px; color: #d72b1c;">62</span></a>

												</div>

											</div>
										</div>
										<div class="col-md-5">
											<div class="row">
												<span class="pull-left"><i
													class="fa fa-level-down fa-2x" aria-hidden="true"
													style="color: #29b56f;"></i></span>
											</div>
											<div class="row">
												<div class="col-md-12" style="padding: 0;">
													<span class="pull-left" style="color: #29b56f;">Decreasing</span>
												</div>
												<div class="col-md-12" style="padding: 0;">
													<span class="pull-left" style="color: #29b56f;">minimally</span>
												</div>

											</div>
										</div>

									</div>

								</div>

							</div>

						</div>
					</div>

					<br>
					<!-- 					<div class="container-fluid"> -->
					<div class="row">
						<div class="col-6">
							<div class="nirvana-card-color card" style="height: 98%;">
								<div class="card-header"
									style="padding-left: 3%; padding-top: 2%; padding-bottom: 1%;">
									<span style="font-weight: 600;">Latest Threat</span> <i
										class="fa fa-spinner fa-spin" id="headerspinner"
										style="font-size: 24px"></i>
								</div>
								<div class="card-body" style="padding: 1%;">

									<div class="box-body"
										style="height: 285px; min-height: 285px; overflow-y: auto;">
										<div class="table-responsive">
											<table class="table" id="EventAllDetails1"
												style="width: 100%">

												<thead>
													<tr>
														<th width='200px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Host
														</th>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Host
															Type</th>

														<th width='200px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Last
															Event</th>
														<th width='300px'
															style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white;">Status</th>

													</tr>
												</thead>
											</table>

										</div>

									</div>
								</div>
							</div>
						</div>
						<div class="col-6">
							<div class="nirvana-card-color card" style="height: 97%;">
								<div class="card-header"
									style="padding-left: 3%; padding-top: 2%; padding-bottom: 1%;">
									<span style="font-weight: 600;">Non Compliant Asset</span>
								</div>

								<div class="card-body"
									style="height: 233px; overflow: auto; padding: 2%;">
									<div class="example customeTable1" id="tableforComplience"></div>
								</div>
							</div>
						</div>
					</div>

					<div class="row">
						<div class="col-md-4" style="padding-top: 0.5%;">
							<div class="card"
								style="background: linear-gradient(to right, #4286f459, #373b445e); color: #fff; height: 100%;">
								<div class="card-body" style="padding: 1%;">
									<div class="row" style="margin-left: 2%;">

										<div class="col-sm-12"
											style="margin-left: 1%; margin-top: 3%;">
											<div class="row">

												<div class="col-sm-4">

													<span style="font-size: 13px;">Threat Severity</span>
													&nbsp; <span style="font-size: 29px; font-weight: bolder;">Critical</span>
												</div>
												<div class="col-sm-7" style="padding: 0%;">
													<div>
														<span style="font-size: 29px; font-weight: bolder;">70%</span>
													</div>

													<div class="progress mt-1 " data-height="10"
														style="height: 10px; background-color: #ffffffa3; border-radius: 8px; margin-top: 7%;">
														<div class="progress-bar l-bg-red" role="progressbar"
															data-width="70%" aria-valuenow="70" aria-valuemin="0"
															aria-valuemax="100" style="width: 70%;"></div>
													</div>

												</div>
											</div>
											<br>

											<div class="row">

												<div class="col-sm-4">

													<span style="font-size: 13px;">Threat Severity </span>
													&nbsp; <span style="font-size: 29px; font-weight: bolder;">Medium</span>
												</div>
												<div class="col-sm-7" style="padding: 0%;">
													<div>
														<span style="font-size: 29px; font-weight: bolder;">25%</span>
													</div>

													<div class="progress mt-1 " data-height="10"
														style="height: 10px; background-color: #ffffffa3; border-radius: 8px; margin-top: 7%;">
														<div class="progress-bar l-bg-cyan" role="progressbar"
															data-width="25%" aria-valuenow="25" aria-valuemin="0"
															aria-valuemax="100" style="width: 25%;"></div>
													</div>

												</div>
											</div>
											<br>

											<div class="row">

												<div class="col-sm-4">

													<span style="font-size: 13px;">Threat Severity</span>
													&nbsp; <span style="font-size: 29px; font-weight: bolder;">Low</span>
												</div>
												<div class="col-sm-7" style="padding: 0%;">
													<div>
														<span style="font-size: 29px; font-weight: bolder;">40%</span>
													</div>

													<div class="progress mt-1 " data-height="10"
														style="height: 10px; background-color: #ffffffa3; border-radius: 8px; margin-top: 7%;">
														<div class="progress-bar l-bg-green" role="progressbar"
															data-width="40%" aria-valuenow="40" aria-valuemin="0"
															aria-valuemax="100" style="width: 40%;"></div>
													</div>

												</div>
											</div>
										</div>
									</div>

								</div>

							</div>

						</div>

						<div class="col-md-4">
							<div class="nirvana-card-color card" style="height: 100%;">
								<div class="row"
									style="position: absolute; left: 8%; top: 16%; width: 129%;">
									<div class="col-md-5">
										<div class="pull-left">
											<span>Threat resolved:</span><br> <span
												style="font-size: 30px;">356</span>
										</div>
									</div>

									<div class="col-md-6">
										<span class="pull-Right"
											style="color: #29b56f; font-size: 21px; font-weight: 600;">+&nbsp;<i
											class="fa fa-angle-double-up" aria-hidden="true"></i>&nbsp;by
											27
										</span>
									</div>
								</div>
								<div class="card-body" style="padding: 0.5%; max-height: 216px;">


									<div>
										<canvas id="chartlinegraghtrengrad" width="700" height="400"></canvas>
									</div>


								</div>
							</div>
						</div>
						<div class="col-md-4">
							<div class="nirvana-card-color card" style="height: 100%;">

								<div class="row"
									style="position: absolute; left: 8%; top: 16%; width: 110%;">
									<div class="col-md-6">
										<span class="pull-Right"
											style="color: #d72b1c; font-size: 21px; font-weight: 600;">+&nbsp;<i
											class="fa fa-angle-double-up" aria-hidden="true"></i>&nbsp;by
											26
										</span>
									</div>
									<div class="col-md-6" style="margin-top: 23%;">
										<div class="pull-left">
											<span>Total Network Gaps:</span><br> <span
												style="font-size: 30px;">356</span>
										</div>
									</div>


								</div>
								<div class="card-body" style="padding: 0.5%; max-height: 216px;">


									<div>
										<canvas id="chartlinegraghtrend" width="700" height="400"></canvas>
									</div>


								</div>

							</div>

						</div>

					</div>
					<br>
					<div class="row">


						<div class="col-md-4" style="">
							<div class="nirvana-card-color card" style="height: 100%;">
								<div class="card-body" style="max-height: 216px;">
									<div class="row">
										<div class="col-md-6"
											style="padding-top: 5%; padding-left: 6%;">
											<span style="font-size: 35px;">Cyber</span><br> <span
												style="font-size: 20px;">Risk Score</span>
										</div>
										<div class="col-md-6">
											<div class="card-text">
												<div id="perhalfpi1"
													style="height: 82px; margin: 0px auto; width: 192px;">
												</div>

												<div class="value"
													style="position: absolute; top: 73%; left: 43%; font-size: 25px;">35%</div>


											</div>
										</div>
									</div>
									<div style="padding-top: 5%; padding-left: 6%;">
										<div class="row" style="padding-top: 1%">
											<span class="pull-left" style=""> SUMMARY</span>
										</div>


										<div class="row" style="line-height: 150%;">
											<div class="col-md-6">
												<span class="pull-left" id=""
													style="font-size: 14px; color: #9b9b9bd9;"> High
													Risk:</span><br> <span class="pull-left" id=""
													style="font-size: 14px; color: #9b9b9bd9;"> Medium
													Risk:</span><br> <span class="pull-left" id=""
													style="font-size: 14px; color: #9b9b9bd9;"> Low
													Risk:</span>

											</div>

											<div class="col-md-1">
												<span class="pull-left" id="midiumcountspan"
													style="font-size: 14px; color: #9b9b9bd9;">100&nbsp;&nbsp;</span><br>
												<span class="pull-left" id="midiumcountspan"
													style="font-size: 14px; color: #9b9b9bd9;">100&nbsp;&nbsp;</span><br>
												<span class="pull-left" id="midiumcountspan"
													style="font-size: 14px; color: #9b9b9bd9;">100&nbsp;&nbsp;</span><br>
											</div>

											<div class="col-md-1" style="padding-left: 6%;">
												<span class="pull-left"><i
													class="fa fa-exclamation-triangle" aria-hidden="true"
													style="color: #e74c3c"></i></span> <span class="pull-left"><i
													class="fa fa-exclamation-triangle" aria-hidden="true"
													style="color: #00bc8c"></i></span> <span class="pull-left"><i
													class="fa fa-exclamation-triangle" aria-hidden="true"
													style="color: #faba2a"></i></span>

											</div>
										</div>

									</div>



								</div>
							</div>
						</div>
						<div class="col-md-2" style="">
							<div class="row">
								<div class="col-md-12" style="padding-bottom: 6%;">
									<div class="nirvana-card-color card" style="height: 100%;">
										<div class="card-body" style="max-height: 100px;">
											<div class="row">
												<div class="col-md-6" style="padding: 0;">
													<span style="font-size: 26px;">Score</span><br> <span
														style="font-size: 18px;">modifier</span>
												</div>
												<div class="col-md-6" style="padding: 0px; margin-top: 4%;">
													<span
														style="font-size: 35px; color: #1ca66f; font-weight: 600;">+
														6%</span>
												</div>
											</div>

										</div>
									</div>
								</div>
							</div>
							<div class="row">
								<div class="col-md-12">
									<div class="nirvana-card-color card" style="height: 100%;">
										<div class="card-body" style="max-height: 100px;">
											<div class="row">
												<div class="col-md-6" style="padding: 0; margin-top: 2%;">
													<span style="font-size: 22px;">Network</span><br> <span
														style="font-size: 18px;">Gaps</span>
												</div>
												<div class="col-md-6"
													style="padding: 0px; padding-left: 7%; margin-top: 4%;">
													<span
														style="font-size: 35px; color: #1ca66f; font-weight: 600;">+
														25</span>
												</div>
											</div>

										</div>
									</div>
								</div>
							</div>
						</div>

						<div class="col-md-4">
							<div class="nirvana-card-color card" style="height: 100%;">
								<div class="card-body" style="max-height: 200px; padding: 1%;">
									<div id="container"></div>

								</div>
							</div>
						</div>
						<div class="col-md-2" style="">
							<div class="row">
								<div class="col-md-12" style="padding-bottom: 6%;">
									<div class="nirvana-card-color card" style="height: 100%;">
										<div class="card-body" style="max-height: 100px;">
											<div>
												<i class="fa fa-search fa-5x" aria-hidden="true"
													style="color: #ffffff25; position: relative; left: -14%; top: -29px;"></i>
											</div>

											<div class="row" style="position: relative; bottom: 210%;">
												<div class="col-md-12"
													style="padding: 0; margin-top: 5%; padding-left: 3%;">
													<span style="font-size: 20px;">Scanned devices</span>
												</div>
												<div class="col-md-12"
													style="padding: 0; margin-top: 5%; padding-left: 3%;">
													<span
														style="font-size: 42px; color: #1ca66f; font-weight: 600;">356</span><span
														style="font-size: 42px; font-weight: 600;">/423</span>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
							<div class="row">
								<div class="col-md-12">
									<div class="nirvana-card-color card" style="height: 100%;">
										<div class="card-body" style="max-height: 100px;">
											<div>
												<i class="fa fa-exclamation-triangle fa-5x"
													aria-hidden="true"
													style="color: #ffffff1a; position: relative; left: -14%; top: -19px;"></i>
											</div>

											<div class="row" style="position: relative; bottom: 210%;">
												<div class="col-md-12"
													style="padding: 0; margin-top: 5%; padding-left: 3%;">
													<span style="font-size: 20px;">Unsecured users</span>
												</div>
												<div class="col-md-12"
													style="padding: 0; margin-top: 5%; padding-left: 3%;">
													<span
														style="font-size: 42px; color: #e74c3c; font-weight: 600;">83</span><span
														style="font-size: 42px; font-weight: 600;">/183</span>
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



		</div>
	</div>


	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />

	<script
		src="<%=request.getContextPath()%>/static/assets/js/CyberResonance.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>


	<!-- 	<script src="https://code.highcharts.com/highcharts.js"></script> -->
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/highcharts.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>



	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.line.js"></script>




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