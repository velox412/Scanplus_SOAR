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
<link
	href="http://ajax.googleapis.com/ajax/libs/jqueryui/1.8.16/themes/ui-lightness/jquery-ui.css"
	rel="stylesheet" type="text/css" />
<!-- <link rel="stylesheet"
	href="http://code.jquery.com/ui/1.12.1/themes/smoothness/jquery-ui.css"> -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<style>
.height {
	height: 10px;
}

ui#ui-id-1.ui-menu ui-widget ui-widget-content ui-autocomplete ui-front
	{
	top: 51.7969px;
	left: 65px;
	font-size: smaller;
	width: 660.297px;
	display: none;
}

.ui-widget.ui-widget-content {
    border: 1px solid #d3d3d3;
}
.ui-widget-content {
    border: 1px solid #aaaaaa;
    background: #343a40;
    color: #ffffff;
}
</style>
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
</style>
</head>
<body>

	<!-- partial:partials/_navbar.jsp -->
	<nav class="navbar p-0 fixed-top d-flex flex-row">
		<div class="navbar-menu-wrapper flex-grow d-flex align-items-stretch">
			<ul class="navbar-nav w-100">

				<li class="nav-item nav-settings d-none d-lg-block"><a
					class="nav-link"
					href="<%=request.getContextPath()%>/login/UserHome"> <i
						class="mdi mdi-home-outline" style="width: 100%"></i>

				</a></li>
				<li class="nav-item w-100">
					<!-- <form class="nav-link mt-2 mt-md-0 d-none d-lg-flex search"
						style="width: 210%;">
						<input type="text" tabindex="2" id="Event"
							class="form-control mr-sm-2"
							style="background-color: #343a40; border: 1px solid #6c757d; border-radius: 2px;"
							name="Event" data-toogle="tooltip" placeholder="All Events">
						&nbsp;&nbsp;
						<button type="button" class="btn btn-primary" onclick="submitclick()"
							 >Submit</button>
						<i class="fa fa-spinner fa-spin" id="submitspinner"
							style="display: none; font-size: 24px"></i>
						<i class="mdi mdi-magnify" style="font-size: 200%"></i>
						<div>


							<i class="fa fa-spinner fa-spin" id="headerspinner"
								style="display: none; font-size: 24px"></i>
						</div>
					</form> -->
					<!-- <div class="ui-widget" style="width: 100%; margin-top: 2%;">
						<input type="hidden" name="ip_addresshidden" id="ip_addresshidden" />
						<input type="text" name="Event" id="Event"
							style="font-size: small;" class="form-control"
							placeholder="Search"> <input type="button"
							class="btn btn-primary m-t-10" id="submit-btn" name="submit-btn"
							value="Submit" 
							style="width: 10%; margin-left: 76%; margin-top: -7%; display:none;"><i
							class="fa fa-spinner fa-spin" id="submitspinner" ></i>

						<div class="chip">
							 <i class="close fas fa-times"></i>
						</div>






					</div> -->
				</li>
				<li>
					<div>
						<!-- 						<div id="navbar-collapse" -->
						<!-- 							style="text-align: center; padding-top: 8%;"> -->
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
						<%-- <a class="nav-link"
								href="<%=request.getContextPath()%>/login/UserHome"> <img
								src="<%=request.getContextPath()%>/resources/LoginPage/images/logo1.png"
								height="53" alt="logo">
							</a> --%>
						<span id="b1" style="display: none"></span> &nbsp; <span id="b12"
							style="font-size: 13px; display: none"> </span><span id="b11"
							style="font-size: 13px; display: none"> </span>

						<%-- 							<fmt:formatDate type="date" value="<%=new java.util.Date()%>" /> --%>
						</p>
						<!-- 						</div> -->
					</div>
				</li>

			</ul>
			<!-- </div> -->
			<ul class="navbar-nav navbar-nav-right">
				<!-- 						/dashboard/eventlisting_ip/all -->
				<li class="nav-item nav-settings d-none d-lg-block"><a
					class="nav-link count-indicator dropdown-toggle"
					href="<%=request.getContextPath()%>/dashboard/eventlisting_ip/all">
						<i class="mdi mdi-bell" title="Notifications"></i> <span
						class="count bg-danger" id="notification"
						style="color: white; font-weight: 900;"></span>
				</a></li>
				<li class="nav-item dropdown d-none d-lg-block"><a
					class="nav-link btn btn-success create-new-button"
					id="createbuttonDropdown" data-toggle="dropdown"
					aria-expanded="false" href="#">Dashboard <i
						class="mdi mdi-arrow-down-drop-circle" style="font-size: 14px;"></i></a>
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
									<p class="mb-0 d-none d-sm-block navbar-profile-name"><%=session.getAttribute("username")%></p>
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
					</div></li>
			</ul>
	</nav>

	<%-- 	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script> --%>
	<script
		src="https://ajax.googleapis.com/ajax/libs/jquery/1.7.1/jquery.js">
		<script src= 
		"https://ajax.googleapis.com/ajax/libs/jqueryui/1.8.16/jquery-ui.js">
		<script>

		(
				function($) {
					$.fn.buttonLoader = function(action) {
						var self = $(this);
						//start loading animation
						if (action == 'start') {
							if ($(self).attr("disabled") == "disabled") {
								e.preventDefault();
							}
							//disable buttons when loading state
							$('.has-spinner').attr("disabled", "disabled");
							$(self).attr('data-btn-text', $(self).text());
							//binding spinner element to button and changing button text
							$(self)
									.html(
											'<span class="spinner"><i class="fa fa-spinner fa-spin"></i></span>Loading');
							$(self).addClass('active');
						}
						//stop loading animation
						if (action == 'stop') {
							$(self).html($(self).attr('data-btn-text'));
							$(self).removeClass('active');
							//enable buttons after finish loading
							$('.has-spinner').removeAttr("disabled");
						}
					}
				})(jQuery);
	</script>
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>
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
	<%-- <script
		src="<%=request.getContextPath()%>/static/assets/js/dashboardHeader.js"></script> --%>

	<script
		src="<%=request.getContextPath()%>/static/assets/js/QueryBuilder.js"></script>

	<script>
		
	</script>

</body>
</html>