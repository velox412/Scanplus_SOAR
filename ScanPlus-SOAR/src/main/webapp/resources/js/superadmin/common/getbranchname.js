/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */





window.onload = function() {
   
    var getBranch='getBranchComp';
   
    $.ajax({

        url :getBranch,
        type : 'POST'


    }).done(function(data) {

        var pollingHost=data;     
        var d = pollingHost.split(",");     
        var length=d.length-1;
        var html =" <option value=''>--Select Branch--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        
        document.getElementById("branch_name").innerHTML=html;
       

    });

 
}





