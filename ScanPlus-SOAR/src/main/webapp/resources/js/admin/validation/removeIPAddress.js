/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



var callToolTip_removeip = function(fieldName, status) {
    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }else if (fieldName == "move_ip") {
        var errorMessage = "<span>Please Select IP Address<span>";
    }
//    }else if (fieldName == "clearAll") {
//        var errorMessage = "<span>Please enter move branch name<span>";
//    }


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
$('#bname').on('focusout', function() {
    var usertype = $('#bname').val();

    if (usertype.trim() == "") {
        callToolTip_removeip('bname', 'show');
    }
    else{
        callToolTip_removeip('bname', 'hide');
    }
});
$('#clearAll').on('focusout', function() {
    var usertype = $('#clearAll').val();

    if (usertype.trim() == "") {
        callToolTip_removeip('clearAll', 'show');
    }
    else{
        callToolTip_removeip('clearAll', 'hide');
    }
});
$('#move_ip').on('focusout', function() {
    var usertype = $('#move_ip').val();

    if (usertype.trim() == "") {
        callToolTip_removeip('move_ip', 'show');
    }
    else{
        callToolTip_removeip('move_ip', 'hide');
    }
});


$('#bname').on('focus', function() {
    callToolTip_removeip('bname', 'destroy');
});
$('#move_ip').on('focus', function() {
    callToolTip_removeip('move_ip', 'destroy');
});
$('#bname1').on('focus', function() {
    callToolTip_removeip('bname1', 'destroy');
});

var x;
var addreMoveIPCheck = function() {
if ($('#clearAll').is(":checked"))
{
 x= $('#clearAll').val();
}
else{
    x="false";
}

    //console.log(emailExistCheck());
    indexError = 0;
//alert("in check function");
//    if ($('#move_ip').val() === '') {
//  //      alert("in check function in if");
//        callToolTip_removeip('move_ip', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//    else {
//alert("in check function in else");
//        indexError = 0;
//    }

    if ($('#bname').val().trim() === '') {
      //  alert("in check function in if");
        callToolTip_removeip('bname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {
//alert("in check function in else");
        indexError = 0;
    }

     var  move_ip = document.getElementsByName('move_ip');

    if(move_ip.length<0)
    {


       callToolTip_removeip('move_ip', 'show');
        if (indexError == 0) {

        }       indexError = indexError + 1;
    }
  // alert("clear all value:: "+ x)
    if (x === "false") {
      
        callToolTip_removeip('clearAll', 'show');
     //   alert("in check function in if group");
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {
//alert("in check function in else group");
        indexError = 0;
    }
  
    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}
var addreMoveIPSave = function() {
  //  alert("add pc in group");

    var serviceUrl ="addRemoveIP";

  //  alert($('#clearAll').val())
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "move_ip=" + $('#move_ip').val()
        + "&clearAll=" + x
    +"&bname=" + $('#bname').val()
    }).done(function(msg) {
//        alert(msg)
//        if (msg.status === 'success') {
//
//            window.location.href ="addGroup";
//        } else {
//            alert("Check Again");
//        //window.location.href = getBaseURL() + "register/show";
//        }
    });
}+

$("#submit-btn").click(function() {
    //alert("on submit");
//    if(addreMoveIPCheck())
//    {
//      //alert("save function");
//        addreMoveIPSave();-*
//    }
  if(!addreMoveIPCheck())
    {
        event.preventDefault();

    }else if(addreMoveIPCheck())
    {
       addreMoveIPSave();
    }
}).show();

$("#resetbtn").click(function() {

    callToolTip_removeip('bname', 'destroy');
    callToolTip_removeip('move_ip', 'destroy');
    callToolTip_removeip('clearAll', 'destroy');


}).show();
