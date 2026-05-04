<%@ page language="java" contentType="text/html; charset=ISO-8859-1"
	pageEncoding="ISO-8859-1"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="ISO-8859-1">
<title>Insert title here</title>
<style>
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

.nav-sidebar>.nav-item .nav-icon.fa, .nav-sidebar>.nav-item .nav-icon.fab,
	.nav-sidebar>.nav-item .nav-icon.fad, .nav-sidebar>.nav-item .nav-icon.fal,
	.nav-sidebar>.nav-item .nav-icon.far, .nav-sidebar>.nav-item .nav-icon.fas,
	.nav-sidebar>.nav-item .nav-icon.ion, .nav-sidebar>.nav-item .nav-icon.svg-inline--fa
	{
	font-size: 1.1rem;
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

.sidebar .nav:not (.sub-menu )>.nav-item:hover:not (.nav-category ):not
	 (.account-dropdown )>.nav-link {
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
</head>
<body>

	<div class="sidebar sidebar-dark-primary elevation-4  fixed-top"
		style="background-color: #13152a; margin-top: 6%; overflow-y: auto;">



		<ul class="nav nav-pills nav-sidebar flex-column"
			data-widget="treeview" role="menu" data-accordion="false"
			style="border: none">
			<li><a id="navbar-toggle"><i
					class="fa fa-bars menu-icon pull-right" aria-hidden="true"></i></a></li>

			<!-- 			<li class="nav-item"><a class="nav-link active" -->
			<%-- 				href=" <%=request.getContextPath()%> --%>
			<%--                                   /dashboard/ManagementDashboard"><i --%>
			<!-- 					class="nav-icon fas fa-tachometer-alt" aria-hidden="true"></i> -->
			<!-- 					<p>Management Dashboard</p> </a></li> -->
			<!-- 			<li class="nav-item"><a class="nav-link active" -->
			<%-- 				href=" <%=request.getContextPath()%> --%>
			<%--                                                                 /admin/"><i --%>
			<!-- 					class="nav-icon fas fa-tachometer-alt" aria-hidden="true"></i> -->
			<!-- 					<p>Analytics Dashboard</p> </a></li> -->

			<!-- 			<li class="nav-item"><a class="nav-link active" -->
			<%-- 				href=" <%=request.getContextPath()%> --%>
			<%--                                                                 /dashboard/"><i --%>
			<!-- 					class="nav-icon fas fa-tachometer-alt" aria-hidden="true"></i> -->
			<!-- 					<p>KPI & Metrics</p> </a> -->

			<!-- 					<div class="collapse" id="ui-basic7"> -->

			<!-- 					<ul class="nav nav-pills nav-sidebar flex-column customchange"> -->
			<!-- 						<li class="nav-item"><a class="nav-link active" -->
			<%-- 							href=" <%=request.getContextPath()%> --%>
			<%-- 														/dashboard/KPI"><i --%>
			<!-- 								class="nav-icon fas fa-tachometer-alt" aria-hidden="true"></i>KPI And Matrics<br>  </a></li> -->
			<!-- 					</ul> -->
			<!-- 				</div> -->

			<!-- 					</li>				 -->


			<!-- 			<li class="nav-item"><a class="nav-link active" -->
			<%-- 				href=" <%=request.getContextPath()%> --%>
			<%--                                                                 /dashboard/"><i --%>
			<!-- 					class="nav-icon fas fa-tachometer-alt" aria-hidden="true"></i> -->


			<!-- 					<p>Others</p> </a></li> -->


			<li class="nav-item menu-items"><a class="nav-link active"
				data-toggle="collapse" href="#ui-basic666" aria-expanded="false"
				aria-controls="ui-basic"><i
					class="nav-icon fas fa-tachometer-alt" aria-hidden="true"></i>
					<p style="font-size: 16px; padding-top: 15px; padding-left: 5px;">
						Dashboards<i class="right fas fa-angle-left"></i>
					</p> </a>


				<div class="collapse" id="ui-basic666">

					<ul class="nav nav-pills nav-sidebar flex-column customchange"
						style="width: 121%;">
						<li class="nav-item"><a class="nav-link active" style="font-size: 14px;"
							href=" <%=request.getContextPath()%>
														/dashboard/Alerts"><i
								class="nav-icon fas fa-tachometer-alt" aria-hidden="true"></i>Alerts</a></li>
								
						<li class="nav-item" style="padding-bottom: 4px;"><a
							class="nav-link active" style="font-size: 14px;"
							href=" <%=request.getContextPath()%>
														/dashboard/AutomationROISummary"><i
								class="nav-icon fas fa-tachometer-alt" aria-hidden="true"
								style="padding-right: 6px;"></i>Automation<br> ROI Summary
						</a></li>

						<li class="nav-item" style="padding-bottom: 4px;"><a class="nav-link active"
							style="font-size: 14px;"
							href=" <%=request.getContextPath()%>
														/dashboard/KPI"><i
								class="nav-icon fas fa-tachometer-alt" aria-hidden="true"
								style="padding-right: 6px;"></i>KPI And Metrics </a></li>

						<li class="nav-item" style="padding-bottom: 4px;"><a class="nav-link active"
							style="font-size: 14px;"
							href=" <%=request.getContextPath()%>
														/dashboard/AlertCreation"><i
								class="nav-icon fas fa-tachometer-alt" aria-hidden="true"
								style="padding-right: 6px;"></i>Alert Creation </a></li>


						<li class="nav-item" style="padding-bottom: 4px;"><a class="nav-link active"
							style="font-size: 14px;"
							href=" <%=request.getContextPath()%>
														/dashboard/analyticsDashboard"><i
								class="nav-icon fas fa-tachometer-alt" aria-hidden="true"
								style="padding-right: 6px;"></i>Analytics</a></li>

						<li class="nav-item" style="padding-bottom: 4px;"><a class="nav-link active"
							style="font-size: 14px;"
							href=" <%=request.getContextPath()%>
														/devicetypedashboard/newone"><i
								class="nav-icon fas fa-tachometer-alt" aria-hidden="true"
								style="padding-right: 6px;"></i>Others </a></li>


					</ul>





				</div></li>

			<li class="nav-item menu-items" style="padding-top: 4px;"><a class="nav-link active"
				data-toggle="collapse" href="#ui-basic7" aria-expanded="false"
				aria-controls="ui-basic"><i
					class="nav-icon fas fa-tachometer-alt" aria-hidden="true"></i>
					<p style="font-size: 16px; padding-top: 15px; padding-left: 5px;">
						Work Flow<i class="right fas fa-angle-left"></i>
					</p> </a>


				<div class="collapse" id="ui-basic7">

					<ul class="nav nav-pills nav-sidebar flex-column customchange">
						<li class="nav-item"><a class="nav-link active"
							style="font-size: 14px;"
							href=" <%=request.getContextPath()%>
														/login/dataFlowList"><i
								class="nav-icon fas fa-tachometer-alt " aria-hidden="true"
								style="padding-right: 6px;"></i>Work <br> Flow Template</a></li>

					</ul>
				</div></li>



			<!-- 			<div id="sidebar12"></div> -->
		</ul>


	</div>
</body>
</html>