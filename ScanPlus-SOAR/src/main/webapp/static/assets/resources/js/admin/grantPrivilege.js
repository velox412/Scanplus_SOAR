/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

var callToolTip202 = function(fieldName, status) {

    if (fieldName == "branch_name") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }else if (fieldName == "computer") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Computer Name<span>";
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


$('#branch_name').on('focusout', function() {
    var usertype = $('#branch_name').val();

    if (usertype.trim() == "") {
        callToolTip202('branch_name', 'show');
    }
    else{
        callToolTip202('branch_name', 'hide');
    }
});

$('#computer').on('focusout', function() {
    var usertype = $('#computer').val();

    if (usertype.trim() == "") {
        callToolTip202('computer', 'show');
    }
    else{
        callToolTip202('computer', 'hide');
    }
});


$('#branch_name').on('focus', function() {
    callToolTip202('branch_name', 'destroy');
});

$('#computer').on('focus', function() {
    callToolTip202('computer', 'destroy');
});

var GrantCheck = function() {

    //  alert("AddFooterChecvhg ")
    indexError = 0;

    if ($('#branch_name').val().trim() === '') {
        callToolTip202('branch_name', 'show');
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



$( '#submit-btn').click(function()
{

   if(!GrantCheck())
        {
            event.preventDefault();
        }else  if(GrantCheck())
        {
    GrantSave();
  }

}).show();



 function GrantSave() {
    var serviceURL5= 'serviceURL5';
   // alert($( '#branch_name').val());
  //  alert($( '#pcname').val());
           $.ajax({

        type : 'POST',
        url : serviceURL5,
        data : "branch_name=" + $('#branch_name').val()
        + "&computer=" + $('#pcname').val()
    }).done(function(data){

    
         if(data=="success"){
                swal({
                    title:"Successfully!",
                    text:"Record Insert successfully!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }else{

                swal({
                    title:"Exist!",
                    text:"Data Already Exist!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
    });

 }

$("#resetbtn").click(function() {

    callToolTip202('branch_name', 'destroy');
    callToolTip202('computer', 'destroy');



}).show();