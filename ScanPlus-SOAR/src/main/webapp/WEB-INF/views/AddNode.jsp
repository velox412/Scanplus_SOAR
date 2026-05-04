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
<style type="text/css">
label:not (.form-check-label ):not (.custom-file-label ) {
	font-size: 0.75rem !important;
}

.multiselect-container {
	/* 	width: 100%; */
	max-height: 200px;
	overflow-x: auto;
	overflow-y: auto;
}

.form-control {
	overflow: scroll;
}
/* div#forscroll{
overflow:scroll;
} */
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

.swal2-icon.swal2-success::after, .swal2-icon.swal2-success::before,
	.swal2-icon.swal2-success .fix {
	background: #191c24;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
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

.card-title {
	float: none !important;
	text-align: center !important;
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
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
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="content-wrapper" style="margin-left: 35%">

					<div class="row">
						<div class="col-md-5 " style="width: 100%">

							<div class="card">

								<div class="card-header">
									<center>
										<h3 class="card-title">Add Device</h3>
									</center>
								</div>


								<div class="card-body">
									<div class="row">

										<div class="col-md-6">
											<div style="margin-left: 8%">
												<label for="deviceipupdate">Device IP</label> <input
													type="text" id="deviceip" name="deviceip"
													style="width: 100%" class="form-control"
													placeholder="Enter Device IP">
											</div>
										</div>
										<div class="col-md-6">

											<label for="deviceidupdate">Device Type</label>
											<!--                                            <input type="text" id="deviceid" name="deviceid" class="form-control" placeholder="Enter Device ID">-->

											<!-- 											 onchange="getDeviceType(this.value);" -->
											<div id="forscroll">
												<select id="deviceid" name="deviceid" class="form-control"
													onchange="getDeviceType(this.value);"
													style="border: 1px solid #6c757d;">
													<!-- <option value="-1">Please Select</option> -->
													<!-- <option value="AhnLab">AhnLab</option>
												<option value="Akamai">Akamai</option>
												<option value="Amazon">Amazon</option>
												<option value="Ambiron">Ambiron</option>
												<option value="Apache">Apache</option>
												<option value="APC">APC</option>
												<option value="Apple">Apple</option>
												<option value="ApplicationSecurity">Application
													Security</option>
												<option value="ArborNetworks">Arbor Networks</option>
												<option value="ArpeggioSoftware">Arpeggio Software</option>
												<option value="ArrayNetworks">Array Networks</option>
												<option value="ArubaNetworks">Aruba Networks</option>
												<option value="avayarouter">Avaya</option>
												<option value="allien_device">Allien Device</option>
												<option
													value="A10 Load Balancer And Web Application Firewall">A10
													Load Balancer And Web Application Firewall</option>
												<option
													value="Accellion Secure File Transfer Using Https And SFTP">Accellion
													Secure File Transfer Using Https And SFTP</option>
												<option value="Actiance Unified Security Gateway">Actiance
													Unified Security Gateway</option>
												<option value="ActiveScout">ActiveScout</option>
												<option value="Adtran Atlas Switch">Adtran Atlas
													Switch</option>
												<option value="Adtran NetVanta Router">Adtran
													NetVanta Router</option>
												<option value="Aerohive Log">Aerohive Log</option>
												<option value="Airwatch">Airwatch</option>
												<option value="AIX Syslog">AIX Syslog</option>
												<option value="Alcatel-Lucent OmniSwitch">Alcatel-Lucent
													OmniSwitch</option>
												<option value="Allied Telesis Routers And Switches">Allied
													Telesis Routers And Switches</option>
												<option value="Append Text To File Active Response">Append
													Text To File Active Response</option>
												<option value="AppWall">AppWall</option>
												<option value="Arista Switches">Arista Switches</option>
												<option value="Array APV 1600">Array APV 1600</option>
												<option value="Aruba Airwave Management Platform">Aruba
													Airwave Management Platform</option>
												<option value="Aruba ClearPass Policy Manager">Aruba ClearPass Policy Manager</option>
												<option value="Aruba Wireless Access Point">Aruba Wireless Access Point</option>
												<option value="Aruba2930">Aruba2930</option>
												<option value="AudioCodes Mediant SBC">AudioCodes Mediant SBC</option>
												<option value="Avaya SBC">Avaya SBC</option>
												<option
													value="Avaya/Nortel VSP 7000 Ethernet Routing Switch">Avaya/Nortel VSP 7000 Ethernet Routing Switch</option>
												<option value="Axcient Unified Management Console (UMC)">Axcient Unified Management Console (UMC)</option>
												<option value="AXIA Ethernet Switch">AXIA Ethernet Switch</option>
												<option value="Azure Multi-Factor Authentication Server">Azure Multi-Factor Authentication Server</option>
												<option value="Barracuda Admin">Barracuda Admin</option>
												<option value="Barracuda Load Balancer ADC">Barracuda Load Balancer ADC</option>
												<option value="Barracuda Mail Archiver">Barracuda Mail Archiver</option>
												<option value="Barracuda NG Firewall (Phion Netfence)">Barracuda NG Firewall (Phion Netfence)</option>
												<option value="Barracuda Spam Firewall">Barracuda Spam Firewall</option>
												<option value="Barracuda SSL VPN Connector">Barracuda SSL VPN Connector</option>
												<option value="Barracuda Web Application Firewall">Barracuda Web Application Firewall</option>
												<option value="Barracuda Web Filter">Barracuda Web Filter</option>
												<option value="Barracuda Web Security Gateway">Barracuda Web Security Gateway</option>
												<option value="Bind">Bind</option>
												<option value="Bit9 Parity V5+ Syslog">Bit9 Parity V5+ Syslog</option>
												<option value="Blade RackSwitch">Blade RackSwitch</option>
												<option value="Blue Coat PacketShaper">Blue Coat PacketShaper</option>
												<option value="Blue Coat Proxy SG Web Access">Blue Coat Proxy SG Web Access</option>
												<option value="Bluesocket VWLAN">Bluesocket VWLAN</option>
												<option value="Bomgar Appliance">Bomgar Appliance</option>
												<option value="Borderware Firewall">Borderware Firewall</option>
												<option value="Brocade Iron Series">Brocade Iron Series</option>
												<option value="Brocade VDX Switches">Brocade VDX Switches</option>
												<option value="Brocade Vyatta Router">Brocade Vyatta Router</option>
												<option value="Bunyan Admin/DS Logging">Bunyan Admin/DS Logging</option>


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
												<option value="DigitalChinaNetworks">Digital China
													Networks</option>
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
												<option value="PaloAltoNetworks">Palo Alto Networks</option>
												<option value="Pirean">Pirean</option>
												<option value="PostFix">PostFix</option>
												<option value="ProFTPd">ProFTPd</option>
												<option value="Proofpoint">Proofpoint</option>
												<option value="PulseSecure">Pulse Secure</option>
												<option value="Radware">Radware</option>
												<option value="Raz-LeeiSecurity">Raz-Lee iSecurity</option>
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
												<option value="StartentNetworks">Startent Networks</option>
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
												<option value="Oracle Communications Subscriber-Aware Load Balancer And Session Border Controller (SBC) Parts Of Oracle ACME">Oracle Communications Subscriber-Aware Load Balancer And Session Border Controller (SBC) Parts Of Oracle ACME</option> -->

												</select>
											</div>
										</div>
									</div>
									<div class="row">
										<div class="col-md-6">
											<label for="sevieritytype" style="margin-left: 15px">Device
												SubType</label>
											<!--                                                                          <div  id="SetsevieritytypeOfSource" class="form-control" >  -->
											<div id="sourceSevierity">
												<select id="devicesubtype" name="devicesubtype"
													style="height: 39px; width: 94%; margin-left: 15px"
													data-toogle="tooltip">
													<option value="-1">Please Select Device SubType</option>

												</select>
											</div>
											<!--                                      </div>   -->
										</div>
									</div>
									<div class="row">

										<div class="col-md-6">
											<div style="margin-left: 8%">
												<label for="deviceipupdate">Device ID</label> <input
													type="text" id="deviceid_1" name="deviceid_1"
													class="form-control" placeholder="Enter Device ID">
											</div>
										</div>
										<div class="col-md-6">
											<label for="siteaddressupdate">Site Address</label> <input
												type="text" id="siteaddress" name="siteaddress"
												class="form-control" placeholder="Enter Site Address">
										</div>

									</div>
									<div class="row">
										<div class="col-md-6">
											<div style="margin-left: 8%">
												<label for="locationupdate">Branch Name</label> <input
													type="text" id="location" name="location"
													class="form-control" placeholder="Enter Branch">
											</div>
										</div>
										<div class="col-md-6">
											<label for="regionnameupdate">Region Name</label> <br> <select
												id="regionname" name="regionname" class="form-control"
												style="border: 1px solid #6c757d;">
												<option value="-1">Please Select</option>
												<option value="east">East</option>
												<option value="west">West</option>
												<option value="north">North</option>
												<option value="south">South</option>
											</select>
										</div>

									</div>
									<div class="row">
										<div class="col-md-6">
											<div style="margin-left: 8%">
												<label for="cityupdate">City</label> <input type="text"
													id="city" name="city" class="form-control"
													placeholder="Enter City">
											</div>

										</div>
										<div class="col-md-6">
											<label for="pincodeupdate">Pin Code</label> <input
												type="number" id="pincode" name="pincode"
												class="form-control" placeholder="Enter Pin Code">
										</div>
									</div>

									<div class="row">
										<div class="col-md-6">
											<div style="margin-left: 8%">
												<label for="customerupdate">Customer</label> <input
													type="text" id="customer" name="customer"
													class="form-control" placeholder="Enter Customer Name">
											</div>
										</div>
										<div class="col-md-6">
											<label for="subcustomerupdate">Sub Customer</label> <input
												type="text" id="subcustomer" name="subcustomer"
												class="form-control" placeholder="Enter Sub Cutomer Name">
										</div>
									</div>
									<br>
									<div class="row">
										<div class="col-md-4"></div>
										<div class="col-md-6">
											<input type="button" class="btn btn-primary m-t-10"
												id="submitdevice" name="submitdevice" value="Submit">&nbsp;&nbsp;
											<input type="button" class="btn btn-primary m-t-10"
												id="resetid" name="resetid" value="Reset">
										</div>
									</div>


								</div>
							</div>
						</div>

					</div>
				</div>




				<!-- content-wrapper ends -->
				<!-- partial:partials/_footer.jsp -->
				<!-- 			<div> -->
				<%-- 			<jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>
				<!-- 			</div> -->
				<!-- partial -->

				<!-- main-panel ends -->

				<!-- page-body-wrapper ends -->
			</div>
		</div>
	</div>
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />


	<script src="<%=request.getContextPath()%>/static/assets/js/AddNode.js"></script>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/highcharts.js"></script> --%>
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

	</script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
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
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
	<script type="text/javascript">
		window.onload = function() {
			$('#admin').show();
			$('#report').hide();

		}
	</script>
	<script>
		$("#password + .mdi").on("click", function() {
			$(this).toggleClass("mdi-eye-off");
			var type = $("#password").attr("type");
			if (type == "text") {
				$("#password").attr("type", "password");
			} else {
				$("#password").attr("type", "text");
			}
		});

		$("#cpassword + .mdi").on("click", function() {
			$(this).toggleClass("mdi-eye-off");
			var type = $("#cpassword").attr("type");
			if (type == "text") {
				$("#cpassword").attr("type", "password");
			} else {
				$("#cpassword").attr("type", "text");
			}
		});

		$(function() {
			w3
			$('#treeDiv').hide();
		});
	</script>
	<script type="text/javascript">
		window.onload = function() {
			var html = '<font style="font-size: 13px"> Admin Panel</font>';
			document.getElementById("b1").innerHTML = html;
		}
	</script>

</body>
</html>