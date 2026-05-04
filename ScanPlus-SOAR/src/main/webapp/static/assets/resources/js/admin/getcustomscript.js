/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


$ (function() {

    var getPolicyName='getPolicyName';
    //alert(getPolicyName);
    $.ajax({

        url :getPolicyName,
        type : 'POST',
        dataType:'json'

}).done(function(data) {
//alert(data)
      var d = data;
     //  alert(d);
       var length=d.length;
        var html =" <option value=''>--Select Policy--</option>";
        html +=" <option value='custom'>custom</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }

        document.getElementById("policy").innerHTML=html;


    });
});
