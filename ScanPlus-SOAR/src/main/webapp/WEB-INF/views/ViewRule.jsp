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
<title>ScanPlus-SIEM</title>
<!-- plugins:css -- <style type="text/css"> 
<!-- </style> -->
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css"
	rel="stylesheet" type="text/css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.png" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
	<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<!-- inject:css -->
<script language="javascript" type="text/javascript">
	window.location.hash = "no-back-button";
	window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
	window.onhashchange = function() {
		window.location.hash = "no-back-button";
	}
</script>
<style type="text/css">
.sweet-warning{ 
 margin-left:-35% !important; 
 background-color:rgb(48, 133, 214) !important;
} 
.sweet-cancel
{
/* margin-left:45% !important; */
 margin-top:-13% !important; 
 margin-left: 45% !important;

background-color:rgb(48, 133, 214) !important;
}
.card-header:first-child {

     border-bottom: 2px solid #6c757d; 
 
 } 
.swal2-icon.swal2-success::after, .swal2-icon.swal2-success::before,.swal2-icon.swal2-success .fix  {
background:#191c24;
}
label:not(.form-check-label):not(.custom-file-label) {
	font-size: 0.75rem !important;
}
.form-control
{
	font-size: 0.75rem !important;
}
.form-group {
	font-size: 0.78rem !important;
}
.modal-body{
font-size: 0.80rem !important;
}
.dark-mode .custom-file-label, .dark-mode .custom-file-label::after, .dark-mode .form-control:not(.form-control-navbar):not(.form-control-sidebar):not(.is-invalid):not(:focus) {
    /* border-color: #6c757d; */
    border: 1px solid #6c757d;
}
.dataTables_wrapper .dataTable thead th{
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
	background-color:#454d55;
}

.dataTables_scrollBody::-webkit-scrollbar-thumb {
	border-radius: 10px;
	-webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, .3);
	background-color: #63676b;
}
.swal2-icon.swal2-success .placeholder {

    border: 6px solid green;
    }
h2.swal2-modal .swal2-title {
color:#000000;

}
.swal2-modal .swal2-content {
color:#000000;

}
.swal2-modal {
border:2px solid gray;
margin-left:48%;
margin-top:10%;
  overflow-x: hidden;
    overflow-y: hidden;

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
<style type="text/css">
/* .box::-webkit-scrollbar-track */
/* { */
/* 	-webkit-box-shadow: inset 0 0 6px rgba(0,0,0,0.3); */
/* 	border-radius: 10px; */
/* 	background-color: #191c24; */
/* } */

/* .box::-webkit-scrollbar */
/* { */
/* 	width: 12px; */
/* 	background-color: #191c24; */
/* } */

/* .box::-webkit-scrollbar-thumb */
/* { */
/* 	border-radius: 10px; */
/* 	-webkit-box-shadow: inset 0 0 6px rgba(0,0,0,.3); */
/* 	background-color:#2A3038; */
/* } */
</style>
<!-- endinject -->
<style type="text/css">

</style>
<!-- Layout styles -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<!-- End layout styles -->
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
</head>
<body class="dark-mode">
<div class="nirvana-content-bg-color  container-scroller" style="margin-bottom: -20px">
		<!-- partial:partials/_sidebar.jsp -->
<jsp:include page="/WEB-INF/views/sidebar1.jsp" />
		<!-- partial -->
		<div class="nirvana-content-bg-color container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper" style="margin-left:10%">

					<div class="row">

                    <div class="col-md-10">
                                                                                         
                           <div class="nirvana-card-color card">
						
							<div class="card-header">
									<center>
										<span class="nirvana-summary-title" style="color: #e97531;">View Rule</span>
									</center>
								</div>
								                                            
								<div class="card-body">
                            
                                <div>
                                    <table class="table table-bordered table-striped" id="allrulestable" >

                                        <thead>
                                            <tr>

                                                           <th>SR NO</th>
                                                        <th>Rule Name</th>
                                                        <th>VIEW</th>
                                                        <th>Delete</th>
                                                        
                                            </tr>
                                        </thead>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

           <div class="modal fade" id="modal-viewRule">
                        <div class="modal-dialog modal-lg">
                            <div class="modal-content" style="width:100%; align-content: center">
                              <div class="modal-header" style="background-color: #337AB7;">
										<button type="button" class="close" data-dismiss="modal"
											aria-label="Close"
											style="margin-right: -58%; ">
											<span aria-hidden="true">&times;</span>
										</button>
										<h4 class="modal-title" id="myLargeModalLabel"
											style="margin-right: 50%">View Rule</h4>

									</div>
                                <div class="modal-body" style="overflow-y:auto;">
                                    <!--<div class="panel panel-primary">-->
                                    <!--<div class="panel-heading"><b>Add Device</b></div>-->
                                    <table class="table table1 table-striped form-group" >

                                        <tr>

                                            <td><b>Rule Name :</b> <span id="rulevalue"></span></td>
                                            <td><b>Event  Source : </b><span id="device_source"></span></td>


                                        </tr>
                                        <tr>

                                            <td><b>Source IP :</b> <span id="srcip"></span></td>
                                            <td><b>Source Port : </b><span id="srcport"></span></td>

                                        </tr>
                                        <tr></tr>
                                        <tr></tr>
<!--                                         <tr> -->

<!--                                             <td><b>Destination IP : </b><span id="destIP"></span></td> -->
<!--                                             <td><b>Destination Port :</b><span id="destport"></span></td> -->
<!--                                         </tr> -->
<!--                                         <tr> </tr> -->
<!--                                         <tr></tr> -->
                                        <tr></tr>
                                        <tr>


                                            <td><b> Event : </b><span id="event"></span></td>
                                            <td><b> Event Type : </b><span id="eventtype"></span></td>

                                        </tr>
                                        <tr> </tr>
                                        <tr></tr>
                                        <tr></tr>
                                        <tr>
                                            <td><b>Count:</b> <span id="count"></span></td>
                                            <td><b>Action Name :</b><span id="action_name"></span></td>


                                        </tr>
                                        <tr> </tr>
                                        <tr></tr>
                                        <tr></tr>
                                        <tr>
                                            <td><b>Interval Time From :</b> <span id="interval_time_from"></span></td>
                                            <td><b>Interval Time To:</b><span id="interval_time_to"></span></td>


                                        </tr>
                                        <tr>



                                        </tr>
                                        <tr>
                                            <td><b>Period :</b> <span id="hours"></span>: <span id="minutes"></span></td>
                                        </tr>
                                        <tr></tr>
                                       
                                    </table>


                                    <br>
                                </div>
                            </div>  
                        </div>  

                    </div>
        </div>
<!--    <div> -->
<%-- 					<jsp:include page="/WEB-INF/views/controlsidebar.jsp" /> --%>
<!-- 				</div> -->
				</div>
      
<!--   
				 </div>
				<!-- content-wrapper ends -->
				<!-- partial:<%=request.getContextPath()%>/partials/_footer.jsp -->
				
				<!-- partial -->
			</div>
			<!-- main-panel ends -->
		</div>
		<!-- page-body-wrapper ends -->
<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	<!-- container-scroller -->

	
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

	<script src="<%=request.getContextPath()%>/static/assets/js/viewRule.js"></script>

<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	
	<script
	src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
<script type="text/javascript">
		window.onload = function() {
			var html = '<font style="font-size: 13px"> Admin Panel</font>';
			 document.getElementById("b1").innerHTML = html;
		}
		
		</script>

</body>
</html>