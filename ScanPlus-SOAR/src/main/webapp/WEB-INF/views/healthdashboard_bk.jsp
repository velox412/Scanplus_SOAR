<%@ page contentType="text/html; charset=UTF-8"%>
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"
    "http://www.w3.org/TR/html4/loose.dtd">

<html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" name="viewport">
        <title>Health Dashboard</title>
        <link rel="icon" href="<%=request.getContextPath()%>/resources/dist/img/favicon.ico">
        <meta content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" name="viewport">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/Ionicons/css/ionicons.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/dist/css/AdminLTE.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/dist/css/skins/_all-skins.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/jvectormap/jquery-jvectormap.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/plugins/bootstrap-wysihtml5/bootstrap3-wysihtml5.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/bootstrap.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/Listing/apexcharts.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/treecss/dist/themes/default/style.min.css" />     

        <style>
            #table-scroll {
                height:110px;
                width: 100%;
                overflow:auto;  

            }
            #currenttable {
                margin-left: 15px;
                font-size: 15px;
                margin-top: 10px;
            }

            #currenttable tbody th{

                /*            border: solid 1px #DDD;*/
                border-collapse: collapse;
                padding: 2px 2px;
                text-align: center;
                /*            padding-left: 20px;
                            padding-right: 20px;*/

            }
            #currenttable tbody td {
                /*             border: solid 1px #DDD;*/
                border-collapse: collapse;
                padding: 2px 2px;
                text-align: center;
                font-weight: bold;
                color: #337ab7;
                /*            padding-left: 20px;
                            padding-right: 20px;*/

            }
        </style>
        <style>
            .vakata-context { 
                z-index:999 !important; 
            } 
            .skin-blue .wrapper, .skin-blue .main-sidebar, .skin-blue .left-side {
                background-color: #bfcae0;
            }
            .skin-blue .wrapper:hover, .skin-blue .main-sidebar:hover, .skin-blue .left-side:hover {
                background-color: #bfcae0;
            }
            #itinfra {
                overflow-x: hidden;
                overflow-y: auto;
            }
            #itinfra:hover {
                /*background-color: #bfcae0;*/
            }
            #overfl {
                overflow-x: hidden;                
            }
            #Updevicepopover,#Alertspopover,#Downdevicepopover:hover{
                cursor: pointer;
            }

            #usbContainer1 {
                height: 400px; 
            }

            .highcharts-figure, .highcharts-data-table table {
                min-width: 310px; 
                max-width: 800px;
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
        <style type="text/css">
            .popover {
                max-width: 600px;
            }


            /* nav bar search box - drop down menu button */
            .navbar .navbar-search .dropdown-menu { min-width: 25px; }
            .dropdown-menu .label-icon { margin-left: 5px; }
            .btn-outline {
                background-color: transparent;
                color: inherit;
                transition: all .5s;
            }


 .btn1 {
                  
                   outline: none;
                color:white;
    display:inline-block;
  font:2.4em Futura, ‘Century Gothic’, AppleGothic, sans-serif;
  font-size:80%;
  padding:14px;
  background:url(overlay.png) repeat-x center #ffcc00;
  background-color:#337AB7;
  border:3px solid white;
  -moz-border-radius:10px;
  -webkit-border-radius:10px;
  border-radius:20px;
  border-bottom:3px solid #9f9f9f;
  -moz-box-shadow:inset 0 1px 0 rgba(255,255,255,0.5);
  -webkit-box-shadow:inset 0 1px 0 rgba(255,255,255,0.5);
  box-shadow:inset 0 1px 0 rgba(255,255,255,0.5);
  cursor:pointer;
                  
                  
  
}

        </style>
        <!--          <script type="text/javascript">
                        $(document).ready(function() {
                             alert("hello");
                            $("#setsevierity").multiselect({
                                includeSelectAllOption: true
                            });
        
                            //                 $("#desktoptypeupdate").multiselect({
                            //                    includeSelectAllOption: true
                            //                });
                        });
        
                    </script>-->
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/admincss/font.css">
        <script src="<%=request.getContextPath()%>/resources/adminjs/jquery.min.js"></script>
    </head>

    <body class="hold-transition skin-blue sidebar-mini">


            </div>

            <div class="wrapper" style="overflow-y: hidden;">
                <div class="content-wrapper" id="overfl">
                     <input type="button" class="btn1 " id="submitdevice" name="submitdevice" value="All Summary" style="margin-left:71px;" onclick="getAllSummary('all');">
                        <div class="row">
                                <div class id="hide1" style="margin-left: 3%">    
                                    <div class="col-md-12">  
                      <div id="singleheader1" class="box-header with-border" style="height:60px; background-color: #337AB7; width:100%; display: none">
                        </div>
                    
              

                    <div class="box-header with-border"  id="allheader" style="height: 42px;background-color: #337AB7;width: 94%;margin-top: 0%;">
                        <center style="margin-left: 25%">
                            <table>
                                <tbody>
                                    <tr>
                                        <td style="background-color: #337AB7;">
                                          <h3 class="box-title"  ><b style="font-size:17px;color: white;margin-left:-168px;">Health Dashboard  </b></h3> 
                                        </td>
                                        <td style="background-color: #337AB7;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>

                                        <td >
<!--                                            <input type="button"  id="submitdevice" name="submitdevice" value="All Summary" onclick="getAllSummary('all');">-->
                                        </td>
                                    </tr>

                                </tbody>
                            </table>
                        </center>
                    </div> 
                
                     <div class="col-md-4">

                                            <div style="width: 100%;">
                                        <div id="TargetNameSpinner"><i class="fa fa-spinner fa-spin" style="font-size:24px"></i>Loading...</div>
                                        <figure class="highcharts-figure">
                                            <div class="chart" class id="TargetNamePieChart" style="height: 300px;" ></div>
                                        </figure>
                                      
                                    </div></div>
                                    <!--                                    <div style="background:white;"></div>-->
                            <div class="col-md-2" style="margin-left:-3%">
                                            <div style="background:white;">
                                                <table style="width:auto;height:60%;">
                                            <tbody>
                                                
                                                 <tr>
                                                  
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                
                                                    <tr>
                                                  
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id=""style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>    <tr>
                                                  
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
                                                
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
                           <div class="col-md-4" >
                                            <div style="width: 100%;">
                                        <div id="TargetNameSpinner2"><i class="fa fa-spinner fa-spin" style="font-size:24px"></i>Loading...</div>
                                        <figure class="highcharts-figure">
                                            <div class="chart" class id="TargetNamePieChart2" style="height: 300px;" ></div>
                                        </figure>
                                       
                                    </div></div>
                                    <!--                                    <div style="background:white;"></div>-->
                                  <div class="col-md-2" style="margin-left:-3%">
                                            <div style="background:white;">
                                                <table>
                                            <tbody>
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
                             <BR>
                                    <div class="col-md-12" style="top:30px;"> 



                                        <div class="col-md-4">
                                        <div id="SourceIpSpinner"><i class="fa fa-spinner fa-spin" style="font-size:24px"></i>Loading...</div>
                                        <figure class="highcharts-figure">
                                            <div class="chart" class id="patchIPPieChart" style="height: 300px;" ></div>
                                        </figure>
                                        
                                    </div>
                                    <div class="col-md-2" style="margin-left:-3%">
                                            <div style="background:white;width:auto;">
                                                <table style="width:auto;">
                                            <tbody>
                                                 <tr>
                                                  
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr> <tr>
                                                  
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                </tr>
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
                                       </div>    </div>  
                                        <div class="col-md-4" >
                                            <div style="width: 100%;">
                                        <div id="SourceIpSpinner2"><i class="fa fa-spinner fa-spin" style="font-size:24px"></i>Loading...</div>
                                        <figure class="highcharts-figure">
                                            <div class="chart" class id="patchIPPieChart2" style="height: 300px;" ></div>
                                        </figure>
                                        <div class="box-tools pull-right">
                                            <div class="btn-group">
                                            </div>
                                        </div>
                                    </div></div>
                                     <div class="col-md-2" style="margin-left:-3%">
                                            <div style="background:white;">
                                                <table style="width:auto;">
                                            <tbody>
                                                <tr>
                                                    
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                      </tr>  <tr>
                                                    <td onclick="getPieList2('critical')">
                                                        <span><i id="" class="fa fa-square" style="font-size:15px;color:none;visibility:hidden"></i></span>&nbsp;&nbsp;<b></b><b ><span id="" style="font-size:13px;font-weight: bold"></span> </b>
                                                    </td>
                                                   </tr>  <tr>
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

                                <!--end--> 
                            </div>
                        </div>
                    </div>
     </div>
                   
    <br>    <br>    <br>
                 
                    <div class="row" id="pichartdatadive" style="margin-left: 1%; width: 98%; display: none">
                        <div id ="headerID" class="box-header with-border" style="height:49px; background-color: #337AB7; width:100%;">

                        </div>  
                        <div class="box" >

                            <div class="box-body">
                                <div>
                                    <table class="table table1 table-striped" id="windowsAllDetails" >
                                        <thead>
                                            <tr>
                                                <th style="width: 15%">DATE & TIME</th>
                                                <th style="width: 15%">Event Source</th>
                                                <th style="width: 15%">Source IP</th>
                                                <th style="width: 15%">Source Port</th>
                                                <th style="width: 15%">Destination IP</th>
                                                <th style="width: 15%">Destination Port</th>
                                                <th style="width: 15%">Action</th>
                                                <th style="width: 15%">Count</th>
                                                <th style="width: 55%">MESSAGE</th>
                                            </tr>
                                        </thead>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="modal fade" id="modal-loginstatus">
                        <div class="modal-dialog modal-lg">
                            <div class="modal-content" style="width:100%; align-content: center">
                                <div class="modal-header" style="color: white !important;background-color: #3c8dbc;" >
                                    <button type="button" class="close" data-dismiss="modal"
                                            aria-label="Close">
                                        <span aria-hidden="true">&times;</span>
                                    </button>
                                    <h4 class="modal-title" id="antivirusstatus">Device Event Summary</h4>
                                </div>
                                <div class="modal-body" style="overflow-y:scroll;">
                                    <div>

                                        <table class="table table1 table-striped"  id="dataTable123"  >
                                            <thead>
                                                <tr>

                                                    <th>DATE & TIME</th>
                                                    <th>Event Source</th>
                                                    <th>Source IP</th>
                                                    <th>Destination IP</th>
                                                    <th>TYPE</th>
                                                    <th>MESSAGE</th>

                                                </tr>
                                            </thead>
                                            <tbody>
                                            </tbody>
                                        </table>
                                    </div>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="modal fade" id="modal-sourceIP">
                        <div class="modal-dialog modal-lg">
                            <div class="modal-content" style="width:100%; align-content: center">
                                <div class="modal-header" style="color: white !important;background-color: #3c8dbc;" >
                                    <button type="button" class="close" data-dismiss="modal"
                                            aria-label="Close">
                                        <span aria-hidden="true">&times;</span>
                                    </button>
                                    <h4 class="modal-title" id="antivirusstatus">Top Threats Summary</h4>
                                </div>
                                <div class="modal-body" style="overflow-y:scroll;">
                                    <div>

                                        <table class="table table1 table-striped"  id="dataTable1234"  >
                                            <thead>
                                                <tr>

                                                    <th>DATE & TIME</th>
                                                    <th>Event Source</th>
                                                    <th>Source IP</th>
                                                    <th>Source Port</th>
                                                    <th>Destination IP</th>
                                                    <th>Destination Port</th>
                                                    <th>Action</th>
                                                    <th>MESSAGE</th>

                                                </tr>
                                            </thead>
                                            <tbody>
                                            </tbody>
                                        </table>
                                    </div>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="modal fade" id="modal-topUser">
                        <div class="modal-dialog modal-lg">
                            <div class="modal-content" style="width:100%; align-content: center;">
                                <div class="modal-header" style="color: white !important;background-color: #3c8dbc;" >
                                    <button type="button" class="close" data-dismiss="modal"
                                            aria-label="Close">
                                        <span aria-hidden="true">&times;</span>
                                    </button>
                                    <h4 class="modal-title" id="antivirusstatus">Top Source IP Event Summary</h4>
                                </div>
                                <div class="modal-body" style="overflow-y:scroll;">
                                    <div >

                                        <table class="table table1 table-striped" id="dataTable12345">
                                            <thead>
                                                <tr>

                                                    <th>DATE & TIME</th>
                                                    <th>Event Source</th>
                                                    <th>Source IP</th>
                                                    <th>Source Port</th>
                                                    <th>Destination IP</th>
                                                    <th>Destination Port</th>
                                                    <th>Action</th>
                                                    <th>MESSAGE</th>

                                                </tr>
                                            </thead>
                                            <tbody>
                                            </tbody>
                                        </table>
                                    </div>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>



        <!--    <script src="https://code.highcharts.com/highcharts.js"></script>
            <script src="https://code.highcharts.com/highcharts-3d.js"></script>
            <script src="https://code.highcharts.com/modules/variable-pie.js"></script>
            <script src="https://code.highcharts.com/modules/exporting.js"></script>
            <script src="https://code.highcharts.com/modules/export-data.js"></script>
            <script src="https://code.highcharts.com/modules/accessibility.js"></script>-->

        <script src="<%=request.getContextPath()%>/resources/highcharts.js"></script>
    <script src="<%=request.getContextPath()%>/resources/highcharts-3d.js"></script>
    <script src="<%=request.getContextPath()%>/resources/js/variable-pie.js"></script>
<!--    <script src="<%=request.getContextPath()%>/resources/js/exporting.js"></script>-->
    <script src="<%=request.getContextPath()%>/resources/js/export-data.js"></script>  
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
   

    <script   src="<%=request.getContextPath()%>/treecss/piechart.js"></script>
    <script type="text/javascript" src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css" type="text/css"/>
<!--//////////////////-->


<script
src="<%=request.getContextPath()%>/resources/bowercomponents/raphael/raphael.min.js"></script>
<script
src="<%=request.getContextPath()%>/resources/bowercomponents/morris.js/morris.min.js"></script>

<script src="<%=request.getContextPath()%>/resources/bowercomponents/PACE/pace.min.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/js/healthdashboard.js"></script>
<script src="<%=request.getContextPath()%>/resources/dist/js/demo.js"></script>
<script src="<%=request.getContextPath()%>/static/assets/js/healthdashboard.js"></script>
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


<!--//////////////////-->




</body>
</html>
