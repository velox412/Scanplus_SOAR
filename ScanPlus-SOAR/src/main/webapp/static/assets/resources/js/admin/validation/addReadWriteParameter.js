/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "readWriteDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
            console.log("group"+data);
            //   alert(data);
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
                    title: "PC Name"
                },
                {
                    title: "IP Address"
                },
                {
                    title: "Device Name"
                },
                {
                    title: "Mode Of Access"
                },
                {
                    title: "Branch Name"
                },
                {
                    title: "Group Name"
                }
                ],

                "oLanguage" : { // the caption next to the search box
                    "sSearch" : "Search:"
                },
                buttons : [ "copy","excel", "pdf", "colvis" ]
            });


        });
    $('#dataTable1').dataTable().fnDestroy();
});





var callToolTip1 = function(fieldName, status) {
    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }else if (fieldName == "group_name") {
        var errorMessage = "<span>Please Select Group Name<span>";
    }
    else if (fieldName == "pcname") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }
    
     else if (fieldName == "to_restrict") {
        var errorMessage = "<span>Please Select Device Name<span>";
    }
    
     else if (fieldName == "mode_access") {
        var errorMessage = "<span>Please Select Mode Access<span>";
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
$('#bname').on('focusout', function() {
    var usertype = $('#bname').val();

    if (usertype.trim() == "") {
        callToolTip1('bname', 'show');
    }
    else{
        callToolTip1('bname', 'hide');
    }
});
$('#group_name').on('focusout', function() {
    var usertype = $('#group_name').val();

    if (usertype.trim() == "") {
        callToolTip1('group_name', 'show');
    }
    else{
        callToolTip1('group_name', 'hide');
    }
});
$('#pcname').on('focusout', function() {
    var usertype = $('#pcname').val();

    if (usertype.trim() == "") {
        callToolTip1('pcname', 'show');
    }
    else{
        callToolTip1('pcname', 'hide');
    }
});


$('#to_restrict').on('focusout', function() {
    var usertype = $('#to_restrict').val();

    if (usertype.trim() == "") {
        callToolTip1('to_restrict', 'show');
    }
    else{
        callToolTip1('to_restrict', 'hide');
    }
});
$('#mode_access').on('focusout', function() {
    var usertype = $('#mode_access').val();

    if (usertype.trim() == "") {
        callToolTip1('mode_access', 'show');
    }
    else{
        callToolTip1('mode_access', 'hide');
    }
});


$('#bname').on('focus', function() {
    callToolTip1('bname', 'destroy');
});
$('#pcname').on('focus', function() {
    callToolTip1('pcname', 'destroy');
});
$('#group_name').on('focus', function() {
    callToolTip1('group_name', 'destroy');
});


$('#to_restrict').on('focus', function() {
    callToolTip1('to_restrict', 'destroy');
});

$('#mode_access').on('focus', function() {
    callToolTip1('mode_access', 'destroy');
});

var addReadWriteCheck = function() {

   indexError = 0;

    var radios = document.getElementsByName("branch");

 

  
    if (radios[0].checked == true) 
    {
       
        if ($('#bname').val().trim() === '') {
            //      alert("in check function in if");
            callToolTip1('bname', 'show');
            if (indexError == 0) {

            }
            indexError = indexError + 1;
        }
    }
    else 
    {
            
           
     
        if ($('#group_name').val().trim() === '') {
            //      alert("in check function in if");
            callToolTip1('group_name', 'show');
            if (indexError == 0) {

            }
            indexError = indexError + 1;
        }
   
    }
    

    var  branchchks = document.getElementsByName('pcname');

    if(branchchks.length<0)
    {
        
    
       callToolTip1('pcname', 'show');
        if (indexError == 0) {

        }       indexError = indexError + 1;
    }
    
    
    
     if ($('#to_restrict').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('to_restrict', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
     if ($('#mode_access').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('mode_access', 'show');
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
var addExternalRestrictionSave = function() {

    var serviceUrl ="addReadWriteParameter";
    //alert("pcname=" + $('#pcname').val()
    //        + "&group_name=" + $('#group_name').val()
    //        +"&bname=" + $('#bname').val()
    //        +"&mode_access=" + $('#mode_access').val()
    //        +"&appname=" + $('#appname').val()
    //        )
    //    alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "pcname=" + $('#pcname').val()
        + "&group_name=" + $('#group_name').val()
        +"&bname=" + $('#bname').val()
        +"&mode_access=" + $('#mode_access').val()
        +"&to_restrict=" + $('#to_restrict').val(),
  success: function(data) {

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
            }
            
           else if(data=="update"){
                swal({
                    title:"Successfully!",
                    text:"Record Update successfully!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
            
            
            else{

                swal({
                    title:"Unsuccessfull!",
                    text:"Record not updated!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
    
   }
    })
}


$("#submit-btn").click(function() {
    
    
    if(!addReadWriteCheck())
    {
        event.preventDefault();
    }else if(addReadWriteCheck())
    {
        // alert("save function");
          addExternalRestrictionSave();
    }
    
    
       
}).show();

function deleteData_app_restrict(srno){
    //alert(srno);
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

        var serviceUrl="deleteRestrictReadWrite";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/Parameters/ReadWriteParameter.jsp";

            }
        });
    })
}
function update_appRetrict(id) {

    $.ajax({
        type : 'POST',
        url : 'updateReadWriteRow',
        data :'id='+id
    }).done(function(data) {
        //alert(data)
        if(data==null){

            $('#error').val("Data not found");

        }else{
        //    alert(data)
            var userData=data.split("`");
            $('#pcnameUpdate').val(userData[0]);
            $('#ipaddressupdate').val(userData[1]);
            $('#branchUpdate').val(userData[2]);
            $('#groupUpdate').val(userData[3]);            
            $('#to_restrict_update').val(userData[4]);
            $('#mode_access_update').val(userData[5]);
            $('#sr_no').val(userData[6]);
            $("#model_clipboard_drive").modal("show");
        }


    });

}




var callToolTip2 = function(fieldName, status) {
   
     if (fieldName == "to_restrict_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Device Name<span>";
    }
    
    else if (fieldName == "mode_access_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Mode Access<span>";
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


$('#to_restrict_update').on('focusout', function() {
    var usertype = $('#to_restrict_update').val();

    if (usertype.trim() == "") {
        callToolTip2('to_restrict_update', 'show');
    }
    else{
        callToolTip2('to_restrict_update', 'hide');
    }
});

$('#mode_access_update').on('focusout', function() {
    var usertype = $('#mode_access_update').val();

    if (usertype.trim() == "") {
        callToolTip2('mode_access_update', 'show');
    }
    else{
        callToolTip2('mode_access_update', 'hide');
    }
});
  
  



var updateReadWrieCheck = function() {


    indexError = 0;

  
     if ($('#to_restrict_update').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip2('to_restrict_update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    if ($('#mode_access_update').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip2('mode_access_update', 'show');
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











$("#update_raed_write_btn").click(function() {
    
if(!updateReadWrieCheck())
    {
        event.preventDefault();
    }else if(updateReadWrieCheck())
    {
        // alert("save function");
        updateDriveMonitoringSave();
    }    
    



}).show();



function updateDriveMonitoringSave() {

    $.ajax({

        type : 'POST',
        url : 'afterUpdateReadWrite',
        data : "pcnameUpdate=" + $('#pcnameUpdate').val()
        + "&ipaddressupdate=" + $('#ipaddressupdate').val()
        + "&branchUpdate=" + $('#branchUpdate').val()
        + "&groupUpdate=" + $('#groupUpdate').val()
        + "&mode_access_update=" + $('#mode_access_update').val()
        + "&to_restrict_update=" + $('#to_restrict_update').val()

        + "&sr_no=" + $('#sr_no').val(),
        success: function(data) {

            if(data=="success"){
                swal({
                    title:"Successfully!",
                    text:"Record Updated successfully!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }else{

                swal({
                    title:"Unsuccessfull!",
                    text:"Record not updated!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
            $('#pcnameUpdate').val("")
            $('#ipaddressupdate').val("")
            $('#groupUpdate').val("")
            $('#branchUpdate').val("")
            $('#mode_access_update').val("")
            $('#to_restrict_update').val("")

            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/Parameters/ReadWriteParameter.jsp";

        }
    })
}


$("#resetbtn").click(function() {
   
    callToolTip1('bname', 'destroy');
    callToolTip1('group_name', 'destroy');
    callToolTip1('pcname', 'destroy');
    callToolTip1('to_restrict', 'destroy');
    callToolTip1('mode_access', 'destroy');
  
      $( "#branch_wise" ).show( "slow", function() {
        });
    brach_name();
    $( "#group_wise" ).hide( "fast", function() {
        });

}).show();

