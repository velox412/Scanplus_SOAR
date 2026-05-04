/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


$(function() {
//alert("onloadfunction");
    var getBranch='getDeviceTypeValues_addDevice';

    $.ajax({

        url :getBranch,
        type : 'POST',
        dataType:'json'

}).done(function(data) {
//alert(data);
      var d = data;
  //     alert(d);
       var length=d.length;
        var html =" <option value=''>--Select Device--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }

        document.getElementById("deviceType").innerHTML=html;

    });
})

