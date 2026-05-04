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

</
script><!--endinject --> <style type ="text /css ">.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}

.nirvana-summary-title {
	font-size: 23px;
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

.nirvana-summary-title {
	font-size: 24px;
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

.nirvana-summary-title {
	font-size: 24px;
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
	background-color: rgb(21 37 48/ 93%) !important;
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

<
style type ="text /css">#container1 {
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

/* added new code */
.box-body::-webkit-scrollbar {
	width: 5px;
}

.dark-mode {
	background-color: #191c24 !important;
	color: #fff;
}

.nirvana-summary-title {
	font-size: 23px;
}

.nirvana-summary-value {
	font-size: 14px;
	color: #e97531;
}

.nirvana-card-color {
	background-color: #13152a !important;
}

.nirvana-summary-card {
	border-top: 0px solid #3365f1 !important;
	border-bottom: 2px solid #3365f1 !important;
	padding: 0px 0px !important;
	background-color: rgb(21 37 48/ 93%) !important;
	margin-top: 1%;
}

.nirvana-card-border-r {
	border-right: 0px solid #ffffff !important;
}

.nirvana-content-bg-color {
	background-color: #1e1e2f !important;
}

.nirvana-stick-to-top {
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
}

table.dataTable tbody>tr.selected, table.dataTable tbody>tr>.selected {
	background-color: #414564;
}

table.table-bordered.dataTable tbody th, table.table-bordered.dataTable tbody td
	{
	border-bottom-width: 0;
	font-size: 12px;
}

.dataTables_wrapper .dataTable thead th {
	border-bottom-width: thin !important;
	color: white;
	font-size: 12px;
}

::-webkit-scrollbar {
	width: 8px;
	height: 8px;
	background-color: #454d55;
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
}

.white-link {
	color: white;
	text-decoration: none;
}

/* NEW THREAT INTEL FORM STYLES */
.threat-intel-form {
	padding: 30px;
}

.form-row-custom {
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 25px;
	margin-bottom: 11px;
}

.form-group-custom {
	display: flex;
	flex-direction: column;
}

.form-group-custom.full-width {
	grid-column: 1/-1;
}

.form-group-custom label {
	color: #e8e9ed;
	font-size: 0.85rem;
	font-weight: 500;
	margin-bottom: 8px;
	letter-spacing: 0.3px;
}

.form-group-custom input[type="text"], .form-group-custom input[type="url"],
	.form-group-custom input[type="password"], .form-group-custom select {
	background: #2a3142;
	border: 1px solid #3a4458;
	border-radius: 4px;
	color: #e8e9ed;
	padding: 10px 14px;
	font-size: 0.875rem;
	transition: all 0.3s ease;
	outline: none;
}

.form-group-custom input::placeholder {
	color: #6b7280;
}

.form-group-custom input:focus, .form-group-custom select:focus {
	border-color: #e97531;
	background: #333a4d;
	box-shadow: 0 0 0 3px rgba(233, 117, 49, 0.1);
}

.form-group-custom select {
	cursor: pointer;
	appearance: none;
	background-image:
		url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23e8e9ed' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
	background-repeat: no-repeat;
	background-position: right 14px center;
	padding-right: 40px;
}

.form-group-custom select option {
	background: #2a3142;
	color: #e8e9ed;
}

.auth-fields-container {
	grid-column: 1/-1;
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 20px;
	margin-top: 10px;
	padding: 20px;
	background: #252b3a;
	border-radius: 4px;
	border: 1px solid #3a4458;
	animation: slideDown 0.3s ease;
}

.auth-fields-container .form-group-custom {
	margin-bottom: 0;
}

.auth-fields-container.hidden {
	display: none !important;
}

@
keyframes slideDown {from { opacity:0;
	transform: translateY(-10px);
}

to {
	opacity: 1;
	transform: translateY(0);
}

}
.button-group-custom {
	display: flex;
	gap: 15px;
	margin-top: 25px;
	justify-content: center;
}

.btn-custom {
	padding: 10px 24px;
	border-radius: 4px;
	
	font-weight: 500;
	cursor: pointer;
	transition: all 0.3s ease;
	border: none;
	display: inline-flex;
	align-items: center;
	gap: 8px;
}

.btn-test {
	background: #3a4458;
	color: #e8e9ed;
	border: 1px solid #4a5568;
}

.btn-test:hover {
	background: #4a5568;
	border-color: #5a6578;
}

.btn-add {
	background: #3f6791;
	color: white;
}

.btn-add:hover {
	background:#3f6791;
	transform: translateY(-2px);
	}

.divider-custom {
	height: 1px;
	background: linear-gradient(90deg, transparent, #3a4458, transparent);
	margin: 25px 0;
}

@media ( max-width : 768px) {
	.form-row-custom {
		grid-template-columns: 1fr;
		gap: 15px;
	}
	.auth-fields-container {
		grid-template-columns: 1fr;
	}
	.threat-intel-form {
		padding: 20px;
	}
}

/* Form control overrides for this specific form */
.threat-intel-form .form-control {
	font-size: 0.875rem !important;
}

.threat-intel-form .form-group {
	font-size: 0.875rem !important;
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
				
				<h4 style="margin-top: 0%; margin-left: 43%; color: #e97531;">Threat
					Intelligence Exchange</h4>

				<div style="padding: 10px;">

					<div class="row">
						<div class="col-md-6 offset-md-3">
							<div class="card nirvana-card-color">
								<div class="card-body threat-intel-form">

									<form id="threatIntelForm">
										<div class="form-row-custom">
											<div class="form-group-custom">
												<label for="feedType">Feed Type</label> <select
													class="form-control" id="feedType" name="feedType">
													<!-- <option value="">--Choose Fields--</option> -->
													<option value="public">Public TAXII Feed</option>
													<option value="private">Private/Commercial</option>

												</select>
											</div>

											<div class="form-group-custom">
												<div class="form-group-custom full-width">
													<label for="taxiiUrl">TAXII Server URL</label>

													<!-- Public Feed Dropdown -->
													<!-- <select class="form-control" id="publicTaxiiUrl"
													name="taxiiUrl">

													<option value="https://urlhaus.abuse.ch/downloads/json/">
														Abuse.ch (URLhaus)</option>
													<option
														value="https://otx.alienvault.com/api/v1/pulses/subscribed?limit=100">
														AlienVault OTX (Subscribed Pulses)</option>
												</select> -->


													<select class="form-control" id="publicTaxiiUrl"
														name="taxiiUrl">
														<option value="threatfox">Abuse.ch ThreatFox (IOC
															Feed)</option>
														<option value="otx">AlienVault OTX (Pulses +
															Indicators)</option>
													</select>


													<!-- Private / Custom Input -->
													<input type="url" class="form-control" id="customTaxiiUrl"
														name="taxiiUrl" placeholder="https://example.com/taxii2/"
														style="display: none;">

												</div>
												<!-- 	<label for="syncSchedule">Sync Schedule</label> <select
													class="form-control" id="syncSchedule" name="syncSchedule">
													<option value="hourly">Every Hour</option>
													<option value="daily" selected>Daily</option>
													<option value="weekly">Weekly</option>
													<option value="manual">Manual Only</option>
												</select> -->
											</div>
										</div>

										<div class="form-row-custom">
											<!-- <div class="form-group-custom full-width">
												<label for="taxiiUrl">TAXII Server URL</label>

												Public Feed Dropdown
												<select class="form-control" id="publicTaxiiUrl"
													name="taxiiUrl">

													<option value="https://urlhaus.abuse.ch/downloads/json/">
														Abuse.ch (URLhaus)</option>
													<option
														value="https://otx.alienvault.com/api/v1/pulses/subscribed?limit=100">
														AlienVault OTX (Subscribed Pulses)</option>
												</select>

												Private / Custom Input
												<input type="url" class="form-control" id="customTaxiiUrl"
													name="taxiiUrl" placeholder="https://example.com/taxii2/"
													style="display: none;">

											</div> -->
										</div>

										<div class="form-row-custom">
											<div class="form-group-custom">
												<label for="authType">Authentication</label> <select
													class="form-control" id="authType" name="authType">
													<option value="apikey">API Key</option>
												<!-- <option value="none">No Authentication</option>  -->											
												</select>
											</div>

							
										</div>

										<div id="authFieldsContainer"
											class="auth-fields-container hidden">
											<div class="form-group-custom">
												<label for="apiKeyField">API Key</label> <input
													type="password" class="form-control" id="apiKeyField"
													name="apiKey" placeholder="Enter API Key">
											</div>


											<div class="form-group-custom">
												<label for="usernameField">Username</label> <input
													type="text" class="form-control" id="usernameField"
													name="username" placeholder="Enter Username">
											</div>
										</div>

										<div class="divider-custom"></div>

										<div class="button-group-custom">

											<button type="button" onclick="importIntelFeed()"
												class="btn-custom btn-add" id="addFeedBtn">
											Submit
											</button>

										</div>
									</form>

								</div>
							</div>
						</div>
					</div>

				</div>
				<!-- 🔄 Global Loader -->
				<div id="intelLoader"
					style="display: none; position: fixed; z-index: 9999; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.6);">
					<div
						style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center; color: #fff;">
						<i class="fa fa-spinner fa-spin fa-3x"></i>
						<p style="margin-top: 10px;">Importing Threat Intel STIX
							Data...</p>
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
										<h1 class="nirvana-summary-title"
											style="color: #e97531; font-size: 18px !important;">Imported
											Intel Feeds</h1>
									</center>
								</div>
								<div class="card-body">
									<table id="stixTable" class="table table-bordered table-hover"
										width="100%">
										<thead>
											<tr>
												<th>STIX ID</th>
												<th>Type</th>
												<th>Name</th>
												<th>Indicator</th>
												<th>Indicator Type</th>
												<th>Source</th>
												<th>Confidence</th>
												<th>Severity</th>
												<th>TLP</th>
												<th>First Seen</th>
												<th>Last Seen</th>

											</tr>
										</thead>
										<tbody></tbody>
									</table>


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
		src="<%=request.getContextPath()%>/static/assets/js/ThreatIntelExchange.js"></script>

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
	<script>
	$(document).ready(function () {

	    function toggleAuthFields() {
	        if ($('#authType').val() !== 'none') {
	            $('#authFieldsContainer').removeClass('hidden');
	        } else {
	            $('#authFieldsContainer').addClass('hidden');
	        }
	    }

	    // Run on page load
	    toggleAuthFields();

	    // Run on change
	    $('#authType').on('change', function () {
	        toggleAuthFields();
	    });
	});

	</script>
	<script>
		$(document).ready(function() {

			// DEFAULT STATE ON PAGE LOAD
			$("#customTaxiiUrl").hide();
			$("#publicTaxiiUrl").show();

			$("#feedType").on("change", function() {

				let type = $(this).val();

				// Reset
				$("#publicTaxiiUrl").hide().val("");
				$("#customTaxiiUrl").hide().val("");

				if (type === "public") {
					$("#publicTaxiiUrl").show();
				} else if (type === "private" || type === "custom") {
					$("#customTaxiiUrl").show();
				} else {
					// If "--Choose Fields--" selected
					$("#customTaxiiUrl").show();
				}
			});

		});
	</script>
</body>
</html>
