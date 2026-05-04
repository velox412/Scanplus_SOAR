/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


window.onload = function() {
  
    var getBranch='getCompany';

    $.ajax({

        url :getBranch,
        type : 'POST'


    }).done(function(data) {

        var pollingHost=data;
        var d = pollingHost.split(",");
        var length=d.length-1;
        var html =" <option value='-1'>--Select Branch--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }

        document.getElementById("cname").innerHTML=html;


    });


}
