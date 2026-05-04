/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



//-------------------getting branch values------------------------

window.onload = function() {
//alert("onloadfunction");
   
    var getdeviceBranchName='getBranchSetPopValues';

$.ajax({
        url :getdeviceBranchName,
        type : 'POST',
        dataType:'json'
        

}).done(function(data) {
//alert(data);
      var d = data;
     //alert(d);
       var length=d.length;
        var html ="<select id='branch_name'class='form-control' data-toogle='tooltip' name='branch_name'  multiple='multiple'>";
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
    $("#branch_name").multiselect({
            includeSelectAllOption: true
        });
}

