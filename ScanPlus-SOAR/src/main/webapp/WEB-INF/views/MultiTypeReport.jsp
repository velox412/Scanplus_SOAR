<%@ page contentType="text/html; charset=UTF-8"%>
<%@ page isELIgnored="false"%>

<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SOAR</title>
<!-- plugins:css -->

<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<!-- <link rel="shortcut icon" -->
<%-- 	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico.png" /> --%>
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />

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





























































 





























































)
{
font-weight


















:









 









100
!
important


















;
font-size


















:









 









0
.75rem









 









!
important


















;
}
.dark-mode





























































 





























































.custom-file-label
,
.dark-mode





























































 





























































.custom-file-label























































































































:
























































































































:after
,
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





























































 





























































)
{
/* border-color: #6c757d; */
border


















:









 









1
px









 









solid









 









#6c757d


















;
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

.btn-group
>
.btn











:not




 




(
:last-child




 




)
:not




 




(
.dropdown-toggle




 




)
{
border-top-right-radius








:




 




4;
border-bottom-right-radius








:




 




4;
background-color








:




 




seagreen








;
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















)
{
border-color


















:















#6c757d00


















;
background-color














:









 









#6c757d38


















;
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

.dataTables_wrapper .dataTable .btn {
	padding: 0.5rem 0.8rem !important;
}

.switch {
	width: 40px; /* reduce from 60px */
	height: 22px; /* reduce from 34px */
}

.slider:before {
	height: 16px; /* reduce from 26px */
	width: 16px; /* reduce from 26px */
	left: 3px;
	bottom: 3px;
}

input:checked+.slider:before {
	transform: translateX(18px); /* adjust to fit smaller width */
}

.multiselect-container {
	background: #1b1e27 !important;
	border: 1px solid #3c4049 !important;
}

.multiselect-container>li>a>label {
	color: #f1f1f1 !important;
	padding: 6px 12px;
}

.multiselect-container>li.active>a, .multiselect-container>li>a:hover {
	background: #2b2f38 !important;
}

.multiselect-native-select .btn-group .multiselect {
	background: #1b1e27 !important;
	color: white !important;
	border: 1px solid #3c4049 !important;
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
					style="margin-left: 10%">
					<div class="row"
						style="margin-left: 1%; margin-bottom: 100px; margin-top: 1%; width: 78%;">
						<div class="col-md-10" style="width: 100%; margin-top: -1px;">
							<div class="nirvana-card-color card" style="margin-top: -2%;">
								<div class="nirvana-card-color card-header">
									<center>
										<h4 class="nirvana-summary-title" style="color: #e97531;">Multi-Part
											Report</h4>
									</center>
								</div>

								<div class="card-body" style="padding: 25px;">
									<!-- =============================== -->
									<!-- ORGANIZATION LOGO UPLOAD BLOCK -->
									<!-- =============================== -->
									<div class="form-group" style="margin-bottom: 25px;">
										<label style="color: #e8e8e8;">Upload Organization
											Logo:</label> <input type="file" id="orgLogoInput" accept="image/*"
											class="form-control"
											style="background: #1b1e27; color: white; border: 1px solid #444;">
									</div>

									<!-- LOGO PREVIEW -->
									<div style="margin-bottom: 30px;">
										<label style="color: #e8e8e8;">Logo Preview:</label>

										<div id="logoPreviewBox"
											style="width: 150px; height: 150px; border: 1px dashed #666; background: #13152a; color: #bbb; display: flex; align-items: center; justify-content: center; font-size: 12px;">
											Logo Preview</div>
									</div>
									<!-- ------------------------------ -->
									<!-- REPORT TYPE DROPDOWN           -->
									<!-- ------------------------------ -->
									<div class="form-group">
										<label style="color: #e8e8e8;">Select Report Type:</label> <select
											id="reportType" class="form-control"
											style="background: #1b1e27; color: white;">
											<option value="">-- Select --</option>
											<option value="action">Action Report</option>
											<option value="sla">SLA Report</option>
											<option value="periodic">Periodic Report</option>
										</select>

									</div>

									<!-- ------------------------------ -->
									<!-- COLUMN DROPDOWN (DYNAMIC)      -->
									<!-- ------------------------------ -->
									<!-- MULTISELECT COLUMN DROPDOWN -->
									<div class="form-group" id="columnDropdownBox"
										style="display: none;">
										<label style="color: #e8e8e8;">Select Columns:</label> <select
											id="actionColumnSelect" multiple="multiple">
											<!-- JS will fill columns -->
										</select>
									</div>


									<!-- ------------------------------ -->
									<!-- PREVIEW SELECTED COLUMNS       -->
									<!-- ------------------------------ -->
									<div id="columnPreviewBox"
										style="display: none; margin-top: 20px;">
										<label style="color: #e8e8e8;">Selected Columns:</label>
										<div id="selectedColumns"
											style="background: #13152a; padding: 10px; border: 1px solid #444; min-height: 40px; color: white;">
										</div>
									</div>

									<!-- ------------------------------ -->
									<!-- BUTTONS                        -->
									<!-- ------------------------------ -->
									<div class="text-center" style="margin-top: 25px;">
										<button id="downloadCsvBtn" class="btn btn-info"
											style="margin-right: 20px; padding: 7px 20px;">Download
											CSV</button>

										<button id="downloadPdfBtn" class="btn btn-warning"
											style="padding: 7px 20px;">Download PDF</button>
									</div>

								</div>
							</div>



						</div>


					</div>
					<!-- 						</div> -->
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
		src="<%=request.getContextPath()%>/static/assets/js/multipartReport.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<!-- datepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap-timepicker1.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/highcharts.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<!-- inject:js -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js">
		
	</script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/jszip.min.js"></script>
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
	<%-- 	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.js"></script> --%>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>


</body>
</html>





