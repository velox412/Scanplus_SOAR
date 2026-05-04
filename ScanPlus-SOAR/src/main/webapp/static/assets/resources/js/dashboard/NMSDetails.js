/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */


/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------DHCP Basic Information------------------------



$(function() {
    $('#ipaddress').val()

    $.ajax({
        url: 'basicInfoNMScurrent',
        type: 'post',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {


            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"

                html += "<td >" + myBooks[i].filename + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");

                tr.append("<td>" + myBooks[i].filename + "</td>");

                // $('.table').append(tr);
            }
            html = html + "</tbody>"

            $('.table9').append(html);


        }
    });


    $.ajax({
        url: 'basicInfoNMSLast',
        type: 'post',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {


            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"

                html += "<td >" + myBooks[i].filename + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");

                tr.append("<td>" + myBooks[i].filename + "</td>");

                // $('.table').append(tr);
            }
            html = html + "</tbody>"

            $('.table89').append(html);


        }
    });

});



//
//
////-------------------DHCP Details Information------------------------
//$(function() {
//    $('#ipaddress').val()
//
//    $.ajax({
//        url: 'dhcpClient',
//        type: 'post',
//        dataType: 'json',
//        data: 'ipaddress=' + $('#ipaddress').val(),
//        success: function(myBooks) {
//
//            var html = "";
//            html += "<tbody>";
//            for (var i = 0; i < myBooks.length; i++) {
//
//                html += "<tr>"
//                html += "<td >" + myBooks[i].srno + "</td>"
//                html += "<td >" + myBooks[i].subnetmask + "</td>"
//                html += "<td >" + myBooks[i].uniqueid + "</td>"
//                html += "<td >" + myBooks[i].lease_expire + "</td>"
//                html += "<td >" + myBooks[i].type + "</td>"
//                html += "<td >" + myBooks[i].client_ip + "</td>"
//
//
//                html += "</tr>";
//                tr = $("<tr></tr>");
//                tr.append("<td>" + myBooks[i].srno + "</td>");
//                tr.append("<td>" + myBooks[i].ipadd + "</td>");
//                tr.append("<td>" + myBooks[i].scopeid + "</td>");
//                tr.append("<td>" + myBooks[i].subnetmask + "</td>");
//                tr.append("<td>" + myBooks[i].uniqueid + "</td>");
//                tr.append("<td>" + myBooks[i].lease_expire + "</td>");
//                tr.append("<td>" + myBooks[i].type + "</td>");
//                tr.append("<td>" + myBooks[i].client_ip + "</td>");
//
//                // $('.table').append(tr);
//            }
//            html = html + "</tbody>"
//            $('.table7').append(html);
//
//        }
//    });
//});
//




