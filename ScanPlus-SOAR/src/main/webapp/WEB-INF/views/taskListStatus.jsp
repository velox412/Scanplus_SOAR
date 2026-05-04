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

/* .btn-group .btn+.btn, .fc .fc-button-group .btn+.btn, .btn-group .fc button+.btn, */
/* 	.fc .btn-group button+.btn, .fc .fc-button-group button+.btn, */
/* 	.btn-group .ajax-upload-dragdrop .ajax-file-upload+.btn, */
/* 	.ajax-upload-dragdrop .btn-group .ajax-file-upload+.btn, .fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+.btn, */
/* 	.ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+.btn, */
/* 	.btn-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.btn, */
/* 	.swal2-modal .swal2-buttonswrapper .btn-group .swal2-styled+.btn, .fc .fc-button-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.btn, */
/* 	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .swal2-styled+.btn, */
/* 	.btn-group .wizard>.actions a+.btn, .wizard>.actions .btn-group a+.btn, */
/* 	.fc .fc-button-group .wizard>.actions a+.btn, .wizard>.actions .fc .fc-button-group a+.btn, */
/* 	.btn-group .fc .btn+button, .fc .btn-group .btn+button, .fc .fc-button-group .btn+button, */
/* 	.btn-group .fc button+button, .fc .btn-group button+button, .fc .fc-button-group button+button, */
/* 	.btn-group .ajax-upload-dragdrop .fc .ajax-file-upload+button, .fc .btn-group .ajax-upload-dragdrop .ajax-file-upload+button, */
/* 	.ajax-upload-dragdrop .btn-group .fc .ajax-file-upload+button, .fc .ajax-upload-dragdrop .btn-group .ajax-file-upload+button, */
/* 	.fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+button, */
/* 	.ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+button, */
/* 	.btn-group .swal2-modal .swal2-buttonswrapper .fc .swal2-styled+button, */
/* 	.fc .btn-group .swal2-modal .swal2-buttonswrapper .swal2-styled+button, */
/* 	.swal2-modal .swal2-buttonswrapper .btn-group .fc .swal2-styled+button, */
/* 	.fc .swal2-modal .swal2-buttonswrapper .btn-group .swal2-styled+button, */
/* 	.fc .fc-button-group .swal2-modal .swal2-buttonswrapper .swal2-styled+button, */
/* 	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .swal2-styled+button, */
/* 	.btn-group .wizard>.actions .fc a+button, .fc .btn-group .wizard>.actions a+button, */
/* 	.wizard>.actions .btn-group .fc a+button, .fc .wizard>.actions .btn-group a+button, */
/* 	.fc .fc-button-group .wizard>.actions a+button, .wizard>.actions .fc .fc-button-group a+button, */
/* 	.btn-group .ajax-upload-dragdrop .btn+.ajax-file-upload, */
/* 	.ajax-upload-dragdrop .btn-group .btn+.ajax-file-upload, .fc .fc-button-group .ajax-upload-dragdrop .btn+.ajax-file-upload, */
/* 	.ajax-upload-dragdrop .fc .fc-button-group .btn+.ajax-file-upload, */
/* 	.btn-group .fc .ajax-upload-dragdrop button+.ajax-file-upload, */
/* 	.ajax-upload-dragdrop .btn-group .fc button+.ajax-file-upload, .fc .btn-group .ajax-upload-dragdrop button+.ajax-file-upload, */
/* 	.ajax-upload-dragdrop .fc .btn-group button+.ajax-file-upload, .fc .fc-button-group .ajax-upload-dragdrop button+.ajax-file-upload, */
/* 	.ajax-upload-dragdrop .fc .fc-button-group button+.ajax-file-upload, */
/* 	.btn-group .ajax-upload-dragdrop .ajax-file-upload+.ajax-file-upload, */
/* 	.ajax-upload-dragdrop .btn-group .ajax-file-upload+.ajax-file-upload, */
/* 	.fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+.ajax-file-upload, */
/* 	.ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+.ajax-file-upload, */
/* 	.btn-group .swal2-modal .swal2-buttonswrapper .ajax-upload-dragdrop .swal2-styled+.ajax-file-upload, */
/* 	.ajax-upload-dragdrop .btn-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.ajax-file-upload, */
/* 	.swal2-modal .swal2-buttonswrapper .btn-group .ajax-upload-dragdrop .swal2-styled+.ajax-file-upload, */
/* 	.ajax-upload-dragdrop .swal2-modal .swal2-buttonswrapper .btn-group .swal2-styled+.ajax-file-upload, */
/* 	.fc .fc-button-group .swal2-modal .swal2-buttonswrapper .ajax-upload-dragdrop .swal2-styled+.ajax-file-upload, */
/* 	.ajax-upload-dragdrop .fc .fc-button-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.ajax-file-upload, */
/* 	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .ajax-upload-dragdrop .swal2-styled+.ajax-file-upload, */
/* 	.ajax-upload-dragdrop .swal2-modal .swal2-buttonswrapper .fc .fc-button-group .swal2-styled+.ajax-file-upload, */
/* 	.btn-group .wizard>.actions .ajax-upload-dragdrop a+.ajax-file-upload, */
/* 	.ajax-upload-dragdrop .btn-group .wizard>.actions a+.ajax-file-upload, */
/* 	.wizard>.actions .btn-group .ajax-upload-dragdrop a+.ajax-file-upload, */
/* 	.ajax-upload-dragdrop .wizard>.actions .btn-group a+.ajax-file-upload, */
/* 	.fc .fc-button-group .wizard>.actions .ajax-upload-dragdrop a+.ajax-file-upload, */
/* 	.ajax-upload-dragdrop .fc .fc-button-group .wizard>.actions a+.ajax-file-upload, */
/* 	.wizard>.actions .fc .fc-button-group .ajax-upload-dragdrop a+.ajax-file-upload, */
/* 	.ajax-upload-dragdrop .wizard>.actions .fc .fc-button-group a+.ajax-file-upload, */
/* 	.btn-group .swal2-modal .swal2-buttonswrapper .btn+.swal2-styled, */
/* 	.swal2-modal .swal2-buttonswrapper .btn-group .btn+.swal2-styled, .fc .fc-button-group .swal2-modal .swal2-buttonswrapper .btn+.swal2-styled, */
/* 	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .btn+.swal2-styled, */
/* 	.btn-group .fc .swal2-modal .swal2-buttonswrapper button+.swal2-styled, */
/* 	.swal2-modal .swal2-buttonswrapper .btn-group .fc button+.swal2-styled, */
/* 	.fc .btn-group .swal2-modal .swal2-buttonswrapper button+.swal2-styled, */
/* 	.swal2-modal .swal2-buttonswrapper .fc .btn-group button+.swal2-styled, */
/* 	.fc .fc-button-group .swal2-modal .swal2-buttonswrapper button+.swal2-styled, */
/* 	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group button+.swal2-styled, */
/* 	.btn-group .ajax-upload-dragdrop .swal2-modal .swal2-buttonswrapper .ajax-file-upload+.swal2-styled, */
/* 	.swal2-modal .swal2-buttonswrapper .btn-group .ajax-upload-dragdrop .ajax-file-upload+.swal2-styled, */
/* 	.ajax-upload-dragdrop .btn-group .swal2-modal .swal2-buttonswrapper .ajax-file-upload+.swal2-styled, */
/* 	.swal2-modal .swal2-buttonswrapper .ajax-upload-dragdrop .btn-group .ajax-file-upload+.swal2-styled, */
/* 	.fc .fc-button-group .ajax-upload-dragdrop .swal2-modal .swal2-buttonswrapper .ajax-file-upload+.swal2-styled, */
/* 	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+.swal2-styled, */
/* 	.ajax-upload-dragdrop .fc .fc-button-group .swal2-modal .swal2-buttonswrapper .ajax-file-upload+.swal2-styled, */
/* 	.swal2-modal .swal2-buttonswrapper .ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+.swal2-styled, */
/* 	.btn-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.swal2-styled, */
/* 	.swal2-modal .swal2-buttonswrapper .btn-group .swal2-styled+.swal2-styled, */
/* 	.fc .fc-button-group .swal2-modal .swal2-buttonswrapper .swal2-styled+.swal2-styled, */
/* 	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .swal2-styled+.swal2-styled, */
/* 	.btn-group .wizard>.actions .swal2-modal .swal2-buttonswrapper a+.swal2-styled, */
/* 	.swal2-modal .swal2-buttonswrapper .btn-group .wizard>.actions a+.swal2-styled, */
/* 	.wizard>.actions .btn-group .swal2-modal .swal2-buttonswrapper a+.swal2-styled, */
/* 	.swal2-modal .swal2-buttonswrapper .wizard>.actions .btn-group a+.swal2-styled, */
/* 	.fc .fc-button-group .wizard>.actions .swal2-modal .swal2-buttonswrapper a+.swal2-styled, */
/* 	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .wizard>.actions a+.swal2-styled, */
/* 	.wizard>.actions .fc .fc-button-group .swal2-modal .swal2-buttonswrapper a+.swal2-styled, */
/* 	.swal2-modal .swal2-buttonswrapper .wizard>.actions .fc .fc-button-group a+.swal2-styled, */
/* 	.btn-group .wizard>.actions .btn+a, .wizard>.actions .btn-group .btn+a, */
/* 	.fc .fc-button-group .wizard>.actions .btn+a, .wizard>.actions .fc .fc-button-group .btn+a, */
/* 	.btn-group .fc .wizard>.actions button+a, .wizard>.actions .btn-group .fc button+a, */
/* 	.fc .btn-group .wizard>.actions button+a, .wizard>.actions .fc .btn-group button+a, */
/* 	.fc .fc-button-group .wizard>.actions button+a, .wizard>.actions .fc .fc-button-group button+a, */
/* 	.btn-group .ajax-upload-dragdrop .wizard>.actions .ajax-file-upload+a, */
/* 	.wizard>.actions .btn-group .ajax-upload-dragdrop .ajax-file-upload+a, */
/* 	.ajax-upload-dragdrop .btn-group .wizard>.actions .ajax-file-upload+a, */
/* 	.wizard>.actions .ajax-upload-dragdrop .btn-group .ajax-file-upload+a, */
/* 	.fc .fc-button-group .ajax-upload-dragdrop .wizard>.actions .ajax-file-upload+a, */
/* 	.wizard>.actions .fc .fc-button-group .ajax-upload-dragdrop .ajax-file-upload+a, */
/* 	.ajax-upload-dragdrop .fc .fc-button-group .wizard>.actions .ajax-file-upload+a, */
/* 	.wizard>.actions .ajax-upload-dragdrop .fc .fc-button-group .ajax-file-upload+a, */
/* 	.btn-group .swal2-modal .swal2-buttonswrapper .wizard>.actions .swal2-styled+a, */
/* 	.wizard>.actions .btn-group .swal2-modal .swal2-buttonswrapper .swal2-styled+a, */
/* 	.swal2-modal .swal2-buttonswrapper .btn-group .wizard>.actions .swal2-styled+a, */
/* 	.wizard>.actions .swal2-modal .swal2-buttonswrapper .btn-group .swal2-styled+a, */
/* 	.fc .fc-button-group .swal2-modal .swal2-buttonswrapper .wizard>.actions .swal2-styled+a, */
/* 	.wizard>.actions .fc .fc-button-group .swal2-modal .swal2-buttonswrapper .swal2-styled+a, */
/* 	.swal2-modal .swal2-buttonswrapper .fc .fc-button-group .wizard>.actions .swal2-styled+a, */
/* 	.wizard>.actions .swal2-modal .swal2-buttonswrapper .fc .fc-button-group .swal2-styled+a, */
/* 	.btn-group .wizard>.actions a+a, .wizard>.actions .btn-group a+a, .fc .fc-button-group .wizard>.actions a+a, */
/* 	.wizard>.actions .fc .fc-button-group a+a { */
/* 	background-color: seagreen; */
/* } */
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

<style type="text/css">
#container1 {
	max-width: 600px;
	margin: 0 auto;
}

#button-row {
	max-width: 600px;
	margin: 0 auto;
	text-align: right;
	font-size: 0;
}

#button-row button {
	background: #eee;
	transition: background 150ms;
	border: 1px solid #999;
	display: inline-block;
	font-size: 12pt;
	line-height: 16pt;
	margin-left: -1px;
	color: #555;
}

#button-row button:first-child {
	border-top-left-radius: 0.3em;
	border-bottom-left-radius: 0.3em;
}

#button-row button:last-child {
	border-top-right-radius: 0.3em;
	border-bottom-right-radius: 0.3em;
}

#button-row button:focus, #button-row button:hover {
	background: #ccc;
	outline: none;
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


				<h4 style="margin-top: 0%; margin-left: 43%; color: #e97531;">Incident
					Assign</h4>

				<div class="row" id="barstatusDiv">
					<div class="col-md-6">
						<div class="nirvana-card-color card"
							style="height: 103%; margin-top: 2%; margin-bottom: -10%; margin-right: 1%; margin-left: -3%;">
							<div class="card-body" style="height: 350px;">
								<div class="card-text">
									<figure class="highcharts-figure">
										<div id="container2"></div>
									</figure>
								</div>
							</div>
						</div>
					</div>

					<div class="col-md-6" id="statusDiv">
						<div class="nirvana-card-color card"
							style="height: 103%; margin-top: 2%; margin-bottom: -10%; margin-right: -5%; margin-left: -4%;">
							<div class="card-body" style="height: 350px;">
								<div class="card-text">
									<figure class="highcharts-figure">
										<div id="button-row">
											<!-- 											<button class="line-chart"> -->
											<!-- 												<i class="fa fa-line-chart"></i> -->
											<!-- 											</button> -->
											<!-- 											<button class="column-chart"> -->
											<!-- 												<i class="fa fa-bar-chart"></i> -->
											<!-- 											</button> -->
											<!-- 											<button class="area-chart"> -->
											<!-- 												<i class="fa fa-area-chart"></i> -->
											<!-- 											</button> -->
											<!-- 											<button class="pie-chart"> -->
											<!-- 												<i class="fa fa-pie-chart"></i> -->
											<!-- 											</button> -->
											<div id="container1" style="text-align: center;"></div>
										</div>
									</figure>
								</div>
							</div>
						</div>
					</div>
				</div>


				<div
					class="nirvana-content-bg-color nirvana-stick-to-top content-wrapper"
					style="margin-left: -6%" id="tasklistDiv">
					<div class="row"
						style="margin-right: -12%; margin-left: 2%; margin-bottom: 21px; margin-top: 1%;">
						<div class="col-md-10" style="width: 100%; margin-top: 27px;">
							<div class="nirvana-card-color card">
								<div class="card-header">
									<center>
										<h1 class="nirvana-summary-title" style="color: #e97531;">Incident
											Assign Status</h1>
										<i class="fa fa-spinner fa-spin" id="headerspinner6"
											style="font-size: 24px"></i>
									</center>
								</div>

								<!-- 								<div class="row" style="margin-left: 4%;"> -->
								<!-- 									<div class="col-6"> -->
								<!-- 										<div class="row" style="margin-top: -4%;"> -->
								<!-- 											<div class="col-12" id="dashboardparamdiv"> -->
								<!-- 												<span style="font-weight: bold; margin-left: -13%;"> -->
								<!-- 												</span><span id="datetime" -->
								<!-- 													style="font-weight: bold; color: #e97531; display: none;"></span><i -->
								<!-- 													class="fa fa-calendar" aria-hidden="true" -->
								<!-- 													style="margin-top: -16; margin-left: 3%; cursor: pointer;" -->
								<!-- 													title="Date quick select" onclick="showdate_time()"></i>&nbsp;&nbsp;<span -->
								<!-- 													id="selected_time"></span><br> -->
								<!-- 											</div> -->
								<!-- 										</div> -->
								<!-- 									</div> -->
								<!-- 								</div> -->


								<div class="card-body">
									<table class="table table-bordered table-hover"
										id="taskliststatus" style="width: 100%">

										<col style="width: 5%">
										<col style="width: 5%">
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
				</div>

				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="updateincident" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true"
					style="margin-left: 0%;">
					<div class="modal-dialog" style="width: 180%;">
						<div class="modal-content"
							style="width: 120%; border: 2px solid #152b4b; margin-left: -10%; background-color: #101f37">
							<div class="modal-header"
								style="margin-left: -1px; margin-top: -22px; width: 598px; background-color: #000000;">
								<button type="button" class="close" data-bs-dismiss="modal"
									aria-label="Close" style="margin-right: -106%; margin-top: -3%">
									<span aria-hidden="true">&times;</span>
								</button>
								<h5 class="modal-title" id="myLargeModalLabel"
									style="margin-right: 82%; text-align: center;">Update
									Incident</h5>
							</div>

							<div class="modal-body"
								style="overflow-y: auto; overflow-x: hidden;">
								<div class="row">
									<div class="col-md-6">
										<label for="typeDropdown">Assigned To:</label> <input
											class="form-control" id="Updateplaybookid" />


									</div>
									<div class="col-md-6">
										<label for="nodeAction">Assign Date:</label> <input
											type="text" class="form-control" id="UpdateNodeName" value="">
										<input type="hidden" id="" value="" />
									</div>
									<div class="col-md-6">
										<label for="nodeIntegration">Incident Status:</label> <select
											class="form-control" id="UpdateNodeInte">
											<option>Select..</option>
											<option value="Completed">Completed</option>
											<option value="Pending">Pending</option>
										</select>

									</div>
									<!-- 									<div class="form-group"> -->
									<!-- 										<div class="row"> -->
									<div class="col-md-6">
										<label for="typeDropdown">Playbook Type</label> <input
											class="form-control" id="UpdateT" />


									</div>
									<div class="col-md-6">
										<label for="Action">Case Name</label> <input
											class="form-control" id="Upd" />

									</div>
								</div>
								<!-- 									</div> -->
								<!-- 								</div> -->
								<br>
								<div class="modal-footer">
									<button type="button" class="btn btn-primary"
										id="btn-nodeupdate" onclick="updateIncident()">UPDATE</button>
								</div>
							</div>
						</div>
					</div>
				</div>


				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="completed_bar_modal" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true"
					style="margin-left: 5%">
					<div class="modal-dialog modal-sm" style="width: 180%;">
						<div class="modal-content"
							style="width: 147%; height: 38%; height: 1; order: 2px solid #A9A9A9; background-color: #13152a; margin-left: -33%;">

							<div class="modal-header" style="background-color: #335476;">
								<button type="button" class="close" data-bs-dismiss="modal"
									aria-label="Close" style="margin-right: -71%; margin-top: -4%">
									<span aria-hidden="true">&times;</span>
								</button>
								<h4 class="modal-title" id="completed_tasks_name"
									style="margin-right: 44%">Tasks Status</h4>
							</div>
							<div class="modal-body">
								<div class="row">
									<div class="col-md-12">
										<table class="table table1 tablestriped"
											id="completed_bar_modaltb" style="width: 100%">
											<thead>
												<tr>

													<th>Task Id</th>
													<th>Playbook Name</th>
													<th>Assigned By</th>
													<th>Assigned To</th>
													<th>Task Name</th>
													<th>Time</th>
													<th>Status</th>

												</tr>
											</thead>
											<tbody>
											</tbody>
										</table>
										<br>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div class="modal fade bs-example-modal-lg modal-default1111"
					id="enable_disable_playbook_modal" tabindex="-1" role="dialog"
					aria-labelledby="myLargeModalLabel" aria-hidden="true"
					style="margin-left: 5%">
					<div class="modal-dialog modal-sm" style="width: 180%;">
						<div class="modal-content"
							style="width: 147%; height: 38%; height: 1; order: 2px solid #A9A9A9; background-color: #13152a; margin-left: -33%;">

							<div class="modal-header" style="background-color: #335476;">
								<button type="button" class="close" data-bs-dismiss="modal"
									aria-label="Close" style="margin-right: -71%; margin-top: -4%">
									<span aria-hidden="true">&times;</span>
								</button>
								<h4 class="modal-title" id="enable_disable_playbook_modal_id"
									style="margin-right: 44%">Playbook Info</h4>
							</div>
							<div class="modal-body">
								<div class="row">
									<div class="col-md-12">
										<table class="table table1 tablestriped"
											id="enable_disable_playbook_modal_table" style="width: 100%">
											<thead>
												<tr>

													<th>Playbook Id</th>
													<th>Playbook Name</th>
													<th>Playbook User</th>
													<th>Enabled By</th>

												</tr>
											</thead>
											<tbody>
											</tbody>
										</table>
										<br>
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
									data-bs-dismiss="modal" aria-label="Close"
									style="margin-top: -6%; margin-right: -4%;">
									<span class="nirvana-summary-value" aria-hidden="true">×</span>
								</button>


							</div>
							<div class="modal-body">
								<div class="row">
									<div class="col-md-6">
										<a href="#" onclick='onclickdropdwn("Today");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Today</span></a><br>
										<br> <a href="#"
											onclick='onclickdropdwn("1w");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>This
												week</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("15m");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												15 minutes</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("30m");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												30 minutes</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("1h");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												1 hour</span></a><br> <br>
									</div>
									<div class="col-md-6">
										<a href="#" onclick='onclickdropdwn("24h");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												24 hours</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("7d");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												7 days</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("30d");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												30 days</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("90d");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												90 days</span></a><br> <br> <a href="#"
											onclick='onclickdropdwn("1y");return false;'><span
											class="nirvana-summary-value" style='color: #71aaf1cc;'>Last
												1 year</span></a><br> <br>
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
		src="<%=request.getContextPath()%>/static/assets/js/taskListStatus.js"></script>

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
	<!--     <script -->
	<!--         src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script> -->

	<script src="https://code.highcharts.com/highcharts-3d.js"></script>
	
	<script src="https://cdnjs.cloudflare.com/ajax/libs/moment.js/2.29.4/moment.min.js"></script>
    <script src="https://cdn.datatables.net/plug-ins/1.13.6/sorting/datetime-moment.js"></script>
	

</body>
</html>