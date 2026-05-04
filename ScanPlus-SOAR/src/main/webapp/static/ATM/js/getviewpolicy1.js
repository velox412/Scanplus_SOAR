//
//




/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

function getUrlVars() {
    var vars = {};
    var parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function(m,key,value) {
        vars[key] = value;
    });
    return vars;
}

$(document).ready(function() {
    
    
     // alert("inside")
   
    var id = getUrlVars()["id"];
   
     

    $.ajax({
        
        type : 'POST',
        url :  'editviewpolicy1',
        dataType: 'json', 
        data :'ID='+id
    })
   
    .done(
        function(myBooks) {
            console.log(myBooks)
            var keys = Object.keys(myBooks[0]);
            var values = Object.values(myBooks[0]);
            
            
          
            
            for(var i=0;i < myBooks.length ;i++){
              
                                document.getElementById("policy").value=myBooks[i].policy;
                                document.getElementById("policyversion").value=myBooks[i].policyversion;
                                document.getElementById("comment").value=myBooks[i].comment;           
             document.getElementById('UNIQUEPW').value=(myBooks[i].UNIQUEPW1);
              document.getElementById('MAXPWAGE').value=  (myBooks[i].MAXPWAGE2);
               document.getElementById('MINPWAGE').value=  (myBooks[i].MINPWAGE3);
                document.getElementById('MINPWLEN').value=  (myBooks[i].MINPWLEN4);
                 document.getElementById('LOCKOUTTHRESHOLD').value=  (myBooks[i].LOCKOUTTHRESHOLD);
                  document.getElementById('LOCKOUTDURATION').value=  (myBooks[i].LOCKOUTDURATION);
                   document.getElementById('LOCKOUTWINDOW').value=  (myBooks[i].LOCKOUTWINDOW);      
                   
                if(document.getElementById('UNIQUEPW').value==="")
                {
                    $("#abc").val("disablesystemm");
                     $("#example_wrapper2").hide();
                }else{
                    $("#abc").val("enablesystemm");
                    $("#example_wrapper2").show();
                }
                   
                   
                if(myBooks[i].passcomplexityParam==  '1'){
                      
                    var html = "<select ><option value='Enable'>Enable</option>";
                    html += "<option value='Disable'>Disable</option></select>";
                    document.getElementById("passcomplexityParam").innerHTML=html;
               
                }else{
                       
                    var  html = "<select ><option value='Disable'>Disable</option>";
                    html += "<option value='Enable'>Enable</option></select>";
                    document.getElementById("passcomplexityParam").innerHTML=html;
                }
          
                
                if(document.getElementById('AccoutLogon1').value==="")
                {
                    $("#abc12").val("disableaudit");
                     $("#PolicyAudit").hide();
                }else{
                    $("#abc12").val("enableaudit");
                    $("#PolicyAudit").show();
                }
               
               
                if(myBooks[i].AccoutLogon1== 'true'){
                   
                    //   $("#AccoutLogon1").attr("checked", true);

                    $('input[name="AccoutLogon1"]').attr('checked', true);
                }
                if(myBooks[i].AccoutLogon== 'true'){
                   
                    //  $("#AccoutLogon").attr("checked", true);
                    $('input[name="AccoutLogon"]').attr('checked', true);
                // $('input[name="AccoutLogon"]').checked = true;
                }
                
                if(myBooks[i].LogonLogoff== 'true'){
                  $('input[name="LogonLogoff"]').attr('checked', true);

                //   $('input[name="LogonLogoff"]').checked = true;
                }
                if(myBooks[i].LogonLogoff1== 'true'){
                    
                  $('input[name="LogonLogoff1"]').attr('checked', true);
 
                //   $('input[name="LogonLogoff1"]').checked = true;
                }
                if(myBooks[i].AccountManagement== 'true'){
                    
                   $('input[name="AccountManagement"]').attr('checked', true);

                //   $('input[name="AccountManagement"]').checked = true;
                }
                if(myBooks[i].AccountManagement1== 'true'){  
                    $('input[name="AccountManagement1"]').attr('checked', true);

                //   $('input[name="AccountManagement1"]').checked = true;
                }
                 
                if(myBooks[i].DSAccess== 'true'){ 
                    $('input[name="DSAccessk"]').prop('checked', true);

                //   $('input[name="DSAccess"]').checked = true;
                }
                if(myBooks[i].DSAccess1== 'true'){ 
                  $('input[name="DSAccess1"]').attr('checked', true);

                //   $('input[name="DSAccess1"]').checked = true;
                } 
                if(myBooks[i].ObjectAccess== 'true'){ 
                    $('input[name="ObjectAccess"]').attr('checked', true);

                //$('input[name="ObjectAccess"]')[i].checked = true;
                }
                if(myBooks[i].ObjectAccess1== 'true'){ 
                    $('input[name="ObjectAccess1"]').attr('checked', true);

                // $('input[name="ObjectAccess1"]')[i].checked = true;
                } 
                if(myBooks[i].PolicyChange== 'true'){ 
                    $('input[name="PolicyChange"]').attr('checked', true);

                //  $('input[name="PolicyChange"]').checked = true;
                }
                if(myBooks[i].PolicyChange1== 'true'){ 
                    $('input[name="PolicyChange1"]').attr('checked', true);

                //  $('input[name="PolicyChange1"]').checked = true;
                }
                if(myBooks[i].Privilegeuse== 'true'){  
                    $('input[name="Privilegeuse"]').attr('checked', true);

                //  $('input[name="Privilegeuse"]').checked = true;
                }
                if(myBooks[i].Privilegeuse1== 'true'){ 
                   $('input[name="Privilegeuse1"]').attr('checked', true);

                //   $('input[name="Privilegeuse1"]').checked = true;
                }
                if(myBooks[i].SystemA== 'true'){  
                     $('input[name="SystemA"]').attr('checked', true);

                //  $('input[name="SystemA"]').checked = true;
                }
                if(myBooks[i].SystemA1== 'true'){ 
                    $('input[name="SystemA1"]').attr('checked', true);

                // $('input[name="SystemA1"]').checked = true;
                }
                 
                if(myBooks[i].DetailedTracking== 'true'){ 
                   $('input[name="DetailedTracking"]').attr('checked', true);

                // $('input[name="DetailedTracking"]').checked = true;
                }
                if(myBooks[i].DetailedTracking1== 'true'){ 
                    $('input[name="DetailedTracking1"]').attr('checked', true);

               
                }
            }
            
            var html = "<select><option value='demand'>Manual</option>";
            html += "<option value='auto'>Automatic</option>";
            html += "<option value='disabled'>Disable</option></select>";
                    
            var html1 = "<select><option value='auto'>Automatic</option>";
            html1 += "<option value='demand'>Manual</option>";
            html1 += "<option value='disabled'>Disable</option></select>";
                    
            var html2 = "<select><option value='disabled'>Disable</option>";
            html2 += "<option value='demand'>Manual</option>";
            html2 += "<option value='auto'>Automatic</option>";
                    
         if(values.length===0)
                {
                  //  alert("disable") 
                    $("#mainservices").val("disablemainservices");
                     $("#service").hide();
                }else{
                   // alert("enable")
                    $("#mainservices").val("enablemainservices");
                    $("#service").show();
                }
                
                
            for(var i=0;i<values.length;i++){
                
                var key = keys[i];
                var value = values[i];
               
               
                
                
               
                if(document.getElementById(keys[i])==null){
                    console.log(keys[i] +" is null for "+ values[i]);
             
                     
                     
                }else{
              
                    if(values[i]== 'demand'){
                        if(keys[i]){
                            document.getElementById(keys[i]).innerHTML=html;
                        } 
               
                    }
                    if(values[i]== 'auto'){
                        if(keys[i]){
                            document.getElementById(keys[i]).innerHTML=html1;
                        } 
                    }
                    if(values[i]== 'disabled'){
                        if(keys[i]){
                            document.getElementById(keys[i]).innerHTML=html2;
                        } 
                    }
                }
            } 
    
        });
   
});