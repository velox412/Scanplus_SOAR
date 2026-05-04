
/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

//window.onload = function() {
//    //    alert("Branch")
//    var getBranch='bRancname';
//   
//    $.ajax({
//
//        url :getBranch,
//        type : 'POST'
//
//
//    }).done(function(data) {
//
//        var pollingHost=data;     
//        var d = pollingHost.split(",");     
//        var length=d.length-1;
//        var html =" <option value=''>--Select Branch--</option>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' +d[i]+ '">' + d[i]
//            + '</option>';
//        }
//        
//        document.getElementById("branchname").innerHTML=html;
//       
//
//    });
//
// 
//}
//
//
//function getIPA() {
//   
//    var getuser='getipadd';
//    $.ajax({
//        url :getuser,
//        type : 'POST',
//        data : "branchname=" + $('#branchname').val()
//    }).done(function(data) {
//
//        var pollingHost=data;
//        var d = pollingHost.split(",");
//        var length=d.length-1;
//        var html =" <select class='form-control' tabindex='2' style='height: 34px; width: 100%' id='ipadd' name='ipadd'  multiple='multiple'>";
//        
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' +d[i]+ '">' + d[i]
//            + '</option>';
//        }
//
//        document.getElementById("ip").innerHTML=html;
//        multi();
//
//    });
//   
//
//
//}

//window.onload = function() {
//    //    alert("Branch")
//    var getBranch = 'getOEM1';
//
//    $.ajax({
//        url: getBranch,
//        type: 'POST'
//
//
//    }).done(function(data) {
//
//        var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//        var html = " <option value=''>--Select OEM--</option>";
//        html=html+"<option value='All'>All</option>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }
//
//        document.getElementById("branchname").innerHTML = html;
//
//
//    });
//
//
//}
//
//
//function getIPA() {
//
//    var getuser = 'getipadd';
//    $.ajax({
//        url: getuser,
//        type: 'POST',
//        data: "branchname=" + $('#branchname').val()
//    }).done(function(data) {
//
//        var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//        var html = " <select class='form-control' tabindex='2' id='ipadd' name='ipadd'  multiple='multiple' >";
// var ind, ip, atmid, len;
//        for (var i = 0; i < length; i++) {
//
//            console.log(d[i]);
//            ind = d[i].indexOf("~");
//            len = d[i].length;
//            ip = d[i].substring(0, ind);
//            atmid = d[i].substring(ind + 1, len);
//            console.log("index" + ind)
//
//            html += '<option value="' + ip + '">' + atmid
//                    + '</option>';
//        }
//
// html += "</select>";
////        for (var i = 0; i < length; i++) {
////            html += '<option value="' + d[i] + '">' + d[i]
////                    + '</option>';
////        }
//
//        document.getElementById("ip").innerHTML = html;
//        multi();
//
//    });
//
//
//
//}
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



function getIPA() {

    var getuser = 'getHostname';
    //alert('action='+getuser);
    $.ajax({
        url: getuser,
        type: 'POST',
        data: "branchname=" + $('#branchname').val()
    }).done(function(data) {
//alert(data);
//     var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//        var html = " <option value=''>--Select OEM--</option>";
//        html=html+"<option value='All'>All</option>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <select class='form-control' tabindex='2' id='ipadd' name='ipadd'  multiple='multiple' >";
 var ind, ip, atmid, len;
        for (var i = 0; i < length; i++) {

            

             html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

 html += "</select>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }

        document.getElementById("ip").innerHTML = html;
        multi();

    });



}




function multi(){
    $("#ipadd").multiselect({
        includeSelectAllOption: true,
        buttonWidth:'100%',
        enableFiltering: true
    });
}




//If we select on drive in source that drive should not get displayed in mount
function drives(getval){
// alert(getval)
{
    var str = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for(var i=0; i<str.length; i++)
    {
        if(str.charAt(i)==getval){
        // alert("eual")
        }
        else{
            //     alert("noteual")
            var html; 
            html += '<option value="' +str.charAt(i)+ '">' + str.charAt(i)
            + '</option>';
            document.getElementById("mount").innerHTML=html;
        
        }
    }
}
}

function getUsername() {
    //alert(" getUsername")
    var getuser='getUser';
    $.ajax({
        url :getuser,
        type : 'POST',
        data : "branchname=" + $('#branchname').val()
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

        document.getElementById("username").innerHTML=html;


    });


}

function getWingroup() {
    //alert(groups)
    var getuser='getWingroup';
    $.ajax({
        url :getuser,
        type : 'POST',
        data : "branchname=" + $('#branchname').val()
    }).done(function(data) {

        var pollingHost=data;
        var d = pollingHost.split(",");
        var length=d.length-1;
        var html =" <option value=''>--Select Windows Group--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }

        document.getElementById("wingroup").innerHTML=html;


    });


}



