

 
$(function() {   
  $('#ipadd').val(($('#ip').val()));
  $('#branchname').val(($('#branch').val()));
 
 
});


var callToolTip231 = function(fieldName, status) {

    if (fieldName == "type") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Type<span>";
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




// ----------------------------------Update--------------------------



//---------------------- End Update function----------------------


$('#type').on('focus', function() {
    callToolTip231('type', 'destroy');
});




//------------------- Update call function -----------------------------------
var callToolTipUpdate = function(fieldName, status) {
    if (fieldName == "usernameupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter User Name<span>";
    }else if (fieldName == "passwordupdate") {
        var errorMessage = "<span>Please Enter Password<span>";
    }
    else if (fieldName == "confirmpassupdate") {
        var errorMessage = "<span>Please Enter Confirm Password<span>";
    }
    else if (fieldName == "typeupdate") {
        var errorMessage = "<span>Please Select Type<span>";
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



var addBlacklistlistSave = function() {
    $('#spinner').show();
    var serviceUrl ="addnewblacklistapp";
//////alert($('#type').val())
   
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "hash=" + $('#hash').val()
        + "&branchname=" + $('#branchname').val()
        + "&application=" + $('#application').val()
        + "&ipadd=" + $('#ipadd').val(),
        
       
       
        success: function(data) {
  //   //alert (data)
                $('#spinner').hide();
            $("#submit_blacklist").show();   
            //$("#submit_White_load").hide();
            if(data==="insert")
            {
                swal({
                    title:"Insert!",
                    text:"Record Insert Successfully",
                    type:"success",
                    width: 300,
                
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
               
                        window.location.href =base_url+"/dashboard/WLBLDashboard.jsp";
                    }
                   
                });
            }
            else if(data==="duplicate")
            {
                swal({
                    title:"Duplicate!",
                    text:"Duplicate Record",
                    type:"warning",
                    width: 300,
                
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
               
                        window.location.href =base_url+"/dashboard/WLBLDashboard.jsp";
                    }
                   
                });
            }
            else if(data==="failuree")
            {
                    
                swal({
                    title:"Fail!",
                    text:"Client Not Communicating",
                    type:"error",
                    width: 300,
                
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
               
                        window.location.href =base_url+"/dashboard/WLBLDashboard.jsp";
                    }
                   
                })    
                    
            }
        
        }
    });
}
var addBlacklistCheck = function() {
    //alert("addblacklistcheck")
    var indexError=0;
 
   
    
  
    
//    if ($('#application').val().trim() === '') {
//        callToolTip59('application', 'show');
//        if (indexError == 0) {
//        //$('#lastName').focus();
//        }
//        indexError = indexError + 1;
//    } 
//     
//     
//    if ($('#hash').val().trim() === '') {
//        callToolTip59('hash', 'show');
//        if (indexError == 0) {
//        //$('#lastName').focus();
//        }
//        indexError = indexError + 1;
//    }else if(!ValidateHashCode($('#hash').val().trim())) {
//        indexError = indexError + 1;
//
//    } 
//alert(indexError)
    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}

$("#submit_blacklist").click(function() {
//alert("Submit Clicked ")
    if(!addBlacklistCheck())
    {
        event.preventDefault();
    }else if(addBlacklistCheck())
    {
     //   $("#submit_blacklist").hide();   
       // $("#submit_White_load").show();
        addBlacklistlistSave();
    }
   
}).show();



$("#resetbtn").click(function() {
   
    callToolTip59('branchname', 'destroy');
    callToolTip59('ipadd','destroy');
    callToolTip59('application', 'destroy');
    callToolTip59('hash', 'destroy');
    
    $('#hash').val("");
       
    $('#application').val("");
    $('#ipadd').val("");
    $('#branchname').val("");
    getIPA();
    
}).show();

$("#resetbtn").click(function() {

    callToolTip231('user', 'destroy');
    callToolTip231('type', 'destroy');
    callToolTip231('pass', 'destroy');
    callToolTip231('Cpass', 'destroy');
    callToolTip231('year', 'destroy');

}).show();




