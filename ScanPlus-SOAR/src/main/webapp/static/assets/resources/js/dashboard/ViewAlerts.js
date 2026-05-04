/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------S/W Inventory Information------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'swInventory',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srnoapp + "</td>"
                html += "<td >" + myBooks[i].bname + "</td>"
                html += "<td >" + myBooks[i].pcname + "</td>"
                html += "<td >" + myBooks[i].username + "</td>"
                html += "<td >" + myBooks[i].appname + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srnoapp + "</td>");
                tr.append("<td>" + myBooks[i].bname + "</td>");
                tr.append("<td>" + myBooks[i].pcname + "</td>");
                tr.append("<td>" + myBooks[i].username + "</td>");
                tr.append("<td>" + myBooks[i].appname + "</td>");
            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table3').append(html);

        }
    });
});

//------------------------------------ Uninstall App-----------------------------------

$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'swInventoryUninst',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srnoappun + "</td>"
                html += "<td >" + myBooks[i].bnameun + "</td>"
                html += "<td >" + myBooks[i].pcnameun + "</td>"
                html += "<td >" + myBooks[i].usernameun + "</td>"
                html += "<td >" + myBooks[i].appnameun + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srnoappun + "</td>");
                tr.append("<td>" + myBooks[i].bnameun + "</td>");
                tr.append("<td>" + myBooks[i].pcnameun + "</td>");
                tr.append("<td>" + myBooks[i].usernameun + "</td>");
                tr.append("<td>" + myBooks[i].appnameun + "</td>");
            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.tableunst').append(html);

        }
    });
});


//------------------------------------ Restrict App-----------------------------------

$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'restrictApp',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srnoapprest + "</td>"
                html += "<td >" + myBooks[i].bnamerest + "</td>"
                html += "<td >" + myBooks[i].pcnamerest + "</td>"
                html += "<td >" + myBooks[i].appnamerest + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srnoapprest + "</td>");
                tr.append("<td>" + myBooks[i].bnamerest + "</td>");
                tr.append("<td>" + myBooks[i].pcnamerest + "</td>");
                tr.append("<td>" + myBooks[i].appnamerest + "</td>");
            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.tablerest').append(html);

        }
    });
});


//------------------------------------ Restrict Website-----------------------------------

$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'restrictWebsite',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srnoapprestweb + "</td>"
                html += "<td >" + myBooks[i].bnamerestweb + "</td>"
                html += "<td >" + myBooks[i].pcnamerestweb + "</td>"
                html += "<td >" + myBooks[i].appnamerestweb + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srnoapprestweb + "</td>");
                tr.append("<td>" + myBooks[i].bnamerestweb + "</td>");
                tr.append("<td>" + myBooks[i].pcnamerestweb + "</td>");
                tr.append("<td>" + myBooks[i].appnamerestweb + "</td>");
            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.tablerestweb').append(html);

        }
    });
});


//------------------------------------Exceed CPU-----------------------------------

$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'exceedCPU',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srnocpu + "</td>"
                html += "<td >" + myBooks[i].bnamecpu + "</td>"
                html += "<td >" + myBooks[i].pcnamecpu + "</td>"
                html += "<td >" + myBooks[i].statuscpu + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srnocpu + "</td>");
                tr.append("<td>" + myBooks[i].bnamecpu + "</td>");
                tr.append("<td>" + myBooks[i].pcnamecpu + "</td>");
                tr.append("<td>" + myBooks[i].statuscpu + "</td>");
            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.tableexceed').append(html);

        }
    });
});



//------------------------------------Exceed RAM-----------------------------------

$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'exceedRAM',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srnoram + "</td>"
                html += "<td >" + myBooks[i].bnameram + "</td>"
                html += "<td >" + myBooks[i].pcnameram + "</td>"
                html += "<td >" + myBooks[i].statusram + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srnoram + "</td>");
                tr.append("<td>" + myBooks[i].bnameram + "</td>");
                tr.append("<td>" + myBooks[i].pcnameram + "</td>");
                tr.append("<td>" + myBooks[i].statusram + "</td>");
            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.tableexceedram').append(html);

        }
    });
});



//------------------------------------Exceed Drive-----------------------------------

$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'exceedDrive',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srnodrive + "</td>"
                html += "<td >" + myBooks[i].bnamedrive + "</td>"
                html += "<td >" + myBooks[i].pcnamedrive + "</td>"
                html += "<td >" + myBooks[i].drivename + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srnodrive + "</td>");
                tr.append("<td>" + myBooks[i].bnamedrive + "</td>");
                tr.append("<td>" + myBooks[i].pcnamedrive + "</td>");
                tr.append("<td>" + myBooks[i].drivename + "</td>");
            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.tableexceeddrive').append(html);

        }
    });
});




//------------------------------------ Internet Status -----------------------------------

$(function () {
    $('#ipaddress').val()
    //alert($('#ipaddress').val())
    $.ajax({
        url:'internetStatus',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srnoint + "</td>"
                html += "<td >" + myBooks[i].bnameint + "</td>"
                html += "<td >" + myBooks[i].pcnameint + "</td>"
                html += "<td >" + myBooks[i].statusint + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srnoint + "</td>");
                tr.append("<td>" + myBooks[i].bnameint + "</td>");
                tr.append("<td>" + myBooks[i].pcnameint + "</td>");
                tr.append("<td>" + myBooks[i].statusint + "</td>");
            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.tableintstatus').append(html);

        }
    });
});


//------------------------------------ Antivirus Status -----------------------------------

$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'antivirusStatus',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srnoanti + "</td>"
                html += "<td >" + myBooks[i].bnameanti + "</td>"
                html += "<td >" + myBooks[i].pcnameanti + "</td>"
                html += "<td >" + myBooks[i].antiname + "</td>"
                html += "<td >" + myBooks[i].statusanti + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srnoanti + "</td>");
                tr.append("<td>" + myBooks[i].bnameanti + "</td>");
                tr.append("<td>" + myBooks[i].pcnameanti + "</td>");
                tr.append("<td>" + myBooks[i].antiname + "</td>");
                tr.append("<td>" + myBooks[i].statusanti + "</td>");
            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.tableantistatus').append(html);

        }
    });
});




//------------------------------------ External USB Details-----------------------------------

$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'exterUSB',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srnousb + "</td>"
                html += "<td >" + myBooks[i].bnameusb + "</td>"
                html += "<td >" + myBooks[i].pcnameusb + "</td>"
                html += "<td >" + myBooks[i].pdname + "</td>"
                html += "<td >" + myBooks[i].pdstatus + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srnousb + "</td>");
                tr.append("<td>" + myBooks[i].bnameusb + "</td>");
                tr.append("<td>" + myBooks[i].pcnameusb + "</td>");
                tr.append("<td>" + myBooks[i].pdname + "</td>");
                tr.append("<td>" + myBooks[i].pdstatus + "</td>");
            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.tableusb').append(html);

        }
    });
});



//------------------------------------ Service Monitoring -----------------------------------

$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'serviceMonitoring',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srnoservice + "</td>"
                html += "<td >" + myBooks[i].bnameservice + "</td>"
                html += "<td >" + myBooks[i].pcnameservice + "</td>"
                html += "<td >" + myBooks[i].servicename + "</td>"
                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srnoservice + "</td>");
                tr.append("<td>" + myBooks[i].bnameservice + "</td>");
                tr.append("<td>" + myBooks[i].pcnameservice + "</td>");
                tr.append("<td>" + myBooks[i].servicename + "</td>");
            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.tableservicemon').append(html);

        }
    });
});



//------------------------------------ LAN Monitoring -----------------------------------

$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'lanMonitoring',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srnolan + "</td>"
                html += "<td >" + myBooks[i].bnamelan + "</td>"
                html += "<td >" + myBooks[i].pcnamelan + "</td>"
                html += "<td >" + myBooks[i].statuslan + "</td>"
                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srnolan + "</td>");
                tr.append("<td>" + myBooks[i].bnamelan + "</td>");
                tr.append("<td>" + myBooks[i].pcnamelan + "</td>");
                tr.append("<td>" + myBooks[i].statuslan + "</td>");
            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.tablelan').append(html);

        }
    });
});
