$(document).ready(function() {
    var serviceUrl = "userWiseReport_username";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                success: function(data) {
//                    alert("hhh "+data);
                    var username = data;
                    var d = username.split(",");
//                    var html = "<option value='1'>--Please Select Username--</option>";
                    var html = "<select class='form-control' style='height: 34px; width: 100%' tabindex='4'  id='username' name='username'   '><option value='1'>Please Select Host Name</option>";
//                    alert(d[0]);
                    for (var i = 0; i < d.length - 1; i++) {
//                        alert(d[i]);
                        html = html + "<option value='" + d[i] + "'>" + d[i] + "</option>";
                    }
                    $('#username').html(html);
                    testFun();
                }
            })
            .done(
                    function(data) {

                    });
    function testFun() {
        $("#username").select2();
    }
});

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
    } else {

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



$("#submit-btn").click(function() {
    if (!HWRscopeCheck())
    {
        event.preventDefault();
    } else {
        console.log("inside else of HWReport");
    }

}).show();



//-------------------------onsubmit button------------
//$("#submit").click(function() {
//    if (!validate()){
//        event.preventDefault();
//    }
//    else{
//        CreatePolicyEventSave();
//    }
//
//}).show();


//-------------------------Validation-------------------------------

function validate()
{
    indexError = 0;
    if ($('#FromDate').val().trim() === '') {

        callToolTip231('FromDate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#ToDate').val().trim() === '') {

        callToolTip231('ToDate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#username').val().trim() === '1') {
//        alert("trim check")
        callToolTip231('username1', 'show');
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
$('#FromDate').on('focusout', function() {
    var usertype = $('#FromDate').val();
    if (usertype.trim() == "") {
        callToolTip231('FromDate', 'show');
    }
    else {
        callToolTip231('FromDate', 'hide');
    }
});



$('#ToDate').on('focusout', function() {
    var usertype = $('#ToDate').val();
    if (usertype.trim() == "") {
        callToolTip231('ToDate', 'show');
    }
    else {
        callToolTip231('ToDate', 'hide');
    }
});

$('#username1').on('focusout', function() {
    var usertype = $('#username').val();
    if (usertype.trim() == "1") {
        callToolTip231('username1', 'hide');
    }
    else {
        
        callToolTip231('username1', 'hide');
    }
});
//----------FOCUS - END----------

//--------------ON FOCUS--------

$('#FromDate').on('focus', function() {
    callToolTip231('FromDate', 'destroy');
});

$('#ToDate').on('focus', function() {
    callToolTip231('ToDate', 'destroy');
});

$('#username').on('focus', function() {
    callToolTip231('username1', 'destroy');
});
//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip231 = function(fieldName, status) {

    if (fieldName == "FromDate") {
        var errorMessage = "<span>Please Select From Date<span>";
    }
    if (fieldName == "ToDate") {
        var errorMessage = "<span>Please Select To Date<span>";
    }
    if (fieldName == "username1") {
        var errorMessage = "<span>Please Select UserName (Domain)<span>";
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
$('#resetbtn').click(function() {
    callToolTip231('policyname', 'hide');
    callToolTip231('level', 'hide');
    callToolTip231('username1', 'hide');

    $('#FromDate').val("");
    $('#ToDate').val("");
    $('#username').val("");
     $('#username').val('').trigger('change');

});

$("#resetbtn").click(function() {
    callToolTip59('FromDate', 'destroy');
    callToolTip59('ToDate', 'destroy');
    callToolTip59('username1', 'destroy');

    $('#FromDate').val("");
    $('#ToDate').val("");
     $('#username').val('').trigger('change');

}).show();