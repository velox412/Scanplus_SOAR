
<%@ page language="java" contentType="text/html; charset=ISO-8859-1"
	pageEncoding="ISO-8859-1"%>
<%@ page isELIgnored="false"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form"%>
<%@ taglib prefix="sec"
	uri="http://www.springframework.org/security/tags"%>
<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SOAR Login</title>
<!-- plugins:css -->
<link rel="icon"
	href="<%=request.getContextPath()%>/resources/dist/img/favicon.ico">



<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">

<link
	href="<%=request.getContextPath()%>/resources/LoginPage/css/icons.css"
	rel="stylesheet" type="text/css" />
<!-- <link -->
<%-- 	href="<%=request.getContextPath()%>/resources/LoginPage/css/header.css" --%>
<!-- 	rel="stylesheet" type="text/css" /> -->
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css"> --%>
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css" />
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<!-- endinject -->
<!-- Plugin css for this page -->
<!-- End plugin css for this page -->
<!-- inject:css -->
<!-- endinject -->
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
</head>


<style type="text/css">
.login-block {
	background: #DE6262; /* fallback for old browsers */
	background: -webkit-linear-gradient(to bottom, #0000, #0000);
	/* Chrome 10-25, Safari 5.1-6 */
	background: linear-gradient(to bottom, #0000, #0000);
	/* W3C, IE 10+/ Edge, Firefox 16+, Chrome 26+, Opera 12+, Safari 7+ */
	float: left;
	width: 100%;
	height: 100%;
	padding: 12px 0;
}

element.style {
	
}

.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}

body, html {
	overflow-y: hidden;
	padding-right: 0 !important;
	background-color: #191c24;
}

.banner-sec {
	background: url(<%=request.getContextPath()%>/resources/img/slider/bck.jpg)
		no-repeat left bottom;
	background-size: cover;
	min-height: 500px;
	border-radius: 0 10px 10px 0;
	padding: 0;
}

.carousel-inner {
	border-radius: 0 10px 10px 0;
}

.carousel-caption {
	text-align: left;
	left: 5%;
}

.login-sec {
	padding: 50px 30px;
	position: relative;
}

.login-sec .copy-text {
	position: absolute;
	width: 80%;
	bottom: 20px;
	font-size: 13px;
	text-align: center;
}

.login-sec .copy-text i {
	color: #FEB58A;
}

.login-sec .copy-text a {
	color: #0097a7;
}

.login-sec h2 {
	margin-bottom: 30px;
	font-weight: 800;
	font-size: 30px;
	color: #0097a7;
}

.login-sec h2:after {
	content: " ";
	width: 100px;
	height: 5px;
	background: #FEB58A;
	display: block;
	margin-top: 20px;
	border-radius: 3px;
	margin-left: auto;
	margin-right: auto
}

.btn-login {
	background: #DE6262;
	color: #fff;
	font-weight: 600;
}

.banner-text {
	width: 70%;
	position: absolute;
	bottom: 40px;
	padding-left: 20px;
}

.banner-text h2 {
	color: #fff;
	font-weight: 600;
}

.banner-text h2:after {
	content: " ";
	width: 100px;
	height: 5px;
	background: #FFF;
	display: block;
	margin-top: 20px;
	border-radius: 3px;
}

.banner-text p {
	color: #fff;
}
</style>

<style>
.swal2-modal .swal2-title {
	color: #423c3c;
}

.swal2-modal .swal2-content {
	color: #423c3c;
}

.dark-mode .login-card-body, .dark-mode .register-card-body {
	background-color: #141415;
}

.dark-mode .card {
	background-color: #c0c0c7;
	color: #fff;
}

.alert {
	padding: 0.15rem 0.25rem;
	margin-bottom: 0.35rem;
}
</style>
<body class="dark-mode" style="overflow-y: hidden !important">
	<section class="login-block">
		<br>
		<div class="container">
			<div class=" card">
				<div class="shadow-large card-body login-card-body">
					<div class="row">
						<div class="col-md-4 login-sec">
							<!-- 										<h3 class="text-center mt-0 m-b-15"> -->
							<!-- 											<a href="#" class="logo logo-admin"><img -->
							<%-- 												src="<%=request.getContextPath()%>/resources/img/slider/Google3.png" --%>
							<!-- 												height="100" alt="logo"></a> -->
							<!-- 										</h3> -->
							<h3 class="text-center mt-0 m-b-15">
								<a href="#" class="logo logo-admin"><img
									src="<%=request.getContextPath()%>/resources/LoginPage/images/SoarFullFinalOne.png"
									height="80" alt="logo"></a>
							</h3>
							<!-- 					<h5 class="text-center mt-0 m-b-10"> -->
							<!-- 						<a href="#" class="logo logo-admin"><img -->
							<%-- 							src="<%=request.getContextPath()%>/resources/LoginPage/images/scanpluslogo.png" --%>
							<!-- 							height="50" alt="logo"></a> -->
							<!-- 					</h5> -->
							<%-- <c:url var="loginUrl" value="/login" /> --%>
							<%--                         <form action="${loginUrl}" method="post" class="form-horizontal"> --%>
							<h5 class="text-center">Sign In</h5>
							<!-- 					<h5 class="text-center">Sign In</h5> -->

							<br>
							<c:if test="${param.error != null}">
								<div class="alert alert-danger keep-visible" id="error-alert">
									<p>${SPRING_SECURITY_LAST_EXCEPTION.message}</p>
								</div>
							</c:if>
							<c:if test="${param.logout != null}">
								<div class="alert alert-success">
									<p>You have been logged out successfully.</p>
								</div>
							</c:if>
							<input type="hidden" id="error"
								value="${SPRING_SECURITY_LAST_EXCEPTION.message}">
							<c:url value="/login" var="loginUrl" />
							<form:form action="${loginUrl}" method="post"
								onsubmit="checkValidation()">
								<%-- <c:if test="${param.error != null}"> --%>
								<!--                                 <div class="alert alert-danger"> -->
								<!--                                     <p>Invalid username and password.</p> -->
								<!--                                 </div> -->
								<%--                             </c:if> --%>
								<%--                             <c:if test="${param.logout != null}"> --%>
								<!--                                 <div class="alert alert-success"> -->
								<!--                                     <p>You have been logged out successfully.</p> -->
								<!--                                 </div> -->
								<%--                             </c:if> --%>
								<div class="form-group">
									<label>Username *</label> <input type="text"
										class="form-control" id="username" name="ssoId"
										placeholder="Enter Username" required>
								</div>
								<div class="form-group">
									<label>Password *</label> <input type="password"
										class="form-control" id="password" name="password"
										placeholder="Enter Password" required>
								</div>

								<div class="form-group">
									<div class="checkbox">
										<label><input type="checkbox" id="rememberme"
											name="remember-me"> Remember Me</label>
									</div>
								</div>
								<!-- Active Directory Login Checkbox -->
								<div class="form-group">
									<div class="checkbox">
										<label><input type="checkbox" id="adLogin"
											name="adLogin"> Log in via Active Directory</label>
									</div>
								</div>
								
								
								<input type="hidden" name="${_csrf.parameterName}"
									value="${_csrf.token}" />

								<div class="form-actions">
									<!-- 							<input type="submit" -->
									<!-- 								class="btn btn-block btn-primary btn-default" value="Log in"> -->
									<center>
										<input type="submit" class="btn btn-primary btn-default"
											value="Log in"> <input type="reset" id="resetbtn"
											class="btn  btn-primary btn-default" value="clear"
											onclick="resetData()">

									</center>
								</div>
								<sec:csrfInput />
							</form:form>

							<div class="copy-text">
								Copyright © 2024-2025 <a href="http://www.velox.co.in">Velox
									Solutions Pvt.Ltd.</a>
							</div>

						</div>
						<div class="col-md-8 banner-sec">
							<div id="carouselExampleIndicators" class="carousel slide"
								data-ride="carousel">

								<div class="carousel-inner" role="listbox">


									<div class="carousel-item active">
										<img class="d-block img-fluid"
											src="<%=request.getContextPath()%>/resources/LoginPage/images/SoarFullFinalOne.png"
											height="100%" alt="First slide"
											style="margin-left: 30%; max-width: 40%">
										<div class="carousel-caption d-none d-md-block"></div>
									</div>
									<!-- 							<div class="carousel-item active"> -->
									<!-- 								<img class="d-block img-fluid" -->
									<%-- 									src="<%=request.getContextPath()%>/resources/img/slider/logo1.jpg" --%>
									<!-- 									alt="First slide"> -->
									<!-- 								<div class="carousel-caption d-none d-md-block"></div> -->
									<!-- 							</div> -->


								</div>

							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
	<!-- container-scroller -->
	<!-- plugins:js -->
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/LoginPage/js/jquery.min.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/LoginPage/js/popper.min.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/LoginPage/js/bootstrap.min.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/LoginPage/js/modernizr.min.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/LoginPage/js/waves.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/LoginPage/js/jquery.slimscroll.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/LoginPage/js/jquery.nicescroll.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/LoginPage/js/jquery.scrollTo.min.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/LoginPage/js/app.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/custom/login.js"></script> --%>

	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/static/assets/js/off-canvas.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/static/assets/js/hoverable-collapse.js"></script> --%>
	<%-- 	<script src="<%=request.getContextPath()%>/static/assets/js/misc.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/static/assets/js/settings.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/static/assets/js/todolist.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/login.js"></script>
	<!-- endinject -->
	<!-- Plugin js for this page -->
	<!-- End plugin js for this page -->
	<script>
		function resetData() {
			//alert("hi");
			document.getElementById("error-alert").style.display = 'none';

		}
	</script>

	<!-- endinject -->
</body>
</html>