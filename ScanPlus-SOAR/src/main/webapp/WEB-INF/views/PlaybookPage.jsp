<%@ page contentType="text/html; charset=UTF-8"%>

<%@ page isELIgnored="false"%>
<%-- <%@ taglib prefix="form" uri="http://www.springframework.org/tags/form"%> --%>
<%-- <%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%> --%>
<%-- <%@ taglib prefix="sec" --%>
<%-- 	uri="http://www.springframework.org/security/tags"%> --%>

<!DOCTYPE html>
<html lang="en">
<head>

<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SOAR</title>
<!-- plugins:css -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/dist/css/Lobibox.min.css">

<link
	href="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.css"
	rel="stylesheet" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.css">
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<!-- endinject -->
<!-- Plugin css for this page -->

<!-- End plugin css for this page -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">


<link rel="stylesheet"
	href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-datepicker/1.9.0/css/bootstrap-datepicker.min.css">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/fontawesome.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/flags32.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">

<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.min.css"
	rel="stylesheet" />
<link
	href="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.css"
	rel="stylesheet" />

<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">
label






















:not











 











(
.form-check-label











 











)
:not











 











(
.custom-file-label











 











) {
	font-weight: 100 !
important;
	font-size: 0 .75rem !
important;
}

.dark-mode











 











.custom-file-label, .dark-mode











 











.custom-file-label



















:




















:after, .dark-mode











 











.form-control






















:not











 











(
.form-control-navbar











 











)
:not











 











(
.form-control-sidebar












	











)
:not











 











(
.is-invalid











 











)
:not











 











(
:focus











 











) {
	/* border-color: #6c757d; */
	border: 1 px solid #6c757d;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

h2 {
	background-color: #191c24 !important;
}

.sweet-warning {
	margin-left: -35% !important;
	background-color: rgb(48, 133, 214) !important;
}

.sweet-cancel {
	/* margin-left:45% !important; */
	margin-top: -13% !important;
	margin-left: 45% !important;
	background-color: rgb(48, 133, 214) !important;
}

.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
	font-size: 12px;
}

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5%;
}

.dataTables_scrollBody::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #454d55;
}

.dataTables_scrollBody::-webkit-scrollbar {
	width: 12px;
	background-color: #454d55;
}

.dataTables_scrollBody::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #63676b;
}
</style>
<style type="text/css">
.swal2-icon.swal2-success::after, .swal2-icon.swal2-success::before,
	.swal2-icon.swal2-success .fix {
	background: #191c24;
}

.swal2-modal {
	overflow-x: hidden;
	overflow-y: hidden;
}

.swal2-icon.swal2-success .placeholder {
	border: 6px solid green;
}

h2.swal2-modal .swal2-title {
	color: #000000;
}

.swal2-modal .swal2-content {
	color: #000000;
	padding: 0px;
}

.swal2-modal {
	border: 2px solid gray;
	margin-left: 48%;
	margin-top: 10%;
	padding: 0px;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

.swal-button--confirm {
	background-color: #dd6b55; /* confirmButtonColor: "#DD6B55", */
}
</style>
<style type="text/css">
.form-control {
	font-size: 0.75rem !important;
}

.form-group {
	font-size: 0.78rem !important;
}

.modal-body {
	font-size: 0.80rem !important;
}

.dataTables_scrollBody::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #454d55;
}

.dataTables_scrollBody::-webkit-scrollbar {
	width: 12px;
	background-color: #454d55;
}

.dataTables_scrollBody::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #63676b;
}

.card-title {
	float: none !important;
	text-align: center !important;
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}
/* .odal-title { */

/*     float: none !important; */
/*    text-align: center !important; */

/*    color: #fff !important; */

/* /*     margin-bottom: 8% !important; */
* /
	/* } */                
.nirvana-summary-title {
	font-size: 12px;
}

.nirvana-summary-value {
	font-size: 14px;
	color: #e97531;
}

.nirvana-card-color {
	background-color: #13152a !important;
}

.nirvana-summary-card {
	/* border-top: 2px solid #3365f1 !important; */
	border-top: 0xp solid #3365f1 !important;
	border-bottom: 2px solid #3365f1 !important;
	padding: 0px 0px !important;
	background-color: rgb(21 37 48/ 93%) !important; //
	border-top: $card-border-width solid$card-border-color;
	background-color: rgb(21 37 48/ 93%) !important;
	margin-top: 1%;
}

.nirvana-card-border-r {
	border-right: 0xp solid #ffffff !important;
}

.nirvana-content-bg-color {
	background-color: #1e1e2f !important;
}

.nirvana-stick-to-top {
	/* border-top: 2px solid #3365f1 !important; */
	padding: 0px 0.75rem !important;
}
</style>
<!-- endinject -->
<style type="text/css">
.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

.btn-group>.btn




















:not










 










(
:last-child










 










)
:not










 










(
.dropdown-toggle










 










) {
	border-top-right-radius: 4;
	border-bottom-right-radius: 4;
	background-color: seagreen;
}

.btn-group .btn+.btn, .fc .fc-button-group .btn+.btn, .btn-group .fc button+.btn,
	.fc .btn-group button+.btn, .fc .fc-button-group button+.btn,
	.btn-group .ajax-upload-dragdrop .ajax-file-upload+.btn,
	.ajax-upload-dragdrop .btn-group .ajax-file-upload+.btn, .fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+.btn,
	.ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+.btn,
	.btn-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.btn,
	.swal2-modal .swal2-buttonswrapper .btn-group .swal2-styled+.btn, .fc .fc-button-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.btn,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .swal2-styled+.btn,
	.btn-group .wizard>.actions a+.btn, .wizard>.actions .btn-group a+.btn,
	.fc .fc-button-group .wizard>.actions a+.btn, .wizard>.actions .fc .fc-button-group a+.btn,
	.btn-group .fc .btn+button, .fc .btn-group .btn+button, .fc .fc-button-group .btn+button,
	.btn-group .fc button+button, .fc .btn-group button+button, .fc .fc-button-group button+button,
	.btn-group .ajax-upload-dragdrop .fc .ajax-file-upload+button, .fc .btn-group .ajax-upload-dragdrop .ajax-file-upload+button,
	.ajax-upload-dragdrop .btn-group .fc .ajax-file-upload+button, .fc .ajax-upload-dragdrop .btn-group .ajax-file-upload+button,
	.fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+button,
	.ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+button,
	.btn-group .swal2-modal .swal2-buttonswrapper .fc .swal2-styled+button,
	.fc .btn-group .swal2-modal .swal2-buttonswrapper .swal2-styled+button,
	.swal2-modal .swal2-buttonswrapper .btn-group .fc .swal2-styled+button,
	.fc .swal2-modal .swal2-buttonswrapper .btn-group .swal2-styled+button,
	.fc .fc-button-group .swal2-modal .swal2-buttonswrapper .swal2-styled+button,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .swal2-styled+button,
	.btn-group .wizard>.actions .fc a+button, .fc .btn-group .wizard>.actions a+button,
	.wizard>.actions .btn-group .fc a+button, .fc .wizard>.actions .btn-group a+button,
	.fc .fc-button-group .wizard>.actions a+button, .wizard>.actions .fc .fc-button-group a+button,
	.btn-group .ajax-upload-dragdrop .btn+.ajax-file-upload,
	.ajax-upload-dragdrop .btn-group .btn+.ajax-file-upload, .fc .fc-button-group .ajax-upload-dragdrop .btn+.ajax-file-upload,
	.ajax-upload-dragdrop .fc .fc-button-group .btn+.ajax-file-upload,
	.btn-group .fc .ajax-upload-dragdrop button+.ajax-file-upload,
	.ajax-upload-dragdrop .btn-group .fc button+.ajax-file-upload, .fc .btn-group .ajax-upload-dragdrop button+.ajax-file-upload,
	.ajax-upload-dragdrop .fc .btn-group button+.ajax-file-upload, .fc .fc-button-group .ajax-upload-dragdrop button+.ajax-file-upload,
	.ajax-upload-dragdrop .fc .fc-button-group button+.ajax-file-upload,
	.btn-group .ajax-upload-dragdrop .ajax-file-upload+.ajax-file-upload,
	.ajax-upload-dragdrop .btn-group .ajax-file-upload+.ajax-file-upload,
	.fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+.ajax-file-upload,
	.ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+.ajax-file-upload,
	.btn-group .swal2-modal .swal2-buttonswrapper .ajax-upload-dragdrop .swal2-styled+.ajax-file-upload,
	.ajax-upload-dragdrop .btn-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.ajax-file-upload,
	.swal2-modal .swal2-buttonswrapper .btn-group .ajax-upload-dragdrop .swal2-styled+.ajax-file-upload,
	.ajax-upload-dragdrop .swal2-modal .swal2-buttonswrapper .btn-group .swal2-styled+.ajax-file-upload,
	.fc .fc-button-group .swal2-modal .swal2-buttonswrapper .ajax-upload-dragdrop .swal2-styled+.ajax-file-upload,
	.ajax-upload-dragdrop .fc .fc-button-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.ajax-file-upload,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .ajax-upload-dragdrop .swal2-styled+.ajax-file-upload,
	.ajax-upload-dragdrop .swal2-modal .swal2-buttonswrapper .fc .fc-button-group .swal2-styled+.ajax-file-upload,
	.btn-group .wizard>.actions .ajax-upload-dragdrop a+.ajax-file-upload,
	.ajax-upload-dragdrop .btn-group .wizard>.actions a+.ajax-file-upload,
	.wizard>.actions .btn-group .ajax-upload-dragdrop a+.ajax-file-upload,
	.ajax-upload-dragdrop .wizard>.actions .btn-group a+.ajax-file-upload,
	.fc .fc-button-group .wizard>.actions .ajax-upload-dragdrop a+.ajax-file-upload,
	.ajax-upload-dragdrop .fc .fc-button-group .wizard>.actions a+.ajax-file-upload,
	.wizard>.actions .fc .fc-button-group .ajax-upload-dragdrop a+.ajax-file-upload,
	.ajax-upload-dragdrop .wizard>.actions .fc .fc-button-group a+.ajax-file-upload,
	.btn-group .swal2-modal .swal2-buttonswrapper .btn+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .btn-group .btn+.swal2-styled, .fc .fc-button-group .swal2-modal .swal2-buttonswrapper .btn+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .btn+.swal2-styled,
	.btn-group .fc .swal2-modal .swal2-buttonswrapper button+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .btn-group .fc button+.swal2-styled,
	.fc .btn-group .swal2-modal .swal2-buttonswrapper button+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .fc .btn-group button+.swal2-styled,
	.fc .fc-button-group .swal2-modal .swal2-buttonswrapper button+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group button+.swal2-styled,
	.btn-group .ajax-upload-dragdrop .swal2-modal .swal2-buttonswrapper .ajax-file-upload+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .btn-group .ajax-upload-dragdrop .ajax-file-upload+.swal2-styled,
	.ajax-upload-dragdrop .btn-group .swal2-modal .swal2-buttonswrapper .ajax-file-upload+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .ajax-upload-dragdrop .btn-group .ajax-file-upload+.swal2-styled,
	.fc .fc-button-group .ajax-upload-dragdrop .swal2-modal .swal2-buttonswrapper .ajax-file-upload+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+.swal2-styled,
	.ajax-upload-dragdrop .fc .fc-button-group .swal2-modal .swal2-buttonswrapper .ajax-file-upload+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+.swal2-styled,
	.btn-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .btn-group .swal2-styled+.swal2-styled,
	.fc .fc-button-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .swal2-styled+.swal2-styled,
	.btn-group .wizard>.actions .swal2-modal .swal2-buttonswrapper a+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .btn-group .wizard>.actions a+.swal2-styled,
	.wizard>.actions .btn-group .swal2-modal .swal2-buttonswrapper a+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .wizard>.actions .btn-group a+.swal2-styled,
	.fc .fc-button-group .wizard>.actions .swal2-modal .swal2-buttonswrapper a+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .wizard>.actions a+.swal2-styled,
	.wizard>.actions .fc .fc-button-group .swal2-modal .swal2-buttonswrapper a+.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .wizard>.actions .fc .fc-button-group a+.swal2-styled,
	.btn-group .wizard>.actions .btn+a, .wizard>.actions .btn-group .btn+a,
	.fc .fc-button-group .wizard>.actions .btn+a, .wizard>.actions .fc .fc-button-group .btn+a,
	.btn-group .fc .wizard>.actions button+a, .wizard>.actions .btn-group .fc button+a,
	.fc .btn-group .wizard>.actions button+a, .wizard>.actions .fc .btn-group button+a,
	.fc .fc-button-group .wizard>.actions button+a, .wizard>.actions .fc .fc-button-group button+a,
	.btn-group .ajax-upload-dragdrop .wizard>.actions .ajax-file-upload+a,
	.wizard>.actions .btn-group .ajax-upload-dragdrop .ajax-file-upload+a,
	.ajax-upload-dragdrop .btn-group .wizard>.actions .ajax-file-upload+a,
	.wizard>.actions .ajax-upload-dragdrop .btn-group .ajax-file-upload+a,
	.fc .fc-button-group .ajax-upload-dragdrop .wizard>.actions .ajax-file-upload+a,
	.wizard>.actions .fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+a,
	.ajax-upload-dragdrop .fc .fc-button-group .wizard>.actions .ajax-file-upload+a,
	.wizard>.actions .ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+a,
	.btn-group .swal2-modal .swal2-buttonswrapper .wizard>.actions .swal2-styled+a,
	.wizard>.actions .btn-group .swal2-modal .swal2-buttonswrapper .swal2-styled+a,
	.swal2-modal .swal2-buttonswrapper .btn-group .wizard>.actions .swal2-styled+a,
	.wizard>.actions .swal2-modal .swal2-buttonswrapper .btn-group .swal2-styled+a,
	.fc .fc-button-group .swal2-modal .swal2-buttonswrapper .wizard>.actions .swal2-styled+a,
	.wizard>.actions .fc .fc-button-group .swal2-modal .swal2-buttonswrapper .swal2-styled+a,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .wizard>.actions .swal2-styled+a,
	.wizard>.actions .swal2-modal .swal2-buttonswrapper .fc .fc-button-group .swal2-styled+a,
	.btn-group .wizard>.actions a+a, .wizard>.actions .btn-group a+a, .fc .fc-button-group .wizard>.actions a+a,
	.wizard>.actions .fc .fc-button-group a+a {
	background-color:;
}

.dark-mode










 










.form-control




















:not










 










(
.form-control-navbar










 










)
:not










 










(
.form-control-sidebar











	










)
:not










 










(
.is-invalid










 










)
:not










 










(
:focus










 










) {
	border-color: #6c757d00;
	background-color: #6c757d38;
}

.dark-mode .modal-content {
	background-color: #13152a !important;
}

input[type=submit2] {
	background-color: seagreen;
	color: #fff;
	cursor: pointer;
	width: 81px;
}

input[type=reset2] {
	background-color: brown;
	color: #fff;
	cursor: pointer;
	width: 81px;
}

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
}

.switch {
	position: relative;
	display: inline-block;
	width: 60px;
	height: 34px;
}

.switch input {
	opacity: 0;
	width: 0;
	height: 0;
}

.slider {
	position: absolute;
	cursor: pointer;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background-color: #ccc;
	-webkit-transition: .4s;
	transition: .4s;
}

.slider:before {
	position: absolute;
	content: "";
	height: 26px;
	width: 26px;
	left: 4px;
	bottom: 4px;
	background-color: white;
	-webkit-transition: .4s;
	transition: .4s;
}

input:checked+.slider {
	background-color: #2196F3;
}

input:focus+.slider {
	box-shadow: 0 0 1px #2196F3;
}

input:checked+.slider:before {
	-webkit-transform: translateX(26px);
	-ms-transform: translateX(26px);
	transform: translateX(26px);
}

/* Rounded sliders */
.slider.round {
	border-radius: 34px;
}

.slider.round:before {
	border-radius: 50%;
}

::-webkit-scrollbar {
	width: 8px;
	background-color: #454d55;
}

::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 8px;
	background-color: #454d55;
}

::-webkit-scrollbar-thumb {
	border-radius: 8px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #63676b;
}

#playbookResponse_wrapper {
	margin-top: 2%;
	padding: 1%;
}
/* Fix for logout dropdown */
.navbar .navbar-menu-wrapper .navbar-nav .nav-item.dropdown .dropdown-menu {
    position: absolute !important;
    right: 0 !important;
    left: auto !important;
    top: 100% !important;
    z-index: 1000 !important;
    display: none !important;
}

.navbar .navbar-menu-wrapper .navbar-nav .nav-item.dropdown .dropdown-menu.show {
    display: block !important;
}

</style>
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/assests/css/select2.min.css">

</head>
<body class="dark-mode">
	<div
		class="nirvana-content-bg-color nirvana-stick-to-top container-scroller"
		style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
		<%-- 		<jsp:include page="/WEB-INF/views/sidebar1.jsp" /> --%>
		<%-- 		<jsp:include page="/WEB-INF/views/SoarSidebar.jsp" /> --%>
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
			<!-- partial -->
			<div class="main-panel">
				<div>
					<a class="btn btn-secondary" href="/ScanPlus-SOAR/dashboard/Alerts"
						style="background: none; border: none; margin-bottom: 0px; margin-top: 9px; color: white; margin-left: -9%;">
						<i class="fa fa-arrow-left" aria-hidden="true"></i>
					</a>
				</div>

				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: -14%; min-height: 255px; width: 133%;">
					<div class="row" style="margin-right: -26%; margin-top: 2%;">
						<div class="col-md-3">
							<div id="" class="nirvana-card-color card"
								style="margin-left: 8%; height: 96%; border: 1px solid #3d3d3f;">



								<p
									style="padding-top: 4%; font-size: 23px; font-weight: 100; text-align: center;">Running</p>
								<div class="col-sm-6" style="padding: 0%;">
									<span class="pull-left" id="enableCountSpan"
										style="font-weight: bold; font-size: 29px; margin-left: 87%;">0</span>

								</div>


							</div>

						</div>
						<div class="col-md-3">
							<div id="" class="nirvana-card-color card"
								style="margin-left: 8%; height: 96%; border: 1px solid #3d3d3f;">



								<p
									style="padding-top: 4%; font-size: 23px; font-weight: 100; text-align: center;">Completed</p>
								<div class="col-sm-6" style="padding: 0%;">
									<a style="cursor: pointer;"
										href="<%=request.getContextPath()%>/admin/all_playbook"> <span
										class="pull-left" id="CompletedCountSpan"
										style="font-weight: bold; font-size: 29px; margin-left: 94%;">0</span>
									</a>

								</div>

							</div>

						</div>
						<div class="col-md-3">
							<div id="" class="nirvana-card-color card"
								style="margin-left: 8%; height: 96%; border: 1px solid #3d3d3f;">
								<p
									style="padding-top: 4%; font-size: 23px; font-weight: 100; text-align: center;">Instance</p>
								<div class="col-sm-6" style="padding: 0%;">
									<span class="pull-left" id="InstanceCountSpan"
										onclick="InstanceCount()"
										style="font-weight: bold; font-size: 29px; margin-left: 87%; cursor: pointer;">1</span>
								</div>
							</div>
						</div>
					</div>

					<div class="row"
						style="margin-right: -12%; margin-left: 2%; margin-bottom: 21px; margin-top: -1%;">
						<div class="col-md-10" style="width: 100%; margin-top: 27px;">
							<div class="nirvana-card-color card">
								<div class="card-header">
									<center>
										<h4
											style="margin-top: -5px; margin-right: 10px; color: #e97531;">Playbook
											Response</h4>
									</center>
								</div>

								<div class="row" style="margin-left: 4%;">
									<div class="col-6">
										<div class="row" style="margin-top: -4%;">
											<div class="col-12" id="dashboardparamdiv">
												<span style="font-weight: bold; margin-left: -13%;">
												</span><span id="datetime"
													style="font-weight: bold; color: #e97531; display: none;"></span><i
													class="fa fa-calendar" aria-hidden="true"
													style="margin-top: -16; margin-left: 3%; cursor: pointer;"
													title="Date quick select" onclick="showdate_time()"></i>&nbsp;&nbsp;<span
													id="selected_time"></span><br>
											</div>

											<div class="col-12" style="display: none;"
												id="helptosetdashboarddiv">
												<span style="font-weight: bold;">No Dashboard
													parameters are set <a onclick="adminsetdashboardonclick()"><u>Click
															here</u></a> to set parameters....
												</span><br>
											</div>
										</div>
									</div>
								</div>



								<div class="box-body" style="height: -1%; overflow-y: auto;">

									<i class="fa fa-spinner fa-spin" id="headerspinner6"
										style="font-size: 24px; margin-left: 50%;"></i>
									<div>

										<table class="table table-bordered table-hover"
											id="playbookResponse" style="width: 100%">
											<col style="width: 10%">
									        <col style="width: 15%">
									        <col style="width: 12%">
									        <col style="width: 10%">
									        <col style="width: 10%">
									        <col style="width: 13%">
									        <col style="width: 15%">
									        <col style="width: 15%">
										</table>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-Procedure" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="nirvana-card-color modal-content"
								style="width: 64%; border: 2px solid #A9A9A900; background-color: #191c24; margin-left: -8%; overflow-x: auto; height: 100%; margin-top: 27%;">
								<div class="modal-header" style="background-color: #20223c;">

									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 45%">Select Date</h4>
									<button type="button" id="closedate" class="close"
										data-bs-dismiss="modal" aria-label="Close"
										style="margin-top: -6%; margin-right: -4%;">
										<span class="nirvana-summary-value" aria-hidden="true">×</span>
									</button>


								</div>
								<div class="modal-body">
									<div class="row">
										<div class="col-md-6">
											<a href="#" onclick='onclickdropdwn("Today");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Today</span></a><br>
											<br> <a href="#"
												onclick='onclickdropdwn("1w");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>This
													week</span></a><br> <br> <a href="#"
												onclick='onclickdropdwn("15m");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													15 minutes</span></a><br> <br> <a href="#"
												onclick='onclickdropdwn("30m");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													30 minutes</span></a><br> <br> <a href="#"
												onclick='onclickdropdwn("1h");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													1 hour</span></a><br> <br>
										</div>
										<div class="col-md-6">
											<a href="#" onclick='onclickdropdwn("24h");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													24 hours</span></a><br> <br> <a href="#"
												onclick='onclickdropdwn("7d");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													7 days</span></a><br> <br> <a href="#"
												onclick='onclickdropdwn("30d");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													30 days</span></a><br> <br> <a href="#"
												onclick='onclickdropdwn("90d");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													90 days</span></a><br> <br> <a href="#"
												onclick='onclickdropdwn("1y");return false;'><span
												class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
													1 year</span></a><br> <br>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modalinstance" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog modal-sm" style="width: 180%;">
							<div class="modal-content"
								style="width: 147%; height: 38%; height: 1; order: 2px solid #A9A9A9; background-color: #13152a; margin-left: -33%;">

								<div class="modal-header" style="background-color: #335476;">
									<button type="button" class="close" data-bs-dismiss="modal"
										aria-label="Close" style="margin-right: -71%; margin-top: -4%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 44%">View Instance</h4>
								</div>
								<div class="modal-body">
									<div class="row">
										<div class="col-md-12">
											<table class="table table1 tablestriped"
												id="instancedataTable" style="width: 100%">
												<thead>
													<tr>

														<th>Sr No</th>
														<th>Instance Name</th>


													</tr>
												</thead>
												<tbody>
												</tbody>
											</table>
											<br>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

				</div>
			</div>
		</div>
	</div>

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<script
		src="<%=request.getContextPath()%>/resources/assests/js/jquery.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/bootstrap.bundle.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/assests/js/select2.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- 	<script src="https://code.highcharts.com/highcharts.js"></script> -->
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
	<!-- endinject -->
	<!-- Plugin js for this page -->
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/dist/js/Lobibox.js"></script>

	<!-- Font Awesome Icons -->
	<!-- 	<script -->
	<!-- 		src="https://cdnjs.cloudflare.com/ajax/libs/date-fns/1.30.1/date_fns.js"></script> -->
	<!-- 	<script -->
	<!-- 		src="https://cdn.jsdelivr.net/npm/chartjs-adapter-date-fns/dist/chartjs-adapter-date-fns.bundle.min.js"></script> -->

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>

	<!--      <script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/bowercomponents/jquery/dist/jquery.min.js"></script> --%>
	<!-- Datepickeer -->
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%> --%>
	<%-- 		/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"> --%>

	<!-- </script>  -->
	<!-- datepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/datejs/moment.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/datejs/moment-timezone-with-data.min.js"></script>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>

	<!-- 		<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/bowercomponents/jquery/dist/jquery.min.js"></script> --%>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/jszip.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min_backup.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.select.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>

	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/js/PlaybookResponse.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.js"></script>

	<script
		src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-datepicker/1.9.0/js/bootstrap-datepicker.min.js"></script>
		
		<script>
    $(document).ready(function() {
        console.log('Document ready - fixing dropdown functionality');
        
        // Manual dropdown handling for logout
        $('#profileDropdown').on('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            var $dropdownMenu = $(this).next('.dropdown-menu');
            var isExpanded = $(this).attr('aria-expanded') === 'true';
            
            // Close all other dropdowns
            $('.dropdown-menu').removeClass('show');
            $('.dropdown-toggle').attr('aria-expanded', 'false');
            
            if (!isExpanded) {
                // Show this dropdown
                $dropdownMenu.addClass('show');
                $(this).attr('aria-expanded', 'true');
                console.log('Dropdown shown');
            } else {
                // Hide this dropdown
                $(this).attr('aria-expanded', 'false');
                console.log('Dropdown hidden');
            }
        });

        // Close dropdown when clicking outside
        $(document).on('click', function(e) {
            if (!$(e.target).closest('.dropdown').length) {
                $('.dropdown-menu').removeClass('show');
                $('.dropdown-toggle').attr('aria-expanded', 'false');
            }
        });

        // Prevent dropdown from closing when clicking inside it
        $('.dropdown-menu').on('click', function(e) {
            e.stopPropagation();
        });
    });
</script>

</body>
</html>