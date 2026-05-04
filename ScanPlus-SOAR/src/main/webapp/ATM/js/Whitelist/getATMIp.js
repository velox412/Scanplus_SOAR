window.onload = function() {
   // alert("ipaddress") 
      
  
    var getGroup='getATMIpOnly';
    $.ajax({
        url :getGroup,
        type : 'POST'
    }).done(function(data) {
   //     alert(data)
        var pollingHost=data;
        var d = pollingHost.split(",");
        var length=d.length-1;
        var html =" <option value=''>--Select Ipaddress--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }

        document.getElementById("ipaddress").innerHTML=html;
           
    });

}