
var callToolTip01 = function(fieldName, status) {
    
    if (fieldName == "branch_name") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
//    else if (fieldName == "device") {
//        var errorMessage = "<span>Please Select Device Name<span>";
//    }
    else if (fieldName == "desktop") {
        var errorMessage = "<span>Please Select Desktop Name<span>";
    }
    else if (fieldName == "setpop") {
        var errorMessage = "<span>Please Select Set PopUp <span>";
    }
    else if (fieldName == "poptype") {
        var errorMessage = "<span>Please Select PopUp Type <span>";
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
$('#branch_name').on('focusout', function() {
    var usertype = $('#branch_name').val();

    if (usertype.trim() == "") {
        callToolTip01('branch_name', 'show');
    }
    else{
        callToolTip01('branch_name', 'hide');
    }
});
//$('#device').on('focusout', function() {
//
//    var usertype = $('#device').val();
//
//    if (usertype.trim() == "") {
//        callToolTip01('device','show');
//    }else{
//        callToolTip01('device','hide');
//    }
//});
$('#desktop').on('focusout', function() {

    var usertype = $('#desktop').val();

    if (usertype.trim() == "") {
        callToolTip01('desktop','show');
    }else{
        callToolTip01('desktop','hide');
    }
});
$('#setpop').on('focusout', function() {

    var usertype = $('#setpop').val();

    if (usertype.trim() == "") {
        callToolTip01('setpop','show');
    }else{
        callToolTip01('setpop','hide');
    }
});
$('#poptype').on('focusout', function() {

    var usertype = $('#poptype').val();

    if (usertype.trim() == "") {
        callToolTip01('poptype','show');
    }else{
        callToolTip01('poptype','hide');
    }
});





$('#branch_name').on('focus', function() {
    callToolTip01('branch_name', 'destroy');
});
//$('#device').on('focus', function() {
//    callToolTip01('device', 'destroy');
//});
$('#desktop').on('focus', function() {
    callToolTip01('desktop', 'destroy');
});
$('#setpop').on('focus', function() {
    callToolTip01('setpop', 'destroy');
});
$('#poptype').on('focus', function() {
    callToolTip01('poptype', 'destroy');
});






var addSetPopUpCheck1 = function() {
    
   indexError = 0;
 
    var  branchchks = document.getElementsByName('branch_name');
    if(branchchks.length<0)
    {
        
      
        callToolTip01('branch_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
//    if ($('#device').val().trim() === '') {
//        callToolTip01('device', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
   
     var deskchks = document.getElementsByName('desktop');
    if(deskchks.length<0)
    {
       
       
        callToolTip01('desktop', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
    if ($('#setpop').val().trim() === '') {
        callToolTip01('setpop', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
    if ($('#poptype').val().trim() === '') {
        callToolTip01('poptype', 'show');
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



var addSetPopUpSave = function() {
   
    var serviceUrl ="setpopup1";

   
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "branch_name=" + $('#branch_name').val()
//        + "&device=" + $('#device').val()
        + "&desktop=" + $('#desktop').val()
        + "&setpop=" + $('#setpop').val()
        + "&poptype=" + $('#poptype').val()
    }).done(function(msg){
       
       
        });
}

$("#submit_popup-btn").click(function() {
  
//if(addSetPopUpCheck1())
//    {
//
//        addSetPopUpSave();
//    }
if(!addSetPopUpCheck1())
    {
        event.preventDefault();

    }else if(addSetPopUpCheck1())
    {
       addSetPopUpSave();
    }
}).show();

$("#resetbtn").click(function() {
   
  
    callToolTip01('branch_name', 'destroy');

//    callToolTip01('device', 'destroy');

    callToolTip01('desktop', 'destroy');

    callToolTip01('setpop', 'destroy');

    callToolTip01('poptype', 'destroy');


}).show();


/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Branch Details------------------------
$(function () {
    $("#dataTable1").DataTable();
   
var serviceUrl = "setpopupDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'
//        data : "branch_name=" + $('#branch_name').val()
//        + "&device=" + $('#device').val()

    })
    .done(
        function(data) {
         
           // console.log("SHITAL="+data);
            var a = $("#dataTable1").DataTable({

                lengthChange : !1,
                "processing" : true,
                // "dom": 'rt',
                "pageLength" : 10,
                data: data,
                columns: [
                    
                {
                    title: "Edit"
                },
                {
                    title: "Delete"
                },
                {
                    title: "Sr No"
                },
                {
                    title: "Branch Name"
                },
                {
                    title: "Device Name"
                },
                {
                    title: "Proper Device"
                },
                {
                    title: "Set Popup"
                },
                {
                    title: "PopUp Type"
                }

                ],

                            "oLanguage" : { // the caption next to the search box
                                "sSearch" : "Search:"
                            },
                          buttons : [ "copy","excel", "pdf", "colvis" ]
            });

//                    a.buttons().container().appendTo(
//                        "#datatable-buttons_wrapper .col-md-6:eq(0)")



        });
    $('#dataTable1').dataTable().fnDestroy();
});

function editSetPopUp(id) {
  callToolTip01('branch_name', 'destroy');

//    callToolTip01('device', 'destroy');

    callToolTip01('desktop', 'destroy');

    callToolTip01('setpop', 'destroy');

    callToolTip01('poptype', 'destroy');
     $.ajax({
        type : 'POST',
        url : 'editSetPopUp',
        data :'id='+id
    }).done(function(data) {
         if(data==null){

            $('#error').val("Data is not found");

        }else{
         var userData=data.split(",");
        $('#branch_nameupdate').val(userData[0]);
//         $('#device_update').val(userData[1]);
         $('#desktopupdate').val(userData[2]);
          $('#setpopupdate').val(userData[3]);
           $('#poptypeupdate').val(userData[4]);
         $('#sr_no').val(id);
//         
        
        
   
        }
    
    });
  
    
}

function deletSetPopUp(srno) {
    
  
   
    
    swal({
        title:"Are you sure?",
        text:"You want to delete?<br>",
        type:"warning",
        width:350,
        height:100,
        showCancelButton:!0,
        confirmButtonClass:"btn btn-success",
        cancelButtonClass:"btn btn-danger m-l-10",
        confirmButtonText:"Yes, Delete it!"
    }).then(function(){
        
        var serviceUrl="deleteSetPopUp";
      
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
              
                window.location.href =base_url+"/admin/SetPopUp.jsp";
              
            //window.location.href ="http://localhost:8087/SecureITDesktopWar/admin/OwnerEscalationMatrix.jsp";

            }
        });
    })

    
}






function updateSetPopUp() {
    
    

   

    $.ajax({

        type : 'POST',
        url : 'updateSetPopUp',
        data : "&setpopup=" + $('#setpopupdate').val()
        + "&popuptype=" + $('#poptypeupdate').val()   
        + "&srno=" + $('#sr_no').val(),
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
            $('#setpopupdate').val("")
            $('#poptypeupdate').val("")
           
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/SetPopUp.jsp";
        }
    })
}

var callToolTip2 = function(fieldName, status) {
    
  
     if (fieldName == "setpopupdate") {
        var errorMessage = "<span>Please Select Set PopUp <span>";
    }
    else if (fieldName == "poptypeupdate") {
        var errorMessage = "<span>Please Select PopUp Type <span>";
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




$('#setpopupdate').on('focusout', function() {

    var usertype = $('#setpopupdate').val();

    if (usertype.trim() == "") {
        callToolTip2('setpopupdate','show');
    }else{
        callToolTip2('setpopupdate','hide');
    }
});
$('#poptypeupdate').on('focusout', function() {

    var usertype = $('#poptypeupdate').val();

    if (usertype.trim() == "") {
        callToolTip2('poptypeupdate','show');
    }else{
        callToolTip2('poptypeupdate','hide');
    }
});





$('#setpopupdate').on('focus', function() {
    callToolTip2('setpopupdate', 'destroy');
});
$('#poptypeupdate').on('focus', function() {
    callToolTip2('poptypeupdate', 'destroy');
});






var updateSetPopUpCheck = function() {
   indexError = 0;

    
    if ($('#setpopupdate').val().trim() === '') {
        callToolTip2('setpopupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
    if ($('#poptypeupdate').val().trim() === '') {
        callToolTip2('poptypeupdate', 'show');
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



$("#Update_SetPopUp").click(function() {
//      if(updateSetPopUpCheck())
//          {
//    updateSetPopUp();
//          }
if(!updateSetPopUpCheck())
    {
        event.preventDefault();

    }else if(updateSetPopUpCheck())
    {
       updateSetPopUp();
    }
    
}).show();



