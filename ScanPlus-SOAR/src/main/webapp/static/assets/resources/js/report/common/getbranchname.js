window.onload = function () {

    var getBranch = 'getBranch';

    $.ajax({
        url: getBranch,
        type: 'POST'
    }).done(function (data) {

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Select Branch--</option>";
        html += "<option value='ALL'>ALL</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }
        //alert(html)
        document.getElementById("branch_name").innerHTML = html;


    });


    

var getPcName='getFileValues';

$.ajax({
        url :getPcName,
        type : 'POST',
        dataType:'json',
        

}).done(function(data) {
//alert(data);
      var d = data;
    // alert(d);
       var length=d.length;
       var d1;
        var html =" <select id='filename' class='form-control' data-toogle='tooltip' name='filename' multiple='multiple' onchange= 'getFileval(this.value) '>";
       
        for (var i = 0; i < length; i++) {
            d1= d[i].toString().split(",");
       // alert(d1);
      var j=0;
            html += '<option value="' +d[i]+ '">' + d1[j]
            + '</option>';
        }
        document.getElementById("namefile").innerHTML=html;
         multi235();
    });


function multi235(){
   //alert("qwerty")
    $("#filename").multiselect({
            includeSelectAllOption: true,
            buttonWidth:'230px',
        });
}

}

function showDeviceNamePerticular(branchname) {


    var serviceUrl = 'getDevicePCName';
    $.ajax({
        url: serviceUrl,
        type: 'POST',
        data: 'branchname=' + branchname
    }).done(function (data) {

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Select PC Name --</option>";

        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("device_ip").innerHTML = html;
    });


}

function showDevices(branchname) {


    var serviceUrl = 'getDeviceIP';
    $.ajax({
        url: serviceUrl,
        type: 'POST',
        data: 'branchname=' + branchname
    }).done(function (data) {

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Select IP Address --</option>";
        html += " <option value='ALL-COMPUTER'>--All IPAddress--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("device_ip").innerHTML = html;
    });


}


//--------------------- Show pc name-------------------------

function showDeviceName(branchname) {

    if (branchname === "ALL") {
        var html = " <option value=''>--Select PC Name --</option>";
        html += " <option value='ALL-COMPUTER'>--All PC--</option>";
        document.getElementById("device_ip").innerHTML = html;
    }
    else {



        var serviceUrl = 'getDevicePCName';
        $.ajax({
            url: serviceUrl,
            type: 'POST',
            data: 'branchname=' + branchname
        }).done(function (data) {

            var pollingHost = data;
            var d = pollingHost.split(",");
            var length = d.length - 1;
            var html = " <option value=''>--Select PC Name --</option>";
            html += " <option value='ALL-COMPUTER'>--All PC--</option>";
            for (var i = 0; i < length; i++) {
                html += '<option value="' + d[i] + '">' + d[i]
                        + '</option>';
            }

            document.getElementById("device_ip").innerHTML = html;
        });

    }
}



function showAntivirusStatus(branchname) {

    var serviceUrl = 'getAntivirusStatus';
    $.ajax({
        url: serviceUrl,
        type: 'POST',
        data: 'branchname=' + branchname
    }).done(function (data) {

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Select Status --</option>";
        html += " <option value='ALL-STATUS'>--All Status--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("antivirus_status").innerHTML = html;
    });


}

function showFileType(deviceIP) {
//alert($('#branch_name').val)
    // var serviceUrl='getFileType';
    $.ajax({
        type: 'POST'

    }).done(function (data) {

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Select Type --</option>";
        html = html + " <option value='ALL-TYPE'>--All Types--</option>" + " <option value='install'>Install</option>" + " <option value='uninstall'>Uninstall</option>";


        document.getElementById("file_type").innerHTML = html;
    });

}


function showParameterType(branchname) {
//alert($('#branch_name').val)
    // var serviceUrl='getFileType';
// /alert("xdjfhvdfjkvgdfk");
    $.ajax({
        type: 'POST'

    }).done(function (data) {

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Select Type --</option>";
        html = html + "<option value='CAPTURE_PRNDRIVE_COPY_DATA~Capture Pendrive Data'>Capture Pendrive Data</option>" +
                "<option value='ALL_PARAMETER~Drives,CPU,RAM'>Drives,CPU,RAM</option>" +
                "<option value='SET_POPPUP~Popup'>Popup</option>" +
                "<option value='RESTRICT_APP~Restrict Application'>Restrict Application</option>" +
                "<option value='CLIPBOARD~Restrict Copy'>Restrict Copy</option>" +
                "<option value='CLEAR_MARQUEE~Refresh Dashboard'>Refresh Dashboard</option>" +
                "<option value='RESTRICTION_SITE~Restrict Website'>Restrict Website</option>" +
                "<option value='THREAD_SLEEP_TIME~Thread Sleep'>Thread Sleep</option>" +
                " <option value='ADD_SERVICE~Service Monitoring'>Service Monitoring</option>" +
                "<option value='DRIVE_DETAILS~Drive Monitoring'>Drive Monitoring</option>";
        document.getElementById("parameter_type").innerHTML = html;
    });

}

// Show drive names

function getDriveName(ipaddress) {

    var serviceUrl = 'getDrivename';
    $.ajax({
        url: serviceUrl,
        type: 'POST',
        data: 'ipaddress=' + ipaddress
    }).done(function (data) {
        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Select Drive Name--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("drive_name").innerHTML = html;
    });


}


function showDevicesBranch(branchname) {

    var serviceUrl = 'getDeviceIP';
    $.ajax({
        url: serviceUrl,
        type: 'POST',
        data: 'branchname=' + branchname
    }).done(function (data) {

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = "<option value=''>--Select IP Address --</option>";
        html += " <option value='AllIP'>All IP</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("device_ip").innerHTML = html;
    });


}

//function getFileNames(filename){
//
//    var serviceUrl='getFileNames';
//    $.ajax({
//
//        url :serviceUrl,
//        type : 'POST',
//        data:'filename='+filename
//    }).done(function(data) {
//
//        var pollingHost=data;
//        var d = pollingHost.split(",");
//        var length=d.length-1;
//        var html =" <option value=''>--Select File Name --</option>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' +d[i]+ '">' + d[i]
//            + '</option>';
//        }
//
//        document.getElementById("filename").innerHTML=html;
//    });
//
//
//}

function showIPAddress(branchname) {

    var serviceUrl = 'getDeviceIP';
    $.ajax({
        url: serviceUrl,
        type: 'POST',
        data: 'branchname=' + branchname
    }).done(function (data) {

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Select IP Address --</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("device_ip").innerHTML = html;
    });


}


function Validate()
{

    var a = $('#FromDate').val().trim();
    var b = $('#ToDate').val().trim();
    indexError = 0;
    if ($('#FromDate').val().trim() === '') {
        ToolTip('FromDate', 'show');
        indexError = indexError + 1;
    }
    else
    {
//                     var a = document.getElementById('FromDate').value;
//    var b = document.getElementById('ToDate').value;

        var date = a.substring(0, 2);
        var month = a.substring(3, 5);
        var year = a.substring(6, 10);

        var myDate = new Date(year, month - 1, date);
        var today = new Date();
        //  alert(myDate);

        var date1 = new Date(a.split('-')[2], a.split('-')[1], a.split('-')[0]);
        //alert(today);

        var date2 = new Date(b.split('-')[2], b.split('-')[1], b.split('-')[0]);


        if (date1 > date2) {
            swal({
                text: "To Date should be Greater than From Date",
                width: 200
            })
            indexError = indexError + 1;
        }


    }
    if ($('#ToDate').val().trim() === '') {
        ToolTip('ToDate', 'show');
        indexError = indexError + 1;
    }
    if ($('#branch_name').val().trim() === '') {
        ToolTip('branch_name', 'show');
        indexError = indexError + 1;
    }
    if ($('#device_ip').val().trim() === '') {
        ToolTip('device_ip', 'show');
        indexError = indexError + 1;
    }

    if ($('#antivirus_status').val().trim() === '') {
        ToolTip('antivirus_status', 'show');
        indexError = indexError + 1;
    }


    if (indexError > 0)
    {
        return false;

    }

    else
    {

        return true;
    }

}

function Validate1()
{

    var a = $('#FromDate').val().trim();
    var b = $('#ToDate').val().trim();
    indexError = 0;
    if ($('#FromDate').val().trim() === '') {
        ToolTip('FromDate', 'show');
        indexError = indexError + 1;
    }
    else
    {
//                     var a = document.getElementById('FromDate').value;
//    var b = document.getElementById('ToDate').value;

        var date = a.substring(0, 2);
        var month = a.substring(3, 5);
        var year = a.substring(6, 10);

        var myDate = new Date(year, month - 1, date);
        var today = new Date();
        //  alert(myDate);

        var date1 = new Date(a.split('-')[2], a.split('-')[1], a.split('-')[0]);
        //alert(today);

        var date2 = new Date(b.split('-')[2], b.split('-')[1], b.split('-')[0]);


        if (date1 > date2) {
            swal({
                text: "To Date should be Greater than From Date",
                width: 200
            })
            indexError = indexError + 1;
        }


    }
    if ($('#ToDate').val().trim() === '') {
        ToolTip('ToDate', 'show');
        indexError = indexError + 1;
    }
    if ($('#branch_name').val().trim() === '') {
        ToolTip('branch_name', 'show');
        indexError = indexError + 1;
    }


    if ($('#antivirus_status').val().trim() === '') {
        ToolTip('antivirus_status', 'show');
        indexError = indexError + 1;
    }


    if (indexError > 0)
    {
        return false;

    }

    else
    {

        return true;
    }

}
function Validate2()
{

    var a = $('#FromDate').val().trim();
    var b = $('#ToDate').val().trim();
    indexError = 0;
    if ($('#FromDate').val().trim() === '') {
        ToolTip('FromDate', 'show');
        indexError = indexError + 1;
    }
    else
    {
//                     var a = document.getElementById('FromDate').value;
//    var b = document.getElementById('ToDate').value;

        var date = a.substring(0, 2);
        var month = a.substring(3, 5);
        var year = a.substring(6, 10);

        var myDate = new Date(year, month - 1, date);
        var today = new Date();
        //  alert(myDate);

        var date1 = new Date(a.split('-')[2], a.split('-')[1], a.split('-')[0]);
        //alert(today);

        var date2 = new Date(b.split('-')[2], b.split('-')[1], b.split('-')[0]);


        if (date1 > date2) {
            swal({
                text: "To Date should be Greater than From Date",
                width: 200
            })
            indexError = indexError + 1;
        }


    }
    if ($('#ToDate').val().trim() === '') {
        ToolTip('ToDate', 'show');
        indexError = indexError + 1;
    }
    if ($('#branch_name').val().trim() === '') {
        ToolTip('branch_name', 'show');
        indexError = indexError + 1;
    }
    if ($('#device_ip').val().trim() === '') {
        ToolTip('device_ip', 'show');
        indexError = indexError + 1;
    }



    if (indexError > 0)
    {
        return false;

    }

    else
    {

        return true;
    }

}

function Validate3()
{

    var a = $('#FromDate').val().trim();
    var b = $('#ToDate').val().trim();
    indexError = 0;
    if ($('#FromDate').val().trim() === '') {
        ToolTip('FromDate', 'show');
        indexError = indexError + 1;
    }
    else
    {
//                     var a = document.getElementById('FromDate').value;
//    var b = document.getElementById('ToDate').value;

        var date = a.substring(0, 2);
        var month = a.substring(3, 5);
        var year = a.substring(6, 10);

        var myDate = new Date(year, month - 1, date);
        var today = new Date();
        //  alert(myDate);

        var date1 = new Date(a.split('-')[2], a.split('-')[1], a.split('-')[0]);
        //alert(today);

        var date2 = new Date(b.split('-')[2], b.split('-')[1], b.split('-')[0]);


        if (date1 > date2) {
            swal({
                text: "To Date should be Greater than From Date",
                width: 200
            })
            indexError = indexError + 1;
        }


    }
    if ($('#ToDate').val().trim() === '') {
        ToolTip('ToDate', 'show');
        indexError = indexError + 1;
    }
    if ($('#branch_name').val().trim() === '') {
        ToolTip('branch_name', 'show');
        indexError = indexError + 1;
    }
    if ($('#device_ip').val().trim() === '') {
        ToolTip('device_ip', 'show');
        indexError = indexError + 1;
    }



    if (indexError > 0)
    {
        return false;

    }

    else
    {

        return true;
    }

}
function Validate4()
{

    var a = $('#FromDate').val().trim();
    var b = $('#ToDate').val().trim();
    indexError = 0;
    if ($('#FromDate').val().trim() === '') {
        ToolTip('FromDate', 'show');
        indexError = indexError + 1;
    }
    else
    {
//                     var a = document.getElementById('FromDate').value;
//    var b = document.getElementById('ToDate').value;

        var date = a.substring(0, 2);
        var month = a.substring(3, 5);
        var year = a.substring(6, 10);

        var myDate = new Date(year, month - 1, date);
        var today = new Date();
        //  alert(myDate);

        var date1 = new Date(a.split('-')[2], a.split('-')[1], a.split('-')[0]);
        //alert(today);

        var date2 = new Date(b.split('-')[2], b.split('-')[1], b.split('-')[0]);


        if (date1 > date2) {
            swal({
                text: "To Date should be Greater than From Date",
                width: 200
            })
            indexError = indexError + 1;
        }


    }
    if ($('#ToDate').val().trim() === '') {
        ToolTip('ToDate', 'show');
        indexError = indexError + 1;
    }
    if ($('#branch_name').val().trim() === '') {
        ToolTip('branch_name', 'show');
        indexError = indexError + 1;
    }
    if ($('#parameter_type').val().trim() === '') {
        ToolTip('parameter_type', 'show');
        indexError = indexError + 1;
    }



    if (indexError > 0)
    {
        return false;

    }

    else
    {

        return true;
    }

}



function Validate5()
{

    var a = $('#FromDate').val().trim();
    var b = $('#ToDate').val().trim();
    indexError = 0;
    if ($('#FromDate').val().trim() === '') {
        ToolTip('FromDate', 'show');
        indexError = indexError + 1;
    }
    else
    {
//                     var a = document.getElementById('FromDate').value;
//    var b = document.getElementById('ToDate').value;

        var date = a.substring(0, 2);
        var month = a.substring(3, 5);
        var year = a.substring(6, 10);

        var myDate = new Date(year, month - 1, date);
        var today = new Date();
        //  alert(myDate);

        var date1 = new Date(a.split('-')[2], a.split('-')[1], a.split('-')[0]);
        //alert(today);

        var date2 = new Date(b.split('-')[2], b.split('-')[1], b.split('-')[0]);


        if (date1 > date2) {
            swal({
                text: "To Date should be Greater than From Date",
                width: 200
            })
            indexError = indexError + 1;
        }


    }
    if ($('#ToDate').val().trim() === '') {
        ToolTip('ToDate', 'show');
        indexError = indexError + 1;
    }
    if ($('#branch_name').val().trim() === '') {
        ToolTip('branch_name', 'show');
        indexError = indexError + 1;
    }
    if ($('#device_ip').val().trim() === '') {
        ToolTip('device_ip', 'show');
        indexError = indexError + 1;
    }

    if ($('#eventname').find(":selected").text() === "") {

        ToolTip('Restricted', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }




    if (indexError > 0)
    {
        return false;

    }

    else
    {

        return true;
    }

}

function Validate6()
{


    indexError = 0;

    if ($('#branch_name').val().trim() === '') {
        ToolTip('branch_name', 'show');
        indexError = indexError + 1;
    }
    if ($('#device_ip').val().trim() === '') {
        ToolTip('device_ip', 'show');
        indexError = indexError + 1;
    }


    if (indexError > 0)
    {
        return false;

    }

    else
    {

        return true;
    }

}


function Validate7()
{

    var a = $('#FromDate').val().trim();
    var b = $('#ToDate').val().trim();
    indexError = 0;
    if ($('#FromDate').val().trim() === '') {
        ToolTip('FromDate', 'show');
        indexError = indexError + 1;
    }
    else
    {
//                     var a = document.getElementById('FromDate').value;
//    var b = document.getElementById('ToDate').value;

        var date = a.substring(0, 2);
        var month = a.substring(3, 5);
        var year = a.substring(6, 10);

        var myDate = new Date(year, month - 1, date);
        var today = new Date();
        //  alert(myDate);

        var date1 = new Date(a.split('-')[2], a.split('-')[1], a.split('-')[0]);
        //alert(today);

        var date2 = new Date(b.split('-')[2], b.split('-')[1], b.split('-')[0]);


        if (date1 > date2) {
            swal({
                text: "To Date should be Greater than From Date",
                width: 200
            })
            indexError = indexError + 1;
        }


    }
    if ($('#ToDate').val().trim() === '') {
        ToolTip('ToDate', 'show');
        indexError = indexError + 1;
    }
    if ($('#branch_name').val().trim() === '') {
        ToolTip('branch_name', 'show');
        indexError = indexError + 1;
    }
    if ($('#device_ip').val().trim() === '') {
        ToolTip('device_ip', 'show');
        indexError = indexError + 1;
    }

    if ($('#file_type').val().trim() === '') {
        ToolTip('file_type', 'show');
        indexError = indexError + 1;
    }




    if (indexError > 0)
    {
        return false;

    }

    else
    {

        return true;
    }

}



function Validate8()
{


    indexError = 0;

    if ($('#branch_name').val().trim() === '') {
        ToolTip('branch_name', 'show');
        indexError = indexError + 1;
    }
   

if ($('#filename').find(":selected").text() === "") {

        ToolTip('namefile', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }




    if (indexError > 0)
    {
        return false;

    }

    else
    {

        return true;
    }

}
function Validate9()
{


    indexError = 0;

    if ($('#branch_name').val().trim() === '') {
        ToolTip('branch_name', 'show');
        indexError = indexError + 1;
    }
  

    if (indexError > 0)
    {
        return false;

    }

    else
    {

        return true;
    }

}


function ToolTip(fieldName, status) {



    if (fieldName == "FromDate") {
        var errorMessage = "<span>Please Select From Date<span>";
    } else if (fieldName == "ToDate") {
        var errorMessage = "<span>Please Select To Date<span>";
    }
    else if (fieldName == "branch_name") {
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    else if (fieldName == "device_ip") {
        var errorMessage = "<span>Please Select Device Name<span>";
    }
    else if (fieldName == "antivirus_status") {
        var errorMessage = "<span>Please Select Antivirus Status<span>";
    }
    else if (fieldName == "parameter_type") {
        var errorMessage = "<span>Please Select Parameter Type<span>";
    }
    else if (fieldName == "Restricted") {
        var errorMessage = "<span>Please Select Event Type<span>";
    }
    else if (fieldName == "file_type") {
        var errorMessage = "<span>Please Select File Type<span>";
    }
    else if (fieldName == "namefile") {
        var errorMessage = "<span>Please Select File Name<span>";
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

$('#FromDate').on('focusout', function () {

    var usertype = $('#FromDate').val();

    if (usertype.trim() == "") {
        ToolTip('FromDate', 'show');
    }
    else {
        ToolTip('FromDate', 'hide');
    }
});

$('#ToDate').on('focusout', function () {

    var usertype = $('#ToDate').val();

    if (usertype.trim() == "") {
        ToolTip('ToDate', 'show');
    }
    else {
        ToolTip('ToDate', 'hide');
    }
});

$('#branch_name').on('focusout', function () {

    var usertype = $('#branch_name').val();

    if (usertype.trim() == "") {
        ToolTip('branch_name', 'show');
    }
    else {
        ToolTip('branch_name', 'hide');
    }
});

$('#device_ip').on('focusout', function () {

    var usertype = $('#device_ip').val();

    if (usertype.trim() == "") {
        ToolTip('device_ip', 'show');
    }
    else {
        ToolTip('device_ip', 'hide');
    }
});

$('#antivirus_status').on('focusout', function () {

    var usertype = $('#antivirus_status').val();

    if (usertype == "") {
        ToolTip('antivirus_status', 'show');
    }
    else {
        ToolTip('antivirus_status', 'hide');
    }
});
$('#parameter_type').on('focusout', function () {

    var usertype = $('#parameter_type').val();

    if (usertype == "") {
        ToolTip('parameter_type', 'show');
    }
    else {
        ToolTip('parameter_type', 'hide');
    }
});

$('#file_type').on('focusout', function () {

    var usertype = $('#file_type').val();

    if (usertype == "") {
        ToolTip('file_type', 'show');
    }
    else {
        ToolTip('file_type', 'hide');
    }
});

$('#Restricted').on('focusout', function () {
    ToolTip('Restricted', 'destroy');
    var usertype = $('#eventname').val();

    if (usertype.trim() == "") {
        ToolTip('eventname', 'show');
    }
    else {
        ToolTip('eventname', 'hide');
    }

});

$('#namefile').on('focusout', function () {
    ToolTip('namefile', 'destroy');
    var usertype = $('#filename').val();

    if (usertype.trim() == "") {
        ToolTip('filename', 'show');
    }
    else {
        ToolTip('filename', 'hide');
    }

});

$('#filename').on('focusout', function () {

    var usertype = $('#filename').val();

    if (usertype == "") {
        ToolTip('filename', 'show');
    }
    else {
        ToolTip('filename', 'hide');
    }
});

$('#FromDate').on('focus', function () {
    ToolTip('FromDate', 'destroy');
});
$('#ToDate').on('focus', function () {
    ToolTip('ToDate', 'destroy');
});
$('#branch_name').on('focus', function () {
    ToolTip('branch_name', 'destroy');
});
$('#device_ip').on('focus', function () {
    ToolTip('device_ip', 'destroy');
});
$('#antivirus_status').on('focus', function () {
    ToolTip('antivirus_status', 'destroy');
});
$('#parameter_type').on('focus', function () {
    ToolTip('parameter_type', 'destroy');
});
$('#file_type').on('focus', function () {
    ToolTip('file_type', 'destroy');
});




function resetData() {


    $("#FromDate").tooltip('hide');
    $("#ToDate").tooltip('hide');
    $("#branch_name").tooltip('hide');
    $("#device_ip").tooltip('hide');
    $("#antivirus_status").tooltip('hide');
    $("#parameter_type").tooltip('hide');
    $("#file_type").tooltip('hide');
    

    $("#eventname option:selected").prop("selected", false);
    $("#eventname").multiselect('refresh');
    
    $("#filename option:selected").prop("selected", false);
    $("#filename").multiselect('refresh');

    ToolTip('Restricted', 'destroy');
    ToolTip('namefile', 'destroy');


}

function getFileval(ip)
{
    
    var $sel = $("#filename");
    var value123 = $sel.val();
    

   

    document.getElementById("fname").value=value123;

}




function showDeviceName2(branchname) {
//alert(branchname)
    if (branchname === "ALL") {
        var html = " <option value=''>--Select PC Name --</option>";
        html += " <option value='ALL-COMPUTER'>--All PC--</option>";
        document.getElementById("device_ip").innerHTML = html;
    }
    else {



        var serviceUrl = 'getDevicePCName2';
        $.ajax({
            url: serviceUrl,
            type: 'POST',
            data: 'branchname=' + branchname
        }).done(function (data) {

            var pollingHost = data;
            var d = pollingHost.split(",");
            var length = d.length - 1;
            var html = " <option value=''>--Select PC Name --</option>";
            html += " <option value='ALL-COMPUTER'>--All PC--</option>";
            for (var i = 0; i < length; i++) {
                html += '<option value="' + d[i] + '">' + d[i]
                        + '</option>';
            }

            document.getElementById("device_ip").innerHTML = html;
        });

    }
}


