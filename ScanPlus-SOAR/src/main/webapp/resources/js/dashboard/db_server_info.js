/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
//-------------------Database Server Information------------------------



$(function () {
    $('#ipaddress').val()
alert("heloo")
    $.ajax({
        url:'dataserverinfo',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {


            if(myBooks.length==0)
            {

                document.getElementById('compna').innerHTML="NA";
                document.getElementById('nos').innerHTML="NA";
                document.getElementById('ver').innerHTML="NA";
                document.getElementById('trm').innerHTML="NA";
                document.getElementById('arm').innerHTML="NA";
                document.getElementById('cpuu').innerHTML="NA";

                document.getElementById('ip_address1').innerHTML="NA";
            }else
            {
                for (var i = 0; i < myBooks.length; i++) {

                    document.getElementById('compna').innerHTML= myBooks[i].compna;
                    document.getElementById('nos').innerHTML= myBooks[i].nos;
                    document.getElementById('ver').innerHTML=myBooks[i].ver;
                    document.getElementById('trm').innerHTML=myBooks[i].trm;
                    document.getElementById('arm').innerHTML=myBooks[i].arm;
                    document.getElementById('cpuu').innerHTML=myBooks[i].cpuu;

                    document.getElementById('ip_address1').innerHTML=myBooks[i].ip_address1;

                }
            }


        }
    });



});


//-------------------Volume Information------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'volumeInfo',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].drivename + "</td>"
                html += "<td >" + myBooks[i].totalsize + "</td>"
                html += "<td >" + myBooks[i].freespace + "</td>"
                html += "<td >" + myBooks[i].usedspace + "</td>"
              

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].drivename + "</td>");
                tr.append("<td>" + myBooks[i].totalsize + "</td>");
                tr.append("<td>" + myBooks[i].freespace + "</td>");
                tr.append("<td>" + myBooks[i].usedspace + "</td>");
               
            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table33').append(html);

        }
    });
});

