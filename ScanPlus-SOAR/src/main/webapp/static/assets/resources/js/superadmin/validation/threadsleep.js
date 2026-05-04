
$(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "getthread";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'
            })
            .done(
                    function(data) {
                        // console.log("SHITAL="+data);
                        $("#dataTable1").DataTable({
                            lengthChange: !1,
                            "processing": true,
                            // "dom": 'rt',
                            "pageLength": 10,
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
                                    title: "Sleep Time"
                                }
                                ,
                                {
                                    title: "Milisecond"
                                }

                            ],
                            "oLanguage": {// the caption next to the search box
                                "sSearch": "Search:"
                            },
                            buttons: ["copy", "excel", "pdf", "colvis"]
                        });

                    });
    $('#dataTable1').dataTable().fnDestroy();
});



var callToolTip133 = function(fieldName, status) {
    if (fieldName == "branch_name") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    } else if (fieldName == "comp") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Computer Name<span>";
    } else if (fieldName == "mode") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Thread Name<span>";
    }
    else if (fieldName == "time") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Time<span>";
    }
    else if (fieldName == "time_param") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Parameter<span>";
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

$('#time').on('focusout', function() {
    var usertype = $('#time').val();

    if (usertype.trim() == "") {
        callToolTip133('time', 'show');
    }
    else {
        callToolTip133('time', 'hide');
    }
});

$('#time_param').on('focusout', function() {
    var usertype = $('#time_param').val();

    if (usertype.trim() == "") {
        callToolTip133('time_param', 'show');
    }
    else {
        callToolTip133('time_param', 'hide');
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
$('#time').on('focus', function() {
    callToolTip133('time', 'destroy');
});

$('#time_param').on('focus', function() {
    callToolTip133('time_param', 'destroy');
});

var addThreadCheck = function() {


    indexError = 0;

    if ($('#branch_name').val().trim() === '') {
        callToolTip133('branch_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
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



    if ($('#time').val().trim() === '') {
        callToolTip133('time', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }

    if ($('#time_param').val().trim() === '') {
        callToolTip133('time_param', 'show');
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

var addThreadSave = function() {
    $('#spinner1').show();
    var bname = $('#branch_name').val();
    var computer = $('#computer').val();
    var modepara = $('#modeparameter').val();
    var time = $('#time').val();
    var timepara = $('#time_param').val();
    // alert(serviceUrl)
    $.ajax({
        type: 'POST',
        url: 'threadVal',
        dataType: 'json',
        data: "branch_name=" + bname
                + "&computer=" + computer
                + "&modeparameter=" + modepara
                + "&time=" + time
                + "&time_param=" + timepara
    }).done(function(data) {
        $('#spinner1').hide();
//        alert(data)
        $('#external_usb').modal({
            show: true
        });
        var table = $("#external_usb_param").DataTable({
            'data': data,
            'paging': true,
            'destroy': true,
            'lenghchange': false
        });
        $('#branch_name').val("")
        $('#time').val("")
        $('#time_param').val("")

        $("#computer option:selected").prop("selected", false);
        $("#computer").multiselect('refresh');
        $("#computer").val("");


        $("#modeparameter option:selected").prop("selected", false);
        $("#modeparameter").multiselect('refresh');
        $("#modeparameter").val("")

    });
}

$("#submit-thread").click(function() {
    //    if(addThreadCheck())
    //    {
//    addThreadSave();
//}
    if (!addThreadCheck())
    {
        event.preventDefault();

    } else if (addThreadCheck())
    {
        addThreadSave();
    }
}).show();



// Delete Thread


function deleteThread(srno) {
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

        var serviceUrl = "deleteThread";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'srno=' + srno

        }).done(function(data) {

            if (data == "success") {
                swal({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    type: "success",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/superadmin/ThreadSleep.jsp";
                    }
                });

            }
        });
    })
}


// Get value on popup after click on edit


function updateThread(id) {
    $("#spinner3").show();
    $.ajax({
        type: 'POST',
        url: 'updateThreadsleep',
        data: 'id=' + id
    }).done(function(data) {
        $("#spinner3").hide();

        if (data == null) {

            $('#error').val("Data is not fount");

        } else {
            var userData = data.split(",");
            $('#bnameupdate').val(userData[0]);
            $('#computerupdate').val(userData[1]);
            $('#modeparameterupdate').val(userData[2]);
            $('#timeupdate').val(userData[3]);
            $('#time_paramupdate').val(userData[4]);
            $('#sr_no').val(userData[5]);
            $("#modelThread").modal("show");
        }
        // }

    });

}

// update method for thread

$("#update_thread_btn").click(function() {
//    if(updateThreadCheck())
//    {
//        updateThreadSave();
//    }
    if (!updateThreadCheck())
    {
        event.preventDefault();

    } else if (updateThreadCheck())
    {
        updateThreadSave();
    }
}).show();



var callToolTip144 = function(fieldName, status) {

    if (fieldName == "timeupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Time<span>";
    }
    else if (fieldName == "time_paramupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Parameter<span>";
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



$('#timeupdate').on('focusout', function() {
    var usertype = $('#timeupdate').val();

    if (usertype.trim() == "") {
        callToolTip144('timeupdate', 'show');
    }
    else {
        callToolTip144('timeupdate', 'hide');
    }
});

$('#time_paramupdate').on('focusout', function() {
    var usertype = $('#time_paramupdate').val();

    if (usertype.trim() == "") {
        callToolTip144('time_paramupdate', 'show');
    }
    else {
        callToolTip144('time_paramupdate', 'hide');
    }
});



var updateThreadCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#timeupdate').val().trim() === '') {
        callToolTip144('timeupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#time_paramupdate').val().trim() === '') {
        callToolTip144('time_paramupdate', 'show');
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

function updateThreadSave() {

    var bname = $('#bnameupdate').val();
    var comp = $('#computerupdate').val();
    var mode = $('#modeparameterupdate').val();
    var time = $('#timeupdate').val();
    var timepara = $('#time_paramupdate').val();
    var srno = $('#sr_no').val();

    $.ajax({
        type: 'POST',
        url: 'modifyThreadSavee',
        data: "bnameupdate=" + bname + "&computerupdate=" + comp + "&modeparameterupdate=" + mode + "&timeupdate=" + time + "&time_paramupdate=" + timepara + "&sr_no=" + srno,
        success: function(data) {

            if (data === "success") {
                swal({
                    title: "Success!",
                    text: "Record Updated Successfully",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/superadmin/ThreadSleep.jsp";
                    },
//                    cancelButtonClass: "btn btn-danger m-l-10"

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


            else if (data == "error") {

                swal({
                    title: "Unsuccessfull!",
                    text: "Record not updated!",
                    type: "error",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
//                    cancelButtonClass: "btn btn-danger m-l-10"
                })
            }
            $('#bnameupdate').val("")
            $('#computerupdate').val("")
            $('#modeparameterupdate').val("")
            $('#timeupdate').val("")
            $('#time_paramupdate').val("")
//            var l = window.location;
//            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//            window.location.href = base_url + "/superadmin/ThreadSleep.jsp";
        }
    })
}

//$("#btnSelect").click(function (evt) {
//    evt.preventDefault();    // without this it will submit
//    ($("#computer option:selected")).each(function () {
//        var row = $(this).closest('tr');
//        if (row.find("input[type='checkbox']").is(':checked') && ($(this).val() == 'Select Year')) {
//            alert('Select year');
//
//        }
//    });
//});

$("#resetbtn").click(function() {

    callToolTip133('branch_name', 'destroy');
    callToolTip133('comp', 'destroy');
    callToolTip133('mode', 'destroy');
    callToolTip133('time', 'destroy');
    callToolTip133('time_param', 'destroy');

    $("#time_param").val("");

    $("#computer option:selected").prop("selected", false);
    $("#computer").multiselect('refresh');
    $("#computer").val("");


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
        window.location.href = base_url + "/superadmin/ThreadSleep.jsp";
    }
}