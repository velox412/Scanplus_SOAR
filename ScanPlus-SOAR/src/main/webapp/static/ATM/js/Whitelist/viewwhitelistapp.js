/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


window.onload = function() {
    // alert("group") 
      
  
   
    var getGroup='getBranchnames';
    $.ajax({
        url :getGroup,
        type : 'POST'
    }).done(function(data) {
        //     alert(data)
        var pollingHost=data;
        var d = pollingHost.split(",");
        var length=d.length-1;
        
         var html = "<input type='text' list='pasta2' class='form-control' name='branchname' id='branchname' placeholder='Please Select' onchange='getIpadd(this.value)' style='height: 34px; width: 100%'/>";
          
       
        html += "<datalist id='pasta2' >";
        html=html+"<option value='All'>All</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
            + '</option>';
        }
           
           html +="</datalist>";
        document.getElementById("branchname1").innerHTML = html;
        
        
       
           
    });
}

function getIpadd() {
    
    var getuser='getHostname';
    $.ajax({
        url :getuser,
        type : 'POST',
        data : "branchname=" + $('#branchname').val()
    //        +  "branchname=" + $('#branchname').val()
    }).done(function(data) {
        //    alert(data)
         var pollingHost = data;
        var d = pollingHost.split(",");

        var length = d.length - 1;
            //var html = "<select   class='form-control' tabindex='1' id='ipadd' name='ipadd' multiple='multiple'>";
            var html = "<select list='pasta4' autocomplete='off' class='form-control'  name='ipadd' id='ipadd' placeholder='Please Select'  multiple='multiple'  style='height: 34px; width: 100%' /><option value=''>Please Select Host NAme</option>";
          
       
  // html += "<datalist id='pasta4' >";
   
           var ind, ip, atmid, len;

        for (var i = 0; i < length; i++) {

             html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//            + '</option>';
//        }
           
           html +="</select>";
        document.getElementById("ipadd1").innerHTML = html;
        
       multi();
           
    });


}

function multi() {
    
    width: "250px";
}