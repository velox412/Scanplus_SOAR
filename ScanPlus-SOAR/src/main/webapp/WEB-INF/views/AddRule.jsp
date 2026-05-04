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
.btn-group {
    height: 36px;
   
}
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

.form-control {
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
.card-title {

    float: none !important;
   text-align: center !important;
   
   color: #fff !important;

/*     margin-bottom: 8% !important; */
}
.dark-mode .btn-app, .dark-mode .btn-default {
  
    background-color: #343a40 !important;
 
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
				<div class="content-wrapper" style="margin-left: 35%">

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
											<div class="form-group" id="Setsourcetype" style="">
												<div id="source">
													<select id="setsource" tabindex="2" class="form-control"
														style="" data-toogle="tooltip" name="setsource"
														multiple="multiple">

													</select>
												</div>
											</div>


										</div>

									</div>
									<div class="row">

										<div class="col-md-6">
											<label for="rulemsgupdate" style=""> Event</label> <select
												id="event_flow" name="event_flow" tabindex="3"
												class="form-control" style="border: 1px solid #6c757d;"
												data-toogle="tooltip" onchange="getevent(this.value);">
												<option value="-1">Please Select Event</option>
												<option value="winodwserver">Windows-Server</option>
												<option value="linuxserver">Linux Server</option>
												
												
<!-- 												<option value="registry">Registry</option> -->
											</select>
										</div>
										<div class="col-md-6" id="typeevent" style="display: none">
                                    	<label for="sevieritytype" style="">Event Type</label>
											<div class="form-group" id="eventtype"
												style="border: 1px solid #6c757d;">
												<div id="windowdiv">
													<select id="setwindow" name="setwindow"
														style="border: 1px solid #6c757d;" class="form-control"
														data-toogle="tooltip" onchange="geteventdata(this.value);">
														<option value="-1">Please Select Event Type</option>
														<option value="blockport">Port Block</option>
														<option value="blocksrcip">SourceIP Block</option>
														<option value="useradd">User Add</option>
														<option value="passreset">Password Reset</option>
                                                        <option value="blockusb">USB Block</option>
                                                        <option value="killprocess">Process Kill</option>
                                                        <option value="monitorprocess">Process Monitor</option>
													</select>
												</div>
												
													
												
											</div>


										</div>
									</div>
									<div class="row" id="portdiv" style="display:none;">


										<div class="col-md-6" >


											<label for="sourceport1" style="">Custom Source Port
											</label>
											<!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
											<div id="sourceport">
												<select id="source_portflow" name="source_portflow"
													class="form-control" style="border: 1px solid #6c757d;"
													data-toogle="tooltip" onchange="getsourceport(this.value);">
													<option value="-1">Please Select Source Port</option>
													<option value="any">Any</option>
													<option value="custom">Custom</option>


												</select>
											</div>
										</div>
										<div class="col-md-6">

											<label for="rulemsgupdate" style=""> Source Port</label> <input
												type="text" id="source_port" tabindex="4" name="source_port"
												style="" class="form-control"
												placeholder="  Please Enter Source Port">


										</div>


									</div>

									<div class="row" id="sourceipdiv" style="display:none;">
										<div class="col-md-6">

											<label for="sevieritytype" style="">Source IP Type</label>
											<!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
											<div id="sourceSevierity">
												<select id="source_flow" name="source_flow"
													class="form-control" style="border: 1px solid #6c757d;"
													data-toogle="tooltip" onchange="getsourceipp(this.value);">
													<option value="-1">Please Select Source IP</option>
													<option value="any">Any</option>
													<option value="local">Local IP</option>
													<option value="custom">Custom</option>


												</select>
											</div>


										</div>
										<div class="col-md-6">

											<div id="customsource_divofSorceIp" style="">
												<label for="rulemsgupdate"> Custom Source IP</label> <input
													type="text" id="custom_source_ipval"
													name="custom_source_ipval" style="" class="form-control"
													placeholder=" Enter Source IP" tabindex="4">

											</div>
										</div>


									</div>
                            <div class="row" id="userdiv" style="display:none;">
										<div class="col-md-6">

											<label for="rulemsgupdate"> Username</label> <input
													type="text" id="custom_username"
													name="custom_username" style="" class="form-control"
													placeholder=" Enter Username" tabindex="4">
											

										</div>
										<div class="col-md-6">

											
												<label for="rulemsgupdate"> Password</label> <input
													type="password" id="custom_pass"
													name="custom_pass" style="" class="form-control"
													placeholder=" Enter Password" tabindex="4">

											
										</div>


									</div>

							<div class="row" id="passdiv" style="display:none;">
										<div class="col-md-6">

											<label for="rulemsgupdate"> Username</label> <input
													type="text" id="custom_username1"
													name="custom_username1" style="" class="form-control"
													placeholder=" Enter Username" tabindex="4">
											

										</div>
										<div class="col-md-6">

											
												<label for="rulemsgupdate"> Reset Password</label> <input
													type="password" id="custom_pass1"
													name="custom_pass1" style="" class="form-control"
													placeholder=" Enter Password" tabindex="4">

											
										</div>


									</div>
							
								
									<div class="row" id="usbdiv" style="display:none;">


										<div class="col-md-6" >


											<label for="usb1" style="">USB
											</label>
											<!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
											
												<select id="usbflow" name="usbflow"
													class="form-control" style="border: 1px solid #6c757d;"
													data-toogle="tooltip">
													<option value="-1">Please Select USB</option>
													<option value="connectusb">Connected</option>
												    <option value="disconnectusb">Disconnected</option>
												


												</select>
											
										</div>
										


									</div>
									<div class="row" id="processdiv" style="display:none;">


										<div class="col-md-6" >


											<label for="killprocess1" style="">Process 
											</label>
											<!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
											
												<select id="processflow" name="processflow"
													class="form-control" style="border: 1px solid #6c757d;"
													data-toogle="tooltip">
													<option value="-1">Please Select Process</option>
														<option value="processexecuted">ProcessExecuted</option>
														<option value="processkilled">ProcessKilled</option>


												</select>
											
										</div>
<!-- 										<div class="col-md-6" > -->


<!-- 											<label for="monitorprocess1" style="">Application Name -->
<!-- 											</label> -->
<!-- 											<input -->
<!-- 													type="text" id="application_name1" -->
<!-- 													name="application_name1" style="" class="form-control" -->
<!-- 													placeholder=" Enter Application Name" tabindex="4"> -->
											
											
											
<!-- 										</div> -->


									</div>
									<div class="row" id="processmonitordiv" style="display:none;">


										<div class="col-md-6" >


											<label for="monitorprocess1" style="">Application Name
											</label>
											<input
													type="text" id="application_name"
													name="application_name" style="" class="form-control"
													placeholder=" Enter Application Name" tabindex="4">
											
											
											
										</div>
										


									</div>
									<div class="row" id="countdiv" style="display:none">
										<div class="col-md-6">

											<label for="rulemsgupdate" style=""> Count</label> <input
												type="text" id="count" name="count" style="height: 36px;"
												class="form-control" placeholder="Please Enter Count ">



										</div>
										<div class="col-md-6" >
											<label for="rulemsgupdate" style="">Period</label>
											<div class="row "style="width:100%;margin-left:1%;border: 1px solid #6c757d; " > 
											<div class="col-md-4 ">

											
												<label for="lastname">Hours </label>
												<div class="form-group">
													<select id="hrs" name="hrs" class="form-control"
														style="border: 1px solid #6c757d; ">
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
													
													</select>
												</div>
									

										</div>
										<div class="col-md-4" >

											
												<label for="lastname">Minutes </label>
												<div class="form-group">
													<select id="minutes" name="minutes" class="form-control"
														style="border: 1px solid #6c757d; ">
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
														<option value="32">32</option>
														<option value="33">33</option>
														<option value="34">34</option>
														<option value="35">35</option>
														<option value="36">36</option>
														<option value="37">37</option>
														<option value="38">38</option>
														<option value="39">39</option>
														<option value="40">40</option>
														<option value="41">41</option>
														<option value="42">42</option>
														<option value="43">43</option>
														<option value="44">44</option>
														<option value="45">45</option>
														<option value="46">46</option>
														<option value="47">47</option>
														<option value="48">48</option>
														<option value="49">49</option>
														<option value="50">50</option>
														<option value="51">21</option>
														<option value="52">52</option>
														<option value="53">53</option>
														<option value="54">54</option>
														<option value="55">55</option>
														<option value="56">56</option>
														<option value="57">57</option>
														<option value="58">58</option>
														<option value="59">59</option>
														

													</select>
												</div>
											</div>

									
										</div>
</div>
									</div>
									<br>
									<div class="row" id="timediv" style="display:none">
										<div class="col-md-6">
											<label class="" style="">From Interval Time: (HH:MM)</label> <input
												placeholder="Time" id="timepickerfrom" type="text"
												class="form-control timepicker12" name="timepickerfrom"
												value="00:05" style="">

										</div>
										<div class="col-md-6">
											<label class="" style="">To Interval Time: (HH:MM)</label> <input
												placeholder="Time" id=timepickerto type="text"
												class="form-control timepicker12" name="timepickerto"
												value="00:05" style="">

										</div>


									</div>
									
									<div class="row">
										<div class="col-md-6">
											<input type="checkbox" id="ruleaction1" name="ruleaction"
												class="moduleds" value="drop" /> Discard <input
												type="checkbox" id="ruleaction1" name="ruleaction"
												class="moduleds" value="alert" /> Alert <input
												type="checkbox" id="ruleaction" name="ruleaction"
												class="moduleds" value="action"
												onclick="show_alert('action');" /> Action


										</div>
										


										<div class="col-md-6">
											<div id="actiontousb" name="actiontousb"
												style="display: none">
												<label for="Action" style=""> Action</label> <select
													id="actionName" name="actionName" tabindex="3"
													class="form-control" style="border: 1px solid #6c757d;"
													data-toogle="tooltip">
													<option value="-1">Please Select Action</option>
													<option value=disableusb">Block USB</option>
													<option value="allowusb">Allow USB</option>

												</select>

											</div>
											<div id="actiontoprocess" name="actiontoprocess"
												style="display: none">
												<label for="Action" style=""> Action</label> <select
													id="actionName1" name="actionName1" tabindex="3"
													class="form-control" style="border: 1px solid #6c757d;"
													data-toogle="tooltip">
													<option value="-1">Please Select Action</option>
													<option value="killprocess">Kill Process</option>
													<option value="Blacklistprocess">Blacklist Process</option>

												</select>

											</div>
												<div id="actiontotake" name="actiontotake"
												style="display: none">
												<label for="Action" style=""> Action</label> <select
													id="actionName2" name="actionName2" tabindex="3"
													class="form-control" style="border: 1px solid #6c757d;"
													data-toogle="tooltip">
													<option value="-1">Please Select Action</option>
													<option value="prevent">Prevent</option>
													<option value="allow">Allow</option>

												</select>

											</div>

										</div>
									</div>
									<br> <br> <br> <br>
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


	<script
		src="<%=request.getContextPath()%>/static/assets/js/addrule.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->

	<!-- endinject -->
	<!-- Plugin js for this page -->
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
		window.onload = function() {
			var html = '<font style="font-size: 13px"> Admin Panel</font>';
			document.getElementById("b1").innerHTML = html;
		}
	</script>


</body>
</html>