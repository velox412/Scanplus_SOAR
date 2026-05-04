<!doctype html>
<%@ page isELIgnored="false"%>

<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=ISO-8859-1">
<title>Insert title here</title>
</head>
<style>
#logo {
   filter: drop-shadow(0 0 0 transparent);   /* Remove the shadow from the logo */
}
</style>
<body>
	<br>
	<footer class="main-footer"
		style="padding: 0.50rem; margin-left: -10px; color: white">
		<div class="logo">
			<span class="pull-left hidden-xs footer_logo"> <img
				style="margin-left: 6%;  margin-bottom: 8%; , margin-top: -9%;"
				src="<%=request.getContextPath()%>/resources/img/veloxlogo.png"
				height="40px" width="120px" id = "logo"/>
			</span><span class="footer_right" style="margin-left: 69%; font-size: 13px">
				Copyright &copy; 2022-2023 <a href="https://velox.co.in"
				target="_blank">Velox Solutions Pvt. Ltd.</a>
			</span> <span class="footer_right" style="margin-left: 69%; font-size: 13px">
				Version: 18.6.26.5</span>


		</div>
	</footer>



</body>
</html>