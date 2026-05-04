

<html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" name="viewport">

        <title>Print Screen Report</title>
        <link rel="icon" href="<%=request.getContextPath()%>/resources/dist/img/favicon.ico">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css" type="text/css"/>
        <!-- Bootstrap 3.3.7 -->
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap.min.css">
        <!-- Font Awesome -->
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
        <!-- Ionicons -->
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/Ionicons/css/ionicons.min.css">
        <!-- Theme style -->
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/dist/css/AdminLTE.min.css">
        <!-- AdminLTE Skins. Choose a skin from the css/skins
             folder instead of downloading all of them to reduce the load. -->
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/dist/css/skins/_all-skins.min.css">
        <!-- Morris chart -->
        <!-- jvectormap -->
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/jvectormap/jquery-jvectormap.css">
        <!-- bootstrap wysihtml5 - text editor -->
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/plugins/bootstrap-wysihtml5/bootstrap3-wysihtml5.min.css">
        <!-- Date Picker -->
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/css/bootstrap-datetimepicker.min.css">
        <!-- Data Tables -->
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
        <link href="<%=request.getContextPath()%>/resources/css/select2.min.css" rel="stylesheet" type="text/css"/>
        <!-- Data Tables End -->

        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/admincss/font.css">
        <link href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css" rel="stylesheet" type="text/css">
        <!-- Data Tables End -->


        <script type="text/javascript">


        </script>

        <style>
            .multiselect-container {
                width: 100% !important;
                max-height:200px;
                overflow:auto;
            }



            .modal {
                text-align: center;
                padding: 0 !important;
            }

            .modal-dialog {
                display: inline-block;
                text-align: left;
                vertical-align: middle;
            }

            .modal-header, h4, .close {
                background-color: #3c8dbc;
                color: white !important;
                text-align: center;
                font-size: 20px;
                padding: 5px 0px;
            }

            .modal-footer {
                background-color: #f9f9f9;
            }

            .table-hover>tbody>tr:hover>td, .table-hover>tbody>tr:hover>th {
                background-color: #f4f4f5;
                color: #000;
            }




        </style>


    </head>

    <body class="hold-transition skin-blue sidebar-mini">

        <div class="wrapper" style="height: 1100px;overflow: hidden">

            <jsp:include page="../admin/dashboardheader.jsp"></jsp:include>
            <%--<jsp:include page="/Monitoring/monitoringSideBar.jsp"></jsp:include>--%>
            <jsp:include page="/Monitoring/sideBarMonitoringNew.jsp"></jsp:include>


                <div class="content-wrapper" style="height: 800px;overflow: hidden">

                    <br>
                    <div class="container">

                        <div class="row" id="formData">


                            <div class="col-md-3">


                            </div>
                            <div class="col-md-6">

                                <br><br>
                                <div class="panel panel-primary">
                                    <div class="panel-heading"><b>Print Screen Report</b></div>
                                    <div class="panel-body">

                                        <!--<form action="ViewScreenshots" name="myForm" method="post" onSubmit="return Validate2()">-->

                                        <div class="row">
                                            <div class="col-md-12">
                                                <div class="col-md-6">
                                                    <label>From Date</label>
                                                    <div class="input-group date">
                                                        <div class="input-group-addon"><i class="fa fa-calendar"></i></div>
                                                        <input type="text" readonly="true" class="form-control pull-right" autocomplete="off"  name="FromDate" id="FromDate" data-toggle="tooltip" placeholder="Please Select From Date">
                                                    </div>
                                                    <br>
                                                </div>
                                                <div class="col-md-6">
                                                    <label>To Date</label>
                                                    <div class="input-group date">
                                                        <div class="input-group-addon"><i class="fa fa-calendar"></i></div>
                                                        <input type="text" readonly="true" class="form-control pull-right" autocomplete="off" name="ToDate" id="ToDate" data-toggle="tooltip" placeholder="Please Select To Date">
                                                    </div>
                                                    <br>
                                                </div>
                                            </div>

                                        </div>

                                        <div class="row">
                                            <div class="col-md-12">
                                                <div class="col-md-6">
                                                    <label for="branch_name">Branch Name</label>
                                                    <div class="form-group">
                                                        <select class="form-control" tabindex="1" id="branchname" name="branchname" onchange="getDeviceName()" style="height: 34px; width: 100%">
                                                            <option value="">Please Select Branch Name</option>
                                                            <option value="">All</option>
                                                        </select>
                                                    </div>
                                                    <br>
                                                </div>
                                                <input type="hidden" name="devicehidden"  id="devicehidden"/>

                                                <div class="col-md-6">
                                                    <label for="device_ip">PC Name</label>
                                                    <div class="form-group" id="devicename1" style="height: 34px; width: 100%">
                                                        <select class="form-control" tabindex="2" id="devicename" name="devicename" >
                                                            <option value="">Please Select PC Name</option>
                                                        </select>
                                                    </div>
                                                    <br>
                                                </div>
                                            </div>
                                        </div>


                                        <center>
                                            <input type="submit" class="btn btn-primary m-t-10"  id="submit" name="submit" value="Submit">
                                            <input type="reset" class="btn btn-primary m-t-10" onclick="Javascript:resetData();" id="resetbtn" name="reset" value="Reset">
                                        </center>
                                        <!--<input type="reset" class="btn btn-primary m-t-10" onclick="clickMe()"  value="Reset">-->


                                        <!--</form>-->
                                    </div>
                                </div>
                            </div>

                            <div class="col-md-3"></div>
                        </div>

                        <!--ViewScreenshotSuccess-->
                        
                        
                        <div style="display: none;" id="result">
                            
                            
<!--                            <div class="box-header with-border" style="height:49px;width:1087px;background-color:#337ab7">
                                <h3 class="box-title"><b><font style="font-size:20px;color:white">View Screenshot</font></b> <button class="btn btn-primary fa fa-backward" style="margin-left: 1031px;background-color:#337ab7;margin-top: -21px;"  id="backbtn" name="backbtn"  onclick="window.location.href = '<%=request.getContextPath()%>/ATM/ViewScreenshort.jsp'"></button></h3>

                        </div>-->


                        <div class="box" style="width: 95%;margin-left: 7px;margin-top: 20px">
                     <div class="box-header with-border" style="height:49px;width:1083px;background-color:#337ab7">
                            <h3 class="box-title"><b><font style="font-size:20px;color:white">Print Screen Report</font></b>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <b><font style="color:white">From Date:&nbsp;<span id="fromdate11"></span></font></b>&nbsp;&nbsp;
                                <b><font style="color:white">To Date:&nbsp;<span id="todate11"></span></font></b>
                                <button class="btn btn-primary fa fa-backward" style="margin-left:1014px;background-color:#337ab7;margin-top:-22px;"  id="backbtn" name="backbtn"  onclick="window.location.href = '<%=request.getContextPath()%>/ATM/ViewScreenshort.jsp'"></button></h3>
                        </div>

                            <div class="box-body">
                                <div id="eeee">

                                    <table class="table table-striped" id="Listing">
                                        <thead>
                                            <tr>
                                                <th>Sr No</th>
                                                <th>Branch Name</th>
                                                <th>Device Name</th>
                                                <th>File Name</th>
                                                <th>User Name</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                        </tbody>
                                    </table>
                                </div>
                                <div id="loading"><center><img  src="../resources/img/LOGO-01.gif" alt="" height="50px"/></center></div>                           
                            </div>
                        </div>

                        <div id="imageDiv"></div>

                    </div>
                </div>
            </div>

            <!-- jQuery UI 1.11.4 -->
            <script src="<%=request.getContextPath()%>/resources/bowercomponents/jquery/dist/jquery.min.js"></script>
            <!-- jQuery UI 1.11.4 -->
            <script src="<%=request.getContextPath()%>/resources/bowercomponents/jquery-ui/jquery-ui.min.js"></script>
            <!-- Resolve conflict in jQuery UI tooltip with Bootstrap tooltip -->

            <!-- daterangepicker -->
            <script src="<%=request.getContextPath()%>/resources/bowercomponents/moment/min/moment.min.js"></script>
            <script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>

            <script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>
            <script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>
            <!-- datepicker -->
            <script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>

            <script>
                                    $.widget.bridge('uibutton', $.ui.button);
            </script>
            <!-- Bootstrap 3.3.7 -->
            <script src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap.min.js"></script>
            <script type="text/javascript" src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
            <!-- AdminLTE App -->
            <script src="<%=request.getContextPath()%>/resources/dist/js/adminlte.min.js"></script>
            <!-- AdminLTE dashboard demo (This is only for demo purposes) -->
    <!--        <script src="<%=request.getContextPath()%>/resources/dist/js/pages/dashboard.js"></script>-->

        <!--<script src="<%=request.getContextPath()%>/resources/js/admin/DeviceAccessReport.js"></script>-->
<!--        <script src="<%=request.getContextPath()%>/resources/js/admin/blacklistdata.js"></script>-->
            <!-- Data Tables -->

            <script src="<%=request.getContextPath()%>/resources/Listing/jquery.dataTables.min.js"></script>
            <script src="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.js"></script>
            <script src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
            <script src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>
            <script src="<%=request.getContextPath()%>/resources/Listing/jszip.min.js"></script>
            <script src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min.js"></script>
            <script src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
            <script src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
            <script src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
            <script src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
            <!-- Data Tables End -->
            <script src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
            <script src="<%=request.getContextPath()%>/resources/js/admin/managenewtab.js"></script>
            <!--<script src="<%=request.getContextPath()%>/ATM/js/Whitelist/Managewlreportdata.js"></script>-->

            <script src="<%=request.getContextPath()%>/resources/js/custom/viewscreenshort.js"></script>

            <script>
                                $(function() {
                                    //from Date picker
                                    $('#FromDate').datetimepicker({
                                        autoclose: true,
                                        format: 'yyyy-mm-dd hh:ii:ss',
                                        todayHighlight: !0
                                    }).on('change', function() {
                                        callToolTip59('FromDate', 'hide');
                                    });

                                    // to Date picker 
                                    $('#ToDate').datetimepicker({
                                        autoclose: true,
                                        format: 'yyyy-mm-dd hh:ii:ss',
                                        todayHighlight: !0
                                    }).on('change', function() {
                                        callToolTip59('ToDate', 'hide');
                                    });

                                })

            </script>

            <jsp:include page="../admin/controlsidebar.jsp"></jsp:include>

        </div>

    </body>


</html>




