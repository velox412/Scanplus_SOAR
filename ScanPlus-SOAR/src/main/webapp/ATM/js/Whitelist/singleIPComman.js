window.onload = function() {  
    var getBranch = 'getBranchnames';
    $.ajax({
        url:  getBranch,
          type: 'POST'
         
    }).done(function(data) {
        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Select Branch Name--</option>";
        html=html+"<option value='All'>All</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }
        document.getElementById("branchname").innerHTML = html;
    });
};


//function getIpadd() {
//    
//    var getuser='getipadd';
//    $.ajax({
//        url :getuser,
//        type : 'POST',
//        data : "branchname=" + $('#branchname').val()
//    }).done(function(data) {
//       // alert(data)
//         var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//            var html = "<select list='pasta4' autocomplete='off' class='form-control'  name='ipadd' id='ipadd' placeholder='Please Select'  style='height: 34px; width: 100%' onchange='getIpadd23(this.value)'/><option value=''>Please Select IP Address</option> ";
//           var ind, ip, atmid, len;
//        for (var i = 0; i < length; i++) {
//
//            console.log(d[i]);
//            ind = d[i].indexOf("~");
//            len = d[i].length;
//            ip = d[i].substring(0, ind);
//            atmid = d[i].substring(ind + 1, len);
//            console.log("index" + ind);
////alert(ip+" "+atmid)
//            html += '<option value="' + ip + '">' + ip
//                    + '</option>';
//        }
//           html +="</select>";
//        document.getElementById("ipadd1").innerHTML = html;
//       multi();   
//    });
//}
//
//function multi() {
//    
//    width: "250px";
//}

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
            var html = "<select list='pasta4' autocomplete='off' class='form-control'  name='ipadd' id='ipadd' placeholder='Please Select'  style='height: 34px; width: 100%' multiple='multiple' onchange='multipleValues()'/>";
          
       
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
    $("#ipadd").multiselect({
        enableFiltering: true,
        includeSelectAllOption: true,
        buttonWidth:'400px',
         maxHeight: 200,
       
    });
}


function getIpadd23(ip)
{
   
    var ip=ip;
    $('#iphide').val(ip);
}
