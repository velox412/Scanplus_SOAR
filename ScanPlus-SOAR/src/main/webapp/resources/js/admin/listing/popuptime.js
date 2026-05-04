/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Lan Agent Details------------------------
$(function () {



    $("#dataTable1").DataTable();

    var serviceUrl = "refreshPopuptime";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'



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
                    title: "Device Name"
                },
                {
                    title: " Time Milisecond"
                }
                ,
                {
                    title: " Time"
                }
                ,
                {
                    title: "Proper Device"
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


function updatePopUpTime() {
    
    

   

    $.ajax({

        type : 'POST',
        url : 'updatePopUpTime',
        data : "&time=" + $('#time_update').val()
        + "&timeparam=" + $('#time_paramupdate').val()   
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
            $('#setpopupdate').val("")
            $('#poptypeupdate').val("")
           
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/SetPopUp.jsp";
        }
    })
}



function deletePopUpTime(srno) {
   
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
         
        var serviceUrl="deletePopUpTime";
       
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
              
                window.location.href =base_url+"/admin/PopUpTime.jsp";
              
            //window.location.href ="http://localhost:8087/SecureITDesktopWar/admin/OwnerEscalationMatrix.jsp";

            }
        });
    })

    
}

function editPopUpTime(id) {

//    callToolTip112('type', 'destroy');
    callToolTip112('clear_marquee', 'destroy');
    callToolTip112('time_param', 'destroy');
    callToolTip112('desktop', 'destroy');



    $.ajax({
        type : 'POST',
        url : 'editPopUpTime',
        data :'id='+id
    }).done(function(data) {
      
        if(data==null){

            $('#error').val("Data is not found");

        }else{
            var userData=data.split(",");
         
            $('#devicetype_update').val(userData[0]);
           
            $('#time_update').val(userData[2]);
            $('#devicename_update').val(userData[3]);
         
            $('#sr_no').val(id);
        //         
        
        
   
        }
    
    });
  
    
}




var callToolTip112 = function(fieldName, status) {


//    if (fieldName == "type") {
//        
//        var errorMessage = "<span>Please Select Refresh Type<span>";
//    }else 
        
    if(fieldName == "clear_marquee"){
        

        var errorMessage = "<span>Please Enter Refresh Time<span>";
    }
    else if(fieldName == "time_param"){

        var errorMessage = "<span>Please Select Time Extension<span>";
    }

    else if(fieldName == "desktop"){

        var errorMessage = "<span>Please Select Desktop Type<span>";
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


////focus out
//$('#type').on('focusout', function() {
//    var usertype = $('#type').val();
//
//    if (usertype.trim() == "") {
//        callToolTip112('type', 'show');
//    }
//    else{
//        callToolTip112('type', 'hide');
//    }
//});
$('#clear_marquee').on('focusout', function() {
    var usertype = $('#clear_marquee').val();

    if (usertype.trim() == "") {
        callToolTip112('clear_marquee', 'show');
    }
    else{
        callToolTip112('clear_marquee', 'hide');
    }
});
$('#time_param').on('focusout', function() {
    var usertype = $('#time_param').val();

    if (usertype.trim() == "") {
        callToolTip112('time_param', 'show');
    }
    else{
        callToolTip112('time_param', 'hide');
    }
});
$('#desktop').on('focusout', function() {
    var usertype = $('#desktop').val();

    if (usertype.trim() == "") {
        callToolTip112('desktop', 'show');
    }
    else{
        callToolTip112('desktop', 'hide');
    }
});


var addPopCheck = function() {
   

    indexError = 0;

//    if ($('#type').val().trim() === '') {
//        callToolTip112('type', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//
//    }
    
    if ($('#clear_marquee').val().trim() === '') {
        callToolTip112('clear_marquee', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }
   
    if ($('#time_param').val().trim() === '') {
        callToolTip112('time_param', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }
   
    var deskchks = document.getElementsByName('desktop');
    if(deskchks.length<0)
    {
       
       
        callToolTip21('desktop', 'show');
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



var addPopSave = function() {
   
    var serviceUrl ="addPopTime";

    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data :"&clear_marquee=" + $('#clear_marquee').val()
        + "&time_param=" + $('#time_param').val()
        + "&desktop=" + $('#desktop').val()
        

    }).done(function(msg){

        });
}
$("#submit-btn").click(function() {
//    if(addPopCheck())
//    {
//
//        addPopSave();
//    }
if(!addPopCheck())
    {
        event.preventDefault();

    }else if(addPopCheck())
    {
       addPopSave();
    }


}).show();


var callToolTip2 = function(fieldName, status) {


    if(fieldName == "time_update"){

        var errorMessage = "<span>Please Enter Refresh Time<span>";
    }
    else if(fieldName == "time_paramupdate"){

        var errorMessage = "<span>Please Select Time Extension<span>";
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



$('#time_update').on('focusout', function() {
    var usertype = $('#time_update').val();

    if (usertype.trim() == "") {
        callToolTip2('time_update', 'show');
    }
    else{
        callToolTip2('time_update', 'hide');
    }
});

$('#time_paramupdate').on('focusout', function() {
    var usertype = $('#time_paramupdate').val();

    if (usertype.trim() == "") {
        callToolTip2('time_paramupdate', 'show');
    }
    else{
        callToolTip2('time_paramupdate', 'hide');
    }
});



var updatePopCheck = function() {
   

    indexError = 0;

    
    if ($('#time_update').val().trim() === '') {
        callToolTip2('time_update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }
   
    if ($('#time_paramupdate').val().trim() === '') {
        callToolTip2('time_paramupdate', 'show');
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





$("#Update_PopUpTime").click(function() {
//    if(updatePopCheck())
//    {
//        updatePopUpTime();
//    }
if(!updatePopCheck())
    {
        event.preventDefault();

    }else if(updatePopCheck())
    {
       updatePopUpTime();
    }
    
}).show();



$("#resetbtn").click(function() {
//    callToolTip112('type', 'destroy');
    callToolTip112('clear_marquee', 'destroy');
    callToolTip112('time_param', 'destroy');
    callToolTip112('desktop', 'destroy');
    
}).show();