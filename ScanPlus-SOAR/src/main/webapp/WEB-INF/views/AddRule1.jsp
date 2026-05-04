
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


label:not(.form-check-label):not(.custom-file-label) {
	font-size: 0.75rem !important;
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
</style>
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />

</head>
<body class="dark-mode">
<div class="container-scroller" style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="content-wrapper" style="margin-left:35%">

					<div class="row">
						<div class="col-md-6 " style="width: 100%">
							<div class="card">

								<div class="card-header">
									<center>
										<h3 class="card-title">Add Event Rule</h3>
									</center>
								</div>


								<div class="card-body">

									<div class="row">
										<div class="col-md-6">
											<div style="">
												<label for="rulenameupdate">Rule Name</label> <input
													type="text" id="rulename" tabindex="1" style=""
													name="rulename" class="form-control"
													placeholder="Enter Rule Name" tabindex="2">
											</div>
										</div>
										<div class="col-md-6">
											<label for="sourcetype">Event Source</label>
											<!--<input type="text" id="rulesource" name="rulesource" class="form-control" placeholder="Enter Source">-->
											<div class="form-group" id="Setsourcetype"
												style="">
												<div id="source">
													<select id="setsource" tabindex="2" class="form-control"
														style="" data-toogle="tooltip" name="setsource"
														multiple="multiple">
													</select>
												</div>
											</div>


										</div>

									</div>
									<br>
									<div class="row">
										<div class="col-md-6">

											<label for="sevieritytype" style="">Source
												IP Type</label>
											<!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
											<div id="sourceSevierity">
												<select id="source_flow" name="source_flow"
													class="form-control"
													style="border: 1px  solid  #6c757d;"
													data-toogle="tooltip" onchange="getsourceipp(this.value);">
													<option value="-1">Please Select Source IP</option>
													<option value="local">Local IP</option>
													<option value="custom">Custom</option>
													<option value="any">Any</option>

												</select>
											</div>


										</div>

										<div class="col-md-6"></div>



									</div>
									<br>
									<div class="row">

										<div class="col-md-6">

											<div id="customsource_divofSorceIp" style="">
												<label for="rulemsgupdate"> Custom Source IP</label> <input
													type="text" id="custom_source_ipval"
													name="custom_source_ipval"
													style=""
													class="form-control" placeholder=" Enter Source IP"
													tabindex="4">

											</div>
										</div>
										<div class="col-md-6">

											<label for="rulemsgupdate" style="">
												Source Port</label> <input type="text" id="source_port" tabindex="4"
												name="source_port"
												style=""
												class="form-control"
												placeholder="  Please Enter Source Port">


										</div>
									</div>
									<br>
									<div class="row">


										<!--<div class="col-md-6">-->
										<div class="col-md-6">
											<label for="sevieritytype" style="">Destination
												IP Type</label>
											<div class="form-group" id="destIpDiv"
												style="">
												<div id="destIp">
													<select id="destination_flow" tabindex="3"
														class="form-control" style="border: 1px  solid  #6c757d;"
														data-toogle="tooltip" name="destination_flow"
														onchange="getdesteip(this.value);">
														<option value="-1">Please Select Destination IP</option>
														<option value="local">Local IP</option>
														<option value="any">Any</option>
														<option value="custom">Custom</option>
													</select>
												</div>
												<!--</div>-->

											</div>
										</div>

										<div class="col-md-6"></div>

									</div>


									<br>
									<div class="row">
										<div class="col-md-6">
											<div id="customDest_div" style="">
												<label for="rulemsgupdate" style="">
													Custom Destination IP</label> <input type="text"
													id="custom_dest_ip" tabindex="4" name="custom_dest_ip"
													style=" "
													class="form-control"
													placeholder="  Enter Custom Destination IP" tabindex="4">

											</div>
										</div>

										<div class="col-md-6">
											<label for="rulemsgupdate" style="">
												Destination Port</label> <input type="text" id="dest_port"
												tabindex="4" name="dest_port"
												style="width: 94%; height: 36px; margin-left: 1%;"
												class="form-control"
												placeholder="  Please Enter Destination Port ">


										</div>
									</div>
									<br>
									<div class="row">

										<div class="col-md-6">
											<label for="rulemsgupdate" style="">
												Protocol Type</label> <select id="type" name="type" tabindex="3"
												class="form-control" style="border: 1px  solid  #6c757d;'"
												data-toogle="tooltip">
												<option value="-1">Please Select Protocol</option>
												<option value="TCp">TCP</option>
												<option value="ICMP">ICMP</option>
												<option value="UDP">UDP</option>
											</select>
										</div>
										<div class="col-md-6">


											<label for="sevieritytype" style="">Severity</label>
											<div class="form-group" id="Setsevieritytype"
												style="">
												<div id="sevierity">
													<select id="setsevierity" name="setsevierity"
														style=""
														class="form-control" data-toogle="tooltip"
														multiple="multiple">

														<option value="info">Info</option>
														<option value="error">error</option>
														<option value="warning">Warning</option>
														<option value="notice">notice</option>
														<option value="critical">Critical</option>
														<option value="alert">Alert</option>


													</select>
												</div>
											</div>


										</div>
										<br>
										<div class="row">
											<div class="col-md-6">
												<label for="rulemsgupdate" style="margin-left: 8%">Token</label>
												<input type="text" id="token" name="token"
													style="margin-left: 8%;width:160% "
													class="form-control" tabindex="4">

											</div>
											<div class="col-md-6">
												<label for="sevieritytype" style="margin-left: 73%;">MergeTo</label>
												<div class="form-group" id="mergetoDiv"
													style="width: 155%; margin-left: 73%;">
													<div id="MERGETO">
														<select id="mergeTo" style="width: 100%;border: 1px  solid  #6c757d;" name="mergeTo"
															tabindex="3" class="form-control" data-toogle="tooltip">
															<option value="-1">Please Select</option>
															<option value="security">Security</option>
															<option value="health">Health</option>
															<option value="health">Threat</option>
															<option value="none">None</option>
														</select>
													</div>
													<!--</div>-->

												</div>
											</div>
										</div>
										<br>
										<div class="row">
											<div class="col-md-6">
												<label class="" style="margin-left: 8%">Interval
													Time: (HH:MM)</label> <input placeholder="Time" id="timepicker"
													type="text" class="form-control timepicker12"
													name="timepicker" value="00:05"
													style="width: 135%; margin-left: 8%;">

											</div>
											<div class="col-md-6">

												<label for="rulemsgupdate" style="margin-left: 47%;">
													Count</label> <input type="text" id="count" name="count"
													style="height: 36px; width: 130%; margin-left: 47%; "
													class="form-control"
													placeholder="  Please Enter Count ">



											</div>
											<br>
										</div>
										
										<div class="row">
											<div class="col-md-12">
<br>
												<div id="actionradio" style="margin-left: 5%;" class="form-group">
													<label for="ruleaction1">Action: </label> <input
														type="radio" id="ruleaction" name="ruleaction"
														value="drop" tabindex="5" onclick="show_alert('drop');"
														checked="checked"> Discard <input type="radio"
														id="ruleaction" name="ruleaction" value="threat"
														tabindex="6" onclick="show_alert('threat');">
													Threat <input type="radio" id="ruleaction"
														name="ruleaction" value="alert" tabindex="7"
														onclick="show_alert('true');"> Alert
												</div>



											</div>
											<!--                                       </div> -->
											<!--                                        <div class="row"> -->
											<div class="col-md-6">
												<!--<label for="rulemsgupdate"></label>-->

												<div class="actionhide" id="alertoption"
													style="display: none; margin-left: 8%">
													<label for="ruleactionupdate1">Alert </label> <br> <input
														type="checkbox" id="action1" name="action1" value="mail"
														tabindex="5" checked="checked"> Mail &nbsp; <input
														type="checkbox" id="action1" name="action1" value="sms"
														tabindex="6"> SMS &nbsp; <input type="checkbox"
														id="action1" name="action1" value="popup" tabindex="7">
													Popup

												</div>
											</div>

											<div class="col-md-6">
												<div id="actiontosend" name="actiontosend"
													style="display: none">
													<label for="Action" style="margin-left: -101%">
														Action</label> <select id="actionName" name="actionName"
														tabindex="3" class="form-control"
														style="width: 82%; margin-left: -101%;border: 1px  solid  #6c757d;"
														data-toogle="tooltip">
														<option value="-1">Please Select Action</option>
														<option value="Block IP">Block IP</option>
														<option value="Block Port">Block Port</option>
														<option value="Block App">Block App</option>
													</select>

												</div>

											</div>
											<br>
											<br>
											<br>
											<br>
											<!--                                 </div> -->


											<!--                                 <br><br><br><br> -->
											<!--                                   <div class="row"> -->

											<div class="col-lg-12" style="margin-left: 40%">

												<input type="button" class="btn btn-primary m-t-10"
													id="setrulesubmit" name="setrulesubmit" value="Submit"
													tabindex="9">&nbsp; <input type="reset"
													class="btn btn-primary m-t-10" id="setrulereset"
													name="setrulereset" value="Reset" tabindex="10">
											</div>

										</div>


									</div>
								</div>
							</div>
							<br>
							<div class="col-md-2"></div>

						</div>


					</div>
				</div>




				<!-- content-wrapper ends -->
				<!-- partial:partials/_footer.jsp -->
				<!-- 			<div> -->
				<%-- 			<jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>
				<!-- 			</div> -->
				<!-- partial -->

				<!-- main-panel ends -->

				<!-- page-body-wrapper ends -->
			</div>
		</div>
	</div>
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />


	<script src="<%=request.getContextPath()%>/static/assets/js/addrule1.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->

	<!-- endinject -->
	<!-- Plugin js for this page -->
		<script src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>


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
		window.onload = function() {
			var html = '<font style="font-size: 13px"> Admin Panel</font>';
			document.getElementById("b1").innerHTML = html;
		}
	</script>


</body>
</html>