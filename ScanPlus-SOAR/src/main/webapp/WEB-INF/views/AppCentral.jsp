<%@ page contentType="text/html; charset=UTF-8"%>

<!DOCTYPE html>
<html lang="en">
<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SOAR</title>

<!-- plugins:css -->
<!-- endinject -->
<!-- Plugin css for this page -->
<!-- Bootstrap 3.3.7 -->
<!-- Bootstrap 3.3.7 -->

<link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/4.0.0/css/bootstrap.min.css">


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
.btn-group {
	height: 36px;
}

.card-title {
	float: none !important;
	text-align: center !important;
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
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
</style>
<style>
.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

#password+.mdi {
	cursor: pointer;
	pointer-events: all;
}

#cpassword+.mdi {
	cursor: pointer;
	pointer-events: all;
}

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

.modal-header {
	justify-content: center; /* Center the header content */
}





.card {
    border: 1px solid #58587f;
    background-color: #1a253b;
    box-shadow: 3px 5px 8px -7px #000;
    height: 300px; /* Fixed height for cards */
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.card-body {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
}

.header {
    flex: 1;
}

.lower-part {
    margin-top: 24%;
}




/* Progress container style */
.progress {
    --bs-progress-height: 1rem;
    --bs-progress-font-size: 0.65625rem;
    --bs-progress-bg: #1a253b;
    --bs-progress-border-radius: 0;
    --bs-progress-box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.075);
    --bs-progress-bar-color: #101827;
    --bs-progress-bar-bg: #4885f0;
    --bs-progress-bar-transition: width 0.6s ease;
    display: none; /* Initially hidden */
    height: var(--bs-progress-height);
    overflow: hidden;
    font-size: var(--bs-progress-font-size);
    background-color: var(--bs-progress-bg);
    border-radius: var(--bs-progress-border-radius);
}

/* Progress bar inside the progress container */
.progress-bar {
    color: var(--bs-progress-bar-color);
    background-color: var(--bs-progress-bar-bg);
    width: 0%; /* Start with 0 width */
    transition: var(--bs-progress-bar-transition);
    height: 100%; /* Ensure the progress bar takes the full height of the container */
}




</style>
<style type="text/css">



.modal-dialog-scrollable .modal-body {
    overflow-y: auto;
}

.modal-content {
    margin: 0 auto;
    border-color: #1d2b45;
    background-color: #151e30;

}

.mt-3 {
    margin-top: 1rem !important;
}

.actions .actions-rows {  
    max-height: 26vh;
    overflow-y: auto;
}

.actions .action {
    border-left: 4px solid;
    border-radius: 0;
    background: #1d2b45;
    border-color: transparent;
}

.actions .action.enrichment {
    border-left-color: #79d359;
}

.actions .action.containment {
    border-left-color: #ff4343;
}

.actions .action.notification {
    border-left-color: #0692cf;
}

.ps-2 {
    padding-left: 0.625rem !important;
}

.p-1 {
    padding: 0.25rem !important;
}





.dark-mode .modal-content {
    background-color: #151e30;
}



.modal-body {
    position: relative;
    flex: 1 1 auto;
    padding: var(--bs-modal-padding);
}





.dropzone-container {
    border: 2px dashed #152b4b;
    border-radius: 10px;
    background-color: #101f37;
    padding: 20px;
    text-align: center;
    cursor: pointer;
    color: #a0a0a0;
}

.dropzone-container:hover {
    border-color: #ffffff;
    color: #ffffff;
}

.icon {
    font-size: 2.6rem;
    display: block;
    margin-bottom: 10px;
}

.dropzone-text {
    font-size: 1.1rem;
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

		<div
			class="nirvana-content-bg-color container-fluid page-body-wrapper">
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

				<!-- search -->
<!-- 				<div style="display: flex; justify-content: flex-end;"> -->
<!-- 					<div class="input-group input-group-sm" -->
<!-- 						style="width: 210px; margin-right: -71px"> -->
<!-- 						Adjust width as needed -->
<!-- 						<input class="form-control form-control-navbar search-menu-box" -->
<!-- 							type="search" placeholder="Search" aria-label="Search" -->
<!-- 							style="color: white;"> -->
<!-- 					</div> -->
<!-- 				</div> -->


				<div
					class="header d-flex flex-row justify-content-between align-items-center p-2"
					style="margin-left: -7%;">
					<div class="header-left">
						<button type="button" data-testid="btn_playbooks"
							class="playbooks active btn btn-text" onclick="AddIntegration();">
							<span class="badge bg-primary"
								style="margin-left: 7%;" id="playbookcount">Add Integrations</span>
						</button>
						<span class="divider">&nbsp;-&nbsp;</span>
						<button type="button" data-testid="btn_integrations"
							class="integrations  btn btn-text" onclick="showIntegration();">
							INTEGRATIONS<span class="badge bg-primary" style="margin-left: 7%;" id="integrationcount">0</span>
						</button>
					</div>
					<div class="header-right d-flex flex-row align-items-center">
						<h6 id="marketplace-search-input"
							data-testid="label-with-text-input"
							class="label-with-text-input d-flex mb-0 me-3 align-self-center">
							<span class="input-container"><input type="text"
								name="marketplace-search-input" class="text-input cust-ms-4"
								style="background-color: #13233c; color: #ffffff; width: 99%"
								placeholder="Search" value=""></span>
						</h6>
						<div class="text-muted">Current actions per hour count: 0 of
							200</div>
						
					</div>
				</div>




				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: -9%" id="chartid">
					<br>
					<div class="row" style="width: 102%;" id="allcases_data_div"></div>
					<i class="fa fa-spinner fa-spin" id="headerspinner"
						style="font-size: 30px; position: absolute; left: 50%; top: 35%;"></i>
					<br>
				</div>

               <!--  -->

<!-- 				<div class="modal fade bs-example-modal-lg" id="assignToPlaybook1" -->
<!-- 					tabindex="-1" role="dialog" aria-labelledby="myLargeModalLabel" -->
<!-- 					aria-hidden="true"> -->
<!-- 					<div class="modal-dialog" style="width: fit-content;"> -->
<!-- 						<div class="modal-content" -->
<!-- 							style="width: 140%; height: 150%; margin-left: -7%;"> -->
<!-- 							<div class="modal-header"> -->
<!-- 								<button type="button" class="close" data-bs-dismiss="modal" -->
<!-- 									aria-label="Close" style="margin-right: -102%"> -->
<!-- 									<span aria-hidden="true">&times;</span> -->
<!-- 								</button> -->
<!-- 								<h5 class="modal-title" id="myLargeModalLabel" -->
<!-- 									style="margin-right: 61%">Assign Playbook</h5> -->
<!-- 							</div> -->
<!-- 							<div class="modal-body" > -->
<!-- 								<div class="img-box"> -->
<!-- 									<div class="thumb"> -->
<!-- 										<img src="" class="loaded" alt="" -->
<!-- 											style="background-color: rgb(255, 255, 255);"> -->
<!-- 									</div> -->
<!-- 								</div> -->
<!-- 								<h5>Microsoft EWS</h5> -->
<!-- 								<div class="heading mb-5"> -->
<!-- 									<div class="version"> -->
<!-- 										<span class="me-1">Version</span><span>2.4</span> -->
<!-- 									</div> -->
<!-- 									<div class="date"> -->
<!-- 										<span class="me-1">Updated</span>11/12/24 -->
<!-- 									</div> -->
<!-- 								</div> -->
<!-- 								<h4>Introduction</h4> -->
<!-- 								<div class="description mb-5"> -->
<!-- 									<p> -->
<!-- 										<span>Perform actions on Microsoft EWS mailboxes, -->
<!-- 											accounts and security settings.</span> -->
<!-- 									</p> -->
<!-- 								</div> -->
<!-- 								<h4>Support</h4> -->
<!-- 								<div class="support mb-5"> -->
<!-- 									<a href="" target="_blank">Documentation</a> -->
<!-- 								</div> -->
<!-- 								<h4>Actions</h4> -->
<!-- 								<div class="actions mt-3"> -->
<!-- 									<div class="actions-rows row g-0 overflow-auto"> -->
<!-- 										<div class="col-6 mb-3 pe-2"> -->
<!-- 											<div class="action containment p-1 ps-2">Delete -->
<!-- 												Attachments</div> -->
<!-- 										</div> -->
<!-- 										<div class="col-6 mb-3 ps-2"> -->
<!-- 											<div class="action enrichment p-1 ps-2">Get Searchable -->
<!-- 												Mailboxes</div> -->
<!-- 										</div> -->
<!-- 										<div class="col-6 mb-3 pe-2"> -->
<!-- 											<div class="action notification p-1 ps-2">Reply To -->
<!-- 												Email</div> -->
<!-- 										</div> -->
<!-- 										<div class="col-6 mb-3 ps-2"> -->
<!-- 											<div class="action containment p-1 ps-2">Junk Mail</div> -->
<!-- 										</div> -->
<!-- 										<div class="col-6 mb-3 pe-2"> -->
<!-- 											<div class="action containment p-1 ps-2">Copy Email</div> -->
<!-- 										</div> -->
<!-- 										<div class="col-6 mb-3 ps-2"> -->
<!-- 											<div class="action enrichment p-1 ps-2">Get Out Of -->
<!-- 												Office</div> -->
<!-- 										</div> -->
<!-- 										<div class="col-6 mb-3 pe-2"> -->
<!-- 											<div class="action enrichment p-1 ps-2">Download Mail -->
<!-- 												As EML</div> -->
<!-- 										</div> -->
<!-- 										<div class="col-6 mb-3 ps-2"> -->
<!-- 											<div class="action enrichment p-1 ps-2">Get Contacts</div> -->
<!-- 										</div> -->
<!-- 										<div class="col-6 mb-3 pe-2"> -->
<!-- 											<div class="action enrichment p-1 ps-2">Get Attachments</div> -->
<!-- 										</div> -->
<!-- 										<div class="col-6 mb-3 ps-2"> -->
<!-- 											<div class="action enrichment p-1 ps-2">Search Emails -->
<!-- 												Extended</div> -->
<!-- 										</div> -->
<!-- 										<div class="col-6 mb-3 pe-2"> -->
<!-- 											<div class="action notification p-1 ps-2">Send Email</div> -->
<!-- 										</div> -->
<!-- 										<div class="col-6 mb-3 ps-2"> -->
<!-- 											<div class="action containment p-1 ps-2">Delete Email</div> -->
<!-- 										</div> -->
<!-- 									</div> -->
<!-- 								</div> -->
<!-- 							</div> -->

<!-- 							<div class="modal-footer"> -->
<!-- 								<div> -->
<!-- 									<button type="button" class="btn btn-text-primary">Install</button> -->
<!-- 								</div> -->
<!-- 							</div> -->
<!-- 						</div> -->
<!-- 					</div> -->
<!-- 				</div> -->

             <!--  -->
             
             
             
             <!--                    Create Playbook Modal -->

				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="addIntegrationModal" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true"
					style="margin-left: 0%; margin-top: 4%;">
					<div class="modal-dialog" style="width: 180%;">
						<div class="modal-content"
							style="width: 100%; border: 2px solid #152b4b; margin-left: 0%; background-color: #101f37">
							<div class="modal-header"
								style="margin-left: -2px; margin-top: -2px; width: 501px; background-color: #000000;">
								<button type="button" class="close" data-bs-dismiss="modal"
									aria-label="Close" style="margin-right: -103%; margin-top: -3%">
									<span aria-hidden="true">&times;</span>
								</button>
								<h5 class="modal-title" id="myLargeModalLabel"
									style="margin-right: 77%; text-align: center;">New
									Integrations</h5>

							</div>



							<div class="modal-body"
								style="overflow-y: auto; overflow-x: hidden;">

								<div class="form-group">
								<div class="row">
								<div class="col-md-6">
									<label for="name">Integration Name:</label> <input type="text"
										class="form-control" id="IntegrationName" value=""
										placeholder="Enter Name"
										onblur="storeData('NodeName', this.value)">
								    </div>

										<div class="col-md-6">
											<label for="ContainmentType">Containment</label> <input
												type="text" class="form-control" id="ContainmentType"
												placeholder="Enter Containment Action">
										</div>

									</div>		
								</div>

								<div class="form-group">
									<div class="row">
										<div class="col-md-6">
											<div class="form-group">
												<label for="actionActivityFields">Enrichment</label> <input
													type="text" class="form-control" id="EnrichmentType"
													placeholder="Enter Enrichment Action">
											</div>
										</div>
										
										
										<div class="col-md-6">
											<div class="form-group">
												<label for="NotificationType">Notification</label> <input
													type="text" class="form-control" id="NotificationType"
													placeholder="Enter Notification Action">
											</div>
										</div>

										

									</div>

								</div>
								
								<div class="form-group">
									<div class="row">
										<div class="col-md-6">
											<div class="form-group">
												<label for="DescriptionIntegration">Description</label> <input
													type="text" class="form-control" id="Description"
													placeholder="Enter Integration Description">
											</div>
										</div>
										
										
										<div class="col-md-6">
											<div class="form-group">
												<label for="IntegrationVersion">Version</label> <input
													type="text" class="form-control" id="Version"
													placeholder="Enter Integration Version">
											</div>
										</div>

										

									</div>

								</div>



								<div class="form-group">
									<label for="file-input">Select File</label>
									<div class="dropzone-container">
										<div role="presentation" tabindex="0"
											onclick="document.getElementById('file-input').click()">
											<input id="file-input" accept="" type="file" tabindex="-1"
												style="display: none;">
											<p class="dropzone-text font-italic">
												<i class="icon icon-xl"></i> Drag some
												file here or click to select file
											</p>
										</div>
									</div>
								</div>





							</div>



							<div class="modal-footer">

								<button type="button" class="btn btn-primary"
									id="submitIntegrationAdd">UPLOAD</button>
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
		src="<%=request.getContextPath()%>/static/assets/js/AppCentral.js"></script>
	<!-- Datepickeer -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<!-- datepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>


	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>


	<%-- 	<script src="<%=request.getContextPath()%>/resources/highcharts.js"></script> --%>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/highcharts-3d.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/variable-pie.js"></script> --%>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/js/exporting.js"></script> --%>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/js/export-data.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>


	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->

	<!-- endinject -->
	<!-- Plugin js for this page -->
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- End plugin js for this page -->
	<!-- inject:js -->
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
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/tableExport.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/data-table-active.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table-editable.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-editable.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table-resizable.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/colResizable-1.5.source.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/bootstrap-table-export.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/jspdf.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/AdminPro/js/data-table/jspdf.plugin.autotable.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>




	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>

	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

	<script src="https://code.highcharts.com/highcharts.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>

	<SCRIPT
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
		src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.bundle.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<!-- mutliple selecteed -->
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>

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

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>

	<script
		src="<%=request.getContextPath()%>
			/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js">
		
	</script>
	<!-- datepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/datejs/moment.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/datejs/moment-timezone-with-data.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>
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
		src="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.js"></script>

	<script type="text/javascript">
		
	</script>


	<script type="text/javascript">
		<script type="text/javascript">
		$(function() {
			$('#datetimepicker').datetimepicker({
				icons : {
					time : "fa fa-clock-o",
					date : "fa fa-calendar",
					up : "fa fa-arrow-up",
					down : "fa fa-arrow-down"
				}
			});
		});
	</script>

</body>
</html>