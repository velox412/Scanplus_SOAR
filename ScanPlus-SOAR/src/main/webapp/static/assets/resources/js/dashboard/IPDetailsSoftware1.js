
//-------------------Install Applications------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'installApplication',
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

            $('.table9').append(html);

        }
    });
});


//-------------------Running Apps------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'runningApp',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].pcname + "</td>"
                html += "<td >" + myBooks[i].appname + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].pcname + "</td>");
                tr.append("<td>" + myBooks[i].appname + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table10').append(html);

        }
    });
});


//-------------------LAN Status------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'lanStatus',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].pclan + "</td>"
                html += "<td >" + myBooks[i].statuslan + "</td>"
                html += "<td >" + myBooks[i].datelan + "</td>"
                html += "<td >" + myBooks[i].timelan + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].pclan + "</td>");
                tr.append("<td>" + myBooks[i].statuslan + "</td>");
                tr.append("<td>" + myBooks[i].datelan + "</td>");
                tr.append("<td>" + myBooks[i].timelan + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table11').append(html);

        }
    });
});

//-------------------Internet Status------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'intStatus',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].pcname + "</td>"
                html += "<td >" + myBooks[i].status + "</td>"
                html += "<td >" + myBooks[i].date + "</td>"
                html += "<td >" + myBooks[i].time + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].pcname + "</td>");
                tr.append("<td>" + myBooks[i].status + "</td>");
                tr.append("<td>" + myBooks[i].date + "</td>");
                tr.append("<td>" + myBooks[i].time + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table12').append(html);

        }
    });
});


//-------------------Apps Policy------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'appsPolicy',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].usernamenew + "</td>"
                html += "<td >" + myBooks[i].appnamenew + "</td>"
                html += "<td >" + myBooks[i].dateapp + "</td>"
                html += "<td >" + myBooks[i].timeapp + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].usernamenew + "</td>");
                tr.append("<td>" + myBooks[i].appnamenew + "</td>");
                tr.append("<td>" + myBooks[i].dateapp + "</td>");
                tr.append("<td>" + myBooks[i].timeapp + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table13').append(html);

        }
    });
});




//-------------------Website Policy------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'webPolicy',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].usernameweb + "</td>"
                html += "<td >" + myBooks[i].sitename + "</td>"
                html += "<td >" + myBooks[i].dateweb + "</td>"
                html += "<td >" + myBooks[i].timeweb + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].usernameweb + "</td>");
                tr.append("<td>" + myBooks[i].sitename + "</td>");
                tr.append("<td>" + myBooks[i].dateweb + "</td>");
                tr.append("<td>" + myBooks[i].timeweb + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table14').append(html);

        }
    });
});



//------------------- Copy Details------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'copyDetails',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].usernamecopy + "</td>"
                html += "<td >" + myBooks[i].datecopy + "</td>"
                html += "<td >" + myBooks[i].timecopy + "</td>"
                html += "<td><button class='btn btn-primary m-t-10' id='view-copy' name='view-copy' \n\
                         value='" + myBooks[i].usernamecopy + ","+ myBooks[i].datecopy +","+ myBooks[i].timecopy + "'\n\
                         onClick='show_copy_details(this.value)'>View</button></td>"

                html += "</tr>";


                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].usernamecopy + "</td>");
                tr.append("<td>" + myBooks[i].datecopy + "</td>");
                tr.append("<td>" + myBooks[i].timecopy + "</td>");
                tr.append("<td></td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table15').append(html);

        }
    });
});




//-------------------USB Details------------------------

$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'usbDetails',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            if(myBooks.length==0)
            {
                document.getElementById('name').innerHTML="NA";
                document.getElementById('totalspace').innerHTML="NA";
                document.getElementById('usedspace').innerHTML="NA";
                document.getElementById('freespace').innerHTML="NA";
                document.getElementById('dateusb').innerHTML="NA";
                document.getElementById('timeusb').innerHTML="NA";
            }else
            {

                for (var i = 0; i < myBooks.length; i++) {

                    document.getElementById('name').innerHTML= myBooks[i].name;
                    document.getElementById('totalspace').innerHTML= myBooks[i].totalspace;
                    document.getElementById('usedspace').innerHTML=myBooks[i].usedspace;
                    document.getElementById('freespace').innerHTML= myBooks[i].freespace;
                    document.getElementById('dateusb').innerHTML= myBooks[i].date;
                    document.getElementById('timeusb').innerHTML= myBooks[i].time;

                }

            }

        }
    });
});

//-------------------Antivirus Details------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'antivirusDetails',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].antivirusname + "</td>"
                html += "<td >" + myBooks[i].antistatus + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].antivirusname + "</td>");
                tr.append("<td>" + myBooks[i].antistatus + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table19').append(html);

        }
    });
});
