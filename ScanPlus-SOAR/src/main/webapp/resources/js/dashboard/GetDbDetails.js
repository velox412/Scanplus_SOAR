/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Basic Information------------------------



$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'dbInfo',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {


            if(myBooks.length==0)
            {

                document.getElementById('osname').innerHTML="NA";
                document.getElementById('compname').innerHTML="NA";
                document.getElementById('version').innerHTML="NA";
                document.getElementById('ip_address').innerHTML="NA";
                //  document.getElementById('totalram').innerHTML="NA";
                document.getElementById('ram').innerHTML="NA";
            //   document.getElementById('cpuutil').innerHTML="NA";
            }else
            {
                for (var i = 0; i < myBooks.length; i++) {

                    document.getElementById('osname').innerHTML= myBooks[i].osname;
                    document.getElementById('compname').innerHTML= myBooks[i].compname;
                    document.getElementById('version').innerHTML=myBooks[i].version;
                    document.getElementById('ram').innerHTML=myBooks[i].ram;
                    document.getElementById('ip_address').innerHTML=myBooks[i].ip_address;

                }
            }


        }
    });



});

//-------------------Buffer Details------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'bufferInfo',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {


            if(myBooks.length==0)
            {

                document.getElementById('oarchitecture1').innerHTML="NA";
                document.getElementById('compname1').innerHTML="NA";
                document.getElementById('version1').innerHTML="NA";
                document.getElementById('ip_address1').innerHTML="NA";
            //  document.getElementById('totalram').innerHTML="NA";
            //   document.getElementById('ram').innerHTML="NA";
            //   document.getElementById('cpuutil').innerHTML="NA";
            }else
            {
                for (var i = 0; i < myBooks.length; i++) {

                    document.getElementById('oarchitecture1').innerHTML= myBooks[i].oarchitecture1;
                    document.getElementById('compname1').innerHTML= myBooks[i].compname1;
                    document.getElementById('version1').innerHTML=myBooks[i].version1;
                    document.getElementById('ip_address1').innerHTML=myBooks[i].ip_address1;


                }
            }


        }
    });



});


//-------------------Memory Information------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'memoryInfo',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {


            if(myBooks.length==0)
            {

                document.getElementById('cm').innerHTML="NA";
                document.getElementById('dcm').innerHTML="NA";
                document.getElementById('fm').innerHTML="NA";
                document.getElementById('gwm').innerHTML="NA";
                document.getElementById('lm').innerHTML="NA";
                document.getElementById('lpm').innerHTML="NA";
                document.getElementById('mwm').innerHTML="NA";
                document.getElementById('om').innerHTML="NA";
                document.getElementById('rsm').innerHTML="NA";
                document.getElementById('scm').innerHTML="NA";
                document.getElementById('ssm').innerHTML="NA";
                document.getElementById('tsm').innerHTML="NA";
                document.getElementById('tsms').innerHTML="NA";
            }else
            {
                for (var i = 0; i < myBooks.length; i++) {

                    document.getElementById('cm').innerHTML= myBooks[i].cm;
                    document.getElementById('dcm').innerHTML= myBooks[i].dcm;
                    document.getElementById('fm').innerHTML=myBooks[i].fm;
                    document.getElementById('gwm').innerHTML=myBooks[i].gwm;
                    document.getElementById('lm').innerHTML=myBooks[i].lm;
                    document.getElementById('lpm').innerHTML=myBooks[i].lpm;
                    document.getElementById('mwm').innerHTML=myBooks[i].mwm;
                    document.getElementById('om').innerHTML=myBooks[i].om;
                    document.getElementById('rsm').innerHTML=myBooks[i].rsm;
                    document.getElementById('scm').innerHTML=myBooks[i].scm;
                    document.getElementById('ssm').innerHTML=myBooks[i].ssm;
                    document.getElementById('tsm').innerHTML=myBooks[i].tsm;
                    document.getElementById('tsms').innerHTML=myBooks[i].tsms;


                }
            }


        }
    });



});


//-------------------All DB Information------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'alldbInfo',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].dbname + "</td>"
                html += "<td >" + myBooks[i].logfile + "</td>"
                html += "<td >" + myBooks[i].logused + "</td>"
                html += "<td >" + myBooks[i].loffree + "</td>"
                html += "<td >" + myBooks[i].pluse + "</td>"
                html += "<td >" + myBooks[i].logflush + "</td>"
                html += "<td >" + myBooks[i].datfile + "</td>"


                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].dbname + "</td>");
                tr.append("<td>" + myBooks[i].logfile + "</td>");
                tr.append("<td>" + myBooks[i].logused + "</td>");
                tr.append("<td>" + myBooks[i].loffree + "</td>");
                tr.append("<td>" + myBooks[i].pluse + "</td>");
                tr.append("<td>" + myBooks[i].logflush + "</td>");
                tr.append("<td>" + myBooks[i].datfile + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table88').append(html);

        }
    });
});


//-------------------Service Information------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'serviceInform',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].displayname1 + "</td>"
                html += "<td >" + myBooks[i].servicename1 + "</td>"
                html += "<td >" + myBooks[i].logontype1 + "</td>"
                html += "<td >" + myBooks[i].status1 + "</td>"


                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].displayname1 + "</td>");
                tr.append("<td>" + myBooks[i].servicename1 + "</td>");
                tr.append("<td>" + myBooks[i].logontype1 + "</td>");
                tr.append("<td>" + myBooks[i].status1 + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table99').append(html);

        }
    });
});


