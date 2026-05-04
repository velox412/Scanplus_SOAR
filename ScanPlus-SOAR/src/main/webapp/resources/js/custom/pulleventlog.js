

window.onload = function() {
//                        alert("HHH")

    var getBranch = 'getipeventlog';
    $.ajax({
        url: getBranch,
        type: 'POST'

    }).done(function(data1) {
//        alert("HH1")
//        alert("data:"+data1)
        var pollingHost = data1;
        var d = pollingHost.split(",");
        var length = d.length;
        var html = " ";
//        html += "<option value='ALL'>ALL</option>";
        for (var i = 0; i < length; i++) {
            var ttt = d[i].split("~");
            html += '<option value="' + ttt[0] + '">' + ttt[1]
                    + '</option>';
        }
//alert(html)
        document.getElementById("ipadd").innerHTML = html;
        multiIP();
    });
};
function multiIP() {
    $("#ipadd").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        enableFiltering: true

    });
}

$(function() {

    $("#type1").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        enableFiltering: true

    });
    //from Date picker
    $('#FromDate').datepicker({
        autoclose: true,
        format: 'yyyy-mm-dd 00:00:00',
        todayHighlight: !0
    }).on('change', function() {
        callToolTip231('FromDate', 'hide');
    });
    // to Date picker 
    $('#ToDate').datepicker({
        autoclose: true,
        format: 'yyyy-mm-dd 23:59:59',
        todayHighlight: !0
    }).on('change', function() {
        callToolTip231('ToDate', 'hide');
    });
});
//$("#submit").click(function() {
function pulleventreport() {
//    alert("On Submit..")
    $("#spinner2").show();
    $.ajax({
        url: 'pulleventlog',
        type: 'post',
        dataType:'json',
        data: 'from=' + $("#FromDate").val() + "&to=" + $("#ToDate").val() + "&ip=" + $("#ipadd").val() + "&type=" + $("#type1").val(),
        success: function(data1) {
            $("#spinner2").hide();

            $('#external_usb').modal({
                show: true
            });
            var table = $("#external_usb_param").DataTable({
                'data': data1,
                'paging': true,
                'destroy': true,
                'lenghchange': false,
            });
//            if (data1 === "FailClient") {
//                swal({
//                    title: "Failed!",
//                    text: "Client is Not Communicating",
//                    type: "error",
//                    width: 300,
//                    showCancelButton: !0,
//                    confirmButtonClass: "btn btn-danger",
//                    preConfirm: function() {
//                        var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                        window.location.href = base_url + "/admin/PullEventLog.jsp";
//                    }
//                })
//            } else if (data1 === "NoData") {
//                swal({
//                    title: "Failed!",
//                    text: "Records Not Pull",
//                    type: "error",
//                    width: 300,
//                    showCancelButton: !0,
//                    confirmButtonClass: "btn btn-danger",
//                    preConfirm: function() {
//                        var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                        window.location.href = base_url + "/admin/PullEventLog.jsp";
//                    }
//                })
//            } else {
//                swal({
//                    title: "Success!",
//                    text: data1 + ":Records Pulled Successfully!",
//                    type: "success",
//                    width: 300,
//                    showCancelButton: !0,
//                    confirmButtonClass: "btn btn-danger",
//                    preConfirm: function() {
//                        var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                        window.location.href = base_url + "/admin/PullEventLog.jsp";
//                    }
//                })
//            }

        }
    })
}
//})

//-------------------------onsubmit button------------
$("#submit").click(function() {
    if (!validate()) {
        event.preventDefault();
    }
    else {
        pulleventreport();
    }

}).show();
//-------------------------Validation-------------------------------

function validate()
{
    indexError = 0;
    if ($('#FromDate').val().trim() === '') {

        callToolTip231('FromDate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#ToDate').val().trim() === '') {

        callToolTip231('ToDate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


//    if ($('#ipadd').val().trim() === '') {
//
//        callToolTip231('ipadd', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }

    var selectedValues = [];
    $("#ipadd1 :selected").each(function() {
        selectedValues.push($(this).val());
    });
    if (selectedValues.toString() === '') {
        callToolTip231('ipadd1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


//    if ($('#type1').val().trim() === '') {
//
//        callToolTip231('type1', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }



    var selectedValues1 = [];
    $("#type :selected").each(function() {
        selectedValues1.push($(this).val());
    });
    if (selectedValues1.toString() === '') {
        callToolTip231('type', 'show');
        indexError = indexError + 1;
    }


    if (indexError > 0) {
        return false;
    } else {
        return true;
    }
}

//------------focusout----------
$('#FromDate').on('focusout', function() {
    var usertype = $('#FromDate').val();
    console.log(usertype)
    if (usertype.trim() == "") {
        callToolTip231('FromDate', 'show');
    }
    else {
        callToolTip231('FromDate', 'hide');
    }
});
$('#ToDate').on('focusout', function() {
    var usertype = $('#ToDate').val();
    if (usertype.trim() == "") {
        callToolTip231('ToDate', 'show');
    }
    else {
        callToolTip231('ToDate', 'hide');
    }
});
$('#ipadd1').on('focusout', function() {
    var usertype = $('#ipadd').val();
    if (usertype.trim() == "") {
        callToolTip231('ipadd', 'show');
    }
    else {
        callToolTip231('ipadd', 'hide');
    }
});
$('#type').on('focusout', function() {
    var usertype = $('#type1').val();
    if (usertype.trim() == "") {
        callToolTip231('type1', 'show');
    }
    else {
        callToolTip231('type1', 'hide');
    }
});
//----------FOCUS - END----------

//--------------ON FOCUS--------

$('#FromDate').on('focus', function() {
    callToolTip231('FromDate', 'destroy');
});
$('#ToDate').on('focus', function() {
    callToolTip231('ToDate', 'destroy');
});
$('#ipadd1').on('focus', function() {
    callToolTip231('ipadd', 'destroy');
});
$('#type').on('focus', function() {
    callToolTip231('type1', 'destroy');
});
//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip231 = function(fieldName, status) {

    if (fieldName == "FromDate") {
        var errorMessage = "<span>Please Select From Date<span>";
    }
    if (fieldName == "ToDate") {
        var errorMessage = "<span>Please Select To Date<span>";
    }
    if (fieldName == "ipadd1") {
        var errorMessage = "<span>Please Select Host Name<span>";
    }
    if (fieldName == "type") {
        var errorMessage = "<span>Please Select Type<span>";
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
$('#resetbtn').click(function() {
    callToolTip231('FromDate', 'hide');
    callToolTip231('ToDate', 'hide');
    callToolTip231('ipadd1', 'hide');
    callToolTip231('type', 'hide');
    $('#FromDate').val("");
    $('#ToDate').val("");
//    $('#ipadd').val("");
//    $('#type1').val("");

    $("#ipadd option:selected").prop("selected", false);
    $("#ipadd").multiselect('refresh');
    $("#type1 option:selected").prop("selected", false);
    $("#type1").multiselect('refresh');
});