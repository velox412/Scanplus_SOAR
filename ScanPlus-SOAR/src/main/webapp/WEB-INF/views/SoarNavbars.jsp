<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="ISO-8859-1">
<title>Insert title here</title>
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/assests/css/select2.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/mdi/css/materialdesignicons.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/css/vendor.bundle.base.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">

<!-- 	<link  rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"> -->

<%-- 		<link  rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css"> --%>

<style type="text/css">
.mdi.mdi-home-outline {
	font-size: 48px;
}

.navbar {
	left: 0;
}
</style>

<style>
* {
	box-sizing: border-box;
}

#collapseThreeyyyy .navbar .navbar-menu-wrapper .navbar-nav .nav-item .nav-link i
	{
	font-size: 1rem;
	padding-left: 5px;
}

}
body {
	font: 16px Arial;
}

/*the container must be positioned relative:*/
.autocomplete {
	position: relative;
	display: inline-block;
}

input {
	border: 1px solid transparent;
	background-color: #f1f1f1;
	padding: 10px;
	font-size: 16px;
}

.dropdown-item {
	padding-top: 7px;
}

input[type=text] {
	background-color: black;
	width: 100%;
}

input[type=submit] {
	background-color: DodgerBlue;
	color: #fff;
	cursor: pointer;
}

.autocomplete-items {
	position: absolute;
	border: 1px solid #d4d4d4;
	border-bottom: none;
	border-top: none;
	z-index: 99;
	/*position the autocomplete items to be the same width as the container:*/
	top: 100%;
	left: 20%;
	right: 0;
	width: 30%;
}

.autocomplete-items div {
	padding: 10px;
	cursor: pointer;
	/* 	background-color: black; */
	background-color: #343a40;
	border-bottom: 1px solid #d4d4d4;
}

/*when hovering an item:*/
.autocomplete-items div:hover {
	/* 	background-color: #e9e9e9; */
	background-color: #343a40;
}

/*when navigating through the items using the arrow keys:*/
.autocomplete-active {
	background-color: DodgerBlue !important;
	color: #ffffff;
}

.navbar .navbar-menu-wrapper .count-indicator .count {
	height: 16px;
}

#collapseThreeyyyy .nav-link dropdown-toggle {
	list-style-type: none;
}

.second-nav {
	top: 40px;
}

.navbar .navbar-menu-wrapper {
	height: 40px !important;
}

.glow {
	color: #0000FF;
	text-align: center;
	padding: 0.5rem 1rem;
	-webkit-animation: glow 1s ease-in-out infinite alternate;
	-moz-animation: glow 1s ease-in-out infinite alternate;
	animation: glow 1s ease-in-out infinite alternate;
}

@
-webkit-keyframes glow {from { text-shadow:0030px#0000FF;
	
}

to {
	text-shadow: 0 0 30px #0000FF;
}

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

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
}

.panel-bg {
	background-color: #191c24;
}

.panel-bgpd {
	padding: 4%;
}

.heading-pn {
	width: 392px;
}

a:link {
	text-decoration: none;
}

a:visited {
	text-decoration: none;
	color: #fff;
}

a {
	color: #fff;
	-moz-transition: all 0.2s ease-in;
	-o-transition: all 0.2s ease-in;
	-webkit-transition: all 0.2s ease-in;
	transition: all 0.2s ease-in;
}

.nav-item a:hover {
	color: #3eadf7;
	text-shadow: 0px 0px 30px #3eadf7;
	-moz-transition: all 0.2s ease-in;
	-o-transition: all 0.2s ease-in;
	-webkit-transition: all 0.2s ease-in;
	/* 	-webkit-transform: scale(1.2); */
	transition: all 0.2s ease-in;
}

#collapseThreeyyyy  a:hover {
	color: #3eadf7;
	text-shadow: 0px 0px 30px #3eadf7;
	-moz-transition: all 0.2s ease-in;
	-o-transition: all 0.2s ease-in;
	-webkit-transition: all 0.2s ease-in;
	-webkit-transform: scale(1);
	transition: all 0.2s ease-in;
}

.collapse { &:not (.show) { display:none;
	
}

}
.collapsing {
	height: 0;
	overflow: hidden;
	-moz-transition: all 0.3s ease;
	-o-transition: all 0.3s ease;
	-webkit-transition: all 0.3s ease;
	-webkit-transform: scale(1.2);
}
</style>
</head>
<body>

	<!-- partial:partials/_navbar.jsp -->
	<div id="collapseThreeyyyy" class="collapse show">
		<nav class="navbar p-0 fixed-top d-flex flex-row second-nav collapse">
			<div class="navbar-menu-wrapper flex-grow d-flex align-items-stretch"
				style="height: 35px;">

				<nav class="navbar navbar-expand-lg ">
					<button class="navbar-toggler" type="button" data-toggle="collapse"
						data-target="#navbarSupportedContent"
						aria-controls="navbarSupportedContent" aria-expanded="false"
						aria-label="Toggle navigation">
						<span class="navbar-toggler-icon"></span>
					</button>

					<div class="collapse navbar-collapse" id="navbarSupportedContent">
						<ul class="navbar-nav mr-auto list-unstyled">


							<li class="nav-item dropdown"><a class="nav-link" href="#"
								id="dashboardDropdown" role="button" data-toggle="dropdown"
								aria-haspopup="true" aria-expanded="false"> Dashboard <i
									class="right fas fa-angle-down"></i>
							</a>
								<div class="dropdown-menu" aria-labelledby="navbarDropdown"
									id="ui-basic6">

									<!-- 									<a class="nav-link active" style="font-size: 14px;" -->
									<%-- 										href=" <%=request.getContextPath()%> --%>
									<%-- 														/Playbook/Playbook">Playbooks --%>
									<!-- 									</a>  -->

									<a class="nav-link active" style="font-size: 14px;"
										href=" <%=request.getContextPath()%>
														/dashboard/Actionrule">
										Rule Configuration </a> <a class="nav-link active"
										style="font-size: 14px;"
										href=" <%=request.getContextPath()%>
														/dashboard/TaskStatus">
										Incident Assign </a> <a class="nav-link active"
										style="font-size: 14px;"
										href=" <%=request.getContextPath()%>
										/dashboard/Vulnerability">
										Vulnerability Overview </a> 
<!-- 										<a class="nav-link active" -->
<!-- 										style="font-size: 14px;" -->
<%-- 										href=" <%=request.getContextPath()%> --%>
<%-- 										/dashboard/uploadShiftReport"> --%>
<!-- 										Shift Management </a> -->
											
										<a class="nav-link active"
										style="font-size: 14px;"
										href=" <%=request.getContextPath()%>
										/dashboard/ThreadDataSoar">
										ThreatIntel Data</a>
										
											
										<a class="nav-link active"
										style="font-size: 14px;"
										href=" <%=request.getContextPath()%>
										/dashboard/SOCShift">
										SOC shift Management</a>
										
											<a class="nav-link active" style="font-size: 14px;"
										href=" <%=request.getContextPath()%>
														/dashboard/ImportIntelFeeds">
										Import Intel Feeds </a>
										
										<a class="nav-link active" style="font-size: 14px;"
										href=" <%=request.getContextPath()%>
														/dashboard/ThreatIntelExchange">
										Threat Intel Exchange </a>
										

									<!-- 										 <a class="nav-link active" -->
									<!-- 										style="font-size: 14px;" -->
									<%-- 										href=" <%=request.getContextPath()%>/Playbook/ScaningData"> --%>
									<!-- 										Scan File</a> -->

								</div></li>

							<li class="nav-item dropdown"><a class="nav-link" href="#"
								id="workflowDropdown" role="button" data-toggle="dropdown"
								aria-haspopup="true" aria-expanded="false"> Case Management
									<i class="right fas fa-angle-down"></i>
							</a>

								<div class="dropdown-menu" aria-labelledby="navbarDropdown"
									id="ui-basic7">

									<a class="nav-link active"
										style="font-size: 14px; cursor: pointer;"
										onclick="PlaybookActiveCountTotal()">Playbook Automation</a>

									<!-- 									<a class="nav-link active" style="font-size: 14px;" -->
									<%-- 										href=" <%=request.getContextPath()%>/Playbook/CreatePlaybookWorkFlow">Playbook --%>
									<!-- 										Automation</a>  -->

									<a class="nav-link active" style="font-size: 14px;"
										href=" <%=request.getContextPath()%>/Playbook/playbookResponse">Playbook
										Response</a>

									<!-- 										<a class="nav-link active" style="font-size: 14px;" -->
									<%-- 										href="<%=request.getContextPath()%>/Playbook/Integrations"> --%>
									<!-- 										Integration </a> -->

									<!-- 										 <a class="nav-link active" -->
									<!-- 										style="font-size: 14px;" -->
									<%-- 										href=" <%=request.getContextPath()%>/Playbook/AppCentral">App Central </a>  --%>

									<a class="nav-link active" style="font-size: 14px;"
										href=" <%=request.getContextPath()%>/Playbook/ShowAllCases">Cases</a>

									<!-- 									<a class="nav-link active" style="font-size: 14px;" -->
									<%-- 										href=" <%=request.getContextPath()%>/admin/all_eventDashboard1">Action</a> --%>

									<!-- 									<a class="nav-link active" style="font-size: 14px;" -->
									<%-- 										href=" <%=request.getContextPath()%>/dashboard/osint">OSINT --%>
									<!-- 										/ CVE </a> -->

									<a class="nav-link active" style="font-size: 14px;"
										href=" <%=request.getContextPath()%>/dashboard/cve">CVE/OSINT
									</a>

									<!-- 									 <a class="nav-link active" style="font-size: 14px;" -->
									<%-- 										href=" <%=request.getContextPath()%> --%>
									<%-- 														/Playbook/showmatricsreport">showmatricsreport --%>
									<!-- 									</a>  -->


								</div></li>
							<li class="nav-item dropdown"><a class="nav-link" href="#"
								id="reportDropdown" role="button" data-toggle="dropdown"
								aria-haspopup="true" aria-expanded="false"> Report <i
									class="right fas fa-angle-down"></i>
							</a>
								<div class="dropdown-menu" aria-labelledby="navbarDropdown"
									id="ui-basic8">
									<a class="nav-link active" style="font-size: 14px;"
										href="<%=request.getContextPath()%>/dashboard/ActionReport">
										Action Report </a> <a class="nav-link active"
										style="font-size: 14px;"
										href="<%=request.getContextPath()%>/dashboard/SLPReport">
										SLA Compliance </a>

									<!-- 										<a class="nav-link active" -->
									<!-- 										style="font-size: 14px;" -->
									<%-- 										href="<%=request.getContextPath()%>/dashboard/NotificationSummaryReport"> --%>
									<!-- 										NotificationSummaryReport </a> -->

									<a class="nav-link active" style="font-size: 14px;"
										href=" <%=request.getContextPath()%>
														/Playbook/MTTRMTTD">MTTR
										/ MTTD</a> 
<!-- 										<a class="nav-link active" style="font-size: 14px;" -->
<%-- 										href=" <%=request.getContextPath()%> --%>
<%-- 														/Playbook/KpiReport">System --%>
<!-- 										KPIs </a> -->
										<a class="nav-link active" style="font-size: 14px;"
										href="<%=request.getContextPath()%>/dashboard/PeriodicReporting">
										Periodic Reporting </a>
										
										
										
										<a class="nav-link active" style="font-size: 14px;"
										href="<%=request.getContextPath()%>/dashboard/HealthReport">
										Health Report </a>
										<a class="nav-link active"
										style="font-size: 14px;"
										href=" <%=request.getContextPath()%>
														/admin/LoginAudit">
										Audit Login </a>
										
											<a class="nav-link active" style="font-size: 14px;"
										href="<%=request.getContextPath()%>/dashboard/MultiTypeReport">
										MultiPart Report </a>
										
								</div></li>


							<li class="nav-item dropdown"><a class="nav-link" href="#"
								id="userDropdown" role="button" data-toggle="dropdown"
								aria-haspopup="true" aria-expanded="false">User<i
									class="right fas fa-angle-down"></i>
							</a>

								<div class="dropdown-menu" aria-labelledby="navbarDropdown"
									id="ui-basic9">
									<a class="nav-link active" style="font-size: 14px;"
										href=" <%=request.getContextPath()%>
														/admin/adminuser">Create
										Application User </a>
										<a class="nav-link active" style="font-size: 14px;"
										href="<%=request.getContextPath()%>/dashboard/MailConfiguration1">
										Mail Configuration </a>
										 <a class="nav-link active"
										style="font-size: 14px;"
										href=" <%=request.getContextPath()%>
														/admin/adminviewuser">View
										Application User</a> 
										<a class="nav-link active" style="font-size: 14px;"
										href=" <%=request.getContextPath()%>
														/admin/AddAdIntegration">AD Configuration</a>

									<!-- 												<a class="nav-link active" -->
									<!-- 												style="font-size: 14px;" -->
									<%-- 												href=" <%=request.getContextPath()%> --%>
									<%-- 														/dashboard/flowy">Flowy</a> --%>


									<!-- 											<a class="nav-link active" style="font-size: 14px;" -->
									<%-- 												href=" <%=request.getContextPath()%> --%>
									<%-- 														/dashboard/drawflow">Drawflow</a> --%>

								</div></li>

							<!-- 							<li class="nav-item dropdown"><a class="nav-link" href="#" -->
							<!-- 								id="integrationDropdown" role="button" data-toggle="dropdown" -->
							<!-- 								aria-haspopup="true" aria-expanded="false">Integration<i -->
							<!-- 									class="right fas fa-angle-down"></i> -->
							<!-- 							</a> -->

							<!-- 								<div class="dropdown-menu" aria-labelledby="navbarDropdown" -->
							<!-- 									id="ui-basic10"> -->
							<!-- 									<a class="nav-link active" style="font-size: 14px;" -->
							<%-- 										href=" <%=request.getContextPath()%> --%>
							<%-- 														/dashboard/Integration">API --%>
							<!-- 										Integrations </a> -->
							<!--
 								</div></li> -->

							<li class="nav-item dropdown">
								<!-- 									<a class="nav-link" href="#" --> <!-- 								id="correlationDropdown" role="button" data-toggle="dropdown" -->
								<!-- 								aria-haspopup="true" aria-expanded="false"> Correlation <i -->
								<!-- 									class="right fas fa-angle-down"></i> --> <!-- 							</a> -->

								<div class="dropdown-menu" aria-labelledby="navbarDropdown"
									id="ui-basic10">
									<!-- 											<a class="nav-link active" style="font-size: 14px;" -->
									<%-- 												href=" <%=request.getContextPath()%> --%>
									<%-- 														/dashboard/RecentIncident"> --%>
									<!-- 												Recent Incidents </a> -->
								</div>
							</li>
						</ul>
					</div>
				</nav>
			</div>
		</nav>
	</div>

	<div class="modal fade bs-example-modal-lg modal-default1111"
		id="taskassigned" tabindex="-1" role="dialog"
		aria-labelledby="myLargeModalLabel" aria-hidden="true"
		style="margin-left: 5%">
		<div class="modal-dialog" style="width: 180%;">
			<div class="modal-content"
				style="width: 150%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: -35%">
				<div class="modal-header" style="">
					<button type="button" class="close" data-dismiss="modal"
						aria-label="Close" style="margin-right: -58%; margin-top: -4%">
						<span aria-hidden="true">&times;</span>
					</button>
					<h4 class="modal-title" id="myLargeModalLabel"
						style="margin-right: 40%">You Got A TAsk</h4>
				</div>
				<div class="modal-body" style="overflow-y: scroll;"
					id="taskassigned_div"></div>
			</div>
		</div>
	</div>

	<script
		src="<%=request.getContextPath()%>/resources/assests/js/jquery.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/bootstrap.bundle.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/assests/js/select2.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>

	<!-- 	<script type="text/javascript" -->
	<%-- 		src="<%=request.getContextPath()%>/ATM/js/jqGrid/bootstrap/bootstrap.min.js"></script> --%>

	<%-- <script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/js/vendor.bundle.base.js"></script>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/static/assets/js/off-canvas.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/hoverable-collapse.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/misc.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/settings.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/todolist.js"></script>
	<%-- 	<script
		src="<%=request.getContextPath()%>/static/assets/js/dashboard.js"></script>--%>

	<script
		src="<%=request.getContextPath()%>/static/assets/js/dashboardHeader.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>

	<script>
		$(document)
				.ready(
						function() {
							// Toggle function for each dropdown
							function toggleDropdown(dropdown, dropdownMenu) {
								dropdown.on('click', function(e) {
									e.preventDefault();
									$('.dropdown-menu').not(dropdownMenu)
											.hide();
									dropdownMenu.toggle();
								});
							}

							toggleDropdown($('#dashboardDropdown'),
									$('#ui-basic6'));
							toggleDropdown($('#workflowDropdown'),
									$('#ui-basic7'));
							toggleDropdown($('#reportDropdown'),
									$('#ui-basic8'));
							toggleDropdown($('#userDropdown'),
									$('#ui-basic9'));
							toggleDropdown($('#integrationDropdown'),
									$('#ui-basic10'));

							// ADD THIS: Hide dropdowns when clicking outside
							$(document)
									.on(
											'click',
											function(e) {
												if (!$(e.target).closest(
														'.nav-item.dropdown').length
														&& !$(e.target)
																.closest(
																		'.dropdown-menu').length) {
													$('.dropdown-menu').hide();
												}
											});
						});
		
		
	</script>

	<script>
function PlaybookActiveCountTotal() {
    window.location.href = '<%=request.getContextPath()%>/Playbook/CreatePlaybookWorkFlow';
		}
	</script>

</body>
</html>