
$("#execute").on('change', function () {
    if ($(this).is(':checked')) {
        $(this).attr('value', 'true');
        document.getElementById("executevalue").value = "true";
    } else {
        $(this).attr('value', 'false');
        document.getElementById("executevalue").value = "false";
    }
});

$("#write").on('change', function () {
    if ($(this).is(':checked')) {
        $(this).attr('value', 'true');
        document.getElementById("writevalue").value = "true";
    } else {
        $(this).attr('value', 'false');
        document.getElementById("writevalue").value = "false";
    }
});

$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "retrictExternalDeviceDetailsUSB";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'

            })
            .done(
                    function(data) {
                        console.log("group" + data);
                        //alert(data);
                        var a = $("#dataTable1").DataTable({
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
                                    title: "PC Name"
                                },
                                {
                                    title: "IP Address"
                                },
                                {
                                    title: "Device Type"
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
                            "oLanguage": {// the caption next to the search box
                                "sSearch": "Search:"
                            },
                            buttons: ["copy", "excel", "pdf", "colvis"]
                        });


                    });
    $('#dataTable1').dataTable().fnDestroy();
});



var callToolTip1 = function(fieldName, status) {
    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    else if (fieldName == "group_name") {
        var errorMessage = "<span>Please Select Group Name<span>";
    }
    else if (fieldName == "computer") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }

    else if (fieldName == "mode_access") {
        var errorMessage = "<span>Please Select Mode Of Access<span>";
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
$('#bname').on('focusout', function() {
    var usertype = $('#bname').val();

    if (usertype.trim() == "") {
        callToolTip1('bname', 'show');
    }
    else {
        callToolTip1('bname', 'hide');
    }
});
$('#group_name').on('focusout', function() {
    var usertype = $('#group_name').val();

    if (usertype.trim() == "") {
        callToolTip1('group_name', 'show');
    }
    else {
        callToolTip1('group_name', 'hide');
    }
});
$('#computer').on('focusout', function() {
    var usertype = $('#pcname').val();

    callToolTip1('computer', 'destroy');
    if (usertype == "") {
        callToolTip1('computer', 'show');
    }
    else {
        callToolTip1('computer', 'hide');
    }
});


$('#mode_access').on('focusout', function() {
    var usertype = $('#mode_access').val();

    if (usertype.trim() == "") {
        callToolTip1('mode_access', 'show');
    }
    else {
        callToolTip1('mode_access', 'hide');
    }
});

$('#bname').on('focus', function() {
    callToolTip1('bname', 'destroy');
});
$('#computer').on('focus', function() {
    callToolTip1('computer', 'destroy');
});
$('#group_name').on('focus', function() {
    callToolTip1('group_name', 'destroy');
});
$('#mode_access').on('focus', function() {
    callToolTip1('mode_access', 'destroy');
});


var addExtDeviceCheck = function() {
    indexError = 0;

    var radios = document.getElementsByName("branch");

    if (radios[0].checked == true)
    {
        if ($('#bname').val().trim() === '') {
            callToolTip1('bname', 'show');
            if (indexError == 0) {
            }
            indexError = indexError + 1;
        }
    }
    else
    {
        if ($('#group_name').val().trim() === '') {
            callToolTip1('group_name', 'show');
            if (indexError == 0) {
            }
            indexError = indexError + 1;
        }
    }

    var computer = $('#pcname').val();
    if (computer.length == 0) {
        callToolTip1('computer', 'show');
        if (indexError == 0)
        {
        }
        indexError = indexError + 1;
    }
    else {
        callToolTip1('computer', 'hide');
    }

    if ($('#mode_access').val().trim() === '') {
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
    var serviceUrl = "usbprotectionmultiple";
    $('#spinner2').show();
   // alert($('#bname').val() + " " + $('#pcname').val() + " " + $('#device').val() + " " + $('#status').val() + " " + $('#executevalue').val() + " " + $('#writevalue').val())
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "branch=" + $('#bname').val()
                + "&ipadd=" + $('#pcname').val()
                + "&device=" + $('#device').val()
                + "&status=" + $('#status').val()
                + "&executeval=" + $('#executevalue').val()
                + "&writeval=" + $('#writevalue').val()
    }).done(function(data) {
        $('#spinner2').hide();
        alert(data)
        if (data == "client fail")
        {
            swal({
                title: "Fail!",
                text: "Client is not communicating",
                type: "warning",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/USBProtection/SetParameterUSB.jsp";
                }
            })
        }
        else if (data == "success")
        {
            swal({
                title: "Success!",
                text: "Policy Applied",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/USBProtection/SetParameterUSB.jsp";
                }
            })
        }
        else
        {
            var newdata = data.split(",");
            swal({
                title: "Policy Details",
                text: "Total=" + newdata[0] + " Success=" + newdata[1] + " Fail=" + newdata[2],
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/USBProtection/SetParameterUSB.jsp";
                }
            })
        }
    });
}

$("#submit-btn").click(function() {


//   if(!addExtDeviceCheck())
//    {
//        event.preventDefault();
//    }else if(addExtDeviceCheck())
//    {

    addExternalRestrictionSave();
//    }



}).show();


function deleteData_app_restrict(srno) {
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

        var serviceUrl = "deleteRestrictExternalDeviceUSB";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'srno=' + srno

        }).done(function(data) {

            if (data == "success") {
                swal({
                    title: "successfull!",
                    text: "Record Deleted!",
                    type: "success",
                    width: 350,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/USBProtection/SetParameterUSB.jsp";
                    }
                })
            }
        });
    })
}
function update_appRetrict(id) {

    $.ajax({
        type: 'POST',
        url: 'updateRestrictExternalDriveRowUSB',
        data: 'id=' + id
    }).done(function(data) {
        //alert(data)
        if (data == null) {

            $('#error').val("Data not found");

        } else {
            var userData = data.split("`");
            $('#pcnameUpdate').val(userData[0]);
            $('#ipaddressupdate').val(userData[1]);
            $('#branchUpdate').val(userData[2]);
            $('#groupUpdate').val(userData[3]);
            $('#mode_access_update').val(userData[4]);


            $('#sr_no').val(userData[5]);
            $("#model_external_drive").modal("show");
        }


    });

}


var callToolTip2 = function(fieldName, status) {

    if (fieldName == "mode_access_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Mode Of Access<span>";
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


$('#mode_access_update').on('focusout', function() {
    var usertype = $('#mode_access_update').val();

    if (usertype.trim() == "") {
        callToolTip2('mode_access_update', 'show');
    }
    else {
        callToolTip2('mode_access_update', 'hide');
    }
});





var updateExtDriveCheck = function() {


    indexError = 0;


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










$("#update_RestrictExternal_btn").click(function() {

    if (!updateExtDriveCheck())
    {
        event.preventDefault();
    } else if (updateExtDriveCheck())
    {
        // alert("save function");
        updateDriveMonitoringSave();
    }




}).show();



function updateDriveMonitoringSave() {

    $.ajax({
        type: 'POST',
        url: 'afterUpdateRestrictExternalDriveUSB',
        data: "pcnameUpdate=" + $('#pcnameUpdate').val()
                + "&ipaddressupdate=" + $('#ipaddressupdate').val()
                + "&branchUpdate=" + $('#branchUpdate').val()
                + "&groupUpdate=" + $('#groupUpdate').val()
                + "&mode_access_update=" + $('#mode_access_update').val()


                + "&sr_no=" + $('#sr_no').val(),
        success: function(data) {
//alert(data)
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
                        window.location.href = base_url + "/USBProtection/SetParameterUSB.jsp";
                    }
                })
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
            $('#pcnameUpdate').val("")
            $('#ipaddressupdate').val("")
            $('#groupUpdate').val("")
            $('#branchUpdate').val("")
            $('#mode_access_update').val("")
//            $('#appname_update').val("")

//            var l = window.location;
//            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//            window.location.href =base_url+"/USBProtection/SetParameterUSB.jsp";

        }
    })
}

$("#resetbtn").click(function() {

    callToolTip1('bname', 'destroy');
    callToolTip1('group_name', 'destroy');

    callToolTip1('mode_access', 'destroy');
    callToolTip1('computer', 'destroy');

    $('#bname').val("");
    $('#group_name').val("");
    $('#mode_access').val("");

    $("#pcname option:selected").prop("selected", false);
    $("#pcname").multiselect('refresh');

    $("#branch_wise").show("slow", function() {
    });
    brach_name();
    $("#group_wise").hide("fast", function() {
    });

}).show();