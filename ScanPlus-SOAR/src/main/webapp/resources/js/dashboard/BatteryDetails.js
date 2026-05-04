 window.onload=function(){   
    //alert("IPDEtailsJSJSJSJSJSJ")

    $.ajax({
        url:'batteryInfo',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {
               //alert("myBooks"+myBooks)

            if(myBooks.length==0)
            {

                document.getElementById('ipp').innerHTML="NA";
                document.getElementById('bname').innerHTML="NA";
                document.getElementById('recharetime').innerHTML="NA";
                document.getElementById('per').innerHTML="NA";
                document.getElementById('charging').innerHTML="NA";
                document.getElementById('bstatus').innerHTML="NA";
                document.getElementById('chargeremain').innerHTML="NA";
//                document.getElementById('label1').innerHTML= "NA";
                
            }else
            {
                for (var i = 0; i < myBooks.length; i++) {
                    console.log(myBooks[i].compname)
                    document.getElementById('ipp').innerHTML=myBooks[i].ipp;
                    document.getElementById('bname').innerHTML= myBooks[i].bname;
                    document.getElementById('recharetime').innerHTML= myBooks[i].recharetime;
                    document.getElementById('per').innerHTML=myBooks[i].per;
                    document.getElementById('charging').innerHTML=myBooks[i].charging;
                    document.getElementById('bstatus').innerHTML= myBooks[i].bstatus;
                    document.getElementById('chargeremain').innerHTML= myBooks[i].chargeremain;
                    document.getElementById('label1').innerHTML= ""+myBooks[i].disTime;
                    
//                    alert("myBooks[i].disTime"+myBooks[i].disTime);
               
                }
            }
           

        }
    });
    
    
    
    
    
    
};
