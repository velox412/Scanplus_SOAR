<!doctype html>
<%@ page isELIgnored="false"%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>

<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=ISO-8859-1">
<title>Insert title here</title>
</head>
<body>
<!-- 	<div> -->
<!-- 		<img class="d-block img-fluid" -->
<%-- 			src="<%=request.getContextPath()%>/resources/LoginPage/images/footernew.png" --%>
<!-- 			alt="First slide"> -->
<!-- 	</div> -->
		<footer class="main-footer" style="padding: 0px; height:">
			<div>
				<span class="pull-left hidden-xs footer_logo"> <img
					src="<%=request.getContextPath()%>/resources/img/veloxlogo.png"
					height="30px" width="100px" />
				</span><span class="footer_right" style="margin-left: 690px;">
					Copyright &copy;<span id="yr"></span> 
<!-- 					2020-2021   -->
					<a
					id="web" target="_blank"><span id="cmpny"></span></a>
				</span> <span class="footer_right" style="margin-left: 780px;"> <span
					id="vername"></span><span id="ver"></span>    

				</span>


			</div>
		</footer>
<!-- 	<!-- 	<b id="b11"> </b>&nbsp;&nbsp; -->


		<script
			src="<%=request.getContextPath()%>/static/assets/js/controlsidebar.js"></script>
</body>

</html>