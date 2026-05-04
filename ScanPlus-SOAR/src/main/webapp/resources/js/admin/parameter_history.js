
window.onload = function() {
//    alert("On window onload")

    multiPC();
    $.ajax({
        url: "getUSBReportBranch1", //action name of struts
        type: "POST",
        //dataType: 'json', 

        success: function(shital) {
            ////alert(("success list:"+shital);
            var gethtml = '';

            var array = shital.split(',');
            console.log("shital:" + shital);
//                            var arr=JSON.parse(array);
//                            console.log("arr:"+arr);
            for (var i = 0; i < array.length - 1; i++)
            {

                gethtml = gethtml + '<option value="' + array[i] + '">' + array[i] + '</option>';
                ////alert((gethtml);

            }

            $('#bname').html(gethtml);
            multi();

        }
    });

};
function multi() {

//alert(("i m multi")
    $("#bname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        maxHeight: 150,
        enableFiltering: true

    });

}
function multiPC() {


    $("#ip").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        maxHeight: 150,
        enableFiltering: true

    });

}

function showDeviceName(branchname)
{


    var branchvalues = $('#bname').val();

    if (branchvalues === "ALL") {

        ////alert(("in if to get aLL pc name according branch...")
        var html = "";
        html += "";
        document.getElementById("ip").innerHTML = html;
        multiPC();
    }
    else {

//alert(("in else to get pc name according branch...")


        $.ajax({
            url: 'getUSBPC1',
            type: 'POST',
            // dataType:'json',
            data: 'branchvalues=' + branchvalues,
            success: function(shital) {

//                        alert("success ip loaded===="+shital);
                var gethtml = '';

                var array = shital.split(',');
                var array2 = shital.split('~');
                var ip1 = array2[1];
                var ip = ip1.split(",");
                var branch1 = array2[0];
                var branch = branch1.split(",");

//                            alert(ip1)
//                            alert(branch1)
//                            console.log("book:"+shital);
                for (var i = 0; i < ip.length - 1; i++)
                {

                    gethtml = gethtml + '<option value="' + ip[i] + '">' + branch[i] + '</option>';
                    ////alert(("Hello"+array[i]);
                }
                $("#ip").multiselect('destroy');
                //alert(("after")
                $('#ip').html(gethtml);
                //alert(("after put")
                multiPC();
                //alert(("after mutlti fun call")
            }
        });

    }
}

//Submit btn code

$('#submit-btn').click(function() {
    if (!validate()) {
        event.preventDefault();
    }
    else {
        submitData();
    }
});
function submitData() {
//    alert("Submit..")
    $('#spinner1').show();
    var serviceUrl = "parameterhistory";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data: "bname=" + $('#bname').val()
                + "&pcname=" + $('#ip').val()
                + "&cpuhistory=" + $('#cpuhistory').val()
                + "&ramhistory=" + $('#ramhistory').val()
                + "&iohistory=" + $('#iohistory').val()
                + "&bandwidthhistory=" + $('#bandwidthhistory').val(),
    }).done(function(data) {
        $('#spinner1').hide();
//        alert("data.." + JSON.stringify(data))
        $('#history_param_model').modal({
            show: true
        });

        var table = $("#history_param").DataTable({
            'data': data,
            'paging': true,
            'destroy': true,
            'lenghchange': false,
        });

        callToolTip231('branchcc', 'hide');
        callToolTip231('ipadd', 'hide');
        callToolTip231('cpuhistory', 'hide');
        callToolTip231('ramhistory', 'hide');
        callToolTip231('iohistory', 'hide');
        callToolTip231('bandwidthhistory', 'hide');

        $('#cpuhistory').val("");
        $('#ramhistory').val("");
        $('#iohistory').val("");
        $('#bandwidthhistory').val("");

        $("#bname option:selected").prop("selected", false);
        $("#bname").multiselect('refresh');


        $("#ip option:selected").prop("selected", false);
        $("#ip").multiselect('refresh');

    });
}




//-------------------------Validation-------------------------------

function validate()
{
    indexError = 0;
    var selectedValues = [];
    $("#branchcc :selected").each(function() {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip231('branchcc', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }

    var selectedValues = [];
    $("#ipadd :selected").each(function() {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip231('ipadd', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }

    if ($('#cpuhistory').val().trim() === '') {

        callToolTip231('cpuhistory', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#ramhistory').val().trim() === '') {

        callToolTip231('ramhistory', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#iohistory').val().trim() === '') {

        callToolTip231('iohistory', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#bandwidthhistory').val().trim() === '') {

        callToolTip231('bandwidthhistory', 'show');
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
$('#branchcc').on('focusout', function() {
    var usertype = $('#bname').val();

    if ($('#bname').find(":selected").text() == "") {
        callToolTip231('branchcc', 'hide');
    }
    else if ($('#bname').val() === "")
    {
        callToolTip231('branchcc', 'show');
    }
});

$('#ipadd').on('focusout', function() {
    var usertype = $('#ip').val();

    if ($('#ip').find(":selected").text() == "") {
        callToolTip231('ipadd', 'hide');
    }
    else if ($('#ip').val() === "")
    {
        callToolTip231('ipadd', 'show');
    }
});

$('#cpuhistory').on('focusout', function() {
    var usertype = $('#cpuhistory').val();
    if (usertype.trim() == "") {
        callToolTip231('cpuhistory', 'show');
    }
    else {
        callToolTip231('cpuhistory', 'hide');
    }
});

$('#ramhistory').on('focusout', function() {
    var usertype = $('#ramhistory').val();
    if (usertype.trim() == "") {
        callToolTip231('ramhistory', 'show');
    }
    else {
        callToolTip231('ramhistory', 'hide');
    }
});

$('#iohistory').on('focusout', function() {
    var usertype = $('#iohistory').val();
    if (usertype.trim() == "") {
        callToolTip231('iohistory', 'show');
    }
    else {
        callToolTip231('iohistory', 'hide');
    }
});

$('#bandwidthhistory').on('focusout', function() {
    var usertype = $('#bandwidthhistory').val();
    if (usertype.trim() == "") {
        callToolTip231('bandwidthhistory', 'show');
    }
    else {
        callToolTip231('bandwidthhistory', 'hide');
    }
});
//----------FOCUS - END----------

//--------------ON FOCUS--------

$('#branchcc').on('focus', function() {
    callToolTip231('branchcc', 'destroy');
});

$('#ipadd').on('focus', function() {
    callToolTip231('ipadd', 'destroy');
});
$('#cpuhistory').on('focus', function() {
    callToolTip231('cpuhistory', 'destroy');
});

$('#ramhistory').on('focus', function() {
    callToolTip231('ramhistory', 'destroy');
});
$('#iohistory').on('focus', function() {
    callToolTip231('iohistory', 'destroy');
});

$('#bandwidthhistory').on('focus', function() {
    callToolTip231('bandwidthhistory', 'destroy');
});
//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip231 = function(fieldName, status) {

    if (fieldName == "branchcc") {
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    if (fieldName == "ipadd") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }
    if (fieldName == "cpuhistory") {
        var errorMessage = "<span>Please Select CPU History<span>";
    }
    if (fieldName == "ramhistory") {
        var errorMessage = "<span>Please Select RAM History<span>";
    }
    if (fieldName == "iohistory") {
        var errorMessage = "<span>Please Select IO History<span>";
    }
    if (fieldName == "bandwidthhistory") {
        var errorMessage = "<span>Please Select Bandwidth History<span>";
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

    callToolTip231('branchcc', 'hide');
    callToolTip231('ipadd', 'hide');
    callToolTip231('cpuhistory', 'hide');
    callToolTip231('ramhistory', 'hide');
    callToolTip231('iohistory', 'hide');
    callToolTip231('bandwidthhistory', 'hide');

    $('#cpuhistory').val("");
    $('#ramhistory').val("");
    $('#iohistory').val("");
    $('#bandwidthhistory').val("");

    $("#bname option:selected").prop("selected", false);
    $("#bname").multiselect('refresh');


    $("#ip option:selected").prop("selected", false);
    $("#ip").multiselect('refresh');

    multiPC();
    multi();
});

