$(document).ready(function() {

    onloadMultiSelect();

    var serviceUrl = "usernameDataMultiple";
    $.ajax(
            {
                type: 'POST',                
                url: serviceUrl,
                success: function(data) {

                    var username = data;
                    var d = username.split(",");
                    var html = "<select id='username'  class='form-control'  data-toogle='tooltip' name='username' multiple='multiple'>";

                    for (var i = 0; i < d.length - 1; i++) {

                        html = html + "<option value='" + d[i] + "'>" + d[i] + "</option>";
                    }
                    html += "</select>";
                    $('#usernameDiv').html(html);
                    onloadMultiSelect();
                }
            });


});

function onloadMultiSelect() {    
    $("#username").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        maxHeight: 150,
        enableCaseInsensitiveFiltering: true,
        enableFiltering: true
    });
}

$(document).ready(function() {

    var serviceUrl1 = "branchDataMultiple";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl1,
                success: function(data) {

                    var branch = data;
                    var d = branch.split(",");
                    var html = "<option value='0'>--Please Select Branch Name--</option>";

                    for (var i = 0; i < d.length - 1; i++) {

                        html = html + "<option value='" + d[i] + "'>" + d[i] + "</option>";
                    }
                    $('#branch').html(html);
                }
            });

});


function getDeviceName(value) {
    var serviceUrl = "deviceNameDataMultiple";
    $.ajax(
            {
                type: 'POST',
                data: "branch=" + value,
                url: serviceUrl,
                success: function(data) {

                    var device = data;
                    var d = device.split(",");
                    var html = "<option value='1'>--Please Select Device Name--</option>";

                    for (var i = 0; i < d.length - 1; i++) {

                        html = html + "<option value='" + d[i] + "'>" + d[i] + "</option>";
                    }
                    $('#device').html(html);
                }
            });

}

function getIPAddress(value) {
    var serviceUrl = "ipAddressDataMultiple";
    var branch = $("#branch").val();


    $.ajax(
            {
                type: 'POST',
                data: "device=" + value
                        + "&branch=" + branch,
                url: serviceUrl,
                success: function(data) {

                    var ipAddress = data;
                    var d1 = ipAddress.split("~");
                    var d = d1[0].split(",");

                    $('#ipAddress').val(d[0]);
                    $('#zoneName').val(d[1]);
                    $('#macAddress').val(d1[1]);

                }
            });

}

var multipleAssignAssetSave = function() {

    var serviceUrl = "assignAssetDataMultiple";
    $("#spinner2").show();
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data:  "username=" + $('#username').val()
                + "&branch=" + $('#branch').val()
                + "&device=" + $('#device').val()
                + "&ipAddress=" + $('#ipAddress').val()
                + "&zoneName=" + $('#zoneName').val()
                + "&macAddress=" + $('#macAddress').val()
    }).done(function(data) {
        $("#spinner2").hide();
        
        if (data === "success") {

            swal({
                title: "Successfully!",
                text: "User Assigned Successfully",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonText:
                        'OK',
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Multiple_Asset_Assign.jsp";
                },
                cancelButtonClass: "btn btn-danger m-l-10"

            });
        }

        else if (data === "exist")
        {
            swal({
                title: "Successfully!",
                text: "User Re-assigned Successfully",
                type: "info",
                width: 300,
                showCancelButton: !0,
                confirmButtonText:
                        'OK',
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Multiple_Asset_Assign.jsp";
                },
                cancelButtonClass: "btn btn-danger m-l-10"

            });

        }
    
        $("#username option:selected").prop("selected", false);
        $("#username").multiselect('refresh');

        $('#branch').val("0");
        $('#device').val("1");

        $('#ipAddress').val("");
        $('#zoneName').val("");
        $('#macAddress').val("");

    });
};

//----------On Subbmit Button----------
$("#submit-btn").click(function() {

    if (!validate()) {
        event.preventDefault();
    }
    else {
        multipleAssignAssetSave();
    }
}).show();

//------------------------Validation-------------------------------

function validate() {
    indexError = 0;

    var selectedValues1 = [];
    $("#usernameDiv :selected").each(function() {
        selectedValues1.push($(this).val());
    });

    if (selectedValues1.toString() === '') {
        callToolTip('usernameDiv', 'show');
        indexError = indexError + 1;
    }

    if ($('#branch').val().trim() == '0') {

        callToolTip('branch', 'show');
        indexError = indexError + 1;
    }
    if ($('#device').val().trim() === '1') {

        callToolTip('device', 'show');
        indexError = indexError + 1;
    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}

//------------focusout----------

$('#usernameDiv').on('focusout', function() {

    if ($('#username').find(":selected").text() == "") {
        callToolTip('usernameDiv', 'hide');
    }
    else if ($('#username').val() === "")
    {
        callToolTip('usernameDiv', 'show');
    }
});

$('#branch').on('focusout', function() {
    var usertype = $('#branch').val();
    if (usertype.trim() == "0") {
        callToolTip('branch', 'show');
    }
    else {
        callToolTip('branch', 'hide');
    }
});

$('#device').on('focusout', function() {
    var usertype = $('#device').val();
    if (usertype.trim() == "1") {
        callToolTip('device', 'show');
    }
    else {
        callToolTip('device', 'hide');
    }
});
//----------FOCUS - END----------

//--------------ON FOCUS--------



$('#username').on('focus', function() {
    callToolTip('usernameDiv', 'destroy');
});

$('#branch').on('focus', function() {
    callToolTip('branch', 'destroy');
});

$('#device').on('focus', function() {
    callToolTip('device', 'destroy');
});
//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip = function(fieldName, status) {
  
    if (fieldName == "usernameDiv") {
        var errorMessage = "<span>Please Select User Name<span>";
    }
    if (fieldName == "branch") {
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    if (fieldName == "device") {
        var errorMessage = "<span>Please Select Device Name<span>";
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
    
    callToolTip('usernameDiv', 'hide');
    callToolTip('branch', 'hide');
    callToolTip('device', 'hide');

    $("#username option:selected").prop("selected", false);
    $("#username").multiselect('refresh');

    $('#branch').val("0");
    $('#device').val("1");

    $('#ipAddress').val("");
    $('#zoneName').val("");
    $('#macAddress').val("");

});