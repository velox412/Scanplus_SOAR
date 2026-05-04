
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

.navbar .navbar-menu-wrapper .navbar-nav .nav-item.dropdown .dropdown-menu.navbar-dropdown .dropdown-item
	{
	margin-bottom: 0;
	padding: 11px 13px;
	cursor: pointer;
	margin-top: 19%;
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

/* #notification { */
/*     color: white; */
/*     font-size: 10px; /* Slightly smaller font size */
*
/
/*     font-weight: bold; */
/*     padding: 0px 2px; /* Smaller padding for the reduced size */






 






*
/
/*     border-radius: 50%; */
/*     min-width: 15px; /* Reduce the minimum width */






 






*
/
/*     height: 15px; /* Reduce the height */






 






*
/
/*     line-height: 15px; /* Adjust to align text vertically in the center */






 






*
/
/*     text-align: center; */
/*     position: absolute; */
/*     top: 5px; */
/*     right: 5px; */
/*     z-index: 1; */
/*     display: none; /* Initially hidden */






 






*
/
/* } */
</style>
</head>
<body>

	<nav class="navbar p-0 fixed-top d-flex flex-row">
		<div class="navbar-menu-wrapper flex-grow d-flex align-items-stretch">
			<ul class="navbar-nav w-100">
				<li class="nav-item nav-settings d-none d-lg-block"><a
					class="nav-link"
					href="<%=request.getContextPath()%>/dashboard/Alerts"> <i
						class="mdi mdi-home-outline" style="width: 100%"></i>




				</a></li>

				<li class="nav-item menu-items"><a class="nav-link"
					href="<%=request.getContextPath()%>/dashboard/QueryDashboardd">
						<span class="menu-icon">Analysis</span> <span class="menu-title"></span>
				</a></li>
				<li class="nav-item w-100">
					<ul class="navbar-nav me-auto mb-2 mb-lg-0">
					</ul>
				</li>

				<li class="nav-item w-100">
					<div class="formargin">
						<div id="navbar-collapse"
							style="text-align: center; padding-top: 0%;">

							<a href="<%=request.getContextPath()%>/dashboard/Alerts"
								class="logo logo-admin" id="logo-link"> <img
								src="<%=request.getContextPath()%>/resources/LoginPage/images/SoarFullFinalOne.png"
								height="37" alt="logo"
								style="margin-left: -75%; margin-bottom: 0%;">
							</a> <span id="b1" style="display: none"></span> &nbsp; <span
								id="b12" style="font-size: 13px; display: none"> </span><span
								id="b11" style="font-size: 13px; display: none"> </span>
						</div>
					</div>
				</li>

			</ul>
			<ul class="navbar-nav navbar-nav-right">

				<li class="nav-item menu-items"><a class="nav-link"
					href="<%=request.getContextPath()%>/dashboard/createdynamicdashboard">
						<span class="menu-icon"><i class="mdi mdi-chart-bar"></i></span> <span
						class="menu-title"></span>
				</a></li>

				<li class="nav-item nav-settings d-none d-lg-block"
					id="showtask_list_div"></li>


				<!-- 				<li class="nav-item nav-settings d-none d-lg-block"><a -->
				<!-- 					class="nav-link count-indicator dropdown-toggle" -->
				<%-- 					onclick="checkfortask1('<%=session.getAttribute("username")%>');" --%>
				<!-- 					style="cursor: pointer;"> <i class="mdi mdi-bell" -->
				<!-- 						title="Notifications"></i> <span class="count bg-danger" -->
				<!-- 						id="notification" -->
				<!-- 						style="color: white; font-weight: 900; width: 9px; height: 9px;"></span> -->
				<!-- 				</a></li> -->

				<li class="nav-item nav-settings d-none d-lg-block"><a
					class="nav-link count-indicator dropdown-toggle"
					onclick="checkfortask1('<%=session.getAttribute("username")%>');"
					style="cursor: pointer;"> <i class="mdi mdi-bell"
						title="Notifications"></i> <!-- This is the notification count span -->
						<span class="count bg-danger" id="notification"
						style="color: white; font-weight: 900; padding: 0px 2px; border-radius: 50%; display: inline-block; min-width: 15px; height: 14px; text-align: center;">
					</span>
				</a></li>

				<li class="nav-item dropdown d-none d-lg-block">
					<div
						class="dropdown-menu dropdown-menu-right navbar-dropdown preview-list"
						aria-labelledby="createbuttonDropdown">
						<h6 class="p-3 mb-0">Dashboard</h6>
						<div class="dropdown-divider"></div>
						<div class="header-top-menu tabl-d-n" id="header1">
							<a class="dropdown-item preview-item"
								href="<%=request.getContextPath()%>/healthdashboard/healthdashboardhome">
								<div class="preview-thumbnail">
									<div class="preview-icon bg-dark rounded-circle">
										<i class="mdi mdi-file-outline text-primary"></i>
									</div>
								</div>
								<div class="preview-item-content">
									<p class="preview-subject ellipsis mb-1">Health Dashboard</p>
								</div>
							</a> <a class="dropdown-item preview-item"
								href="<%=request.getContextPath()%>/geographicaldashboard/geographicaldashboardhome">
								<div class="preview-thumbnail">
									<div class="preview-icon bg-dark rounded-circle">
										<i class="mdi mdi-file-outline text-primary"></i>
									</div>
								</div>
								<div class="preview-item-content">
									<p class="preview-subject ellipsis mb-1">All Event
										Dashboard</p>
								</div>
							</a>
							<div class="dropdown-divider"></div>
							<a class="dropdown-item preview-item"
								href="<%=request.getContextPath()%>/devicetypedashboard/devicetypedashboardhome">
								<div class="preview-thumbnail">
									<div class="preview-icon bg-dark rounded-circle">
										<i class="mdi mdi-file-outline text-primary"></i>
									</div>
								</div>
								<div class="preview-item-content">
									<p class="preview-subject ellipsis mb-1">Device Dashboard</p>
								</div>
							</a>
						</div>

						<li class="nav-item dropdown" id="logoutDropdownItem"><a
							class="nav-link" id="profileDropdown" href="#"
							style="cursor: pointer;">
								<div class="navbar-profile">
									<p class="mb-0 d-none d-sm-block navbar-profile-name"
										id="session_name">
										<%=session.getAttribute("username")%>
									</p>
									<i class="mdi mdi-menu-down d-none d-sm-block"></i>
								</div>
						</a>
							<div
								class="dropdown-menu dropdown-menu-right navbar-dropdown preview-list"
								id="logoutDropdownMenu"
								style="position: fixed !important; z-index: 2147483647 !important; top: 60px !important; right: 15px !important; background: #343a40 !important; border: 1px solid #6c757d !important; display: none;">
								<a class="dropdown-item preview-item"
									style="background-color: #4a4a4a;"
									href="<%=request.getContextPath()%>/login/LOGOUT">
									<div class="preview-thumbnail">
										<div class="preview-icon bg-dark rounded-circle">
											<i class="mdi mdi-logout text-danger"></i>
										</div>
									</div>
									<div class="preview-item-content">
										<p class="preview-subject mb-1"
											style="color: #fff !important;">Log out</p>
									</div>
								</a>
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
				<li><a onclick="showintegration()" id="showintegrationbutton"
					style="display: none; margin-left: 61px; cursor: pointer;">
						Integration</a></li>

				<div id="onclick_change_div33"
					style="margin-left: 57px; display: none;">
					<li class="nav-item w-100">

						<ul class="navbar-nav me-auto mb-2 mb-lg-0"
							style="margin-left: 178%;">
							<li class="nav-item w-100">
								<ul class="navbar-nav me-auto mb-2 mb-lg-0"
									style="margin-left: 67%;">

									<li class="nav-item"
										style="background: #30384c; border-radius: 0; box-shadow: inset 5px 5px 11px 0px rgb(0 0 0/ 40%), -2px -2px 5px -2px rgb(0 0 0/ 40%);"><a
										class="nav-link" style="font-size: 12px;"
										href="http://192.168.0.215/SecureIT-AntiAPT/login/UserHome#no-back-button"
										target="_blank">ANTI-APT</a></li>


									<li class="nav-item"
										style="background: #30384c; border-radius: 0; box-shadow: inset 5px 5px 11px 0px rgb(0 0 0/ 40%), -2px -2px 5px -2px rgb(0 0 0/ 40%);"><a
										class="nav-link" style="font-size: 12px;"
										href="http://192.168.0.211/SecureIT-SIEM/login/UserHome#no-back-button"
										target="_blank">SIEM</a></li>


									<li class="nav-item"
										style="background: #30384c; border-radius: 0; box-shadow: inset 5px 5px 11px 0px rgb(0 0 0/ 40%), -2px -2px 5px -2px rgb(0 0 0/ 40%);"><a
										class="nav-link" style="font-size: 12px;"
										href="http://localhost/SecureIT-SIEM/devicetypedashboard/devicetypedashboardSOAR#no-back-button"
										target="_blank">SOAR</a></li>


								</ul>
							</li>
						</ul>
					</li>
				</div>
				<div id="onclick_change_div1"></div>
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
					<button type="button" class="close" data-bs-dismiss="modal"
						aria-label="Close" style="margin-right: -58%; margin-top: -4%">
						<span aria-hidden="true">&times;</span>
					</button>
					<h4 class="modal-title" id="myLargeModalLabel"
						style="margin-right: 40%">You Got a Task</h4>
				</div>
				<div class="modal-body" style="overflow-y: scroll;"
					id="taskassigned_div">
					<!-- Cards will be inserted here by JavaScript -->
				</div>
			</div>
		</div>
	</div>

	<script
		src="<%=request.getContextPath()%>/resources/assests/js/jquery.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/bootstrap.bundle.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/assests/js/select2.min.js"></script>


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
		$(document)
				.ready(
						function() {
							console.log("Dropdown fix loaded");

							// Single click handler for logout dropdown
							$('#profileDropdown').off('click').on(
									'click',
									function(e) {
										e.preventDefault();
										e.stopPropagation();

										var $dropdownMenu = $(this).next(
												'.dropdown-menu');
										var isVisible = $dropdownMenu
												.is(':visible');

										// Toggle the dropdown
										if (isVisible) {
											$dropdownMenu.hide();
										} else {
											// Hide any other open dropdowns
											$('.dropdown-menu').not(
													$dropdownMenu).hide();

											// Show this dropdown with fixed position
											$dropdownMenu.css({
												'position' : 'fixed',
												'z-index' : '2147483647',
												'top' : '60px',
												'right' : '15px',
												'display' : 'block'
											}).show();
										}
									});

							// Close dropdown when clicking outside - with proper event delegation
							$(document)
									.on(
											'click',
											function(e) {
												// If click is NOT on dropdown toggle AND NOT inside dropdown menu
												if (!$(e.target).closest(
														'#profileDropdown').length
														&& !$(e.target)
																.closest(
																		'.navbar-dropdown.preview-list').length) {
													$('.dropdown-menu').hide();
												}
											});

							// Prevent dropdown from closing when clicking inside it
							$('.navbar-dropdown.preview-list').on('click',
									function(e) {
										e.stopPropagation();
									});

							// Close dropdown when clicking the logout link
							$('.navbar-dropdown.preview-list a[href*="LOGOUT"]')
									.on(
											'click',
											function() {
												$(this).closest(
														'.dropdown-menu')
														.hide();
											});
						});
	</script>

</body>
</html>