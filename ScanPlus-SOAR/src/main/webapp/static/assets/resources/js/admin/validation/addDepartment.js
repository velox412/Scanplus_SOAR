

var callToolTip4 = function(fieldName, status){

    if (fieldName == "deptName") {
        var errorMessage =  "<span>Please Enter Department Name<span>";
    }else if (fieldName == "deptCode") {
        var errorMessage =  "<span>Please Enter Department Code<span>";
    }
       if (fieldName == "deptNameUpdate") {
        var errorMessage =  "<span>Please Enter Department Name<span>";
    }else if (fieldName == "deptCodeUpdate") {
        var errorMessage =  "<span>Please Enter Department Code<span>";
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
$('#deptName').on('focusout', function() {

    var usertype = $('#deptName').val();

    if (usertype.trim() == "") {
        callToolTip4('deptName','show');
    }else{
        callToolTip4('deptName','hide');
    }
});

$('#deptCode').on('focusout', function() {

    var usertype = $('#deptCode').val();

    if (usertype.trim() == "") {
        callToolTip4('deptCode','show');
    }else{
        callToolTip4('deptCode','hide');
    }
});

$('#deptName').on('focus', function() {
    callToolTip4('deptName', 'destroy');
});
$('#deptCode').on('focus', function() {
    callToolTip4('deptCode', 'destroy');
});


var addDepartmentCheck = function() {
    
    indexError = 0;
    
    if ($('#deptName').val().trim() === '') {
        callToolTip4('deptName', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#deptCode').val().trim() === '') {
        callToolTip4('deptCode', 'show');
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



var addDepartmentSave = function() {
   
    var serviceUrl ="adddepartment";

    $.ajax({
        type : 'POST',
        url : serviceUrl,
        data : "deptName=" + $('#deptName').val()
                +"&deptCode=" + $('#deptCode').val()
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
                    window.location.href = base_url + "/admin/AddDepartment.jsp";
                },
                cancelButtonClass: "btn btn-danger m-l-10"

            })
        }
        
        else if(data=="exist")
        {
            swal("Exist","Your data Already Exist.","exist")

        }
        
        $('#deptName').val("")
       
    });
}

$("#submit-btn").click(function() {

    if(!addDepartmentCheck())
    {
        event.preventDefault();

    }else if(addDepartmentCheck())
    {
        addDepartmentSave();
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
   
    callToolTip4('deptName', 'destroy');
    $('#deptName').val("");
    
    callToolTip4('deptCode', 'destroy');
    $('#deptCode').val("");
    
}).show();



//by aartiii

$(document).ready(function() {
//alert("datatable")
    $("#dataTable1").DataTable();
    var serviceUrl = "departmentdetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
       // alert("table dataaaaa"+data);
       $('#dataTable1').dataTable().fnDestroy();
            var a = $("#dataTable1").DataTable({
                "lengthMenu": [[10, 50, 100, 500, 1000], [25, 50, 100, 500, "Max"]],
                         "pageLength": 10,
                         "info":false,
                lengthChange : !1,
                "processing" : true,
              
                data: data,
                columns: [
                {
                    title: "Actions"
                },
                {
                    title: "Department Code"
                },
                {
                    title: "Department Name"
                },
                


                ],

                "oLanguage" : { 
                    "sSearch" : "Search:"
                },
                buttons : [ "copy","excel", "pdf", "colvis" ]
            });
        });
   
});

function update_department(id) {
  //  alert("update dept");
    
    $.ajax({
        type : 'POST',
        url : 'update_dept_row',
        data :'id='+id
    }).done(function(data) {
   //  alert(data)
        if(data==null){

            $('#error').val("Data not found");

        }else{
            
            var userData=data.split("`");
            $('#deptNameUpdate').val(userData[1]);
            $('#deptCodeUpdate').val(userData[2]);
          //  $('#locationUpdate').val(userData[3]);
            $('#sr_no').val(userData[0]);
            
            $("#modelDeviceType").modal("show");
            
            callToolTip4('deptName', 'destroy');
            callToolTip4('deptcode', 'destroy');
           // callToolTip4('location', 'destroy');
        }

    });

}

//function updateDeptSave() {
// var deptNameUpdate = $.trim($('#deptNameUpdate').val());
//var deptCodeUpdate = $.trim($('#deptCodeUpdate').val());
//    // Check if empty of not
//    if (deptNameUpdate  === '') {
//        swal("Please","Update All Details","exist");
//        return false;
//    }
//    if (deptCodeUpdate  === '') {
//        swal({
//                    title:"Empty Details!",
//                    text:"Please Update All Records ",
//                    type:"error",
//                    width: 300,
//                    showCancelButton:!0
//                    
//                });
//        return false;
//    }
//    $.ajax({
//
//        type : 'POST',
//        url : 'updateDeptSave',
//        data : "deptName=" + $('#deptNameUpdate').val()
//                +"&deptCode=" + $('#deptCodeUpdate').val()
//
//                + "&sr_no=" + $('#sr_no').val(),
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
//                    cancelButtonClass:"btn btn-danger m-l-10",
//                    preConfirm: function () {
//                        var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                         window.location.href =base_url+"/admin/AddDepartment.jsp";
//                    }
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
//                    cancelButtonClass:"btn btn-danger m-l-10",
//                    preConfirm: function () {
//                        var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                         window.location.href =base_url+"admin/AddDepartment.jsp";
//                    }
//                })
//            }
//         
//           
//
//        }
//    })
//}



function updateDeptSave() {
    //alert("updte dept save")
    var deptNameUpdate = $.trim($('#deptNameUpdate').val());
var deptCodeUpdate = $.trim($('#deptCodeUpdate').val());
    // Check if empty of not
    if (deptNameUpdate  === '') {
        swal({
                    title:"Empty Details!",
                    text:"Please Update All Records ",
                    type:"error",
                    width: 300,
                    showCancelButton:!0
                    
                });
        return false;
    }
    if (deptCodeUpdate  === '') {
        swal({
                    title:"Empty Details!",
                    text:"Please Update All Records ",
                    type:"error",
                    width: 300,
                    showCancelButton:!0
                    
                });
        return false;
    }
//alert("updatee dsvave");
    $.ajax({

        type : 'POST',
        url : 'updateDeptSave',
        data : "deptName=" + $('#deptNameUpdate').val()
                +"&deptCode=" + $('#deptCodeUpdate').val()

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
                    cancelButtonClass:"btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/AddDepartment.jsp";
                    }
                })
            }else if(data=="exist"){
                swal("Exist","Your data Already Exist.","exist")
            }else{

                swal({
                    title:"Unsuccessfull!",
                    text:"Record not updated!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"admin/AddDepartment.jsp";
                    }
                })
            }
         
           

        }
    })
}
$("#update_btn").click(function() {
    
    if(!updateDeviceCheck())
    {
       
       // event.preventDefault();
        
         updateDeptSave();
    }
    else if(updateDeviceCheck())
    {
        
        updateDeptSave();
    }

}).show();

var updateDeviceCheck = function() {

    indexError = 0;

    if ($('#deptNameUpdate').val() === '') {
        callToolTip4('deptNameUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#deptCodeUpdate').val() === '') {
        callToolTip4('deptCodeUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#locationUpdate').val() === '') {
        callToolTip4('locationUpdate', 'show');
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

function delete_department1(srno){
 //   alert(srno)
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

        var serviceUrl="deletedepartmentdetails";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {
     //  alert(data)
            if(data=="success"){
                swal("Deleted!","Your data has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/AddDepartment.jsp";

            }
        });
    })
}

