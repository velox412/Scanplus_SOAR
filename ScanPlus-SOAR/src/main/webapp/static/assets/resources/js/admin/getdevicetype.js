/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



function getDeviceType()
{
    var getdevice_type='getDeviceTypeValues';

$.ajax({
        url :getdevice_type,
        type : 'POST',
        dataType:'json',
        data: "bname1=" + $('#bname1').val()
}).done(function(data) {
//alert(data);
      var d = data;
   //  alert(d);
       var length=d.length;
        var html =" <option value=''>--Select Device Type--</option>";
        for (var i = 0; i < length; i++) {
            d1= d[i].toString().split(",");
       // alert(d1);
      var j=0;
            html += '<option value="' +d[i]+ '">' + d1[j]
            + '</option>';
        }
        document.getElementById("device_type").innerHTML=html;
    });
}
