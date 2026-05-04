/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------DHCP Basic Information------------------------



$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'basicInfoDHCP',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {


            if(myBooks.length==0)
            {

                document.getElementById('ipaddress1').innerHTML="NA";
                document.getElementById('scopename').innerHTML="NA";
                document.getElementById('scopeid').innerHTML="NA";
                document.getElementById('subnet').innerHTML="NA";
                document.getElementById('status').innerHTML="NA";
                document.getElementById('description').innerHTML="NA";
                document.getElementById('freeip').innerHTML="NA";
                document.getElementById('useip').innerHTML="NA";
                document.getElementById('totalip').innerHTML="NA";
                document.getElementById('percentage').innerHTML="NA";
            }else
            {
                for (var i = 0; i < myBooks.length; i++) {

                    document.getElementById('ipaddress1').innerHTML= myBooks[i].ipaddress1;
                    document.getElementById('scopename').innerHTML= myBooks[i].scopename;
                    document.getElementById('scopeid').innerHTML=myBooks[i].scopeid;
                    document.getElementById('subnet').innerHTML= myBooks[i].subnetmask;
                    document.getElementById('status').innerHTML= myBooks[i].status;
                    document.getElementById('description').innerHTML= myBooks[i].description;
                    document.getElementById('freeip').innerHTML= myBooks[i].freeip;
                    document.getElementById('useip').innerHTML= myBooks[i].useip;
                    document.getElementById('totalip').innerHTML= myBooks[i].totalip;
                    document.getElementById('percentage').innerHTML= myBooks[i].percentage;

                }
            }


        }
    });

});





//-------------------DHCP Details Information------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'dhcpClient',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].subnetmask + "</td>"
                html += "<td >" + myBooks[i].uniqueid + "</td>"
                html += "<td >" + myBooks[i].lease_expire + "</td>"
                html += "<td >" + myBooks[i].type + "</td>"
                html += "<td >" + myBooks[i].client_ip + "</td>"


                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].ipadd + "</td>");
                tr.append("<td>" + myBooks[i].scopeid + "</td>");
                tr.append("<td>" + myBooks[i].subnetmask + "</td>");
                tr.append("<td>" + myBooks[i].uniqueid + "</td>");
                tr.append("<td>" + myBooks[i].lease_expire + "</td>");
                tr.append("<td>" + myBooks[i].type + "</td>");
                tr.append("<td>" + myBooks[i].client_ip + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table7').append(html);

        }
    });
});





