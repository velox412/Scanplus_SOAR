<%@ page contentType="text/html; charset=UTF-8"%>
<!DOCTYPE html>
<html lang="en">

<head>
<!-- Required meta tags -->
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SOAR</title>
<%--<link rel="stylesheet" href="<%=request.getContextPath()%>/static/assets/css/font-awesome.min.css"> --%>
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css"
	type="text/css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">

<!-- Daterange picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.css">

<!-- Date Picker -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css">
<!-- Date Time Picker -->
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.css">
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.min.css">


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
<!-- <link
	href="http://ajax.googleapis.com/ajax/libs/jqueryui/1.8.16/themes/ui-lightness/jquery-ui.css"
	rel="stylesheet" type="text/css" /> -->

<link
	href="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.css"
	rel="stylesheet" />

<link
	href="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.css"
	rel="stylesheet" />


<link
	href="<%=request.getContextPath()%>/static/assets/js/bootstrap-tagsinput.css"
	rel="stylesheet" />

<link
	href="<%=request.getContextPath()%>/static/assets/resources/css/select2.min.css"
	rel="stylesheet" />


<link
	href="<%=request.getContextPath()%>/static/assets/resources/awesomplete/awesomplete.css"
	rel="stylesheet" type="text/css">
<!-- <link rel="stylesheet"

	href="http://code.jquery.com/ui/1.12.1/themes/smoothness/jquery-ui.css"> -->

<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>


<!-- <script src="https://cdn.jsdelivr.net/npm/chart.js"></script> -->
<style type="text/css">

/*  td { word-wrap: break-word;max-width:2000px; }              */
</style>
<style type="text/css">
.awesomplete {
	display: inline-block;
	position: relative;
	margin-left: 22%;
	margin-top: -90%;
}

.swal2-icon.swal2-success::after, .swal2-icon.swal2-success::before,
	.swal2-icon.swal2-success .fix {
	background: #191c24;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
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

.dataTables_scrollHeadInner {
	box-sizing: content-box;
	width: 414px;
	padding-right: 0px;
}

.swal2-modal {
	border: 2px solid gray;
	margin-left: 48%;
	margin-top: 10%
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

.ui-widget-content {
	border: 1px solid #aaaaaa;
	background: #343a40;
	color: #ffffff;
	font-size: small;
}

/* .dropdown { */
/* /*             display: none; /* Initially hide the dropdown */
* / * /
	/*             position: absolute; */
	/*             background-color: #090a15; */
	/*             color: white; */
	/*             padding: 10px; */
	/*         } */                                               

.dt-buttons {
	float: left;
	margin-right: 10px;
}

.dark-mode .nav-tabs .nav-item.show .nav-link, .dark-mode .nav-tabs .nav-link.active
	{
	background-color: #191c24 !important;
}

.dark-mode .dropdown-menu {
	background-color: #1e1e2f;
	color: #fff;
}

.datetimepicker table tr td.day:hover {
	background: #2b1111
}

.datetimepicker thead tr:first-child th:hover, .datetimepicker tfoot th:hover
	{
	background: #2b1111;
}

.datetimepicker table tr td span:hover {
	background: #2b1111;
}

.nav-tabs .nav-link {
	background: none !important;
}

#modal-viewAssign {
	display: none;
	position: fixed;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	*/
	/*      border: 1px solid #ccc;  */
	*/
	/*        padding: 20px;  */
	/*      max-width: 80%;  */
	/*       max-height: 80%;  */
	/*       overflow-y: auto;  */
}

.highlight {
	background-color: yellow;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}
/* div.dataTables_wrapper div.dataTables_paginate { */
/* 	margin-left: 20%; */
/* 	margin-top: 3%; */
/* } */
.card-header:first-child {
	border-bottom: 2px solid #6c757d;
}

html .hilite {
	background-color: #ff0;
}

/* .form-control form-control-sm{ */

/*    width: 111%; */

/* } */
.dataTables_filter input {
	width: 300px
}

.multiselect-container {
	/* 	width: 100%; */
	max-height: 200px;
	overflow-x: hidden;
	overflow-y: auto;
}

.custom-modal-content {
	width: 90% !important; /* Adjust as needed */
	margin: 0 auto !important; /* Center the modal content horizontally */
}

@media ( min-width : 48rem) {
	.custom-modal-content {
		width: 104% !important; /* Adjust for larger screens */
	}
}

@media ( min-width : 62rem) {
	.custom-modal-content {
		width: 84% !important; /* Adjust for even larger screens */
	}
}

::-webkit-scrollbar {
	width: 8px;
	background-color: #454d55;
}

.ui-autocomplete {
	max-height: 250px; /* Set your desired maximum height here */
	overflow-y: auto;
	/* Add a vertical scrollbar when the content exceeds the maximum height */
}

::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 8px;
	background-color: #454d55;
}

.tags-input-wrapper {
	background: #343a40;
	padding: 10px;
	border-radius: 4px;
	/* 	max-width: 300px; */
	border: 1px solid #ccc;
}

.tags-input-wrapper input {
	border: none;
	background: transparent;
	outline: none;
	width: 144px;
	margin-left: 8px;
	max-height: 10px;
}

.tags-input-wrapper .tag {
	display: inline-block;
	background-color: #3f6791;
	color: white;
	border-radius: 20px;
	/* Adjust the border-radius to half the tag's height */
	padding: 4px 8px; /* Adjust the padding to maintain consistent size */
	margin-right: 5px;
	margin-bottom: 5px;
	height: 24px; /* Set a fixed height for the tag */
}

.tags-input-wrapper .tag a {
	margin: 0 7px 0 3px; /* Adjust margin to maintain consistent spacing */
	display: inline-block;
	cursor: pointer;
}

.tags-input-wrapper input {
	border: none;
	background: #343a40; /* Update background color to grey */
	color: white; /* Update text color to white */
	outline: none;
	width: 100%;
	margin-left: 8px;
}

.select2-dropdown select2-dropdown--below {
	background-color: #343a40;
	border-color: #6c757d;
	color: #fff;
}

.select2-results {
	display: block;
	color: white;
	background-color: #343a40;
}

/* .select2-results:hover { */

/*     color: black; */
/*     background-color: white; */

/* } */
.selection {
	background-color: #343a40;
}

.select2-container--default .select2-selection--single .select2-search__field,
	.select2-container--default .select2-dropdown .select2-search__field,
	.select2-container--default .select2-selection--multiple .select2-search__field
	{
	border-color: #919191;
}

.select2-search__field {
	background-color: #343a40;
	border-color: #6c757d;
	color: #fff;
}

.select2 .selection .select2-selection {
	background-color: #343a40;
	color: #fff;
}

::-webkit-scrollbar-thumb {
	border-radius: 8px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #63676b;
}

.select2-search--dropdown {
	background-color: #343a40;
	display: block;
	padding: 4px;
}

.select2-container--default .select2-selection--single .select2-search__field,
	.select2-container--default .select2-dropdown .select2-search__field,
	.select2-container--default .select2-selection--multiple .select2-search__field
	{
	
}

/* Change search input box border color */
.select2-container .select2-search input[type="search"] {
	border-color: white !important;
}

/* Change color of item text and background color on hover */
.select2-container .select2-results__option:hover {
	color: black !important;
	background-color: white !important;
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
.card-title, .info-box-content {
	font-size: 0.95rem !important;
}

.dataTables_scrollBody::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #454d55;
}

.focusedRow {
	font-weight: bold;
	text-shadow: 1px 1px 0px #EEE;
	color: #111;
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

.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
	font-size: 12px;
}

td.details-control {
	background: url('<%=request.getContextPath()%>/static/img/1.png')
		no-repeat center center;
	cursor: pointer;
}

tr.shown td:first-child {
	background: url('<%=request.getContextPath()%>/static/img/2.png')
		no-repeat center center;
}

tr.details td.details-control {
	background: url('<%=request.getContextPath()%>/static/img/2.png')
		no-repeat center center;
}
/*  th, td {  */
s /*  	white-space: nowrap;  */
	/*  }  */
	/* div.dataTables_wrapper { */
	/* 	width: 1000px; */
	/* 	/* 	margin: 0 auto; */                                  
	                                             
* /
	/* } */                                                               
	                                                                

.container {
	margin-top: 15px; . details-row { td { padding : 0;
	margin: 0;
	*/
	*/
}

}
}
.highcharts-background {
	fill: black;
}

.highcharts-grid-line {
	fill: none;
	stroke: black;
}

select {
	border: none;
	background: transparent;
	/*background-color: blue;*/
	-webkit-appearance: none;
	-moz-appearance: none;
	appearance: none;
	width: 180px;
	height: 34px;
	padding-top: 0px;
	background-size: 20px;
	color: #ffffff;
	font-size: 30px;
}

select option {
	color: #424146;
	background: #ffffff;
}
 /* Fix for dropdown positioning and display */ 
         .navbar .navbar-menu-wrapper .navbar-nav .nav-item.dropdown .dropdown-menu { 
             position: absolute !important; 
             right: 0 !important;
            left: auto !important; 
             top: 100% !important; 
             z-index: 1000 !important; 
         } 
        
         .navbar .navbar-menu-wrapper .navbar-nav .nav-item.dropdown .dropdown-menu.show { 
             display: block !important; 
         } 

</style>
<style type="text/css">
.box::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
	border-radius: 10px;
	background-color: #191c24;
}

.box::-webkit-scrollbar {
	width: 12px;
	background-color: #191c24;
}

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5% !important;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
}

.box::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #2A3038;
}

.btn-default {
	color: #333;
	background-color: #4C4C4C;
	border-color: none;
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

.searchBAr-color {
	background-color: #13152a !important;
	color: white;
	border-block-end-color: grey;
	border-block-start-color: grey;
	border-left-color: grey;
	border-right-color: grey;
}

.table-hover tbody tr:hover td {
	background: #414564;
	color: white;
	/*  opacity: 1; */
}

.disable-div22 {
	color: #fff;
	opacity: 0.4;
	pointer-events: none;
	cursor: not-allowed;
}

.btn-primary










































































































:not





















































 





















































(
.btn-light





















































 





















































)
:not





















































 





















































(
.btn-secondary





















































 





















































),
.wizard
>
.actions





















































 





















































a










































































































:not






















































	





















































(
.btn-light





















































 





















































)
:not





















































 





















































(
.btn-secondary





















































 





















































)
{
color






:



 



#ffffff






;
background






:



 



seagreen






;
border-block-color






:



 



revert






;
border-left-color






:



 



revert






;
border-right-color






:



 



revert






;
}
::placeholder { /* Chrome, Firefox, Opera, Safari 10.1+ */
	color: white;
}

table.dataTable tbody>tr.selected, table.dataTable tbody>tr>.selected {
	background-color: #414564;
}

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
}

.dark-mode



























 



























.custom-file-label, .dark-mode



























 



























.custom-file-label






















































:






















































:after, .dark-mode



























 



























.form-control






















































:not



























 



























 ( .form-control-navbar



























 



























 ) :not



























 



























 ( .form-control-sidebar




























	



























 ) :not



























 



























 ( .is-invalid



























 



























 ) :not



























 



























 ( :focus



























 



























 ) { border-color: #6c757d00 ; background-color: #6c757d38 ; pre {
	background: #00000061;
	padding: 15px;
	font-size: 14px;
	color: #fff;
}

}

/* kqlQuery styles */
.query-container {
	position: relative;
}

#kqlQuery {
	width: 200%;
	padding: 10px;
	font-size: 13px;
	/*             border: 1px solid #0b0d0e;  */
	border-radius: 4px;
	color: white;
	background-color: #343a40;
}

#suggestions {
	position: absolute;
	width: 100%;
	max-height: 300px;
	overflow-y: auto;
	/*             border: 1px solid #ccc; */
	border-top: none;
	background: #212529;
	color: white;
	z-index: 600;
	display: none;
	font-size: 12px;
	line-height: 11px;
}

.suggestion-item {
	padding: 8px 10px;
	cursor: pointer;
}

.suggestion-item:hover {
	background-color: #343a40;
}

.suggestion-item.highlighted {
	background-color: #454d54;
}

.submit-btn {
	padding: 10px 20px;
	background-color: #4CAF50;
	color: white;
	border: none;
	border-radius: 4px;
	cursor: pointer;
	font-size: 16px;
}

.submit-btn:hover {
	background-color: #45a049;
}

#kqlQuery::placeholder {
	color: grey;
	opacity: 1;
}

/* Ensure datetimepicker is visible and properly styled */
.bootstrap-datetimepicker-widget {
    z-index: 9999 !important;
    background-color: #343a40 !important;
    color: white !important;
    border: 1px solid #6c757d !important;
}

.bootstrap-datetimepicker-widget table td {
    color: white !important;
}

.bootstrap-datetimepicker-widget table td.day:hover,
.bootstrap-datetimepicker-widget table td.hour:hover,
.bootstrap-datetimepicker-widget table td.minute:hover {
    background-color: #495057 !important;
}

.bootstrap-datetimepicker-widget table td.active {
    background-color: #007bff !important;
}

.bootstrap-datetimepicker-widget table thead tr:first-child th:hover {
    background-color: #495057 !important;
}

.bootstrap-datetimepicker-widget .timepicker-hour,
.bootstrap-datetimepicker-widget .timepicker-minute,
.bootstrap-datetimepicker-widget .timepicker-second {
    color: white !important;
}

.bootstrap-datetimepicker-widget .picker-switch td span:hover {
    background-color: #495057 !important;
}
</style>

<!-- endinject -->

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
<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
		<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">


<%-- 			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" /> --%>
			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper"
					style="margin-left: -9%;">

<div class="row"
						style="margin-left: 2%; display: flex; align-items: center; flex-wrap: nowrap; gap: 5px;">

						<!-- Search Input -->
						<div class="col-md-7" id="item-1"
							style="padding-right: 0;flex: 1;">
							<form id="searchForm">
								<div
									class="p-1 bg-light_seach_bar rounded rounded-pill_seach_bar shadow-sm mb-0">
									<div class="input-group">
										<div class="query-container" style="width: 100%;">
											<input type="text" id="kqlQuery"
												placeholder="Start typing your SQL query"
												style="width: 100%;"> <i
												class="fa fa-spinner fa-spin" id="querySpinner"
												style="font-size: 24px; display: none;"></i>
											<div id="suggestions"></div>
										</div>
									</div>
								</div>
							</form>
						</div>

						<!-- Search Button + Spinner + Calendar -->
						<div class="col-md-1 text-center" style="flex-shrink: 0;">
							<div
								style="display: inline-flex; align-items: center; gap: 10px;">
								<i class="fa fa-spinner fa-spin" id="kqlspinners"
									style="font-size: 20px; display: none;"></i>
								<button type="submit" class="btn btn-primary" id="submit-btn"
									name="submit-btn" value="Submit"
									style="height: 36px; border-radius: 5px;">Search</button>
							</div>
						</div>

						<!-- Save Button -->
						<div class="col-md-1" style="flex-shrink: 0;">
							<button type="submit" class="btn btn-primary" id="open-btn"
								name="open-btn" value="Submit"
								style="height: 36px; border-radius: 5px;">Save</button>
						</div>

						<!-- Default Reports Dropdown -->
						<div class="col-md-1" style="flex-shrink: 0; position: relative;">
							<a href="#"
								style="height: 38px; line-height: 20px; width: 150px; color: #faa800; display: inline-block;"
								id="tags-btn">View Queries</a>
							<div class="row"
								style="position: absolute; left: 0; top: 100%; margin-top: 5px; display: none; z-index: 1000; background: #1e1e2f; padding: 10px; border-radius: 4px; box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2); min-width: 200px;"
								id="savedQueryList">
								<div class="col-md-12">
									<form>
										<div
											class="p-1 bg-light_seach_bar rounded rounded-pill_seach_bar shadow-sm mb-0">
											<div class="input-group">
												<select id="selectColor" class="form-control"
													style="width: 100%; display: none;">
												</select>
											</div>
										</div>
									</form>
								</div>
							</div>
						</div>

						<!-- Edit Button -->
						<div class="col-md-1" style="flex-shrink: 0;">
							<button type="submit" class="btn btn-primary" id="edit-query"
								name="edit-query" value="Submit"
								style="height: 38px; border-radius: 6px; display: none;">
								Edit</button>
						</div>

						<!-- Save Query -->
						<div class="col-md-1" style="flex-shrink: 0; display: none;">
							<button type="submit" class="btn btn-primary" id="save-btn"
								name="save-btn" value="Submit"
								style="height: 38px; border-radius: 6px;">Save</button>
						</div>
					</div>
					
					
					<div class="row mt-2"
						style="margin-left: 2%; align-items: center; display: flex; flex-wrap: wrap;">

						<!-- Calendar Icon + Selected Time -->
						<div
							class="col-md-1 d-flex align-items-center justify-content-start"
							style="white-space: nowrap;">
							<i class="fa fa-calendar" aria-hidden="true"
								style="cursor: pointer; font-size: 20px; margin-right: 6px; vertical-align: middle;"
								onclick="showdate_time()"></i> <span id="selected_time"
								style="display: inline-block; vertical-align: middle;"></span>
						</div>

						<!-- Rest of your existing code remains same -->
						<div class="col-md-6 d-flex" id="DateDiv"
							style="gap: 20px; align-items: center; display: none;">
							<!-- From Date Visible Only -->
							<div class="col-md-6" id="LastDateDiv"
								style="padding-left: 0; display: none;">
								<label for="FromDateVisibleCopy" style="font-size: 13px;">From</label>
								<div class="input-group date">
									<input type="text" readonly class="form-control pull-right"
										autocomplete="off" id="FromDateVisible"
										placeholder="Please Select From Date"
										style="background-color: #1e1e2f;">
								</div>
							</div>

							<!-- To Date Visible Only -->
							<div class="col-md-6" style="padding-right: 0; display: none;">
								<label for="ToDateLabelCopy" style="font-size: 13px;">To</label>
								<div class="input-group date">
									<input type="text" readonly class="form-control pull-right"
										autocomplete="off" id="ToDateLabel"
										placeholder="Please Select To Date"
										style="background-color: #1e1e2f;">
								</div>
							</div>
						</div>

						<!-- From + To Dates Wrapper - FIXED VERSION -->
						<div class="col-md-6" id="CustomDateDiv"
							style="display: none; gap: 20px; align-items: center;">

							<!-- From Date -->
							<div class="col-md-6" style="padding-left: 0;">
								<label for="FromDate" style="font-size: 13px;">From</label>
								<div class="input-group date">
									<input type="text" class="form-control pull-right datetimepicker-input"
										autocomplete="off" id="FromDate" name="FromDate"
										data-toggle="datetimepicker" data-target="#FromDate"
										style="background-color: #1e1e2f; color: white;"
										placeholder="Select From Date">
								</div>
							</div>

							<!-- To Date -->
							<div class="col-md-6" style="padding-right: 0;">
								<label for="ToDate" style="font-size: 13px;">To</label>
								<div class="input-group date">
									<input type="text" class="form-control pull-right datetimepicker-input"
										autocomplete="off" id="ToDate" name="ToDate"
										data-toggle="datetimepicker" data-target="#ToDate"
										style="background-color: #1e1e2f; color: white;"
										placeholder="Select To Date">
								</div>
							</div>
						</div>
					</div>


					
					<div class="row"
						style="margin-left: 72%; margin-top: -4%; display: none;"
						id="savedQueryList">
						<div class="col-md-8" id="item-1" style="">
							<form id="searchForm">
								<div
									class="p-1 bg-light_seach_bar rounded rounded-pill_seach_bar shadow-sm mb-4">
									<div class="input-group">


										<select id="selectColor" class="form-control"
											style="width: 200px; display: none;" tabindex="-1"
											class="select2-hidden-accessible" aria-hidden="true">

										</select>
									</div>
								</div>
							</form>
						</div>
					</div>

					<div class="row" style="padding: 2%;" id="Event_log">

						<div id="Event_log_customize_div">
							<div class="nirvana-card-color card"
								style="width: 99%; margin-left: 1%;" id="tohideonloadid">

								<div class="card-header" id="detailsHead">
									<center>
										<span class="card-title"> <b
											style="font-size: 16px; letter-spacing: 1px;"> Result Of
												Query&nbsp;&nbsp;</b><i class="fa fa-spinner fa-spin"
											id="headerspinner" style="font-size: 24px; display: none;"></i>

											<div
												style="margin-left: 76%; margin-top: -2%; display: none;"
												id="exportdiv">

												<i class="fa fa-spinner fa-spin" id="headerspinnerexport"
													style="font-size: 24px; display: none;"></i> <i
													class="fa fa-spinner fa-spin" id="headerspinnerexport"
													style="font-size: 24px; display: none;"></i> <input
													type="submit" class="btn btn-primary" id="exportdetails"
													name="Export" value="Export" onclick="exportData()"
													style="border-radius: 6px;">
											</div>
									</center>

								</div>


								<div class="box-body" style="padding: 2%;">

									<span class="nirvana-card-color modal-title"
										style="margin-left: 44%; color: #e97531; display: none;"
										id="querytitle">Report:<span class="" id="TitleQuery"
										style="color: white;"> </span></span> <i
										class="fa fa-spinner fa-spin" id="loaderrrr"
										style="font-size: 47px; position: absolute; left: 51%; top: 46%; display: none;"></i>
									<div>

										<div id="myDynamicTable"
											style="overflow: scroll; height: 450px; width: 100%; overflow: auto">
											<table class="table table-bordered table-hover"
												id="windowsAllDetails1" style="width: 100%">

											</table>
										</div>
									</div>


								</div>
							</div>
						</div>
					</div>

					<div class="row" style="padding: 2%; display: none;"
						id="Event_log_savequery">



						<div id="Event_log_customize_div_savequery">
							<div class="nirvana-card-color card"
								style="width: 36%; margin-left: 29%;" id="tohideonloadid">

								<div class="card-header" id="detailsHeadSaveQuery">
									<center>
										<span class="card-title"> <b
											style="font-size: 16px; letter-spacing: 1px;"> Save
												Search&nbsp;&nbsp;</b>
									</center>




								</div>

								<div class="box-body" style="padding: 2%;">

									<div id="savesearchdiv" style="margin-left: 18%;">


										<div class="row">


											<div class="col-md-10">
												<label for="devicename">Title</label> <input type="text"
													style="border: 1px solid #6c757d;" id="Title" name="Title"
													class="form-control" placeholder="Title">
											</div>

											<div class="col-md-2"></div>
										</div>

										<div class="row" style="padding-top: 4%;">

											<div class="col-md-10">
												<div style="">
													<label for="description" style="font-size: 96%;">Description</label>
													<textarea rows="3" id="Description" name="Description"
														class="form-control" placeholder="Description" style=""></textarea>
												</div>
											</div>
											<div class="col-md-2"></div>


										</div>

										<div class="row" style="padding-top: 4%;">
											<div class="col-md-10">
												<div style="">


													<div>
														<label for="tag-input1" style="font-size: 96%;">Tag</label>


														<input type="text" class="form-control" id="tag-input1"
															style="background-color: #343a40; color: white; width: 100%;"
															placeholder="Add tags" hidden="true"> <br> <span
															style="color: red; display: none" id="taglabel">Enter
															tag name</span>

													</div>

												</div>
											</div>

											<div class="col-md-2"></div>

										</div>
									</div>
									<div class="row">
										<center>
											<div class="col-md-8" style="margin-left: -1%;">
												<!-- 												<input type="submit" class="btn btn-primary m-t-10" -->
												<!-- 													id="editdevice_button" name="editdevice_button" -->
												<!-- 													value="Save">&nbsp;&nbsp; -->

												<button type="submit" id="editdevice_button"
													class="btn btn-primary m-t-10"
													style="font-weight: bold; padding: 8px 20px; font-size: 14px;">
													Save <i class="fa fa-spinner fa-spin" id="loaderspinner"
														style="display: none; margin-left: 10px;"></i>
											</div>
										</center>
									</div>
								</div>

							</div>
						</div>
					</div>


					<div class="row" style="padding: 2%; display: none;"
						id="Event_log_editquery">



						<div id="Event_log_customize_div_editquery" style="">
							<div class="nirvana-card-color card"
								style="width: 36%; margin-left: 29%;" id="tohideonloadid">

								<div class="card-header" id="detailsHeadeditQuery">
									<center>
										<span class="card-title"> <b
											style="font-size: 16px; letter-spacing: 1px;"> Edit
												Search&nbsp;&nbsp;</b>
									</center>

								</div>


								<div class="box-body" style="padding: 2%;">

									<div id="editsearchdiv" style="margin-left: 18%;">
										<div class="row">


											<div class="col-md-10">
												<label for="devicename">Title</label> <input type="text"
													style="border: 1px solid #6c757d;" id="TitleEdit"
													name="TitleEdit" class="form-control" placeholder="Title">
											</div>

											<div class="col-md-2"></div>
										</div>


										<div class="row" style="padding-top: 4%;">

											<div class="col-md-10">
												<div style="">
													<label for="description" style="font-size: 96%;">Description</label>
													<textarea rows="3" id="DescriptionEdit"
														name="DescriptionEdit" class="form-control"
														placeholder="Description" style=""></textarea>
												</div>
											</div>
											<div class="col-md-2"></div>


										</div>

										<div class="row" style="padding-top: 4%;">
											<div class="col-md-10">
												<div style="">
													<label for="description" style="font-size: 96%;">Tag</label>

													<input type="text" class="form-control" id="tag-input2"
														style="background-color: #343a40; color: white; width: 100%;"
														placeholder="Add tags" /> <span
														style="display: none; color: red;" id="tageditlabel">Enter
														tag name</span> <input type="hidden" id="documentid"
														name="documentid">
												</div>
											</div>
											<div class="col-md-2"></div>

										</div>

									</div>
									<div class="row">
										<center>
											<div class="col-md-8"
												style="margin-left: -1%; margin-top: 3%;">
												<!-- 												<input type="submit" class="btn btn-primary m-t-10" -->
												<!-- 													id="Update_query" name="editdevice_button" value="Update">&nbsp;&nbsp; -->

												<button type="submit" id="Update_query"
													class="btn btn-primary m-t-10"
													style="font-weight: bold; padding: 8px 20px; font-size: 14px;">
													Update <i class="fa fa-spinner fa-spin"
														id="updateloaderspinner"
														style="display: none; margin-left: 10px;"></i>
											</div>
										</center>
									</div>
								</div>

							</div>
						</div>
					</div>

				</div>


				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="modal-opensearch" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true"
					style="margin-top: -6%; overflow-y: hidden !important; overflow-x: auto;">

					<div class="modal-dialog modal-md">
						<div class="modal-content nirvana-card-color"
							style="border: 2px solid #A9A9A9; background-color: #191c24;">
							<div class="modal-header"
								style="background-color: #337AB7; display: flex; flex-direction: column;">

								<h5 class="modal-title" id="myLargeModalLabel"
									style="font-weight: bold; font-size: 19px; padding-left: 36%;">
									Saved Search</h5>
								<div style="position: relative; width: 100%;">
									<div style="position: absolute; right: 2%; top: -34px;">
										<button type="button" id="closejson" class="close"
											data-dismiss="modal" aria-label="Close">
											<span class="nirvana-summary-value" aria-hidden="true">×</span>
										</button>
									</div>
								</div>



							</div>
							<div class="modal-body ">

								<div class="" style="max-height: 285px; overflow-y: auto;">
									<div class="card-body">
										<div class="" style="">
											<div class="">
												<table class="table" id="EventAllDetails1"
													style="width: 100%; margin-left: 0px;">
													<thead>
														<tr>
															<th
																style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white; min-width: 200px;">
																Title</th>
															<th
																style="border: 2px inset '#2E3338'; background-color: #2E3338; color: white; min-width: 200px;">
																Tag</th>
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


				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="modal-editdevice" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true">
					<div class="nirvana-card-color modal-dialog"
						style="width: fit-content;">
						<div class="nirvana-card-color modal-content"
							style="width: fit-content">
							<div class="nirvana-card-color modal-header"
								style="width: 130%; margin-left: 10%;">
								<button type="button" class="close" onclick="close_update()"
									data-dismiss="modal" aria-label="Close"
									style="margin-right: -59%; margin-top: -4%;">
									<span aria-hidden="true">&times;</span>
								</button>
								<span class="nirvana-card-color modal-title"
									id="myLargeModalLabel"
									style="margin-right: 40%; color: #e97531;">Save Search</span>

							</div>
							<div class="nirvana-card-color modal-body"
								style="width: 130%; margin-left: 10%;">

								<div class="row">


									<div class="col-md-10">
										<label for="devicename">Title</label> <input type="text"
											style="border: 1px solid #6c757d;" id="Title" name="Title"
											class="form-control" placeholder="Title">
									</div>

									<div class="col-md-2"></div>
								</div>
								<!-- 								</div> -->

								<div class="row" style="padding-top: 4%;">

									<div class="col-md-10">
										<div style="">
											<label for="description" style="font-size: 96%;">Description</label>
											<textarea rows="3" id="Description" name="Description"
												class="form-control" placeholder="Description" style=""></textarea>
										</div>
									</div>
									<div class="col-md-2"></div>


								</div>




								<div class="row" style="padding-top: 4%;">
									<div class="col-md-10">
										<div style="">
											<label for="description" style="font-size: 96%;">Tag</label><br>


											<div>
												<input type="text" class="form-control" id="tag-input1"
													style="background-color: #343a40; color: white; width: 100%;"
													placeholder="Add tags" /> <br> <span
													style="color: red; display: none" id="taglabel">Enter
													tag name</span>

											</div>

										</div>
									</div>

									<div class="col-md-2"></div>

								</div>

								<div class="row">
									<center>
										<div class="col-md-8" style="margin-left: -1%;">
											<input type="submit" class="btn btn-primary m-t-10"
												id="editdevice_button" name="editdevice_button" value="Save">&nbsp;&nbsp;
											<!--                             <input type="reset" class="btn btn-primary m-t-10" id="cancel-btn" name="cancel-btn" value="Cancel"> -->
									</center>
								</div>
							</div>
						</div>
					</div>
				</div>


				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="modal-editquery" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true">
					<div class="nirvana-card-color modal-dialog"
						style="width: fit-content;">
						<div class="nirvana-card-color modal-content"
							style="width: fit-content">
							<div class="nirvana-card-color modal-header"
								style="width: 130%; margin-left: 10%;">
								<button type="button" class="close"
									onclick="close_updatemodal()" data-dismiss="modal"
									aria-label="Close" style="margin-right: -62%; margin-top: -4%;">
									<span aria-hidden="true">&times;</span>
								</button>
								<span class="nirvana-card-color modal-title"
									id="myLargeModalLabel"
									style="margin-right: 40%; color: #e97531;">Edit Search</span>

							</div>
							<div class="nirvana-card-color modal-body"
								style="width: 130%; margin-left: 10%;">

								<div class="row">

									<div class="col-md-10">
										<label for="devicename">Title</label> <input type="text"
											style="border: 1px solid #6c757d;" id="TitleEdit"
											name="TitleEdit" class="form-control" placeholder="Title">
									</div>

									<div class="col-md-2"></div>
								</div>
								<!-- 								</div> -->

								<div class="row" style="padding-top: 4%;">

									<div class="col-md-10">
										<div style="">
											<label for="description" style="font-size: 96%;">Description</label>
											<textarea rows="3" id="DescriptionEdit"
												name="DescriptionEdit" class="form-control"
												placeholder="Description" style=""></textarea>
										</div>
									</div>
									<div class="col-md-2"></div>


								</div>




								<div class="row" style="padding-top: 4%;">
									<div class="col-md-10">
										<div style="">
											<label for="description" style="font-size: 96%;">Tag</label>

											<input type="text" class="form-control" id="tag-input2"
												style="background-color: #343a40; color: white; width: 100%;"
												placeholder="Add tags" /> <span
												style="display: none; color: red;" id="tageditlabel">Enter
												tag name</span> <input type="hidden" id="documentid"
												name="documentid">
										</div>
									</div>
									<div class="col-md-2"></div>

								</div>

								<div class="row">
									<center>
										<div class="col-md-8"
											style="margin-left: -1%; margin-top: 10%;">
											<input type="submit" class="btn btn-primary m-t-10"
												id="Update_query" name="editdevice_button" value="Update">&nbsp;&nbsp;
											<!--                             <input type="reset" class="btn btn-primary m-t-10" id="cancel-btn" name="cancel-btn" value="Cancel"> -->
									</center>
								</div>
							</div>
						</div>
					</div>
				</div>



				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="modal-viewAssign11" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true"
					style="margin-left: 27%; overflow-y: hidden !important;">
					<div class="modal-dialog" style="width: 180%;">
						<div class="modal-content"
							style="height: 163px; margin-top: 37%; width: 69%; border: 2px solid #A9A9A9; background-color: #191c24; margin-left: 3%">
							<div class="modal-header" style="background-color: #337AB7;">
								<button type="button" id="closebtn1111" class="close"
									data-dismiss="modal" aria-label="Close"
									style="margin-top: -7%; margin-right: -70%;">
									<span class="nirvana-summary-value" aria-hidden="true">&times;</span>
								</button>
								<h4 class="modal-title text-center" id="myLargeModalLabel"
									style="margin-right: 38%">Operators</h4>

							</div>
							<div class="nirvana-card-color modal-body"
								style="overflow-y: hidden !important;">


								<div class=" nirvana-card-color row ">

									<div class="col-md-12 grid-margin stretch-card">
										<div class="nirvana-card-color card">

											<div class="nirvana-card-color card-body"
												style="padding-left: 15%; display: none;"></div>
										</div>
									</div>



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
									data-dismiss="modal" aria-label="Close"
									style="margin-top: -6%; margin-right: -4%;">
									<span class="nirvana-summary-value" aria-hidden="true">×</span>
								</button>


							</div>
							<div class="modal-body">

								<div class="row">
									<div class="col-md-6">
										<a href="#"
											onclick="onclickdropdwn('Now', '24h'); return false;"> <span
											class="nirvana-summary-value" style="color: #71aaf1cc;">Today</span>
										</a><br> <br> <a href="#"
											onclick="onclickdropdwn('Now', '1w'); return false;"> <span
											class="nirvana-summary-value" style="color: #71aaf1cc;">This
												week</span>
										</a><br> <br> <a href="#"
											onclick="onclickdropdwn('Last 15 minutes', '15m'); return false;">
											<span class="nirvana-summary-value" style="color: #71aaf1cc;">Last
												15 minutes</span>
										</a><br> <br> <a href="#"
											onclick="onclickdropdwn('Last 30 minutes', '30m'); return false;">
											<span class="nirvana-summary-value" style="color: #71aaf1cc;">Last
												30 minutes</span>
										</a><br> <br> <a href="#"
											onclick="onclickdropdwn('Last 1 hour', '1h'); return false;">
											<span class="nirvana-summary-value" style="color: #71aaf1cc;">Last
												1 hour</span>
										</a><br> <br> 
<!-- 										<a href="#" -->
<!-- 											onclick="onclickdropdwn('After 15 minutes', '15m'); return false;"> -->
<!-- 											<span class="nirvana-summary-value" style="color: #71aaf1cc;">After -->
<!-- 												15 minutes</span> -->
<!-- 										</a><br> <br>  -->
<!-- 										<a href="#" -->
<!-- 											onclick="onclickdropdwn('After 30 minutes', '30m'); return false;"> -->
<!-- 											<span class="nirvana-summary-value" style="color: #71aaf1cc;">After -->
<!-- 												30 minutes</span> -->
<!-- 										</a> -->
<!-- 										<br> <br> -->

									</div>

									<div class="col-md-6">
										<a href="#"
											onclick="onclickdropdwn('Last 24 hours', '24h'); return false;">
											<span class="nirvana-summary-value" style="color: #71aaf1cc;">Last
												24 hours</span>
										</a><br> <br> <a href="#"
											onclick="onclickdropdwn('Last 7 days', '7d'); return false;">
											<span class="nirvana-summary-value" style="color: #71aaf1cc;">Last
												7 days</span>
										</a><br> <br> <a href="#"
											onclick="onclickdropdwn('Last 30 days', '30d'); return false;">
											<span class="nirvana-summary-value" style="color: #71aaf1cc;">Last
												30 days</span>
										</a><br> <br> <a href="#"
											onclick="onclickdropdwn('Last 90 days', '90d'); return false;">
											<span class="nirvana-summary-value" style="color: #71aaf1cc;">Last
												90 days</span>
										</a><br> <br> <a href="#"
											onclick="onclickdropdwn('Last 1 year', '1y'); return false;">
											<span class="nirvana-summary-value" style="color: #71aaf1cc;">Last
												1 year</span>
										</a><br> <br> 
<!-- 										<a href="#" -->
<!-- 											onclick="onclickdropdwn('After 1 hour', '1h'); return false;"> -->
<!-- 											<span class="nirvana-summary-value" style="color: #71aaf1cc;">After -->
<!-- 												1 hours</span> -->
<!-- 										</a><br> <br>  -->
<!-- 										<a href="#" -->
<!-- 											onclick="onclickdropdwn('Custom', 'Custom'); return false;"> -->
<!-- 											<span class="nirvana-summary-value" style="color: #71aaf1cc;">Custom</span> -->
<!-- 										</a><br> <br> -->
									</div>
								</div>


							</div>
						</div>
					</div>
				</div>


				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="modal-viewAssign" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true"
					style="overflow-y: hidden !important;">
					<div class="modal-dialog modal-lg">
						<div class="modal-content custom-modal-content"
							style="border: 2px solid #A9A9A9; background-color: #191c24;">
							<div class="modal-header" style="background-color: #337AB7;">

								<h5 class="modal-title" id="myLargeModalLabel"
									style="font-weight: bold; font-size: 22px;">Logs</h5>
								<div style="position: relative; width: 100%;">
									<div style="position: absolute; right: 1%; top: 0;">
										<button type="button" id="closejson" class="close"
											data-dismiss="modal" aria-label="Close">
											<span class="nirvana-summary-value" aria-hidden="true">×</span>
										</button>
									</div>
								</div>

							</div>
							<div class="modal-body">
								<div class="row">
									<div class="col-md-2">
										<button class="btn btn-primary m-t-10" id="toggle-btn">Toggle</button>
									</div>
									<div class="col-md-4"></div>
									<div class="col-md-1"></div>
									<div class="col-md-3">
										<input type="text" placeholder="Search" id="searching"
											class="form-control"
											style="background-color: #343a40; color: white;">
									</div>
									<div class="col-md-2">
										<button id="searchbtn" class="btn btn-primary"
											style="height: 94%;">Search</button>
									</div>
								</div>

								<br>

								<div style="height: 390px; overflow-y: auto;">
									<div id="json1"
										style="white-space: pre-wrap; word-wrap: break-word; background: transparent;">
									</div>

									<hr id="line" style="display: none;">

									<div id="json"
										style="white-space: pre-wrap; word-wrap: break-word; background: transparent;">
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
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
	<!-- <script src="http://code.jquery.com/jquery-1.8.2.min.js"></script> -->
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/js/queryDashboardtags.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>


	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>

	<!-- inject:js -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js">
		
	</script>

	<!-- Datepickeer -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js">
		
	</script>
	<!-- datepicker -->

	<script
		src="<%=request.getContextPath()%>/resources/assests/plugins/bootstrap-datepicker.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>

	</script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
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
	<script
		src="<%=request.getContextPath()%>/static/fnFindCellRowIndexes.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/resources/js/chartjs-plugin-datalabels.js"></script>


	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/js/jquery.jsonview.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/bootstrap-tagsinput.min.js"></script>


	<script
		src="<%=request.getContextPath()%>/static/assets/resources/awesomplete/awesomplete.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>

	<script
		src="<%=request.getContextPath()%>/static/assets/js/select2.min.js"></script>

	<%-- 	<script src="<%=request.getContextPath()%>/static/treecss/piechart.js"></script> --%>
	<script>
		$(document).ready(
				function() {

					/* Centering the modal vertically */
					function alignModal() {
						var modalDialog = $(this).find(".modal-dialog");
						modalDialog.css("margin-top", Math.max(0, ($(window)
								.height() - modalDialog.height()) / 2));

					}
					$(".modal").on("shown.bs.modal", alignModal);

					/* Resizing the modal according the screen size */
					$(window).on("resize", function() {
						$(".modal:visible").each(alignModal);
					});

				});
	</script>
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
	<script>
    $(document).ready(function() {
        console.log('Document ready - initializing dropdowns');
        
        // Initialize datetimepicker
        if ($.fn.datetimepicker) {
            $('#datetimepicker').datetimepicker({
                icons: { time: "fa fa-clock-o", date: "fa fa-calendar", up: "fa fa-arrow-up", down: "fa fa-arrow-down" }
            });
        }

        // Manual dropdown initialization as fallback
        $('#profileDropdown').on('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            var $dropdown = $(this).next('.dropdown-menu');
            var isShowing = $dropdown.hasClass('show');
            
            // Close all other dropdowns
            $('.dropdown-menu').removeClass('show');
            $('.dropdown-toggle').attr('aria-expanded', 'false');
            
            if (!isShowing) {
                $dropdown.addClass('show');
                $(this).attr('aria-expanded', 'true');
                console.log('Dropdown shown manually');
            } else {
                $(this).attr('aria-expanded', 'false');
                console.log('Dropdown hidden manually');
            }
        });

        // Close dropdown when clicking outside
        $(document).on('click', function(e) {
            if (!$(e.target).closest('.dropdown').length) {
                $('.dropdown-menu').removeClass('show');
                $('.dropdown-toggle').attr('aria-expanded', 'false');
            }
        });

        // Test if Bootstrap dropdown is working
        if ($.fn.dropdown) {
            console.log('Bootstrap dropdown plugin is available');
            // Initialize Bootstrap dropdowns
            $('.dropdown-toggle').dropdown();
        } else {
            console.warn('Bootstrap dropdown plugin NOT available - using manual implementation');
        }
    });

    // Fallback functions
    window.filterPlaybooks = window.filterPlaybooks || function() {
        console.log('filterPlaybooks function called');
    };
    
    window.clearSearch = window.clearSearch || function() {
        console.log('clearSearch function called');
    };
    
    window.onclickseverity = window.onclickseverity || function(value) {
        console.log('onclickseverity called with:', value);
    };
</script>
</body>
</html>