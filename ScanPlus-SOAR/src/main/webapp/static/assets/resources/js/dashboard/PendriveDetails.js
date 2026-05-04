/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Basic Information Pendrive------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'basicInfoPendrive',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].bname + "</td>"
                html += "<td >" + myBooks[i].pdname + "</td>"
                html += "<td >" + myBooks[i].totalspace + "</td>"
                html += "<td >" + myBooks[i].usedspace + "</td>"
                html += "<td >" + myBooks[i].freespace + "</td>"
                html += "<td >" + myBooks[i].date + "</td>"
                html += "<td >" + myBooks[i].time + "</td>"
                
                


                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].bname + "</td>");
                tr.append("<td>" + myBooks[i].pdname + "</td>");
                tr.append("<td>" + myBooks[i].totalspace + "</td>");
                tr.append("<td>" + myBooks[i].usedspace + "</td>");
                tr.append("<td>" + myBooks[i].freespace + "</td>");
                tr.append("<td>" + myBooks[i].date + "</td>");
                tr.append("<td>" + myBooks[i].time + "</td>");
               

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table3').append(html);

        }
    });

    // List of files
    $.ajax({
        url:'listofFile',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].filename + "</td>"
               

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].filename + "</td>");
               
            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.tableFile').append(html);

        }
    });

// List of directory
    $.ajax({
        url:'listofDirectory',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].directory + "</td>"


                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].directory + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.tableDir').append(html);

        }
    });

});

