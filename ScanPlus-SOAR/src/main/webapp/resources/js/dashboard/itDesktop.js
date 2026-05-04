/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

// Desktop Monitoring


$(function () {


    $.ajax({
        url:'itdesktop',
        type:'post',
        dataType:'json',
        success: function(data) {

            //alert(data)
            var html = "";
            html += "<tbody>";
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
                //alert(tone)
                
                
                html += "<tr>"
                html += "<td>" + data[i].branch + "<br><button class='btn btn-link' onclick=\"clearall('"+data[i].branch+"');\">Clear All</button></td>"
                
                //----------------------------- app details--------------------------------------
                html += "<td>"
                for(var j=0; j<data[i].messageapp.length;j++)
                {
                    html +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+app[j]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='1' scrolldelay='60'><b style='color:red'>"+app[j]+"</b></marquee><br>"
                    // code forr popup
                    var appmsg=app[j];
                    showToast(appmsg,data[i].branch,data[i].tablenameapp,srapp,data[i].toneapp);
                //startBeep(data[i].branch,data[i].tablenameapp,data[i].toneapp);
                }
                html += "</td>"
                
                //--------------------------- web details-------------------------------------
                html += "<td>"
                for(var k=0; k<data[i].messageweb.length;k++)
                {
                    html +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+web[k]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='1' scrolldelay='60'><b style='color:red'>"+web[k]+"</b></marquee><br>"
                    //code for popup web
                    var webmsg=web[k];
                    showToast(webmsg,data[i].branch,data[i].tablenameweb,srweb,data[i].toneweb);
                //startBeep(data[i].branch,data[i].tablenameweb,data[i].toneweb);
                }
                html += "</td>"

                // -----------------------cpu details------------------------------------
                html += "<td>"
                for(var l=0; l<data[i].messagecpu.length;l++)
                {
                    html +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+cpu[l]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='1' scrolldelay='60'><b style='color:red'>"+cpu[l]+"</b></marquee><br>"
                    //code for popup cpu
                    var cpumsg=cpu[l];
                    showToast(cpumsg,data[i].branch,data[i].tablenamecpu,data[i].srcpu,data[i].tonecpu);
                //startBeep(data[i].branch,data[i].tablenamecpu,data[i].tonecpu);
                }
                html += "</td>"

                //------------------------------ ram details-----------------------------
                html += "<td>"
                for(var m=0; m<data[i].messageram.length;m++)
                {
                    html +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+ram[m]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='1' scrolldelay='60'><b style='color:red'>"+ram[m]+"</b></marquee><br>"
                    //code for popup ram
                    var rammsg=ram[m];
                    showToast(rammsg,data[i].branch,data[i].tablenameram,srram,data[i].toneram);
                //startBeep(data[i].branch,data[i].tablenameram,data[i].toneram);
                }
                html += "</td>"

                //---------------------------------drive details-------------------------------
                html += "<td>"
                for(var n=0; n<data[i].messagedrive.length;n++)
                {
                    html +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+drive[n]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='1' scrolldelay='60'><b style='color:red'>"+drive[n]+"</b></marquee><br>"
                    //code for popup drive
                    var drivemsg=drive[n];
                    showToast(drivemsg,data[i].branch,data[i].tablenamedrive,srdrive,data[i].tonedrive);
                //startBeep(data[i].branch,data[i].tablenamedrive,data[i].tonedrive);
                }
                html += "</td>"
                
                //-----------------------------------int details----------------------------------
                html += "<td>"
                for(var p=0; p<data[i].messageint.length;p++)
                {
                    html +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+intstatus[p]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='1' scrolldelay='60'><b style='color:red'>"+intstatus[p]+"</b></marquee><br>"
                    //code for popup int status
                    var intmsg=intstatus[p];
                    showToast(intmsg,data[i].branch,data[i].tablenameint,srint,data[i].toneint);
                //startBeep(data[i].branch,data[i].tablenameint,data[i].toneint);
                }
                html += "</td>"
                //----------------------intstall uninstall details----------------------------
                html += "<td>"
                for(var q=0; q<data[i].messageintstall.length;q++)
                {
                    html +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+intstallstatus[q]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='1' scrolldelay='60'><b style='color:red'>"+intstallstatus[q]+"</b></marquee><br>"
                    // code for popup install
                    var installmsg=intstallstatus[q];
                    showToast(installmsg,data[i].branch,data[i].tablenameinstall,srinstall,data[i].toneinstall);
                //startBeep(data[i].branch,data[i].tablenameinstall,data[i].toneinstall);
                }
                for(var r=0; r<data[i].messageunintstall.length;r++)
                {
                    html +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+uninstallstatus[r]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='1' scrolldelay='60'><b style='color:red'>"+uninstallstatus[r]+"</b></marquee><br>"
                    //code for uninstall popup
                    var uninstallmsg=uninstallstatus[r];
                    showToast(uninstallmsg,data[i].branch,data[i].tablenameuninstall,sruninstall,data[i].toneunint);
                //startBeep(data[i].branch,data[i].tablenameuninstall,data[i].toneunint);
                }
                html += "</td>"
                
                //----------------------------------Antivirus details------------------------------------
                html += "<td>"
                for(var a=0; a<data[i].messageantstatus.length;a++)
                {
                    html +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+antstatus[a]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='1' scrolldelay='60'><b style='color:red'>"+antstatus[a]+"</b></marquee><br>"
                    // code for antivirus popup
                    var antimsg=antstatus[a];
                    showToast(antimsg,data[i].branch,data[i].tablenameanti,srantstatus,data[i].toneantistatus);
                //startBeep(data[i].branch,data[i].tablenameantstatus,data[i].toneantistatus);
                }
                html += "</td>"
                //-----------------------------------USB details--------------------------------------
                html += "<td>"
                for(var b=0; b<data[i].messageusb.length; b++)
                {
                    html +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+usb[b]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='1' scrolldelay='60'><b style='color:red'>"+usb[b]+"</b></marquee><br>"
                    // Code for usb popup
                    var usbbmsg=usb[b];
                    showToast(usbbmsg,data[i].branch,data[i].tablenameusb,srusb,data[i].toneusb);
                //startBeep(data[i].branch,data[i].tablenameusb,data[i].toneusb);
                }
                html += "</td>"
               
                tr = $("<tr></tr>");
                tr.append("<td>" + data[i].branch + "</td>");
                tr.append("<td>" + data[i].messageapp + "</td>");
                tr.append("<td></td>");
                tr.append("<td></td>");
                tr.append("<td></td>");
                tr.append("<td></td>");
                tr.append("<td></td>");
                tr.append("<td></td>");
                tr.append("<td></td>");
                tr.append("<td></td>");

                
            }
            html += "</tr>";

            
            // -------------------report section--------------------
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

            html += "<tr>"
            html += "<td>Report Section</td>"
            // app details
            html += "<td><a href='"+base_url+"/reports/ApplicationControlReport.jsp' class='small-box-footer'>Apps Report</a>"
            html += "</td>"

            html += "<td><a href='"+base_url+"/reports/WebsiteControlReport.jsp' class='small-box-footer'>Web Report</a>"
            html += "</td>"

            html += "<td><a href='"+base_url+"/reports/DeviceCPUReport.jsp' class='small-box-footer'>CPU Report</a>"
            html += "</td>"

            html += "<td><a href='"+base_url+"/reports/DeviceRAMReport.jsp' class='small-box-footer'>RAM Report</a>"
            html += "</td>"

            html += "<td><a href='"+base_url+"/reports/DeviceDriveReport.jsp' class='small-box-footer'>HDD Report</a>"
            html += "</td>"

            html += "<td><a href='"+base_url+"/reports/InternetConnectionReport.jsp' class='small-box-footer'>Internet Status Report</a>"
            html += "</td>"

            html += "<td><a href='"+base_url+"/reports/SWInventoryReport.jsp' class='small-box-footer'>Install/ Uninstall Report</a>"
            html += "</td>"

            html += "<td><a href='"+base_url+"/reports/AntiVirusReport.jsp' class='small-box-footer'>AV Report</a>"
            html += "</td>"

            html += "<td><a href='"+base_url+"/reports/USBDetailsReport.jsp' class='small-box-footer'>USB Report</a>"
            html += "</td>"

            html += "</tr>";
            html = html + "</tbody>"
            $('.itInfraTable').append(html);

            
        }


    });

    // Desktop Monitoring & Secureit Agent


    $.ajax({
        url:'deskSecureitMonitor',
        type:'post',
        dataType:'json',
        success: function(data) {

           
            var html = "";
            html += "<tbody>";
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
               
                html += "<tr>"
                html += "<td>" + data[i].branch + "<br><button class='btn btn-link' onclick=\"clearallDesktop('"+data[i].branch+"');\">Clear All</button></td>"
                // app details
                html += "<td>"
                for(var j=0; j<data[i].messagelan.length;j++)
                {
                    html +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+lan[j]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='1' scrolldelay='60'><b style='color:red'>"+lan[j]+"</b></marquee><br>"
                    var lanmsg=lan[j];
                    showToast(lanmsg,data[i].branch,data[i].tablenamelan,srlan,data[i].tonelan);
                    
                }
                html += "</td>"

                // web details
                html += "<td>"
                for(var k=0; k<data[i].messageauth.length;k++)
                {
                    html +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' data-rel='tooltip' title= '"+auth[k]+"' onMouseOver='this.stop()' onMouseOut='this.start()' scrollamount='1' scrolldelay='60'><b style='color:red'>"+auth[k]+"</b></marquee><br>"
                    var authmsg=auth[k];
                    showToast(authmsg,data[i].branch,data[i].tablenameauth,srauth,data[i].toneauth);
                    //startBeep(data[i].branch,data[i].tablenameauth);
                }
                html += "</td>"

                // app details
                html += "<td>"
                for(var l=0; l<data[i].messagelanmon.length;l++)
                {
                    html +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' onMouseOver='this.stop()' data-rel='tooltip' title= '"+lanmon[l]+"' onMouseOut='this.start()' scrollamount='1' scrolldelay='60'><b style='color:red'>"+lanmon[l]+"</b></marquee><br>"
                    var lanmonmsg=lanmon[l];
                    showToast(lanmonmsg,data[i].branch,data[i].tablenamelanmon,srlanmon,data[i].tonelanmon);
                    //startBeep(data[i].branch,data[i].tablenamelanmon);
                }
                html += "</td>"

                // web details
                html += "<td>"
                for(var m=0; m<service.length;m++)
                {
                    html +="<marquee height='100%' style='cursor:pointer' behavior='scroll' direction='left' onMouseOver='this.stop()' data-rel='tooltip' title= '"+service[m]+"' onMouseOut='this.start()' scrollamount='1' scrolldelay='60'><b style='color:red'>"+service[m]+"</b></marquee><br>"
                    var servicemsg=service[m];
                    showToast(servicemsg,data[i].branch,data[i].tablenameservice,srservice,data[i].toneservice);
                   // startBeep(data[i].branch,data[i].tablenameservice);
                }
                html += "</td>"

                html += "</tr>";

                tr = $("<tr></tr>");
                tr.append("<td>" + data[i].branch + "</td>");
                tr.append("<td>" + data[i].messageapp + "</td>");
                tr.append("<td></td>");
                tr.append("<td></td>");
                tr.append("<td></td>");
               

            }


            // -------------------report section--------------------
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

            html += "<tr>"
            html += "<td>Report Section</td>"
            // app details
            html += "<td><a href='"+base_url+"/reports/AgentStatus.jsp' class='small-box-footer'>Agent Status Report</a>"
            html += "</td>"

            html += "<td>"
            html += "</td>"

            html += "<td><a href='"+base_url+"/reports/LANReport.jsp' class='small-box-footer'>LAN Report</a>"
            html += "</td>"

            html += "<td>"
            html += "</td>"

            html += "</tr>";


            html = html + "</tbody>"
            $('.desktopTable').append(html);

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



function showToast(message,branchname,tablename,srno,tone)
{


    $.ajax({
        type: "POST",
        url: "popupaction",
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
                            closePopup(branchname,tablename,srno);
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
                    closePopup(branchname,tablename,srno);
                }
            
            }else{

            }
            startBeep(branchname,tablename,tone);
        }
    });
}

// ----------------- Close Popup-----------------

function closePopup(bname,tablename,id)
{
   
    $.ajax({
        url:'closePopup',
        type:'post',
        data: 'bname='+bname+"&tablename="+tablename+"&srno="+id,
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
