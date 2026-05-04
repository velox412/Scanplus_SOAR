/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Branch Details------------------------





var callToolTip21 = function(fieldName, status) {


    if (fieldName == "branch_name") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    else if(fieldName == "desktop"){

        var errorMessage = "<span>Please Select Desktop Type<span>";
    } else if(fieldName == "setbeep"){

        var errorMessage = "<span>Please Select Set Beep<span>";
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
        callToolTip21('branch_name', 'show');
    }
    else{
        callToolTip21('branch_name', 'hide');
    }
});

$('#setbeep').on('focusout', function() {
    var usertype = $('#setbeep').val();

    if (usertype.trim() == "") {
        callToolTip21('setbeep', 'show');
    }
    else{
        callToolTip21('setbeep', 'hide');
    }
});
$('#desktop').on('focusout', function() {
    var usertype = $('#desktop').val();

    if (usertype.trim() == "") {
        callToolTip21('desktop', 'show');
    }
    else{
        callToolTip21('desktop', 'hide');
    }
});




var SetBeepCheck= function() {


    
    indexError = 0;

   
  var  branchchks = document.getElementsByName('branch_name');
    if(branchchks.length<0)
    {
        
      
        callToolTip21('branch_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    //  for (i = 0; i < chks.length; i++){
    //      alert(chks.length)
    //    if (chks[i].checked){
    //        alert('item selected');
    //      //Here how i should alert selected values 
    //        
    //        return true;
    //    }else{
    //        alert('No item selected');
    //        return false;
    //    }
    //  }



    //    if ($('#branch_name').checked) {
    //        alert("Inside branch")
    //        callToolTip21('branch_name', 'show');
    //        if (indexError == 0) {
    //
    //        }
    //        indexError = indexError + 1;
    //
    //    }
    //    else {
    // 
    //        indexError = 0;
    //    }
   
   
    if ($('#setbeep').val().trim() === '') {
       
        callToolTip21('setbeep', 'show');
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


    //    if ($('#desktop').val().trim() === '') {
    //        callToolTip21('desktop', 'show');
    //        if (indexError == 0) {
    //
    //        }
    //        indexError = indexError + 1;
    //
    //    }
    //    else {
    //
    //        indexError = 0;
    //    }

    // alert(indexError)

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}



//var addSetBeepCheck = function() {
//    alert("save dashboard")
//    var serviceUrl ="setbeep";
//
//    // alert(serviceUrl)
//    $.ajax({
//
//        type : 'POST',
//        url : serviceUrl,
//        data : "branch_name=" + $('#branch_name').val()
//        + "&device=" + $('#device').val()
//        + "&setbep=" + $('#setbep').val()
//        + "&desktop=" + $('#desktop').val()
//
//    }).done(function(msg){
//        //    {
//        //        alert(msg)
//        //        if (msg.status === 'success') {
//        //
//        //            window.location.href ="addBranch";
//        //        } else {
//        //            alert("Check Again");
//        //        //window.location.href = getBaseURL() + "register/show";
//        //        }
//        });
//}

//$("#submit-btn").click(function() {
//    if(addSetBeepCheck())
//    {
//
//        addSetBeepSave();
//    }
//}).show();



$(document).ready(function() {
  
    $("#dataTable1").DataTable();

    var serviceUrl = "setbeepDetails";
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
                    title: "Branch Name"
                },
                {
                    title: "Device Name"
                },
               
                {
                    title: "Beep Status"
                },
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

var addSetBeepSave= function() {
  
    var serviceUrl ="setbeep";

    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "branch_name=" + $('#branch_name').val()
       + "&setbep=" + $('#setbeep').val()
        + "&desktop=" + $('#desktop').val()

        
    }).done(function(data){
        
       
     
        });
}



function deleteSetBeep(srno) {
  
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
         
        var serviceUrl="deleteSetBeep";
        
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
              
                window.location.href =base_url+"/admin/SetBeep.jsp";
              
            //window.location.href ="http://localhost:8087/SecureITDesktopWar/admin/OwnerEscalationMatrix.jsp";

            }
        });
    })

    
}


function editSetBeep(id) {
callToolTip21('branch_name', 'destroy');
      callToolTip21('device', 'destroy');
        callToolTip21('desktop', 'destroy');
         callToolTip21('setbeep', 'destroy');
    $.ajax({
        type : 'POST',
        url : 'editSetBeep',
        data :'id='+id
    }).done(function(data) {
    
        if(data==null){

            $('#error').val("Data is not found");

        }else{
            var userData=data.split(",");
           // alert(userData[2]);
            $('#branchname_update').val(userData[0]);
      
      
            $('#desktoptype_update').val(userData[2]);

            $('#setbeep_update').val(userData[3]);
            $('#sr_no').val(id);
        //         
        
        
   
        }
    
    });
  
    
}





function updateSetBeep() {
   

    $.ajax({

        type : 'POST',
        url : 'updateSetBeep',
        data : "&desktop=" + $('#desktoptype_update').val()
        + "&setbeep=" + $('#setbeep_update').val() 
        + "&branch=" + $('#branchname_update').val()  
     + "&device=" + $('#devicetype_update').val()  
        + "&srno=" + $('#sr_no').val(),      
        success: function(data) {

          

            $('#desktoptype_update').val("")
            $('#setbeep_update').val("")
           
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/SetBeep.jsp";
        }
    })
}

$("#submit-btn").click(function() {
//    if(SetBeepCheck())
//    {
//
//        addSetBeepSave();
//
//    }
 if(!SetBeepCheck())
    {
        event.preventDefault();

    }else if(SetBeepCheck())
    {
       addSetBeepSave();
    }
}).show();



var callToolTip3 = function(fieldName, status) {
    
    if (fieldName == "desktoptype_update") {
        //$("#email").tooltip('destroy');
         
                  
        var errorMessage = "<span>Please Select Device Name<span>";
       
       
    }else if (fieldName == "setbeep_update") {
        var errorMessage = "<span>Please Select SetBeep<span>";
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
$('#desktoptype_update').on('focusout', function() {
    var usertype = $('#desktoptype_update').val();

    if (usertype.trim() == "") {
        callToolTip3('desktoptype_update', 'show');
    }
    else{
        callToolTip3('desktoptype_update', 'hide');
    }
});
$('#setbeep_update').on('focusout', function() {

    var usertype = $('#setbeep_update').val();

    if (usertype.trim() == "") {
        callToolTip3('setbeep_update','show');
       }else{
           callToolTip3('setbeep_update','hide');
       }
});

$('#desktoptype_update').on('focus', function() {
    callToolTip3('desktoptype_update', 'destroy');
});
$('#setbeep_update').on('focus', function() {
    callToolTip3('setbeep_update', 'destroy');
});




var updateSetBeepCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#desktoptype_update').val().trim() === '') {
        callToolTip3('desktoptype_update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    if ($('#setbeep_update').val().trim() === '') {
        callToolTip3('setbeep_update', 'show');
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











$("#Update_SetBeep").click(function() {
//      if(updateSetBeepCheck())
//          {
//    updateSetBeep();
//          }
if(!updateSetBeepCheck())
    {
        event.preventDefault();

    }else if(updateSetBeepCheck())
    {
       updateSetBeep();
    }
    
}).show();


$("#resetbtn").click(function() {
     callToolTip21('branch_name', 'destroy');
      callToolTip21('device', 'destroy');
        callToolTip21('desktop', 'destroy');
         callToolTip21('setbeep', 'destroy');
    
}).show();
 