/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
function listing() {
    $("#dataTable1").DataTable();
//alert("datatable ");
    var serviceUrl = "pendriveCopyFileDetails";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'

            })
            .done(
                    function(data) {
                        console.log("group" + data);
                        //   alert(data);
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
                                    title: "Monitoring of Data"
                                },
                                {
                                    title: "Extension of File"
                                },
                                {
                                    title: "File Size(Min-MB)"
                                },
                                {
                                    title: "File Size(Max-MB)"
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
}
$(document).ready(function() {
    listing();

});




var callToolTip1 = function(fieldName, status) {
    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }

    else if (fieldName == "group_name") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Group Name<span>";
    }
    else if (fieldName == "file_size_min") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Minimun File Size<span>";
    }
    else if (fieldName == "file_size_max") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Maximum File Size<span>";
    }
    else if (fieldName == "computer") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Computer Name<span>";
    }
    else if (fieldName == "content_type11") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Content Type<span>";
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

$('#computer').on('focusout', function() {
    var usertype = $('#pcname').val();

    if ($('#pcname').find(":selected").text() == "") {
        callToolTip1('computer', 'hide');
    }
    else if ($('#pcname').val() === "")
    {
        callToolTip1('computer', 'show');
    }
});
$('#content_type11').on('focusout', function() {
    var usertype = $('#content_type').val();

    if ($('#content_type').find(":selected").text() == "") {
        callToolTip1('content_type11', 'hide');
    }
    else if ($('#content_type').val() === "")
    {
        callToolTip1('content_type11', 'show');
    }
});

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
$('#file_size_min').on('focusout', function() {
    var usertype = $('#file_size_min').val();

    if (usertype.trim() == "") {
        callToolTip1('file_size_min', 'show');
    }
    else {
        callToolTip1('file_size_min', 'hide');
    }
});
$('#file_size_max').on('focusout', function() {
    var usertype = $('#file_size_max').val();

    if (usertype.trim() == "") {
        callToolTip1('file_size_max', 'show');
    }
    else {
        callToolTip1('file_size_max', 'hide');
    }
});


$('#bname').on('focus', function() {
    callToolTip1('bname', 'destroy');
});
$('#computer').on('focus', function() {
    callToolTip1('computer', 'destroy');
});
$('#content_type11').on('focus', function() {
    callToolTip1('content_type11', 'destroy');
});
$('#group_name').on('focus', function() {
    callToolTip1('group_name', 'destroy');
});
$('#file_size_max').on('focus', function() {
    callToolTip1('file_size_max', 'destroy');
});
$('#file_size_min').on('focus', function() {
    callToolTip1('file_size_min', 'destroy');
});

var addPendriveCheck = function() {
    indexError = 0;

//    var radios = document.getElementsByName("branch");




//    if (radios[0].checked == true)
//    {

        if ($('#bname').val().trim() === '') {
            //      alert("in check function in if");
            callToolTip1('bname', 'show');
            if (indexError == 0) {

            }
            indexError = indexError + 1;
        }
//    }
//    else
//    {



//        if ($('#group_name').val().trim() === '') {
//            //      alert("in check function in if");
//            callToolTip1('group_name', 'show');
//            if (indexError == 0) {
//
//            }
//            indexError = indexError + 1;
//        }

//    }

    var branchchks = document.getElementsByName('pcname');

    if (branchchks.length < 0)
    {


        callToolTip1('pcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }



    var contenttypechks = document.getElementsByName('content_type');

    if (contenttypechks.length < 0)
    {


        callToolTip1('content_type', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#file_size_min').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('file_size_min', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#file_size_max').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('file_size_max', 'show');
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

        callToolTip1('computer', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }
    var selectedValues = [];
    $("#content_type :selected").each(function() {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip1('content_type11', 'show');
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
var addPenDriveMonitoringSave = function() {
//alert("after submit ")
    var serviceUrl = "addPDCopyDetails";
    $('#spinner1').show();
//alert("pcname=" + $('#pcname').val()
//        + "&group_name=" + $('#group_name').val()
//        +"&bname=" + $('#bname').val()
//        +"&mode_access=" + $('#mode_access').val()
//        +"&appname=" + $('#appname').val()
//        )
//    alert(serviceUrl)
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data: "pcname=" + $('#pcname').val()
                + "&group_name=" + $('#group_name').val()
                + "&bname=" + $('#bname').val()
                + "&mode_access=" + $('#mode_access').val()
                + "&content_type=" + $('#content_type').val()
                + "&file_size_min=" + $('#file_size_min').val()
                + "&file_size_max=" + $('#file_size_max').val(),
        success: function(data) {
            $('#spinner1').hide();
//        alert(data)
            $('#external_usb').modal({
                show: true
            });
            var table = $("#external_usb_param").DataTable({
                'data': data,
                'paging': true,
                'destroy': true,
                'lenghchange': false,
            });
            listing();
//            alert(data);
        }

    });
}

$("#submit-btn").click(function() {
    // alert("on submit");
    if (!addPendriveCheck())
    {
        event.preventDefault();
    } else if (addPendriveCheck())
    {
        // alert("save function");
        addPenDriveMonitoringSave();
    }

//    if(addPendriveCheck())
//    {
//        //alert("save function");
//        addPenDriveMonitoringSave();
//    }
});

//delete the data

function deleteData_pendrivemonitoring(srno) {
//alert(srno);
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
        $("#spinner3"+srno).show();
        var serviceUrl = "deletePendriveCopyFile";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'srno=' + srno

        }).done(function(data) {
            $("#spinner3"+srno).hide();

            if (data == "success") {
                swal({
                    title: "Deleted",
                    type: "sucess",
                    confirmButtonText: "ok"
                })
//                var l = window.location;
//                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                window.location.href = base_url + "/admin/Parameters/PendriveCopyFile.jsp";

            } else {
                swal({
                    title: "Client is Not Communicating",
                    type: "warning",
                    confirmButtonText: "ok"
                })
            }
        });
    })
}


function update_pendrivemonitoring(id) {

    $.ajax({
        type: 'POST',
        url: 'updatePenDriveMonitorRow',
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
            $('#content_type_update').val(userData[5]);
            $('#file_size_min_update').val(userData[6]);
            $('#file_size_max_update').val(userData[7]);
            $('#sr_no').val(userData[8]);
            $("#modelpenDriveMonitoring").modal("show");
        }


    });

}



var callToolTip2 = function(fieldName, status) {

    if (fieldName == "content_type_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Content Type<span>";
    }

    else if (fieldName == "file_size_min_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Minimun File Size<span>";
    }
    else if (fieldName == "file_size_max_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Maximum File Size<span>";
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


$('#content_type_update').on('focusout', function() {
    var usertype = $('#content_type_update').val();

    if (usertype.trim() == "") {
        callToolTip2('content_type_update', 'show');
    }
    else {
        callToolTip2('content_type_update', 'hide');
    }
});

$('#file_size_min_update').on('focusout', function() {
    var usertype = $('#file_size_min_update').val();

    if (usertype.trim() == "") {
        callToolTip2('file_size_min_update', 'show');
    }
    else {
        callToolTip2('file_size_min_update', 'hide');
    }
});


$('#file_size_max_update').on('focusout', function() {
    var usertype = $('#file_size_max_update').val();

    if (usertype.trim() == "") {
        callToolTip2('file_size_max_update', 'show');
    }
    else {
        callToolTip2('file_size_max_update', 'hide');
    }
});


var updatePendrive = function() {


    indexError = 0;

    var content_type_update = document.getElementsByName('content_type_update');

    if (content_type_update.length < 0)
    {


        callToolTip1('content_type_update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }



    if ($('#file_size_min_update').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip2('file_size_min_update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#file_size_max_update').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip2('file_size_max_update', 'show');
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







$("#update_pendrivemonitoring_btn").click(function() {

    if (!updatePendrive())
    {
        event.preventDefault();
    } else if (updatePendrive())
    {
        // alert("save function");
        updatepenDriveMonitoringSave();
    }




}).show();



function updatepenDriveMonitoringSave() {

//    $('#cnameupdate').val();
//    $('#addressupdate').val();
//    $('#contactnoupdate').val();
//    $('#emailidupdate').val();
//    $('#websiteupdate').val();
//    $('#sr_no').val();

    $("#spinner4").show();

    $.ajax({
        type: 'post',
        url: 'afterUpdatepenDriveMonitoring',
        data: "pcnameUpdate=" + $('#pcnameUpdate').val()
                + "&ipaddressupdate=" + $('#ipaddressupdate').val()
                + "&branchUpdate=" + $('#branchUpdate').val()
                + "&groupUpdate=" + $('#groupUpdate').val()
                + "&mode_access_update=" + $('#mode_access_update').val()
                + "&content_type_update=" + $('#content_type_update').val()
                + "&file_size_min_update=" + $('#file_size_min_update').val()
                + "&file_size_max_update=" + $('#file_size_max_update').val()
                + "&sr_no=" + $('#sr_no').val(),
        success: function(data) {
             $("#spinner4").hide();
              $("#modelpenDriveMonitoring").modal("hide");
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
            $('#content_type_update').val("")
            $('#file_size_min_update').val("")
            $('#file_size_max_update').val("")
//            var l = window.location;
//            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//            window.location.href = base_url + "/admin/Parameters/PendriveCopyFile.jsp";

        }
    })
}


$("#resetbtn").click(function() {

    callToolTip1('bname', 'destroy');
    callToolTip1('group_name', 'destroy');
    callToolTip1('file_size_min', 'destroy');
    callToolTip1('file_size_max', 'destroy');
    callToolTip1('computer', 'destroy');
    callToolTip1('content_type11', 'destroy');
    $('#bname').val("");
    $('#group_name').val("");
    $('#file_size_min').val("");
    $('#file_size_max').val("");

    $("#pcname option:selected").prop("selected", false);
    $("#pcname").multiselect('refresh');
    $("#content_type option:selected").prop("selected", false);
    $("#content_type").multiselect('refresh');

    $("#branch_wise").show("slow", function() {
    });
    brach_name();
    $("#group_wise").hide("fast", function() {
    });

}).show();

function refresh() {
    preConfirm: {
        var l = window.location;
        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
        window.location.href = base_url + "/admin/Parameters/PDCopyFile.jsp";
    }
}