$(document).ready(function() {
//    $("#dataTable1").DataTable();
//    alert("datatable ");
    var serviceUrl = "computerEventDetails";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'

            })
            .done(
                    function(data) {
                        console.log("group" + data);
//                         alert(data);
                        var a = $("#dataTable1").DataTable({
                            lengthChange: !1,
                            "processing": true,
                            // "dom": 'rt',
                            "pageLength": 7,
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
                                    title: "Event Type"
                                },
                                {
                                    title: "Status"
                                },
                                {
                                    title: "Time Period"
                                },
                                {
                                    title: "Time(Sec)"
                                },
                                {
                                    title: "Branch Name"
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

function hideTimeWise(value)
{
    //alert(value);
    var str1 = 'logging_off';
    var str2 = 'hibernate';
    if (value == str1 || value == str2)
    {
        // alert("logg ")
        $(".timewise").hide("fast", function() {
            //     alert( "Animation complete." );
        });

    }
    else
    {
        $(".timewise").show("fast", function() {
            //     alert( "Animation complete." );
        });


    }
}



var callToolTip1 = function(fieldName, status) {
    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }

    else if (fieldName == "group_name") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Group Name<span>";
    }
    else if (fieldName == "event_type") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Event Type<span>";
    }

    else if (fieldName == "status") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Status<span>";
    }

    else if (fieldName == "time_value") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Time<span>";
    }
    else if (fieldName == "time_ext") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Time Extension<span>";
    }
    else if (fieldName == "computer") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Computer Name<span>";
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

$('#event_type').on('focusout', function() {
    var usertype = $('#event_type').val();

    if (usertype.trim() == "") {
        callToolTip1('event_type', 'show');
    }
    else {
        callToolTip1('event_type', 'hide');
    }
});

$('#status').on('focusout', function() {
    var usertype = $('#status').val();

    if (usertype.trim() == "") {
        callToolTip1('status', 'show');
    }
    else {
        callToolTip1('status', 'hide');
    }
});

$('#time_value').on('focusout', function() {
    var usertype = $('#time_value').val();

    if (usertype.trim() == "") {
        callToolTip1('time_value', 'show');
    }
    else {
        callToolTip1('time_value', 'hide');
    }
});

$('#time_ext').on('focusout', function() {
    var usertype = $('#time_ext').val();

    if (usertype.trim() == "") {
        callToolTip1('time_ext', 'show');
    }
    else {
        callToolTip1('time_ext', 'hide');
    }
});

$('#computer').on('focusout', function() {
//     callToolTip1('computer', 'hide');
    var usertype = $('#pcname').val();

    if ($('#pcname').find(":selected").text() == "") {
        callToolTip1('computer', 'hide');
    }
    else if ($('#pcname').val() === "")
    {
        callToolTip1('computer', 'show');
    }
});

$('#bname').on('focus', function() {
     callToolTip1('bname', 'hide');
});
$('#event_type').on('focus', function() {
     callToolTip1('event_type', 'hide');
});
$('#status').on('focus', function() {
     callToolTip1('status', 'hide');
});
$('#time_value').on('focus', function() {
     callToolTip1('time_value', 'hide');
});
$('#time_ext').on('focus', function() {
     callToolTip1('time_ext', 'hide');
});
$('#computer').on('focus', function() {
     callToolTip1('computer', 'hide');
});

var addGroupCheck = function() {
//alert("Rameshwar")

    indexError = 0;
    if ($('#bname').val().trim() === '') {
        callToolTip1('bname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    var selectedValues = [];
    $("#pcname :selected").each(function() {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip1('computer', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }
    if ($('#event_type').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('event_type', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    var str1 = 'logging_off';
    var str2 = 'hibernate';
    if ($('#event_type').val().trim() === str1 || $('#event_type').val().trim() === str2)
    {
        indexError = 0;
    }
    else
    {
        if ($('#time_value').val().trim() === '') {
            //      alert("in check function in if");
            callToolTip1('time_value', 'show');
            if (indexError == 0) {
            }
            indexError = indexError + 1;
        }

        if ($('#time_ext').val().trim() === '') {
            //      alert("in check function in if");
            callToolTip1('time_ext', 'show');
            if (indexError == 0) {

            }
            indexError = indexError + 1;
        }


    }




    if (indexError > 0) {
        return false;

    } else {
        return true;
    }


}

var addRemoteAuthSave = function() {
//    alert("after submit ")
    $('#spinner1').show();
    var serviceUrl = "addComputerEvent";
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
                + "&event_type=" + $('#event_type').val()
                + "&status=true"
                + "&time_value=" + $('#time_value').val()
                + "&time_ext=" + $('#time_ext').val()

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
    });
}

$("#submit-btn").click(function() {
    // alert("on submit");


    if (!addGroupCheck())
    {
        event.preventDefault();
    } else
    {
        // alert("save function");
        addRemoteAuthSave();
    }



}).show();

function deleteData_computerevent(srno) {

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

        var serviceUrl = "deleteComputerEvent";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'srno=' + srno

        }).done(function(data) {

            if (data == "success") {
                swal("Deleted!", "Your file has been deleted.", "success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href = base_url + "/admin/Parameters/ComputerEvent.jsp";

            }
        });
    })
}

function update_computerevent(id) {
    var extra = 0;
    $.ajax({
        type: 'POST',
        url: 'updateComputerEventRow',
        data: 'id=' + id
    }).done(function(data) {
        //alert(data)
        if (data == null) {

            $('#error').val("Data not found");

        } else {
            var userData = data;
            // alert(userData);
            userData = data.split("`");
            $('#pcnameUpdate').val(userData[0]);
            $('#ipaddressupdate').val(userData[1]);
            $('#branchUpdate').val(userData[2]);
            //$('#groupUpdate').val(userData[3]);
            $('#event_type_update').val(userData[3]);
            $('#status_update').val(userData[4]);
            if (userData[5] == extra)
            {
                //alert(userData[5])
                //alert(userData[6])
                $(".timewise_update").hide("fast", function() {
                    //     alert( "Animation complete." );
                });

            }
            else
            {
                $('#time_value_update').val(userData[5]);
                $('#time_ext_update').val(userData[6]);
                $(".timewise_update").show("fast", function() {
                    //     alert( "Animation complete." );
                });
            }

            $('#sr_no').val(userData[7]);
            $("#modelComputerEvent").modal("show");
        }


    });

}

var callToolTip2 = function(fieldName, status) {

    if (fieldName == "event_type_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Event Type<span>";
    }

    else if (fieldName == "status_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Status<span>";
    }

    else if (fieldName == "time_value_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Time<span>";
    }
    else if (fieldName == "time_ext_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Time Extension<span>";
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

$('#event_type_update').on('focusout', function() {
    var usertype = $('#event_type_update').val();

    if (usertype.trim() == "") {
        callToolTip2('event_type_update', 'show');
    }
    else {
        callToolTip2('event_type_update', 'hide');
    }
});

$('#status_update').on('focusout', function() {
    var usertype = $('#status_update').val();

    if (usertype.trim() == "") {
        callToolTip2('status_update', 'show');
    }
    else {
        callToolTip2('status_update', 'hide');
    }
});

$('#time_value_update').on('focusout', function() {
    var usertype = $('#time_value_update').val();

    if (usertype.trim() == "") {
        callToolTip2('time_value_update', 'show');
    }
    else {
        callToolTip2('time_value_update', 'hide');
    }
});

$('#time_ext_update').on('focusout', function() {
    var usertype = $('#time_ext_update').val();

    if (usertype.trim() == "") {
        callToolTip2('time_ext_update', 'show');
    }
    else {
        callToolTip2('time_ext_update', 'hide');
    }
});

var updateGroupCheck = function() {


    indexError = 0;


    if ($('#event_type_update').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip2('event_type_update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#status_update').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip2('status_update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    var str1 = 'logging_off';
    var str2 = 'hibernate';
    if ($('#event_type_update').val().trim() === str1 || $('#event_type_update').val().trim() === str2)
    {
        indexError = 0;

    }
    else
    {


        if ($('#time_value_update').val().trim() === '') {
            //      alert("in check function in if");
            callToolTip2('time_value_update', 'show');
            if (indexError == 0) {

            }
            indexError = indexError + 1;
        }

        if ($('#time_ext_update').val().trim() === '') {
            //      alert("in check function in if");
            callToolTip2('time_ext_update', 'show');
            if (indexError == 0) {

            }
            indexError = indexError + 1;
        }


    }




    if (indexError > 0) {
        return false;

    } else {
        return true;
    }


}

$("#update_computerevent_btn").click(function() {

    if (!updateGroupCheck())
    {
        event.preventDefault();
    } else if (updateGroupCheck())
    {
        // alert("save function");
        updateComputerEventSave();
    }



}).show();

function updateComputerEventSave() {

    //    $('#cnameupdate').val();
    //    $('#addressupdate').val();
    //    $('#contactnoupdate').val();
    //    $('#emailidupdate').val();
    //    $('#websiteupdate').val();
    //    $('#sr_no').val();



    $.ajax({
        type: 'POST',
        url: 'afterUpdateComputerEvent',
        data: "pcnameUpdate=" + $('#pcnameUpdate').val()
                + "&ipaddressupdate=" + $('#ipaddressupdate').val()
                + "&branchUpdate=" + $('#branchUpdate').val()
                //+ "&groupUpdate=" + $('#groupUpdate').val()
                + "&event_type_update=" + $('#event_type_update').val()
                + "&status_update=" + $('#status_update').val()
                + "&time_value_update=" + $('#time_value_update').val()
                + "&time_ext_update=" + $('#time_ext_update').val()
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
            //  $('#groupUpdate').val("")
            $('#branchUpdate').val("")
            $('#event_type_update').val("")
            $('#status_update').val("")
            $('#time_value_update').val("")
            $('#time_ext_update').val("")
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href = base_url + "/admin/Parameters/ComputerEvent.jsp";

        }
    })
}

function hideTimeWise_update(value){
    //alert(value);
    var str1 = 'logging_off';
    var str2 = 'hibernate';
    if (value == str1 || value == str2)
    {
        // alert("logg ")

        $(".timewise_update").hide("fast", function() {
            //     alert( "Animation complete." );
        });
        $('#time_value_update').val("")
        $('#time_ext_update').val("")
    }
    else
    {

        $(".timewise_update").show("fast", function() {
            //     alert( "Animation complete." );
        });
    

    }
}

$("#resetbtn").click(function() {

    callToolTip1('bname', 'destroy');
     callToolTip1('computer', 'destroy');
    callToolTip1('group_name', 'destroy');
    callToolTip1('pcname', 'destroy');
    callToolTip1('event_type', 'destroy');
    callToolTip1('status', 'destroy');
    callToolTip1('time_value', 'destroy');
    callToolTip1('time_ext', 'destroy');

    $("#branch_wise").show("slow", function() {
    });
    brach_name();
    $("#group_wise").hide("fast", function() {
    });
    
    $("#pcname option:selected").prop("selected", false);
    $("#pcname").multiselect('refresh');
    $("#pcname").val("");
    $("#event_type option:selected").prop("selected", false);
    
     $("#event_type").val("");
      $("#status").val("");
       $("#time_value").val("");
        $("#time_ext").val("");
     

}).show();

function getIPAWithHostname() {

    var getuser = 'getHostnameWithIPAddress';
    //alert('action='+getuser);
    $.ajax({
        url: getuser,
        type: 'POST',
        data: "branchname=" + $('#bname').val()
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
        var html = " <select class='form-control' tabindex='2' id='pcname' name='pcname'  multiple='multiple' >";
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

        document.getElementById("computer").innerHTML = html;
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
    $("#pcname").multiselect({
        includeSelectAllOption: true,
        enableFiltering: true,
        buttonWidth: '100%'
    });
}
