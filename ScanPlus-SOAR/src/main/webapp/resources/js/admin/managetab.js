/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



//-------------------getting branch values------------------------

//var callToolTip45 = function(custName, status) {
//    if (fieldName == "custName") {
//        //$("#email").tooltip('destroy');
//        var errorMessage = "<span>Please enter Username<span>";
//    }
//
//
//    $("#" + fieldName).tooltip({
//        trigger : 'manual',
//        placement : 'top',
//        title : errorMessage,
//        animation : true,
//        delay : 1000,
//        html : true
//    });
//
//    if (status == "show") {
//
//        $("#" + custName).tooltip('show');
//
//    } else {
//        $("#" + custName).tooltip('hide');
//    }
//}
//
//
//var adduserCheck = function() {
//
//    if ($('#custName').val().trim() === '') {
//        callToolTip45('custName', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    } else {
//
//        indexError = 0;
//    }
// if ($('#admin').val().trim() === '') {
//        callToolTip45('admin', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    } else {
//
//        indexError = 0;
//    }
//     if ($('#superadmin').val().trim() === '') {
//        callToolTip45('superadmin', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    } else {
//
//        indexError = 0;
//    }
//     if ($('#reports').val().trim() === '') {
//        callToolTip45('reports', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    } else {
//
//        indexError = 0;
//    }
//     if ($('#dashboard').val().trim() === '') {
//        callToolTip45('dashboard', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    } else {
//
//        indexError = 0;
//    }
//
//
//
//    if (indexError > 0) {
//        return false;
//
//    } else {
//        return true;
//    }
//
//}


var adduserSave = function() {

    var serviceUrl ="addUser";
    console.log("inside userfield");
    alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "custName=" + $('#custName').val()
        +"&admin=" + $('#admin').val()
        +"&superadmin=" + $('#superadmin').val()
        +"&reports=" + $('#reports').val()
        +"&dashboard=" + $('#dashboard').val()
        
       
    }).done(function(data) {

        if(data=="success"){

            swal("Successfull","Your data has been inserted.","success")

        }
        else if(data=="exist")
        {
            swal("Exist","Your data Already Exist.",exist)

        }
        else
        {
            swal("UnSuccessfull","Your data Already Exist.",error)

        }
        $('#custName').val("")
    });
}
$("#submit-btn45").click(function() {

   
    

        adduserSave();
   
}).show();
