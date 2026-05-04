$(document).ready(function() {
    
   var serviceUrl = "usernameData";
    $.ajax(
            {
                type: 'POST',                
                url: serviceUrl,
               
                success: function(data) {
//                    alert("hhh "+data);
                    var username = data;
                    var d = username.split(",");
                    var html = "<option value='1'>--Please Select Username--</option>";
//                    alert(d[0]);
                    for(var i=0; i<d.length-1; i++) {
//                        alert(d[i]);
                       html=html+"<option value='"+d[i]+"'>"+d[i]+"</option>";
                    }
                  $('#username').html(html);
                }
            })
            .done(
                function(data) {

        });

});

$(document).ready(function() {
    
    var serviceUrl1 = "branchData";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl1,
               
                success: function(data) {
//                    alert("hhh "+data);
                    var branch = data;
                    var d = branch.split(",");
                    var html = "<option value='0'>--Please Select Branch Name--</option>";
//                    alert(d[0]);
                    for(var i=0; i<d.length-1; i++) {
//                        alert(d[i]);
                       html=html+"<option value='"+d[i]+"'>"+d[i]+"</option>";
                    }
                  $('#branch').html(html);
                }
            })
            .done(
                function(data) {

            });

});

function getDeviceName(value) {
    var serviceUrl = "deviceNameData";
    $.ajax(
            {
                type: 'POST',
                data: "branch="+value,
                url: serviceUrl,
               
                success: function(data) {
//                    alert("hhh "+data);
                    var device = data;
                    var d = device.split(",");
                    var html = "<option value='1'>--Please Select Device Name--</option>";
//                    alert(d[0]);
                    for(var i=0; i<d.length-1; i++) {
//                        alert(d[i]);
                       html=html+"<option value='"+d[i]+"'>"+d[i]+"</option>";
                    }
                  $('#device').html(html);
                }
            })
            .done(
                function(data) {

        });

}

function getFirstNLastName(value) {
    var serviceUrl = "firstNLastNameData";
    
    $.ajax(
            {
                type: 'POST',
                data: "username="+value,                      
                url: serviceUrl,
               
                success: function(data) {
//                    alert("hhh "+data);
                    var username = data;
                    var d = username.split(",");
                    
//                    var html = "<option value='1'>--Please Select Username--</option>";
////                    alert(d[0]);
//                    for(var i=0; i<d.length; i++) {
//                        alert(d[i]);
//                       html=html+"<option value='"+d[i]+"'>"+d[i]+"</option>";
//                    }
                  $('#firstname').val(d[0]);
                  $('#lastname').val(d[1]);
                }
            })
            .done(
                function(data) {

        });

}

function getIPAddress(value) {
    var serviceUrl = "ipAddressData";
    var branch = $("#branch").val();
    
    $.ajax(
            {
                type: 'POST',
                data: "device="+value
                      +"&branch="+branch,
                url: serviceUrl,
               
                success: function(data) {
//                    alert("hhh "+data);
                    var ipAddress = data;
                    var d = ipAddress.split(",");
                    
//                    var html = "<option value='1'>--Please Select Username--</option>";
////                    alert(d[0]);
//                    for(var i=0; i<d.length; i++) {
//                        alert(d[i]);
//                       html=html+"<option value='"+d[i]+"'>"+d[i]+"</option>";
//                    }
                  $('#ipAddress').val(d[0]);
                  $('#zoneName').val(d[1]);
                  
                }
            })
            .done(
                function(data) {

        });

}




var assignAssetSave = function() {
//    alert("inside assign asset");
    var serviceUrl = "assignAssetData";
    $("#spinner2").show();
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "username=" + $('#username').val()
                + "&firstname=" + $('#firstname').val()
                + "&lastname=" + $('#lastname').val()
                + "&branch=" + $('#branch').val()
                + "&device=" + $('#device').val()
                + "&ipAddress=" + $('#ipAddress').val()
                + "&zoneName=" + $('#zoneName').val()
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
                    window.location.href = base_url + "/Assign_Asset.jsp";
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
                    window.location.href = base_url + "/Assign_Asset.jsp";
                },
                cancelButtonClass: "btn btn-danger m-l-10"

            });

        }

        
        $('#username').val("1");
        $('#firstname').val("");
        $('#lastname').val("");
        $('#branch').val("0");
        $('#device').val("1");
        $('#ipAddress').val("");
        $('#zoneName').val("");

    });
};


//----------On Subbmit Button----------
$("#submit-btn").click(function() {

if (!validate()) {
        event.preventDefault();
    }
    else{
        assignAssetSave();
    }
}).show();


//------------------------Validation-------------------------------

function validate()
{
    indexError = 0;
    if ($('#username').val().trim() === '1') {

        callToolTip231('username', 'show');        
        indexError = indexError + 1;
    }
    

    if ($('#branch').val().trim() == '0') {

        callToolTip231('branch', 'show');        
        indexError = indexError + 1;
    }
    if ($('#device').val().trim() === '1') {

        callToolTip231('device', 'show');         
        indexError = indexError + 1;
    }
    
    
    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}

//------------focusout----------
$('#username').on('focusout', function () {
    var usertype = $('#username').val();
    if (usertype.trim() == "1") {
        callToolTip231('username', 'show');
    }
    else {
        callToolTip231('username', 'hide');
    }
});

$('#branch').on('focusout', function () {
    var usertype = $('#branch').val();
    if (usertype.trim() == "0") {
        callToolTip231('branch', 'show');
    }
    else {
        callToolTip231('branch', 'hide');
    }
});

$('#device').on('focusout', function () {
    var usertype = $('#device').val();
    if (usertype.trim() == "1") {
        callToolTip231('device', 'show');
    }
    else {
        callToolTip231('device', 'hide');
    }
});
//----------FOCUS - END----------

//--------------ON FOCUS--------

$('#username').on('focus', function () {
    callToolTip231('username', 'destroy');
});
$('#branch').on('focus', function () {
    callToolTip231('branch', 'destroy');
});

$('#device').on('focus', function () {
    callToolTip231('device', 'destroy');
});
//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip231 = function (fieldName, status) {

    if (fieldName == "username") {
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
$('#resetbtn').click(function(){
    
    callToolTip231('username', 'hide');
    callToolTip231('branch', 'hide');
    callToolTip231('device', 'hide');
    
    $('#username').val("1");
    $('#firstname').val("");
    $('#lastname').val("");
    $('#branch').val("0");
    $('#device').val("1");
    $('#ipAddress').val("");
    $('#zoneName').val("");
    
});