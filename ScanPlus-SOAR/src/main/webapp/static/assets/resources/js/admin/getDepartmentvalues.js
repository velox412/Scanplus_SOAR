/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

$ (function() {

    var getDept='getDepartmentValues';
    $.ajax({

        url :getDept,
        type : 'POST',
        dataType:'json'

}).done(function(data) {
      var d = data;
  //     alert(d);
       var length=d.length;
        var html =" <option value=''>--Select Department Name--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        
        document.getElementById("deptName").innerHTML=html;
        
    });
});

