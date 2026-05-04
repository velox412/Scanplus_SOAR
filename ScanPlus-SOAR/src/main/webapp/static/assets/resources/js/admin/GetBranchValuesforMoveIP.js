/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

window.onload = function() {
//alert("onloadfunction");
    var getBranch='getBranchValuesIP';

    $.ajax({

        url :getBranch,
        type : 'POST',
        dataType:'json'

}).done(function(data) {
//alert(data);
      var d = data;
  //     alert(d);
       var length=d.length;
        var html =" <option value=''>--Select Branch--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }

        document.getElementById("bname").innerHTML=html;
         document.getElementById("bname1").innerHTML=html;
    });
}


function getIP(){

var getPcName='getIPValuesformoveIP';
//alert($('#bname').val())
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
        var html ="<select id='move_ip' class='form-control' data-toogle='tooltip' name='move_ip' multiple='multiple'>";
        for (var i = 0; i < length; i++) {

       // alert(d1);
      var j=0;
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        document.getElementById("ip_address").innerHTML=html;
           multi();
    });
}

function multi(){
    //alert(")");
    $("#move_ip").multiselect({
            includeSelectAllOption: true
        });
}