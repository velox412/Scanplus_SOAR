/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



//-------------------getting branch values------------------------



window.onload = function() {

    var getBranchName='getBranchOwner';

$.ajax({
  
        type : 'POST'
      


}).done(function() {

        
         var val1="External Drives";
        var val2="Restrict Application";
        var val3="Restrict Website";
        var val4="Drives";
        var val5="CPU";
        var val6="RAM";
        var val7="Internet Connection";
        var val8="Install File";
        var val9="Antivirus";
        var val10="LAN Connection";
        var val11="Service";
        var val12="SecureIT Agent";
        var val13="Authentication";
      
       
       var html1 ="&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<select id='dept'class='form-control' data-toogle='tooltip' name='dept'  multiple='multiple'>";
       
        html1 += '<option value="EXTERNAL_DRIVE_INFO">'  + val1 +   '</option>';
        html1 += '<option value="APPLICATION_STOP">'  + val2 +   '</option>';
        html1 += '<option value="INTERNET_HISTORY">'  + val3 +   '</option>';
        html1 += '<option value="COMPUTERINFO">'  + val4 +   '</option>';
        html1 += '<option value="CPU_UTIL">'  + val5 +   '</option>';
        html1 += '<option value="OPERATINGSYSINFO">'  + val6 +   '</option>';
        html1 += '<option value="INTERNET_CONNECTION">'  + val7 +   '</option>';
        html1 += '<option value="INSTALL_FILE">'  + val8 +   '</option>';
        html1 += '<option value="ANTIVIRUS_DETAILS">'  + val9 +   '</option>';
        html1 += '<option value="LAN_PC_STATUS">'  + val10 +   '</option>';
        html1 += '<option value="SERVICE_MONITORING">'  + val11 +   '</option>';
        html1 += '<option value="LAN_PC_STATUS">'  + val12 +   '</option>';
        html1 += '<option value="ADMINISTRATOR_LOGIN">'  + val13 +   '</option>';
            
      
          document.getElementById("deskt").innerHTML=html1;
        multi();
    });

}

/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//window.onload = function() {
//
//   
//    alert("hiii")
//
//    $.ajax({
//
//        type : 'POST'
//    }).done(function() {
//        alert("hiii12334 ")
//        //alert(data)
//        var val1="External Drives";
//        var val2="Restrict Application";
//        var val3="Restrict Website";
//        var val4="Drives";
//        var val5="CPU";
//        var val6="RAM";
//        var val7="Internet Connection";
//        var val8="Install File";
//        var val9="Antivirus";
//        var val10="LAN Connection";
//        var val11="Service";
//        var val12="SecureIT Agent";
//        var val13="Authentication";
//      
//       
//       var html ="<select id='desktop'class='form-control' data-toogle='tooltip' name='desktop'  multiple='multiple'>";
//       
//        html += '<option value="EXTERNAL_DRIVE_INFO">'  + val1 +   '</option>';
//        html += '<option value="APPLICATION_STOP">'  + val2 +   '</option>';
//        html += '<option value="INTERNET_HISTORY">'  + val3 +   '</option>';
//        html += '<option value="COMPUTERINFO">'  + val4 +   '</option>';
//        html += '<option value="CPU_UTIL">'  + val5 +   '</option>';
//        html += '<option value="OPERATINGSYSINFO">'  + val6 +   '</option>';
//        html += '<option value="INTERNET_CONNECTION">'  + val7 +   '</option>';
//        html += '<option value="INSTALL_FILE">'  + val8 +   '</option>';
//        html += '<option value="ANTIVIRUS_DETAILS">'  + val9 +   '</option>';
//        html += '<option value="LAN_PC_STATUS">'  + val10 +   '</option>';
//        html += '<option value="SERVICE_MONITORING">'  + val11 +   '</option>';
//        html += '<option value="LAN_PC_STATUS">'  + val12 +   '</option>';
//        html += '<option value="ADMINISTRATOR_LOGIN">'  + val13 +   '</option>';
//            
//        alert(html)
//
//        document.getElementById("deskt").innerHTML=html;
// 
//    });
//multi1();
//
//}

function multi(){
   
   
          $("#dept").multiselect({
            includeSelectAllOption: true
        });
        
}









