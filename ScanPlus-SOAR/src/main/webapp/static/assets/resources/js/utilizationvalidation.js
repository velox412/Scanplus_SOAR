//-------------------------Validation-------------------------------

function validate()
{
        
    indexError = 0;
    if ($('#branch_name').val().trim() === '') {
        
        callToolTip231('branch_name', 'show');
        if (indexError == 0) {
            
        }
        indexError = indexError + 1;
    }
    
    

    if ($('#device_ip').val().trim() === '') {
        
        callToolTip231('device_ip', 'show');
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
$('#branch_name').on('focusout', function () {
    var usertype = $('#branch_name').val();
    if (usertype.trim() == "") {
        callToolTip231('branch_name', 'show');
    }
    else {
        callToolTip231('branch_name', 'hide');
    }
});

$('#device_ip').on('focusout', function () {
    var usertype = $('#device_ip').val();
    if (usertype.trim() == "") {
        callToolTip231('device_ip', 'show');
    }
    else {
        callToolTip231('device_ip', 'hide');
    }
});



//----------FOCUS - END----------

//--------------ON FOCUS--------

$('#branch_name').on('focus', function () {
    callToolTip231('branch_name', 'destroy');
});

$('#device_ip').on('focus', function () {
    callToolTip231('device_ip', 'destroy');
});

//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip231 = function (fieldName, status) {

    if (fieldName == "branch_name") {
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    if (fieldName == "device_ip") {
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
    callToolTip231('branch_name', 'hide');
    callToolTip231('device_ip', 'hide');
    
});

