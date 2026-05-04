


   window.onload=function(){   
   ////alert("onload js show material");
       $.ajax({
                    url:"retriveMaterial",  //action name of struts
                    type:"POST",
                    dataType: 'json', 
                    
                    success: function(data22){
                        ////alert("success show user");
                       
                             $('#showMaterial').DataTable( {
                                
                                "lengthMenu": [[10, 50, 100, 500, 1000],[25, 50, 100, 500, "Max"]],
                                // "lengthMenu": [[10],[10]],
                                 "pageLength": 10,
                                   "info":false,
                            data:data22,
                            
                            } );
                            
                    },
                    
                
                });
    
       };
       
       
       function deleteMaterial(srno) {
    ////alert("in delete fun " + srno)

    $.ajax({
        url: "deleteMaterial", //action name of struts
        type: "POST",
       data: 'srno=' + srno,
        success: function(data22) {
           swal({
                title: "Successfully!",
                text: "Record Deleted successfully!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonText:
                'OK',
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/AddMaterial.jsp";
                },
                cancelButtonClass: "btn btn-danger m-l-10"

            })

        },
    });
}
        
        



function updateShowUser( )
{
    var a=arguments[0]
    var b=arguments[1]
    var c=arguments[2]
  
 
   $('#sr').val(a)
   $('#Matcode').val(b)
   $('#Matname').val(c)
   
    
}

var addDepartmentCheck = function() {
    
    indexError = 0;
    
    if ($('#Matcode').val() === '') {
        callToolTip4('Matcode', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    if ($('#Matname').val() === '') {
        callToolTip4('Matname', 'show');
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


$("#updateMaterial").click(function (e) 
{

if(!addDepartmentCheck())
{
    
}else if(addDepartmentCheck())
{
     $.ajax({
        url: "updateMaterial", //action name of struts
        type: "POST",
        data: 'sr=' + $('#sr').val()
                + '&Matcode=' + $('#Matcode').val()
                + '&Matname=' + $('#Matname').val(),
               
        success: function(data22) {
            ////alert("success update user");


swal({
                title: "Successfully!",
                text: "Record Inserted successfully!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonText:
                'OK',
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/AddMaterial.jsp";
                },
                cancelButtonClass: "btn btn-danger m-l-10"

            })

        },
    });
}   
    
});



////$(document).ready(function() {
//    $("#dataTable1").DataTable();
//    var serviceUrl = "deviceTypeDetails";
//    $.ajax(
//    {
//        type : 'POST',
//        url : serviceUrl,
//        dataType : 'json'
//
//    })
//    .done(
//        function(data) {
//            var a = $("#dataTable1").DataTable({
//                lengthChange : !1,
//                "processing" : true,
//                "pageLength" : 10,
//                data: data,
//                columns: [
//                {
//                    title: "Edit"
//                },
//                {
//                    title: "Delete"
//                },
//                {
//                    title: "Sr No"
//                },
//                {
//                    title: "Department Name"
//                }
//
//                ],
//
//                "oLanguage" : { 
//                    "sSearch" : "Search:"
//                },
//                buttons : [ "copy","excel", "pdf", "colvis" ]
//            });
//        });
//    $('#dataTable1').dataTable().fnDestroy();
//});

var callToolTip4 = function(fieldName, status){

    if (fieldName == "materialCode") {
        var errorMessage =  "<span>Please Enter Material Code<span>";
    }else if(fieldName == "materialName"){
        var errorMessage = "<span>Please Enter Material Name<span>";
    }
   else if (fieldName == "Matcode") {
        var errorMessage =  "<span>Please Enter Material Code<span>";
    }else if(fieldName == "Matname"){
        var errorMessage = "<span>Please Enter Material Name<span>";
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
$('#materialCode').on('focusout', function() {

    var usertype = $('#materialCode').val();

    if (usertype.trim() == "") {
        callToolTip4('materialCode','show');
    }else{
        callToolTip4('materialCode','hide');
    }
});
$('#materialName').on('focusout', function() {

    var usertype = $('#materialName').val();

    if (usertype.trim() == "") {
        callToolTip4('materialName','show');
    }else{
        callToolTip4('materialName','hide');
    }
});

$('#materialCode').on('focus', function() {
    callToolTip4('materialCode', 'destroy');
});
$('#materialName').on('focus', function() {
    callToolTip4('materialName', 'destroy');
});


var addMaterialCheck = function() {
    
    indexError = 0;
    
    if ($('#materialCode').val().trim() === '') {
        callToolTip4('materialCode', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
   if ($('#materialName').val().trim() === '') {
        callToolTip4('materialName', 'show');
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



var addmaterialsave = function() {
   
    var serviceUrl ="addmaterial";

    $.ajax({
        type : 'POST',
        url : serviceUrl,
        data : "materialCode=" + $('#materialCode').val()
                +"&materialName=" + $('#materialName').val()
    }).done(function(data){
        if(data=="success"){

            swal({
                title: "Successfully!",
                text: "Record Inserted successfully!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonText:
                'OK',
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/AddMaterial.jsp";
                },
                cancelButtonClass: "btn btn-danger m-l-10"

            })
        }
        
        else if(data=="exist")
        {
            swal("Exist","Your data Already Exist.","exist")

        }
        
        $('#materialCode').val("")
        $('#materialName').val("")
       
    });
}

$("#submit-btn").click(function() {

    if(!addMaterialCheck())
    {
        event.preventDefault();

    }else if(addMaterialCheck())
    {
        addmaterialsave();
    }
    
}).show();

//
//function deleteData_branch(srno){
//    swal({
//        title:"Are you sure?",
//        text:"You want to delete?<br>",
//        type:"warning",
//        width:350,
//        height:200,
//        showCancelButton:!0,
//        confirmButtonClass:"btn btn-success",
//        cancelButtonClass:"btn btn-danger m-l-10",
//        confirmButtonText:"Yes, Delete it!"
//    }).then(function(){
//
//        var serviceUrl="delete_Department";
//        $.ajax({
//
//            type : 'POST',
//            url : serviceUrl,
//            data :'srno='+srno
//
//        }).done(function(data) {
//
//            if(data=="success"){
//                swal("Deleted!","Your file has been deleted.","success")
//                var l = window.location;
//                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                window.location.href =base_url+"/admin/AddDeviceType.jsp";
//
//            }
//        });
//    })
//}
//
//
//function update_branch(id) {
//    callToolTip4('bname', 'destroy');
//    callToolTip4('deviceType', 'destroy');
//    $.ajax({
//        type : 'POST',
//        url : 'updateDepartmentRow',
//        data :'id='+id
//    }).done(function(data) {
//
//        if(data==null){
//
//            $('#error').val("Data not found");
//
//        }else{
//            var userData=data.split("`");
//            $('#bnameUpdate').val(userData[0]);
//            $('#deviceTypeUpdate').val(userData[1]);
//            $('#sr_no').val(userData[2]);
//            $("#modelDeviceType").modal("show");
//        }
//
//    });
//
//}
//
//
//
//var callToolTip5 = function(fieldName, status){
//
//    if (fieldName == "deptUpdate") {
//        var errorMessage =  "<span>Please Select Branch Name<span>";
//    }
//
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
//        $("#" + fieldName).tooltip('show');
//
//    } else {
//        $("#" + fieldName).tooltip('hide');
//    }
//}
//
//
//var updateDeviceCheck = function() {
//
//    indexError = 0;
//   
//    if ($('#deptUpdate').val() === '') {
//        callToolTip5('deptUpdate', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//   
//
//    if (indexError > 0) {
//        return false;
//
//    } else {
//        return true;
//    }
//}
//
//
//
////focus out
//
//$('#deptUpdate').on('focusout', function() {
//
//    var usertype = $('#deptUpdate').val();
//
//    if (usertype.trim() == "") {
//        callToolTip5('deptUpdate','show');
//    }else{
//        callToolTip5('deptUpdate','hide');
//    }
//});
//
//$('#deptUpdate').on('focus', function() {
//    callToolTip5('deptUpdate', 'destroy');
//});
//
//
//$("#update_deviceType_btn").click(function() {
//    if(!updateDeviceCheck())
//    {
//
//        event.preventDefault();
//    }
//    else if(updateDeviceCheck())
//    {
//
//        updateDeviceTypeSave();
//    }
//
//}).show();
//
//
//function updateDeviceTypeSave() {
//
//    $.ajax({
//
//        type : 'POST',
//        url : 'afterUpdateDeviceType',
//        data : "bnameUpdate=" + $('#bnameUpdate').val()
//        + "&deviceTypeUpdate=" + $('#deviceTypeUpdate').val()
//        + "&sr_no=" + $('#sr_no').val(),
//        success: function(data) {
//
//            if(data=="success"){
//                swal({
//                    title:"Successfully!",
//                    text:"Record Updated successfully!",
//                    type:"success",
//                    width: 300,
//                    showCancelButton:!0,
//                    confirmButtonClass:"btn btn-success",
//                    cancelButtonClass:"btn btn-danger m-l-10"
//                })
//            }else if(data=="exist"){
//                swal("Exist","Your data Already Exist.","exist")
//            }else{
//
//                swal({
//                    title:"Unsuccessfull!",
//                    text:"Record not updated!",
//                    type:"success",
//                    width: 300,
//                    showCancelButton:!0,
//                    confirmButtonClass:"btn btn-danger",
//                    cancelButtonClass:"btn btn-danger m-l-10"
//                })
//            }
//         
//            $('#deviceTypeUpdate').val("")
//            $('#bnameUpdate').val("")
//          
//            var l = window.location;
//            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//            window.location.href =base_url+"/admin/AddDeviceType.jsp";
//
//        }
//    })
//}

$("#resetbtn").click(function() {
   
    callToolTip4('materialName', 'destroy');
    callToolTip4('materialCode', 'destroy');
     $('#materialName').val("")
      $('#materialCode').val("")
}).show();



//======================Demo==================

function updateUser(id) {


    $.ajax({
        type : 'POST',
        url : 'updateUser',
        data :'id='+id
    }).done(function(data) {

        if(data==null){

            $('#error').val("Data is not fount");

        }else{

            var userData=data.split(",");

             $('#usernameupdate').val(userData[0]);
             $('#typeupdate').val(userData[1]);
            $('#sr_no').val(userData[2]);
            $("#modelUser").modal("show");

        }
//     }
    });

}





$("#update_user_btn").click(function() {
   if(!updateUserCheck())
    {
       event.preventDefault();
    }else if(updateUserCheck())
    {
        updateUserSave111();
    }
}).show();





function updateUserSave111() {
////alert("yes in UUS")
//    $('#materialCode').val();
//    ////alert($('#materialCode').val())
//    $('#materialName').val();
//    ////alert($('#materialName').val())
//    $('#sr_no').val();

    $.ajax({

        type : 'POST',
        url : 'updateUserSave',
        data : "usernameupdate=" + $('#usernameupdate').val()
        + "&passwordupdate=" + $('#passwordupdate').val()
        + "&confirmpassupdate=" + $('#confirmpassupdate').val()
        + "&typeupdate=" + $('#typeupdate').val()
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
            }


            else if(data=="exist"){
                swal({
                    title:"Exist!",
                    text:"Your Data Already Exist!",
                    type:"exist",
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
                    type:"error",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
            $('#usernameupdate').val("")
            $('#passwordupdate').val("")
            $('#confirmpassupdate').val("")
            $('#typeupdate').val("")
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/superadmin/AddUsers.jsp";
        }
    })
}

//new

 $("#Matcode").text({minDate: -1, maxDate: -2}).attr('readonly', 'readonly');
    $("#Matcode").prop('disabled', true);



 $("#Matcode").text({minDate: -1, maxDate: -2}).attr('readonly', 'readonly');
    $("#Matcode").prop('disabled', true);


