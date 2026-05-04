/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
var callToolTip201 = function(fieldName, status) {

    if (fieldName == "pnames") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Policy Name<span>";
    }else if (fieldName == "commandss") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Commands<span>";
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

$('#pnames').on('focusout', function() {
    var usertype = $('#pnames').val();

    if (usertype.trim() == "") {
        callToolTip201('pnames', 'show');
    }
    else{
        callToolTip201('pnames', 'hide');
    }
});

$('#commandss').on('focusout', function() {
    var usertype = $('#commandss').val();

    if (usertype.trim() == "") {
        callToolTip201('commandss', 'show');
    }
    else{
        callToolTip201('commandss', 'hide');
    }
});


$('#pnames').on('focus', function() {
    callToolTip201('pnames', 'destroy');
});

$('#commandss').on('focus', function() {
    callToolTip201('commandss', 'destroy');
});

var AddCustomScriptCheck = function() {

    //  alert("AddFooterChecvhg ")
    indexError = 0;



    if ($('#pnames').val().trim() === '') {
        callToolTip201('pnames', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if ($('#commandss').val().trim() === '') {
        callToolTip201('commandss', 'show');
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




$( '#submit-btn99').click(function()
{
  if(!AddCustomScriptCheck())
        {
            event.preventDefault();
        }else  if(AddCustomScriptCheck())
        {
    AddCustomScriptSave();
  }

}).show();



 function AddCustomScriptSave() {
  $.ajax({

        type : 'POST',
        url : 'serviceURL9',
        data : "&pnames1=" + $('#pnames').val()

        + "&commandss1=" + $('#commandss').val(),

        success: function(data) {
         //   alert(data)

            if(data=="success"){

                swal({

                    title:"Successfully!",
                    text:"Record Updated Successfully!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
            else
                {

                swal({
                    title:"Unsuccessfull!",
                    text:"Record Already Exist!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
//            else{
//
//                swal({
//                    title:"Unsuccessfull!",
//                    text:"Record Not Updated!",
//                    type:"success",
//                    width: 300,
//                    showCancelButton:!0,
//                    confirmButtonClass:"btn btn-danger",
//                    cancelButtonClass:"btn btn-danger m-l-10"
//                })
//            }
          //  $('#setpopupdate').val("")
           // $('#poptypeupdate').val("")

//            var l = window.location;
//            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//            window.location.href =base_url+"/admin/SetPopUp.jsp";
        }
    })
 }

$("#resetbtn").click(function() {

    callToolTip201('pnames', 'destroy');
    callToolTip201('commandss', 'destroy');



}).show();