/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


// Asset Management



$(function () {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_up').hide();
    $.ajax({
        url:'WLBLInfraDashboardScope',
        type:'post',
        dataType: 'json',
        success: function(data) {
            $('#itinfraloading').hide();
            $('#itinfra').jstree({
                "core" : {
                    'data' : data
                },
                "plugins": ["contextmenu"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "default" : {
                    "valid_children" : ["default","file"]
                },
                contextmenu: {
                    items: customMenu
                }
            })
//            .on('hover_node.jstree', function(e, data) {
//                //console.log("hii" )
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
//                var ip_address = data.node.id;
//
//                var temp1=new Array();
//                temp1=ip_address.toString().split("^");
//                var ip="";
//                var branch="";
//
//
//                ip=$.trim(temp1[1]);
//
//               var jspcall = "NMS_Detail_Page.jsp?ip_address="+ip;
//                window.location.href = jspcall;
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
});

function customMenu(node) {
    
  console.log(node.id)
                var temp1=new Array();
  
                temp1=node.id.split("^");
                var ip="";
                var branch="";


                ip=$.trim(temp1[1]);
                branch=$.trim(temp1[0]);
                console.log(ip)
                console.log(branch);
                

    var items = {
  
        USBProtection: {// The "rename" menu item
            label: "Parameter",
            submenu :{
                    "Mode_Of_WhiteList" : {
                       
                        "label" : "Set Parameter",
                         action: function() {
                              //console.log("Mode Of WhiteList")
                             var jspcall = "SetParameterUSB.jsp?ip="+ip+"&branch="+branch;
                             window.location.href = jspcall;
              
            }
                      
                    },
                   
                    
                }
        },
        
    };

    if ($(node).hasClass("folder")) {
        // Delete the "delete" menu item
        delete items.deleteItem;
    }

    return items;
}