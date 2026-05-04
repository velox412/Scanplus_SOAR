/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Basic Information------------------------



$(function() {
    console.log("IPDEtailsJSJSJSJSJSJ")

    $.ajax({
        url: 'basicInfo',
        type: 'post',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {
            console.log(myBooks)

            if (myBooks.length == 0)
            {

                document.getElementById('compname').innerHTML = "NA";
                document.getElementById('osname').innerHTML = "NA";
                document.getElementById('version').innerHTML = "NA";
                document.getElementById('oarchitecture').innerHTML = "NA";
                document.getElementById('totalram').innerHTML = "NA";
                document.getElementById('availableram1').innerHTML = "NA";
                document.getElementById('cpuutil').innerHTML = "NA";
                 document.getElementById('basicinfo').innerHTML = myBooks[i].osdate;
                 document.getElementById('releaseID').innerHTML = "NA";
                 alert("myBooks[i].osdate"+myBooks[i].osdate)
            } else
            {
                for (var i = 0; i < myBooks.length; i++) {
                    console.log(myBooks[i].compname)
                    document.getElementById('compname').innerHTML = myBooks[i].compname;
                    document.getElementById('osname').innerHTML = myBooks[i].osname;
                    document.getElementById('version').innerHTML = myBooks[i].version;
                    document.getElementById('oarchitecture').innerHTML = myBooks[i].oarchitecture;
                    document.getElementById('totalram').innerHTML = myBooks[i].ram;
                    document.getElementById('availableram1').innerHTML = myBooks[i].availableramnew;
                    document.getElementById('cpuutil').innerHTML = myBooks[i].cpuusage;
                     document.getElementById('basicinfo').innerHTML = myBooks[i].osdate;
                      document.getElementById('releaseID').innerHTML = myBooks[i].releaseID;

                }
            }


        }
    });



});



//-------------------Computer Information------------------------
$(function() {
    //  alert($('#ipaddress').val()); 

    $.ajax({
        url: 'compInfo',
        type: 'post',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].drivename + "</td>"
                html += "<td >" + myBooks[i].totalsize + "</td>"
                html += "<td >" + myBooks[i].freespace + "</td>"
                html += "<td >" + myBooks[i].usedspace + "</td>"
                html += "<td >" + myBooks[i].status + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].drivename + "</td>");
                tr.append("<td>" + myBooks[i].totalsize + "</td>");
                tr.append("<td>" + myBooks[i].freespace + "</td>");
                tr.append("<td>" + myBooks[i].usedspace + "</td>");
                tr.append("<td>" + myBooks[i].status + "</td>");
                document.getElementById('computerdetails').innerHTML = ""+myBooks[i].datetime;
                // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table3').append(html);

        }
    });
});

//-------------------File Extention------------------------
$(function() {
    //  alert($('#ipaddress').val()); 

    $.ajax({
        url: 'fileExtentionInfo',
        type: 'post',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {
//            alert(myBooks.ipAddress);
            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].ipAddress + "</td>"
                html += "<td >" + myBooks[i].drive + "</td>"
                html += "<td >" + myBooks[i].extention + "</td>"
                html += "<td >" + myBooks[i].count + "</td>"
                html += "<td >" + myBooks[i].cdate + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].ipAddress + "</td>");
                tr.append("<td>" + myBooks[i].drive + "</td>");
                tr.append("<td>" + myBooks[i].extention + "</td>");
                tr.append("<td>" + myBooks[i].count + "</td>");
                tr.append("<td>" + myBooks[i].cdate + "</td>");
                document.getElementById('extentiondetails').innerHTML = ""+myBooks[i].cdate;
                // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table1231').append(html);

        }
    });
});


//-------------------Hardware Information------------------------
$(function() {
    $('#ipaddress').val()

    $.ajax({
        url: 'hardwareInfo',
        type: 'post',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {

            if (myBooks.length == 0)
            {

                document.getElementById('macadd').innerHTML = "NA";
                document.getElementById('procinfo').innerHTML = "NA";
                document.getElementById('biosinfo').innerHTML = "NA";
                document.getElementById('motherinfo').innerHTML = "NA";
                document.getElementById('alldrive').innerHTML = "NA";
                document.getElementById('hddmodel').innerHTML = "NA";
                document.getElementById('ramsize').innerHTML = "NA";
                document.getElementById('grapcard').innerHTML = "NA";
                document.getElementById('serialno').innerHTML = "NA";
                document.getElementById('hardware_lbl1').innerHTML = "NA";
            } else
            {
                for (var i = 0; i < myBooks.length; i++) {

                    document.getElementById('macadd').innerHTML = myBooks[i].macadd;
                    document.getElementById('procinfo').innerHTML = myBooks[i].procname;
                    document.getElementById('biosinfo').innerHTML = myBooks[i].biosinfo;
                    document.getElementById('motherinfo').innerHTML = myBooks[i].motherboardname;
                    document.getElementById('alldrive').innerHTML = myBooks[i].allhdd;
                    document.getElementById('hddmodel').innerHTML = myBooks[i].hdddrive;
                    document.getElementById('ramsize').innerHTML = myBooks[i].ramdetails;
                    document.getElementById('grapcard').innerHTML = myBooks[i].graphiccard;
                    document.getElementById('serialno').innerHTML = myBooks[i].serialno;
                    document.getElementById('hardware_lbl1').innerHTML = ""+myBooks[i].disTime;
                    // $('.table').append(tr);
                }

            }


        }
    });
});


//-------------------Service Information------------------------
$(function() {
    $('#ipaddress').val()

    $.ajax({
        url: 'serviceInfo',
        type: 'post',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].displayname + "</td>"
                html += "<td >" + myBooks[i].servicename + "</td>"
                html += "<td >" + myBooks[i].logontype + "</td>"
                html += "<td >" + myBooks[i].status + "</td>"


                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].displayname + "</td>");
                tr.append("<td>" + myBooks[i].servicename + "</td>");
                tr.append("<td>" + myBooks[i].logontype + "</td>");
                tr.append("<td>" + myBooks[i].status + "</td>");

                // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table7').append(html);

        }
    });
});



//-------------------System Log------------------------
$(function() {
    $('#ipaddress').val()

    $.ajax({
        url: 'systemLog',
        type: 'post',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].pcname + "</td>"
                html += "<td >" + myBooks[i].startdate + " " + myBooks[i].starttime + "</td>"
                html += "<td >" + myBooks[i].shutdowndate + " " + myBooks[i].shutdowntime + "</td>"
                html += "<td >" + myBooks[i].unshutdowndate + " " + myBooks[i].unshutdowntime + "</td>"
                html += "<td >" + myBooks[i].sleepdate + " " + myBooks[i].sleeptime + "</td>"
                html += "<td >" + myBooks[i].wakeupdate + " " + myBooks[i].wakeuptime + "</td>"


                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].pcname + "</td>");
                tr.append("<td>" + myBooks[i].startdate + " " + myBooks[i].starttime + "</td>");
                tr.append("<td>" + myBooks[i].shutdowndate + " " + myBooks[i].shutdowntime + "</td>");
                tr.append("<td>" + myBooks[i].unshutdowndate + " " + myBooks[i].unshutdowntime + "</td>");
                tr.append("<td>" + myBooks[i].sleepdate + " " + myBooks[i].sleeptime + "</td>");
                tr.append("<td>" + myBooks[i].wakeupdate + " " + myBooks[i].wakeuptime + "</td>");


                // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table8').append(html);

        }
    });
});





var addBasicCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#bname').val().trim() === '') {
        callToolTip3('bname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#pcname').val().trim() === '') {
        callToolTip3('pcname', 'show');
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







var addBasicInformation = function() {
    console.log("helloAkshsyo" + $('#pcname').val());

    $.ajax({
        url: 'basicInfoDetails',
        type: 'post',
        dataType: 'json',
        data: 'bname=' + $('#bname').val()
                + "&pcname=" + $('#pcname').val(),
        success: function(myBooks) {
            var temp = new Array();
            temp = $('#pcname').val().split(",");
            document.getElementById('basichead').innerHTML = "PC NAME: " + temp[0];
            if (myBooks.length == 0)
            {

                //  console.log(getElementById('oarchitecture'));

                document.getElementById('compname').innerHTML = "NA";
                document.getElementById('osname').innerHTML = "NA";
                document.getElementById('version').innerHTML = "NA";
                document.getElementById('totalram').innerHTML = "NA";
                document.getElementById('availableram1').innerHTML = "NA";
                document.getElementById('cpuutil').innerHTML = "NA";
            } else
            {
                for (var i = 0; i < myBooks.length; i++) {



                    document.getElementById('compname').innerHTML = myBooks[i].compname;
                    document.getElementById('osname').innerHTML = myBooks[i].osname;
                    document.getElementById('version').innerHTML = myBooks[i].version;
                    document.getElementById('totalram').innerHTML = myBooks[i].ram;
                    document.getElementById('availableram1').innerHTML = myBooks[i].availableramnew;
                    document.getElementById('cpuutil').innerHTML = myBooks[i].cpuusage;

                }
            }


        }
    });

    $('#BasicModal').modal('hide');



}

var callToolTip1 = function(fieldName, status) {

    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');


        var errorMessage = "<span>Please Select Branch Name<span>";


    } else if (fieldName == "pcname") {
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
$('#pcname').on('focusout', function() {

    var usertype = $('#pcname').val();

    if (usertype.trim() == "") {
        callToolTip1('pcname', 'show');
    } else {
        callToolTip1('pcname', 'hide');
    }
});

$('#bname').on('focus', function() {
    callToolTip1('bname', 'destroy');
});
$('#pcname').on('focus', function() {
    callToolTip1('pcname', 'destroy');
});

var basicCustomCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#bname').val().trim() === '') {
        callToolTip1('bname', 'show');
        if (indexError == 0) {

            indexError
        }
        indexError = indexError + 1;
    }

    if ($('#pcname').val().trim() === '') {
        callToolTip1('pcname', 'show');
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





$("#resetbtn").click(function() {

    callToolTip1('bname', 'destroy');
    callToolTip1('pcname', 'destroy');
    document.getElementById('bname').value = "";
    document.getElementById('pcname').value = "";


}).show();











$("#submit-btn").click(function() {
    if (!basicCustomCheck())
    {
        event.preventDefault();

    } else if (basicCustomCheck())
    {
        addBasicInformation();
    }




}).show();


var addCompInformation = function() {


    $.ajax({
        url: 'compInfoDetails',
        type: 'post',
        dataType: 'json',
        data: 'bname=' + $('#bname1').val()
                + "&pcname=" + $('#pcname1').val(),
        success: function(myBooks) {

            var temp = new Array();
            temp = $('#pcname1').val().split(",");
            var html = "";
            html += "<table class='table table3 table-striped  table-hover'><thead style='background-color: silver;'> <tr><th style='background-color:#fff;' colspan='5'>PC NAME: " + temp[0] + " </th></tr> <tr><th>Drive Name</th><th>Total Size </th><th>Free Space</th><th>Used Space</th><th>Disk Status</th></tr></thead>";

            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].drivename + "</td>"
                html += "<td >" + myBooks[i].totalsize + "</td>"
                html += "<td >" + myBooks[i].freespace + "</td>"
                html += "<td >" + myBooks[i].usedspace + "</td>"
                html += "<td >" + myBooks[i].status + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].drivename + "</td>");
                tr.append("<td>" + myBooks[i].totalsize + "</td>");
                tr.append("<td>" + myBooks[i].freespace + "</td>");
                tr.append("<td>" + myBooks[i].usedspace + "</td>");
                tr.append("<td>" + myBooks[i].status + "</td>");
                // $('.table').append(tr);
            }
            html = html + "</tbody></table>"
            //   $('.table3').append(html);
            jQuery('.table3').replaceWith(html);
        }
    });

    $('#CompModal').modal('hide');


}




var callToolTip2 = function(fieldName, status) {

    if (fieldName == "bname1") {
        //$("#email").tooltip('destroy');


        var errorMessage = "<span>Please Select Branch Name<span>";


    } else if (fieldName == "pcname1") {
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
$('#bname1').on('focusout', function() {
    var usertype = $('#bname1').val();

    if (usertype.trim() == "") {
        callToolTip2('bname1', 'show');
    }
    else {
        callToolTip2('bname1', 'hide');
    }
});
$('#pcname1').on('focusout', function() {

    var usertype = $('#pcname1').val();

    if (usertype.trim() == "") {
        callToolTip2('pcname1', 'show');
    } else {
        callToolTip2('pcname1', 'hide');
    }
});

$('#bname1').on('focus', function() {
    callToolTip2('bname1', 'destroy');
});
$('#pcname1').on('focus', function() {
    callToolTip2('pcname1', 'destroy');
});

var compCustomCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#bname1').val().trim() === '') {
        callToolTip2('bname1', 'show');
        if (indexError == 0) {

            indexError
        }
        indexError = indexError + 1;
    }

    if ($('#pcname1').val().trim() === '') {
        callToolTip2('pcname1', 'show');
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





$("#comp-resetbtn").click(function() {

    callToolTip2('bname1', 'destroy');
    callToolTip2('pcname1', 'destroy');
    document.getElementById('bname1').value = "";
    document.getElementById('pcname1').value = "";
}).show();







$("#comp-submit-btn").click(function() {


    if (!compCustomCheck())
    {
        event.preventDefault();

    } else if (compCustomCheck())
    {
        addCompInformation();
    }




}).show();


var addHardwarwInformation = function() {


    $.ajax({
        url: 'hardwareInfoDetails',
        type: 'post',
        dataType: 'json',
        data: 'bname=' + $('#hbname').val()
                + "&pcname=" + $('#hpcname').val(),
        success: function(myBooks) {
            var temp = new Array();
            temp = $('#hpcname').val().split(",");
            document.getElementById('hardhead').innerHTML = "PC NAME: " + temp[0];
            if (myBooks.length == 0)
            {

                document.getElementById('macadd').innerHTML = "NA";
                document.getElementById('procinfo').innerHTML = "NA";
                document.getElementById('biosinfo').innerHTML = "NA";
                document.getElementById('motherinfo').innerHTML = "NA";
                document.getElementById('alldrive').innerHTML = "NA";
                document.getElementById('hddmodel').innerHTML = "NA";
                document.getElementById('ramsize').innerHTML = "NA";
                document.getElementById('grapcard').innerHTML = "NA";
                document.getElementById('srno').innerHTML = "NA";
            } else
            {
                for (var i = 0; i < myBooks.length; i++) {

                    document.getElementById('macadd').innerHTML = myBooks[i].macadd;
                    document.getElementById('procinfo').innerHTML = myBooks[i].procname;
                    document.getElementById('biosinfo').innerHTML = myBooks[i].biosinfo;
                    document.getElementById('motherinfo').innerHTML = myBooks[i].motherboardname;
                    document.getElementById('alldrive').innerHTML = myBooks[i].allhdd;
                    document.getElementById('hddmodel').innerHTML = myBooks[i].hdddrive;
                    document.getElementById('ramsize').innerHTML = myBooks[i].ramdetails;
                    document.getElementById('grapcard').innerHTML = myBooks[i].graphiccard;
                    document.getElementById('srno').innerHTML = myBooks[i].srno;

                    // $('.table').append(tr);
                }

            }


        }
    });

    $('#HardModal').modal('hide');


}



var callToolTip3 = function(fieldName, status) {

    if (fieldName == "hbname") {
        //$("#email").tooltip('destroy');


        var errorMessage = "<span>Please Select Branch Name<span>";


    } else if (fieldName == "hpcname") {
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
$('#hbname').on('focusout', function() {
    var usertype = $('#hbname').val();

    if (usertype.trim() == "") {
        callToolTip3('hbname', 'show');
    }
    else {
        callToolTip3('hbname', 'hide');
    }
});
$('#hpcname').on('focusout', function() {

    var usertype = $('#hpcname').val();

    if (usertype.trim() == "") {
        callToolTip3('hpcname', 'show');
    } else {
        callToolTip3('hpcname', 'hide');
    }
});

$('#hbname').on('focus', function() {
    callToolTip3('hbname', 'destroy');
});
$('#hpcname').on('focus', function() {
    callToolTip3('hpcname', 'destroy');
});

var hardCustomCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#hbname').val().trim() === '') {
        callToolTip3('hbname', 'show');
        if (indexError == 0) {

            indexError
        }
        indexError = indexError + 1;
    }

    if ($('#hpcname').val().trim() === '') {
        callToolTip3('hpcname', 'show');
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





$("#hard-resetbtn").click(function() {

    callToolTip3('hbname', 'destroy');
    callToolTip3('hpcname', 'destroy');
    document.getElementById('hbname').value = "";
    document.getElementById('hpcname').value = "";

}).show();





$("#hard-submit-btn").click(function() {

    if (!hardCustomCheck())
    {
        event.preventDefault();

    } else if (hardCustomCheck())
    {

        addHardwarwInformation();
    }

}).show();


$(function() {
    //  alert($('#ipaddress').val()); 

    $.ajax({
        url: 'policyuserdetails',
        type: 'post',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {
//            alert(myBooks);
            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
//                html += "<td >" + myBooks[i].devicename + "</td>"
                html += "<td >" + myBooks[i].username + "</td>"
                html += "<td >" + myBooks[i].is_active + "</td>"
               

                html += "</tr>";
                tr = $("<tr></tr>");
//                tr.append("<td>" + myBooks[i].devicename + "</td>");
                tr.append("<td>" + myBooks[i].username + "</td>");
                tr.append("<td>" + myBooks[i].is_active + "</td>");
               
//              document.getElementById('computerdetails').innerHTML = ""+myBooks[i].datetime;
                // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table12').append(html);

        }
    });
});


