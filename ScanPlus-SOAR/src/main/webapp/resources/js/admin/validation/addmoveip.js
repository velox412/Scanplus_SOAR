
var callToolTip3 = function(fieldName, status) {

    if (fieldName == "branch_name") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please select company name<span>";
    }else if (fieldName == "ipadd") {
        var errorMessage = "<span>Please enter branch name<span>";
    }
    else if (fieldName == "movebranch") {
        var errorMessage = "<span>Please enter branch name<span>";
    }

    $("#" + fieldName).tooltip({
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }



}


//focus out
$('#ipadd').on('focusout', function() {
    var usertype = $('#ipadd').val();

    if (usertype.trim() == "") {
        callToolTip3('ipadd', 'show');
    }
    else{
        callToolTip3('cnipaddame', 'hide');
    }
});
$('#branch_name').on('focusout', function() {

    var usertype = $('#branch_name').val();

    if (usertype.trim() == "") {
        callToolTip3('branch_name','show');
       }else{
           callToolTip3('branch_name','hide');
       }
});
$('#movebranch').on('focusout', function() {
    var usertype = $('#movebranch').val();

    if (usertype.trim() == "") {
        callToolTip3('movebranch', 'show');
    }
    else{
        callToolTip3('movebranch', 'hide');
    }
});

$('#ipadd').on('focus', function() {
    callToolTip3('ipadd', 'destroy');
});
$('#branch_name').on('focus', function() {
    callToolTip3('branch_name', 'destroy');
});
$('#movebranch').on('focus', function() {
    callToolTip3('movebranch', 'destroy');
});





var addMoveCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#movebranch').val().trim() === '') {
        callToolTip3('movebranch', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#branch_name').val().trim() === '') {
        callToolTip3('branch_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
     if ($('#ipadd').val().trim() === '') {
        callToolTip3('ipadd', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}



var addMoveSave = function() {
    alert("add company")
    var serviceUrl ="addBranch";

   // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "ipadd=" + $('#ipadd').val()
        + "&branch_name=" + $('#branch_name').val()
     + "&movebranch=" + $('#movebranch').val()
    }).done(function(msg){
   
    });
}

$("#submit-btn").click(function() {
    if(addMoveCheck())
    {

        addMoveSave();
    }
}).show();