/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

// Desktop Monitoring


$(function () {


    $.ajax({
        url:'itdesktopvertical',
        type:'post',
        dataType:'json',
        success: function(data) {

           // alert(data.length)
           
            
            for (var i = 0; i < data.length; i++) {

                var app=data[i].messageapp;
                var web=data[i].messageweb;
                var cpu=data[i].messagecpu;
                var ram=data[i].messageram;
                var drive=data[i].messagedrive;
                var intstatus=data[i].messageint;
                var intstallstatus=data[i].messageintstall;
                var uninstallstatus=data[i].messageunintstall;
                var antstatus=data[i].messageantstatus;
                var usb=data[i].messageusb;
                var srapp=data[i].srapp;
                var srweb=data[i].srweb;
                var srcpu=data[i].srcpu;
                var srram=data[i].srram;
                var srdrive=data[i].srdrive;
                var srint=data[i].srint;
                var srinstall=data[i].srinstall;
                var sruninstall=data[i].sruninstall;
                var srantstatus=data[i].srantstatus;
                var srusb=data[i].srusb;
                var tone=data[i].tone;
             //   alert(data[i].messageapp.length)
                
                //----------------------------- app details--------------------------------------
                var apppp="";
                if(data[i].messageapp.length===0)
                {
                    
                }else
                {
                for(var j=0; j<data[i].messageapp.length;j++)
                {
                    apppp+="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+app[j]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='3' scrolldelay='60'><b style='color:red'>"+app[j]+"</b></marquee><br>"
                    // code forr popup
                    var appmsg=app[j];
                    
                    showToastVertical(appmsg,data[i].branchapp,data[i].tablenameapp,srapp,data[i].toneapp);
                  
                }
               
                document.getElementById('apppolicy').innerHTML=apppp;
            }
                
                //--------------------------- web details-------------------------------------

                var webbb="";
                if(data[i].messageweb.length==0)
                {
                    
                }else
                {
                for(var k=0; k<data[i].messageweb.length;k++)
                {
                    webbb+="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+web[k]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='3' scrolldelay='60'><b style='color:red'>"+web[k]+"</b></marquee><br>"
                    //code for popup web
                    var webmsg=web[k];
                    showToastVertical(webmsg,data[i].branch,data[i].tablenameweb,srweb,data[i].toneweb);
                    
                //startBeep(data[i].branch,data[i].tablenameweb,data[i].toneweb);
                }
                document.getElementById('webpolicy').innerHTML=webbb;
            }
               
                // -----------------------cpu details------------------------------------


                var cpuu="";
                if(data[i].messagecpu.length==0)
                {
                    
                }else
                {
                for(var l=0; l<data[i].messagecpu.length;l++)
                {
                    cpuu+="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+cpu[l]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='3' scrolldelay='60'><b style='color:red'>"+cpu[l]+"</b></marquee><br>"
                    //code for popup cpu
                    var cpumsg=cpu[l];
                    showToastVertical(cpumsg,data[i].branch,data[i].tablenamecpu,data[i].srcpu,data[i].tonecpu);
                    
                //startBeep(data[i].branch,data[i].tablenamecpu,data[i].tonecpu);
                }
                document.getElementById('cpupolicy').innerHTML=cpuu;
            }
                //------------------------------ ram details-----------------------------
                // alert(data[i].messageram.length)
                var rammm="";
                var cpuu="";
                if(data[i].messageram.length==0)
                {
                    
                }else
                {
                for(var m=0; m<data[i].messageram.length;m++)
                {
                    rammm+="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+ram[m]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='3' scrolldelay='60'><b style='color:red'>"+ram[m]+"</b></marquee><br>"
                    //code for popup ram
                    //alert(rammm)
                    var rammsg=ram[m];
                    showToastVertical(rammsg,data[i].branch,data[i].tablenameram,srram,data[i].toneram);
                    
                //startBeep(data[i].branch,data[i].tablenameram,data[i].toneram);
                }
                document.getElementById('rampolicy').innerHTML=rammm;
                }
                //---------------------------------drive details-------------------------------

                var drivee="";
                for(var n=0; n<data[i].messagedrive.length;n++)
                {
                    drivee+="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+drive[n]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='3' scrolldelay='60'><b style='color:red'>"+drive[n]+"</b></marquee><br>"
                    //code for popup drive
                    var drivemsg=drive[n];
                    showToastVertical(drivemsg,data[i].branch,data[i].tablenamedrive,srdrive,data[i].tonedrive);
                    
                //startBeep(data[i].branch,data[i].tablenamedrive,data[i].tonedrive);
                }
                document.getElementById('hddpolicy').innerHTML=drivee;
                //-----------------------------------int details----------------------------------

                var intstatuss="";
                for(var p=0; p<data[i].messageint.length;p++)
                {
                    intstatuss+="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+intstatus[p]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='3' scrolldelay='60'><b style='color:red'>"+intstatus[p]+"</b></marquee><br>"
                    //code for popup int status
                    var intmsg=intstatus[p];
                    showToastVertical(intmsg,data[i].branch,data[i].tablenameint,srint,data[i].toneint);
                //startBeep(data[i].branch,data[i].tablenameint,data[i].toneint);
                }
                document.getElementById('intstatus').innerHTML=intstatuss;
               
                //----------------------intstall uninstall details----------------------------

                var installuninstall="";
                for(var q=0; q<data[i].messageintstall.length;q++)
                {
                    installuninstall+="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+intstallstatus[q]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='3' scrolldelay='60'><b style='color:red'>"+intstallstatus[q]+"</b></marquee><br>"
                    // code for popup install
                    var installmsg=intstallstatus[q];
                    showToastVertical(installmsg,data[i].branch,data[i].tablenameinstall,srinstall,data[i].toneinstall);
                //startBeep(data[i].branch,data[i].tablenameinstall,data[i].toneinstall);
                }
                for(var r=0; r<data[i].messageunintstall.length;r++)
                {
                    installuninstall+="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+uninstallstatus[r]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='3' scrolldelay='60'><b style='color:red'>"+uninstallstatus[r]+"</b></marquee><br>"
                    //code for uninstall popup
                    var uninstallmsg=uninstallstatus[r];
                    showToastVertical(uninstallmsg,data[i].branch,data[i].tablenameuninstall,sruninstall,data[i].toneunint);
                    
                //startBeep(data[i].branch,data[i].tablenameuninstall,data[i].toneunint);
                }
                document.getElementById('installuninstallapp').innerHTML=installuninstall;
               
                //----------------------------------Antivirus details------------------------------------
                var antivirus="";
                for(var a=0; a<data[i].messageantstatus.length;a++)
                {
                    antivirus+="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+antstatus[a]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='3' scrolldelay='60'><b style='color:red'>"+antstatus[a]+"</b></marquee><br>"
                    // code for antivirus popup
                    var antimsg=antstatus[a];
                    showToastVertical(antimsg,data[i].branch,data[i].tablenameanti,srantstatus,data[i].toneantistatus);
                    
                //startBeep(data[i].branch,data[i].tablenameantstatus,data[i].toneantistatus);
                }
                document.getElementById('avstatus').innerHTML=antivirus;
               

                //-----------------------------------USB details--------------------------------------
                var usbbb="";
                for(var b=0; b<data[i].messageusb.length; b++)
                {
                    usbbb+="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+usb[b]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='3' scrolldelay='60'><b style='color:red'>"+usb[b]+"</b></marquee><br>"
                    // Code for usb popup
                    var usbbmsg=usb[b];
                    showToastVertical(usbbmsg,data[i].branch,data[i].tablenameusb,srusb,data[i].toneusb);
                   
                //startBeep(data[i].branch,data[i].tablenameusb,data[i].toneusb);
                }
                document.getElementById('usbpolicy').innerHTML=usbbb;
                
            }
           
        }
    });
    
    // Desktop Monitoring & Secureit Agent
    $.ajax({
        url:'deskSecureitMonitorVertical',
        type:'post',
        dataType:'json',
        success: function(data) {

           
           
            for (var i = 0; i < data.length; i++) {

                var lan=data[i].messagelan;
                var auth=data[i].messageauth;
                var lanmon=data[i].messagelanmon;
                var service=data[i].messageservice;
                var srlan=data[i].srlan;
                var srauth=data[i].srauth;
                var srlanmon=data[i].srlanmon;
                var srservice=data[i].srservice;
                var tone=data[i].tone;
               
                //                Secureit Agent Status
                var agentstatus="";
                for(var j=0; j<data[i].messagelan.length;j++)
                {
                    agentstatus +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+lan[j]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='3' scrolldelay='60'><b style='color:red'>"+lan[j]+"</b></marquee><br>"
                    var lanmsg=lan[j];
                    showToastVertical(lanmsg,data[i].branch,data[i].tablenamelan,srlan,data[i].tonelan);

                }
                document.getElementById('agentstatus').innerHTML=agentstatus;


                var unauthlogin="";

                for(var k=0; k<data[i].messageauth.length;k++)
                {
                    unauthlogin +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+auth[k]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='3' scrolldelay='60'><b style='color:red'>"+auth[k]+"</b></marquee><br>"
                    var authmsg=auth[k];
                    showToastVertical(authmsg,data[i].branch,data[i].tablenameauth,srauth,data[i].toneauth);
                //startBeep(data[i].branch,data[i].tablenameauth);
                }
                document.getElementById('unauthlogin').innerHTML=unauthlogin;


                var lannn="";
                for(var l=0; l<data[i].messagelanmon.length;l++)
                {
                    lannn +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' onMouseOver='this.stop()' data-rel='tooltip' title= '"+lanmon[l]+"' onMouseOut='this.start()' scrollamount='3' scrolldelay='60'><b style='color:red'>"+lanmon[l]+"</b></marquee><br>"
                    var lanmonmsg=lanmon[l];
                    showToastVertical(lanmonmsg,data[i].branch,data[i].tablenamelanmon,srlanmon,data[i].tonelanmon);
                //startBeep(data[i].branch,data[i].tablenamelanmon);
                }
                document.getElementById('lann').innerHTML=lannn;


                var servicemon="";
               for(var m=0; m<service.length;m++)
                {
                    servicemon +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' onMouseOver='this.stop()' data-rel='tooltip' title= '"+service[m]+"' onMouseOut='this.start()' scrollamount='3' scrolldelay='60'><b style='color:red'>"+service[m]+"</b></marquee><br>"
                    var servicemsg=service[m];
                    showToastVertical(servicemsg,data[i].branch,data[i].tablenameservice,srservice,data[i].toneservice);
                // startBeep(data[i].branch,data[i].tablenameservice);
                }
                document.getElementById('servicemonitor').innerHTML=servicemon;
            }

        }

    });

})

function clearall(branchname)
{
    
    $.ajax({
        url:'clearAll',
        type:'post',
        data: 'branchname='+branchname,
        success: function() {

            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/dashboard/ITInfraDashboard.jsp";
        //            alert(data)
        //            if(data=='success')
        //            {
        //                swal("Cleared!","Your data has been cleared.","success")
        //            }
        }

    });
}



function clearallDesktop(branchname)
{

    $.ajax({
        url:'clearAllDesktop',
        type:'post',
        data: 'branchname='+branchname,
        success: function() {

            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/dashboard/ITInfraDashboard.jsp";
        //            alert(data)
        //            if(data=='success')
        //            {
        //                swal("Cleared!","Your data has been cleared.","success")
        //            }
        }

    });
}



function showToastVertical(message,branchname,tablename,srno,tone)
{


    $.ajax({
        type: "POST",
        url: "popupactionvertical",
        data: "&tablename="+ tablename +"&message="+ message+"&branchname="+ branchname,
        success: function(html){
           
            var temp=(html.toString()).split(",")
            var aa=temp[0].trim();
            var bb=temp[1].trim();
           
            var a=message;
            var b=branchname;

            
            if(aa =="true")
            {
                
                if(bb =="Manual")
                {
                    $().toastmessage('showToast', {
                        text: a,
                        sticky: true,
                        position: 'top-right',
                        type: 'success',
                        closeText: 'Close',
                        close: function () {
                            //console.log("toast is closed@@@@@@@@@@...");
                            closePopupVertical(tablename);
                        }
                    });

                }
                else if(bb =="Automatic")
                {
                    
                    var close_time=10000;
                    $.ajax({
                        type: "POST",
                        url: "getPopuptime",
                        dataType:'json',
                        data: "dvc_type="+ tablename,
                        success: function(data){
                          
                            for(var i=0;i< data.length;i++)
                            {
                                close_time=data[i].timemilisecond;
                                    
                            }
                            

                            $().toastmessage('showToast', {

                                tapToDismiss: true,
                                toastClass: 'toast',
                                containerId: 'toast-container',
                                debug: false,
                                text:  a,
                                stayTime: close_time,
                                iconClass: 'toast-info',
                                positionClass: 'toast-top-right',
                                titleClass: 'toast-title',
                                messageClass: 'toast-message'
                            });
                        }
                        
                    });
                    closePopupVertical(9,tablename,srno);
                }
            
            }else{

            }
            startBeep(branchname,tablename,tone);
        }
    });
}

// ----------------- Close Popup-----------------

function closePopupVertical(tablename)
{
   
    $.ajax({
        url:'closePopupVertical',
        type:'post',
        data: 'tablename='+tablename,
        success: function(data) {

        //            alert(data)
        //            var l = window.location;
        //            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
        //            window.location.href =base_url+"/dashboard/ITInfraDashboard.jsp";
        //

        }
    });
}



// ----------------- Start Beep -----------------

function startBeep(bname,tablename,tone)
{
   
    $.ajax({
        url:'startBeep',
        type:'post',
        data: 'bname='+bname+"&tablename="+tablename,
        success: function(html) {

            var temp=(html.toString()).split(",")

            var beep=temp[0].trim();
            
            if(beep =="Yes")
            {
                //alert("check")
                //checkBeepPattern(tablename,tone);
                $.ajax({
                    url:'checkBeepPattern',
                    type:'post',
                    data: 'tablename='+tablename,
                    success: function(html) {
                        var temp=(html.toString()).split(",")
                        var code=temp[0].trim();
                        //alert(code)
                        for(var i=1;i<=code;i++)
                        {
                            //alert(i)
                            //                            beepPlay(tone);
                            //
                            //
                            
                            var player=" ";
                            player= getPlayer("audio1");
                            player.play(tone);
                        //alert("Beep play")
                        }
                    }
                });
               
            }
            else
            {
       
        }

        }
    });
}


function getPlayer(tone) {

    var obj = document.getElementById(tone);


    //alert("shital"+obj.childNodes.length);
    for(var i=0; i<obj.childNodes.length; i++) {
        var child = " ";
        child= obj.childNodes[i];
        
        if (child.tagName == "EMBED")
           
            return child;
    }
}
//function beepStop()
//{
//    var player=getPlayer("audio1");
//    player.beepStop();
//}
