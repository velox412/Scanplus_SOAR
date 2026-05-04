/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


var callToolTip203 = function(fieldName, status) {

    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }else if (fieldName == "pcname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Computer Name<span>";
    }
    else if (fieldName == "myFile") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select File<span>";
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

$('#bname').on('focusout', function() {
    var usertype = $('#bname').val();

    if (usertype.trim() == "") {
        callToolTip203('bname', 'show');
    }
    else{
        callToolTip203('bname', 'hide');
    }
});

$('#pcname').on('focusout', function() {
    var usertype = $('#pcname').val();

    if (usertype.trim() == "") {
        callToolTip203('pcname', 'show');
    }
    else{
        callToolTip203('pcname', 'hide');
    }
});

$('#myFile').on('focusout', function() {
    var usertype = $('#myFile').val();

    if (usertype.trim() == "") {
        callToolTip203('myFile', 'show');
    }
    else{
        callToolTip203('myFile', 'hide');
    }
});

$('#bname').on('focus', function() {
    callToolTip203('bname', 'destroy');
});

$('#pcname').on('focus', function() {
    callToolTip203('pcname', 'destroy');
});

$('#myFile').on('focus', function() {
    callToolTip203('myFile', 'destroy');
});


var BatchScriptCheck = function() {

    //  alert("AddFooterChecvhg ")
    indexError = 0;


    if ($('#bname').val().trim() === '') {
        callToolTip203('bname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if ($('#myFile').val().trim() === '') {
        callToolTip203('myFile', 'show');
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

//function BatchScriptSave() {
//
//    var serviceUrl ="batchscriptvalid";
//
//    $.ajax({
//
//        type : 'POST',
//        url : serviceUrl,
//        data : "branchname=" + $('#bname').val()
//        +"&pcname=" + $('#pcname').val()
//        +"&myFile=" + $('#myFile').val()
//
//    }).done(function(data) {
//          //  alert(data)
//
//
//    })
//     var l = window.location;
//        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//        window.location.href =base_url+"/admin/Parameters/BatchScript.jsp";
//   //  window.location.href =base_url+"/admin/Parameters/PasswordReset.jsp";
//
//}
//
//$("#submit-btn").click(function() {
//
//    //
//    //
//        if(!BatchScriptCheck())
//        {
//            event.preventDefault();
//        }else  if(BatchScriptCheck())
//        {
//    BatchScriptSave();
//  }
//
//}).show();


$("#resetbtn").click(function() {

    callToolTip203('bname', 'destroy');
    callToolTip203('pcname', 'destroy');
    callToolTip203('myFile', 'myFile');

   

}).show();