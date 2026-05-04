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
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css" type="text/css"/>
 

  <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<!-- timepicker -->
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap-timepicker.min.css">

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
.card-header:first-child {

     border-bottom: 2px solid #6c757d; 
 
 } 
.swal2-icon.swal2-success::after, .swal2-icon.swal2-success::before,.swal2-icon.swal2-success .fix  {
background:#191c24;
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
margin-top:10%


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
color:#000000;
}
.swal2-modal .swal2-content {
color:#000000;
}
.card-title {

    float: none !important;
   text-align: center !important;
   
   color: #fff !important;

/*     margin-bottom: 8% !important; */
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
<body onload="happycode() ;">
	<div class="container-scroller">
		<!-- partial:partials/_sidebar.jsp -->
		<jsp:include page="/WEB-INF/views/slidebar.jsp" />
		<!-- partial -->
		<div class="container-fluid page-body-wrapper">
		<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />

			<!-- partial -->
			<div class="main-panel">
				<div class="content-wrapper">
			
            <div class="row">
              <div class="col-md-6 " style="left: 30%; width: 100%">
                <div class="card" >
                  <div class="card-body">
<!--                     <h4 class="card-title">Add Action</h4> -->
                    			<div class="box-header with-border"
										style="height: 34px; background-color: #337AB7; width: 100%;">
										<Center>
											<h3 class="box-title" style="margin-left: 3%">
												<b style="font-size: 14px; color: white;">Add Action
												</b>
											</h3>
										</Center>
									</div>
									<br>
                 <div class="row">
                                    <div class="col-md-6">
                                        <div style="margin-left: 6%">
                                            <label for="rulenameupdate">Action Name</label>
                                            <input type="text" id="actionmame" tabindex="1" style="width: 94%;color: #6c7293; background-color: #2A3038;height:36px;" name="actionmame" class="form-control" placeholder="Enter Rule Name" tabindex="2">
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <label for="sevieritytype" style="margin-left: 1%" >Action Type</label>
                                        <!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
                                        <div id="sourceSevierity" style="width: 90%;color: #6c7293; background-color: #2A3038;height:36px;">
                                            <select id="actiontype" name="actiontype" class="form-control" style="color: #6c7293; background-color: #2A3038;width: 88%; height: 38px ;margin-left: 1%" data-toogle="tooltip"  onchange="getDeviceType(this.value);">
                                                <option value="-1">Please Action Type </option>
                                                <option value="firewall">Firewall Action</option>
                                                <option value="router">Router Action</option>
                                                <option value="server">Windows Server Action</option>
                                                <option value="linux">Linux Device Action</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <br>
                                <div class="row">
                                    <div class="col-md-6">
                                        <label for="sevieritytype" style="margin-left: 6%" >Device Type</label>
                                        <!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
                                        <div id="sourceSevierity" style="width: 90%;color: #6c7293; background-color: #2A3038;height:36px;margin-left: 6%">
                                            <select id="devicetype" name="devicetype" class="form-control" style="width: 88%; height: 36px ;margin-left: 6%" data-toogle="tooltip"  onchange="getEventSource(this.value);">
                                                <option value="-1">Please Select Device Type </option>

                                            </select>
                                        </div>
                                    </div> 
                                    <div class="col-md-6">
                                        <div style="margin-left: 1%">
                                            <label for="sourcetype" >Event Source</label>
                                            <div class="form-group" id="Setsourcetype"  style="width: 90%; height: 36px ;color: #6c7293; background-color: #2A3038">
                                                <div id="source">
                                                
                                                    <select id="setsource" tabindex="2" class="form-control"  data-toogle="tooltip" name="setsource" multiple="multiple" >
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                    </div>


                                </div>
                                <div id="ciscofirewalldiv" style="display: none">
                                    <jsp:include page="/WEB-INF/views/CiscoFirewallactionpage.jsp"></jsp:include> 
                                    </div>
                                     <div id="windoesserverdiv" style="display: none">
                                    <jsp:include page="/WEB-INF/views/WindowsServerAction.jsp"></jsp:include> 
                                    </div>
                                    <br>
                                    <div class="row">
                                        <div class="col-md-6" >

                                            <div id="actionradio" style="margin-left: 8%">
                                                <label for="ruleaction1">Activity</label>
                                                <br>
                                                <input type="radio" id="ruleaction" name="ruleaction"  value="enable" tabindex="5" onclick="show_alert('false');" checked="checked"> Enable
                                                &nbsp; &nbsp;
                                                <input type="radio" id="ruleaction" name="ruleaction" value="disable" tabindex="6" onclick="show_alert('false');"> Disable
                                            </div>
                                        </div>
                                    </div><br>
                                    <div class="row" style="margin-left:190px;">
                                        <br>
                                        <center>
                                            <input type="button" class="btn btn-primary m-t-10" id="addaction" name="addaction" value="Submit" tabindex="9">&nbsp;
                                            <input type="reset" class="btn btn-primary m-t-10" id="setrulereset" name="setrulereset" value="Reset" tabindex="10">
                                        </center>
                                    </div>
                                    <br>
                                </div>
                            </div>  <br>
                            <div class="col-md-2"></div>
                        
                    </div>
                                
                      
                  </div>
                </div>
              
                 
          
			
				<!-- content-wrapper ends -->
				<!-- partial:partials/_footer.jsp -->
			<div>
			<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
			</div>
				<!-- partial -->
		
			<!-- main-panel ends -->
		
		<!-- page-body-wrapper ends -->
	</div>
</div>
	</div>	
			
	
	
	<script
		src="<%=request.getContextPath()%>/static/assets/js/addaction.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>
	
<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>
	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->

	<!-- endinject -->
	<!-- Plugin js for this page -->
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	
	<!-- End plugin js for this page -->
	<!-- inject:js -->
	<script src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js">
	</script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script>
		<script src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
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
    <script type="text/javascript" src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
<!-- timepicker -->
 <script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap-timepicker.js"></script>
<script type="text/javascript">
		window.onload = function() {
			var html = '<font style="font-size: 13px"> Admin Panel</font>';
			 document.getElementById("b1").innerHTML = html;
 		}
		
 		</script> 


</body>
</html>