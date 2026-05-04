<%@ page contentType="text/html; charset=UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>Add Connector</title>

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css"> --%>
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<!-- Date Picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css">
<!-- Date Time Picker -->
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.css">
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
	rel="stylesheet" type="text/css">
<!-- Daterange picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<!-- inject:css -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<!-- Font Awesome Icons -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/bs-stepper.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/bootstrap-table.min.css"
	rel="stylesheet" type="text/css">
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">

/*  td { word-wrap: break-word;max-width:2000px; }              */
</style>
<style type="text/css">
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

.dark-mode































 































.custom-file-label
,
.dark-mode































 































.custom-file-label






























































:






























































:after
,
.dark-mode
























































.form-control
























































:not




























 




























(
.form-control-navbar




























 




























)
:not




























 




























(
.form-control-sidebar





























	




























)
:not




























 




























(
.is-invalid




























 




























)
:not




























 




























(
:focus




























 




























)
{
/* border-color: #6c757d; */
border
























































:




























 




























1
px




























 




























solid




























 




























#6c757d
























































;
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
	font-weight: bold;
}

td.details-control {
	background:
		url('https://datatables.net/examples/resources/details_open.png')
		no-repeat center center;
	cursor: pointer;
}

tr.shown td:first-child {
	background:
		url('https://datatables.net/examples/resources/details_close.png')
		no-repeat center center;
}

tr.details td.details-control {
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
.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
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
	border-right: 0xp solid #ffffff !important;
}

.nirvana-content-bg-color {
	background-color: #1e1e2f !important;
}

.nirvana-stick-to-top {
	/* border-top: 2px solid #3365f1 !important; */
	padding: 0px 0.75rem !important;
}
table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td {
    border-bottom-width: 0;
    font-size: 12px;
}
.dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus) {
    border-color: #6c757d00;
    background-color: #6c757d38;
}
.btn-group > .btn:not(:last-child):not(.dropdown-toggle){
	border-top-right-radius: 4;
	border-bottom-right-radius: 4;
	background-color: seagreen;
}
.row {
    display: flex;
    flex-wrap: wrap;
    margin-right: -0.75rem;
    margin-left: -0.75rem;
    padding: 7px;
}
.dark-mode select {
    background-color: #343a40;
    color: #fff;
    border-color: #6c757d;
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
	<div class="nirvana-content-bg-color container-scroller" style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<!-- partial:partials/_navbar.jsp -->
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper" style="margin-left: -9%;">
					<div>
						<div class="row">
							<div class="nirvana-card-color card" style="width: 73%; margin-left: 21%;">
								<div class="card-header">
									<center>
										<h3 class="card-title">Add Connector</h3>
									</center>
								</div>
								<div class="card-body">
									<div>
										<button id="editConnector"
											style="float: right;margin-top: 0%;background-color: #27293b;color: #fff;border-color: #6c757d00;height: 30px;">
											<i class="fa fa-cog" aria-hidden="true"
												onclick="editConnector();"></i>
										</button>
										<table class="table table-bordered table-hover"
											id="addConnector" style="width: 100%">
											<col style="width: 5%">
											<col style="width: 5%">
											<thead>
												<tr>
													<th></th>
													<th>IP ADDRESS</th>
													<th>Device Type</th>
													
												</tr>
											</thead>
										</table>
									</div>
								</div>
							</div>
						</div>

						<div class="modal fade bs-example-modal-lg modal-default1111"
							id="editConnectorModel" tabindex="-1" role="dialog"
							aria-labelledby="myLargeModalLabel" aria-hidden="true"
							style="margin-left: 5%">
							<div class="modal-dialog" style="width: 400%;">
								<div class="nirvana-card-color modal-content"
									style="width: 100%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -8%; margin-top: 18%;">
									<div class="modal-header"
										style="background-color: #337AB7; padding: 0.3rem 1rem">
										<button type="button" class="close" data-dismiss="modal"
											aria-label="Close"
											style="margin-right: -72%; margin-top: -3%">
											<span aria-hidden="true">&times;</span>
										</button>
										<h4 class="modal-title" style="margin-right: 42%"
											id="myLargeModalLabel">Edit Connector</h4>

									</div>
									<div class="modal-body">
										<div>
											<div>
												<font style="font-size: 13px; color: white;"> <b
													style="color: white;">IP Address: </b> <b><span><lable
																style="color: white;" id="ipaddress"></lable></span></b>
												</font>
											</div>
											<table class="table table-bordered table-hover"
												id="addConnectorEditDetails" style="width: 100%">
												<col style="width: 5%">
												<col style="width: 5%">
												<thead>
													<tr>
														<th>Connector</th>
														<th>Status</th>
													</tr>
												</thead>
											</table>
											<br>
											<button id="addConnector"
												style="float: left; margin-top: 0%;" class="btn btn-default">
												<i class="fa fa-plus" aria-hidden="true"
													onclick="addConnector();"></i>
											</button>
											<br> <br>
											<div id="addConnectorDiv" style="display: none;">
												<div class="row">
													<div class="col-md-6">
														<label>Connector Type</label> <select id="connectorType"
															name="connectorType" class="form-control"
															onchange="getConnectorType(this.value);"
															style="border: 1px solid #6c757d;">
															<option value="-1">Please Select</option>
															<option value="syslog">Syslog</option>
															<option value="agent">Agent</option>
															<option value="wmic">Wmic</option>
															<option value="api">API</option>
														</select>
													</div>
													<div class="col-md-6"></div>
												</div>
												<br>
												<div class="row" id="deviceTypeDiv" style="display: none;">
													<div class="col-md-6">
														<label>Device Type</label> <select id="devicetype"
															name="devicetype" class="form-control"
															onchange="getDeviceType(this.value);"
															style="border: 1px solid #6c757d;">
															<option value="-1">Please Select</option>
															<option value="AhnLab">AhnLab</option>
															<option value="Akamai">Akamai</option>
															<option value="Amazon">Amazon</option>
															<option value="Ambiron">Ambiron</option>
															<option value="Apache">Apache</option>
															<option value="APC">APC</option>
															<option value="Apple">Apple</option>
															<option value="ApplicationSecurity">Application
																Security</option>
															<option value="Arbor Networks">Arbor Networks</option>
															<option value="Arpeggio Software">Arpeggio
																Software</option>
															<option value="ArrayNetworks">Array Networks</option>
															<option value="ArubaNetworks">Aruba Networks</option>
															<option value="avayarouter">Avaya</option>
															<option value="allien_device">Allien Device</option>

															<option value="BalaBitITSecurity">BalaBit IT
																Security</option>
															<option value="barracuda">Barracuda Networks</option>
															<option value="BlueCatNetworks">BlueCat Networks</option>
															<option value="BlueCoat">Blue Coat</option>
															<option value="Box">Box</option>
															<option value="BridgewaterSystems">Bridgewater
																Systems</option>
															<option value="Brocade">Brocade</option>
															<option value="CA">CA</option>
															<option value="Centrify">Centrify</option>
															<option value="CarbonBlack">Carbon Black</option>
															<option value="CheckPoint">Check Point</option>
															<option value="Cilasoft">Cilasoft</option>
															<option value="cisco">Cisco</option>
															<option value="ciscofirewall">Cisco Firewall</option>
															<option value="Citrix">Citrix</option>
															<option value="Cloudera">Cloudera</option>
															<option value="Cloudflare">Cloudflare</option>
															<option value="CloudPassage">CloudPassage</option>
															<option value="CrowdStrike">CrowdStrike</option>
															<option value="CorreLog">CorreLog</option>
															<option value="CRYPTOCard">CRYPTOCard</option>
															<option value="CyberGuard">CyberGuard</option>
															<option value="CyberArk">CyberArk</option>
															<option value="Damballa">Damballa</option>
															<option value="DigitalChinaNetworks">Digital
																China Networks</option>
															<option value="DGTechnology">DG Technology</option>
															<option value="dellrouter">Dell Router</option>
															<option value="ESET">ESET</option>
															<option value="Extreme">Extreme</option>
															<option value="Enterprise-IT-Security.com">Enterprise-IT-Security.com</option>
															<option value="Epic">Epic</option>
															<option value="Exabeam">Exabeam</option>
															<option value="ExtremeNetworks">Extreme Networks</option>
															<option value="F5Networks">F5 Networks</option>
															<option value="FairWarning">Fair Warning</option>
															<option value="Fasoo">Fasoo</option>
															<option value="FidelisSecuritySystems">Fidelis
																Security Systems</option>
															<option value="FireEye">FireEye</option>
															<option value="FreeRADIUS">FreeRADIUS</option>
															<option value="Forcepoint">Forcepoint</option>
															<option value="ForeScout">ForeScout</option>
															<option value="fortigate">Fortinet</option>
															<option value="Foundry">Foundry</option>
															<option value="genua">genua</option>
															<option value="Google">Google</option>
															<option value="GreatBay">Great Bay</option>
															<option value="H3CTechnologies">H3C Technologies</option>
															<option value="HBGary">HBGary</option>
															<option value="HewlettPackardEnterprise">Hewlett
																Packard Enterprise</option>
															<option value="HoneycombTechnologies">Honeycomb
																Technologies</option>
															<option value="huawei">Huawei</option>
															<option value="hperouter">HPE</option>
															<option value="IBM">IBM</option>
															<option value="Illumio">Illumio</option>
															<option value="Imperva">Imperva</option>
															<option value="InfobloxNIOS">Infoblox NIOS</option>
															<option value="InternetSystemsConsortium">Internet
																Systems Consortium (ISC)</option>
															<option value="IntersectAlliance">Intersect
																Alliance</option>
															<option value="iT-CUBE">iT-CUBE</option>
															<option value="Itron">Itron</option>
															<option value="junniper">Juniper Networks</option>
															<option value="Kaspersky">Kaspersky</option>
															<option value="Kubernetes">Kubernetes</option>
															<option value="Kisco">Kisco</option>
															<option value="Lastline">Lastline</option>
															<option value="Lieberman">Lieberman</option>
															<option value="LightCyber">LightCyber</option>
															<option value="linux_device">Linux</option>
															<option value="McAfee">McAfee</option>
															<option value="MetaInfo">MetaInfo</option>
															<option value="windows-server">Microsoft</option>
															<option value="Motorola">Motorola</option>
															<option value="NCCGroup">NCC Group</option>
															<option value="Niara">Niara</option>
															<option value="NetApp">NetApp</option>
															<option value="Netgate">Netgate</option>
															<option value="Netskope">Netskope</option>
															<option value="NGINX">NGINX</option>
															<option value="Niksun">Niksun</option>
															<option value="Nokia">Nokia</option>
															<option value="Nominum">Nominum</option>
															<option value="Nortel">Nortel</option>
															<option value="Novell">Novell</option>
															<option value="ObserveIT">ObserveIT</option>
															<option value="Okta">Okta</option>
															<option value="Onapsis">Onapsis</option>
															<option value="OpenBSDProject">OpenBSD Project</option>
															<option value="OpenLDAPFoundation">Open LDAP
																Foundation</option>
															<option value="OpenSource">Open Source</option>
															<option value="OpenStack">OpenStack</option>
															<option value="Oracle">Oracle</option>
															<option value="N/A">N/A</option>
															<option value="OSSEC">OSSEC</option>
															<option value="PaloAltoNetworks">Palo Alto
																Networks</option>
															<option value="Pirean">Pirean</option>
															<option value="PostFix">PostFix</option>
															<option value="ProFTPd">ProFTPd</option>
															<option value="Proofpoint">Proofpoint</option>
															<option value="PulseSecure">Pulse Secure</option>
															<option value="Radware">Radware</option>
															<option value="Raz-LeeiSecurity">Raz-Lee
																iSecurity</option>
															<option value="RedbackNetworks">Redback Networks</option>
															<option value="Resolution1">Resolution1</option>
															<option value="Riverbed">Riverbed</option>
															<option value="RSA">RSA</option>
															<option value="SafeNet">SafeNet</option>
															<option value="Salesforce">Salesforce</option>
															<option value="SamhainLabs">Samhain Labs</option>
															<option value="SAP">SAP</option>
															<option value="Seculert">Seculert</option>
															<option value="Sentrigo">Sentrigo</option>
															<option value="SkyhighNetworks">Skyhigh Networks</option>
															<option value="SolarWinds">SolarWinds</option>
															<option value="sonicwall">SonicWALL</option>
															<option value="Sophos">Sophos</option>
															<option value="Sourcefire">Sourcefire</option>
															<option value="Splunk">Splunk</option>
															<option value="Squid">Squid</option>
															<option value="StartentNetworks">Startent
																Networks</option>
															<option value="STEALTHbitsTechnologies">STEALTHbits
																Technologies</option>
															<option value="Sun">Sun</option>
															<option value="Sybase">Sybase</option>
															<option value="Symantec">Symantec</option>
															<option value="Symark">Symark</option>
															<option value="SysFlow">SysFlow</option>
															<option value="ThreatGRID">ThreatGRID</option>
															<option value="TippingPoint">TippingPoint</option>
															<option value="TopLayer">Top Layer</option>
															<option value="TrendMicro">Trend Micro</option>
															<option value="Tripwire">Tripwire</option>
															<option value="TroposNetworks">Tropos Networks</option>
															<option value="Trusteer">Trusteer</option>
															<option value="VectraNetworks">Vectra Networks</option>
															<option value="Verdasys">Verdasys</option>
															<option value="Vericept">Vericept</option>
															<option value="VMware">VMware</option>
															<option value="Vormetric">Vormetric</option>
															<option value="Watchguard">Watchguard</option>
															<option value="Websense">Websense</option>
															<option value="Zscaler">Zscaler</option>
														</select>
													</div>
													<div class="col-md-6">
														<label for="sevieritytype" style="margin-left: 15px">Device
															SubType</label>
														<div id="sourceSevierity">
															<select id="devicesubtype" name="devicesubtype"
																class="form-control" style="border: 1px solid #6c757d;"
																data-toogle="tooltip">
																<option value="-1">Please Select Device SubType
																</option>
															</select>
														</div>
													</div>
													<br> <br>
													<div class="col-lg-12"
														style="margin-left: 32%; margin-top: 3%;">
														<input type="submit" class="btn btn-primary m-t-10"
															id="addSyslogConnector" name="addSyslogConnector"
															value="Submit" tabindex="9">&nbsp; <input
															type="reset" class="btn btn-primary m-t-10"
															id="addSyslogConnectorReset" name="addfilterreset" value="Reset"
															tabindex="10">
													</div>
												</div>
												<br>
												<div class="row" id="apiSelectDiv" style="display: none;">
													<div class="col-md-6">
														<label>API</label>
														<div class="form-group" id="apiDiv">
															<select id="api" tabindex="2" class="form-control"
																style="" data-toogle="tooltip" name="api">
															</select>
														</div>
													</div>
													<div class="col-md-6"></div>
													<br> <br>
													<div class="col-lg-12"
														style="margin-left: 32%; margin-top: 3%;">
														<input type="submit" class="btn btn-primary m-t-10"
															id="addAPIConnector" name="addAPIConnector"
															value="Submit" tabindex="9">&nbsp; <input
															type="reset" class="btn btn-primary m-t-10"
															id="addAPIConnectorReset" name="addfilterreset" value="Reset"
															tabindex="10">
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
	</div>
	̥
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<script
		src="<%=request.getContextPath()%>/static/assets/js/AddConnector.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/js/bs-stepper.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/bootstrap-table.min.js"></script>
	<!-- Datepickeer -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<!-- datepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>
	<%-- <script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script> --%>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>


	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script> --%>
	<%-- <script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>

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
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.select.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
</body>
</html>