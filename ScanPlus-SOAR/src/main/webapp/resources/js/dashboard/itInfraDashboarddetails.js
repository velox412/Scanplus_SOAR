/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

// ---------------------------------Added By SHital -----------------------------------
//------------------------ IT Infra Dashboard---------------------------

var dataPolicy;
var getBaseURL = function() {
	var url = location.href; // entire url including querystring - also:
								// window.location.href;
	var baseURL = url.substring(0, url.indexOf('/', 14));

	if (baseURL.indexOf('http://localhost') != -1) {
		// Base Url for localhost
		var url = location.href; // window.location.href;
		var pathname = location.pathname; // window.location.pathname;
		var index1 = url.indexOf(pathname);
		var index2 = url.indexOf("/", index1 + 1);
		var baseLocalUrl = url.substr(0, index2);

		return baseLocalUrl + "/";
	} else {
		// Root Url for domain name
		return baseURL + "/";
	}
}


//$(function () {
//    var mouse_x = 0;
//    var mouse_y = 0;
//    $(document).mousemove(function(event) {
//        mouse_x = event.pageX;
//        mouse_y = event.pageY;
//    });
//
//
//    $('#custom_image_content_up').hide();
//    $.ajax({
//        url:'itInfraDashboardetails',
//        type:'post',
//        dataType: 'json',
//        success: function(data) {
//            console.log("!@!!!!!!!!!!!"+data)
//            $('#itinfraloading').hide();
//            $('#itinfra').jstree({
//                "core" : {
//                    'data' : data
//                },
//                "default" : {
//                    "valid_children" : ["default","file"]
//                }
//            })
//
//            .on('hover_node.jstree', function(e, data) {
//                //alert("hii" )
//                var $node = $("#" + data.node.id);
//                //  var url = $node.find('a').attr('href');
//                var ip_address = data.node.text.toString();
//                console.log(ip_address)
//                if(ip_address.indexOf(".")!==-1){
//                    //  document.getElementById('mlblName').innerHTML = ip_address;
//                    document.getElementById('mlblName2').innerHTML = ip_address;
//                    var temp=new Array()
//                    $.ajax({
//                        type: "POST",
//                        url: "jquery_getdata/getrestrictapp.jsp",
//                        data: "r_ip="+ip_address,
//                        success: function(html){
//                            temp=html.toString().split("^")
//                            document.getElementById('mapp').innerHTML = $.trim(temp[0]);
//                            document.getElementById('mbranch').innerHTML = $.trim(temp[1]);
//                            // document.getElementById('mpktloss_bar').innerHTML = $.trim(temp[1]);
//                            document.getElementById('mlblName').innerHTML = $.trim(temp[2]);
//                            document.getElementById('mlblName1').innerHTML = $.trim(temp[2]);
//                        }
//                    });
//                    $('#custom_image_content_up')
//                    .css('position', 'absolute')
//                    .css('top', $node.position().top + 20) // Add about 20 to ensure the div is not hovered when we re-position it.
//                    .css('left', $node.position().left)
//                    .css('top', mouse_y)
//                    .css('left', mouse_x)
//                    .show();
//                }
//            })
//            .on('dehover_node.jstree', function() {
//                $('#custom_image_content_up').hide(); // Need to hide tooltip after we change hover targets.
//            })
//            .on('changed.jstree', function (e, data) {
//                var i, j, r = [];
//                for(i = 0, j = data.selected.length; i < j; i++) {
//                    r.push(data.instance.get_node(data.selected[i]).id);
//                }
//
//                var data =  r.join(', ') ,
//                substring = "~";
//                //  console.log();
//
//                if(data.indexOf(substring)!==-1){
//
//
//                    var devicetype=data.substring(0, data.indexOf("~"));
//
//                    var ip = data.substring(data.indexOf("^")+1);
//                    console.log(devicetype+" @@@@@@@@@ "+ip)
//
//                    if(devicetype=="ATM")
//                    {
//
//                        var jspcall = "ATMDetailsPage.jsp?ip_address="+ip;
//                        window.location.href = jspcall;
//                    }
//                    else if(devicetype=="Biometric")
//                    {
//
//                        var jspcall1 = "BiometricDetailPage.jsp?ip_address="+ip;
//                        window.location.href = jspcall1;
//                    }else if(devicetype=="Pendrive")
//                    {
//
//                        var jspcall2 = "PendriveDetailsPage.jsp?ip_address="+ip;
//                        window.location.href = jspcall2;
//                    }else
//                    {
//
//                        var jspcall3 = "IPDetailsPageBasic.jsp?ip_address="+ip;
//                        window.location.href = jspcall3;
//                    }
//                }
//
//
//            //                if(data.indexOf(substring)!==-1){
//            //                    data = data.substring(data.indexOf("T")+17, data.lastIndexOf("?"));
//            //                    var jspcall = "IPDetailsPage.jsp?ip_address="+data;
//            //                    window.location.href = jspcall;
//            //                }
//
//            //                else {
//            //            }
//            });
//
//        }
//
//    });
//});


$(function () {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });


    $('#custom_image_content_up').hide();
    $.ajax({
        url:'inventorydash1',
        type:'post',
        dataType: 'json',
        success: function(data) {
            $('#invendashloading').hide();
            $('#invendash').jstree({
                 contextmenu: {
                    items: customMenu
                },
                       "plugins": ["contextmenu", "dnd", "search"],
                "core" : {
                    'data' : data
                },
                "default" : {
                    "valid_children" : ["default","file"]
                },
               
            })

//            .on('hover_node.jstree', function(e, data) {
//                //alert("hii" )
//                var $node = $("#" + data.node.id);
//                //  var url = $node.find('a').attr('href');
//                var ip_address = data.node.text.toString();
//                if(ip_address.indexOf(".")!==-1){
//                    //  document.getElementById('mlblName').innerHTML = ip_address;
//                    document.getElementById('mlblName2').innerHTML = ip_address;
//                    var temp=new Array()
//                    $.ajax({
//                        type: "POST",
//                        url: "jquery_getdata/getrestrictapp.jsp",
//                        data: "r_ip="+ip_address,
//                        success: function(html){
//                            temp=html.toString().split("^")
//                            document.getElementById('mapp').innerHTML = $.trim(temp[0]);
//                            document.getElementById('mbranch').innerHTML = $.trim(temp[1]);
//                            // document.getElementById('mpktloss_bar').innerHTML = $.trim(temp[1]);
//                            document.getElementById('mlblName').innerHTML = $.trim(temp[2]);
//                            document.getElementById('mlblName1').innerHTML = $.trim(temp[2]);
//                        }
//                    });
//                    $('#custom_image_content_up')
//                    .css('position', 'absolute')
//                    .css('top', $node.position().top + 20) // Add about 20 to ensure the div is not hovered when we re-position it.
//                    .css('left', $node.position().left)
//                    .css('top', mouse_y)
//                    .css('left', mouse_x)
//                    .show();
//                }
//            })
//            .on('dehover_node.jstree', function() {
//                $('#custom_image_content_up').hide(); // Need to hide tooltip after we change hover targets.
//            })
//            .on('changed.jstree', function (e, data) {
//                var i, j, r = [];
//                for(i = 0, j = data.selected.length; i < j; i++) {
//                    r.push(data.instance.get_node(data.selected[i]).id);
//                }
//
//                var data =  r.join(', ') ,
//                substring = "^";
//                //  console.log();
//
//                if(data.indexOf(substring)!==-1){
//
//
//                    var devicetype=data.substring(0, data.indexOf("^"));
//
//                    var ip = data.substring(data.indexOf("^")+1);
//                    var pcname=data.substring(data.indexOf("$")+1);
//                    //alert(pcname);
////                     alert(devicetype+" @@@@@@@@@ "+ip)
//
//                        var jspcall3 = "IPDetailsPageBasic.jsp?ip_address="+pcname;
//                        window.location.href = jspcall3;
//                        
//                    
//                }
//
//
//            //                if(data.indexOf(substring)!==-1){
//            //                    data = data.substring(data.indexOf("T")+17, data.lastIndexOf("?"));
//            //                    var jspcall = "IPDetailsPage.jsp?ip_address="+data;
//            //                    window.location.href = jspcall;
//            //                }
//
//            //                else {
//            //            }
//            });

        }

    });
    
    function customMenu(node) {
    /////alert("i m in");
    alert(node);
    alert(node.original.id);
    var items =  {
         SetPolicyItem: {// The "rename" menu item
            label: "Basic Information",
            action: function(){
               
               //alert(data)
               alert(node.original.id);
               
//             var i, j, r = [];
//                for(i = 0, j = node.original.id.selected.length; i < j; i++) {
//                    r.push(node.original.id.instance.get_node(node.original.id.selected[i]).id);
//                     alert(node.original.id.instance.get_node(node.original.id.selected[i]).id);
//                    alert(r);
//                    
//                }
//
//                var data =  r.join(', ') ,
//                substring = "^";
                //  console.log();

               // if(node.original.id.indexOf(substring)!==-1){


                    var devicetype=node.original.id.substring(0, node.original.id.indexOf("^"));

                    var ip = node.original.id.substring(node.original.id.indexOf("^")+1);
                    var pcname=node.original.id.substring(node.original.id.indexOf("$")+1);
                    alert(pcname);
                     alert(devicetype+" @@@@@@@@@ "+ip)
                        
                        var jspcall3 = "IPDetailsPageBasic.jsp?ip_address="+pcname;
                        window.location.href = jspcall3;
                        
          //  }
                


                            if(node.original.id.indexOf(substring)!==-1){
                                data = node.original.id.substring(node.original.id.indexOf("T")+17, node.original.id.lastIndexOf("?"));
                                var jspcall = "IPDetailsPage.jsp?ip_address="+data;
                                window.location.href = jspcall;
                          }
                           else {
                        }
            

                            },
           
//           submenu: dataPolicy

        },
    };
    return items;
}
});



$(function () {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });


    $('#custom_image_content_up').hide();
    $.ajax({
        url:'inventorydash',
        type:'post',
        dataType: 'json',
        success: function(data) {
            $('#patchloading').hide();
            $('#patch').jstree({
                "core" : {
                    'data' : data
                },
                "default" : {
                    "valid_children" : ["default","file"]
                }
            })

            .on('hover_node.jstree', function(e, data) {
                //alert("hii" )
                var $node = $("#" + data.node.id);
                //  var url = $node.find('a').attr('href');
                var ip_address = data.node.text.toString();
                if(ip_address.indexOf(".")!==-1){
                    //  document.getElementById('mlblName').innerHTML = ip_address;
                    document.getElementById('mlblName2').innerHTML = ip_address;
                    var temp=new Array()
                    $.ajax({
                        type: "POST",
                        url: "jquery_getdata/getrestrictapp.jsp",
                        data: "r_ip="+ip_address,
                        success: function(html){
                            temp=html.toString().split("^")
                            document.getElementById('mapp').innerHTML = $.trim(temp[0]);
                            document.getElementById('mbranch').innerHTML = $.trim(temp[1]);
                            // document.getElementById('mpktloss_bar').innerHTML = $.trim(temp[1]);
                            document.getElementById('mlblName').innerHTML = $.trim(temp[2]);
                            document.getElementById('mlblName1').innerHTML = $.trim(temp[2]);
                        }
                    });
                    $('#custom_image_content_up')
                    .css('position', 'absolute')
                    .css('top', $node.position().top + 20) // Add about 20 to ensure the div is not hovered when we re-position it.
                    .css('left', $node.position().left)
                    .css('top', mouse_y)
                    .css('left', mouse_x)
                    .show();
                }
            })
            .on('dehover_node.jstree', function() {
                $('#custom_image_content_up').hide(); // Need to hide tooltip after we change hover targets.
            })
            .on('changed.jstree', function (e, data) {
                var i, j, r = [];
                for(i = 0, j = data.selected.length; i < j; i++) {
                    r.push(data.instance.get_node(data.selected[i]).id);
                }

                var data =  r.join(', ') ,
                substring = "^";
                //  console.log();

                if(data.indexOf(substring)!==-1){


                    var devicetype=data.substring(0, data.indexOf("^"));

                    var ip = data.substring(data.indexOf("^")+1);
                    
//                     alert(devicetype+" @@@@@@@@@ "+ip)
                    //alert(ip)

                        var jspcall3 = "PatchManagement.jsp?ip_address="+ip;
                        $('#ip').val(ip);
                        window.location.href = jspcall3;
                        
                    
                }


            //                if(data.indexOf(substring)!==-1){
            //                    data = data.substring(data.indexOf("T")+17, data.lastIndexOf("?"));
            //                    var jspcall = "IPDetailsPage.jsp?ip_address="+data;
            //                    window.location.href = jspcall;
            //                }

            //                else {
            //            }
            });

        }

    });
});

//
//$(function () {
//    var mouse_x = 0;
//    var mouse_y = 0;
//    $(document).mousemove(function(event) {
//        mouse_x = event.pageX;
//        mouse_y = event.pageY;
//    });
//
//    $('#custom_image_content_up').hide();
//    $.ajax({
//        url:'itInfraDashboardDown',
//        type:'post',
//        dataType: 'json',
//        success: function(data1) {
//          //  alert(data1)
//            $('#itinfraloading').hide();
//            $('#itinfradown').jstree({
//                "core" : {
//                    'data' : data1
//                },
//                "default" : {
//                    "valid_children" : ["default","file"]
//                }
//            })
//
//            .on('hover_node.jstree', function(e, data1) {
//                //alert("hii" )
//                var $node = $("#" + data1.node.id);
//                //  var url = $node.find('a').attr('href');
//                var ip_address = data1.node.text.toString();
//                if(ip_address.indexOf(".")!==-1){
//                    //  document.getElementById('mlblName').innerHTML = ip_address;
//                    document.getElementById('mlblName2').innerHTML = ip_address;
//                    var temp=new Array()
//                    $.ajax({
//                        type: "POST",
//                        url: "jquery_getdata/getrestrictapp.jsp",
//                        data: "r_ip="+ip_address,
//                        success: function(html){
//                            temp=html.toString().split("^")
//                            document.getElementById('mapp').innerHTML = $.trim(temp[0]);
//                            document.getElementById('mbranch').innerHTML = $.trim(temp[1]);
//                            // document.getElementById('mpktloss_bar').innerHTML = $.trim(temp[1]);
//                            document.getElementById('mlblName').innerHTML = $.trim(temp[2]);
//                            document.getElementById('mlblName1').innerHTML = $.trim(temp[2]);
//                        }
//                    });
//                    $('#custom_image_content_up')
//                    .css('position', 'absolute')
//                    .css('top', $node.position().top + 20) // Add about 20 to ensure the div is not hovered when we re-position it.
//                    .css('left', $node.position().left)
//                    .css('top', mouse_y)
//                    .css('left', mouse_x)
//                    .show();
//                }
//            })
//            .on('dehover_node.jstree', function() {
//                $('#custom_image_content_up').hide(); // Need to hide tooltip after we change hover targets.
//            })
//            .on('changed.jstree', function (e, data) {
//                var i, j, r = [];
//                for(i = 0, j = data.selected.length; i < j; i++) {
//                    r.push(data.instance.get_node(data.selected[i]).id);
//                }
//
//                var data =  r.join(', ') ,
//                substring = "~";
//                //  console.log();
//
//                if(data.indexOf(substring)!==-1){
//
//
//                    var devicetype=data.substring(0, data.indexOf("~"));
//
//                    var ip = data.substring(data.indexOf("^")+1);
//
//
//                    if(devicetype=="ATM")
//                    {
//
//                        var jspcall = "ATMDetailsPage.jsp?ip_address="+ip;
//                        window.location.href = jspcall;
//                    }
//                    else if(devicetype=="Biometric")
//                    {
//
//                        var jspcall1 = "BiometricDetailPage.jsp?ip_address="+ip;
//                        window.location.href = jspcall1;
//                    }else if(devicetype=="Pendrive")
//                    {
//
//                        var jspcall2 = "PendriveDetailsPage.jsp?ip_address="+ip;
//                        window.location.href = jspcall2;
//                    }else
//                    {
//
//                        var jspcall3 = "IPDetailsPage.jsp?ip_address="+ip;
//                        window.location.href = jspcall3;
//                    }
//                }
//
//
//            //                if(data.indexOf(substring)!==-1){
//            //                    data = data.substring(data.indexOf("T")+17, data.lastIndexOf("?"));
//            //                    var jspcall = "IPDetailsPage.jsp?ip_address="+data;
//            //                    window.location.href = jspcall;
//            //                }
//
//            //                else {
//            //            }
//            });
//
//        }
//
//    });
//});



//Patch Management


