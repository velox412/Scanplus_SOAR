<%@ page contentType="text/html; charset=UTF-8"%>
<!DOCTYPE html>
<html lang="en">
    <head>
        <!-- Required meta tags -->
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
        <title>ScanPlus-SIEM</title>
        <!-- plugins:css -->
        <link rel="stylesheet" href="<%=request.getContextPath()%>/assets/vendors/mdi/css/materialdesignicons.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/assets/vendors/css/vendor.bundle.base.css">
        <!-- endinject -->
        <!-- Plugin css for this page -->
        <link rel="stylesheet" href="<%=request.getContextPath()%>/assets/vendors/jvectormap/jquery-jvectormap.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/assets/vendors/flag-icon-css/css/flag-icon.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/assets/vendors/owl-carousel-2/owl.carousel.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/assets/vendors/owl-carousel-2/owl.theme.default.min.css">
        <!-- End plugin css for this page -->
        <!-- inject:css -->
        <!-- endinject -->
        <!-- Layout styles -->
        <link rel="stylesheet" href="<%=request.getContextPath()%>/assets/css/style.css">
        <!-- End layout styles -->
        <link rel="shortcut icon" href="<%=request.getContextPath()%>/assets/images/favicon.png" />
        <script src="<%=request.getContextPath()%>/assets/js/fontawesomenew.js"></script>
    </head>

    <style>




        .highcharts-figure, .highcharts-data-table table {
            min-width: 50%; 
            max-width: 100%;
            background-color:#191c24;
            /*  margin: 1em auto;*/
        }

        .highcharts-data-table table {
            font-family: Verdana, sans-serif;
            border-collapse: collapse;
            border: 1px solid #EBEBEB;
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
        .highcharts-data-table td, .highcharts-data-table th, .highcharts-data-table caption {
            padding: 0.5em;
        }
        .highcharts-data-table thead tr, .highcharts-data-table tr:nth-child(even) {
            background: #f8f8f8;
        }
        .highcharts-data-table tr:hover {
            background: #f1f7ff;
        }










    </style>
    <body>
        <div class="container-scroller">
            <!-- partial:partials/_sidebar.html -->
            <jsp:include page="/partials/_sidebar.jsp"></jsp:include>

                <!-- partial -->
                <div class="container-fluid page-body-wrapper">
                    <!-- partial:partials/_navbar.html -->
                <jsp:include page="/partials/_navbar.jsp"></jsp:include>
                    <!-- partial -->
                    <div class="main-panel">
                        <div class="content-wrapper">

                            <div class="row">
                                <div class="col-xl-3 col-sm-6 grid-margin stretch-card">
                                    <div class="card" style="cursor: pointer;" onclick="AllEventSummary()">
                                        <div class="card-body">
                                            <div class="row">
                                                <div class="col-9">
                                                    <div class="d-flex align-items-center align-self-start">
                                                        <h3 class="mb-0" id="currentsummary"></h3>
                                                        <p class="text-success ml-2 mb-0 font-weight-medium"></p>
                                                    </div>
                                                </div>

                                            </div>
                                            <h6 class="text-success font-weight-normal">Total Events</h6>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-xl-3 col-sm-6 grid-margin stretch-card">
                                    <div class="card" style="cursor: pointer;" onclick="getthreateventdetails()">
                                        <div class="card-body">
                                            <div class="row">
                                                <div class="col-9">
                                                    <div class="d-flex align-items-center align-self-start">
                                                        <h3 class="mb-0" id="threateventcount"></h3>
                                                        <p class="text-success ml-2 mb-0 font-weight-medium"></p>
                                                    </div>
                                                </div>

                                            </div>
                                            <h6 class="text-danger font-weight-normal">Threats Identified</h6>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-xl-3 col-sm-6 grid-margin stretch-card">
                                    <div class="card">
                                        <div class="card-body">
                                            <div class="row">
                                                <div class="col-9">
                                                    <div class="d-flex align-items-center align-self-start">
                                                        <h3 class="mb-0">12</h3>
                                                        <p class="text-danger ml-2 mb-0 font-weight-medium">kps</p>
                                                    </div>
                                                </div>

                                            </div>
                                            <h6 class="text-muted font-weight-normal">Event Rate</h6>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-xl-3 col-sm-6 grid-margin stretch-card">
                                    <div class="card">
                                        <div class="card-body">
                                            <div class="row">
                                                <div class="col-9">
                                                    <div class="d-flex align-items-center align-self-start">
                                                        <h3 class="mb-0">10</h3>
                                                        <p class="text-success ml-2 mb-0 font-weight-medium">kps</p>
                                                    </div>
                                                </div>

                                            </div>
                                            <h6 class="text-muted font-weight-normal">Expense current</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>






                            <div class="row">
                                <div class="col-md-3 grid-margin stretch-card">
                                    <div class="card">
                                        <div class="card-body">
                                         
                                            <!--                    <canvas id="transaction-history" class="transaction-chart"></canvas>-->
                                            <div id="chartloadingUSB1">
                                                <i class="fa fa-spinner fa-spin" style="font-size:24px"></i>Loading...</div>
                                            <figure class="highcharts-figure">
                                                <div class="" class id="usbContainer1" style="height: 205px;" ></div>
                                            </figure>


                                            <table style="width:300px;height:60%;">
                                                <tbody>


                                                    <tr>
                                                        <td onclick="getPieList2('emergency')">
                                                            <span ><i class="fa fa-square" style="font-size:11px;color:rgb(255, 73, 112)"></i></span>&nbsp;&nbsp;<b style="font-size:11px;">Total Attempt : </b><b ><span id="t1" style="font-size:11px;font-weight: bold" style="color:#9CCBL9" ></span> </b>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('alert')">
                                                            <span><i class="fa fa-square" style="font-size:11px;color:#00FF33"></i></span>&nbsp;&nbsp;<b style="font-size:11px;">Login Success : </b><b ><span id="t2"  style="font-size:11px;font-weight: bold" style="color:#FFAA00"></span> </b>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            <span><i class="fa fa-square" style="font-size:11px;color:#FF030D"></i></span>&nbsp;&nbsp;<b style="font-size:11px;">Login Failed : </b><b ><span id="t3"  style="font-size:11px;font-weight: bold" style="color:#FFC264"></span> </b>
                                                        </td>  
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                        </td>  
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                        </td>  
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                        </td>  
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                        </td>  
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                        </td>  
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                        </td>  
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                        </td>  
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;

                                                        </td>  
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                        </td>  
                                                    </tr>
                                                </tbody>
                                            </table>







                                        </div></div>
                                </div>




                                <div class="col-md-3 grid-margin stretch-card">

                                    <div class="card">
                                        <div class="card-body">
                                          
                                            <div id="NewUserPieChartSpinner"><i class="fa fa-spinner fa-spin" style="font-size:24px"></i>Loading...</div>
                                            <figure class="highcharts-figure" >
                                                <div class="chart" class id="NewUserPieChart" style="height: 200px;" ></div>
                                            </figure>


                                            <table>
                                                <tbody>

                                                    <tr>
                                                        <td onclick="getPieList2('emergency')">
                                                            <span ><i id="newuser1"  class="fa fa-square" style="font-size:11px;color:#FF0000;visibility:hidden"></i></span>&nbsp;&nbsp;<b ></b><b ><span id="newuser11"   style="font-size:11px;font-weight: bold"></span> </b>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('alert')">
                                                            <span><i  id="newuser2" class="fa fa-square" style="font-size:11px;color:#008000;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="newuser22"  style="font-size:11px;font-weight: bold"></span> </b>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            <span><i id="newuser3" class="fa fa-square" style="font-size:11px;color:#0000FF;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="newuser33" style="font-size:11px;font-weight: bold"></span> </b>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            <span><i id="newuser4" class="fa fa-square" style="font-size:11px;color:#FFA500;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="newuser44" style="font-size:11px;font-weight: bold"></span> </b>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            <span><i id="newuser5" class="fa fa-square" style="font-size:11px;color:#7F00FF;visibility:hidden" style="color:"></i></span>&nbsp;&nbsp;<b></b><b ><span id="newuser55" style="font-size:11px;font-weight: bold"></span> </b>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            <span><i id="" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:11px;font-weight: bold"></span> </b>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            <span><i id="" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:11px;font-weight: bold"></span> </b>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            <span><i id="" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:11px;font-weight: bold"></span> </b>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            <span><i id="" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:11px;font-weight: bold"></span> </b>
                                                        </td>

                                                    </tr>
                                                    <tr>
                                                        <td onclick="getPieList2('critical')">
                                                            <span><i id="" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:11px;font-weight: bold"></span> </b>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                                                    </tr> 
                                                    <tr>
                                                        <td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                                                    </tr> 

                                                </tbody>
                                            </table>

                                        </div></div>


                                </div>


                                <div class="col-md-3 grid-margin stretch-card">

                                    <div class="card">
                                        <div class="card-body">
                                   


                                            <div id="TargetNameSpinner"><i class="fa fa-spinner fa-spin" style="font-size:24px"></i>Loading...</div>
                                            <figure class="highcharts-figure">
                                                <div class="chart" class id="TopUSERchart" style="height: 200px;" ></div>
                                            </figure>


                                            <table >
                                                <tbody>


                                                <td onclick="getPieList2('emergency')">

                                                    <span ><i id="topuser1"  class="fa fa-square" style="font-size:11px;color:none;visibility:hidden;"  style="font-size:65px;"></i></span  >&nbsp;&nbsp;<b ></b><b ><span id="topsrc1" style="font-size:11px;font-weight: bold"></span> </b>

                                                </td>
                                                </tr>
                                                <tr>

                                                    <td onclick="getPieList2('alert')">
                                                        <span><i  id="topuser2" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topsrc2" style="font-size:11px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>

                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topuser3" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topsrc3" style="font-size:11px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>

                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topuser4" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topsrc4" style="font-size:11px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>

                                                <tr>

                                                    <td onclick="getPieList2('critical')">
                                                        <span><i  id="topuser5" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topsrc5" style="font-size:11px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>

                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topuser6" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topsrc6" style="font-size:11px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>

                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topuser7" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topsrc7"style="font-size:11px;font-weight: bold" ></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>

                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topuser8" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topsrc8" style="font-size:11px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>

                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topuser9" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topsrc9" style="font-size:11px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>

                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topuser10" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topsrc10" style="font-size:11px;font-weight: bold;"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>

                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:11px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>  <tr>

                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:11px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>  
                                                </tbody>
                                            </table>



                                        </div></div>


                                </div>


                                <div class="col-md-3 grid-margin stretch-card">

                                    <!--                <div class="card">
                                                      <div class="card-body">
                                                        <h4 class="card-title">Bar chart</h4>
                                                        <canvas id="barChart" style="height:230px"></canvas>
                                                      </div>
                                                    </div>-->
                                    <div class="card">
                                        <div class="card-body">
                                 
                                            <figure class="highcharts-figure">
                                                <div class="chart" class id="sourceIPPieChart" style="height: 200px;" ></div>
                                            </figure>



                                            <table >
                                                <tbody>


                                                    <tr>

                                                        <td onclick="getPieList2('emergency')">

                                                            <span ><i id="source1"  class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b ></b><b ><span id="src1" style="font-size:11px;font-weight: bold" ></span> </b>

                                                        </td>
                                                    </tr>

                                                    <tr>

                                                        <td onclick="getPieList2('alert')">
                                                            <span><i  id="source2" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="src2"  style="font-size:11px;font-weight: bold" ></span> </b>
                                                        </td>
                                                    </tr>
                                                    <tr>

                                                        <td onclick="getPieList2('critical')">
                                                            <span><i id="source3" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="src3" style="font-size:11px;font-weight: bold"></span> </b>
                                                        </td>
                                                    </tr>

                                                    <tr>

                                                        <td onclick="getPieList2('critical')">
                                                            <span><i id="source4" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="src4"  style="font-size:11px;font-weight: bold"></span> </b>
                                                        </td>
                                                    </tr>

                                                    <tr>

                                                        <td onclick="getPieList2('critical')">
                                                            <span><i  id="source5" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="src5" style="font-size:11px;font-weight: bold" ></span> </b>
                                                        </td>
                                                    </tr>

                                                    <tr>

                                                        <td onclick="getPieList2('critical')">
                                                            <span><i id="source6" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="src6" style="font-size:11px;font-weight: bold" ></span> </b>
                                                        </td>
                                                    </tr>
                                                    <tr>

                                                        <td onclick="getPieList2('critical')">
                                                            <span><i id="source7" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="src7" style="font-size:11px;font-weight: bold"></span> </b>
                                                        </td>
                                                    </tr>

                                                    <tr>

                                                        <td onclick="getPieList2('critical')">
                                                            <span><i id="source8" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="src8" style="font-size:11px;font-weight: bold"></span> </b>
                                                        </td>
                                                    </tr>
                                                    <tr>

                                                        <td onclick="getPieList2('critical')">
                                                            <span><i id="source9" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="src9"  style="font-size:11px;font-weight: bold"></span> </b>
                                                        </td>
                                                    </tr>

                                                    <tr>

                                                        <td onclick="getPieList2('critical')">
                                                            <span><i id="source10" class="fa fa-square" style="font-size:11px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="src10" style="font-size:11px;font-weight: bold"></span> </b>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                                                    </tr> 
                                                    <tr>
                                                        <td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                                                    </tr>
                                                </tbody>
                                            </table>





                                        </div></div>


                                </div>



                                <!-- end 1 row-->





                            </div>
                            
                            
                            
                            <div class="row">
                                <div class="col-md-3 grid-margin stretch-card">
                                    <div class="card">
                                        <div class="card-body">
                                         <div id="TargetNameSpinner"><i class="fa fa-spinner fa-spin" style="font-size:24px"></i>Loading...</div>
                                        <figure class="highcharts-figure">
                                            <div class="chart" class id="TargetNamePieChart" style="height: 200px;" ></div>
                                        </figure>
                                         
                                         <table >
                                            <tbody>
                                                
                                                
                                                
                                                <tr>
                                                   
                                                    <td onclick="getPieList2('emergency')">

                                                        <span ><i id="topip11"  class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b ></b><b ><span id="topipl11" style="font-size:13px;font-weight: bold"></span> </b>

                                                    </td>  
                                                </tr>  
                                                <tr>
                                                  
                                                    <td onclick="getPieList2('alert')">
                                                        <span><i  id="topip21" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl21" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip31" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl31" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                    </tr>  
                                                <tr>
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip41" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl41" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>

                                                <tr>
                                                 
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i  id="topip51" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl51" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                              </tr>  
                                                <tr>
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip61" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl61" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>
                                                   
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip71" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl71" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                   </tr>  
                                                <tr>
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip81" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl81" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>
                                                   
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip91" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl91" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                     </tr>
                                                <tr>
                                                  
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip101" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl101" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                  
                                                 <tr>
                                                  
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                
                                                
                                                
                                                
                                                
                                                  
                                                 <tr>
                                                  
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                         
                                        </div>
                                        </div>
                                    </div>
                                
                                <div class="col-md-3 grid-margin stretch-card">
                                    <div class="card">
                                        <div class="card-body">
                                          <div id="TargetNameSpinner2"><i class="fa fa-spinner fa-spin" style="font-size:24px"></i>Loading...</div>
                                        <figure class="highcharts-figure">
                                            <div class="chart" class id="TargetNamePieChart2" style="height: 200px;" ></div>
                                        </figure>
                                          <table>
                                            <tbody>
                                                  
                                                <tr>
                                                   
                                                    <td onclick="getPieList2('emergency')">

                                                        <span ><i id="topip112"  class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b ></b><b ><span id="topipl112" style="font-size:13px;font-weight: bold"></span> </b>

                                                    </td>
                                                    </tr>
                                                <tr>
                                                    
                                                    <td onclick="getPieList2('alert')">
                                                        <span><i  id="topip212" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl212" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>
                                                   
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip312" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl312" style="font-size:13px;font-weight: bold" ></span> </b>
                                                    </td>
                                                    </tr>
                                                <tr>
                                                   
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip412" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl412" style="font-size:13px;font-weight: bold" ></span> </b>
                                                    </td>
                                                </tr>

                                                <tr>
                                                    
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i  id="topip512" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl512" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                    
                                                    </tr>
                                                <tr>
                                                   
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip612" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl612" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>
                                                   
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip712" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl712" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                    </tr>
                                                <tr>
                                                  
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip812" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl812" style="font-size:13px;font-weight: bold" ></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>
                                                   
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip912" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl912" style="font-size:13px;font-weight: bold" ></span> </b>
                                                    </td>
                                                    </tr>
                                                <tr>
                                                   
                                                    <td onclick="getPieList2('critical')">
                                                      <span><i id="topip1012" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl1012" style="font-size:13px;font-weight: bold"></span> </b>  
                                                    </td>
                                                </tr>
                                                
                                                 <tr>
                                                  
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr> <tr>
                                                  
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr> <tr>
                                                  
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                          
                                            
                                            
                                            
                                            
                                            
                                        </div>
                                        </div>
                                    </div>
                                
                                <div class="col-md-3 grid-margin stretch-card">
                                    <div class="card">
                                        <div class="card-body">
                                         <div id="SourceIpSpinner"><i class="fa fa-spinner fa-spin" style="font-size:24px"></i>Loading...</div>
                                        <figure class="highcharts-figure">
                                            <div class="chart" class id="patchIPPieChart" style="height: 200px;" ></div>
                                        </figure>
                                         
                                         <table style="width:auto;">
                                            <tbody>
                                                 
                                                <tr>
                                                   
                                                    <td onclick="getPieList2('emergency')">

                                                        <span ><i id="topip1"  class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b ></b><b ><span id="topipl1" style="font-size:13px;font-weight: bold"></span> </b>

                                                    </td>
                                                  </tr>
                                                <tr>
                                                    <td onclick="getPieList2('alert')">
                                                        <span><i  id="topip2" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl2" style="font-size:13px;font-weight: bold" ></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip3" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl3"style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                    </tr>
                                                <tr>
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip4" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl4" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>

                                                <tr>
                                                   
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i  id="topip5" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl5" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                 </tr>
                                                <tr>
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip6" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl6" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>
                                                   
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip7" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl7" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                    </tr>
                                                <tr>
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip8" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl8" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip9" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl9" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                    </tr>
                                                <tr>
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip10" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl10" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>
                                                  
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr><tr>
                                                  
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr><tr>
                                                  
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                            
                                            
                                            
                                            
                                        </div>
                                        </div>
                                    </div>
                                
                                <div class="col-md-3 grid-margin stretch-card">
                                    <div class="card">
                                        <div class="card-body">
                                         <div id="SourceIpSpinner2"><i class="fa fa-spinner fa-spin" style="font-size:24px"></i>Loading...</div>
                                        <figure class="highcharts-figure">
                                            <div class="chart" class id="patchIPPieChart2" style="height: 200px;" ></div>
                                        </figure>
                                         
                                         <table style="width:auto;">
                                            <tbody>
                                                  <tr>
                                                    <td onclick="getPieList2('emergency')">

                                                        <span ><i id="topip12"  class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b ></b><b ><span id="topipl12" style="font-size:13px;font-weight: bold"></span> </b>

                                                    </td>
                                                    
                                                 </tr>
                                                <tr>
                                                    <td onclick="getPieList2('alert')">
                                                        <span><i  id="topip22" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl22" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>
                                                   
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip32" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl32" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                     </tr>
                                                <tr>
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip42" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl42" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>

                                                <tr>
                                                   
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i  id="topip52" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl52" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                      </tr>
                                                <tr>
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip62" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl62" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>
                                                   
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip72" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl72" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                     </tr>
                                                <tr>
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip82" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl82" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip92" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl92" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                     </tr>
                                                <tr>
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="topip102" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="topipl102" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                              
                                                <tr>
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                    </tr>
                                                <tr>
                                                    
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                    </tr>
                                                <tr>
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                            </tbody>
                                        </table>
                                            
                                            
                                            
                                        </div>
                                        </div>
                                    </div>
                                
                                
                                
                                </div>
                            
                            
                            
                            
                            
                            
                            
                            
                            
                            
                            
                            
                            
                            
                            
                            
                            
                            
                            
                            <div class="row ">
                                <div class="col-12 grid-margin">
                                    <div class="card">
                                        <div class="card-body">
                                            <h4 class="card-title">Table Listing</h4>
                                            <div class="table-responsive">
                                                
                                               <div class="row" id ="pichartdatadive" style=" display: none">
                                        <div class="box-header with-border" id="headerID" style="height:49px; width:100%;">

                                        </div>  
                                        <div class="box" >

                                            <div class="box-body">
                                                <div>
                                                    <table class="table" id="windowsAllDetails" style=" word-wrap: break-word;">
                                                        <thead>
                                                            <tr>
                                                                <th >DATE &amp; TIME</th>
                                                                <th >Data Source</th>
                                                                <th >Source IP</th>
                                                                <th >Destination</th>
                                                                <th >User Name</th>
                                                                <th >TYPE</th>
                                                                
                                                                <th>MESSAGE</th>
                                                                <th >Count</th>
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
                            </div>
<!--                            <div class="row">
                                <div class="col-md-6 col-xl-4 grid-margin stretch-card">
                                    <div class="card">
                                        <div class="card-body">
                                            <div class="d-flex flex-row justify-content-between">
                                                <h4 class="card-title">Messages</h4>
                                                <p class="text-muted mb-1 small">View all</p>
                                            </div>
                                            <div class="preview-list">
                                                <div class="preview-item border-bottom">
                                                    <div class="preview-thumbnail">
                                                        <img src="assets/images/faces/face6.jpg" alt="image" class="rounded-circle" />
                                                    </div>
                                                    <div class="preview-item-content d-flex flex-grow">
                                                        <div class="flex-grow">
                                                            <div class="d-flex d-md-block d-xl-flex justify-content-between">
                                                                <h6 class="preview-subject">Leonard</h6>
                                                                <p class="text-muted text-small">5 minutes ago</p>
                                                            </div>
                                                            <p class="text-muted">Well, it seems to be working now.</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="preview-item border-bottom">
                                                    <div class="preview-thumbnail">
                                                        <img src="assets/images/faces/face8.jpg" alt="image" class="rounded-circle" />
                                                    </div>
                                                    <div class="preview-item-content d-flex flex-grow">
                                                        <div class="flex-grow">
                                                            <div class="d-flex d-md-block d-xl-flex justify-content-between">
                                                                <h6 class="preview-subject">Luella Mills</h6>
                                                                <p class="text-muted text-small">10 Minutes Ago</p>
                                                            </div>
                                                            <p class="text-muted">Well, it seems to be working now.</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="preview-item border-bottom">
                                                    <div class="preview-thumbnail">
                                                        <img src="assets/images/faces/face9.jpg" alt="image" class="rounded-circle" />
                                                    </div>
                                                    <div class="preview-item-content d-flex flex-grow">
                                                        <div class="flex-grow">
                                                            <div class="d-flex d-md-block d-xl-flex justify-content-between">
                                                                <h6 class="preview-subject">Ethel Kelly</h6>
                                                                <p class="text-muted text-small">2 Hours Ago</p>
                                                            </div>
                                                            <p class="text-muted">Please review the tickets</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="preview-item border-bottom">
                                                    <div class="preview-thumbnail">
                                                        <img src="assets/images/faces/face11.jpg" alt="image" class="rounded-circle" />
                                                    </div>
                                                    <div class="preview-item-content d-flex flex-grow">
                                                        <div class="flex-grow">
                                                            <div class="d-flex d-md-block d-xl-flex justify-content-between">
                                                                <h6 class="preview-subject">Herman May</h6>
                                                                <p class="text-muted text-small">4 Hours Ago</p>
                                                            </div>
                                                            <p class="text-muted">Thanks a lot. It was easy to fix it .</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-6 col-xl-4 grid-margin stretch-card">
                                    <div class="card">
                                        <div class="card-body">
                                            <h4 class="card-title">Portfolio Slide</h4>
                                            <div class="owl-carousel owl-theme full-width owl-carousel-dash portfolio-carousel" id="owl-carousel-basic">
                                                <div class="item">
                                                    <img src="assets/images/dashboard/Rectangle.jpg" alt="">
                                                </div>
                                                <div class="item">
                                                    <img src="assets/images/dashboard/Img_5.jpg" alt="">
                                                </div>
                                                <div class="item">
                                                    <img src="assets/images/dashboard/img_6.jpg" alt="">
                                                </div>
                                            </div>
                                            <div class="d-flex py-4">
                                                <div class="preview-list w-100">
                                                    <div class="preview-item p-0">
                                                        <div class="preview-thumbnail">
                                                            <img src="assets/images/faces/face12.jpg" class="rounded-circle" alt="">
                                                        </div>
                                                        <div class="preview-item-content d-flex flex-grow">
                                                            <div class="flex-grow">
                                                                <div class="d-flex d-md-block d-xl-flex justify-content-between">
                                                                    <h6 class="preview-subject">CeeCee Bass</h6>
                                                                    <p class="text-muted text-small">4 Hours Ago</p>
                                                                </div>
                                                                <p class="text-muted">Well, it seems to be working now.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <p class="text-muted">Well, it seems to be working now. </p>
                                            <div class="progress progress-md portfolio-progress">
                                                <div class="progress-bar bg-success" role="progressbar" style="width: 50%" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-12 col-xl-4 grid-margin stretch-card">
                                    <div class="card">
                                        <div class="card-body">
                                            <h4 class="card-title">To do list</h4>
                                            <div class="add-items d-flex">
                                                <input type="text" class="form-control todo-list-input" placeholder="enter task..">
                                                <button class="add btn btn-primary todo-list-add-btn">Add</button>
                                            </div>
                                            <div class="list-wrapper">
                                                <ul class="d-flex flex-column-reverse text-white todo-list todo-list-custom">
                                                    <li>
                                                        <div class="form-check form-check-primary">
                                                            <label class="form-check-label">
                                                                <input class="checkbox" type="checkbox"> Create invoice </label>
                                                        </div>
                                                        <i class="remove mdi mdi-close-box"></i>
                                                    </li>
                                                    <li>
                                                        <div class="form-check form-check-primary">
                                                            <label class="form-check-label">
                                                                <input class="checkbox" type="checkbox"> Meeting with Alita </label>
                                                        </div>
                                                        <i class="remove mdi mdi-close-box"></i>
                                                    </li>
                                                    <li class="completed">
                                                        <div class="form-check form-check-primary">
                                                            <label class="form-check-label">
                                                                <input class="checkbox" type="checkbox" checked> Prepare for presentation </label>
                                                        </div>
                                                        <i class="remove mdi mdi-close-box"></i>
                                                    </li>
                                                    <li>
                                                        <div class="form-check form-check-primary">
                                                            <label class="form-check-label">
                                                                <input class="checkbox" type="checkbox"> Plan weekend outing </label>
                                                        </div>
                                                        <i class="remove mdi mdi-close-box"></i>
                                                    </li>
                                                    <li>
                                                        <div class="form-check form-check-primary">
                                                            <label class="form-check-label">
                                                                <input class="checkbox" type="checkbox"> Pick up kids from school </label>
                                                        </div>
                                                        <i class="remove mdi mdi-close-box"></i>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-12">
                                    <div class="card">
                                        <div class="card-body">
                                            <h4 class="card-title">Visitors by Countries</h4>
                                            <div class="row">
                                                <div class="col-md-5">
                                                    <div class="table-responsive">
                                                        <table class="table">
                                                            <tbody>
                                                                <tr>
                                                                    <td>
                                                                        <i class="flag-icon flag-icon-us"></i>
                                                                    </td>
                                                                    <td>USA</td>
                                                                    <td class="text-right"> 1500 </td>
                                                                    <td class="text-right font-weight-medium"> 56.35% </td>
                                                                </tr>
                                                                <tr>
                                                                    <td>
                                                                        <i class="flag-icon flag-icon-de"></i>
                                                                    </td>
                                                                    <td>Germany</td>
                                                                    <td class="text-right"> 800 </td>
                                                                    <td class="text-right font-weight-medium"> 33.25% </td>
                                                                </tr>
                                                                <tr>
                                                                    <td>
                                                                        <i class="flag-icon flag-icon-au"></i>
                                                                    </td>
                                                                    <td>Australia</td>
                                                                    <td class="text-right"> 760 </td>
                                                                    <td class="text-right font-weight-medium"> 15.45% </td>
                                                                </tr>
                                                                <tr>
                                                                    <td>
                                                                        <i class="flag-icon flag-icon-gb"></i>
                                                                    </td>
                                                                    <td>United Kingdom</td>
                                                                    <td class="text-right"> 450 </td>
                                                                    <td class="text-right font-weight-medium"> 25.00% </td>
                                                                </tr>
                                                                <tr>
                                                                    <td>
                                                                        <i class="flag-icon flag-icon-ro"></i>
                                                                    </td>
                                                                    <td>Romania</td>
                                                                    <td class="text-right"> 620 </td>
                                                                    <td class="text-right font-weight-medium"> 10.25% </td>
                                                                </tr>
                                                                <tr>
                                                                    <td>
                                                                        <i class="flag-icon flag-icon-br"></i>
                                                                    </td>
                                                                    <td>Brasil</td>
                                                                    <td class="text-right"> 230 </td>
                                                                    <td class="text-right font-weight-medium"> 75.00% </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                                <div class="col-md-7">
                                                    <div id="audience-map" class="vector-map"></div>
                                                </div>-->
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- content-wrapper ends -->
                        <!-- partial:partials/_footer.html -->
                    <jsp:include page="/partials/_footer.jsp"></jsp:include>
                        <!-- partial -->
                    </div>
                    <!-- main-panel ends -->
                </div>
                <!-- page-body-wrapper ends -->
            </div>
            <!-- container-scroller -->
            <!-- plugins:js -->
            <script src="<%=request.getContextPath()%>/assets/vendors/js/vendor.bundle.base.js"></script>
        <!-- endinject -->
        <!-- Plugin js for this page -->
        <script src="<%=request.getContextPath()%>/assets/vendors/chart.js/Chart.min.js"></script>
        <script src="<%=request.getContextPath()%>/assets/vendors/progressbar.js/progressbar.min.js"></script>
        <script src="<%=request.getContextPath()%>/assets/vendors/jvectormap/jquery-jvectormap.min.js"></script>
        <script src="<%=request.getContextPath()%>/assets/vendors/jvectormap/jquery-jvectormap-world-mill-en.js"></script>
        <script src="<%=request.getContextPath()%>/assets/vendors/owl-carousel-2/owl.carousel.min.js"></script>
        <!-- End plugin js for this page -->
        <!-- inject:js -->
        <script src="<%=request.getContextPath()%>/assets/js/chart.js"></script>
        <script src="<%=request.getContextPath()%>/assets/js/off-canvas.js"></script>
        <script src="<%=request.getContextPath()%>/assets/js/hoverable-collapse.js"></script>
        <script src="<%=request.getContextPath()%>/assets/js/misc.js"></script>
        <script src="<%=request.getContextPath()%>/assets/js/settings.js"></script>
        <script src="<%=request.getContextPath()%>/assets/js/todolist.js"></script>
        <!-- endinject -->
        <!-- Custom js for this page -->
        <script src="<%=request.getContextPath()%>/assets/js/dashboard.js"></script>
        <script src="<%=request.getContextPath()%>/assets/js/indexDashboard.js"></script>

        <script>
                                                            $(function() {
                                                                $.ajax({
                                                                    type: 'POST',
                                                                    url: "checkSession"
                                                                }).done(function(data) {
                                                                    alert(data);
                                                                    if (data === "null") {
                                                                        var l = window.location;
                                                                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                                                                        window.location.href = base_url + "/login.jsp";
                                                                    }
                                                                });

                                                            })
                                                                    ;

        </script>
        <!-- End custom js for this page -->
        <script src="<%=request.getContextPath()%>/resources/highcharts.js"></script>
        <script src="<%=request.getContextPath()%>/resources/highcharts-3d.js"></script>
        <script src="<%=request.getContextPath()%>/resources/js/variable-pie.js"></script>
        <!--            <script src="<%=request.getContextPath()%>/resources/js/exporting.js"></script>
        <script src="<%=request.getContextPath()%>/resources/js/export-data.js"></script>  -->
        <script src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>


        <script type="text/javascript" src="date.js"></script>
        <script src="<%=request.getContextPath()%>/resources/js/Chart.js"></script>
        <!--<script src="<%=request.getContextPath()%>/treecss/jquery.address-1.6.js.js" type="text/javascript"></script>
        <script src="<%=request.getContextPath()%>/treecss/jstree.min.js.js" type="text/javascript"></script>-->
        <!--<script src="<%=request.getContextPath()%>/resources/js/dashboard/NMSInfraDashboard_1.js"></script>-->
        <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/jquery/dist/jquery.min.js"></script>
        <!-- Bootstrap 3.3.7 -->
        <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap.min.js"></script>
        <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/fastclick/lib/fastclick.js"></script>
        <!-- AdminLTE App -->
        <script src="<%=request.getContextPath()%>/resources/dist/js/adminlte.min.js"></script>
        <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/jquery-sparkline/dist/jquery.sparkline.min.js"></script>

        <script
        src="<%=request.getContextPath()%>/resources/plugins/jvectormap/jquery-jvectormap-1.2.2.min.js"></script>
        <script
        src="<%=request.getContextPath()%>/resources/plugins/jvectormap/jquery-jvectormap-world-mill-en.js"></script>
        <!-- SlimScroll -->

        <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/jquery-slimscroll/jquery.slimscroll.min.js"></script>
        <script src="<%=request.getContextPath()%>/treecss/jquery.address-1.6.js.js" type="text/javascript"></script>
        <script src="<%=request.getContextPath()%>/treecss/jstree.min.js.js" type="text/javascript"></script>

<!--<script src="<%=request.getContextPath()%>/resources/js/highcharts.js"></script>
<script src="<%=request.getContextPath()%>/resources/js/highcharts-3d.js"></script>-->
        <!--    bargraph js-->
        <script src="<%=request.getContextPath()%>/resources/js/apexcharts.amd.js"></script>
        <script src="<%=request.getContextPath()%>/resources/js/apexcharts.common.js"></script>
        <script src="<%=request.getContextPath()%>/resources/js/apexcharts.esm.js"></script>
        <script src="<%=request.getContextPath()%>/resources/js/apexcharts.js"></script>
        <script src="<%=request.getContextPath()%>/resources/js/apexcharts.min.js"></script>
        <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
        <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>

        <script src="<%=request.getContextPath()%>/resources/js/jquery.toaster.js"></script>
        <!--          <script src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>-->
        <script src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>
        <script src="<%=request.getContextPath()%>/resources/js/dashboard/dashboard.js"></script>
        <script src="<%=request.getContextPath()%>/resources/js/jquery.toastmessage.js" type="text/javascript"></script>
        <script src="<%=request.getContextPath()%>/resources/js/admin/managenewtab.js"></script>
        <!--        <script   src="<%=request.getContextPath()%>/ATM/js/PieChart/usbpiechartTss.js"></script>-->
        <script src="<%=request.getContextPath()%>/resources/js/custom/createwindowseventpolicy.js"></script>
        <!--        <script   src="<%=request.getContextPath()%>/ATM/js/PieChart/EventViwerePieChart.js"></script>-->
        <script   src="<%=request.getContextPath()%>/ATM/js/PieChart/SecurityDashboard.js"></script>

        <script   src="<%=request.getContextPath()%>/treecss/piechart.js"></script>
        <script type="text/javascript" src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css" type="text/css"/>
        <!--//////////////////-->


        <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/raphael/raphael.min.js"></script>
        <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/morris.js/morris.min.js"></script>

        <script src="<%=request.getContextPath()%>/resources/bowercomponents/PACE/pace.min.js"></script>

        <script src="<%=request.getContextPath()%>/resources/dist/js/demo.js"></script>
        <!--        <script src="<%=request.getContextPath()%>/resources/js/highcharts.js"></script>
        <script src="<%=request.getContextPath()%>/resources/js/highcharts-3d.js"></script>-->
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
        <script src="<%=request.getContextPath()%>/resources/js/dashboard/dashboard.js"></script>
        <script src="<%=request.getContextPath()%>/resources/js/admin/managenewtab.js"></script>
        <script src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
        
          <script   src="<%=request.getContextPath()%>/ATM/js/PieChart/HealthDashboard.js"></script>
    </body>
</html>

