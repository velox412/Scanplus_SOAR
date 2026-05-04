/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


function displaydirectory1(value) {
  
    var temp=value.split(","); 
    var id=temp[0];
     var ip=temp[1];
    
    $('.table20').html(" ");
    $.ajax({

        type : 'POST',
        url :  'getTimeBasedView',
        dataType:'json',
        data :"id=" +id
              +"&ip=" +ip,

        success: function(myBooks) {
            //alert(myBooks)

            var html = "";
            html += "<thead><th>Timebase ID</th><th>IP Address</th><th>Username</th><th>Activity Message</th><th>Activity</th><th>Date</th></thead>";
             
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {
                html += "<tr>"
                html += "<td >" + myBooks[i].id+ "</td>"
                html += "<td >" + myBooks[i].ipaddress+ "</td>"
               
                html += "<td >" + myBooks[i].username+ "</td>"
                html += "<td >" + myBooks[i].activitymsg+ "</td>"
                html += "<td >" + myBooks[i].activity + "</td>"
                html += "<td >" + myBooks[i].dates + "</td>"
                html += "</tr>";

            //                tr = $("<tr></tr>");
            //                tr.append("<td>" + myBooks[i].id + "</td>");
            //                tr.append("<td>" + myBooks[i].activity + "</td>");
            //                  html += "<td >" + myBooks[i].dates + "</td>"

            }
            html = html + "</tbody>"

            $('.table20').append(html);

            $("#modelDirectory1").modal("show");

        //  $('.table17').html(" ")

        }

    });

}



