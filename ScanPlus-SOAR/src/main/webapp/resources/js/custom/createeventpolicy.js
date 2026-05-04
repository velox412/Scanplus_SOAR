window.onload = function() {
    $('#result').hide();
// var getuser = 'DeviceNameValues';
    var getuser = 'WindowsLogType';
//    $.ajax({
//        url: getuser,
//        type: 'POST',    
//    }).done(function(data) {
//        var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//        var html = " <select class='form-control' tabindex='2' id='windowlogtype' name='windowlogtype'  multiple='multiple'>";
//        var ind, ip, atmid, len;
//        for (var i = 0; i < length; i++) {
//            ip = d[i];
//            html += '<option value="' + ip + '">' + ip
//                    + '</option>';
//        }
//        html += "</select>";
//        document.getElementById("windowlogtype1").innerHTML = html;
//        multi();
//
//    });
//    

    var geteventtype = 'eventtype';

//    $.ajax({
//        url: geteventtype,
//        type: 'POST'
//    }).done(function(data) {
//
//        var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//        var html = " <option value=''>Please Select Level</option>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }
//        document.getElementById("level").innerHTML = html;
//    });
    multi();
};

function multi() {
    $("#windowlogtype").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        enableFiltering: true
    });
}


//$("#submit").click(function() {
//
////    if (ViewScreenshotsCheck()) {
//    CreatePolicyEventSave();
////    }
//
//}).show();




var CreatePolicyEventSave = function() {
    // alert("add company")
    var serviceUrl = "CreateEventPolicy";
    var level = $('#level').val();

    if (level == "All") {
        level = "Critical,Warning,Verbose,Error,Information";
    }
    $('#spinner2').show();
    // alert(serviceUrl)
//    alert($('#policyname').val());
//    alert($('#windowlogtype').val());
//    alert($('#level').val());
//    alert($('#eventid').val());
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "policyname=" + $('#policyname').val()
                + "&windowlogtype=" + $('#windowlogtype').val()
                + "&level=" + level
                + "&eventid=" + $('#eventid').val(),
    }).done(function(data) {
        $('#spinner2').hide();
//        alert("data"+data);
        if (data == "success") {
            swal({
                title: "Successfully!",
                text: "Record Insert successfully!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10"
            })
        } else {

            swal({
                title: "Exist!",
                text: "Data Already Exist!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10"
            });
        }
        listing();
    });
};

function listing() {

    $(document).ready(function() {
//alert("inside listing...")


        $("#dataTable1").DataTable();

        var serviceUrl = "ViewEventPolicy";
        $.ajax(
                {
                    type: 'POST',
                    url: serviceUrl,
                    dataType: 'json'

                })
                .done(
                        function(data) {
//          alert(data);
                            var a = $("#dataTable1").DataTable({
                                lengthChange: !1,
                                "processing": true,
                                // "dom": 'rt',
                                "pageLength": 10,
                                data: data,
                                columns: [
//                     {
//                    title: "Sr No."
//                },
                                    {
                                        title: "Policy Name"
                                    },
                                    {
                                        title: "Windows Log Type"
                                    },
                                    {
                                        title: "Level"
                                    },
                                    {
                                        title: "Event ID"
                                    },
                                    {
                                        title: "Action"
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

}




function deleteData_policy(eventid) {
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

        var serviceUrl = "delete_policy";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'eventid=' + eventid

        }).done(function(data) {

            if (data == "success") {
                swal("Deleted!", "Your Policy has been deleted.", "success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href = base_url + "/Monitoring/CreateEventPolicy.jsp";

            }
        });
    })
}


//-------------------------onsubmit button------------
$("#submit").click(function() {
    if (!validate()){
        event.preventDefault();
    }
    else{
        CreatePolicyEventSave();
    }

}).show();


//-------------------------Validation-------------------------------

function validate()
{
    indexError = 0;
    if ($('#policyname').val().trim() === '') {

        callToolTip231('policyname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    var selectedValues = [];
    $("#windowlogtype1 :selected").each(function () {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip231('windowlogtype1', 'show');
        if (indexError == 0) {
            
        }
        indexError = indexError + 1;

    }

    if ($('#level').val().trim() === '') {

        callToolTip231('level', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#eventid').val().trim() === '') {

        callToolTip231('eventid', 'show'); 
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

//------------focusout----------
$('#policyname').on('focusout', function () {
    var usertype = $('#policyname').val();
    if (usertype.trim() == "") {
        callToolTip231('policyname', 'show');
    }
    else {
        callToolTip231('policyname', 'hide');
    }
});

$('#windowlogtype1').on('focusout', function () {
       var usertype = $('#windowlogtype1').val();

    if ($('#windowlogtype1').find(":selected").text() == "") {
        callToolTip231('windowlogtype1', 'hide');
    }
    else if ($('#windowlogtype1').val() === "")
    {
        callToolTip231('windowlogtype1', 'show');
    }
});

$('#level').on('focusout', function () {
    var usertype = $('#level').val();
    if (usertype.trim() == "") {
        callToolTip231('level', 'show');
    }
    else {
        callToolTip231('level', 'hide');
    }
});

$('#eventid').on('focusout', function () {
    var usertype = $('#eventid').val();
    if (usertype.trim() == "") {
        callToolTip231('eventid', 'show');
    }
    else {
        callToolTip231('eventid', 'hide');
    }
});
//----------FOCUS - END----------

//--------------ON FOCUS--------

$('#policyname').on('focus', function () {
    callToolTip231('policyname', 'destroy');
});

$('#level').on('focus', function () {
    callToolTip231('level', 'destroy');
});
$('#eventid').on('focus', function () {
    callToolTip231('eventid', 'destroy');
});

$('#windowlogtype1').on('focus', function () {
    callToolTip231('windowlogtype1', 'destroy');
});
//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip231 = function (fieldName, status) {

    if (fieldName == "policyname") {
        var errorMessage = "<span>Please Select Policy Name<span>";
    }
    if (fieldName == "windowlogtype1") {
        var errorMessage = "<span>Please Select Windows Log Type<span>";
    }
    if (fieldName == "level") {
        var errorMessage = "<span>Please Select Level<span>";
    }
    if (fieldName == "eventid") {
        var errorMessage = "<span>Please Select Event ID<span>";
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
//-------------reset btn-----------
$('#resetbtn').click(function(){
    callToolTip231('policyname', 'hide');
    callToolTip231('level', 'hide');
    callToolTip231('eventid', 'hide');
    callToolTip231('windowlogtype1', 'hide');
    $('#policyname').val("");
    $('#level').val("");
    $('#eventid').val("");
    
    $("#windowlogtype option:selected").prop("selected", false);
                $("#windowlogtype").multiselect('refresh');
     multi();
});