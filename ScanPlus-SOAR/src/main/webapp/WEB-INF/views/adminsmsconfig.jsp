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
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">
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
</style>
<!-- endinject -->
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
font-size


:

 

0
.75rem

 

!
important


;
}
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
</style>
<style type="text/css">
.multiselect-container {
	/* 	width: 100%; */
	max-height: 200px;
	overflow-x: hidden;
	overflow-y: auto;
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

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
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
.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
	font-size: 12px;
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
.dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus) {
    border-color: #6c757d00;
    background-color: #6c757d38;
}
.btn, .fc .fc-button-group > .btn, .fc .btn-group > button, .fc .fc-button-group > button, .ajax-upload-dragdrop .btn-group > .ajax-file-upload, .fc .ajax-upload-dragdrop .fc-button-group > .ajax-file-upload, .ajax-upload-dragdrop .fc .fc-button-group > .ajax-file-upload, .swal2-modal .swal2-buttonswrapper .btn-group > .swal2-styled, .fc .swal2-modal .swal2-buttonswrapper .fc-button-group > .swal2-styled, .swal2-modal .swal2-buttonswrapper .fc .fc-button-group > .swal2-styled, .wizard > .actions .btn-group > a, .fc .wizard > .actions .fc-button-group > a, .wizard > .actions .fc .fc-button-group > a, .btn-group-vertical > .btn, .fc .btn-group-vertical > button, .ajax-upload-dragdrop .btn-group-vertical > .ajax-file-upload, .swal2-modal .swal2-buttonswrapper .btn-group-vertical > .swal2-styled, .wizard > .actions .btn-group-vertical > a {
    position: relative;
    flex: 1 1 auto;
}
button:not(:disabled), [type="button"]:not(:disabled), [type="reset"]:not(:disabled), [type="submit"]:not(:disabled) {
    cursor: pointer;
    border-color: #6c757d00;
    background-color: #6c757d38;
}
.row {
    display: flex;
    flex-wrap: wrap;
    margin-right: -0.75rem;
    margin-left: -0.75rem;
    padding-top: 0.5rem;
}
table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td {
    border-bottom-width: 0;
    font-size: 12px;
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
	<div class="nirvana-content-bg-color container-scroller" style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
		<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper" style="margin-left: -5%">
					<div class="row" style="height: 500px">
						<div class="col-md-2"></div>
						<div class="col-md-9">

							<div class="nirvana-card-color card">
								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">SMS Config</span>
									</center>
								</div>
								<div class="card-body">

									<div class="row">
										<div class="col-md-6" id="api2">
											<div class="form-group">
												<label for="apiname" style="margin-left: 20px;">API
													Name</label> <input type="text" class="form-control" id="apiname"
													name="apiname" style="width: 96%; margin-left: 20px;"
													placeholder="Enter API Name" data-toogle="tooltip"
													tabindex="1">
											</div>
										</div>


										<div class="col-md-6" id="urlname">
											<div class="form-group">
												<label for="apiurl" style="margin-left: 20px;">API
													URL</label> <input type="text" class="form-control" id="apiurl"
													name="apiurl" style="width: 96%; margin-left: 20px;"
													placeholder="Enter API URL" data-toogle="tooltip"
													tabindex="2">
											</div>
										</div>
									</div>
									<div class="row">
										<div class="col-md-3" id="api2">
											<div class="form-group">
												<label for="uname" style="margin-left: 20px;">Username(Variable)</label>
												<input type="text" class="form-control" id="uname"
													name="uname" style="width: 90%; margin-left: 20px;"
													placeholder="Enter Username" data-toogle="tooltip"
													tabindex="3">
											</div>
										</div>

										<div class="col-md-3" id="api2">
											<div class="form-group">
												<label for="uservalue1" style="margin-left: 20px;">Value</label>
												<input type="text" class="form-control" id="uservalue1"
													name="uservalue1" style="width: 90%; margin-left: 20px;"
													placeholder="Enter value" data-toogle="tooltip"
													tabindex="4">
											</div>
										</div>

										<div class="col-md-3" id="api2">
											<div class="form-group">
												<label for="userpswd" style="margin-left: 20px;">Password(Variable)</label>
												<input type="text" class="form-control" id="userpswd"
													name="userpswd" style="width: 90%; margin-left: 20px;"
													placeholder="Enter Password" data-toogle="tooltip"
													tabindex="5">
											</div>
										</div>


										<div class="col-md-3" id="api2">
											<div class="form-group">
												<label for="pwdvalue1" style="margin-left: 20px;">Value</label>
												<input type="password" class="form-control" id="pwdvalue1"
													name="pwdvalue1" style="width: 90%; margin-left: 20px;"
													placeholder="Enter User value" data-toogle="tooltip"
													tabindex="6">
											</div>
										</div>
									</div>
<div class="row">
									<div class="col-md-3" id="api2">
										<div class="form-group">
											<label for="userID" style="margin-left: 20px;">API
												User ID</label> <input type="text" class="form-control" id="userID"
												name="userID" style="width: 90%; margin-left: 20px;"
												placeholder="Enter API User ID" data-toogle="tooltip"
												tabindex="7">
										</div>
									</div>

									<div class="col-md-3" id="api2">
										<div class="form-group">
											<label for="uidvalue" style="margin-left: 20px;">Value</label>
											<input type="text" class="form-control" id="uidvalue"
												name="uidvalue" style="width: 90%; margin-left: 20px;"
												placeholder="Enter API ID value" data-toogle="tooltip"
												tabindex="8">
										</div>
									</div>
									
									

									<div class="col-md-6" id="urlname">
										<div class="form-group">
											<label for="active4" style="margin-left: 20px;">Active</label>
											
											
											
											<select id="active4" name="active4"
												style=" border: 1px  solid  #6c757d00; margin-left: 20px; width: 96%" class="form-control"
												data-original-title="" title="" tabindex="9">
												<option value="">Please Select</option>
												<option value="Yes">Yes</option>
												<option value="No">No</option>
											</select>
										</div>
									</div>
									</div>
									<div class="row">

									<div class="col-md-6" id="urlname">
										<div class="form-group">
											<label for="cname" style="margin-left: 20px;">Mobile
												No(Variable)</label> <input type="text" class="form-control"
												id="cname" name="cname"
												style="width: 96%; margin-left: 20px;"
												placeholder="Enter Contact variable" data-toogle="tooltip"
												tabindex="10">
										</div>
									</div>

									<div class="col-md-6" id="urlname">
										<div class="form-group">
											<label for="text1" style="margin-left: 20px;">Text(variable)</label>
											<input type="text" class="form-control" id="text1"
												name="text1" style="width: 96%; margin-left: 20px;"
												placeholder="Enter Contact variable" data-toogle="tooltip"
												tabindex="11">
										</div>
									</div>
									</div>
									<br>
									<div class="form-group-inner">
										<div class="login-btn-inner">
											<div class="row">
												<div class="col-lg-1"></div>
												<div class="col-lg-4">
													<div class="login-horizental cancel-wp pull-left">
														<button id="add"
															class="btn btn-sm btn-primary login-submit-cs"
															onclick="AddFunc()" name="add" value="Add">Add</button>


													</div>

												</div>
												<div class="col-lg-4"></div>
											</div>
										</div>
									</div>

									<div class="col-md-6" id="other1" style="display: none;">
										<div class="form-group">
											<div class="col-md-6">
												<input type="text" class="form-control" id="otherinput1"
													name="otherinput1" style="width: 90%; margin-left: 20px;"
													placeholder="Enter text" data-toogle="tooltip">
											</div>
											<div class="col-md-6">
												<input type="text" class="form-control" id="otherinput2"
													name="otherinput2" style="width: 90%; margin-left: 20px;"
													placeholder="Enter text" data-toogle="tooltip">
											</div>
										</div>
									</div>


									<div class="col-md-6" id="other2" style="display: none;">
										<div class="form-group">
											<div class="col-md-6">
												<input type="text" class="form-control" id="otherinput3"
													name="otherinput3" style="width: 90%; margin-left: 20px;"
													placeholder="Enter text" data-toogle="tooltip">
											</div>
											<div class="col-md-6">
												<input type="text" class="form-control" id="otherinput4"
													name="otherinput4" style="width: 90%; margin-left: 20px;"
													placeholder="Enter text" data-toogle="tooltip">
											</div>
										</div>
									</div>

									<div class="col-md-6" id="other3" style="display: none;">
										<div class="form-group">
											<div class="col-md-6">
												<input type="text" class="form-control" id="otherinput5"
													name="otherinput5" style="width: 90%; margin-left: 20px;"
													placeholder="Enter text" data-toogle="tooltip">
											</div>
											<div class="col-md-6">
												<input type="text" class="form-control" id="otherinput6"
													name="otherinput6" style="width: 90%; margin-left: 20px;"
													placeholder="Enter text" data-toogle="tooltip">
											</div>
										</div>
									</div>

									<div class="col-md-6" id="other4" style="display: none;">
										<div class="form-group">
											<div class="col-md-6">
												<input type="text" class="form-control" id="otherinput7"
													name="otherinput7" style="width: 90%; margin-left: 20px;"
													placeholder="Enter text" data-toogle="tooltip">
											</div>
											<div class="col-md-6">
												<input type="text" class="form-control" id="otherinput8"
													name="otherinput8" style="width: 90%; margin-left: 20px;"
													placeholder="Enter text" data-toogle="tooltip">
											</div>
										</div>
									</div>

									<div class="col-md-6" id="other5" style="display: none;">
										<div class="form-group">
											<div class="col-md-6">
												<input type="text" class="form-control" id="otherinput9"
													name="otherinput9" style="width: 90%; margin-left: 20px;"
													placeholder="Enter text" data-toogle="tooltip">
											</div>
											<div class="col-md-6">
												<input type="text" class="form-control" id="otherinput10"
													name="otherinput10" style="width: 90%; margin-left: 20px;"
													placeholder="Enter text" data-toogle="tooltip">
											</div>
										</div>
									</div>

									<div class="col-md-6" id="other6" style="display: none;">
										<div class="form-group">
											<div class="col-md-6">
												<input type="text" class="form-control" id="otherinput11"
													name="otherinput11" style="width: 90%; margin-left: 20px;"
													placeholder="Enter text" data-toogle="tooltip">
											</div>
											<div class="col-md-6">
												<input type="text" class="form-control" id="otherinput12"
													name="otherinput12" style="width: 90%; margin-left: 20px;"
													placeholder="Enter text" data-toogle="tooltip">
											</div>
										</div>
									</div>

									<div class="form-group-inner">
										<div class="login-btn-inner">
											<div class="row">
												<div class="col-lg-4"></div>
												<div class="col-lg-4">
													<div class="login-horizental cancel-wp pull-left">
														<button id="submit-btnSMS"
															class="btn btn-primary m-t-10 ">
															Submit <span id="spinner" tabindex="6" style="display: none"><i
																class="fa fa-refresh fa-spin fa-10x"></i></span>
														</button>
														<button id="resetbtnSMS" type="Test"
											class="btn btn-primary m-t-10 ">
											<span tabindex="6" class="ladda-label">Reset</span>
										</button>
														
														<!-- <button id="test_button1" type="button"  data-style="expand-right" class="btn btn-sm btn-primary login-submit-cs" data-target="#modal-default"><span tabindex="6" >Test</span></button>   -->
														<button id="test_button1" type="button"
															data-style="expand-right"
															class="btn btn-primary m-t-10 "
															data-toggle="modal" data-target="#modal-default">
															<span tabindex="6">Test</span>
														</button>
													</div>

												</div>
												<div class="col-lg-4"></div>
											</div>
										</div>
									</div>
								</div>
							</div>

							<br> <br> <br> <br>


						</div>
					</div>
				
	
	
	
	
	
	
	
	<br><br><br><br>
	
	<div class="row">

						<div class="col-md-10" style="width: 80%; left:12%">
						
					
								<div class="nirvana-card-color card">
						
							<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">SMS Configuration Details</span>
									</center>
								</div>
								                                            
								<div class="card-body">
									<div>
										<table class="table  table-bordered table-striped"
											id="Listing_Copy">
											<thead>
												<tr>

													<th align="center">Delete</th>
													<th align="center">Sr No</th>
												
													<th align="center">API Name</th>
													
													<th align="center">URL</th>
													


												</tr>
											</thead>
										</table>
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
		src="<%=request.getContextPath()%>/static/assets/js/smsconfig.js"></script>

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
	<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
	<script type="text/javascript">
// WRITE THE VALIDATION SCRIPT.
function isNumber(evt) {
    var iKeyCode = (evt.which) ? evt.which : evt.keyCode
    if (iKeyCode != 46 && iKeyCode > 31 && (iKeyCode < 48 || iKeyCode > 57))
        return false;

    return true;
</script>
</body>
</html>