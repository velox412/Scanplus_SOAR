/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Basic Information ATM------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'basicInfoAtm',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {


            if(myBooks.length==0)
            {

                document.getElementById('bname').innerHTML="NA";
                document.getElementById('compname').innerHTML="NA";
                document.getElementById('ip').innerHTML="NA";
                document.getElementById('status').innerHTML="NA";
            }else
            {
            for (var i = 0; i < myBooks.length; i++) {

                document.getElementById('bname').innerHTML= myBooks[i].bname;
                document.getElementById('compname').innerHTML= myBooks[i].pcname;
                document.getElementById('ip').innerHTML=myBooks[i].ipaddress;
                document.getElementById('status').innerHTML= myBooks[i].status;
               
            }
            }
           

        }
    });
});



//-------------------Log Information ATM------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'logDetailsAtm',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].bname + "</td>"
                html += "<td >" + myBooks[i].pcname + "</td>"
                html += "<td >" + myBooks[i].ipaddress + "</td>"
                html += "<td >" + myBooks[i].status + "</td>"
                html += "<td >" + myBooks[i].cdate + "</td>"
                html += "<td >" + myBooks[i].ctime + "</td>"
                

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].bname + "</td>");
                tr.append("<td>" + myBooks[i].pcname + "</td>");
                tr.append("<td>" + myBooks[i].ipaddress + "</td>");
                tr.append("<td>" + myBooks[i].status + "</td>");
                tr.append("<td>" + myBooks[i].cdate + "</td>");
                tr.append("<td>" + myBooks[i].ctime + "</td>");
                
            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table3').append(html);

        }
    });
});

