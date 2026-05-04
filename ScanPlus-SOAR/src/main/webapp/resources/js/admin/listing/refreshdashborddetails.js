/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Lan Agent Details------------------------
$(document).ready(function() {



    $("#dataTable1").DataTable();

    var serviceUrl = "refreshDashDet";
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
                    title: "Refresh Time"
                },
                {
                    title: "MiliSecond"
                },
                {
                    title: "Device Type"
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



function editRefreshTime(id) {
    callToolTip12('clear_marquee', 'destroy');
    callToolTip12('time_param', 'destroy');
    callToolTip12('type', 'destroy');
    $.ajax({
        type : 'POST',
        url : 'editRefreshTime',
        data :'id='+id
    }).done(function(data) {
       
        if(data==null){

            $('#error').val("Data is not found");

        }else{
            var userData=data.split(",");
            $('#devicetype_update').val(userData[0]);
            $('#refreshtime_update').val(userData[1]);
      
      
       
        
            $('#sr_no').val(id);
        //         
        
        
   
        }
    
    });
  
    
}





function deleteRefreshTime(srno) {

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
         
        var serviceUrl="deleteRefreshDashboard";
      
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
              
                window.location.href =base_url+"/admin/RefreshDashboard.jsp";
              
            //window.location.href ="http://localhost:8087/SecureITDesktopWar/admin/OwnerEscalationMatrix.jsp";

            }
        });
    })

    
}







function updateSetRefresh() {
   

    $.ajax({

        type : 'POST',
        url : 'updateRefresh',
        data : "&refreshtime=" + $('#refreshtime_update').val()
        + "&timeparamupdate=" + $('#timeparam_update').val()   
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
            window.location.href =base_url+"/admin/RefreshDashboard.jsp";
        }
    })
}


var addDashboardSave = function() {
    
    var serviceUrl ="addRefreshDashboard";

    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "type=" + $('#type').val()
        + "&clear_marquee=" + $('#clear_marquee').val()
        + "&time_param=" + $('#time_param').val()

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



var callToolTip12 = function(fieldName, status) {


    if (fieldName == "type") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Device Type<span>";
    }else if(fieldName == "clear_marquee"){

        var errorMessage = "<span>Please Enter Refresh Time<span>";
    }
    else if(fieldName == "time_param"){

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


//focus out
$('#type').on('focusout', function() {
    var usertype = $('#type').val();

    if (usertype.trim() == "") {
        callToolTip12('type', 'show');
    }
    else{
        callToolTip12('type', 'hide');
    }
});
$('#clear_marquee').on('focusout', function() {
    var usertype = $('#clear_marquee').val();

    if (usertype.trim() == "") {
        callToolTip12('clear_marquee', 'show');
    }
    else{
        callToolTip12('clear_marquee', 'hide');
    }
});
$('#time_param').on('focusout', function() {
    var usertype = $('#time_param').val();

    if (usertype.trim() == "") {
        callToolTip12('time_param', 'show');
    }
    else{
        callToolTip12('time_param', 'hide');
    }
});







var addDashboardCheck = function() {

    
    indexError = 0;

    if ($('#type').val().trim() === '') {
        callToolTip12('type', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
       
    }
    else {

        indexError = 0;
    }
    if ($('#clear_marquee').val().trim() === '') {
        callToolTip12('clear_marquee', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
        
    }
    else {

        indexError = 0;
    }
    if ($('#time_param').val().trim() === '') {
        callToolTip12('time_param', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
        
    }
    else {

        indexError = 0;
    }

   

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}







$("#submit-btn").click(function() {
//    if(addDashboardCheck())
//    {
//
//        addDashboardSave();
//    }
 if(!addDashboardCheck())
    {
        event.preventDefault();

    }else if(addDashboardCheck())
    {
       addDashboardSave();
    }

}).show();



var callToolTip3 = function(fieldName, status) {


    if(fieldName == "refreshtime_update"){

        var errorMessage = "<span>Please Enter Refresh Time<span>";
    }
    else if(fieldName == "timeparam_update"){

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



$('#refreshtime_update').on('focusout', function() {
    var usertype = $('#refreshtime_update').val();

    if (usertype.trim() == "") {
        callToolTip3('refreshtime_update', 'show');
    }
    else{
        callToolTip3('refreshtime_update', 'hide');
    }
});


$('#timeparam_update').on('focusout', function() {
    var usertype = $('#timeparam_update').val();

    if (usertype.trim() == "") {
        callToolTip3('timeparam_update', 'show');
    }
    else{
        callToolTip3('timeparam_update', 'hide');
    }
});


var updateDashboardCheck = function() {

    
    indexError = 0;

    if ($('#refreshtime_update').val().trim() === '') {
        callToolTip3('refreshtime_update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
       
    }
   
    if ($('#timeparam_update').val().trim() === '') {
        callToolTip3('timeparam_update', 'show');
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



$("#Update_SetRefresh").click(function() {
//      if(updateDashboardCheck())
//          {
//    updateSetRefresh();
//          }
    if(!updateDashboardCheck())
    {
        event.preventDefault();

    }else if(updateDashboardCheck())
    {
       updateSetRefresh();
    }

}).show();


$("#resetbtn").click(function() {
    callToolTip12('clear_marquee', 'destroy');
    callToolTip12('time_param', 'destroy');
    callToolTip12('type', 'destroy');
        
    
}).show();
 
 
 