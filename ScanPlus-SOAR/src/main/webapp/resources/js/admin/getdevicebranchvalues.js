/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


function getdevicebranchname()
{
    var getdeviceBranchName='getDeviceBranchValues';

$.ajax({
        url :getdeviceBranchName,
        type : 'POST',
        dataType:'json',
        data: "cname=" + $('#cname').val()

}).done(function(data) {
//alert(data);
      var d = data;
     //alert(d);
       var length=d.length;
        var html ="<select id='bname1'class='form-control' data-toogle='tooltip' name='bname1' onchange='getDeviceType()'  multiple='multiple' >";
        for (var i = 0; i < length; i++) {
           
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        //alert(html);
        document.getElementById("branch").innerHTML=html;
        multi();
    });
}

function multi(){
    //alert(")");
    $("#bname1").multiselect({
            includeSelectAllOption: true
        });
}