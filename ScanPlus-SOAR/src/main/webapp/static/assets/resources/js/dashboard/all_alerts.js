$(function () {
    console.log("IPDEtailsJSJSJSJSJSJ")
$('#spinner2').show();
    $.ajax({
        url:'all_alerts_particular',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipccaddress').val(),
        success: function(myBooks) {
//               console.log(myBooks)
$('#spinner2').hide();

              if(myBooks.length==0)
            {

                document.getElementById('asset_move').innerHTML="NA";
                document.getElementById('suspicious').innerHTML="NA";
                document.getElementById('battery_status').innerHTML="NA";
                document.getElementById('geotagging').innerHTML="NA";
                document.getElementById('io_status').innerHTML="NA";
                document.getElementById('screenCaptured').innerHTML="NA";
                document.getElementById('disConnected').innerHTML="NA";
                document.getElementById('badSector').innerHTML="NA";
            }else
            {
                for (var i = 0; i < myBooks.length; i++) {
                    var status = "NA";
                    
                    console.log(myBooks[i].compname)
                    document.getElementById('asset_move').innerHTML= "0 days";
                    document.getElementById('windowsEvent').innerHTML= "Monitored";
                    document.getElementById('groupPolicy').innerHTML= "Created";
                    
                    if((myBooks[i].battery_status !== null)) {
                        document.getElementById('battery_status').innerHTML=myBooks[i].battery_status;
                    }
                    else {
                        document.getElementById('battery_status').innerHTML=status;
                    }
                    
                    if((myBooks[i].suspicious !== null)) {
                        document.getElementById('suspicious').innerHTML=myBooks[i].suspicious;
                    }
                    else {
                        document.getElementById('suspicious').innerHTML=status;
                    }
                    
                    if((myBooks[i].asset_move !== null)) {
                        document.getElementById('geotagging').innerHTML=myBooks[i].asset_move;
                    }
                    else {
                        document.getElementById('geotagging').innerHTML=status;
                    }
                    
                    if((myBooks[i].io_status !== null)) {
                        document.getElementById('io_status').innerHTML=myBooks[i].io_status;
                    }
                    else {
                        document.getElementById('io_status').innerHTML=status;
                    }
                    
                    if((myBooks[i].print_status !== null)) {
                        document.getElementById('screenCaptured').innerHTML=myBooks[i].print_status;
                    }
                    else {
                        document.getElementById('screenCaptured').innerHTML=status;
                    }
                    
                    if((myBooks[i].is_connected !== null)) {
                        document.getElementById('disConnected').innerHTML=myBooks[i].is_connected;
                    }
                    else {
                        document.getElementById('disConnected').innerHTML=status;
                    }
                    
                    if((myBooks[i].bad_sector !== null)) {
                        document.getElementById('badSector').innerHTML=myBooks[i].bad_sector;
                    }
                    else {
                        document.getElementById('badSector').innerHTML=status;
                    }
                    
                    if((myBooks[i].internet_conn !== null)) {
                        document.getElementById('inter_conn').innerHTML=myBooks[i].internet_conn;
                    }
                    else {
                        document.getElementById('inter_conn').innerHTML=status;
                    }
                    
                    if((myBooks[i].ram !== null)) {
                        document.getElementById('ramExceed').innerHTML=myBooks[i].ram;
                    }
                    else {
                        document.getElementById('ramExceed').innerHTML=status;
                    }
                    
                    if((myBooks[i].ram !== null)) {
                        document.getElementById('cpuExceed').innerHTML=myBooks[i].ram;
                    }
                    else {
                        document.getElementById('cpuExceed').innerHTML=status;
                    }
                    
                    if(myBooks[i].usb !== null) {
                        document.getElementById('usbExceed').innerHTML=myBooks[i].usb;
                    }
                    else {
                        document.getElementById('usbExceed').innerHTML=status;
                    }
                    
                    if(myBooks[i].lan !== null) {
                        document.getElementById('lanMonitoring').innerHTML=myBooks[i].lan;
                    }
                    else {
                        document.getElementById('lanMonitoring').innerHTML=status;
                    }
                    
                    if(myBooks[i].ser !== null) {
                        document.getElementById('serviceMonitoring').innerHTML=myBooks[i].ser;
                    }
                    else {
                        document.getElementById('serviceMonitoring').innerHTML=status;
                    }
                    
                    if(myBooks[i].agent !== null) {
                        document.getElementById('secureITMonitoring').innerHTML=myBooks[i].agent;
                    }
                    else {
                        document.getElementById('secureITMonitoring').innerHTML=status;
                    }
                    
                    if(myBooks[i].antivirst_ststus !== null) {
                        document.getElementById('anti_status').innerHTML=myBooks[i].antivirst_ststus;
                    }
                    else {
                        document.getElementById('anti_status').innerHTML=status;
                    }                    
                     
                }
                
                if(myBooks[0].install_file_uninstall !== null) {
                    var uninstallApp = myBooks[0].install_file_uninstall;
                    if(uninstallApp.length !== 0) {
                        var uninstallApp1 = uninstallApp.substring(0,eval(uninstallApp.length)-1);
                        $("#uninstallApp").text(uninstallApp1);
                    }
                }
                else {
                    document.getElementById('uninstallApp').innerHTML=status;
                }
                
                if(myBooks[0].install_file_install !== null) {
                    var installApp = myBooks[0].install_file_install;
                    if(installApp.length !== 0) {
                        var installApp1 = installApp.substring(0,eval(installApp.length)-1);
                        $("#installApp").text(installApp1);
                    }
                }
                else {
                    document.getElementById('installApp').innerHTML=status;
                }
                
//                alert(myBooks[0].app_stop);
                if(myBooks[0].app_stop !== null) {
                    var app_stop = myBooks[0].app_stop;
                    if(app_stop.length !== 0) {
                        var app_stop1 = app_stop.substring(0,eval(app_stop.length)-1);
                        $("#app_stop").text(app_stop1);
                    }
                }
                else {
                    document.getElementById('app_stop').innerHTML=status;
                }
                
                if((myBooks[0].restricted_site !== null)) {
                    var restricted_site = myBooks[0].restricted_site;
                    if(restricted_site.length !== 0) {
                        var restricted_site1 = restricted_site.substring(0,eval(restricted_site.length)-1);
                        $("#restricted_site").text(restricted_site1);
                    }
                }
                else {
                    document.getElementById('restricted_site').innerHTML=status;
                }
                
                if((myBooks[0].exceed_drive !== null)) {
                    var exceed_drive = myBooks[0].exceed_drive;
                    if(exceed_drive.length !== 0) {
                        var exceed_drive1 = exceed_drive.substring(0,eval(exceed_drive.length)-1);
                        $("#exceed_drive").text(exceed_drive1);
                    }
                }
                else {
                    document.getElementById('exceed_drive').innerHTML=status;
                }
                

                if((myBooks[0].change_date !== null) && (myBooks[0].change_time !== null)) {
                        var change_date = myBooks[0].change_date;
                        var change_time = myBooks[0].change_time;
                        if((change_date.length !== 0) && (change_time.length !== 0)) {                        
                                $("#lastModifiedAlert").text(""+change_date+" "+change_time);
                        }
                }
                else {
                        document.getElementById('lastModifiedAlert').innerHTML=status;
                }
                
                
                
                
                
                
              
                
                
                
//                    document.getElementById('geotagging').innerHTML=myBooks[i].asset_move;
//                    document.getElementById('io_status').innerHTML= myBooks[i].io_status;
//                    document.getElementById('screenCaptured').innerHTML= myBooks[i].print_status;
//                    document.getElementById('disConnected').innerHTML= myBooks[i].is_connected;
//                    document.getElementById('badSector').innerHTML= myBooks[i].bad_sector;
//                    document.getElementById('inter_conn').innerHTML= myBooks[i].internet_conn;
//                    document.getElementById('ramExceed').innerHTML= myBooks[i].ram;
//                    document.getElementById('cpuExceed').innerHTML= myBooks[i].ram;
//                    document.getElementById('usbExceed').innerHTML= myBooks[i].usb;
//                    document.getElementById('lanMonitoring').innerHTML= myBooks[i].lan;
//                    document.getElementById('serviceMonitoring').innerHTML= myBooks[i].ser;
//                    document.getElementById('secureITMonitoring').innerHTML= myBooks[i].agent;
//                console.log(installApp);
            }
           

        }
    });
    
    
    
});