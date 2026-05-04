/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



//-------------------getting branch values------------------------

$ (function() {

    var getBranch='getBranchValues';

    $.ajax({

        url :getBranch,
        type : 'POST',
        dataType:'json'

}).done(function(data) {

      var d = data;
  //     alert(d);
       var length=d.length;
        var html =" <option value=''>--Select Branch--</option>";
        html+="<option value='All'>All</option>"
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        
        document.getElementById("branch_name").innerHTML=html;

        
    });
});
