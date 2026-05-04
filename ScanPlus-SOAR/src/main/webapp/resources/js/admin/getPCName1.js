/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


function getPcName1(){

var getPcName='getPCValues1';

$.ajax({
        url :getPcName,
        type : 'POST',
        dataType:'json',
        data: "bname=" + $('#bname').val()

}).done(function(data) {
//alert(data);
      var d = data;
    // alert(d);
       var length=d.length;
        var html =" <option value=''>--Select Computer Name--</option>";
        for (var i = 0; i < length; i++) {
           var d1= d[i].toString().split(",");
       // alert(d1);
      var j=0;
            html += '<option value="' +d[i]+ '">' + d1[j]
            + '</option>';
        }
        document.getElementById("pcname").innerHTML=html;
    });
}