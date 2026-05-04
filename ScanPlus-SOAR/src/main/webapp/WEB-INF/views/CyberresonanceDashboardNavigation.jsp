<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="ISO-8859-1">
<title>Insert title here</title>
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/mdi/css/materialdesignicons.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/css/vendor.bundle.base.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">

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
	-webkit-transform: scale(1.2);
	transition: all 0.2s ease-in;
}
</style>
</head>
<body>





	<nav class="navbar p-0 fixed-top d-flex flex-row">
		<div class="navbar-menu-wrapper flex-grow d-flex align-items-stretch">




			<ul class="navbar-nav w-100">

				<li class="nav-item nav-settings d-none d-lg-block"><a
					class="nav-link"
					href="<%=request.getContextPath()%>/login/UserHome"> <i
						class="mdi mdi-home-outline" style="width: 100%"></i>

				</a></li>

				<li class="nav-item w-60">
					<!-- 					<form autocomplete="off" --> <!-- 						class="nav-link mt-2 mt-md-0 d-none d-lg-flex search"> -->
					<!-- 						<input type="hidden" name="ip_addresshidden" id="ip_addresshidden" /> -->
					<!-- 						<input type="text" name="deviceIP" id="deviceIP" --> <!-- 							style="color: white" class="form-control" placeholder="Search"> -->
					<!-- 						&nbsp;&nbsp; <a href="#"><samp id="ipDetails" --> <!-- 								onclick="searchIP();"> -->
					<!-- 								<i class="mdi mdi-magnify" style="font-size: 200%"></i> -->
					<!-- 							</samp></a> --> <!-- 					</form> -->

					<ul class="navbar-nav me-auto mb-2 mb-lg-0">
						<li class="nav-item"><a class="nav-link"
							href="<%=request.getContextPath()%>/login/UserHome">Dashboard</a></li>
						<li class="nav-item"><a class="nav-link"
							href="<%=request.getContextPath()%>/geographicaldashboard/geographicaldashboardhome">Event</a>
						</li>
						<li class="nav-item"><a class="nav-link"
							href="<%=request.getContextPath()%>/devicetypedashboard/devicetypedashboardhome">Host</a></li>
						<!-- 						<li class="nav-item"><a class="nav-link" -->
						<%-- 							href="<%=request.getContextPath()%>">Health</a></li> --%>
					</ul>
				</li>

				<li class="nav-item w-100">
					<div class="formargin">
						<div id="navbar-collapse"
							style="text-align: center; padding-top: 5%;">
							<!-- 							<a class="nav-link" -->
							<%-- 								href="<%=request.getContextPath()%>/login/UserHome"> <b --%>
							<!-- 								class="text-danger"><font style="font-size: 24px"> -->
							<!-- 										ScanPlus</font> -->
							<!-- 										</b> -->
							<!-- 										<br> -->
							<!-- 										<b class="text-primary" > -->
							<!-- 										<font -->
							<!-- 									style="font-size: 12px;">Security Information & Event Management</font></b> -->
							<!-- 									</a>  -->
							<a class="nav-link"
								href="<%=request.getContextPath()%>/dashboard/CyberResonance#no-back-button">
								<img
								src="<%=request.getContextPath()%>/resources/LoginPage/images/cyberresonancelogog-01.png"
								height="53" alt="logo">
							</a> <span id="b1" style="display: none"></span> &nbsp; <span
								id="b12" style="font-size: 13px; display: none"> </span><span
								id="b11" style="font-size: 13px; display: none"> </span>

							<%-- 							<fmt:formatDate type="date" value="<%=new java.util.Date()%>" /> --%>
							</p>
						</div>
					</div>
				</li>


			</ul>
			<ul class="navbar-nav navbar-nav-right">


				<!-- 						/task assign -->
				<li class="nav-item nav-settings d-none d-lg-block"><a
					class="nav-link count-indicator dropdown-toggle"
					href="<%=request.getContextPath()%>/dashboard/UnparsedMessages"><i
						class="mdi mdi-alert"></i></a></li>
				<li class="nav-item nav-settings d-none d-lg-block"
					id="showtask_list_div"></li>

				<!-- 						/dashboard/eventlisting_ip/all -->
				<li class="nav-item nav-settings d-none d-lg-block"><a
					class="nav-link count-indicator dropdown-toggle"
					href="<%=request.getContextPath()%>/dashboard/eventlisting_ip/all">
						<i class="mdi mdi-bell" title="Notifications"></i> <span
						class="count bg-danger" id="notification"
						style="color: white; font-weight: 900;"></span>
				</a></li>
				<li class="nav-item dropdown d-none d-lg-block">
					<!-- 	<a
					class="nav-link btn btn-success create-new-button"
					id="createbuttonDropdown" data-toggle="dropdown"
					aria-expanded="false" href="#">Dashboard <i
						class="mdi mdi-arrow-down-drop-circle" style="font-size: 14px;"></i></a> -->
					<div
						class="dropdown-menu dropdown-menu-right navbar-dropdown preview-list"
						aria-labelledby="createbuttonDropdown">
						<h6 class="p-3 mb-0">Dashboard</h6>
						<div class="dropdown-divider"></div>
						<div class="header-top-menu tabl-d-n" id="header1">
							<!-- 						<a class="dropdown-item preview-item" -->
							<%-- 							href="<%=request.getContextPath()%>/healthdashboard/healthdashboardhome"> --%>
							<!-- 							<div class="preview-thumbnail"> -->
							<!-- 								<div class="preview-icon bg-dark rounded-circle"> -->
							<!-- 									<i class="mdi mdi-file-outline text-primary"></i> -->
							<!-- 								</div> -->
							<!-- 							</div> -->
							<!-- 							<div class="preview-item-content"> -->
							<!-- 								<p class="preview-subject ellipsis mb-1">Health Dashboard</p> -->
							<!-- 							</div> -->
							<!-- 						</a> <a class="dropdown-item preview-item" -->
							<%-- 							href="<%=request.getContextPath()%>/geographicaldashboard/geographicaldashboardhome"> --%>
							<!-- 							<div class="preview-thumbnail"> -->
							<!-- 								<div class="preview-icon bg-dark rounded-circle"> -->
							<!-- 									<i class="mdi mdi-file-outline text-primary"></i> -->
							<!-- 								</div> -->
							<!-- 							</div> -->
							<!-- 							<div class="preview-item-content"> -->
							<!-- 								<p class="preview-subject ellipsis mb-1">All Event Dashboard</p> -->
							<!-- 							</div> -->
							<!-- 						</a> -->
							<!-- 						<div class="dropdown-divider"></div>  -->
							<%--  								<a class="dropdown-item preview-item" href="<%=request.getContextPath()%>/devicetypedashboard/devicetypedashboardhome">  --%>
							<!-- 									<div class="preview-thumbnail"> -->
							<!--  										<div class="preview-icon bg-dark rounded-circle">  -->
							<!-- 											<i class="mdi mdi-file-outline text-primary"></i> -->
							<!-- 										</div> -->
							<!--  									</div>  -->
							<!--  									<div class="preview-item-content">  -->
							<!-- 										<p class="preview-subject ellipsis mb-1">Device Dashboard</p>  -->
							<!-- 									</div> -->
							<!-- 								</a>  -->

						</div>

						<li class="nav-item nav-settings d-none d-lg-block"><a
							onclick='return setSidebar("Report");' class="nav-link"
							href="<%=request.getContextPath()%>/healthdashboard/healthdashboardreport">
								<i class="mdi mdi-chart-line" title="Report"></i>
						</a></li>
						<li class="nav-item nav-settings d-none d-lg-block"><a
							onclick='return setSidebar("Admin");' class="nav-link"
							href="<%=request.getContextPath()%>/healthdashboard/healthdashboardadmin">
								<i class=" mdi mdi-account-settings-variant" title="Admin"></i>
						</a></li>


						<li class="nav-item dropdown"><a class="nav-link"
							id="profileDropdown" href="#" data-toggle="dropdown">
								<div class="navbar-profile">
									<!-- 									<i class="mdi mdi-account"></i> -->
									<p class="mb-0 d-none d-sm-block navbar-profile-name"
										id="session_name"><%=session.getAttribute("username")%></p>
									</p>
									<i class="mdi mdi-menu-down d-none d-sm-block"></i>
								</div>
						</a>
							<div
								class="dropdown-menu dropdown-menu-right navbar-dropdown preview-list"
								aria-labelledby="profileDropdown">
								<h6 class="p-3 mb-0">Profile</h6>
								<div class="dropdown-divider"></div>
								<!-- 								<a class="dropdown-item preview-item"> -->
								<!-- 									<div class="preview-thumbnail"> -->
								<!-- 										<div class="preview-icon bg-dark rounded-circle"> -->
								<!-- 											<i class="mdi mdi-settings text-success"></i> -->
								<!-- 										</div> -->
								<!-- 									</div> -->
								<!-- 									<div class="preview-item-content"> -->
								<!-- 										<p class="preview-subject mb-1">Settings</p> -->
								<!-- 									</div> -->
								<!-- 								</a> -->
								<div class="dropdown-divider"></div>
								<a class="dropdown-item preview-item"
									href="<%=request.getContextPath()%>/login/LOGOUT">
									<div class="preview-thumbnail">
										<div class="preview-icon bg-dark rounded-circle">
											<i class="mdi mdi-logout text-danger"></i>
										</div>
									</div>
									<div class="preview-item-content">
										<p class="preview-subject mb-1">Log out</p>
									</div>
								</a>
								<div class="dropdown-divider"></div>
								<!-- 								<p class="p-3 mb-0 text-center">Advanced settings</p> -->
							</div></li>
					</div>
				</li>
			</ul>
	</nav>








	<!-- partial:partials/_navbar.jsp -->
	<nav class="navbar p-0 fixed-top d-flex flex-row second-nav">
		<div class="navbar-menu-wrapper flex-grow d-flex align-items-stretch"
			style="height: 35px;">

			<ul class="navbar-nav w-100">
				<li class="nav-item w-100">
					<ul class="navbar-nav me-auto mb-2 mb-lg-0"
						style="margin-left: 13.7%;">

						<li class="nav-item"
							style="background: #30384c; border-radius: 0; box-shadow: inset 5px 5px 11px 0px rgb(0 0 0/ 40%), -2px -2px 5px -2px rgb(0 0 0/ 40%);"><a
							class="nav-link" style="font-size: 12px;"
							href="http://192.168.0.211:8080/SecureIT-SIEM/" target="_blank">SIEM-SOAR</a></li>
						<!-- 						<li>|</li> -->
						<li class="nav-item"
							style="background: #30384c; border-radius: 0; box-shadow: inset 5px 5px 11px 0px rgb(0 0 0/ 40%), -2px -2px 5px -2px rgb(0 0 0/ 40%);"><a
							class="nav-link" style="font-size: 12px;"
							href="http://192.168.0.180:8089/HelpdeskDemo/" target="_blank">ITSM</a></li>

						<li class="nav-item"
							style="background: #30384c; border-radius: 0; box-shadow: inset 5px 5px 11px 0px rgb(0 0 0/ 40%), -2px -2px 5px -2px rgb(0 0 0/ 40%);"><a
							class="nav-link" style="font-size: 12px;"
							href="http://192.168.0.180:8087/DB_Monitoring_Demo1/Login"
							target="_blank">Database Management</a></li>

						<li class="nav-item"
							style="background: #30384c; border-radius: 0; box-shadow: inset 5px 5px 11px 0px rgb(0 0 0/ 40%), -2px -2px 5px -2px rgb(0 0 0/ 40%);"><a
							class="nav-link" style="font-size: 12px;"
							href="http://192.168.0.180:8087/DB_Monitoring_Demo1/Login"
							target="_blank">Artificial Intelligence</a></li>

						<li class="nav-item"
							style="background: #30384c; border-radius: 0; box-shadow: inset 5px 5px 11px 0px rgb(0 0 0/ 40%), -2px -2px 5px -2px rgb(0 0 0/ 40%);"><a
							class="nav-link" style="font-size: 12px;"
							href="<%=request.getContextPath()%>/dashboard/DashboardML"
							target="_blank">AI & ML</a></li>

						<li class="nav-item"
							style="background: #30384c; border-radius: 0; box-shadow: inset 5px 5px 11px 0px rgb(0 0 0/ 40%), -2px -2px 5px -2px rgb(0 0 0/ 40%);"><a
							class="nav-link" style="font-size: 12px;"
							href="http://182.48.194.218:16001/SecureITNMS" target="_blank">Network
								Monitoring</a></li>

						<li class="nav-item"
							style="background: #30384c; border-radius: 0; box-shadow: inset 5px 5px 11px 0px rgb(0 0 0/ 40%), -2px -2px 5px -2px rgb(0 0 0/ 40%);"><a
							class="nav-link" style="font-size: 12px;"
							href="http://182.48.194.218:16001/DLP" target="_blank">End
								Point</a></li>

						<li class="nav-item"
							style="background: #30384c; border-radius: 0; box-shadow: inset 5px 5px 11px 0px rgb(0 0 0/ 40%), -2px -2px 5px -2px rgb(0 0 0/ 40%);"><a
							class="nav-link" style="font-size: 12px;"
							href="http://182.48.194.218:16001/DLP" target="_blank">Vulnerability
								Assessment</a></li>
					</ul>
				</li>
			</ul>










		</div>

	</nav>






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










	<%-- 	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script> --%>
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
		
	</script>

</body>
</html>