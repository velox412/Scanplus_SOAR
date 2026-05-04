$(document).ready(function() {
    //alert("dtattablee");

    var serviceUrl = "employeeDetails";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json',
                success: function(data) {
                    //alert("hhh"+data);
                    var a = $("#dataTable1").DataTable({
                        "lengthMenu": [[10, 50, 100, 500, 1000], [25, 50, 100, 500, "Max"]],
                         "pageLength": 10,
                         "info":false,
                         
                        lengthChange: !1,
                        "processing": true,
                        "pageLength": 5,
                        data: data,
                        columns: [
                            {
                                title: "Actions"
                            },
                            {
                                title: "Employee Code"
                            },
                            {
                                title: "Employee Name"
                            },
                            {
                                title: "Branch"
                            },
                            {
                                title: "Department"
                            },
                            {
                                title: "Email Id"
                            },
                            {
                                title: "Contact No"
                            },
                        ],
                        "oLanguage": {
                            "sSearch": "Search:"
                        },
                        buttons: ["copy", "excel", "pdf", "colvis"]
                    });
                }
            })
            .done(
                    function(data) {

                    });

});

var callToolTip4 = function(fieldName, status) {

    if (fieldName == "branchCode") {
        var errorMessage = "<span>Please Select Branch<span>";
    }
    else if (fieldName == "deptCode") {
        var errorMessage = "<span>Please Select Department<span>";
    }
    else if (fieldName == "empCode") {
        var errorMessage = "<span>Please Enter Employee Code Department<span>";
    }
    else if (fieldName == "empName") {
        var errorMessage = "<span>Please Enter  Employee Name<span>";
    }
    else if (fieldName == "emailID") {
        var errorMessage = "<span>Please Enter Email ID<span>";
    }
    else if (fieldName == "contact") {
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

$('#empName').on('focusout', function() {

    var usertype = $('#empName').val();

    if (usertype.trim() == "") {
        callToolTip4('empName', 'show');
    } else {
        callToolTip4('empName', 'hide');
    }
});

$('#emailID').on('focusout', function() {

    var usertype = $('#emailID').val();

    if (usertype.trim() == "") {
        callToolTip4('emailID', 'show');
    } else {
        callToolTip4('emailID', 'hide');
    }
});
$('#contact').on('focusout', function() {

    var usertype = $('#contact').val();

    if (usertype.trim() == "") {
        callToolTip4('contact', 'show');
    } else {
        callToolTip4('contact', 'hide');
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
$('#deptCode').on('focusout', function() {

    var usertype = $('#deptCode').val();

    if (usertype.trim() == "") {
        callToolTip4('deptCode', 'show');
    } else {
        callToolTip4('deptCode', 'hide');
    }
});


$('#empName').on('focus', function() {
    callToolTip4('empName', 'destroy');
});
$('#emailID').on('focus', function() {
    callToolTip4('emailID', 'destroy');
});
$('#contact').on('focus', function() {
    callToolTip4('contact', 'destroy');
});
$('#branchCode').on('focus', function() {
    callToolTip4('branchCode', 'destroy');
});
$('#deptCode').on('focus', function() {
    callToolTip4('deptCode', 'destroy');
});


var addEmployeeCheck = function() {

    indexError = 0;

    if ($('#branchCode').val().trim() === '') {
        callToolTip4('branchCode', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#empCode').val().trim() === '') {
        callToolTip4('empCode', 'show');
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


    if ($('#empName').val().trim() === '') {
        callToolTip4('empName', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
    }

    if ($('#emailID').val().trim() === '') {
        callToolTip4('emailID', 'show');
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

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}



var addEmployeeSave = function() {

    var serviceUrl = "addemployee";

    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "deptCode=" + $('#deptCode').val()
                + "&branchCode=" + $('#branchCode').val()
                + "&empName=" + $('#empName').val()
                + "&emailID=" + $('#emailID').val()
                + "&contact=" + $('#contact').val()
                + "&empCode=" + $('#empCode').val()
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
                    window.location.href = base_url + "/admin/AddEmployee.jsp";
                },
                cancelButtonClass: "btn btn-danger m-l-10"

            })
        }

        else if (data == "exist")
        {
            swal("Exist", "Your data Already Exist.", "exist")

        }

        $('#branchCode').val("");
        $('#deptCode').val("");
        $('#empName').val("");
        $('#emailID').val("");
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



function delete_employee(srno) {
    //  alert("srno"+srno);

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

        var serviceUrl = "delete_Employee";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'srno=' + srno

        }).done(function(data) {
            //   //("deletee"+data);

            if (data == "success") {
                swal("Deleted!", "Employee deleted.", "success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href = base_url + "/admin/AddEmployee.jsp";

            }
        });
    })
}








function update_branch(id) {
    //("updated employeeeee"+id);
    callToolTip4('bname', 'destroy');
    callToolTip4('deviceType', 'destroy');
    $.ajax({
        type: 'POST',
        url: 'updateEmployeeRow',
        data: 'id=' + id
    }).done(function(data) {
        // alert("in update"+data);
        if (data === '') {

            $('#error').val("Data not found");

        } else {
            //  alert("in elseeee")
            var userData = data.split("`");
            $('#branchUpdate').val(userData[0]);
            $('#deptUpdate').val(userData[1]);
            $('#sr_no').val(userData[2]);
            $('#employeenameUpdate').val(userData[3]);
            $('#emailidUpdate').val(userData[4]);
            $('#contnoUpdate').val(userData[5]);
            $('#employeecodeUpdate').val(userData[6]);

            //  alert("beforemodal")
            //$("#modelDeviceType").modal("show");
            $('#modelDeviceType11').modal({
                show: 'true'
            });
            //("aftermodel")

        }

    });

}



var callToolTip5 = function(fieldName, status) {

    if (fieldName == "deptUpdate") {
        var errorMessage = "<span>Please Select Department Name<span>";
    }
    else if (fieldName == "employeenameUpdate") {
        var errorMessage = "<span>Please Enter Employee Name<span>";
    }
    else if (fieldName == "employeecodeUpdate") {
        var errorMessage = "<span>Please Enter  Employee Code<span>";
    }
    else if (fieldName == "branchUpdate") {
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    else if (fieldName == "emailidUpdate") {
        var errorMessage = "<span>Please Enter EmailID<span>";
    }
    else if (fieldName == "contnoUpdate") {
        var errorMessage = "<span>Please Enter  Contact Number<span>";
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


var updateDeviceCheck = function() {

    indexError = 0;

    if ($('#employeecodeUpdate').val() === '') {
        callToolTip5('employeecodeUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#employeenameUpdate').val() === '') {
        callToolTip5('employeenameUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#branchUpdate').val() === '') {
        callToolTip5('branchUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#deptUpdate').val() === '') {
        callToolTip5('deptUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#contnoUpdate').val() === '') {
        callToolTip5('contnoUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#emailidUpdate').val() === '') {
        callToolTip5('emailidUpdate', 'show');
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



//focus out

$('#deptUpdate').on('focusout', function() {

    var usertype = $('#deptUpdate').val();

    if (usertype.trim() == "") {
        callToolTip5('deptUpdate', 'show');
    } else {
        callToolTip5('deptUpdate', 'hide');
    }
});

$('#deptUpdate').on('focus', function() {
    callToolTip5('deptUpdate', 'destroy');
});


$("#update_dept_btn").click(function() {
    if (!updateDeviceCheck())
    {

        event.preventDefault();
    }
    else if (updateDeviceCheck())
    {

        updateDeviceTypeSave();
    }

}).show();




function updateDeviceTypeSave() {
//("updatedevicetypesave");
    $.ajax({
        type: 'POST',
        url: 'afterUpdateEmployee',
        data: "deptUpdate=" + $('#deptUpdate').val()
                + "&branchUpdate=" + $('#branchUpdate').val()
                + "&employeenameUpdate=" + $('#employeenameUpdate').val()
                + "&emailidUpdate=" + $('#emailidUpdate').val()
                + "&contnoUpdate=" + $('#contnoUpdate').val()
                + "&employeecodeUpdate=" + $('#employeecodeUpdate').val()
                + "&sr_no=" + $('#sr_no').val(),
        success: function(data) {
            //   alert("data in updatesaveeee"+data);
            if (data == "success") {
                swal({
                    title: "Successfully!",
                    text: "Record Updated successfully!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10"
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
                    cancelButtonClass: "btn btn-danger m-l-10"
                })
            }

            $('#deptUpdate').val("")
            $('#branchUpdate').val("")
            $('#employeenameUpdate').val("")
            $('#emailidUpdate').val("")
            $('#emailidUpdate').val("")
            $('#contnoUpdate').val("")
            $('#sr_no').val("")


            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href = base_url + "/admin/AddEmployee.jsp";

        }
    })
}

$("#resetbtn").click(function() {


    callToolTip4('empName', 'destroy');
    callToolTip4('emailID', 'destroy');
    callToolTip4('contact', 'destroy');
    callToolTip4('branchCode', 'destroy');
    callToolTip4('deptCode', 'destroy');


    $('#empName').val("");
    $('#emailID').val("");
    $('#contact').val("");
    $('#branchCode').val("");
    $('#deptCode').val("");

}).show();



$(function() {
    var getDept = 'getDepartmentCode';
    $.ajax({
        url: getDept,
        type: 'POST',
        //dataType:'json'
    }).done(function(data) {
        //alert(data)

        var d = data.split(",");
        var ind, ip, atmid, len;
        var length = d.length - 1;
        var html = " <option value=''>--Select Department Name--</option>";
        for (var i = 0; i < length; i++) {
            ind = d[i].indexOf("~");
            len = d[i].length;
            ip = d[i].substring(0, ind);
            atmid = d[i].substring(ind + 1, len);
            console.log("ip" + ip + " atmid=" + atmid)
            console.log("index" + ind)
            html += '<option value="' + d[i] + '">' + ip + ' - ' + atmid
                    + '</option>';
        }
        document.getElementById("deptCode").innerHTML = html;
    });
});



$(function() {
    var getDept = 'getBranchCode';
    $.ajax({
        url: getDept,
        type: 'POST',
        //dataType:'json'
    }).done(function(data) {

        var d = data.split(",");
        var ind, ip, atmid, len;
        var length = d.length - 1;
        var html = " <option value=''>--Select Branch Name--</option>";
        for (var i = 0; i < length; i++) {
            ind = d[i].indexOf("~");
            len = d[i].length;
            ip = d[i].substring(0, ind);
            atmid = d[i].substring(ind + 1, len);
            console.log("ip" + ip + " atmid=" + atmid)
            console.log("index" + ind)

            html += '<option value="' + ip + '">' + ip + ' - ' + atmid
                    + '</option>';
        }
        document.getElementById("branchCode").innerHTML = html;
    });
});
