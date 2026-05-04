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
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.css"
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

.swal2-modal .swal2-input {
	height: 69px;
	padding: 0 12px;
	background-color: #2b2f41;
	color: white;
}

.swal2-modal {
	min-height: 315px;
	-webkit-align-items: center;
	align-items: center;
	-webkit-justify-content: center;
	justify-content: center;
	-webkit-flex-direction: column;
	flex-direction: column;
	border-radius: 10px;
	height: 60%;
}

.bg-success, .swal2-modal .swal2-buttonswrapper .swal2-styled.swal2-confirm
	{
	background-color: #54c062b5 !important;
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
	href="<%=request.getContextPath()%>/static/assets/images/favicon.png" />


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
						<div class="col-md-5 " style="width: 100%">
							<div class="nirvana-card-color card">
								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Create
											Group</span>
									</center>
								</div>
								<div class="card-body">

									<div class="row">

										<div class="col-md-6" id="GroupNameDiv">

											<label for="group_name1" style="">Group Name</label>
											<div class="form-group">
												<input type="text" tabindex="1"
													placeholder="Enter Group Name" class="form-control"
													style="height: 30px;" id="group_name" name="group_name" />
											</div>
										</div>



										<div class="col-md-6" id="MembersDivvv">

											<label for="members">Members To Be Added</label>

											<div id="MembersDiv" class="form-group"
												style="margin-left: 0%; width: 104%;">
												<select id="memberstobeadded" name="memberstobeadded"
													class="form-control"
													style="color: white; background-color: #2A3038; width: 41%; height: 100%;"
													multiple="multiple" data-toggle="tooltip">
													<option value="Snehal">Snehal</option>
													<option value="Kajal">Kajal</option>
													<option value="Payal">Payal</option>
													<option value="Sakshi">Sakshi</option>
													<option value="Sangita">Sangita</option>
													<option value="Sumukh">Sumukh</option>
													<option value="Kuldip">Kuldip</option>
													<option value="Rachana">Rachana</option>
													<option value="Akash">Akash</option>
													<option value="Shital">Shital</option>
													<option value="Pratiksha">Pratiksha</option>
													<option value="Gaurav">Gaurav</option>
													<option value="Poonam">Poonam</option>
													<option value="Kiran">Kiran</option>
													<option value="Affan">Affan</option>
													<option value="Rizwan">Rizwan</option>
													<option value="Rohit">Rohit</option>
													<option value="Shantanu">Shantanu</option>
													<option value="Pooja">Pooja</option>
													<option value="Seema">Seema</option>
													<option value="Darshan">Darshan</option>
													<option value="Tushar">Tushar</option>
												</select>
											</div>
										</div>

										<!-- ------------------ -->
										<div style="margin-left: 43%; margin-top: 1%;"
											id="CreateAssign">
											<center>
												<button id="Create" type="Test"
													class="btn btn-primary m-t-10 " onclick="Create()">
													<span tabindex="6" class="ladda-label">Create</span>
												</button>

												<!-- <button id="AssignTo" type="Test"
													class="btn btn-primary m-t-10 " onclick="AssignToo()">
													<span tabindex="6" class="ladda-label">Assign To</span>
												</button> -->
												<br>
											</center>
										</div>




										<!-- ----------------- -->

									</div>

									<!-- ---- -->



									<!-- <div class="row">

										<div class="col-md-6" id="GroupNamesSS">

											<label for="GroupNamesAA" style="">Group Names</label>
											<div class="form-group">

												<select name="GroupNamesSelect" id="GroupNamesSelect"
													style="width: 97%; height: 29px;">
												</select>
											</div>

										</div>


										<div class="col-md-6" id="CategoryYY">

											<label for=Category>Category</label>

											<div id="CategoryDiv" class="form-group"
												style="margin-left: 0%; width: 104%;">
												<select id="Category1" name="Category1" class="form-control"
													style="color: white; background-color: #2A3038; width: 41%; height: 100%;"
													multiple="multiple" data-toggle="tooltip">
													<option value="Malware_Attack">Malware_Attack</option>
													<option value="Ransomeware_Attack">Ransomeware
														Attack</option>
													<option value="Phishing_Attack">Phishing Attack</option>
													<option value="Password_Attack">Password Attack</option>
													<option value="ManInMiddle_Attack">Man-In-Middle
														Attack</option>
													<option value="SQL_Injetion">SQL Injetion Attack</option>
													<option value="DOS">DOS</option>
													<option value=Insider_Threat>Insider Threat</option>
													<option value="Cryptojaking">Cryptojaking</option>
													<option value="ZeroDayExploit">Zero Day Exploit</option>
												</select>
											</div>
										</div>
									</div>
									<div id="Submitttttt">
										<center>
											<button id="SubmitAssignto" type="Test"
												class="btn btn-primary m-t-10 " onclick="SubmitAssignto()">
												<span tabindex="6" class="ladda-label">Submit</span>
											</button>
											<br>
										</center>
									</div> -->
									<!-- ---- -->
								</div>
							</div>
						</div>
					</div>

					<div class="row">

						<div class="col-md-10" style="width: 80%; left: -20%"
							id="tablelisting">


							<div class="nirvana-card-color card">

								<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">Group
											Details</span>
									</center>
								</div>

								<!-- -------- -->


								<table class="table table-bordered table-striped"
									id="goupdetails_table" style="width: 100%">

									<thead>
										<tr>

											<th>Delete</th>
											<th>Edit</th>
											<th>View</th>
											<th>Assign Category</th>
											<th>Group Names</th>
											<!-- <th>Members To Be Added</th>
											<th>Group Names</th>
											<th>Category</th> -->

										</tr>
									</thead>
								</table>


								<!------ -->
							</div>
						</div>
					</div>


					<!-- -------------- -->


					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-editgroup" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 16px; margin-top: 121px;">
						<div class="nirvana-card-color modal-dialog"
							style="width: fit-content;">
							<div class="nirvana-card-color modal-content"
								style="width: fit-content">
								<div class="nirvana-card-color modal-header">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -68%">
										<span aria-hidden="true">&times;</span>
									</button>
									<span class="nirvana-card-color modal-title"
										id="myLargeModalLabel"
										style="margin-right: 40%; color: #e97531;">Edit Group</span>

								</div>
								<div class="nirvana-card-color modal-body"
									style="width: fit-content">
									<!--<form action="">-->
									<div class="row">

										<div class="col-md-6" id="GroupNameDiv">

											<label for="group_name1" style="">Group Name</label>
											<div class="form-group">
												<input type="text" tabindex="1"
													placeholder="Enter Group Name" class="form-control"
													style="height: 30px;" id="group_name2" name="group_name2" />
											</div>
										</div>
										<div class="col-md-6" id="MembersDivvv">

											<label for="members">Members To Be Added</label>

											<div id="MembersDiv2" class="form-group"
												style="margin-left: 0%; width: 104%;">
												<select id="memberstobeadded1" name="memberstobeadded1"
													class="form-control"
													style="color: white; background-color: #2A3038; width: 41%; height: 100%;"
													multiple="multiple" data-toggle="tooltip">
													<option value="Snehal">Snehal</option>
													<option value="Kajal">Kajal</option>
													<option value="Payal">Payal</option>
													<option value="Sakshi">Sakshi</option>
													<option value="Sangita">Sangita</option>
													<option value="Sumukh">Sumukh</option>
													<option value="Kuldip">Kuldip</option>
													<option value="Rachana">Rachana</option>
													<option value="Akash">Akash</option>
													<option value="Shital">Shital</option>
													<option value="Pratiksha">Pratiksha</option>
													<option value="Gaurav">Gaurav</option>
													<option value="Poonam">Poonam</option>
													<option value="Kiran">Kiran</option>
													<option value="Affan">Affan</option>
													<option value="Rizwan">Rizwan</option>
													<option value="Rohit">Rohit</option>
													<option value="Shantanu">Shantanu</option>
													<option value="Pooja">Pooja</option>
													<option value="Seema">Seema</option>
													<option value="Darshan">Darshan</option>
													<option value="Tushar">Tushar</option>
												</select>
											</div>
										</div>
									</div>


									<div class="row">

										<div class="col-md-6" id="CategoryYY">

											<label for=Category>Category</label>

											<div id="CategoryDiv2" class="form-group"
												style="margin-left: 0%; width: 104%;">
												<select id="Category2" name="Category2" class="form-control"
													style="color: white; background-color: #2A3038; width: 41%; height: 100%;"
													multiple="multiple" data-toggle="tooltip">
													<option value="Malware_Attack">Malware_Attack</option>
													<option value="Ransomeware_Attack">Ransomeware
														Attack</option>
													<option value="Phishing_Attack">Phishing Attack</option>
													<option value="Password_Attack">Password Attack</option>
													<option value="ManInMiddle_Attack">Man-In-Middle
														Attack</option>
													<option value="SQL_Injetion">SQL Injetion Attack</option>
													<option value="DOS">DOS</option>
													<option value=Insider_Threat>Insider Threat</option>
													<option value="Cryptojaking">Cryptojaking</option>
													<option value="ZeroDayExploit">Zero Day Exploit</option>
												</select>
											</div>
										</div>
									</div>



									<br>
									<div class="row">
										<center>
											<div class="col-md-8" style="margin-left: 150%">
												<input type="submit" class="btn btn-primary m-t-10"
													id="editgroup_button" name="editgroup_button"
													value="Update">&nbsp;&nbsp;
										</center>
									</div>
								</div>
							</div>
						</div>
					</div>
					<!-- --------------- -->




					<!-- -------------- -->
					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="modal-assigngroup" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel1" aria-hidden="true"
						style="margin-left: 16px; margin-top: 121px;">
						<div class="nirvana-card-color modal-dialog"
							style="width: fit-content;">
							<div class="nirvana-card-color modal-content"
								style="width: fit-content">
								<div class="nirvana-card-color modal-header">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -95%;">
										<span aria-hidden="true">&times;</span>
									</button>
									<span class="nirvana-card-color modal-title"
										id="myLargeModalLabel1"
										style="color: #e97531; margin-right: 13%;">Assign
										Category To Group</span>

								</div>
								<div class="nirvana-card-color modal-body"
									style="width: fit-content">
									<!--<form action="">-->

									<div class="row">

										<div class="col-md-6" id="Category45">

											<label for=Category>Category</label>
                                           </div>
											<div class="col-md-6" id="CategoryDiv8" class="form-group"
												style="margin-left: 0%; width: 104%;">
												<select id="Category8" name="Category8" class="form-control"
													style="color: white; background-color: #2A3038; width: 41%; height: 100%;"
													multiple="multiple" data-toggle="tooltip">
													<option value="Malware_Attack">Malware_Attack</option>
													<option value="Ransomeware_Attack">Ransomeware
														Attack</option>
													<option value="Phishing_Attack">Phishing Attack</option>
													<option value="Password_Attack">Password Attack</option>
													<option value="ManInMiddle_Attack">Man-In-Middle
														Attack</option>
													<option value="SQL_Injetion">SQL Injetion Attack</option>
													<option value="DOS">DOS</option>
													<option value=Insider_Threat>Insider Threat</option>
													<option value="Cryptojaking">Cryptojaking</option>
													<option value="ZeroDayExploit">Zero Day Exploit</option>
												</select>
											</div>
										</div>
									</div>



									<br>
									<div class="row">
										<center>
											<div class="col-md-8" style="margin-left: 80%">
												<input type="submit" class="btn btn-primary m-t-10"
													id="assigngroup" name="assigngroup" value="submit">&nbsp;&nbsp;


											
										</center>
									</div>
								</div>
							</div>
						</div>
					</div>
					<!-- --------------- -->


					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="groupassigned" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true"
						style="margin-left: 5%">
						<div class="modal-dialog" style="width: 180%;">
							<div class="modal-content"
								style="width: 150%;border: 2px solid #A9A9A9;background-color: #191c24;margin-left: -35%;margin-top: 34%;">
								<div class="modal-header" style="">
									<button type="button" class="close" data-dismiss="modal"
										aria-label="Close" style="margin-right: -58%; margin-top: -4%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h4 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 40%; color: #e97531;">View Group
										Details</h4>

								</div>
								<div class="modal-body" id="groupassigned_div"></div>

							</div>
						</div>
					</div>


					<!---------------------->



				</div>

			</div>
		</div>
	</div>
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />

	<script
		src="<%=request.getContextPath()%>/static/assets/js/CreateAssignGroup.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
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
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.js"></script>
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