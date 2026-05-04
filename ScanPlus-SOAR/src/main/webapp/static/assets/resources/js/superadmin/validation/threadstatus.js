$(function() {

    $("#dataTableThreadStatus").DataTable();

    var serviceUrl = "getthreadSt";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'



            })
            .done(
                    function(data) {
                        // console.log("SHITAL="+data);
                        $("#dataTableThreadStatus").DataTable({
                            lengthChange: !1,
                            "processing": true,
                            // "dom": 'rt',
                            "pageLength": 8,
                            data: data,
                            columns: [
//                                {
//                                    title: "Edit"
//                                },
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
                                    title: "Computer Name"
                                },
                                {
                                    title: "IP Address"
                                }
                                ,
                                {
                                    title: "Thread Name"
                                }
                                ,
                                {
                                    title: "Thread Status"
                                }


                            ],
                            "oLanguage": {// the caption next to the search box
                                "sSearch": "Search:"
                            },
                            buttons: ["copy", "excel", "pdf", "colvis"]
                        });


                    });
    $('#dataTableThreadStatus').dataTable().fnDestroy();
});

var callToolTip133 = function(fieldName, status) {

    if (fieldName == "branch_name") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    } else if (fieldName == "comp") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Computer Name<span>";
    } else if (fieldName == "mode") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Thread Sleep<span>";
    }
    else if (fieldName == "status") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Thread Status<span>";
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
$('#branch_name').on('focusout', function() {
    var usertype = $('#branch_name').val();

    if (usertype.trim() == "") {
        callToolTip133('branch_name', 'show');
    }
    else {
        callToolTip133('branch_name', 'hide');
    }
});
$('#comp').on('focusout', function() {
    var usertype = $('#computer').val();

    if ($('#computer').find(":selected").text() == "") {
        callToolTip133('comp', 'hide');
    }
    else if ($('#computer').val() === "")
    {
        callToolTip133('comp', 'show');
    }
});
$('#mode').on('focusout', function() {
    var usertype = $('#modeparameter').val();

    if ($('#modeparameter').find(":selected").text() == "") {
        callToolTip133('mode', 'hide');
    }
    else if ($('#modeparameter').val() === "")
    {
        callToolTip133('mode', 'show');
    }
});
$('#status').on('focusout', function() {
    var usertype = $('#status').val();

    if (usertype.trim() == "") {
        callToolTip133('status', 'show');
    }
    else {
        callToolTip133('status', 'hide');
    }
});
$('#branch_name').on('focus', function() {
    callToolTip133('branch_name', 'destroy');
});
$('#computer').on('focus', function() {
    callToolTip133('comp', 'destroy');
});
$('#modeparameter').on('focus', function() {
    callToolTip133('mode', 'destroy');
});
$('#status').on('focus', function() {
    callToolTip133('status', 'destroy');
});

var addThreadCheck = function() {

    // alert("addThreadCheck ")
    indexError = 0;

    if ($('#branch_name').val().trim() === '') {
        callToolTip133('branch_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    var selectedValues = [];
    $("#computer :selected").each(function() {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip133('comp', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }

    var selectedValues = [];
    $("#modeparameter :selected").each(function() {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip133('mode', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }
    if ($('#status').val().trim() === '') {
        callToolTip133('status', 'show');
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

var addThreadStaSave = function() {
    //   alert("addThreadSave")
    var serviceUrl = "threadStatus";
    $('#spinner1').show();
    // alert(serviceUrl)
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data: "branch_name=" + $('#branch_name').val()
                + "&computer=" + $('#computer').val()
                + "&modeparameter=" + $('#modeparameter').val()
                + "&status=" + $('#status').val()

    }).done(function(data) {
        $('#spinner1').hide();

//        if (data == "success")
//        {
//            swal({
//                title: "Success!",
//                text: "Data Inserted Successfully",
//                type: "success",
//                width: 300,
//                showCancelButton: !0,
//                confirmButtonClass: "btn btn-danger",
//            });
//        } else if (data = "error")
//
//        {
//            swal({
//                title: "Error!",
//                text: "Data Not Inserted",
//                type: "warning",
//                width: 300,
//                showCancelButton: !0,
//                confirmButtonClass: "btn btn-danger",
//            });
//        }

//        alert("dataa//"+data)
        $('#external_usb').modal({
            show: true
        });
        var table = $("#external_usb_param").DataTable({
            'data': data,
            'paging': true,
            'destroy': true,
            'lenghchange': false,
        });



//        if(data=="success"){
//            swal("Successfull","Your data has been inserted.","success")
//        }
//        else if(data=="exist")
//        {
//            swal("Exist","Your data Already Exist.",exist)
//        }
//        else
//        {
//            swal("UnSuccessfull","Your data Already Exist.",error)
//        }
        $('#branch_name').val("")


        $('#status').val("")

        $("#computer option:selected").prop("selected", false);
        $("#computer").multiselect('refresh');
        $("#computer").val("");

        $("#modeparameter option:selected").prop("selected", false);
        $("#modeparameter").multiselect('refresh');
        $("#modeparameter").val("")

//         var l = window.location;
//                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                window.location.href = base_url + "/superadmin/ThreadStatus.jsp";

    });
}

$("#submit-Threadstatus-btn").click(function() {
    //    if(addThreadCheck())
    //    {

//    addThreadStaSave();
//    }
    if (!addThreadCheck())
    {
        event.preventDefault();

    } else if (addThreadCheck())
    {
        addThreadStaSave();
    }
}).show();

function deleteThreadStatus(srno) {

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

        var serviceUrl = "deleteThreadStatus";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'srno=' + srno

        }).done(function(data) {

            if (data == "success") {
//                swal("Deleted!", "Your file has been deleted.", "success")
//                var l = window.location;
//                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                window.location.href = base_url + "/superadmin/ThreadStatus.jsp";

                swal({
                    text: "Deleted Successfully",
                    type: "success",
                    width: 350,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "Ok!"
                })

            }
        });
    })
}

function updateThreadStatus(id) {


    $.ajax({
        type: 'POST',
        url: 'updateThreadstatuss',
        data: 'id=' + id
    }).done(function(data) {


        if (data == null) {

            $('#error').val("Data is not fount");

        } else {

            var userData = data.split(",");

            $('#bnameupdate').val(userData[0]);
            $('#computerupdate').val(userData[1]);
            $('#modeparameterupdate').val(userData[2]);
            $('#statusupdate').val(userData[3]);
            $('#sr_no').val(userData[4]);
            $("#modelThreadStatus").modal("show");
        }
        // }

    });

}

$("#update_threadstatus_btn").click(function() {
//    if(updateThreadStatusCheck())
//    {
//        updateThreadStatusSave();
//    }
    if (!updateThreadStatusCheck())
    {
        event.preventDefault();

    } else if (updateThreadStatusCheck())
    {
        updateThreadStatusSave();
    }
}).show();

var callToolTip144 = function(fieldName, status) {

    if (fieldName == "statusupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Status<span>";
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

$('#statusupdate').on('focusout', function() {
    var usertype = $('#statusupdate').val();

    if (usertype.trim() == "") {
        callToolTip144('statusupdate', 'show');
    }
    else {
        callToolTip144('statusupdate', 'hide');
    }
});

var updateThreadStatusCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

//    if ($('#bnameupdate').val().trim() === '') {
//        callToolTip('bnameupdate', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//    else {
//
//        indexError = 0;
//    }
//    if ($('#computerupdate').val().trim() === '') {
//        callToolTip('computerupdate', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//    else {
//
//        indexError = 0;
//    }
//    if ($('#modeparameterupdate').val().trim() === '') {
//        callToolTip('modeparameterupdate', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//    else {
//
//        indexError = 0;
//    }
    if ($('#statusupdate').val().trim() === '') {
        callToolTip144('statusupdate', 'show');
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

function updateThreadStatusSave() {

    var bname = $('#bnameupdate').val();
    var comp = $('#computerupdate').val();
    var mode = $('#modeparameterupdate').val();
    var time = $('#statusupdate').val();
    var srno = $('#sr_no').val();

    $("#spinner3").show();
    $.ajax({
        type: 'POST',
        url: 'modifyThreadSaveStatus',
        data: "bnameupdate=" + bname + "&computerupdate=" + comp + "&modeparameterupdate=" + mode + "&statusupdate=" + time + "&sr_no=" + srno,
        success: function(data) {
//            alert(data)
            $("#spinner3").hide();
            if (data == "true") {
                swal({
                    title: "Successfully!",
                    text: "Record Updated successfully!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10"
                })
            }
            else if (data == "exist") {
                swal({
                    title: "Exist!",
                    text: "Your Data Already Exist!",
                    type: "exist",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10"
                })
            }
            else {
                swal({
                    title: "Unsuccessfull!",
                    text: "Record not updated!",
                    type: "error",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10"
                })
            }
            $('#bnameupdate').val("")
            $('#computerupdate').val("")
            $('#modeparameterupdate').val("")
            $('#statusupdate').val("");
            $("#modelThreadStatus").modal("hide");
//            var l = window.location;
//            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//            window.location.href = base_url + "/superadmin/ThreadStatus.jsp";
        }
    })
}

$("#resetbtn").click(function() {

    callToolTip133('branch_name', 'destroy');
    callToolTip133('comp', 'destroy');
    callToolTip133('mode', 'destroy');
    callToolTip133('status', 'destroy');

    $("#computer option:selected").prop("selected", false);
    $("#computer").multiselect('refresh');
    $("#computer").val("");
    $("#status").val("");
    $("#branch_name").val("");
    $("#modeparameter option:selected").prop("selected", false);
    $("#modeparameter").multiselect('refresh');
    $("#modeparameter").val("")

}).show();

function getIPAWithHostname() {

    var getuser = 'getHostnameWithIPAddress';
    //alert('action='+getuser);
    $.ajax({
        url: getuser,
        type: 'POST',
        data: "branchname=" + $('#branch_name').val()
    }).done(function(data) {
//alert(data);
//     var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//        var html = " <option value=''>--Select OEM--</option>";
//        html=html+"<option value='All'>All</option>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <select class='form-control' tabindex='2' id='computer' name='computer'  multiple='multiple' >";
        var ind, ip, atmid, len;
        for (var i = 0; i <= length - 1; i++) {

            var d1 = d[i].split("~");

            html += '<option value="' + d[i] + '">' + d1[0]
                    + '</option>';
        }

        html += "</select>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }

        document.getElementById("comp").innerHTML = html;
        multi();

    });

}

function multi() {
//    $("#pcname").multiselect({
//        includeSelectAllOption: true,
//        buttonWidth: '100%',
//        enableFiltering:true,
//         enableCaseInsensitiveFiltering: true,
//    });
    $("#computer").multiselect({
        includeSelectAllOption: true,
        enableFiltering: true,
        buttonWidth: '100%'
    });
}


function refresh() {
    preConfirm: {
        var l = window.location;
        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
        window.location.href = base_url + "/superadmin/ThreadStatus.jsp";
    }
}