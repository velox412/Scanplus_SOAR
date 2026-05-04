/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


var callToolTip14 = function(fieldName, status) {
//alert(fieldName)
    if (fieldName == "custName") {
     //   alert("hello")
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select User Name<span>";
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

$('#custName').on('focusout', function() {
    var usertype = $('#custName').val();
//alert(usertype)
    if (usertype.trim() == "" || $('#custName').val().trim() === "null") {
        callToolTip14('custName', 'show');
    }
    else{
        callToolTip14('custName', 'hide');
    }
});

$('#custName').on('focus', function() {
    callToolTip14('custName', 'destroy');
});


var ManageTabChecks = function() {

  //    alert("insidemanagetabcheck ")
   //   alert($('#custName').val())
    indexError = 0;

    if ($('#custName').val().trim() === '' || $('#custName').val().trim() === "null") {
        callToolTip14('custName', 'show');
        alert("Please Select Username")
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

function ManageTabSaves() {
//alert("insidemanagetabsave")

     var l = window.location;
        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
        window.location.href =base_url+"/superadmin/ManageTab.jsp";
   //  window.location.href =base_url+"/admin/Parameters/PasswordReset.jsp";

}

$("#submit-btn45").click(function() {
//alert("inside submit")
    //
    //
        if(!ManageTabChecks())
        {
            event.preventDefault();
        }else  if(ManageTabChecks())
        {
    ManageTabSaves();
  //  alert("end submit")
  }

}).show();

$("#resetbtn15").click(function() {

    callToolTip14('custName', 'destroy');
    callToolTip14('admin', 'destroy');
    callToolTip14('modeparameter', 'destroy');
    callToolTip14('time', 'destroy');
    callToolTip14('time_param', 'destroy');

}).show();
