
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
    if ($('#branch_name').val().trim() === '') {

        callToolTip231('branch_name', 'show'); 
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#device_ip').val().trim() === '') {

        callToolTip231('device_ip1', 'show'); 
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
$('#FromDate').on('focusout', function () {
    var usertype = $('#FromDate').val();
    if (usertype.trim() == "") {
        callToolTip231('FromDate', 'show');
    }
    else {
        callToolTip231('FromDate', 'hide');
    }
});
$('#ToDate').on('focusout', function () {
    var usertype = $('#ToDate').val();
    if (usertype.trim() == "") {
        callToolTip231('ToDate', 'show');
    }
    else {
        callToolTip231('ToDate', 'hide');
    }
});

$('#branch_name').on('focusout', function () {
    var usertype = $('#branch_name').val();
    if (usertype.trim() == "") {
        callToolTip231('branch_name', 'show');
    }
    else {
        callToolTip231('branch_name', 'hide');
    }
});
$('#device_ip1').on('focusout', function () {
    var usertype = $('#device_ip').val();
    if (usertype.trim() == "") {
        callToolTip231('device_ip1', 'show');
    }
    else {
        callToolTip231('device_ip1', 'hide');
    }
});
//----------FOCUS - END----------

//--------------ON FOCUS--------

$('#FromDate').on('focus', function () {
    callToolTip231('FromDate', 'destroy');
});

$('#ToDate').on('focus', function () {
    callToolTip231('ToDate', 'destroy');
});
$('#branch_name').on('focus', function () {
    callToolTip231('branch_name', 'destroy');
});

$('#device_ip').on('focus', function () {
    callToolTip231('device_ip1', 'destroy');
});
//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip231 = function (fieldName, status) {

    if (fieldName == "FromDate") {
        var errorMessage = "<span>Please Select From Date<span>";
    }
    if (fieldName == "ToDate") {
        var errorMessage = "<span>Please Select To Date<span>";
    }
    if (fieldName == "branch_name") {
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    if (fieldName == "device_ip1") {
        var errorMessage = "<span>Please Select Device Name<span>";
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
    callToolTip231('FromDate', 'hide');
    callToolTip231('ToDate', 'hide');
    callToolTip231('branch_name', 'hide');
    callToolTip231('device_ip1', 'hide');
    $('#FromDate').val("");
    $('#ToDate').val("");
    $('#branch_name').val("");
//    $('#device_ip').val("");
     $('#device_ip').val('').trigger('change');
   
});

