<%@ page language="java" contentType="text/html; charset=ISO-8859-1"
    pageEncoding="ISO-8859-1"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="ISO-8859-1">
<title>Insert title here</title>
</head>
<body>


<style type="text/css">
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

[class*=sidebar-dark-] {
	background-color: #1b1c1d;
	margin-top: 5%;
	width: 210px;
}

.nav-sidebar .nav-treeview>.nav-item>.nav-link>.nav-icon {
	font-size: 0.75rem;
}

.sidebar .nav {
	/*     overflow: hidden; */
	/*     flex-wrap: nowrap; */
	/*     flex-direction: column; */
	/*     margin-bottom: 60px; */
	padding-top: 20px !important;
}

.nav-pills {
	border-bottom: none !important;
}

.sidebar .nav .nav-item .nav-link {
	color: white;
}

.dark-mode .sidebar-dark-primary .nav-sidebar>.nav-item>.nav-link.active,
	.dark-mode .sidebar-light-primary .nav-sidebar>.nav-item>.nav-link.active
	{
	background-color: #4724da63;
	color: #fff;
	border-block: #142a40;
	width: 200px;
	max-width: 200px;
}

.sidebar .nav:not (.sub-menu ) >.nav-item:hover:not (.nav-category ):not
	 (.account-dropdown ) >.nav-link {
	background: #4724da;
	color: #ffffff;
}

[class*=sidebar-dark-] .nav-treeview>.nav-item>.nav-link {
	color: #c2c7d0;
	background-color: #1d2144;
	border: transparent;
	width: 185px;
	max-width: 185px;
}

.sidebar {
	color: #FFF;
	background: #2b2b2d;
	width: 205px;
	max-width: 205px;
	height: 100%;
	float: left;
	position: fixed;
	z-index: 1000;
	display: block;
	-webkit-transition: margin 1s;
	transition: margin 0.3s;
	flex: 1;
}
</style>
<div class="sidebar sidebar-dark-primary elevation-4  fixed-top"
	style="background-color: #13152a; margin-top: 6%; overflow-y: auto;">



	<ul class="nav nav-pills nav-sidebar flex-column"
		data-widget="treeview" role="menu" data-accordion="false"
		style="border: none">
		<li><a id="navbar-toggle"><i
				class="fa fa-bars menu-icon pull-right" aria-hidden="true"></i></a></li>

			<li class="nav-item"><a class="nav-link active"
				href=" <%=request.getContextPath()%>
								/admin/AddLogSource"><i
					class="nav-icon fas fa-tachometer-alt" aria-hidden="true"></i>
					<p>Add SysLog</p> </a></li>
					
					
<!-- 			<li class="nav-item"><a class="nav-link active" -->
<%-- 				href=" <%=request.getContextPath()%> --%>
<%-- 								/admin/operatinal_resilance"><i --%>
<!-- 					class="nav-icon fas fa-tachometer-alt" aria-hidden="true"></i> -->
<!-- 					<p>Operational Excellence</p> </a></li> -->

			<div id="sidebar12"></div>

	</ul>

</div>

</body>
</html>