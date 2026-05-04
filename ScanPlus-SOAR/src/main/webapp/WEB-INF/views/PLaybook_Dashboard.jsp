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
</style>
</head>
<body>


	<!-- partial:partials/_navbar.jsp -->
	<nav class="navbar p-0 d-flex flex-row second-nav"
		style="margin-left: -2%;">
		<div class="navbar-menu-wrapper flex-grow d-flex align-items-stretch"
			style="height: 35px;">
			<ul class="navbar-nav w-100">

				<div id="onclick_change_div">
					<li class="nav-item w-100">

						<ul class="navbar-nav me-auto mb-2 mb-lg-0" style="">

							<div id="Administration_div">
								<li class="nav-item"><a class="nav-link"
									style="font-size: 12px;"
									href="<%=request.getContextPath()%>/Playbook/CreatePlaybook">Administration</a></li>
							</div>
							<li><i class="fa fa-chevron-right" aria-hidden="true"></i></li>

							<div id="Playbook_div">
								<li class="nav-item"><a class="nav-link"
									style="font-size: 12px;"
									href="<%=request.getContextPath()%>/Playbook/create">Playbook</a></li>
							</div>
							<%--<li><i class="fa fa-chevron-right" aria-hidden="true"></i></li>

							 <div id="CreatePlaybook_div">
								<li class="nav-item"><a class="nav-link"
									style="font-size: 12px;"
									href="<%=request.getContextPath()%>/healthdashboard/healthdashboardhome">CreatePlaybook</a></li>
							</div> --%>



						</ul>
					</li>
				</div>

			</ul>
		</div>
	</nav>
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
		src="<%=request.getContextPath()%>/static/assets/js/Playbookdashboard.js"></script>



	<script>
		
	</script>

</body>
</html>