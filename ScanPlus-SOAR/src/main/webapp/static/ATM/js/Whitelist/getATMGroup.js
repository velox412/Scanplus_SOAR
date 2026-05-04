/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


window.onload = function() {
   // alert("group") 
      
  
    var getGroup='getATMGroups';
    $.ajax({
        url :getGroup,
        type : 'POST'
    }).done(function(data) {
   //     alert(data)
        var pollingHost=data;
        var d = pollingHost.split(",");
        var length=d.length-1;
        var html =" <option value=''>--Select Group--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }

        document.getElementById("groupname").innerHTML=html;
           
    });

}

    function getIp() {
    
         var getuser='getATMIp';
    $.ajax({
        url :getuser,
        type : 'POST',
        data : "groupname=" + $('#groupname').val()
//        +  "branchname=" + $('#branchname').val()
    }).done(function(data) {
    //    alert(data)
        var pollingHost=data;
        var d = pollingHost.split(",");
        var length=d.length-1;
        var html =" <option value=''>--Select User--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }

        document.getElementById("ipaddress").innerHTML=html;
           
    });


}