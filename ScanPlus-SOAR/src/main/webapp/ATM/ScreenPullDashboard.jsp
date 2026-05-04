<%--
    Document   : Intercae_Info
    Created on : Jun 9, 2016, 1:35:22 PM
    Author     : velox11
--%>

<%@page import="in.co.velox.Datasource.Datasource"%>
<%@page import="java.text.DateFormat"%>
<%@page import="java.text.DecimalFormat"%>
<%@page import="java.text.SimpleDateFormat"%>
<%@page import="java.util.Date"%>
<%@page import="java.util.Calendar"%>
<%@page import="java.util.GregorianCalendar"%>
<%@page import="java.sql.PreparedStatement"%>
<%@page import="java.sql.Connection"%>
<%@page import="java.sql.ResultSet"%>
<%@page import="java.sql.Statement"%>
<%@page import="java.sql.SQLException"%>
<%@ page contentType="text/html; charset=UTF-8"%>
<%@ taglib prefix="s" uri="/struts-tags"%>
<%@taglib prefix="sx" uri="/struts-dojo-tags" %>
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"
    "http://www.w3.org/TR/html4/loose.dtd">

<html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta
            content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
            name="viewport">
        <title>Print Screen Dashboard</title>
        <link rel="icon" href="<%=request.getContextPath()%>/resources/dist/img/favicon.ico">

        <!-- Bootstrap 3.3.7 -->
        <link rel="stylesheet"
              href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/css/bootstrap.min.css">
        <!-- Font Awesome -->
        <link rel="stylesheet"
              href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">
        <!-- Ionicons -->
        <link rel="stylesheet"
              href="<%=request.getContextPath()%>/resources/bowercomponents/Ionicons/css/ionicons.min.css">
        <!-- jvectormap -->
        <link rel="stylesheet"
              href="<%=request.getContextPath()%>/resources/bowercomponents/jvectormap/jquery-jvectormap.css">
        <!-- Theme style -->
        <link rel="stylesheet"
              href="<%=request.getContextPath()%>/resources/dist/css/AdminLTE.min.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/css/loader-1.css">
        <link rel="stylesheet" href="<%=request.getContextPath()%>/resources/css/style.css">
        <!-- AdminLTE Skins. Choose a skin from the css/skins
               folder instead of downloading all of them to reduce the load. -->
        <link rel="stylesheet"
              href="<%=request.getContextPath()%>/resources/dist/css/skins/_all-skins.min.css">
        <!-- Pace style -->
        <link rel="stylesheet"
              href="<%=request.getContextPath()%>/resources/plugins/pace/pace.min.css">


        <!-- Morris charts -->
        <link rel="stylesheet"
              href="<%=request.getContextPath()%>/resources/bowercomponents/morris.js/morris.css">


        <link rel="stylesheet"
              href="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/css/dataTables.bootstrap.min.css">

        <link rel="stylesheet" href="<%=request.getContextPath()%>/treecss/dist/themes/default/style.min.css" />
        <link href="<%=request.getContextPath()%>/resources/css/jquery.toastmessage.css" rel="stylesheet" type="text/css" />
        <!-- Google Font -->
        <!--<link rel="stylesheet" href="<%=request.getContextPath()%>/resources/css/font.css">-->
        <script src="<%=request.getContextPath()%>/resources/js/jquery.min.js"></script>


        <style>
            #appdata {
                animation-direction:reverse;
            }
        </style>

        <style type="text/css">
            .file {
                visibility: hidden;
                position: absolute;
            }

            /*
             * Styles for demo only
            */

            .modal {
                text-align: center;
                padding: 0 !important;
            }

            .modal:before {
                content: '';
                display: inline-block;
                height: 100%;
                vertical-align: middle;
                margin-right: -4px;
            }

            .modal-dialog {
                display: inline-block;
                text-align: left;
                vertical-align: middle;
            }

            table {
                border-collapse: collapse;
                border-spacing: 0;
                width: 100%;
                border: 1px solid #ddd;
            }

            th, td {
                text-align: left;
                padding: 8px;
                color: black;
            }



            .modal-header, h4, .close {
                background-color: #001F3F;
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

            #showSummaryDataS:hover {
                background-color: white;
            }
            #x121:hover {
                background-color: white;
            }
            td:hover {
                background-color: #bfcae0;
            }
            ::-webkit-scrollbar {
                width: 0px;  /* Remove scrollbar space */
                background: transparent;  /* Optional: just make scrollbar invisible */
            }


        </style>
        <script type="text/javascript">

        </script>


    </head>






    <script type="text/javascript">
        <%! Connection connection3 = null;
            Statement stmt = null;
            Statement stmt1 = null;
            ResultSet rs = null;
            ResultSet rs1 = null;
            String sqlquery = null;
            Statement statement1 = null;
            ResultSet set3 = null;
            String branc_region = null;
            String pro_bw = null;
            String send = null;
            String recieved = null;
            double t_send = 0;
            double t_rec = 0;
        %>
        <%

            try {
                System.out.println("inside try");
                connection3 = Datasource.getConnection();
                statement1 = connection3.createStatement();
                set3 = statement1.executeQuery("SELECT TYPE_COMPANY_NODE FROM REGIONS_BRANCH ");
                System.out.println("set3" + set3);

                while (set3.next()) {

                    branc_region = set3.getString(1);

                }

            } catch (Exception e) {
                e.printStackTrace();
            } finally {
                if (set3 != null) {
                    set3.close();
                }
                if (statement1 != null) {
                    statement1.close();
                }
                if (connection3 != null) {
                    connection3.close();
                }
            }


        %>

        <%       int count = 0;
            int day;
            int month;
            int year;
            int second;
            int minute;
            int hour;
            GregorianCalendar date = null;
            date = new GregorianCalendar();
            day = date.get(Calendar.DAY_OF_MONTH);
            month = date.get(Calendar.MONTH);
            year = date.get(Calendar.YEAR);
            second = date.get(Calendar.SECOND);
            minute = date.get(Calendar.MINUTE);
            hour = date.get(Calendar.HOUR);
            Date dates = new Date();
            SimpleDateFormat sdate = new SimpleDateFormat("dd/MM/yyyy");
            String aa = (sdate.format(dates));
            // Current date is + "+day+"/"+(month+1)+"/"+year";
            String cdate = day + "/" + (month + 1) + "/" + year;

            System.out.println("hours:" + hour);
            System.out.println("min:" + minute);
            System.out.println("sec:" + second);

        %>

        <%            String ip_address = request.getParameter("ip_address");
            System.out.println("r_name" + ip_address);
        %>



    </script>

    <body class="hold-transition skin-blue sidebar-mini">

        <div class="wrapper">
            <%--<jsp:include page="../admin/dashboardheader.jsp"></jsp:include>--%>

            <%--<jsp:include page="../dashboard/backupandrestoresidebarpanel.jsp"></jsp:include>--%>

            <jsp:include page="../admin/dashboardheader.jsp"></jsp:include>
            <%--<jsp:include page="/Monitoring/monitoringSideBar.jsp"></jsp:include>--%>
            <jsp:include page="/Monitoring/sideBarMonitoringNew.jsp"></jsp:include>

                <div class="content-wrapper">


                    <section class="content">
                        <!--                        <ol class="breadcrumb">
                                                    <li><a href="<%=request.getContextPath()%>/DashboardSummary.jsp"><i class="fa fa-dashboard"></i> Home</a></li>
                                                    <li class="active">Dashboard</li>
                                               </ol>	-->
                    <!--                    <h3 style="color:black;">
                                            <center>Screen Pull Dashboard<small></small></center>
                    
                                        </h3>-->
                    <div class="row">
                        <div class="col-md-12" style="width:1105px; left: 1.3%;">
                            <div class="box-header with-border" style="height:49px; background-color: #337AB7; width:100%;">
                                <div class="dropdown" style="float: left;margin-top: 5px;">

                                </div>
                                <Center><h3 class="box-title"><b style="font-size:20px;color: white;">Print Screen Dashboard</b></h3></Center>

                            </div>                      
                        </div>
                    </div>
                    
                </section>


                <section class="content">
                    <div class="col-md-12">
                        <div class="row">

                            <div class="col-md-12">

                                <div class="box box-primary" >
                                    <!--				<div class="box-header with-border"  >
                                                                            <h3 class="box-title">Active Tree
                                                                                    <div id="loadingpass5" style="display:none" >
                                                                                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                                                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                                                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 
                                                                                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                                                            <img src="<%=request.getContextPath()%>/images/loder.gif"  alt="" height="50px"  width="50px"/>
                                                                            </div>     </h3>
                                    
                                    
                                                               
                                                            </div>-->
                                    <!-- /.box-header -->
                                    <div >
                                        <div >
                                            <div >
                                                <div  style="height:auto; overflow-y:auto; background-color: white; overflow: hidden;">
                                                    <!--							<div class="pull-right">
                                                                                                                    Search: <input type="text" style="margin-bottom: 10px;margin-right: 20px; background-color: white;" placeholder="Search By IP" id="search-input" name="search-input" >
                                                                                                            </div>-->
                                                    <table class="table-responsive a" style="border:none;" >

                                                        <th>Desktop (Branch) </th>


                                                        <th style="visibility : hidden;" class="userActivity"></th>


                                                        <tr id="x121">
                                                            <td valign="top" style="background-color: white; width: 50%;">

                                                                <div id="showSummaryDataS" style="height:295px; overflow-y: scroll;" ></div>



                                                            </td>
<!--                                                            <td style="visibility : hidden; background-color: white; width: 50%;" class="userActivity">
                                                                <strong>Print Screen <label id="usernodeid"></label></strong>
                                                                <div class="row">

                                                                    <div class="col-md-12">

                                                                        <div class="box box-success">
                                                                            <div class="box-header with-border">
                                                                                <h3 class="box-title" id="TopCPUHeader"><b>Print Screen Details</b></h3>

                                                                                <div class="box-tools pull-right">

                                                                                    <button type="button" class="btn btn-box-tool"
                                                                                            data-widget="collapse">
                                                                                        <i class="fa fa-minus"></i>
                                                                                    </button>
                                                                                    <div class="btn-group">
                                                                                        <button type="button"
                                                                                                class="btn btn-box-tool dropdown-toggle"
                                                                                                data-toggle="dropdown">
                                                                                            <i class="fa fa-wrench"></i>
                                                                                        </button>
                                                                                        <ul class="dropdown-menu" role="menu">

                                                                                            <li><a style="cursor:pointer" data-toggle="modal" data-target="#CopyModal">Custom</a></li>

                                                                                        </ul>
                                                                                    </div>
                                                                                    <button type="button" class="btn btn-box-tool"
                                                                                            data-widget="remove">
                                                                                        <i class="fa fa-times"></i>
                                                                                    </button>
                                                                                </div>
                                                                            </div>

                                                                             /.box-header 
                                                                            <div class="box-body no-padding">
                                                                                <div class="row">
                                                                                    <div class="col-md-12">
                                                                                        <div class="pad" style="border-left: 1px solid #D1CFCF;border-right: 1px solid #D1CFCF;border-bottom: 1px solid #D1CFCF;">
                                                                                            <div class="table-responsive a" style="overflow-y:auto;">

                                                                                                <table class="table table15 table-striped  table-hover" >
                                                                                                    <thead style="background-color: silver;">
                                                                                                        <tr>
                                                                                                            <th>Sr No</th>
                                                                                                            <th>Username</th>
                                                                                                            <th>Date</th>
                                                                                                            <th>Count</th>
                                                                                                            <th>Action</th>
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
                                                            </td>-->
                                                        </tr>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>

                        </div>

                        <div class="row">

                        </div>

                    </div>		

                </section>
            </div>
            <jsp:include page="../admin/controlsidebar.jsp"></jsp:include>

            </div>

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
           <!--<script src="<%=request.getContextPath()%>/ATM/js/useraccesscontrol.js"></script>-->
        <!-- tree js-->
        <script src="<%=request.getContextPath()%>/treecss/jquery.address-1.6.js.js" type="text/javascript"></script>
        <script src="<%=request.getContextPath()%>/treecss/jstree.min.js.js" type="text/javascript"></script>      
        <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
        <script
        src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
        <script src="<%=request.getContextPath()%>/resources/js/jquery.toaster.js"></script>
        <script src="<%=request.getContextPath()%>/resources/js/dashboard/dashboard.js"></script>
        <script src="<%=request.getContextPath()%>/resources/js/jquery.toastmessage.js" type="text/javascript"></script>
        <script src="<%=request.getContextPath()%>/resources/js/admin/managenewtab.js"></script>
        <script src="<%=request.getContextPath()%>/resources/js/custom/screenpulldashboard.js"></script>

        <script>

        $('#search-input').on('keyup', function() {
            //alert('hiii')
            var searchString = $(this).val();
            //alert(searchString)
//                $('#normal_atm_tree').jstree('search', searchString);
            $('#showSummaryDataS').jstree('search', searchString);
        })

        $('#search-input1').on('keyup', function() {
            //alert('hiii')
            var searchString = $(this).val();
            //alert(searchString)
//                $('#normal_atm_tree').jstree('search', searchString);
            $('#showSummaryDataSauto').jstree('search', searchString);
        })

        </script>
    </body>
</html>
