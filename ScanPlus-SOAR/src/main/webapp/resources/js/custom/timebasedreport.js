/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


$(function () {


    //  alert("insideinside")
    var getipaddress1 = 'getIpAddress'
    $.ajax({
        url: getipaddress1,
        type: 'post'


    }).done(function (data) {
        //    alert(data)
        //alert(data)
        var pollingHost = data;
        var d = pollingHost.split(",");

        var length = d.length - 1;
       // alert(data)
       var html = "<select type='text' list='pasta2' class='form-control'  name='ipadd' id='ipadd' placeholder='Please Select'   />";
  
      html += " <option value=''>--Select IP Address--</option>";
        html=html+"<option value='All'>All</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
            
        }
           
           html +="</select>";
        document.getElementById("ipadd1").innerHTML = html;

    });

    //    alert("last")
});

function ToolTip(fieldName, status) {



    if (fieldName == "FromDate") {
        var errorMessage = "<span>Please Select From Date<span>";
    } else if (fieldName == "ToDate") {
        var errorMessage = "<span>Please Select To Date<span>";
    }
    else if (fieldName == "ipadd") {
        var errorMessage = "<span>Please Select ATM ID<span>";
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

$('#FromDate').on('focusout', function () {

    var usertype = $('#FromDate').val();

    if (usertype.trim() == "") {
        ToolTip('FromDate', 'show');
    }
    else {

        ToolTip('FromDate', 'hide');
    }
});

$('#FromDate').on('keyup', function () {

    var usertype = $('#FromDate').val();

    if (usertype.trim() == "") {
        ToolTip('FromDate', 'show');
    }
    else {

        ToolTip('FromDate', 'hide');
    }
});

$("#FromDate").blur(function () {

    var usertype = $('#FromDate').val();

    if (usertype.trim() == "") {
        ToolTip('FromDate', 'show');
    }
    else {

        ToolTip('FromDate', 'hide');
    }
});
//$('#FromDate').on('blur', function() {
//  
//    var usertype = $('#FromDate').val();
//
//    if (usertype.trim() == "") {
//        ToolTip('FromDate', 'show');
//    }
//    else {
//        
//        ToolTip('FromDate', 'hide');
//    }
//});

$('#ToDate').on('focusout', function () {

    var usertype = $('#ToDate').val();

    if (usertype.trim() == "") {
        ToolTip('ToDate', 'show');
    }
    else {
        ToolTip('ToDate', 'hide');
    }
});

$('#ipadd').on('focusout', function () {

    var usertype = $('#ipadd').val();

    if (usertype.trim() == "") {
        ToolTip('ipadd', 'show');
    }
    else {
        ToolTip('ipadd', 'hide');
    }
});

$('#FromDate').on('focus', function () {
    ToolTip('FromDate', 'destroy');
});
$('#ToDate').on('focus', function () {
    ToolTip('ToDate', 'destroy');
});
$('#ipadd').on('focus', function () {
    ToolTip('ipadd', 'destroy');
});

function resetData() {
    $("#FromDate").tooltip('hide');
    $("#ToDate").tooltip('hide');
    $("#ipadd").tooltip('hide');

}

$(function () {

    //from Date picker
    $('#FromDate').datetimepicker({
        autoclose: true,
        format: 'yyyy-MM-dd hh:ii:ss',
        todayHighlight: !0,
    }).on('change', function () {
        ToolTip('FromDate', 'hide');
    });

    // to Date picker 
    $('#ToDate').datetimepicker({
        autoclose: true,
        format: 'yyyy-MM-dd hh:ii:ss',
        todayHighlight: !0,
    }).on('change', function () {
        ToolTip('ToDate', 'hide');
    });


})