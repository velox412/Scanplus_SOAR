<%@ page contentType="text/html; charset=UTF-8"%>

<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SIEM</title>
<!-- plugins:css -->
<!-- endinject -->
<!-- Plugin css for this page -->
<!-- Bootstrap 3.3.7 -->
<!-- Bootstrap 3.3.7 -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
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
<!-- timepicker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap-timepicker.min.css">


<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<!-- Font Awesome Icons -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">
.multiselect-container {
	/* 	width: 100%; */
	max-height: 200px;
	overflow-x: hidden;
	overflow-y: auto;
}

.btn-group {
	height: 36px;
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

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

::-webkit-scrollbar-thumb {
	border-radius: 8px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #63676b;
}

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
font-size




































:


















 


















0
.75rem


















 


















!
important




































;
}
.swal2-icon.swal2-success::after, .swal2-icon.swal2-success::before,
	.swal2-icon.swal2-success .fix {
	background: #191c24;
}

.swal2-icon.swal2-success .placeholder {
	border: 6px solid green;
}

h2.swal2-modal .swal2-title {
	color: #000000;
}

.swal2-modal .swal2-content {
	color: #000000;
}

.swal2-modal {
	border: 2px solid gray;
	margin-left: 48%;
	margin-top: 10%
}

.card-title {
	float: none !important;
	text-align: center !important;
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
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

h2.swal2-modal .swal2-title {
	color: #000000;
}

.swal2-modal .swal2-content {
	color: #000000;
}
</style>
<style>
#password+.mdi {
	cursor: pointer;
	pointer-events: all;
}

#cpassword+.mdi {
	cursor: pointer;
	pointer-events: all;
}

.nirvana-summary-title {
	font-size: 18px;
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
border-color




































:


















 


















#6c757d00




































;
background-color




































:


















 


















#6c757d38




































;
}
.btn, .fc .fc-button-group>.btn, .fc .btn-group>button, .fc .fc-button-group>button,
	.ajax-upload-dragdrop .btn-group>.ajax-file-upload, .fc .ajax-upload-dragdrop .fc-button-group>.ajax-file-upload,
	.ajax-upload-dragdrop .fc .fc-button-group>.ajax-file-upload,
	.swal2-modal .swal2-buttonswrapper .btn-group>.swal2-styled, .fc .swal2-modal .swal2-buttonswrapper .fc-button-group>.swal2-styled,
	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group>.swal2-styled,
	.wizard>.actions .btn-group>a, .fc .wizard>.actions .fc-button-group>a,
	.wizard>.actions .fc .fc-button-group>a, .btn-group-vertical>.btn, .fc .btn-group-vertical>button,
	.ajax-upload-dragdrop .btn-group-vertical>.ajax-file-upload,
	.swal2-modal .swal2-buttonswrapper .btn-group-vertical>.swal2-styled,
	.wizard>.actions .btn-group-vertical>a {
	position: relative;
	flex: 1 1 auto;
}

button




































:not


















 


















(
:disabled


















 


















),
[
type
=
"button"
]




































:not


















 


















(
:disabled


















 


















),
[
type
=
"reset"
]




































:not



















	


















(
:disabled


















 


















),
[
type
=
"submit"
]




































:not


















 


















(
:disabled


















 


















)
{
cursor




































:


















 


















pointer




































;
border-color




































:


















 


















#6c757d00




































;
background-color




































:


















 


















#6c757d38




































;
}
.row {
	display: flex;
	flex-wrap: wrap;
	margin-right: -0.75rem;
	margin-left: -0.75rem;
	padding-top: 0.5rem;
}

label {
	display: inline-block;
	margin-bottom: 0.5rem;
	font-weight: 100;
}

.dark-mode .nav-tabs .nav-link.active {
	background-color: #13152a;
	border-color: #7d7f81 #56606a transparent #56606a;
	color: #fff;
}
.dark-mode .nav-tabs .nav-link {
    background: #0000006e;
    color: #ffffff;
    border-radius: 0;
    border: 1px solid #2c2e33;
    padding: 0.75rem 1.5rem;
}
.dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus) {
    border-color: #6c757d00;
    background-color: #6c757d45;
}
.dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus) {
    border-color: #6c757d00;
    background-color: #6c757d45;
}	
.dark-mode .btn-app, .dark-mode .btn-default {
    background-color: #6c757d45;
}	

</style>
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />

</head>
<body class="dark-mode">
	<div class="nirvana-content-bg-color container-scroller"
		style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div
			class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: 35%">

					<div class="row">
						<div class="col-md-6 " style="width: 100%">
							<div class="nirvana-card-color card">
								<div class="card-header">

									<span class="nirvana-summary-title" style="color: #e97531;">Backup
										Recovery Configuration</span>

								</div>
								<div class="card-body" style="padding: 1%;">


									<ul class="nav nav-tabs" role="tablist">
										<li class="nav-item"><a class="nav-link active"
											data-toggle="tab" href="#tabs-1" role="tab">Application</a></li>
										<li class="nav-item"><a class="nav-link"
											data-toggle="tab" href="#tabs-2" role="tab">Event</a></li>

									</ul>

									<div class="tab-content"
										style="padding: 2%; background-color: #13152a !important;">
										<div class="tab-pane active" id="tabs-1" role="tabpanel">



											<div class="row">
												<div class="col-md-6">
													<label for="mailActive1">Nightly Backup Schedule :</label>
												</div>

											</div>
											<div class="row">
												<div class="col-md-6">
													<input type="radio" name="SMS" value="yes" checked>
													<label for="smsActive1">Configuration Backup Only</label>
												</div>
											</div>
											<div class="row">
												<div class="col-md-6">
													<input type="radio" name="SMS" value="yes" checked>
													<label for="smsActive1">Configuration and Data
														Backups</label>
												</div>
											</div>
											<div class="row">
												<div class="col-md-6">
													<input type="radio" name="SMS" value="yes" checked>
													<label for="smsActive1">No Nightly Backups</label>
												</div>
											</div>
											<br>
											<div class="row">
												<div class="col-md-6">
													<label for="mailActive1">Configuration Only Backup
														:</label>
												</div>

											</div>
											<div class="row">
												<div class="col-md-3">

													<label for="Time1">Backup Time Limit(Min) </label><label
														id="lesstime"></label>
												</div>
												<div class="col-md-3">
													<div class="form-group">
														<select id="days" name="days" class="form-control"
															style="color: white; border: 1px solid #6c757d00;">
															<option value="0">0</option>
															<option value="1">1</option>
															<option value="2">2</option>
															<option value="3">3</option>
															<option value="4">4</option>
															<option value="5">5</option>
															<option value="6">6</option>
															<option value="7">7</option>
															<option value="8">8</option>
															<option value="9">9</option>
															<option value="10">10</option>
															<option value="11">11</option>
															<option value="12">12</option>
															<option value="13">13</option>
															<option value="14">14</option>
															<option value="15">15</option>
															<option value="16">16</option>
															<option value="17">17</option>
															<option value="18">18</option>
															<option value="19">19</option>
															<option value="20">20</option>
															<option value="21">21</option>
															<option value="22">22</option>
															<option value="23">23</option>
															<option value="24">24</option>
															<option value="25">25</option>
															<option value="26">26</option>
															<option value="27">27</option>
															<option value="28">28</option>
															<option value="29">29</option>
															<option value="30">30</option>
															<option value="31">31</option>
															<option value="0">32</option>
															<option value="1">33</option>
															<option value="2">34</option>
															<option value="3">35</option>
															<option value="4">36</option>
															<option value="5">37</option>
															<option value="6">38</option>
															<option value="7">39</option>
															<option value="8">40</option>
															<option value="9">41</option>
															<option value="10">42</option>
															<option value="11">43</option>
															<option value="12">44</option>
															<option value="13">45</option>
															<option value="14">46</option>
															<option value="15">47</option>
															<option value="16">48</option>
															<option value="17">49</option>
															<option value="18">50</option>
															<option value="19">51</option>
															<option value="20">52</option>
															<option value="21">53</option>
															<option value="22">54</option>
															<option value="23">55</option>
															<option value="24">56</option>
															<option value="25">57</option>
															<option value="26">58</option>
															<option value="27">59</option>
															<option value="28">60</option>

														</select>
													</div>
												</div>
											</div>

											<div class="row">
												<div class="col-md-3">

													<label for="Time1">Backup Priority</label><label
														id="lesstime"></label>
												</div>
												<div class="col-md-3">
													<div class="form-group">
														<select id="days" name="days" class="form-control"
															style="color: white; border: 1px solid #6c757d00;">
															<option value="High">High</option>
															<option value="low">low</option>
															<option value="Medium">Medium</option>

														</select>
													</div>
												</div>
											</div>

											<div class="row">
												<div class="col-md-6">
													<label for="mailActive1">Data Backup:</label>
												</div>

											</div>
											<div class="row">
												<div class="col-md-3">

													<label for="Time1">Backup Time Limit(Min) </label><label
														id="lesstime"></label>
												</div>
												<div class="col-md-3">
													<div class="form-group">
														<select id="days" name="days" class="form-control"
															style="color: white; border: 1px solid #6c757d00;">
															<option value="0">0</option>
															<option value="1">1</option>
															<option value="2">2</option>
															<option value="3">3</option>
															<option value="4">4</option>
															<option value="5">5</option>
															<option value="6">6</option>
															<option value="7">7</option>
															<option value="8">8</option>
															<option value="9">9</option>
															<option value="10">10</option>
															<option value="11">11</option>
															<option value="12">12</option>
															<option value="13">13</option>
															<option value="14">14</option>
															<option value="15">15</option>
															<option value="16">16</option>
															<option value="17">17</option>
															<option value="18">18</option>
															<option value="19">19</option>
															<option value="20">20</option>
															<option value="21">21</option>
															<option value="22">22</option>
															<option value="23">23</option>
															<option value="24">24</option>
															<option value="25">25</option>
															<option value="26">26</option>
															<option value="27">27</option>
															<option value="28">28</option>
															<option value="29">29</option>
															<option value="30">30</option>
															<option value="31">31</option>
															<option value="0">32</option>
															<option value="1">33</option>
															<option value="2">34</option>
															<option value="3">35</option>
															<option value="4">36</option>
															<option value="5">37</option>
															<option value="6">38</option>
															<option value="7">39</option>
															<option value="8">40</option>
															<option value="9">41</option>
															<option value="10">42</option>
															<option value="11">43</option>
															<option value="12">44</option>
															<option value="13">45</option>
															<option value="14">46</option>
															<option value="15">47</option>
															<option value="16">48</option>
															<option value="17">49</option>
															<option value="18">50</option>
															<option value="19">51</option>
															<option value="20">52</option>
															<option value="21">53</option>
															<option value="22">54</option>
															<option value="23">55</option>
															<option value="24">56</option>
															<option value="25">57</option>
															<option value="26">58</option>
															<option value="27">59</option>
															<option value="28">60</option>

														</select>
													</div>
												</div>
											</div>

											<div class="row">
												<div class="col-md-3">

													<label for="Time1">Backup Priority</label><label
														id="lesstime"></label>
												</div>
												<div class="col-md-3">
													<div class="form-group">
														<select id="days" name="days" class="form-control"
															style="color: white; border: 1px solid #6c757d00;">

															<option value="Low">Low</option>
															<option value="High">High</option>
															<option value="Medium">Medium</option>

														</select>
													</div>
												</div>
											</div>
											<div class="row">
												<div class="col-md-3">

													<label for="ApplicationModule">Application Module :</label><label></label>
												</div>
												<div class="col-md-5">
													<div class="form-group">
														<select id="ApplicationModule" name="ApplicationModule"
															class="form-control"
															style="color: white; border: 1px solid #6c757d00;">

															<option value="Low">JSP</option>
															<option value="High">HTML</option>
															<option value="Medium">XML</option>

														</select>
													</div>
												</div>
											</div>
											<div class="row">
												<div class="col-md-12">


													<div class="card" style="background-color: #343a4075;">
														<div class="row"
															style="padding-top: 1%; padding-bottom: 1%;">
															<div class="col-md-1"
																style="padding-left: 5%; padding-right: 0%;">
																<i class="fa fa-exclamation-circle fa-sm"
																	aria-hidden="true"></i>
															</div>
															<div class="col-md-11">
																<span style="font-size: 14px;">This Backup
																	Recovery Configuration setting is only recommended for
																	user who wish to store their oldest data in the event
																	they exceed their capacity </span>
															</div>
														</div>


													</div>
												</div>

											</div>







										</div>
										<div class="tab-pane" id="tabs-2" role="tabpanel">


											<div class="row">
												<div class="col-md-3">
													<label for="escMail">Backup Recovery Path</label><label
														id="escmaillabel"></label>
												</div>
												<div class="col-md-3">
													<div id="esc_mailID">
														<input type="text" id="esc_mail" class="form-control"
															name="esc_mail" data-toogle="tooltip"
															placeholder="Backup Recovery Path" style="width: 337%;">
													</div>
												</div>
											</div>

											<div class="row">
												<div class="col-md-3">

													<label for="dataRetP">Data Retension Period (days)</label><label
														id="lesstime"></label>
												</div>
												<div class="col-md-3">

													<input onkeyup="retentionperiodOnchange()" type="text"
														id="dataRetP" class="form-control" name="dataRetP"
														data-toogle="tooltip"
														placeholder="Days limit Should be between 1 to 276 days"
														style="width: 337%;">

													<!-- <div class="form-group">
													<select id="days" name="days" class="form-control"
														style="color: white; border: 1px solid #6c757d00;">
														<option value="0">0</option>
														<option value="1">1</option>
														<option value="2">2</option>
														<option value="3">3</option>
														<option value="4">4</option>
														<option value="5">5</option>
														<option value="6">6</option>
														<option value="7">7</option>
														<option value="8">8</option>
														<option value="9">9</option>
														<option value="10">10</option>
														<option value="11">11</option>
														<option value="12">12</option>
														<option value="13">13</option>
														<option value="14">14</option>
														<option value="15">15</option>
														<option value="16">16</option>
														<option value="17">17</option>
														<option value="18">18</option>
														<option value="19">19</option>
														<option value="20">20</option>
														<option value="21">21</option>
														<option value="22">22</option>
														<option value="23">23</option>
														<option value="24">24</option>
														<option value="25">25</option>
														<option value="26">26</option>
														<option value="27">27</option>
														<option value="28">28</option>
														<option value="29">29</option>
														<option value="30">30</option>
														<option value="31">31</option>
													</select>
												</div> -->
												</div>
											</div>

											<div class="row">
												<div class="col-md-12">
													<div class="card"
														style="padding: 1%; background-color: #343a4075;">
														<div class="row">
															<div class="col-md-6 pull-left">
																<span>Ingress rate :</span>
															</div>
															<div class="col-md-6 pull-right">
																<span id="ingressrate">1</span><span id="ingressrate2">M
																	events perday</span>
															</div>
														</div>

														<div class="row">
															<div class="col-md-6 pull-left">
																<span>Storage Capacity :</span>
															</div>
															<div class="col-md-6 pull-right">
																<span id="storagecapacity">30</span><span>M
																	events</span>
															</div>
														</div>



													</div>
												</div>

											</div>






											<div class="row">
												<div class="col-md-3">

													<label for="Backup_Type">Backup Type :</label><label></label>
												</div>
												<div class="col-md-5">
													<div class="form-group">
														<select id="Backup_Type" name="Backup_Type"
															class="form-control" tabindex="2"
															style="color: white; border: 1px solid #6c757d00;" multiple="multiple">

															<option value="Full">Full backup (VSS)</option>
															<option value="Copy">Copy backup (VSS)</option>
															<option value="Incremental">Incremental backup
																(VSS)</option>
															<option value="Differential">Differential backup
																(VSS)</option>


														</select>
													</div>
												</div>
											</div>


											<div class="row">
												<div class="col-md-12">


													<div class="card" style="background-color: #343a4075;">
														<div class="row"
															style="padding-top: 1%; padding-bottom: 1%;">
															<div class="col-md-1"
																style="padding-left: 5%; padding-right: 0%;">
																<i class="fa fa-exclamation-circle fa-sm"
																	aria-hidden="true"></i>
															</div>
															<div class="col-md-11">
																<span style="font-size: 14px;">This Backup
																	Recovery Configuration setting is only recommended for
																	user who wish to store their oldest data in the event
																	they exceed their capacity </span>
															</div>
														</div>


													</div>
												</div>

											</div>


										</div>
									</div>


















									<br> <br>
									<div class="row">
										<div class="col-lg-4"></div>
										<div class="col-lg-4">
											<div class="login-horizental" id="my_centered_buttons">
												<input type="button" class="btn btn-primary m-t-10"
													id="submit-btnAlert" name="submit-btnAlert" value="Submit">&nbsp;&nbsp;
												<input type="button" class="btn btn-primary m-t-10"
													id="resetbtnAlert" name="resetbtnAlert" value="Reset">
											</div>

										</div>
									</div>
									<br>
								</div>
							</div>
						</div>
						<br>
						<div class="col-md-2"></div>

					</div>


				</div>
			</div>





		</div>
	</div>

	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />


	<script
		src="<%=request.getContextPath()%>/static/assets/js/backupConfig.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>


	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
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

	<script
		src="<%=request.getContextPath()%>/resources/Listing/jszip.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<!-- timepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap-timepicker.js"></script>
	<script type="text/javascript">
		
	</script>
</body>
</html>