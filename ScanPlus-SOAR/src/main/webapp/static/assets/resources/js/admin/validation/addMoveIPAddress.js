/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



var callToolTip_moveip = function(fieldName, status) {
    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }else if (fieldName == "move_ip") {
        var errorMessage = "<span>Please Select IP Address<span>";
    }else if (fieldName == "bname1") {
        var errorMessage = "<span>Please Select Move Branch Name<span>";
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
$('#bname').on('focusout', function() {
    var usertype = $('#bname').val();

    if (usertype.trim() == "") {
        callToolTip_moveip('bname', 'show');
    }
    else{
        callToolTip_moveip('bname', 'hide');
    }
});
$('#bname1').on('focusout', function() {
    var usertype = $('#bname1').val();

    if (usertype.trim() == "") {
        callToolTip_moveip('bname1', 'show');
    }
    else{
        callToolTip_moveip('bname1', 'hide');
    }
});
$('#move_ip').on('focusout', function() {
    var usertype = $('#move_ip').val();

    if (usertype.trim() == "") {
        callToolTip_moveip('move_ip', 'show');
    }
    else{
        callToolTip_moveip('move_ip', 'hide');
    }
});


$('#bname').on('focus', function() {
    callToolTip_moveip('bname', 'destroy');
});
$('#move_ip').on('focus', function() {
    callToolTip_moveip('move_ip', 'destroy');
});
$('#bname1').on('focus', function() {
    callToolTip_moveip('bname1', 'destroy');
});


var addMoveIPCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;
//alert("in check function");
    if ($('#move_ip').val() === '') {
  //      alert("in check function in if");
        callToolTip_moveip('move_ip', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {
//alert("in check function in else");
        indexError = 0;
    }
    if ($('#bname').val().trim() === '') {
  //      alert("in check function in if");
        callToolTip_moveip('bname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {
//alert("in check function in else");
        indexError = 0;
    }
    if ($('#bname1').val().trim() === '') {
        callToolTip_moveip('bname1', 'show');
  //      alert("in check function in if group");
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {
//alert("in check function in else group");
        indexError = 0;
    }
  //  alert(indexError)
    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}
var addMoveIPSave = function() {
  //  alert("add pc in group");

    var serviceUrl ="addMoveIP";

    //alert($('#move_ip').val())
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "move_ip=" + $('#move_ip').val()
        + "&bname1=" + $('#bname1').val()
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
}

$("#submit-btn").click(function() {
   // alert("on submit");
//    if(addMoveIPCheck())
//    {
//     //   alert("save function");
//        addMoveIPSave();
//    }
 if(!addMoveIPCheck())
    {
        event.preventDefault();

    }else if(addMoveIPCheck())
    {
       addMoveIPSave();
    }

}).show();

$("#resetbtn").click(function() {


    callToolTip_moveip('bname', 'destroy');

    callToolTip_moveip('move_ip', 'destroy');

    callToolTip_moveip('bname1', 'destroy');

   }).show();