function timedRefresh(timeoutPeriod) {
    setTimeout("location.reload(true)", timeoutPeriod);
}

window.onload = function() {

    timedRefresh(60000);

    unused();
    suspicious();
    battery();
    event_monitor();
    harddisk();
    asset_track();
    processIO();
    screen_capture();
    GroupPolicy();
    excDrive();
    installApp();
    uninstapp();
    antStatus();
    antNotStatus();
    intCon();
    restApp();
    restWeb();
    excRam();
    excCPU();
    exterusb();
    deskmonit();
    servMon();
    lanMoni();
    nwutil();
    discon_devices();
    BlackAppPolicy();
}

$(function restApp() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_up').hide();
    $.ajax({
        url: 'restApp',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#restApploading').hide();
            $('#restApp').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
            })
                    .on('loaded.jstree', function() {
                        $('#restApp').jstree('open_all');
                    })

                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.text);

                        //  var url = $node.find('a').attr('href');
                        //var ip_address = data.node.text.toString();
                        var ip_address = data.node.text.toString();
                        console.log("IP ADD TREE=" + ip_address);
                        //alert("cdchjdschds"+ip_address);

                        if (ip_address.indexOf(".") !== -1) {
                            //  document.getElementById('mlblName').innerHTML = ip_address;
                            // alert(ip_address)
                            document.getElementById('mlblName2').innerHTML = ip_address;
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getrestrictapp.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split("^")
//                            alert(temp)
                                    document.getElementById('mapp').innerHTML = $.trim(temp[0]);
                                    document.getElementById('mbranch').innerHTML = $.trim(temp[1]);
                                    // document.getElementById('mpktloss_bar').innerHTML = $.trim(temp[1]);
                                    document.getElementById('mlblName').innerHTML = temp[2];
                                    document.getElementById('mlblName1').innerHTML = $.trim(temp[2]);
                                }
                            });
                            $('#custom_image_content_up')
                                    .css('position', 'absolute')
                                    //.css('top', $node.position().top + 20) // Add about 20 to ensure the div is not hovered when we re-position it.
                                    // .css('left', $node.position().left)
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_up').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        var i, j, r = [];
                        for (i = 0, j = data.selected.length; i < j; i++) {
                            r.push(data.instance.get_node(data.selected[i]).id);
                        }

                        var data = r.join(', '),
                                substring = "$";
                        console.log("IP ADRESS=" + r);

                        if (data.indexOf(substring) !== -1) {


                            //var devicetype=data.substring(data.indexOf("$")+1);

                            var ip = data.substring(data.indexOf("$") + 1);
                            //alert(devicetype+" @@@@@@@@@ "+ip)

                            var jspcall3 = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                            window.location.href = jspcall3;


                        }

//                var data =  r.join(', ') ,
//                substring = ".";
//                  console.log("data123 "+data);
//                if(data.indexOf(substring)!==-1){
//                    data = data.substring(data.indexOf("T")+17, data.lastIndexOf("?"));
//                    console.log("data 234 "+data);
//                    var jspcall = "dashboard/IPDetailsPage.jsp?ip_address="+data;
//                    window.location.href = jspcall;
//                }
//
//                else {
//            }
                    });
        }

    });
});

// -------------------------------------- Restricted Website -----------------------------------------

$(function restWeb() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_down').hide();
    $.ajax({
        url: 'restWeb',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#restWebloading').hide();
            $('#restWeb').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuWeb
                }
            })
                    .on('loaded.jstree', function() {
                        $('#restWeb').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        var $node = $("#" + data.node.text);
                        //  var url = $node.find('a').attr('href');
                        var ip_address = data.node.text.toString();
                        // alert(ip_address)
                        if (ip_address.indexOf(".") !== -1) {
                            //  document.getElementById('nlblName').innerHTML = ip_address;
                            document.getElementById('weblblName2').innerHTML = ip_address;
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getrestrictwebsite.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split("^")
                                    document.getElementById('webapp').innerHTML = $.trim(temp[0]);
                                    document.getElementById('webbranch').innerHTML = $.trim(temp[1]);
                                    //  document.getElementById('npktloss_bar').innerHTML = $.trim(temp[1]);
                                    document.getElementById('weblblName').innerHTML = $.trim(temp[2]);
                                    document.getElementById('weblblName1').innerHTML = $.trim(temp[2]);
                                }
                            });
                            $('#custom_image_content_down')
                                    .css('position', 'absolute')
                                    //.css('top', $node.position().top + 20) // Add about 20 to ensure the div is not hovered when we re-position it.
                                    //.css('left', $node.position().left)
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_down').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }

                            var data = r.join(', ');
                            substring = "$";
                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                        }


                    });
        }

    });
});

//------------------------------- Exceed Drives -------------------------------------

$(function excDrive() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_east').hide();
    $.ajax({
        url: 'excDrive',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#excDriveloading').hide();
            $('#excDrive').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuExdDrive
                }
            })
                    .on('loaded.jstree', function() {
                        $('#excDrive').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        var $node = $("#" + data.node.text);
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            document.getElementById('driveslblName2').innerHTML = ip_address;
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getexceeddrive.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split("^")
                                    document.getElementById('drivesapp').innerHTML = $.trim(temp[0]);
                                    document.getElementById('drivesbranch').innerHTML = $.trim(temp[1]);
                                    // document.getElementById('npktloss_bar').innerHTML = $.trim(temp[1]);
                                    document.getElementById('driveslblName').innerHTML = $.trim(temp[2]);
                                    document.getElementById('driveslblName1').innerHTML = $.trim(temp[2]);
                                }
                            });
                            $('#custom_image_content_east')
                                    .css('position', 'absolute')
                                    //.css('top', $node.position().top + 20) // Add about 20 to ensure the div is not hovered when we re-position it.
                                    //.css('left', $node.position().left)
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_east').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }

                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);

                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                        }

                    });
        }

    });
});

//--------------------------------- Exceed Ram-----------------------

$(function excRam() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_eastram').hide();
    $.ajax({
        url: 'excRam',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#excRamloading').hide();
            $('#excRam').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuRam
                }
            })
                    .on('loaded.jstree', function() {
                        $('#excRam').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {

                        var $node = $("#" + data.node.text);
                        //  var url = $node.find('a').attr('href');
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            //  document.getElementById('mlblName').innerHTML = ip_address;
                            document.getElementById('ramlblName2').innerHTML = ip_address;
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getexceedram.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split("^")
                                    document.getElementById('rambranch').innerHTML = $.trim(temp[0]);
                                    document.getElementById('ramlblName').innerHTML = $.trim(temp[1]);
                                    document.getElementById('ramlblName1').innerHTML = $.trim(temp[1]);
                                }
                            });
                            $('#custom_image_content_eastram')
                                    .css('position', 'absolute')
                                    //css('top', $node.position().top - 20) // Add about 20 to ensure the div is not hovered when we re-position it.
                                    //.css('left', $node.position().left)
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_eastram').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                        }
                    });
        }

    });
});

//---------------------------------------- Exceed CPU ----------------------------------

$(function excCPU() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_westcpu').hide();
    $.ajax({
        url: 'excCPU',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#excCPUloading').hide();
            $('#excCPU').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuCPU
                }
            })
                    .on('loaded.jstree', function() {
                        $('#excCPU').jstree('open_all');
                    })

                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.text);
                        //  var url = $node.find('a').attr('href');
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            //    document.getElementById('mlblName').innerHTML = ip_address;
                            document.getElementById('cpulblName2').innerHTML = ip_address;
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getexceedcpu.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split("^")
                                    document.getElementById('cpubranch').innerHTML = $.trim(temp[0]);
                                    document.getElementById('cpulblName').innerHTML = $.trim(temp[1]);
                                    // document.getElementById('mpktloss_bar').innerHTML = $.trim(temp[1]);
                                    document.getElementById('cpulblName1').innerHTML = $.trim(temp[1]);
                                }
                            });
                            $('#custom_image_content_westcpu')
                                    .css('position', 'absolute')
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_westcpu').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);

                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                        }
                    });
        }

    });
});

//---------------------------------- Internet Connectivity ------------------------------------

$(function intCon() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_westinternet').hide();
    $.ajax({
        url: 'intCon',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#intConloading').hide();
            $('#intCon').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuInternet
                }
            })
                    .on('loaded.jstree', function() {
                        $('#intCon').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.text);
                        //  var url = $node.find('a').attr('href');
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            //   document.getElementById('nlblName').innerHTML = ip_address;
                            document.getElementById('internetlblName2').innerHTML = ip_address;
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getinternet.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split("^")
                                    document.getElementById('internetbranch').innerHTML = $.trim(temp[0]);
                                    document.getElementById('internetlblName').innerHTML = $.trim(temp[1]);
                                    // document.getElementById('npktloss_bar').innerHTML = $.trim(temp[1]);
                                    document.getElementById('internetlblName1').innerHTML = $.trim(temp[1]);
                                }
                            });
                            $('#custom_image_content_westinternet')
                                    .css('position', 'absolute')
                                    //.css('top', $node.position().top + 20) // Add about 20 to ensure the div is not hovered when we re-position it.
                                    //.css('left', $node.position().left)
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_westinternet').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);

                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                        }

                    });
        }

    });
});

//---------------------- Install Applications------------------------------------

$(function installApp() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_install').hide();
    $.ajax({
        url: 'installapp',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#installApploading').hide();
            $('#installApp').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuInstall
                }
            })
                    .on('loaded.jstree', function() {
                        $('#installApp').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.text);
                        //  var url = $node.find('a').attr('href');
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            //  document.getElementById('nlblName').innerHTML = ip_address;
                            document.getElementById('installlblName2').innerHTML = ip_address;
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getinstall.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split("^")
                                    document.getElementById('installapp').innerHTML = $.trim(temp[0]);
                                    document.getElementById('installbranch').innerHTML = $.trim(temp[1]);
                                    // document.getElementById('npktloss_bar').innerHTML = $.trim(temp[1]);
                                    document.getElementById('installlblName').innerHTML = $.trim(temp[2]);
                                    document.getElementById('installlblName1').innerHTML = $.trim(temp[2]);
                                }
                            });
                            $('#custom_image_content_install')
                                    .css('position', 'absolute')
                                    //.css('top', $node.position().top + 20) // Add about 20 to ensure the div is not hovered when we re-position it.
                                    //.css('left', $node.position().left)
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_install').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);

                            if (data.indexOf(substring) !== -1) {


                                //var devicetype=data.substring(data.indexOf("$")+1);

                                var ip = data.substring(data.indexOf("$") + 1);
                                //alert(devicetype+" @@@@@@@@@ "+ip)

                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;


                            }
                        }


//                var data =  r.join(', ') ,
//                substring = ".";
//                //  console.log();
//                if(data.indexOf(substring)!==-1){
//                    data = data.substring(data.indexOf("T")+17, data.lastIndexOf("?"));
//                    var jspcall = "dashboard/IPDetailsPage.jsp?ip_address="+data;
//                    window.location.href = jspcall;
//                }
//
//                else {
//            }
                    });
        }

    });
});

//----------------------------------Uninstall Applications-------------------------------

$(function uninstapp() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_uninstall').hide();
    $.ajax({
        url: 'uninstallApp',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#uninstapploading').hide();
            $('#uninstapp').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuUnInstall
                }
            })
                    .on('loaded.jstree', function() {
                        $('#uninstapp').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.text);
                        //  var url = $node.find('a').attr('href');
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            //  document.getElementById('nlblName').innerHTML = ip_address;
                            document.getElementById('uninstalllblName2').innerHTML = ip_address;
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getuninstall.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split("^")
                                    document.getElementById('uninstallapp').innerHTML = $.trim(temp[0]);
                                    document.getElementById('uninstallbranch').innerHTML = $.trim(temp[1]);
                                    // document.getElementById('npktloss_bar').innerHTML = $.trim(temp[1]);
                                    document.getElementById('uninstalllblName').innerHTML = $.trim(temp[2]);
                                    document.getElementById('uninstalllblName1').innerHTML = $.trim(temp[2]);
                                }
                            });
                            $('#custom_image_content_uninstall')
                                    .css('position', 'absolute')
                                    //.css('top', $node.position().top + 20) // Add about 20 to ensure the div is not hovered when we re-position it.
                                    //.css('left', $node.position().left)
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_uninstall').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                        }

                    });
        }

    });
});

//------------------------------------ Antivirus Updated -------------------------

$(function antStatus() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_antivirus').hide();
    $.ajax({
        url: 'antStatus',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#antStatusloading').hide();
            $('#antStatus').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuAntUpdate
                }
            })
                    .on('loaded.jstree', function() {
                        $('#antStatus').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.text);
                        //  var url = $node.find('a').attr('href');
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            //  document.getElementById('nlblName').innerHTML = ip_address;
                            document.getElementById('antiviruslblName2').innerHTML = ip_address;
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getantivirus.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split("^")
                                    document.getElementById('antivirusbranch').innerHTML = $.trim(temp[0]);
                                    document.getElementById('antiviruslblName').innerHTML = $.trim(temp[1]);
                                    document.getElementById('antiviruslblName1').innerHTML = $.trim(temp[1]);
                                }
                            });
                            $('#custom_image_content_antivirus')
                                    .css('position', 'absolute')
                                    //  .css('top', $node.position().top + 20) // Add about 20 to ensure the div is not hovered when we re-position it.
                                    //.css('left', $node.position().left)
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_antivirus').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                        }
                    });
        }

    });
});

//----------------------------- Antivirus NotUpdated Status --------------------------

$(function antNotStatus() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_antivirusnot').hide();
    $.ajax({
        url: 'antStatusUpdate',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#antNotStatusloading').hide();
            $('#antNotStatus').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuAntNotUpdate
                }
            })
                    .on('loaded.jstree', function() {
                        $('#antNotStatus').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.text);
                        var idData = data.node.id.split("$");
                        //  var url = $node.find('a').attr('href');
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            //  document.getElementById('nlblName').innerHTML = ip_address;
//                            document.getElementById('antivirusnotlblName2').innerHTML = ip_address;
                            document.getElementById('antiviruslblName111').innerHTML = idData[1];
                            document.getElementById('antivirusbranch1').innerHTML = data.node.parent;
                            document.getElementById('antiviruslblName11').innerHTML = idData[1];
                            document.getElementById('antiviruslblName21').innerHTML = ip_address;

                            $('#custom_image_content_antivirusnot')
                                    .css('position', 'absolute')
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_antivirusnot').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);

                            if (data.indexOf(substring) !== -1) {


                                //var devicetype=data.substring(data.indexOf("$")+1);

                                var ip = data.substring(data.indexOf("$") + 1);
                                //alert(devicetype+" @@@@@@@@@ "+ip)

                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;


                            }
                        }

//                var data =  r.join(', ') ,
//                substring = ".";
//                //  console.log();
//                if(data.indexOf(substring)!==-1){
//                    data = data.substring(data.indexOf("T")+17, data.lastIndexOf("?"));
//                    var jspcall = "dashboard/IPDetailsPage.jsp?ip_address="+data;
//                    window.location.href = jspcall;
//                }
//
//                else {
//            }
                    });
        }

    });
});

// --------------------------------- External USB --------------------------------

$(function exterusb() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_usb').hide();
    $.ajax({
        url: 'externalUSB',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#exterusbloading').hide();
            $('#exterusb').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuUSB
                }
            })
                    .on('loaded.jstree', function() {
                        $('#exterusb').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.text);

                        var ip_address = data.node.text.toString();

                        var ip_address1 = data.node.id;

                        var temp2 = new Array();
                        temp2 = ip_address1.toString().split("$");
                        var ip2 = "";
                        var branch1 = "";
                        var pc = "";
                        ip2 = $.trim(temp2[0]);
                        branch1 = $.trim(temp2[1]);
                        pc = $.trim(temp2[2]);
                        var temp1 = new Array();
                        temp1 = ip_address.toString().split("$");
                        var ip = "";
                        var branch = "";
                        ip = $.trim(temp1[1]);
                        branch = $.trim(temp1[0]);
                        if (ip_address.indexOf(".") !== -1) {
                            //   document.getElementById('mlblName').innerHTML = ip_address;
                            document.getElementById('usblblName2').innerHTML = ip2;
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getusbattach.jsp",
                                data: "r_ip=" + ip2 + "&branch=" + branch1,
                                success: function(html) {
                                    temp = html.toString().split("^")
                                    document.getElementById('usbbranch').innerHTML = branch1;
                                    document.getElementById('usblblName').innerHTML = pc;
                                    // document.getElementById('mpktloss_bar').innerHTML = $.trim(temp[1]);
                                    document.getElementById('usblblName1').innerHTML = pc;
                                }
                            });
                            $('#custom_image_content_usb')
                                    .css('position', 'absolute')
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_usb').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);

                            if (data.indexOf(substring) !== -1) {


                                //var devicetype=data.substring(data.indexOf("$")+1);

                                var ip = data.substring(data.indexOf("$") + 1);
                                //alert(devicetype+" @@@@@@@@@ "+ip)

                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;


                            }
                        }
                    });
        }

    });
});

// ------------------------- Desktop & Security Agent Monitoring ---------------------

$(function deskmonit() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_desktop').hide();
    $.ajax({
        url: 'desktopMonitoring',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#deskmonitloading').hide();
            $('#deskmonit').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuSecureIT
                }
            })
                    .on('loaded.jstree', function() {
                        $('#deskmonit').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.text);
                        //  var url = $node.find('a').attr('href');
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            //   document.getElementById('nlblName').innerHTML = ip_address;
                            document.getElementById('desktoplblName2').innerHTML = ip_address;
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getdesktop.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {

                                    temp = html.toString().split("^")
//                            alert(temp)
                                    document.getElementById('desktopbranch').innerHTML = $.trim(temp[0]);
                                    document.getElementById('desktoplblName').innerHTML = $.trim(temp[1]);
                                    //  document.getElementById('npktloss_bar').innerHTML = $.trim(temp[1]);
                                    document.getElementById('desktoplblName1').innerHTML = $.trim(temp[1]);
                                }
                            });
                            $('#custom_image_content_desktop')
                                    .css('position', 'absolute')
                                    //.css('top', $node.position().top + 20) // Add about 20 to ensure the div is not hovered when we re-position it.
                                    //.css('left', $node.position().left)
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_desktop').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);

                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                        }

                    });
        }

    });
});

//------------------------- Service Monitoring -------------------------

$(function servMon() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_service').hide();
    $.ajax({
        url: 'serviceMon',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#servMonloading').hide();
            $('#servMon').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuService
                }
            })
                    .on('loaded.jstree', function() {
                        $('#servMon').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.text);
                        //  var url = $node.find('a').attr('href');
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            //    document.getElementById('nlblName').innerHTML = ip_address;
                            document.getElementById('servicelblName2').innerHTML = ip_address;
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getservice.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split("^")
                                    document.getElementById('serviceapp').innerHTML = $.trim(temp[0]);
                                    document.getElementById('servicebranch').innerHTML = $.trim(temp[1]);
                                    document.getElementById('servicelblName').innerHTML = $.trim(temp[2]);
                                    document.getElementById('servicelblName1').innerHTML = $.trim(temp[2]);
                                }
                            });
                            $('#custom_image_content_service')
                                    .css('position', 'absolute')
                                    //.css('top', $node.position().top + 20) // Add about 20 to ensure the div is not hovered when we re-position it.
                                    //.css('left', $node.position().left)
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_service').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);

                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                        }

                    });
        }

    });
});

//----------------------------------- LAN Monitoring -----------------------------

$(function lanMoni() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_lan').hide();
    $.ajax({
        url: 'lanMonitorrr',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#lanMoniloading').hide();
            $('#lanMoni').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuLAN
                }
            })
                    .on('loaded.jstree', function() {
                        $('#lanMoni').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.text);
                        //  var url = $node.find('a').attr('href');
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            //  document.getElementById('mlblName').innerHTML = ip_address;
                            document.getElementById('lanlblName2').innerHTML = ip_address;
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getlanmonitor.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split("^")
                                    document.getElementById('lanbranch').innerHTML = $.trim(temp[0]);
                                    document.getElementById('lanlblName').innerHTML = $.trim(temp[1]);
                                    //  document.getElementById('mpktloss_bar').innerHTML = $.trim(temp[1]);
                                    document.getElementById('lanlblName1').innerHTML = $.trim(temp[1]);
                                }
                            });
                            $('#custom_image_content_lan')
                                    .css('position', 'absolute')
                                    //.css('top', $node.position().top + 20) // Add about 20 to ensure the div is not hovered when we re-position it.
                                    //.css('left', $node.position().left)
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_lan').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);

                            if (data.indexOf(substring) !== -1) {


                                //var devicetype=data.substring(data.indexOf("$")+1);

                                var ip = data.substring(data.indexOf("$") + 1);
                                //alert(devicetype+" @@@@@@@@@ "+ip)

                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;


                            }

                        }

                    });
        }

    });
});

//----------------------------------- Unused Asset Monitoring -----------------------------

function unused() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_unused_machine').hide();
    $.ajax({
        url: 'unusedasset',
        type: 'post',
        dataType: 'json',
        success: function(data) {

            $('#unusedsummaryloading').hide();
            $('#unusedsummary').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                }, "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuOneTimeUnused
                }
            })
                    .on('loaded.jstree', function() {
                        $('#unusedsummary').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        var $node = $("#" + data.node.text);
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getUnusedSystem.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split(",");
                                    document.getElementById('Unusedcount').innerHTML = temp[0];
                                    document.getElementById('unusedIp').innerHTML = ip_address;
                                    document.getElementById('unusedBranch').innerHTML = temp[2] + " of " + temp[1];
                                }
                            });
                            $('#custom_image_unused_machine')
                                    .css('position', 'absolute')
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_unused_machine').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);

                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);

                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;


                            }
                        }

//                var data =  r.join(', ') ,
//                substring = ".";
//                //  console.log();
//                if(data.indexOf(substring)!==-1){
//                    data = data.substring(data.indexOf("T")+17, data.lastIndexOf("?"));
//                    var jspcall = "dashboard/IPDetailsPage.jsp?ip_address="+data;
//                    window.location.href = jspcall;
//                }
//
//                else {
//            }
                    });
        }

    });
}
;

//----------------------------------- Suspicious User Monitoring -----------------------------

function suspicious() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_Suspicious').hide();
    $.ajax({
        url: 'SuspiciousUser',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#SuspiciousUserloading').hide();
            $('#SuspiciousUser').jstree({
                "core": {
                    'data': data
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "default": {
                    "valid_children": ["default", "file"]
                },
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuOneTime
                }
            })

                    .on('loaded.jstree', function() {
                        $('#SuspiciousUser').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.text);
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getSuspiciousUser.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    var temp = html;
                                    var temp1 = temp.split(",");

                                    document.getElementById('Suspiciousbranch').innerHTML = temp1[2] + " of " + temp1[1];
                                    document.getElementById('SuspiciousIP').innerHTML = temp1[0];
                                    document.getElementById('susUser1').innerHTML = temp1[4];
                                    document.getElementById('susUser2').innerHTML = temp1[3];

                                }
                            });
                            $('#custom_image_content_Suspicious')
                                    .css('position', 'absolute')
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_Suspicious').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);

                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                        }




//                var data =  r.join(', ') ,
//                substring = ".";
//                //  console.log();
//                if(data.indexOf(substring)!==-1){
//                    data = data.substring(data.indexOf("T")+17, data.lastIndexOf("?"));
//                    var jspcall = "dashboard/IPDetailsPage.jsp?ip_address="+data;
//                    window.location.href = jspcall;
//                }
//
//                else {
//            }
                    });


        }

    });
}
;


//----------------------------------- Battery User Monitoring -----------------------------

function battery() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_Battery').hide();
    $.ajax({
        url: 'BatteryUserTree',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#BatteryUserloading').hide();
            $('#BatteryUser').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuOneTimeBattery
                }
            })
                    .on('loaded.jstree', function() {
                        $('#BatteryUser').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        var $node = $("#" + data.node.text);
                        var ip_address = data.node.text.toString();
//                        alert(ip_address)
                        if (ip_address.indexOf(".") !== -1) {
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getbatterydetails.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    var temp = html;
                                    var temp1 = temp.split(",");
                                    document.getElementById('BatteryBranch').innerHTML = temp1[2] + " of " + temp1[1];
                                    document.getElementById('BatteryIP').innerHTML = temp1[0];
                                    document.getElementById('BatteryPer').innerHTML = temp1[4];
                                    document.getElementById('BatteryS').innerHTML = temp1[7];
                                    document.getElementById('BatteryHealth').innerHTML = temp1[3] + " (" + temp1[5] + "%)";
                                    document.getElementById('BatteryAvail').innerHTML = temp1[6];
//                                    document.getElementById('ChargeS').innerHTML = temp1[4];

                                }
                            });
                            $('#custom_image_content_Battery')
                                    .css('position', 'absolute')
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_Battery').hide();
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);
                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                        }

                    });
        }

    });
}
;

//----------------------------------- Event Monitoring Monitoring -----------------------------

function event_monitor() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_eventuser').hide();
    $.ajax({
        url: 'windowsEventtree',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#EventUserloading').hide();
            $('#EventUser').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuWindEvent
                }
            })
                    .on('loaded.jstree', function() {
                        $('#EventUser').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        var $node = $("#" + data.node.text);
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/windowsEvent.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split(",");
                                    document.getElementById('windoBranch').innerHTML = temp[1] + " of" + temp[2];
                                    document.getElementById('application').innerHTML = temp[3]
                                    document.getElementById('security').innerHTML = temp[4]
                                    document.getElementById('system1').innerHTML = temp[6]
                                    document.getElementById('setup').innerHTML = temp[5]
                                    document.getElementById('ipEvent').innerHTML = temp[0];

                                }
                            });
                            $('#custom_image_content_eventuser')
                                    .css('position', 'absolute')
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_eventuser').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);

                            if (data.indexOf(substring) !== -1) {

                                var ip = data.substring(data.indexOf("$") + 1);
                                //alert(devicetype+" @@@@@@@@@ "+ip)

                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;


                            }
                        }

                    });
        }

    });
}
;

//----------------------------------- Asset Move Monitoring -----------------------------

$(function asset_track() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_Moved_asset').hide();
    $.ajax({
        url: 'AssetTree',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#AssetMoveloading').hide();
            $('#AssetMove').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
            })
                    .on('loaded.jstree', function() {
                        $('#AssetMove').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        var $node = $("#" + data.node.text);
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getAssetMoved.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split(",");
                                    document.getElementById('movedBranch').innerHTML = temp[1] + " of " + temp[2];
                                    document.getElementById('movedIP').innerHTML = temp[0];

                                }
                            });
                            $('#custom_image_content_Moved_asset')
                                    .css('position', 'absolute')
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_Moved_asset').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        var i, j, r = [];
                        for (i = 0, j = data.selected.length; i < j; i++) {
                            r.push(data.instance.get_node(data.selected[i]).id);
                        }
                        var data = r.join(', ');
                        substring = "$";
                        console.log("IP ADRESS=" + r);

                        if (data.indexOf(substring) !== -1) {


                            //var devicetype=data.substring(data.indexOf("$")+1);

                            var ip = data.substring(data.indexOf("$") + 1);
                            //alert(devicetype+" @@@@@@@@@ "+ip)

                            var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                            window.location.href = jspcall;


                        }
//                var data =  r.join(', ') ,
//                substring = ".";
//                //  console.log();
//                if(data.indexOf(substring)!==-1){
//                    data = data.substring(data.indexOf("T")+17, data.lastIndexOf("?"));
//                    var jspcall = "dashboard/IPDetailsPage.jsp?ip_address="+data;
//                    window.location.href = jspcall;
//                }
//
//                else {
//            }
                    });
        }

    });
});

//----------------------------------- ScreenCaptureLoading Monitoring -----------------------------

$(function processIO() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_processIO').hide();
    $.ajax({
        url: 'ProcessIOTree',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#ProcessIOLoading').hide();
            $('#ProcessIO').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuIO
                }
            })
                    .on('loaded.jstree', function() {
                        $('#ProcessIO').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.text);
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getProcessDetails.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    var temp = html;
                                    var temp1 = temp.split(",");
                                    document.getElementById('procesBranch').innerHTML = temp1[1] + " of " + temp1[2];
                                    document.getElementById('ioread').innerHTML = temp1[3];
                                    document.getElementById('iowrite').innerHTML = temp1[4];
                                    document.getElementById('iostatus').innerHTML = temp1[5];
                                }
                            });
                            $('#custom_image_content_processIO')
                                    .css('position', 'absolute')
                                    // .css('top', $node.position().top + 20) // Add about 20 to ensure the div is not hovered when we re-position it.
                                    //.css('left', $node.position().left)
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_processIO').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);

                            if (data.indexOf(substring) !== -1) {


                                //var devicetype=data.substring(data.indexOf("$")+1);

                                var ip = data.substring(data.indexOf("$") + 1);
                                //alert(devicetype+" @@@@@@@@@ "+ip)

                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;


                            }
                        }

                    });
        }

    });
});

//----------------------------------- ScreenCaptureLoading Monitoring -----------------------------

$(function screen_capture() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_print').hide();
    $.ajax({
        url: 'printScreen',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#ScreenCaptureLoading').hide();
            $('#ScreenCapture').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuPrintScreen
                }
            })
                    .on('loaded.jstree', function() {
                        $('#ScreenCapture').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
//                        alert(data.node.id )
                        var pc_name = data.node.id.split("$");
                        var $node = $("#" + data.node.text);
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            document.getElementById('printIp').innerHTML = ip_address;
                            var temp = new Array()
                            document.getElementById('printBranch').innerHTML = pc_name[1] + " of " + data.node.parent;
                            $('#custom_image_content_print')
                                    .css('position', 'absolute')
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_print').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);
                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                        }

                    });
        }

    });
});

//----------------------------------- GroupPolicyLoading Monitoring -----------------------------

$(function GroupPolicy() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_groupPolicy').hide();
    $.ajax({
        url: 'whiteAppsTree111',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#GroupPolicyLoading').hide();
            $('#GroupPolicy1').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuBlackApp
                }
            })
                    .on('loaded.jstree', function() {
                        $('#GroupPolicy1').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        var $node = $("#" + data.node.text);
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getrestrictapp.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {

                                    temp = html.toString().split("@");
//                                    alert(temp)
                                    document.getElementById('gPolicyBranch').innerHTML = temp[2] + " of " + temp[1];
                                    document.getElementById('gPolicyIP').innerHTML = temp[3];
                                }
                            });
                            $('#custom_image_content_groupPolicy')
                                    .css('position', 'absolute')
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_groupPolicy').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);
                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;


                            }
                        }

                    });
        }

    });
});

//---------------------------------------------------------------------------------------------

$(function userWhitelist() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_user_whitelist').hide();
    $.ajax({
        url: 'whitelist_user_tree',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#whitelistUserLoader').hide();
            $('#whitelistUser').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuWhiteUser
                }
            })
                    .on('loaded.jstree', function() {
                        $('#whitelistUser').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        var $node = $("#" + data.node.text);
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            document.getElementById('weblblName2').innerHTML = ip_address;
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/user_whitelist.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
//                                    alert(html)
                                    temp = html.toString().split("@")
                                    document.getElementById('userWhiteBranch').innerHTML = temp[1] + " of " + temp[2];
                                    document.getElementById('userWhiteBranch1').innerHTML = temp[3] + " for asset " + temp[0];
                                }
                            });
                            $('#custom_image_content_user_whitelist')
                                    .css('position', 'absolute')
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_user_whitelist').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }

                            var data = r.join(', ');
                            substring = "$";
                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                        }


                    });
        }

    });
});

//---------------------------------------------------------------------------------------------

$(function BlackAppPolicy() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_groupPolicy1').hide();
    $.ajax({
        url: 'blackAppsTree111',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#blackAppsLoader').hide();
            $('#blackApps').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuWhiteApp
                }
            })
                    .on('loaded.jstree', function() {
                        $('#blackApps').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        var $node = $("#" + data.node.text);
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getBLacklistApps.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {

                                    temp = html.toString().split("@");
//                                    alert(temp)
                                    document.getElementById('gPolicyBranch1').innerHTML = temp[2] + " of " + temp[1];
                                    document.getElementById('gPolicyIP1').innerHTML = temp[3];
                                }
                            });
                            $('#custom_image_content_groupPolicy1')
                                    .css('position', 'absolute')
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_groupPolicy1').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);

                            if (data.indexOf(substring) !== -1) {


                                //var devicetype=data.substring(data.indexOf("$")+1);

                                var ip = data.substring(data.indexOf("$") + 1);
                                //alert(devicetype+" @@@@@@@@@ "+ip)

                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;


                            }
                        }

                    });
        }

    });
});

//----------------------------------- Harddiskloading Monitoring -----------------------------

function harddisk() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_Harddiskloading').hide();
    $.ajax({
        url: 'badSecTree',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#Harddiskssssloading').hide();
            $('#Harddiskssss').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuHardDisk
                }
            })
                    .on('loaded.jstree', function() {
                        $('#Harddiskssss').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        var $node = $("#" + data.node.text);
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getBadSectorData.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split("@");
                                    document.getElementById('hardBranch').innerHTML = temp[1] + " of " + temp[3];
                                    document.getElementById('hardKB').innerHTML = temp[2];
                                    document.getElementById('hardIP').innerHTML = temp[0];
                                }
                            });
                            $('#custom_image_content_Harddiskloading')
                                    .css('position', 'absolute')
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_Harddiskloading').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);
                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                        }
                    });
        }

    });
}
;

$('#Unused-Asset').on('keyup', function() {
    var searchString = $(this).val();
    $('#unusedsummary').jstree('search', searchString);
});

$('#Suspicious').on('keyup', function() {
    var searchString = $(this).val();
    $('#SuspiciousUser').jstree('search', searchString);
});

$('#Battery_Health').on('keyup', function() {
    var searchString = $(this).val();
    $('#BatteryUser').jstree('search', searchString);
});

$('#Windows_Event').on('keyup', function() {
    var searchString = $(this).val();
    $('#EventUser').jstree('search', searchString);
});

$('#Bad_Sector').on('keyup', function() {
    var searchString = $(this).val();
    $('#Harddiskssss').jstree('search', searchString);
});

$('#Moved_Assets').on('keyup', function() {
    var searchString = $(this).val();
    $('#AssetMove').jstree('search', searchString);
});

$('#Process_IO').on('keyup', function() {
    var searchString = $(this).val();
    $('#ProcessIO').jstree('search', searchString);
});

$('#Screen_Capture').on('keyup', function() {
    var searchString = $(this).val();
    $('#ScreenCapture').jstree('search', searchString);
});

$('#Group_Policy').on('keyup', function() {
    var searchString = $(this).val();
    $('#GroupPolicy').jstree('search', searchString);
});

$('#Exceed_Drives').on('keyup', function() {
    var searchString = $(this).val();
    $('#excDrive').jstree('search', searchString);
});

$('#Install_Applications').on('keyup', function() {
    var searchString = $(this).val();
    $('#installApp').jstree('search', searchString);
});

$('#Uninstall_Applications').on('keyup', function() {
    var searchString = $(this).val();
    $('#uninstapp').jstree('search', searchString);
});

$('#Antivirus_Updated_Status').on('keyup', function() {
    var searchString = $(this).val();
    $('#antStatus').jstree('search', searchString);
});

$('#Antivirus_Not_Updated').on('keyup', function() {
    var searchString = $(this).val();
    $('#antNotStatus').jstree('search', searchString);
});

$('#Internet_Connectivity').on('keyup', function() {
    var searchString = $(this).val();
    $('#intCon').jstree('search', searchString);
});

$('#Desktops').on('keyup', function() {
    var searchString = $(this).val();
    $('#restApp').jstree('search', searchString);
});

$('#Restricted_Websites').on('keyup', function() {
    var searchString = $(this).val();
    $('#restWeb').jstree('search', searchString);
});

$('#Exceed_Ram').on('keyup', function() {
    var searchString = $(this).val();
    $('#excRam').jstree('search', searchString);
});

$('#Exceed_CPU').on('keyup', function() {
    var searchString = $(this).val();
    $('#excCPU').jstree('search', searchString);
});

$('#External_USB').on('keyup', function() {
    var searchString = $(this).val();
    $('#exterusb').jstree('search', searchString);
});

$('#Secureit_Agent').on('keyup', function() {
    var searchString = $(this).val();
    $('#deskmonit').jstree('search', searchString);
});

$('#Service_Monitoring').on('keyup', function() {
    var searchString = $(this).val();
    $('#servMon').jstree('search', searchString);
});

$('#LAN_Monitoring').on('keyup', function() {
    var searchString = $(this).val();
    $('#lanMoni').jstree('search', searchString);
});

$(function() {
    $('#table').DataTable()
    $('.table1').DataTable({
        'paging': true,
        'lengthChange': true,
        'searching': true,
        'ordering': true,
        'info': true,
        'autoWidth': true,
        'responsive': true
    })
})

$('.ajax').click(function() {
    $.ajax({
        url: '#',
        success: function(result) {
            $('.ajax-content').html('<hr>Ajax Request Completed !')
        }
    })
})



//Network Utilization

$(function nwutil() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_nw').hide();
    $.ajax({
        url: 'nwtree',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#nwutilload').hide();
            $('#nwutil').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuNetwork
                }
            })
                    .on('loaded.jstree', function() {
                        $('#nwutil').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.text);
                        //  var url = $node.find('a').attr('href');
                        var ip_address = data.node.text.toString();
                        if (ip_address.indexOf(".") !== -1) {
                            //  document.getElementById('mlblName').innerHTML = ip_address;
                            document.getElementById('nw2').innerHTML = ip_address;
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getlanmonitor.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split("^")
                                    document.getElementById('nw3').innerHTML = $.trim(temp[0]);
                                    document.getElementById('nw').innerHTML = $.trim(temp[1]);
                                    //  document.getElementById('mpktloss_bar').innerHTML = $.trim(temp[1]);
                                    document.getElementById('nw1').innerHTML = $.trim(temp[1]);
                                }
                            });
                            $('#custom_image_content_nw')
                                    .css('position', 'absolute')
                                    //.css('top', $node.position().top + 20) // Add about 20 to ensure the div is not hovered when we re-position it.
                                    //.css('left', $node.position().left)
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_nw').hide(); // Need to hide tooltip after we change hover targets.
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                        }
                    });
        }

    });
});

$(function discon_devices() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_discon_device').hide();
    $.ajax({
        url: 'disconecctedDeviceTree',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#disConDives').hide();
            $('#disConDiv').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "plugins": ["contextmenu", "dnd", "search"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "contextmenu": {
                    items: customMenuDisDevice
                }
            })
                    .on('loaded.jstree', function() {
                        $('#disConDiv').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
                        var $node = $("#" + data.node.text);
                        var ip_address = data.node.text.toString();
//                        alert(ip_address)
                        if (ip_address.indexOf(".") !== -1) {
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getDisconnectedDevices.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    var temp = html;
                                    var temp1 = temp.split(",");
                                    document.getElementById('disconnectedBranch').innerHTML = temp1[2] + " of " + temp1[1];
                                    document.getElementById('disconnectedBranchIP').innerHTML = temp1[3] + " devices are disconnected of " + temp1[0] + " asset";
//                                    document.getElementById('BatteryPer').innerHTML = temp1[3];

//                                    document.getElementById('ChargeS').innerHTML = temp1[4];

                                }
                            });
                            $('#custom_image_content_discon_device')
                                    .css('position', 'absolute')
                                    .css('top', mouse_y)
                                    .css('left', mouse_x)
                                    .show();
                        }
                    })
                    .on('dehover_node.jstree', function() {
                        $('#custom_image_content_discon_device').hide();
                    })
                    .on('changed.jstree', function(e, data) {
                        if ((event.button) != "2") {
                            var i, j, r = [];
                            for (i = 0, j = data.selected.length; i < j; i++) {
                                r.push(data.instance.get_node(data.selected[i]).id);
                            }
                            var data = r.join(', ');
                            substring = "$";
                            console.log("IP ADRESS=" + r);

                            if (data.indexOf(substring) !== -1) {
                                var ip = data.substring(data.indexOf("$") + 1);
                                var jspcall = "dashboard/IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;


                            }
                        }

                    });
        }

    });
});

function customMenuOneTime(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=suspicious',
                    success: function(data1) {
                        suspicious();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuOneTimeUnused(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=unused',
                    success: function(data1) {
                        unused();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuOneTimeBattery(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=battery',
                    success: function(data1) {
                        battery();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuIO(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=io',
                    success: function(data1) {
//                        alert(data1)
                        processIO();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuPrintScreen(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=print',
                    success: function(data1) {
//                        alert(data1)
                        screen_capture();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuExdDrive(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=exdDrive',
                    success: function(data1) {
//                        alert(data1)
                        excDrive();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuInstall(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=install',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuUnInstall(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=Uninstall',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuAntUpdate(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=AntivirusUpdate',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuAntNotUpdate(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=AntivirusNotUpdate',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuInternet(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=internet',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuNetwork(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=network',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuWeb(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=website',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuRam(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=exdRAM',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuCPU(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=exdCPU',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuUSB(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=exdUSB',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuSecureIT(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=secureIT',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuService(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=service',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuLAN(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=LAN',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuWindEvent(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=WINDEVENT',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuDisDevice(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=DiscDevice',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuHardDisk(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=HardDisk',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuWhiteApp(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=WhiteApp',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuBlackApp(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=blackApp',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}

function customMenuWhiteUser(node) {
    var items = {
        clearItem: {
            label: "Clear",
            action: function() {
                alert(node.text)
                $.ajax({
                    url: 'clearAlertOfTree',
                    type: 'post',
                    data: 'ipadress=' + node.text + '&module=WhiteUser',
                    success: function(data1) {
//                        alert(data1)
                        installApp();

                    }
                })
            }
        }
    };

    return items;
}