//window.onload=function(){
//    alert("ip")
//    var serviceUrl = "getUSBPC1";
//    $.ajax(
//            {
//                type: 'POST',                
//                url: serviceUrl,              
//                success: function(data) {
////                    alert("hhh "+data);
//                    var ipAddress = data;
//                    var d = ipAddress.split(",");
//                    var html = "<option value='1'>--Please Select IP Address--</option>";
////                    alert(d[0]);
//                    for(var i=0; i<d.length-1; i++) {
////                        alert(d[i]);
//                       html=html+"<option value='"+d[i]+"'>"+d[i]+"</option>";
//                    }
//                  $('#ipAddress').html(html);
//                }
//            })
//            .done(
//                function(data) {
//        });
//}

 window.onload = function() {

                $('#pdfspin').hide();
                $(".loading_spinner_ex").hide();
//    var getBranch = 'getOEM1';
                var getBranch = 'maintancepolicybranch';

                $.ajax({
                    url: getBranch,
                    type: 'POST'
                }).done(function(data) {

                    var pollingHost = data;
                    var d = pollingHost.split(",");
                    var length = d.length - 1;
                    var html = " <option value=''>Please Select Branch Name</option>";
//        html = html + "<option value='All'>All</option>";
                    for (var i = 0; i < length; i++) {
                        html += '<option value="' + d[i] + '">' + d[i]
                                + '</option>';
                    }
                    document.getElementById("branchname").innerHTML = html;
                });
                multiPC();
            }
               function multi() {
                $("#ip").multiselect({
                    includeSelectAllOption: true,
                    buttonWidth: '100%',
                    enableFiltering: true
                });
            }
            
               function getDeviceName() {
//alert("devicename")
                var getuser = 'maintanancePolicyIP';
                $.ajax({
                    url: getuser,
                    type: 'POST',
                    data: "branchname=" + $('#branchname').val()
                }).done(function(data) {
//        alert("devicename.." + data);
                    var pollingHost = data;
                    var d = pollingHost.split(",");
                    var length = d.length - 1;
                    var html = " <select class='form-control' tabindex='2' id='devicename' name='devicename'  multiple='multiple'>";
                    var ind, ip, atmid, len;
                    for (var i = 0; i < length; i++) {

                        console.log(d[i]);
//            ind = d[i].indexOf("~");
//            
//            len = d[i].length;
                        ip = d[i];
//            atmid = d[i].substring(ind + 1, len);
//            console.log("index" + ind)

                        html += '<option value="' + ip + '">' + ip
                                + '</option>';
                    }

                    html += "</select>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }

                    document.getElementById("devicename1").innerHTML = html;
                    multi();

                });



            }
            
                 function multiPC() {
                $("#ip").multiselect({
                    includeSelectAllOption: true,
                    buttonWidth: '100%',
                    maxHeight: 150,
                    enableFiltering: true

                });

            }
            
                  function getPcName() {

                var getPcName = 'getPCValues_param';

                $.ajax({
                    url: getPcName,
                    type: 'POST',
                    dataType: 'json',
                    data: "bname=" + $('#branchname').val()

                }).done(function(data) {
//alert(data);
                    var d = data;
                    // alert(d);
                    var length = d.length;
                    var d1;
//                    var html = "<select id='ip' class='form-control' data-toogle='tooltip' name='ip' multiple='multiple'>";
                      var html = "<select id='ip' class='form-control' data-toogle='tooltip' name='ip'>";
                      html += "<option value=''>--Please Select Device Name--</option>";
                    for (var i = 0; i < length; i++) {
                        d1 = d[i].toString().split("~");

                        var j = 0;
                        html += '<option value="' + d[i] + '">' + d1[j]
                                + '</option>';
                    }
                    document.getElementById("devicename1").innerHTML = html;
//                    multi235();
                });
            }

            function multi235() {
                //alert("qwerty")
                $("#ip").multiselect({
                    includeSelectAllOption: true,
                    buttonWidth: '100%',
                    enableFiltering: true
                });
            }

var callToolTip59 = function(fieldName, status) {
    if (fieldName == "FromDate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select From Date<span>";
    }
    else if (fieldName == "ToDate") {
        var errorMessage = "<span>Please Select To Date<span>";
    }   

    $("#" + fieldName).tooltip({
        trigger: 'manual',
        placement: 'top',
        title: errorMessage,
        animation: true,
        delay: 1000,
        html: true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }
}

$('#FromDate').on('focusout', function() {
    var usertype = $('#FromDate').val();

    if (usertype.trim() == "") {
        callToolTip59('FromDate', 'show');
    }
    else {
        callToolTip59('FromDate', 'hide');
    }
});

$('#ToDate').on('focusout', function() {
    var usertype = $('#ToDate').val();

    if (usertype.trim() == "") {
        callToolTip59('ToDate', 'show');
    }
    else {
        callToolTip59('ToDate', 'hide');
    }
});

$('#ToDate').on('focus', function() {
    callToolTip59('ToDate', 'destroy');
});

$('#FromDate').on('focus', function() {
    callToolTip59('FromDate', 'destroy');
});



function HWRscopeCheck()
{
    indexError = 0;

   
     if ($('#FromDate').val().trim() === '') {
        callToolTip59('FromDate', 'show');
        indexError = indexError + 1;
    }else  {

    var a = document.getElementById('FromDate').value;
    var b = document.getElementById('ToDate').value;
   


    if (Date.parse(a) > Date.parse(b)) {
       
        swal({
                text: "To Date should be Greater than From Date",
                width: 400
            })
        return false;
    }
    }
    if ($('#ToDate').val().trim() === '') {
        callToolTip59('ToDate', 'show');
        indexError = indexError + 1;
    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}


//--------------------onsubmit button------------
$("#date-wise-report").click(function() {
    if (!validate()){
        event.preventDefault();
    }
    else{
        generateGraph();
    }

}).show();



//$("#date-wise-report").click(function() {
function generateGraph(){
//    alert("generateGraph..")
 $('#tableee').hide();
 $('#form').hide();

    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

    

        var templateContent = "";
        templateContent = '<table>' +
                '<tr>' +
                '<td><h4 class="text-dark" style="margin-left:20px;" ><b>Date Wise Bandwidth Graph</b></h4></td>' +
                '<td><h5 class="text-dark"><b>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span>From Date:</span></b> <span> ' + $('#datepicker').val() + ' </span></td>' +
                '<td><h5 class="text-dark"><b>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span>To Date:</span></b> <span> ' + $('#datepicker1').val() + ' </span></td>' +
//                '<td><h5 class="text-dark"><b>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span>IP Address:</span></b> <span> ' + $('#ipAddress').val() + ' </span></td>' +
                '</tr>' +
                '</table>'
        var val = '<h5 class="card-header mt-0" id="h6" ><span class="counter text-white"><span>Node UP Time Graph</span >\n\
               &nbsp;&nbsp;<span class="counter text-white pull-center "><b>From Date:</b><span>' + $('#datepicker').val() + '</span></span>\n\
               &nbsp;&nbsp;<span class="counter text-white pull-center "><b>To Date:</b><span>' + $('#datepicker1').val() + '</span></span>\n\
               &nbsp;&nbsp;<span class="counter text-white pull-right "><a href="' + base_url + '/dashboard/Node_UP_Time.jsp" id="show-availability-report" ><i class="fa fa-backward text-white" style="color:azure;" ></i></a></span></h5>';
        //document.getElementById("tableheader").innerHTML = val;
$('#tableheader').html(val);

        $.ajax({
            type: 'POST',
            url: 'node_up_time_report',
            dataType: 'json',
            data: "from_date=" + $('#datepicker').val()
                    +"&to_date=" + $('#datepicker1').val()
                    +"&branchname=" + $('#branchname').val()
                    +"&devicename=" + $('#ip').val(),

        })
                .done(
                        function(jsondata_1) {
                            console.log('retunr data:' + jsondata_1.max_latency)
                            
//                            $('#preloader').hide();
 $('#tableee').show();
 
  $('#form').hide();
                            $('#step-1').hide();
                            
                            $('#dateWiseTable').show();
                            
                            $('.snmpform').hide();
                            
                            $('#reporttitle').hide();
                            
                            $('.reportHeader').show();
                            
                            $('.tableData').show();
                            
                            $('.datatable').show();
                            
                            $('#datepicker').val("")
                            
                            $('#datepicker1').val("")
                            
                            $('#ipAddress').val("");
                            

                            var data;
                            //  alert("hii2" )
                            var x = 2;
                            var obj;
                            var temp = new Array();
                            var obj2;
                            var temp2 = new Array();


                            var chart = new CanvasJS.Chart("chartContainer",
                                    {
                                        title: {
                                            text: ""
                                        },
                                        toolTip: {
                                            shared: true,
                                            contentFormatter: function(e) {
                                                var content = " ";
                                                //if you want to use name of month

                                                for (var i = 0; i < e.entries.length; i++) {
                                                    
                                                    var date = new Date(e.entries[i].dataPoint.x);
                                                    var day = date.getDate();
                                                    var monthIndex = date.getMonth();
                                                    var year = date.getFullYear();
                                                    var hour = date.getHours();
                                                    var minutes = date.getMinutes();

                                                    // if you have second in formatted date add           var seconds = date.get Seconds ();
                                                    // tooltip date and time add seconds var if you have
                                                    content += day + "-" + [monthIndex + 1] + "-" + year;
                                                    // tooltip  for name and value of line chart
                                                    content += e.entries[i].dataSeries.name + " " + "<strong>" + e.entries[i].dataPoint.y + " " + " </strong>";
                                                    content += "<br/>";
                                                }
                                                return content;
                                            }
                                        },
                                        axisY: {
                                            title: "Percentage (%)"
                                        },
                                        axisX: {
                                            valueFormatString: "DD-M-YY" ,

                                            title: "Date"
                                        },
                                        data: [
                                            {
                                                xValueType: "dateTime",
                                                type: "stackedColumn100",
                                                name: "Up",
                                                dataPoints: jsondata_1.latency
                                            }, {
                                                xValueType: "dateTime",
                                                type: "stackedColumn100",
                                                name: "Down",
                                                dataPoints: jsondata_1.down
                                            }

                                        ]
                                    });

                            chart.render();



                        })

        $('.datatable-buttons').show();
        $('.dateWiseHide').show();
        $('.stepwizardd').hide();
        $('.btn-danger').show();

}












$("#show-latency-report").click(function() {

    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    window.location.href = base_url + "/reports/AvailabilityGraph.jsp";

});



//window.onload = function() {
$("#group-wise-radio").click(function() {


    var chooseGrpname = 'chooseGroupName';

    $.ajax({
        url: chooseGrpname,
        type: 'POST'


    }).done(function(data) {

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value='-1'>--Choose Credentials--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }
        document.getElementById("choose_GroupName1").innerHTML = html;


    });

}

);



function showNameByModuleName(name) {
    //  alert("name :" +name);
    var serviceUrl = 'modulename';
    $.ajax({
        url: serviceUrl,
        type: 'POST',
        data: 'module_name=' + name
    }).done(function(data) {
        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value='-1'>--Choose Name--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }
        document.getElementById("function_name").innerHTML = html;
        $('#module_div').show();


    });



}

//Latency Report

$("#optionsRadios1").click(function() {
    $('.ip_add').hide();
    document.getElementById("label").innerHTML = "Group Name:";
    var chooseGrpname = 'chooseGroupName';

    $.ajax({
        url: chooseGrpname,
        type: 'POST'


    }).done(function(data) {

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value='-1'>--Please Select--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }
        document.getElementById("choose_GroupName1").innerHTML = html;


    });

    $('.moduleCheck').show();
});




function showInterfaceByIP(ip) {

    var serviceUrl = 'modulename';
    $.ajax({
        url: serviceUrl,
        type: 'POST',
        data: 'module_name=' + ip + "&ip=" + ip
    }).done(function(data) {
        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value='-1'>--Interface Name--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }
        document.getElementById("choose_iname").innerHTML = html;
        $('#module_div').show();


    });


}

function showInterfaceByIPT(ip) {

    var serviceUrl = 'modulename';
    $.ajax({
        url: serviceUrl,
        type: 'POST',
        data: 'module_name=' + ip + "&ip=" + ip
    }).done(function(data) {
        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value='-1'>--Interface Name--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }
        document.getElementById("choose_iname1").innerHTML = html;
        $('#module_div1').show();


    });


}

//export historical

$(function() {

    $("#SavePngButton").click(function() {


        html2canvas($("#FullDivToScreenShot"), {
            onrendered: function(canvas) {
                //alert("onrendered emthod: ")
                canvas.toBlob(function(blob) {
                    //you can changename
                    var name = "Date Wise Availability Graph.pdf";
                    var imgData = canvas.toDataURL(blob);
                    var doc = new jsPDF('p', 'mm');
                    doc.addImage(imgData, 'PNG', 8, 10, 198, 105);
                    doc.save(name);
                });
            }
        });
    });
});

$(function() {

    $("#SaveJPGButton").click(function() {



        $("#print").hide()

        html2canvas($("#FullDivToScreenShot"), {
            onrendered: function(canvas) {
                //alert("onrendered emthod: ")
                canvas.toBlob(function(blob) {
                    //you can changename
                    saveAs(blob, "Date Wise Availability Graph.jpeg");
                });
            }
        });
    });
});

function print_report() {
    window.print();

}




//-------------------------Validation-------------------------------

function validate()
{
    indexError = 0;
    if ($('#datepicker').val().trim() === '') {

        callToolTip231('datepicker', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    var selectedValues = [];
    $("#devicename1 :selected").each(function () {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip231('devicename1', 'show');
        if (indexError == 0) {
            
        }
        indexError = indexError + 1;

    }

    if ($('#datepicker1').val().trim() === '') {

        callToolTip231('datepicker1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#branchname').val().trim() === '') {

        callToolTip231('branchname', 'show'); 
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    
    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}

//------------focusout----------
$('#datepicker').on('focusout', function () {
    var usertype = $('#datepicker').val();
    if (usertype.trim() == "") {
        callToolTip231('datepicker', 'show');
    }
    else {
        callToolTip231('datepicker', 'hide');
    }
});

$('#ip').on('focusout', function () {
    var usertype = $('#ip').val();
    if (usertype.trim() == "") {
        callToolTip231('devicename1', 'show');
    }
    else {
        callToolTip231('devicename1', 'hide');
    }
});


$('#datepicker1').on('focusout', function () {
    var usertype = $('#datepicker1').val();
    if (usertype.trim() == "") {
        callToolTip231('datepicker1', 'show');
    }
    else {
        callToolTip231('datepicker1', 'hide');
    }
});

$('#branchname').on('focusout', function () {
    var usertype = $('#branchname').val();
    if (usertype.trim() == "") {
        callToolTip231('branchname', 'show');
    }
    else {
        callToolTip231('branchname', 'hide');
    }
});
//----------FOCUS - END----------

//--------------ON FOCUS--------

$('#datepicker1').on('focus', function () {
    callToolTip231('datepicker1', 'destroy');
});

$('#datepicker').on('focus', function () {
    callToolTip231('datepicker1', 'destroy');
});
$('#branchname').on('focus', function () {
    callToolTip231('branchname', 'destroy');
});

$('#ip').on('focus', function () {
    callToolTip231('devicename1', 'destroy');
});
//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip231 = function (fieldName, status) {

    if (fieldName == "devicename1") {
        var errorMessage = "<span>Please Select Device Name<span>";
    }
    if (fieldName == "datepicker") {
        var errorMessage = "<span>Please Select From Date<span>";
    }
    if (fieldName == "datepicker1") {
        var errorMessage = "<span>Please Select To Date<span>";
    }
    if (fieldName == "branchname") {
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    $("#" + fieldName).tooltip({
        trigger: 'manual',
        placement: 'top',
        title: errorMessage,
        animation: true,
        delay: 1000,
        html: true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }

}

//-------------reset btn-----------
$('#resetbtn').click(function(){
    callToolTip231('datepicker', 'hide');
    callToolTip231('datepicker1', 'hide');
    callToolTip231('devicename1', 'hide');
    callToolTip231('branchname', 'hide');
    $('#branchname').val("");
    $('#datepicker').val("");
    $('#datepicker1').val("");
    $('#ip').val("");
//    
//    $("#devicename1 option:selected").prop("selected", false);
//                $("#devicename1").multiselect('refresh');
     
});


