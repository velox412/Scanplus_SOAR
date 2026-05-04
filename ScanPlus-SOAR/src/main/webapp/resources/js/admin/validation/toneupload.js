
var callToolTip18 = function(fieldName, status){

    if (fieldName == "dept") {

        var errorMessage =  "<span>Please Select AssignTo<span>";
    }else if(fieldName == "myFile"){

        var errorMessage = "<span>Please Select Upload File <span>";
    }


    else if(fieldName == "dept_update"){

        var errorMessage = "<span>Please Select AssignTo<span>";
    }
    else if(fieldName == "uploadDoc_update"){

        var errorMessage = "<span>Please Select Upload File<span>";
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
$('#dept').on('focusout', function() {
    var usertype = $('#dept').val();

    if (usertype.trim() == "") {
        callToolTip18('dept', 'show');
    }
    else{
        callToolTip18('dept', 'hide');
    }
});
$('#myFile').on('focusout', function() {

    var usertype = $('#myFile').val();

    if (usertype.trim() == "") {
        callToolTip18('myFile','show');
    }else{
        callToolTip18('myFile','hide');
    }
});
var callToolTip19 = function(fieldName, status){


     if(fieldName == "dept_update"){

        var errorMessage = "<span>Please Select AssignTo<span>";
    }
    else if(fieldName == "uploadDoc_update"){

        var errorMessage = "<span>Please Select Upload File<span>";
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


$('#dept_update').on('focusout', function() {
    var usertype = $('#dept_update').val();

    if (usertype.trim() == "") {
        callToolTip19('dept_update', 'show');
    }
    else{
        callToolTip19('dept_update', 'hide');
    }
});
$('#uploadDoc_update').on('focusout', function() {

    var usertype = $('#uploadDoc_update').val();

    if (usertype.trim() == "") {
        callToolTip19('uploadDoc_update','show');
    }else{
        callToolTip19('uploadDoc_update','hide');
    }
});


$('#dept').on('focus', function() {
    callToolTip18('dept', 'destroy');
});
$('#uploadDoc').on('focus', function() {
    callToolTip18('uploadDoc', 'destroy');
});

$('#dept_update').on('focus', function() {
    callToolTip19('dept_update', 'destroy');
});
$('#uploadDoc_update').on('focus', function() {
    callToolTip19('uploadDoc_update', 'destroy');
});


var addUploadCheck1 = function() {


    //console.log(emailExistCheck());
    indexError = 0;

//    if ($('#dept').val().trim() === '') {
//        callToolTip18('dept', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//    else {
//
//        indexError = 0;
//    }


     var  dept = document.getElementsByName('dept');

    if(dept.length<0)
    {


       callToolTip1('dept', 'show');
        if (indexError == 0) {

        }       indexError = indexError + 1;
    }



    if ($('#myFile').val().trim() === '') {
        callToolTip18('myFile', 'show');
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

$("#submit-btn").click(function() {
//alert("hiiieee");

//    addUploadSave1();
 if(!addUploadCheck1())
    {
        event.preventDefault();

    }else if(addUploadCheck1())
    {
        addUploadSave1();
    }

}).show();

var updateUploadCheck1 = function() {


    //console.log(emailExistCheck());
    indexError = 0;

//    if ($('#dept').val().trim() === '') {
//        callToolTip18('dept', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//    else {
//
//        indexError = 0;
//    }


     var  dept = document.getElementsByName('dept_update');

    if(dept.length<0)
    {


       callToolTip1('dept_update', 'show');
        if (indexError == 0) {

        }       indexError = indexError + 1;
    }



    if ($('#uploadDoc_update').val().trim() === '') {
        callToolTip18('uploadDoc_update', 'show');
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
$("#Update_ToneUpload").click(function() {

//    updateSetToneUpload();
 if(!updateUploadCheck1())
    {
        event.preventDefault();

    }else if(updateUploadCheck1())
    {
        updateSetToneUpload();
    }

}).show();

$("#resetbtn").click(function() {

    callToolTip18('dept', 'destroy');
   callToolTip18('myFile', 'destroy');
   callToolTip18('dept_update', 'destroy');
   callToolTip18('uploadDoc_update', 'destroy');


}).show();
