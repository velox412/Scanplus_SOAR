/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

// ----------------------- Refresh Dashboard -----------------------------

$(function () {

    //alert("SHITAL")
    $.ajax({
        url:'refreshDashboard',
        type:'post',
        success: function(html) {
            
            var temp=(html.toString()).split(",")
            var refresh=temp[0].trim();
         
            setTimeout(function() {
                //alert("Shital load")
                window.location.reload();
            }, refresh);

        }
    });
});

        