<%@ page language="java" contentType="text/html; charset=ISO-8859-1"
	pageEncoding="ISO-8859-1"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="ISO-8859-1">
<title>Alert Creation</title>

</head>
</script>
<style type="text/css">
.swal2-icon.swal2-success::after, .swal2-icon.swal2-success::before,
	.swal2-icon.swal2-success .fix {
	background: #191c24;
}

.swal2-icon.swal2-success .placeholder {
	border: 6px solid green;
}

body {
	font-family: Arial;
}

/* Style the tab */
.tab {
	overflow: hidden;
	border: 1px solid #ccc;
	background-color: #f1f1f1;
}

/* Style the buttons inside the tab */
.tab button {
	/*   background-color: inherit; */
	/*   float: left; */
	/*   border: none; */
	/*   outline: none; */
	/*   cursor: pointer; */
	/*   padding: 14px 16px; */
	/*   transition: 0.3s; */
	/*   font-size: 17px; */
	
}

/* Change background color of buttons on hover */
.tab button:hover {
	background-color: #ddd;
}

/* Create an active/current tablink class */
.tab button.active {
	background-color: #ccc;
}

/* Style the tab content */
.tabcontent {
	display: none;
	padding: 6px 12px;
	border: 1px solid #ccc;
	border-top: none;
}

/* Style the close button */
.topright {
	float: right;
	cursor: pointer;
	font-size: 28px;
}

.topright:hover {
	color: red;
}

/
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

h2.swal2-modal .swal2-title {
	color: #000000;
}

.swal2-modal .swal2-content {
	color: #000000;
}

.card-title {
	float: none !important;
	text-align: center !important;
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.swal2-modal {
	border: 2px solid gray;
	margin-left: 48%;
	margin-top: 10%
}
</style>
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
/* 	background-color: #6c757d38; */
}
.row {
	display: flex;
	flex-wrap: wrap;
	margin-right: -0.75rem;
	margin-left: -0.75rem;
	padding-top: 0.5rem;
}

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
}
</style>
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.icon" />


</head>
<body class="dark-mode">
	<div class="nirvana-content-bg-color container-scroller">

		<!-- partial:partials/_sidebar.jsp -->
<%-- 		<jsp:include page="/WEB-INF/views/SoarSideBar1.jsp" /> --%>

		<!-- 		partial -->
		<div
			class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />

			<!-- partial -->
			<div class="main-panel" style="margin-right: 16%;">
				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="width: 118%; margin-left: 8%;">
					<div class="border-right description-block "
						style="margin-top: 16px;margin-left: 472px;">
						<span class="pull-Center" style="font-weight: bold;">Alert Creation</span>
					</div>


					<div class="row">
						<div class="col-md-5" style="margin-top: 7px;">
							<!-- 							<div class="card"> -->
							<!-- 								<div class="card-body"> -->
							<!-- 																		<h4 class="card-title">Data Retetion Period</h4> -->
							<!-- 									<div class="box-header with-border" -->
							<!-- 										style="height: 34px; background-color: #337AB7; width: 100%;"> -->
							<!-- 										<Center> -->
							<!-- 											<h3 class="box-title" style="margin-left: 3%"> -->
							<!-- 												<b style="font-size: 14px; color: white;">Data Retetion -->
							<!-- 													Period </b> -->
							<!-- 											</h3> -->
							<!-- 										</Center> -->
							<!-- 									</div> -->
							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Incident
											Details</span>
									</center>
								</div>


								<div class="card-body">
									<div class="row">

										<div class="col-md-6">

											<div class="form-group">
												<label for="firstname">Status</label>
												<div class="form-group">
													<select id="status" name="status" class="form-control"
														style="color: white; border: 1px solid #6c757d00;"multiple">
														<option value="">----please select----</option>
														<option value="New Incident">New Incident</option>
														<option value="Open Investigation">Open
															Investigation</option>
														<option value="Open Investigation_Resolve">Open
															Investigation_Resolve</option>
														<option value="Open Investigation-False">Open
															Investigation-False Positive</option>
														<option value="Open Investigation-Known Issue">Open
															Investigation-Known Issue</option>
													</select>
												</div>
											</div>
											<div class="form-group">
												<label for="firstname">Severity/Priority</label>
												<div class="form-group">
													<select id="severityOrpriority1" name="severityOrpriority1"
														class="form-control"
														style="color: white; border: 1px solid #6c757d00;">
														<option value="">----please select----</option>
														<option value="S3-Medium">S3-Medium</option>
														<option value="S1-High">S1-High</option>
														<option value="S1-Low">S1-Low</option>
														<option value="S2-Critical">S2-Critical</option>
													</select>
												</div>
											</div>


										</div>
										<div class="col-md-6">

											<div class="form-group">
												<label for="incidentType">Incident Type</label>
												<div class="form-group">
													<select id="incidentType" name="incidentType"
														class="form-control"
														style="color: white; border: 1px solid #6c757d00;">
														<option value="">----please select----</option>
														<option value="Alert">Alert</option>
													</select>
												</div>
											</div>
											<div class="form-group">
												<label for="detectionMethod">Detection Method</label>
												<div class="form-group">
													<select id="detectionMethod" name="detectionMethod"
														class="form-control"
														style="color: white; border: 1px solid #6c757d00;">
														<option value="">----please select----</option>
														<option value="Correlation Search">Correlation
															Search</option>

													</select>
												</div>
											</div>
										</div>


									</div>



								</div>

							</div>

						</div>
						<div class="col-md-5" style="margin-left: 7px; margin-top: 7px">

							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">TimeLine</span>
									</center>
								</div>


								<div class="card-body" style="margin-top: -12px;">
									<div class="row">

										<div class="col-md-6">

											<div class="form-group">
												<label for="incidentOccured">Incident Occurred</label>
												<div class="form-group">
													<input type="date" id="incidentOccured"
														name="incidentOccured" class="form-control">

												</div>
											</div>
											<div class="form-group">
												<label for="firstname">Severity/Priority</label>
												<div class="form-group">
													<!-- 													<div class="cs-form"> -->
													<!-- 														<input type="time" class="form-control" id = "severityOrpriority2"  name ="severityOrpriority2" value="10:05 AM" /> -->
													<!-- 													</div> -->

													<select id="severityOrpriority2" name="severityOrpriority2"
														class="form-control"
														style="color: white; border: 1px solid #6c757d00;">
														<option value="">----please select----</option>
														<option value="S3-Medium">S3-Medium</option>
														<option value="S1-High">S1-High</option>
														<option value="S1-Low">S1-Low</option>
														<option value="S2-Critical">S2-Critical</option>
													</select> </select>
												</div>
											</div>
										</div>
										<div class="col-md-6" style="margin-top: 23px;">

											<div class="form-group">
												<label for="lastname">Incident Type</label>
												<div class="form-group">
													<label for="Incident">Incident Created</label> <label
														for="Incident">April 13,2023 9:40Am</label>
												</div>
											</div>
											<div class="form-group">
												<label for="firstname">Incident Closed</label>
												<div class="form-group">
													<label for="Incident">Automation Level</label> <label
														for="Incident">Not Automated</label>

												</div>
											</div>
										</div>
									</div>

								</div>

							</div>

						</div>


					</div>
					<div class="row">

						<div class="col-md-8" style="width: 80%; margin-left: -12%">
							<div class="nirvana-card-color card"
								style="margin-left: 164px; width: 126%;">

								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Investigation
											Details</span>
									</center>
								</div>

								<div class="card-body">
									<div>
										<table class="table table-bordered table-striped"
											id="dashboardtable" style="width: 100%;">
											<!--                                            
                          			<thead> 
											<tr>
												<!-- 													<th align="center">Sr No</th> -->
											<th align="center"><div class="form-group">
													<label for="firstname">Assigned User</label>
													<div class="form-group">
														<select id="assignedUser" name="assignedUser"
															class="form-control"
															style="color: white; border: 1px solid #6c757d00;">
															<option value="0">-please select-</option>
															<option value="Velox">Velox</option>
															<option value="Shahid">Shahid</option>
															<option value="Rohit">Rohit</option>
															<option value="Manish">Manish</option>
															<option value="Affan">Affan</option>



														</select>
													</div>
													<label for="firstname">Assigned Group</label>
													<div class="form-group">
														<select id="assignedGroup" name="assignedGroup"
															class="form-control"
															style="color: white; border: 1px solid #6c757d00;">
															<option value="0">-please select-</option>
															<option value="Tier II">Tier II</option>
															<option value="Tier 4">Tier 4</option>


														</select>
													</div>
												</div>
												<div class="form-group">
													<label for="lastname">Incident Created By::</label>
													<div class="form-group">
														<label for="Incident"></label> <label for="Incident">Velox</label>
													</div>
												</div>
												<div class="form-group">
													<label for="firstname">Last Updated By::</label>
													<div class="form-group">
														<label for="Incident"></label> <label for="Incident">Velox</label>



													</div></th>
											<th align="center" style="display: -webkit-inline-box;"><div>

													<div class="tab">
														<button class="tablinks"
															onclick="openCity(event, 'London')" id="defaultOpen">Summary</button>
														<button class="tablinks"
															onclick="openCity(event, 'Tokyo')">Attack Vector</button>
														<button class="tablinks"
															onclick="openCity(event, 'Tokyo2')">AttackChaine
															Phase</button>
														<button class="tablinks"
															onclick="openCity(event, 'Tokyo3')">Remediation
															Recommendations</button>
														<button class="tablinks"
															onclick="openCity(event, 'Tokyo4')">AttackChment</button>
													</div>

													<div id="London" class="tabcontent"
														style="display: block; width: 54rem">
														<span onclick="this.parentElement.style.display='none'"
															class="topright">&times</span>
														<div class="mb-3">
															<label for="exampleFormControlTextarea1"
																class="form-label">Investigation Summary</label>
															<textarea class="form-control" id="summary"
																name="summary" rows="10" placeholder="Type a Comment"></textarea>

														</div>
														<button type="button1" class="btn btn-primary" improtant>Post
															Comment</button>

														<button type="button" id="btns" class="btn btn-success">Submit
														</button>


													</div>
													<div id="Tokyo" class="tabcontent"
														style="display: block; width: 54rem">
														<span onclick="this.parentElement.style.display='none'"
															class="topright">&times</span>
														<div class="mb-3">
															<label for="exampleFormControlTextarea3"
																class="form-label">Investigation Attack Vector</label>
															<textarea class="form-control"
																id="exampleFormControlTextarea3" rows="10"
																placeholder="Type a Comment"></textarea>

														</div>
														<button type="button1" class="btn btn-primary" improtant>Post
															Comment</button>
													</div>


													<div id="Tokyo2" class="tabcontent"
														style="display: block; width: 54rem">
														<span onclick="this.parentElement.style.display='none'"
															class="topright">&times</span>
														<div class="mb-3">
															<label for="exampleFormControlTextarea4"
																class="form-label">Investigation AttackChaine
																Phase</label>
															<textarea class="form-control"
																id="exampleFormControlTextarea5" rows="10"
																placeholder="Type a Comment"></textarea>

														</div>
														<button type="button1" class="btn btn-primary" improtant>Post
															Comment</button>
													</div>
													<div id="Tokyo3" class="tabcontent"
														style="display: block; width: 54rem">
														<span onclick="this.parentElement.style.display='none'"
															class="topright">&times</span>
														<div class="mb-3">
															<label for="exampleFormControlTextarea4"
																class="form-label">Investigation Remediation
																Recommendations</label>
															<textarea class="form-control"
																id="exampleFormControlTextarea5" rows="10"
																placeholder="Type a Comment"></textarea>

														</div>
														<button type="button1" class="btn btn-primary" improtant>Post
															Comment</button>
													</div>
													<div id="Tokyo4" class="tabcontent"
														style="display: block; width: 54rem">
														<span onclick="this.parentElement.style.display='none'"
															class="topright">&times</span>
														<div class="mb-3">
															<label for="exampleFormControlTextarea4"
																class="form-label">Investigation AttackChment</label>
															<textarea class="form-control"
																id="exampleFormControlTextarea5" rows="10"
																placeholder="Type a Comment"></textarea>

														</div>
														<button type="button1" class="btn btn-primary" improtant>Post
															Comment</button>
													</div>


												</div>
												</div>
											</tr>
											</thead>
										</table>
									</div>
								</div>


							</div>
						</div>
					</div>
					<div class="row" style="margin-top: 0%; , margin-bottom: 1%;">

						<div class="col-md-8" style="width: 80%; margin-left: -12%">
							<div class="nirvana-card-color card"
								style="margin-left: 166px; width: 127%;">

								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Scan-Plus
											Alert</span>
									</center>
								</div>

								<div class="card-body">
									<table class="table table-bordered table-striped"
										id="dashboardtable" style="width: 100%;">
										<!--                                            
                          			<thead> 
											<tr>
												<!-- 													<th align="center">Sr No</th> -->
										<th align="center"><div class="form-group"></div></th>
										<th align="center" style="display: -webkit-inline-box;"><div>

												<div class="container">
													<!-- 												<h2>Dynamic Tabs with jQuery</h2> -->
													<!-- 												<p>Click on the Tabs to display the active and previous -->
													<!-- 													tab.</p> -->
													<!-- 												<ul class="nav nav-tabs"> -->
													<!-- 													<li class="active"><a href="#home">Home &nbsp; |</a></li>&nbsp; -->
													<!-- 													<li><a href="#menu1"> Alert &nbsp; |</a></li> &nbsp;  -->
													<!-- 													<li><a href="#menu2">Alarm Enrichment &nbsp;  |</a></li>&nbsp; -->
													<!-- 													<li><a href="#menu3">Research &nbsp; |</a></li> -->
													<!-- 												</ul> -->

													<!-- 												<div class="tab-content"> -->
													<!-- 													<div id="home" class="tab-pane fade in active"> -->
													<!-- 														<h3>HOME</h3> -->
													<!-- 														<p>Lorem ipsum dolor sit amet, consectetur adipisicing -->
													<!-- 															elit, sed do eiusmod tempor incididunt ut labore et -->
													<!-- 															dolore magna aliqua.</p> -->
													<!-- 													</div> -->
													<!-- 													<div id="menu1" class="tab-pane fade"> -->
													<!-- 														<h3>Menu 1</h3> -->
													<!-- 														<p>Ut enim ad minim veniam, quis nostrud exercitation -->
													<!-- 															ullamco laboris nisi ut aliquip ex ea commodo consequat.</p> -->
													<!-- 													</div> -->
													<!-- 													<div id="menu2" class="tab-pane fade"> -->
													<!-- 														<h3>Menu 2</h3> -->
													<!-- 														<p>Sed ut perspiciatis unde omnis iste natus error sit -->
													<!-- 															voluptatem accusantium doloremque laudantium, totam rem -->
													<!-- 															aperiam.</p> -->
													<!-- 													</div> -->
													<!-- 													<div id="menu3" class="tab-pane fade"> -->
													<!-- 														<h3>Menu 3</h3> -->
													<!-- 														<p>Eaque ipsa quae ab illo inventore veritatis et -->
													<!-- 															quasi architecto beatae vitae dicta sunt explicabo.</p> -->
													<!-- 													</div> -->
													<!-- 												</div> -->

													<ul class="nav nav-tabs" id="myTabs">

														<li class="nav-item"><a class="nav-link"
															data-toggle="tab" href="#tab2">Alert &nbsp; |</a></li>
														<li class="nav-item"><a class="nav-link"
															data-toggle="tab" href="#tab3">Alarm Enrichment
																&nbsp; |</a></li>
														<li class="nav-item"><a class="nav-link"
															data-toggle="tab" href="#tab4">Research &nbsp; |</a>
														<li class="nav-item"><a class="nav-link"
															data-toggle="tab" href="#tab1">Remedation &nbsp; |</a></li>
													</ul>

													<div class="tab-content">

														<div class="tab-pane" id="tab2">
															<h3>Alert</h3>
															<!-- 															<p>Ut enim ad minim veniam, quis nostrud exercitation -->
															<!-- 																ullamco laboris nisi ut aliquip ex ea commodo consequat.</p> -->

															<div class="row">
																<div class="col">
																	<div>
																		<label for="remoteurl"> Name</label> <input
																			type="text" id="actionname" name="actionname"
																			class="form-control" placeholder="  Name">
																	</div>
																</div>
																<div class="col ">
																	<div>
																		<label for="remoteurl">Category</label> <input
																			type="text" id="remoteurl" name="remoteurl"
																			class="form-control" placeholder="Category">
																	</div>
																</div>

															</div>
															<BR>

															<div class="row">
																<div class="col">
																	<div>
																		<label for="remoteurl">src_Ip</label> <input
																			type="text" id="userkey" name="userkey"
																			class="form-control" placeholder="src_Ip">
																	</div>
																</div>
																<div class="col">
																	<div>
																		<label for="remoteurl">src_port</label> <input
																			type="text" id="userpas" name="userpas"
																			class="form-control" placeholder="src_port">
																	</div>
																</div>
																<div class="col">
																	<div>
																		<label for="remoteurl">dest_ip</label> <input
																			type="text" id="userpas" name="userpas"
																			class="form-control" placeholder="dest_ip">
																	</div>
																</div>
																<div class="col">
																	<div>
																		<label for="remoteurl">dest_port</label> <input
																			type="text" id="userpas" name="userpas"
																			class="form-control" placeholder="dest_port">
																	</div>
																</div>


															</div>
															<BR>

															<div class="row">
																<div class="col">
																	<div>
																		<label for="key_data">Source type</label> <input
																			type="text" id="key_data" name="key_data"
																			class="form-control" placeholder="Source type">
																	</div>
																</div>


																<div class="col">
																	<div>
																		<label for="key_data">Source</label> <input
																			type="text" id="key_Value" name="key_Value"
																			class="form-control" placeholder="Source">
																	</div>
																</div>
																<div class="col">
																	<div>
																		<label for="remoteurl">Host</label> <input type="text"
																			id="userpas" name="userpas" class="form-control"
																			placeholder="host">
																	</div>
																</div>
																<div class="col">
																	<div>
																		<label for="remoteurl">Protocol</label> <input
																			type="text" id="userpas" name="userpas"
																			class="form-control" placeholder="Protocol">
																	</div>
																</div>

															</div>
															<BR>

															<div class="row">
																<div class="col">
																	<div>
																		<label for="key_data">Priority</label> <input
																			type="text" id="key_data" name="key_data"
																			class="form-control" placeholder="Priority">
																	</div>
																</div>


																<div class="col">
																	<div>
																		<label for="key_data">id</label> <input type="text"
																			id="key_Value" name="key_Value" class="form-control"
																			placeholder="id">
																	</div>
																</div>
																<div class="col">
																	<div>
																		<label for="remoteurl">Index</label> <input
																			type="text" id="userpas" name="userpas"
																			class="form-control" placeholder="Index">
																	</div>
																</div>
																<div class="col">
																	<div>
																		<label for="remoteurl">alert date time</label> <input
																			type="text" id="userpas" name="userpas"
																			class="form-control" placeholder="Protocol">
																	</div>
																</div>
																<div class="col">
																	<div>
																		<input type="time" id="userpas" name="userpas"
																			class="form-control" placeholder="">
																	</div>
																</div>
															</div>


														</div>
														<div class="tab-pane" id="tab3">
															<h3>Alarm Enrichment</h3>
															<!-- 															<p>Sed ut perspiciatis unde omnis iste natus error -->
															<!-- 																sit voluptatem accusantium doloremque laudantium, totam -->
															<!-- 																rem aperiam.</p> -->

															<div class="row">
																<div class="col">
																	<div>
																		<label for="remoteurl">Number Of Detection</label> <input
																			type="text" id="actionname" name="actionname"
																			class="form-control" placeholder="Action Name"
																			value="4" readonly="readonly">
																	</div>
																</div>
																<div class="col">
																	<div id="Description">
																		<label for="des"><b>Detected URL</b></label>
																		<div class="form-group" id="descriptn">
																			<label for="des">http://localhost:8080/SecureIT-SIEM/dashboard/AlertCreation</label><br>
																			<label for="des">http://localhost:8080/SecureIT-SIEM/dashboard/AlertCreationS</label><br>
																			<label for="des">http://localhost:8080/SecureIT-SIEM/dashboard/AlertCreation</label><br>
																			<label for="des">http://localhost:8080/SecureIT-SIEM/dashboard/AlertCreationS</label><br>
																			<label for="des">http://localhost:8080/SecureIT-SIEM/dashboard/AlertCreation</label><br>
																			<label for="des">http://localhost:8080/SecureIT-SIEM/dashboard/AlertCreationS</label><br>
																			<label for="des">http://localhost:8080/SecureIT-SIEM/dashboard/AlertCreation</label><br>
																			<label for="des">http://localhost:8080/SecureIT-SIEM/dashboard/AlertCreationS</label><br>
																		</div>
																	</div>
																</div>

															</div>
														</div>
														<div class="tab-pane" id="tab4">
															<h3>Host Communicating with malicious ip</h3>

															<table class="table table-bordered table-striped"
																id="mytable">
																<thead>
																	<tr>
																		<th>Host</th>
																		<th>Src_ip</th>
																		<th>Dest_ip</th>
																		<th>Date_time</th>
																	</tr>
																</thead>
															</table>

														</div>
														<div class="tab-pane" id="tab1">
															<h3>Remidiation</h3>


															<div class="row">
																<div class="col">
																	<div>
																		<label for="remoteurl"></label>
																		<button type="button" class="btn btn-primary btn-lg"
																			id="btn1">
																			symantecSep system Lockdown <i
																				class="fa fa-spinner fa-spin" style="display: none"
																				id="sp1"></i>
																		</button>
																	</div>
																</div>
																<div class="col ">
																	<div>
																		<label for="remoteurl">SEP System Lockdown
																			Result:</label> <input type="text" id="remoteurl"
																			name="remoteurl" class="form-control" placeholder="">
																	</div>
																</div>
															</div>
															<br>
															<div class="row">
																<div class="col">
																	<div>
																		<label for="remoteurl"></label>
																		<button type="button" class="btn btn-primary btn-lg"
																			id="btn2">
																			symantecSep Update Blacklist <i
																				class="fa fa-spinner fa-spin" style="display: none"
																				id="sp2"></i>
																		</button>
																	</div>
																</div>
																<div class="col ">
																	<div>
																		<label for="remoteurl">SEP Update Blacklist
																			Result:</label> <input type="text" id="remoteurl"
																			name="remoteurl" class="form-control" placeholder="">
																	</div>
																</div>
															</div>
															<br>
															<div class="row">
																<div class="col">
																	<div>
																		<label for="remoteurl"></label>
																		<button type="button" class="btn btn-primary btn-lg"
																			id="btn3">
																			Set Notable event to Resolved <i
																				class="fa fa-spinner fa-spin" style="display: none"
																				id="sp3"></i>
																		</button>
																	</div>
																</div>
																<div class="col ">
																	<div>
																		<label for="remoteurl">Set Notable event
																			Status Results</label> <input type="text" id="remoteurl"
																			name="remoteurl" class="form-control" placeholder="">
																	</div>
																</div>
															</div>



														</div>
													</div>
													<hr>
													<p class="act">
														<b>Active Tab</b>: <span></span>
													</p>
													<p class="prev">
														<b>Previous Tab</b>: <span></span>
													</p>
												</div>
											</div>


											</div>
											</div>
										</tr>
										</thead>
									</table>
								</div>
								<div></div>

							</div>




						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
	<jsp:include page="/WEB-INF/views/alertcreationFooter.jsp" />
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- endinject -->
	<!-- Plugin js for this page -->
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<!-- Font Awesome Icons -->
	<link rel="stylesheet"
		href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">

	<script
		src="<%=request.getContextPath()%>/static/assets/js/AlertCreation.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>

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
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>

	<script>
		function openCity(evt, cityName) {
			var i, tabcontent, tablinks;
			tabcontent = document.getElementsByClassName("tabcontent");
			for (i = 0; i < tabcontent.length; i++) {
				tabcontent[i].style.display = "none";
			}
			tablinks = document.getElementsByClassName("tablinks");
			for (i = 0; i < tablinks.length; i++) {
				tablinks[i].className = tablinks[i].className.replace(
						" active", "");
			}
			document.getElementById(cityName).style.display = "block";
			evt.currentTarget.className += " active";
		}
		// Get the element with id="defaultOpen" and click on it
		document.getElementById("defaultOpen").click();
	</script>
	<%-- 	<script src="<%=request.getContextPath()%>/static/AdminPro/js/AlertCreation.js"></script> --%>

</body>
</html>