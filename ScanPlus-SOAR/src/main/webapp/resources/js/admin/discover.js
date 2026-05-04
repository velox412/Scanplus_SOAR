window.onload = function()
{


    $("#gname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
    });

    $("#bname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
    });
    $("#ipadd").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
    });

    function checkValue(val)
    {
        if (val === "allow" && !($('#device').val() === "mtp"))
        {
            $('#checkbox').show()
        }
        else
        {
            $('#checkbox').hide()
        }

    }

    var getBranch = 'getBranchValues';

    $.ajax({
        url: getBranch,
        type: 'POST',
        dataType: 'json'

    }).done(function(data) {
        //alert(data);
        var d = data;
        //     alert(d);
        var length = d.length;
        var html = " <option value=''>--Select Branch--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("bname").innerHTML = html;

    });

    var getPcName = 'getGroupNameValues';

    $.ajax({
        url: getPcName,
        type: 'POST',
        dataType: 'json',
    }).done(function(data) {
//        alert("zone name.." + JSON.stringify(data));
        var d = data;
//         alert(d);
        var length = d.length;
        var d1;
        var html = "<select id='gname' class='form-control' data-toogle='tooltip' name='gname' multiple='multiple' style='width:400px;' onchange='getBName()'>";

        for (var i = 0; i < length - 1; i++) {
            d1 = d[i].toString().split(",");
            // alert(d1);
            var j = 0;
            html += '<option value="' + d[i] + '">' + d1[j]
                    + '</option>';
        }
        document.getElementById("gname1").innerHTML = html;
        multi235();
    });

}

function multi235() {
    //alert("qwerty")
    $("#gname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '400px',
        enableFiltering: true
    });
}

function getBName() {
//    alert("inside bname...")

    var getPcName = 'getBranchNameValues';

    $.ajax({
        url: getPcName,
        type: 'POST',
        dataType: 'json',
        data: "gname=" + $('#gname').val()
    }).done(function(data) {
//        alert("Branch name Values.." + JSON.stringify(data));
        var d = data;
//         alert(d);
        var length = d.length;
        var d1;
        var html = "<select id='bname' class='form-control' data-toogle='tooltip' name='bname' multiple='multiple' style='width:400px;' onchange='getIPAddress()'>";

        for (var i = 0; i < length; i++) {
            d1 = d[i].toString().split(",");
            // alert(d1);
            var j = 0;
            html += '<option value="' + d[i] + '">' + d1[j]
                    + '</option>';
        }
        document.getElementById("bname1").innerHTML = html;
        multibname();
    });
}

function multibname() {
    //alert("qwerty")
    $("#bname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '400px',
        enableFiltering: true
    });
}

function getIPAddress() {
//    alert("inside bname...")

    var getPcName = 'getIPAddressValues';

    $.ajax({
        url: getPcName,
        type: 'POST',
        dataType: 'json',
        data: "gname=" + $('#gname').val()
                + "&bname=" + $('#bname').val()
    }).done(function(data) {
//        alert("Branch name Values.." + JSON.stringify(data));
        var d = data;
        // alert(d);
        var length = d.length;
        var d1;
        var html = "<select id='ipadd' class='form-control' data-toogle='tooltip' name='ipadd' multiple='multiple' style='width:400px;' onchange='getMultipleIPAddress()'>";

        for (var i = 0; i < length; i++) {
            d1 = d[i].toString().split(",");
//            alert(d1)
            // alert(d1);
            var d2 = d1.toString().split("~");


            var j = 0;
            html += '<option value="' + d2[0] + '">' + d2[1]
                    + '</option>';
        }
        document.getElementById("ipadd1").innerHTML = html;
        multiipadd();
    });
}

function multiipadd() {
    //alert("qwerty")
    $("#ipadd").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '400px',
        enableFiltering: true
    });
}

function getMultipleIPAddress() {

}

$("#selectall55").click(function() {
//                alert("inside function")
    if (this.checked) {
        // Iterate each checkbox
        $('.check2').each(function() {
            this.checked = true;


        });
    }
    else
    {
        $('.check2').each(function() {
            this.checked = false;
        });
    }


});



var Discover = function() {
//    alert("Discover()..")
    $('#spinner1').show();
    var process = $("#device").val();
    var ipaddress = $("#ipaddress1").val();
    var status = "";
    var serviceURL = "";

    $.ajax({
        url: 'discoverAllModules',
        type: 'post',
        data: 'ipList=' + ipaddress + "&module=" + process,
        success: function(data1) {
            $('#spinner1').hide();
//            alert(data1)
            var statusTemp = data1.split(",");
            for (var i = 0; i < ipaddress.length; i++) {
                $("#dataTable1 tbody tr:eq(" + i + ") td:eq(5)").html(statusTemp[i]);
            }
            if (data1.includes('Successfully')) {
                swal({
                    title: "Data Discovered Successfully",
                    type: "success",
                    width: 350,
                    height: 200,
                    confirmButtonClass: "btn btn-success",
                })
            } else {
                swal({
                    title: "Data Discovered Fail",
                    type: "warning",
                    width: 350,
                    height: 200,
                    confirmButtonClass: "btn btn-success",
                })
            }
        }
    })


//    for (var i = 0; i < iptemp.length; i++) {
////        $("#spinner1").show();
//        $.ajax({
//            url: 'getIPData',
//            type: 'post',
//            data: 'ip=' + iptemp[i],
//            async: false,
//            success: function(data1) {
//                $('#spinner1').hide();
//                iptemp[i] = data1;
//            }
//        })
//    }


//    for (var i = 0; i < iptemp.length; i++) {
////        alert(iptemp[i])
//        $.ajax({
//            url: serviceURL,
//            type: 'post',
//            data: 'ip=' + iptemp[i],
//            async: false,
//            success: function(data1) {
//                $('#spinner1').hide();
//                status = status + data1 + ",";
//            }
//        })
//    }

//    swal({
//        title: "Data Discovered Successfully",
//        type: "success",
//        width: 350,
//        height: 200,
//        confirmButtonClass: "btn btn-success",        
//         preConfirm: function() {
//                        var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                       window.location.href =base_url+"/Monitoring/Discover.jsp";
//                    }
//    })
//
//    var len = status.length;
//    status = status.substring(0, len - 1);
//    var statusTemp = status.split(",");
////    alert(status)
//    var sr = 5;
//    for (var i = 0; i < statusTemp.length; i++) {
////        alert(statusTemp[i])
////        $('#dataTable1 td:eq(' + sr + ')').val(statusTemp[i]);
//
////        $("#dataTable1 tbody tr:eq(" + i + ")").css("color", "red");
//        if (statusTemp[i] === 'clientfail' || statusTemp[i] === 'false' || statusTemp[i] === 'userfail' || statusTemp[i] === 'error') {
//            statusTemp[i] = 'Client is Not Communicating';
//            
//        } else if (statusTemp[i] === 'DiscoveredServices') {
//            statusTemp[i] = 'Discovered Successfully';            
//        }
//        $("#dataTable1 tbody tr:eq(" + i + ") td:eq(5)").html(statusTemp[i]);
//    }
//    

//    alert(status)
};

//$("#submit-btn").click(function() {
function generatereport() {

//    alert($("#ipadd").val());
    $("#form1").hide();
    $("#form2").show();
    $("#form3").show();
    $("#form4").show();

    $("#ipaddress1").val($("#ipadd").val());
    var serviceUrl = "discoverdata";
    $('#spinner2').show();
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data: "ipadd=" + $("#ipadd").val()
    }).done(function(data) {
        var a = $("#dataTable1").DataTable({
            paging: false,
            "processing": true,
            "scrollY": '500px',
//            "pageLength": false,
            data: data,
            "oLanguage": {
                "sSearch": "Search:"
            },
            buttons: ["copy", "excel", "pdf", "colvis"]
        });
    });
    $('#dataTable1').dataTable().fnDestroy();

//})
}


//-------------------------on click Submit button------------------
$('#submit-btn').click(function() {
    if (!validate()) {

        event.preventDefault();
    }
    else {

        generatereport();
    }
})



//-------------------------Validation()-------------------------------

function validate()
{

    indexError = 0;


    var selectedValues = [];
    $("#ipadd1 :selected").each(function() {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip231('ipadd1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }

    var selectedValues = [];
    $("#gname1 :selected").each(function() {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip231('gname1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }

    var selectedValues = [];
    $("#bname1 :selected").each(function() {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip231('bname1', 'show');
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


$('#bname1').on('focusout', function() {
    var usertype = $('#bname').val();

    if ($('#bname').find(":selected").text() == "") {
        callToolTip231('bname1', 'hide');
    }
    else if ($('#bname').val() === "")
    {
        callToolTip231('bname1', 'show');
    }
});

$('#gname1').on('focusout', function() {
    var usertype = $('#gname').val();

    if ($('#gname').find(":selected").text() == "") {
        callToolTip231('gname1', 'hide');
    }
    else if ($('#gname').val() === "")
    {
        callToolTip231('gname1', 'show');
    }
});

$('#ipadd1').on('focusout', function() {
    var usertype = $('#ipadd').val();

    if ($('#ipadd').find(":selected").text() == "") {
        callToolTip231('ipadd1', 'hide');
    }
    else if ($('#ipadd').val() === "")
    {
        callToolTip231('ipadd1', 'show');
    }
});
//----------FOCUS - END----------

//--------------ON FOCUS--------

$('#bname1').on('focus', function() {
    callToolTip231('bname1', 'destroy');
});

$('#gname1').on('focus', function() {
    callToolTip231('gname1', 'destroy');
});
$('#ipadd1').on('focus', function() {
    callToolTip231('ipadd1', 'destroy');
});


//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip231 = function(fieldName, status) {

    if (fieldName == "bname1") {
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    if (fieldName == "gname1") {
        var errorMessage = "<span>Please Select Group Name<span>";
    }
    if (fieldName == "ipadd1") {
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
//-------------reset btn-----------
$('#resetbtn').click(function() {
    callToolTip231('bname1', 'hide');
    callToolTip231('gname1', 'hide');
    callToolTip231('ipadd1', 'hide');
    $("#bname option:selected").prop("selected", false);
    $("#bname").multiselect('refresh');

    $("#ipadd option:selected").prop("selected", false);
    $("#ipadd").multiselect('refresh');

    $("#gname option:selected").prop("selected", false);
    $("#gname").multiselect('refresh');


});

//$("#discover-btn").click(function() {
//
//    Discover();
//
//}).show();
//---------------------onclick Discover Button--------------------------------
$("#discover-btn").click(function() {
    if (!validate2()) {

        event.preventDefault();
    }
    else {
        Discover();
    }
}).show();

//----------------------------------Validate2()--------------------------------


function validate2()
{
    indexError = 0;
    if ($('#device').val().trim() === '') {

        callToolTip('device', 'show');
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
$('#device').on('focusout', function() {
    var usertype = $('#device').val();
    if (usertype.trim() == "") {
        callToolTip('device', 'show');
    }
    else {
        callToolTip('device', 'hide');
    }
});


//----------FOCUS - END----------

//--------------ON FOCUS--------

$('#device').on('focus', function() {
    callToolTip('device', 'destroy');
});


//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip = function(fieldName, status) {

    if (fieldName == "device") {
        var errorMessage = "<span>Please Select Group Name<span>";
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

