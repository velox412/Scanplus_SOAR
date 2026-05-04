window.onload = function() {

    //alert("onload js dept own matrix");
    $.ajax({
        url: "showDepartmentOwner", //action name of struts
        type: "POST",
       dataType: 'json',
        success: function(data22) {
            //alert("success dept own matrix");

            $('#DeptOwnMatrix').DataTable({
                "paging": true,
                "lengthMenu": [[10, 50, 100, 500, 1000], [25, 50, 100, 500, "Max"]],
                // "lengthMenu": [[10],[10]],
                "pageLength": 10,
                "info":false,
                data: data22,
            });

        },
    });

};

//change

function deleteMaterial(srno){
  //  alert("srno"+srno);
    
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

        var serviceUrl="delete_Employee";
        $.ajax({

            type : 'POST',
            url : "deleteDepartmentOwner",
            data :'srno='+srno

        }).done(function(data) {
         //   //("deletee"+data);

            if(data=="success"){
                swal("Deleted!","Employee deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                 window.location.href =base_url+"/admin/DepartmentOwnerMatrix.jsp";

            }
        });
  })
}





function updateShowDeptOwn()
{
    //alert("update modal show fun")
    var a = arguments[0]
    var b = arguments[1]
    var c = arguments[2]
    var d = arguments[3]
    var e = arguments[4]


    //alert("calleddd="+arguments[0])
    //alert("calleddd="+arguments[1])
    //alert("calleddd="+arguments[2])
    //alert("calleddd="+arguments[3])
    //alert("calleddd="+arguments[4])

    $('#sr').val(a)
    $('#dname').val(b)
    $('#dhead').val(c)
    $('#demail').val(d)
    $('#dcontact').val(e)

}




$("#updateDeptOwn").click(function() {
    if (!updateDeviceCheck())
    {
        event.preventDefault();
    }
    else if (updateDeviceCheck())
    {
        updateShowDeptOwn();
    }

}).show();

var updateDeviceCheck = function() {

    indexError = 0;

    if ($('#dname').val() === '') {
        callToolTip4('dname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#dhead').val() === '') {
        callToolTip4('dhead', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#demail').val() === '') {
        callToolTip4('demail', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#dcontact').val() === '') {
        callToolTip4('dcontact', 'show');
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


$('#dname').on('focus', function() {
    callToolTip4('dname', 'destroy');
});
$('#dhead').on('focus', function() {
    callToolTip4('dhead', 'destroy');
});
$('#email').on('focus', function() {
    callToolTip4('email', 'destroy');
});

$('#contact').on('focus', function() {
    callToolTip4('contact', 'destroy');
});

$('#demail').on('focus', function() {
    callToolTip4('demail', 'destroy');
});

$('#dcontact').on('focus', function() {
    callToolTip4('dcontact', 'destroy');
});





$("#updateDeptOwn").click(function(e)
{
    //alert("Updatefun here")
    if (!updateDeviceCheck())
    {
        event.preventDefault();
    }
    else if (updateDeviceCheck())
    {

        $.ajax({
            url: "updateDeptOwn", //action name of struts
            type: "POST",
            data: 'sr=' + $('#sr').val()
                    + '&dname=' + $('#dname').val()
                    + '&dhead=' + $('#dhead').val()
                    + '&demail=' + $('#demail').val()
                    + '&dcontact=' + $('#dcontact').val()
            + '&email=' + $('#email').val()
                    + '&contact=' + $('#contact').val(),
            success: function(data22) {
                ////alert("success update user");
//swal({
//        title:"Successfully",
//        text:"Record updated<br>",
//        type:"warning",
//        width:350,
//        height:200,
//        showCancelButton:!0,
//        confirmButtonClass:"btn btn-success",
//        cancelButtonClass:"btn btn-danger m-l-10",
//        confirmButtonText:"Yes, Delete it!"
//    })
                swal("Success!", "Record has Updated", "success");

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

var callToolTip4 = function(fieldName, status) {

    if (fieldName == "deptName") {
        var errorMessage = "<span>Please Select Departnemt Name<span>";
    } else if (fieldName == "dept_emp") {
        var errorMessage = "<span>Please Select Employee Name<span>";
    }
    else if (fieldName == "empHead") {
        var errorMessage = "<span>Please Select Employee Head<span>";
    }
    else if (fieldName == "email") {
        var errorMessage = "<span>Please Enter Email ID<span>";
    }
    else if (fieldName == "contact") {
        var errorMessage = "<span>Please Enter Contact Number<span>";
    }
    else if (fieldName == "dname") {
        var errorMessage = "<span>Please Enter Department Name <span>";
    }
    else if (fieldName == "dhead") {
        var errorMessage = "<span>Please Enter Department Head <span>";
    }
    else if (fieldName == "demail") {
        var errorMessage = "<span>Please Enter Email Id<span>";

    } else if (fieldName == "dcontact") {
        var errorMessage = "<span>Please Enter Contact Number<span>";
    }




    $("#" + fieldName).tooltip({
        trigger: 'manual',
        placement: 'top',
        title: errorMessage,
        animation: true,
        delay: 1000,
        html: true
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
        callToolTip4('deptName', 'show');
    } else {
        callToolTip4('deptName', 'hide');
    }
});
$('#dept_emp').on('focusout', function() {
    var usertype = $('#empName').val();

    callToolTip4('dept_emp', 'destroy');
    if (usertype == "") {
        callToolTip4('dept_emp', 'show');
    }
    else {
        callToolTip4('dept_emp', 'hide');
    }
});

$('#empHead').on('focusout', function() {

    var usertype = $('#empHead').val();

    if (usertype.trim() == "") {
        callToolTip4('empHead', 'show');
    } else {
        callToolTip4('empHead', 'hide');
    }
});
//new
$('#contact').on('focusout', function() {
    var usertype = $('#empHead').val();

    if (usertype.trim() == "") {
        callToolTip4('contact', 'show');
    } else {
        callToolTip4('contact', 'hide');
    }
});

$('#email').on('focusout', function () {

    var usertype = $('#empHead').val();

    if (usertype.trim() == "") {
        callToolTip4('email', 'show');
    } else {
        callToolTip4('email', 'hide');
    }
});



$('#deptName').on('focus', function() {
    callToolTip4('deptName', 'destroy');
});
$('#dept_emp').on('focus', function() {
    callToolTip4('dept_emp', 'destroy');
});
$('#empHead').on('focus', function() {
    callToolTip4('empHead', 'destroy');
});



var addEmployeeCheck = function() {

    indexError = 0;

    if ($('#deptName').val().trim() === '') {
        callToolTip4('deptName', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }



    if ($('#empHead').val().trim() === '') {
        callToolTip4('empHead', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
    }
    if ($('#contact').val().trim() === '') {
        callToolTip4('contact', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
    }
    if ($('#email').val().trim() === '') {
        callToolTip4('email', 'show');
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

$('#dname').on('focusout', function() {

    var usertype = $('#dname').val();

    if (usertype.trim() == "") {
        callToolTip4('dname', 'show');
    } else {
        callToolTip4('dname', 'hide');
    }
});

$('#dhead').on('focusout', function() {

    var usertype = $('#dhead').val();

    if (usertype.trim() == "") {
        callToolTip4('dhead', 'show');
    } else {
        callToolTip4('dhead', 'hide');
    }
});

$('#demail').on('focusout', function() {

    var usertype = $('#demail').val();

    if (usertype.trim() == "") {
        callToolTip4('demail', 'show');
    } else {
        callToolTip4('demail', 'hide');
    }
});

$('#dcontact').on('focusout', function() {

    var usertype = $('#dcontact').val();

    if (usertype.trim() == "") {
        callToolTip4('dcontact', 'show');
    } else {
        callToolTip4('dcontact', 'hide');
    }
});





//change
var addEmployeeSave = function () {

    var serviceUrl = "addDepartmentOwner";

    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "deptName=" + $('#deptName').val()
                + "&email=" + $('#email').val()
                + "&empHead=" + $('#empHead').val()
                + "&contact=" + $('#contact').val()
    }).done(function (data) {

        if (data == "success") {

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
                    window.location.href = base_url + "/admin/DepartmentOwnerMatrix.jsp";
                },
                cancelButtonClass: "btn btn-danger m-l-10"

            })
        } else if (data == "exist")
        {
           swal({
                title: "Data Already Exist",
                text: "Data Already Exist!",
                type: "warning",
                width: 300,
                showCancelButton: !0,
                confirmButtonText:
                'OK',
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/DepartmentOwnerMatrix.jsp";
                },
                cancelButtonClass: "btn btn-danger m-l-10"

            })

        }

        $('#deptName').val("");
        $('#empHead').val("");
        $('#email').val("");
        $('#contact').val("");

    });
}



$("#submit-btn").click(function() {

    if (!addEmployeeCheck())
    {

        event.preventDefault();

    } else if (addEmployeeCheck())
    {

        addEmployeeSave();
    }

}).show();

//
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

//akshay
$("#resetbtn").click(function() {

    callToolTip4('deptName', 'destroy');
    callToolTip4('dept_emp', 'destroy');
    callToolTip4('empHead', 'destroy');
    callToolTip4('email', 'destroy');
    callToolTip4('contact', 'destroy');

    $('#deptName').val("");
//     $('#empName').val("");
    $('#empHead').val("");

    $('#email').val("");
    $('#contact').val("");

    $("#empName option:selected").prop("selected", false);
    $("#empName").multiselect('refresh');


}).show();

$(document).ready(function() {
    //prompt("hhhhh");

    $.ajax({
        type: "post",
        url: "GetDeptNameHead",
        success: function(datafromjava) {
            // console.log(datafromjava);
            var aa = datafromjava.split(',');
            var ererererer = "<option value=''>--Please Select--</option>";

            for (var i = 0; i < aa.length - 1; i++)
            {
                ererererer = ererererer + '<option value=' + aa[i] + '>' + aa[i] + '</option>';
            }
            //console.log(ererererer);
            $('#deptName').html(ererererer);
        }
        //prompt("aa");
    });

    $.ajax({
        type: "post",
        url: "GetDeptNameHead2",
        success: function(datafromjava) {
            // console.log(datafromjava);
            var aa = datafromjava.split(',');
            var ererererer = "<option value=''>--Please Select--</option>";

            for (var i = 0; i < aa.length - 1; i++)
            {
                ererererer = ererererer + '<option value=' + aa[i] + '>' + aa[i] + '</option>';
            }
            //console.log(ererererer);
            $('#empHead').html(ererererer);
        }
        //prompt("aa");
    });
});



