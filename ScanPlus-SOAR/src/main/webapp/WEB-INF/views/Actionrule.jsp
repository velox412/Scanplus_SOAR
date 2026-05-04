<%@ page contentType="text/html; charset=UTF-8"%>
<%@ page isELIgnored="false"%>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="sec"
	uri="http://www.springframework.org/security/tags"%>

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
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.css"
	rel="stylesheet" type="text/css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />

<!-- 	<link rel="stylesheet" type="text/css" href="https://cdn.datatables.net/1.11.5/css/jquery.dataTables.css"> -->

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

<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">

/* width */
.box-body::-webkit-scrollbar {
	width: 5px;
}

/* Track */
.box-body::-webkit-scrollbar-track {
	box-shadow: inset 0 0 5px #3b4046;
	border-radius: 10px;
}

/* Handle */
.box-body::-webkit-scrollbar-thumb {
	background: #3b4046;
	border-radius: 10px;
}

/* Handle on hover */
.box-body::-webkit-scrollbar-thumb:hover {
	background: #272a2e;
}

.card-title {
	float: none !important;
	text-align: center !important;
	/*     font-weight: 600 !important; */
	color: #fff !important;

	/*     margin-bottom: 8% !important; */
}

table.table-bordered.dataTable th:last-child, table.table-bordered.dataTable th:last-child,
	table.table-bordered.dataTable td:last-child, table.table-bordered.dataTable td:last-child
	{
	border-right-width: 2px !important;
}

.card-header:first-child {
	border-bottom: 2px solid #6c757d;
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

div.dataTables_wrapper div.dataTables_paginate {
	margin-top: 1.5% !important;
}

div.dt-button-info {
	background-color: #191c24 !important;
}

h2 {
	background-color: #191c24 !important;
}

.card-footer {
	border-top: 1px solid #343a40 !important;
	background-color: rgba(0, 0, 0, .1);
}

#responsive_width.toggled {
	margin-left: -120px;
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

/* .table-responsive { */
/*     display: table; */
/* } */
/* .dataTables_scrollBody::-webkit-scrollbar-track { */
/*     -webkit-box-shadow: inset 0 0 6px rgba(0,0,0,0.3); */
/*     background-color: #F5F5F5; */
/*     border-radius: 10px; */
/* } */

/* .dataTables_scrollBody::-webkit-scrollbar { */
/*     width: 6px; */
/*     background-color: #F5F5F5; */
/* } */

/* .dataTables_scrollBody::-webkit-scrollbar-thumb { */
/*     background-color: #777; */
/*     border-radius: 10px; */
/* } */
.card-title, .info-box-content {
	font-size: 0.95rem !important;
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

<
link






























rel






























 =" stylesheet






























 " href






























 ="<%=request.getContextPath

()%> / resources /dist /css /Lobibox






























.min






























.css






























 "> < link






























href






























 ="<%=request.getContextPath

()%> / static /assets /js /jquery






























.jsonview






























.css






























 " rel






























 =" stylesheet






























 " / > < link






























rel






























 =" stylesheet






























 " href






























 ="<%=request.getContextPath

()%> / resources /js /Multiselect /bootstrap-multiselect






























.css






























 " type






























 =" text /css " / > < link






























rel






























 =" stylesheet






























 " href






























 ="<%=request.getContextPath

()%> / static /assets /vendors /jvectormap /jquery-jvectormap






























.css






























 "> < link






























rel






























 =" shortcut






























icon






























 " href






























 ="<%=request.getContextPath

()%> / static /assets /images /favicon






























.ico






























 " /> <!--endinject






























--><!--Plugin






























css






























for






























this






























page






























--><!--End






























plugin






























css






























for






























this






























page






























--> < link






























rel






























 =" stylesheet






























 " href






























 ="<%=request.getContextPath

()%> / resources /Listing /dataTables






























.bootstrap






























.min






























.css






























 "> < link






























rel






























 =" stylesheet






























 " href






























 ="<%=request.getContextPath

()%> / resources /Listing /responsive






























.bootstrap4






























.min






























.css






























 "> < link






























rel






























 =" stylesheet






























 " href






























 ="<%=request.getContextPath

()%> / resources /Listing /buttons






























.bootstrap






























.min






























.css






























 "> <!--Daterange






























picker






























--> < link






























rel






























 =" stylesheet






























 " href






























 ="<%=request.getContextPath

()%> / resources /bowercomponents /bootstrap-daterangepicker /daterangepicker






























.css






























 "> <!--Date






























Picker






























--> < link






























rel






























 =" stylesheet































 " href































 ="<%=request.getContextPath

()%> / resources /bowercomponents /bootstrap-datepicker /dist /css /bootstrap-datepicker































.min






























.css































 "> <!--Date































Time






























Picker






























--> < link































rel






























 =" stylesheet






























 " type






























 =" text /css " href































 ="<%=request.getContextPath

()%> / resources /bowercomponents /bootstrap-datetimepicker-master /css
	/bootstrap-datetimepicker































.css






























 "> < link






























rel






























 =" stylesheet































 " type






























 =" text /css " href






























 ="<%=request.getContextPath

()%> / resources /bowercomponents /bootstrap-datetimepicker-master /css
	/bootstrap-datetimepicker































.min






























.css































 "> < link






























rel






























 =" stylesheet






























 " href






























 ="<%=request.getContextPath

()%> / resources /Listing /adminlte






























.min






























.css






























 "> < link






























rel






























 =" stylesheet






























 " href






























 ="<%=request.getContextPath

()%> / resources /fa /css /all






























.min






























.css






























 "> < link






























rel






























 =" stylesheet






























 " href






























 ="<%=request.getContextPath

()%> / resources /fa /css /fontawesome






























.min






























.css






























 "> < link






























rel
































 =" stylesheet






























 " href






























 ="<%=request.getContextPath

()%> / resources /fa /css /fontawesome






























.css






























 "> < link






























rel






























 =" stylesheet






























 " href






























 ="<%=request.getContextPath

()%> / resources /Listing /flags32






























.css






























 "> < link






























rel






























 =" stylesheet






























 " href






























 ="<%=request.getContextPath

()%> / resources /bowercomponents /font-awesome /css /font-awesome






























.min






























.css






























 "> < link






























href






























 ="<%=request.getContextPath

()%> / resources /css /sweetalert /sweetalert2































.min






























.css






























 " rel






























 =" stylesheet






























 " type






























 =" text /css " > < link






























href






























 ="<%=request.getContextPath

()%> / resources /css /sweetalert /select






























.dataTables






























.min






























.css






























 " rel






























 =" stylesheet






























 " type






























 =" text /css " > < link






























href






























 ="<%=request.getContextPath

()%> / resources /css /JQueryBuilder /bootstrap






























.min






























.css






























 " rel






























 =" stylesheet






























 " / > < link































href






























 ="<%=request.getContextPath

()%> / static /assets /resources /autocomplete /jquery-ui






























.css






























 " rel































 =" stylesheet






























 " / > <!--inject






























:css






























--> < script































language































 =" javascript































 " type






























 =" text /javascript " >window































.location































.hash






























 = " no-back-button































 "; window






























.location






























.hash






























 = " Again-No-back-button































 ";// again






























because






























google






























chrome






























don






























 ' t






























insert






























first






























hash






























into






























history






























window






























.onhashchange






























 = function






























() {window .location .hash = " no-back-button ";
	
}

</
script><!--endinject --> <style type ="text /css ">.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}

.nirvana-summary-title {
	font-size: 17px;
}

.nirvana-summary-value {
	font-size: 14px;
	color: #e97531;
}

.nirvana-card-color {
	background-color: #13152a !important;
}

.type {text /css css;
	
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

table.dataTable tbody>tr.selected, table.dataTable tbody>tr>.selected {
	background-color: #414564;
}

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
}

#no-scroll-div1 {
	height: 100%;
	width: 100%;
	border: 1px solid green;
	overflow: hidden;
}

#no-scroll-div2 {
	width: 100%;
	max-height: 68px;
	border: 1px solid blue;
	overflow: auto;
	padding-right: 15px;
}

.scrollable-element {
	scrollbar-width: thin;
}

.scrollable-element {
	scrollbar-width: thin;
}

.example::-webkit-scrollbar {
	display: none;
}

::-webkit-scrollbar {
	width: 8px;
	height: 8px;
	background-color: #454d55;
}

.customeTable table {
	width: 100%;
	border-collapse: collapse;
	font-size: 75%;
}

.customeTable th {
	background-color: rgb(46, 51, 56);
	text-align: left;
	padding: 3px;
}

.customeTable td {
	text-align: left;
	padding: 3px;
	text-align: left;
}

.customeTable tr {
	border-bottom: 1px solid #6c757d;
}

.white-link {
	color: white; /* Set the text color to white */
	text-decoration: none; /* Remove underline */
}
</style>

<!-- Layout styles -->

<!-- End layout styles -->

<!-- Layout styles -->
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

.multiselect-container {
	/* 	width: 100%; */
	max-height: 200px;
	overflow-x: hidden;
	overflow-y: auto;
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

.highcharts-figure, .highcharts-data-table table {
	min-height: 341px;
	max-width: 688px;
	margin-left: -24px;
	margin-top: -28px;
	margin-right: -25px;
}

.highcharts-data-table table {
	font-family: Verdana, sans-serif;
	border-collapse: collapse;
	border: 1px solid #ebebeb;
	margin: 10px auto;
	text-align: center;
	width: 100%;
	max-width: 500px;
}

.highcharts-data-table caption {
	padding: 1em 0;
	font-size: 1.2em;
	color: #555;
}

.highcharts-data-table th {
	font-weight: 600;
	padding: 0.5em;
}

.highcharts-data-table td, .highcharts-data-table th,
	.highcharts-data-table caption {
	padding: 0.5em;
}

.highcharts-data-table thead tr, .highcharts-data-table tr:nth-child(even)
	{
	background: #f8f8f8;
}

.highcharts-data-table tr:hover {
	background: #0b0f1c;
}

/* td.details-control { */
/* 	background: url('/ScanPlus-SOAR/static/img/1.png') no-repeat center */
/* 		center; */
/* 	cursor: pointer; */
/* } */
td.details-control {
	background: url('<%=request.getContextPath()%>/static/img/1.png')
		no-repeat center center;
	cursor: pointer;
}

/* tr.details td.details-control { */
/* 	background: url('/ScanPlus-SOAR/static/img/2.png') no-repeat center */
/* 		center; */
/* } */
tr.details td.details-control {
	background: url('<%=request.getContextPath()%>/static/img/2.png')
		no-repeat center center;
}
</style>
<!-- Layout styles -->


<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<link rel="stylesheet" href="style.css">


<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />

<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.css"
	rel="stylesheet" type="text/css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />

<!-- 	<link rel="stylesheet" type="text/css" href="https://cdn.datatables.net/1.11.5/css/jquery.dataTables.css"> -->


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
<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>

<style type="text/css">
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

.multiselect-container {
	/* 	width: 100%; */
	max-height: 200px;
	overflow-x: hidden;
	overflow-y: auto;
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

.highcharts-figure, .highcharts-data-table table {
	min-height: 341px;
	max-width: 688px;
	margin-left: -24px;
	margin-top: -28px;
	margin-right: -25px;
}

.highcharts-data-table table {
	font-family: Verdana, sans-serif;
	border-collapse: collapse;
	border: 1px solid #ebebeb;
	margin: 10px auto;
	text-align: center;
	width: 100%;
	max-width: 500px;
}

.highcharts-data-table caption {
	padding: 1em 0;
	font-size: 1.2em;
	color: #555;
}

.highcharts-data-table th {
	font-weight: 600;
	padding: 0.5em;
}

.highcharts-data-table td, .highcharts-data-table th,
	.highcharts-data-table caption {
	padding: 0.5em;
}

.highcharts-data-table thead tr, .highcharts-data-table tr:nth-child(even)
	{
	background: #f8f8f8;
}

.highcharts-data-table tr:hover {
	background: #0b0f1c;
}

.highcharts-background {
	fill: transparent;
	/*     background-color: black; */
	/*     opacity: 0; */
}

.highcharts-title {
	display: none;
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
	<div
		class="nirvana-content-bg-color nirvana-stick-to-top container-scroller"
		style="margin-bottom: -20px">
		<div
			class="nirvana-content-bg-color container-fluid page-body-wrapper">

			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" />

			<div class="main-panel">
				<div>

					<a class="btn btn-secondary" href="/ScanPlus-SOAR/dashboard/Alerts"
						style="background: none; border: none; margin-bottom: 0px; margin-top: 15px; color: white; margin-left: -9%;">
						<i class="fa fa-arrow-left" aria-hidden="true"></i>
					</a>
				</div>


				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: -7%" id="cidDiv">

					<h4 style="margin-top: 1%; margin-left: 41%; color: #e97531;">Rules
						Configuration</h4>

					<div class="row" style="margin-top: -17%;">
						<div class="col-sm-11"></div>
						<div class="col-sm-1" style="max-width: 120px;">
							<select class="form-control" id="statusSelect"
								style="width: 251%; margin-left: -265%; margin-top: 180px"
								onchange="onclickrule(this.value)">
								<option value="all" selected>All</option>
								<option value="OS: Windows">Windows</option>
								<option value="OS: Linux">Linux</option>
							</select>
						</div>
					</div>


					<div class="row" id="chartDiv">
						<div class="col-md-6">
							<div class="nirvana-card-color card"
								style="height: 75%; margin-top: 2%; margin-bottom: -10%; margin-right: 6%; margin-left: 6%;">
								<div class="card-body" style="height: 350px;">
									<div class="card-text">
										<figure class="highcharts-figure">
											<div id="container"></div>
											<div id="centerText"
												style="position: absolute; top: 50%; left: 49%; transform: translate(-50%, -50%); font-size: 16px; color: white;">
											</div>
											<!-- Give a unique ID -->
										</figure>
									</div>
								</div>
							</div>
						</div>
						<div class="col-md-6">
							<div class="nirvana-card-color card"
								style="height: 75%; margin-top: 2%; margin-bottom: -10%; margin-right: 16%; margin-left: -7%;">
								<div class="card-body" style="height: 350px;">
									<div class="card-text">
										<figure class="highcharts-figure">
											<div id="container2"></div>
											<!-- Give a unique ID -->
										</figure>
									</div>
								</div>
							</div>
						</div>
					</div>
					<br>
					<div class="row" id="ruleTb"
						style="margin-right: -143px; margin-left: 25px; margin-bottom: 21px; margin-top: -6%;">
						<div class="col-md-10" style="width: 100%; margin-top: 8px;">
							<div class="nirvana-card-color card">
								<div class="nirvana-card-color card-header">
									<center>
										<h3 class="nirvana-summary-title"
											style="color: #e97531; text-align: center;">Rules</h3>
										<i class="fa fa-spinner fa-spin" id="headerspinner6"
											style="font-size: 24px"></i>
									</center>
								</div>

								<div class="card-body">
									<table class="table table-bordered table-hover"
										id="viewUserList" style="width: 100%;">
										<col style="width: 5%">
										<col style="width: 5%">
										<col style="width: 5%">
										<col style="width: 5%">
										<col style="width: 5%">
									</table>
								</div>
							</div>
						</div>
					</div>

					<div class="modal fade bs-example-modal-lg modal-default1111"
						id="assignToPlaybook1" tabindex="-1" role="dialog"
						aria-labelledby="myLargeModalLabel" aria-hidden="true">
						<div class="modal-dialog" style="width: fit-content;">
							<div class="modal-content" style="width: 105%">
								<div class="modal-header">
									<button type="button" class="close" data-bs-dismiss="modal"
										aria-label="Close" style="margin-right: -103%">
										<span aria-hidden="true">&times;</span>
									</button>
									<h5 class="modal-title" id="myLargeModalLabel"
										style="margin-right: 76%">Assign Playbook</h5>

								</div>
								<div class="modal-body" style="width: fit-content">
									<div class="row">
										<div class="col-md-6">
											<label for="rulenamee">RuleName</label>
											<div id="rulename1" class="form-group" style="width: 244px;">
												<select class="form-control" id="rulenamee" name="rulenamee"
													multiple="multiple" data-toggle="tooltip">
												</select>
											</div>
											<br>
										</div>
										<br> <br>
										<div class="col-md-6">
											<label for="playbookName">Playbook</label>
											<div id="playbook1" class="form-group" style="width: 227px;">
												<select class="form-control" id="playbookName"
													name="playbookName" multiple="multiple"
													data-toggle="tooltip">
												</select>
											</div>
											<br>
										</div>
									</div>
									<br>
									<div class="row">
										<div style="margin-left: 41%">
											<input type="submit2" class="btn m-t-10" id="submit-action"
												name="submit-action" value="Assign">
										</div>
										<br>
									</div>
								</div>
								<!-- 								<div class="col-md-2"></div> -->
							</div>
						</div>
					</div>

					<!-- Notconfigure jsp -->
					<div style="display: none;" id="NotconDiv">
						<div
							class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
							style="margin-left: -6%" id="configuredTableDiv">
							<div class="row"
								style="height: 75%; margin-top: 7%; margin-bottom: -10%; margin-right: 0%; margin-left: 6%;">
								<div class="col-md-10" style="width: 100%; margin-top: -12%;">
									<div class="nirvana-card-color card">
										<div class="nirvana-card-color card-header">
											<center>
												<h1 class="nirvana-summary-title" style="color: #e97531;">
													NotConfigured rules</h1>
												<i class="fa fa-spinner fa-spin" id="headerspinner64"
													style="font-size: 24px"></i>
											</center>
										</div>
										<div class="card-body">
											<table class="table table-bordered table-hover"
												id="ConnotconfigList1" style="width: 100%">
												<col style="width: 5%">
												<col style="width: 5%">
												<thead>
												</thead>
											</table>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>


					<!-- Configured jsp -->
					<div style="display: none;" id="confgDiv">
						<div
							class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
							style="margin-left: -6%" id="configuredTableDiv">
							<div class="row"
								style="height: 75%; margin-top: 7%; margin-bottom: -10%; margin-right: 0%; margin-left: 6%;">
								<div class="col-md-10" style="width: 100%; margin-top: -12%;">
									<div class="nirvana-card-color card">
										<div class="nirvana-card-color card-header">
											<center>
												<h1 class="nirvana-summary-title" style="color: #e97531;">
													Configured rules</h1>
												<i class="fa fa-spinner fa-spin" id="headerspinner65"
													style="font-size: 24px"></i>
											</center>
										</div>
										<!-- </div> -->
										<div class="card-body">
											<table class="table table-bordered table-hover"
												id="ConnotconfigList" style="width: 100%">
												<col style="width: 5%">
												<col style="width: 5%">
												<thead>
												</thead>
											</table>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>


					<!-- Low jsp -->
					<div style="display: none;" id="lowDiv">
						<div
							class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
							style="margin-left: -6%" id="lowTableDiv">
							<div class="row"
								style="height: 75%; margin-top: 7%; margin-bottom: -10%; margin-right: 0%; margin-left: 6%;">
								<div class="col-md-10" style="width: 100%; margin-top: -12%;">
									<div class="nirvana-card-color card">
										<div class="nirvana-card-color card-header">
											<center>
												<h1 class="nirvana-summary-title" style="color: #e97531;">
													Low Severity</h1>
												<i class="fa fa-spinner fa-spin" id="headerspinnerLow"
													style="font-size: 44px"></i>
											</center>
										</div>
										<!-- </div> -->
										<div class="card-body">
											<table class="table table-bordered table-hover"
												id="lowdatalist" style="width: 100%">
												<col style="width: 5%">
												<col style="width: 5%">
												<col style="width: 5%">
												<thead>
												</thead>
											</table>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>


					<!-- Medium jsp -->
					<div style="display: none;" id="mediumDiv">
						<div
							class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
							style="margin-left: -6%" id="mediumTableDiv">
							<div class="row"
								style="height: 75%; margin-top: 7%; margin-bottom: -10%; margin-right: 0%; margin-left: 6%;">
								<div class="col-md-10" style="width: 100%; margin-top: -12%;">
									<div class="nirvana-card-color card">
										<div class="nirvana-card-color card-header">
											<center>
												<h1 class="nirvana-summary-title" style="color: #e97531;">
													Medium Severity</h1>
												<i class="fa fa-spinner fa-spin" id="headerspinnerMedium"
													style="font-size: 24px"></i>
											</center>
										</div>
										<!-- </div> -->
										<div class="card-body">
											<table class="table table-bordered table-hover"
												id="mediumdatalist" style="width: 100%">
												<col style="width: 5%">
												<col style="width: 5%">
												<col style="width: 5%">
												<thead>
												</thead>
											</table>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>


					<!-- High jsp -->
					<div style="display: none;" id="highDiv">
						<div
							class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
							style="margin-left: -6%" id="highTableDiv">
							<div class="row"
								style="height: 75%; margin-top: 7%; margin-bottom: -10%; margin-right: 0%; margin-left: 6%;">
								<div class="col-md-10" style="width: 100%; margin-top: -12%;">
									<div class="nirvana-card-color card">
										<div class="nirvana-card-color card-header">
											<center>
												<h1 class="nirvana-summary-title" style="color: #e97531;">
													High Severity</h1>
												<i class="fa fa-spinner fa-spin" id="headerspinnerHigh"
													style="font-size: 24px"></i>
											</center>
										</div>
										<!-- </div> -->
										<div class="card-body">
											<table class="table table-bordered table-hover"
												id="highdatalist" style="width: 100%">
												<col style="width: 5%">
												<col style="width: 5%">
												<col style="width: 5%">
												<thead>
												</thead>
											</table>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>


					<!-- Critical jsp -->
					<div style="display: none;" id="criticalDiv">
					
						<!-- 					<a class="btn btn-secondary" -->
						<!-- 						href="/ScanPlus-SOAR/dashboard/Actionrule" -->
						<!-- 						style="background: none; border: none; margin-bottom: 0px; margin-top: -450px; color: white; margin-left: -9%;"> -->
						<!-- 						<i class="fa fa-arrow-left" aria-hidden="true"></i> -->
						<!-- 					</a> -->

						<div
							class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
							style="margin-left: -6%" id="lowTableDiv">
							<div class="row"
								style="height: 75%; margin-top: 7%; margin-bottom: -10%; margin-right: 0%; margin-left: 6%;">
								<div class="col-md-10" style="width: 100%; margin-top: -12%;">
									<div class="nirvana-card-color card">
										<div class="nirvana-card-color card-header">
											<center>
												<h1 class="nirvana-summary-title" style="color: #e97531;">
													Critical Severity</h1>
												<i class="fa fa-spinner fa-spin" id="headerspinnerCritical"
													style="font-size: 24px"></i>
											</center>
										</div>
										<!-- </div> -->
										<div class="card-body">
											<table class="table table-bordered table-hover"
												id="criticaldatalist" style="width: 100%">
												<col style="width: 5%">
												<col style="width: 5%">
												<col style="width: 5%">
												<thead>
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
		<!-- partial:<%=request.getContextPath()%>/partials/_footer.jsp -->
	</div>
	<!-- page-body-wrapper ends -->
	<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/actionrule.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	
	<script src="https://code.highcharts.com/highcharts.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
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
		
<!-- 	<script -->
<%-- 		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script> --%>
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
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js">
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
</body>
</html>