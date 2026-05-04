function getFieldValues(){


$.ajax({
        url :'getFieldValues' ,
        type : 'POST',
        dataType:'json',
        

}).done(function(data) {
    
      var d = data;
    // alert(d);
       var length=d.length;
       var d1;
        var html =" <option value=''>--Select Field Name--</option>";
       
        for (var i = 0; i < length; i++) 
        {
            
            d1= d[i].toString().split(",");
  
      
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        document.getElementById("fieldName").innerHTML=html;
       
    });
}


