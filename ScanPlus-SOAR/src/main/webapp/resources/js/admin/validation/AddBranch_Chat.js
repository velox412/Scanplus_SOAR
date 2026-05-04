$(document).ready(function() {
    $("#dataTable1").DataTable();
    var serviceUrl = "branchDetailList";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'

            })
            .done(
                    function(data) {
                        // alert(data)
                        $('#dataTable1').dataTable().fnDestroy();
                        var a = $("#dataTable1").DataTable({
                            lengthChange: !1,
                            "processing": true,
                            "pageLength": 10,
                            "info":false,
                            data: data,
                            columns: [
                                {
                                    title: "Actions"
                                },
                                
                                
                                {
                                    title: "Branch Code"
                                },
                                {
                                    title: "Branch Name"
                                },
                                {
                                    title: "Location"
                                }

                            ],
                            "oLanguage": {
                                "sSearch": "Search:"
                            },
                            buttons: ["copy", "excel", "pdf", "colvis"]
                        });

                    });

});

function deleteBranch(srno) {
//alert("in delete fun "+srno)

    $.ajax({
        url: "deleteBranch", //action name of struts
        type: "POST",
       data: 'srno=' + srno,
        success: function(data22) {
            //alert("success delete user");


        },
    });
}


//


//focus out
$('#branchName').on('focusout', function() {

    var usertype = $('#branchName').val();

    if (usertype.trim() == "") {
        callToolTip4('branchName', 'show');
    } else {
        callToolTip4('branchName', 'hide');
    }
});

$('#branchCode').on('focusout', function() {

    var usertype = $('#branchCode').val();

    if (usertype.trim() == "") {
        callToolTip4('branchCode', 'show');
    } else {
        callToolTip4('branchCode', 'hide');
    }
});

$('#location').on('focusout', function() {

    var usertype = $('#location').val();

    if (usertype.trim() == "") {
        callToolTip4('location', 'show');
    } else {
        callToolTip4('location', 'hide');
    }
});


$('#branchName').on('focus', function() {
    callToolTip4('branchName', 'destroy');
});
$('#branchCode').on('focus', function() {
    callToolTip4('branchCode', 'destroy');
});
$('#location').on('focus', function() {
    callToolTip4('location', 'destroy');
});


var addDepartmentCheck = function() {

    indexError = 0;

    if ($('#branchName').val().trim() === '') {
        callToolTip4('branchName', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#branchCode').val().trim() === '') {
        callToolTip4('branchCode', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#location').val().trim() === '') {
        callToolTip4('location', 'show');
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

    if (fieldName == "branchName") {
        var errorMessage = "<span>Please Enter Branch Name<span>";
    }
    else if (fieldName == "branchCode") {
        var errorMessage = "<span>Please Enter Branch Code<span>";
    }
    else if (fieldName == "location") {
        var errorMessage = "<span>Please Enter Location Name<span>";
    }
    else if (fieldName == "branchNameUpdate") {
        var errorMessage = "<span>Please Enter Branch Name<span>";
    }
    else if (fieldName == "branchCodeUpdate") {
        var errorMessage = "<span>Please Enter Branch Name<span>";
    }
    else if (fieldName == "locationUpdate") {
        var errorMessage = "<span>Please Enter Location Name<span>";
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
$('#branchName').on('focusout', function() {

    var usertype = $('#branchName').val();

    if (usertype.trim() == "") {
        callToolTip4('branchName', 'show');
    } else {
        callToolTip4('branchName', 'hide');
    }
});

$('#branchCode').on('focusout', function() {

    var usertype = $('#branchCode').val();

    if (usertype.trim() == "") {
        callToolTip4('branchCode', 'show');
    } else {
        callToolTip4('branchCode', 'hide');
    }
});

$('#location').on('focusout', function() {

    var usertype = $('#location').val();

    if (usertype.trim() == "") {
        callToolTip4('location', 'show');
    } else {
        callToolTip4('location', 'hide');
    }
});


$('#branchName').on('focus', function() {
    callToolTip4('branchName', 'destroy');
});
$('#branchCode').on('focus', function() {
    callToolTip4('branchCode', 'destroy');
});
$('#location').on('focus', function() {
    callToolTip4('location', 'destroy');
});


var addDepartmentCheck = function() {

    indexError = 0;

    if ($('#branchName').val().trim() === '') {
        callToolTip4('branchName', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#branchCode').val().trim() === '') {
        callToolTip4('branchCode', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#location').val().trim() === '') {
        callToolTip4('location', 'show');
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

function update_branch(id) {

    $.ajax({
        type: 'POST',
        url: 'update_branch_row',
        data: 'id=' + id
    }).done(function(data) {
//alert(data)
        if (data == null) {

            $('#error').val("Data not found");

        } else {

            var userData = data.split("`");
            $('#branchNameUpdate').val(userData[1]);
            $('#branchCodeUpdate').val(userData[2]);
            $('#locationUpdate').val(userData[3]);
            $('#sr_no').val(userData[0]);

            $("#modelDeviceType").modal("show");

            callToolTip4('branchName', 'destroy');
            callToolTip4('branchCode', 'destroy');
            callToolTip4('location', 'destroy');
        }

    });

}
function delete_branch(srno) {
    swal({
        title: "Are you sure?",
        text: "You want to delete?<br>",
        type: "warning",
        width: 350,
        height: 200,
        showCancelButton: !0,
        confirmButtonClass: "btn btn-success",
        cancelButtonClass: "btn btn-danger m-l-10",
        confirmButtonText: "Yes, Delete it!"
    }).then(function() {

        var serviceUrl = "delete_branch";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'srno=' + srno

        }).done(function(data) {

            if (data == "success") {
                swal({
                    title: "Successfull!",
                    text: "Record Deleted!",
                    type: "success",
                    width: 350,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/AddBranch_Chat.jsp";
                    }
                })
            }
        });
    })
}

var addDepartmentSave = function() {

    var serviceUrl = "addBranch_Chat";

    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "branchName=" + $('#branchName').val()
                + "&branchCode=" + $('#branchCode').val()
                + "&location=" + $('#location').val()
    }).done(function(data) {
        if (data == "success") {

            swal({
                title: "Successfully!",
                text: "Record Inserted successfully!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonText:
                        'OK',
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/AddBranch_Chat.jsp";
                },
                cancelButtonClass: "btn btn-danger m-l-10"

            })
        }

        else if (data == "exist")
        {
            swal("Exist", "Your data Already Exist.", "exist")

        }

        $('#deptName').val("")

    });
}

$("#submit-btn").click(function() {

    if (!addDepartmentCheck())
    {
        event.preventDefault();

    } else if (addDepartmentCheck())
    {
        addDepartmentSave();
    }

}).show();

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
var updateDeviceCheck = function() {

    indexError = 0;

    if ($('#branchNameUpdate').val() === '') {
        callToolTip4('branchNameUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#branchCodeUpdate').val() === '') {
        callToolTip4('branchCodeUpdate', 'show');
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
$("#update_btn").click(function() {
    if (!updateDeviceCheck())
    {
        event.preventDefault();
    }
    else if (updateDeviceCheck())
    {
        updateBranchSave();
    }

}).show();
//
//
function updateBranchSave() {

    $.ajax({
        type: 'POST',
        url: 'updateBranchSave',
        data: "branchName=" + $('#branchNameUpdate').val()
                + "&branchCode=" + $('#branchCodeUpdate').val()
                + "&location=" + $('#locationUpdate').val()
                + "&sr_no=" + $('#sr_no').val(),
        success: function(data) {

            if (data == "success") {
                swal({
                    title: "Successfully!",
                    text: "Record Updated successfully!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/AddBranch_Chat.jsp";
                    }
                })
            } else if (data == "exist") {
                swal("Exist", "Your data Already Exist.", "exist")
            } else {

                swal({
                    title: "Unsuccessfull!",
                    text: "Record not updated!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/AddBranch_Chat.jsp";
                    }
                })
            }



        }
    })
}
$("#resetbtn").click(function() {

    callToolTip4('branchName', 'destroy');
    $('#branchName').val("");

    callToolTip4('branchCode', 'destroy');
    $('#branchCode').val("");

    callToolTip4('location', 'destroy');
    $('#location').val("");

}).show();

