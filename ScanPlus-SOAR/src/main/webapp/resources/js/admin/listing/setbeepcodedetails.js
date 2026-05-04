/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Branch Details------------------------
$(document).ready(function() {
  
    $("#dataTable1").DataTable();

    var serviceUrl = "setbeepcodeDetails";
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
                "processing" : false,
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
                    title: "Device Name"
                },
               
                {
                    title: "Beep Code"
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

var addSetBeepSave = function() {
  
    var serviceUrl ="setbeepcode";

   // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "desktop=" + $('#desktop').val()
         + "&setbeepcode=" + $('#setbeepcode').val()
  
    }).done(function(msg){
//    {
//        alert(msg)
//        if (msg.status === 'success') {
//
//            window.location.href ="addBranch";
//        } else {
//            alert("Check Again");
//        //window.location.href = getBaseURL() + "register/show";
//        }
    });
}



function deleteSetBeepCode(srno) {
  
   swal({
        title:"Are you sure?",
        text:"You want to delete?<br>",
        type:"warning",
        width:350,
        height:200,
        showCancelButton:!0,
        confirmButtonClass:"btn btn-success",
        cancelButtonClass:"btn btn-danger m-l-10",
        confirmButtonText:"Yes, Delete it!"
    }).then(function(){
         
        var serviceUrl="deleteSetBeepCode";
      
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
              
                window.location.href =base_url+"/admin/SetBeepCode.jsp";
              
            //window.location.href ="http://localhost:8087/SecureITDesktopWar/admin/OwnerEscalationMatrix.jsp";

            }
        });
    })

    
}
//
//
function editSetBeepCode(id) {

callToolTip3('desktop', 'destroy');
         callToolTip3('setbeepcode', 'destroy');

     $.ajax({
        type : 'POST',
        url : 'editSetBeepCode',
        data :'id='+id
    }).done(function(data) {
     
         if(data==null){

            $('#error').val("Data is not found");

        }else{
         var userData=data.split(",");
        $('#desktoptype_update').val(userData[0]);
        $('#setbeepcode_update').val(userData[1]);
      
    
        
         $('#sr_no').val(id);
//         
        
        
   
        }
    
    });
  
    
}
//
//
//
//
//
function updateSetBeepCode() {
   

    $.ajax({

        type : 'POST',
        url : 'updateSetBeepCode',
        data : "&desktop=" + $('#desktoptype_update').val()
        + "&setbeepcode=" + $('#setbeepcode_update').val()   
        + "&srno=" + $('#sr_no').val(),      
        success: function(data) {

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
            }else{

                swal({
                    title:"Unsuccessfull!",
                    text:"Record Not Updated!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
            $('#desktoptype_update').val("")
            $('#setbeep_update').val("")
           
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/SetBeepCode.jsp";
        }
    })
}

var callToolTip3 = function(fieldName, status) {
    
    if (fieldName == "desktop") {
        //$("#email").tooltip('destroy');
         
                  
        var errorMessage = "<span>Please Select Device Name<span>";
       
       
    }else if (fieldName == "setbeepcode") {
        var errorMessage = "<span>Please Select Set Beep Code<span>";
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
$('#desktop').on('focusout', function() {
    var usertype = $('#desktop').val();

    if (usertype.trim() == "") {
        callToolTip3('desktop', 'show');
    }
    else{
        callToolTip3('desktop', 'hide');
    }
});
$('#setbeepcode').on('focusout', function() {

    var usertype = $('#setbeepcode').val();

    if (usertype.trim() == "") {
        callToolTip3('setbeepcode','show');
       }else{
           callToolTip3('setbeepcode','hide');
       }
});

$('#desktop').on('focus', function() {
    callToolTip3('desktop', 'destroy');
});
$('#setbeepcode').on('focus', function() {
    callToolTip3('setbeepcode', 'destroy');
});




var addSetBeepCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

   var deskchk = document.getElementsByName('desktop');
    if(deskchk.length<0)
    {
       
       
      callToolTip3('desktop', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    if ($('#setbeepcode').val().trim() === '') {
        callToolTip3('setbeepcode', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    

    if(indexError > 0) {
        return false;
 
    } else {
      
        return true;
    }
}









$("#submit-btn_beepcode").click(function() {
    
//if(addSetBeepCheck())
//    {
//        addSetBeepSave();
//    }
 if(!addSetBeepCheck())
    {
        event.preventDefault();

    }else if(addSetBeepCheck())
    {
       addSetBeepSave();
    }
    
}).show();




var callToolTip2 = function(fieldName, status) {
    
   
     if (fieldName == "setbeepcode_update") {
        var errorMessage = "<span>Please Select Set Beep Code<span>";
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



$('#setbeepcode_update').on('focusout', function() {

    var usertype = $('#setbeepcode_update').val();

    if (usertype.trim() == "") {
        callToolTip2('setbeepcode_update','show');
       }else{
           callToolTip2('setbeepcode_update','hide');
       }
});


$('#setbeepcode_update').on('focus', function() {
    callToolTip2('setbeepcode_update', 'destroy');
});




var updateSetBeepCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

  
    if ($('#setbeepcode_update').val().trim() === '') {
        callToolTip2('setbeepcode_update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    

    if(indexError > 0) {
        return false;
 
    } else {
      
        return true;
    }
}





$("#Update_SetBeepcode").click(function() {
//      if(updateSetBeepCheck())
//          {
//    updateSetBeepCode();
//          }
if(!updateSetBeepCheck())
    {
        event.preventDefault();

    }else if(updateSetBeepCheck())
    {
       updateSetBeepCode();
    }
    
}).show();

$("#resetbtn").click(function() {
    
        callToolTip3('desktop', 'destroy');
         callToolTip3('setbeepcode', 'destroy');
    
}).show();
 
 