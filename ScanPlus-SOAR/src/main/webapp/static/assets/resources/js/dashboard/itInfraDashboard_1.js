/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

// ---------------------------------Added By SHital -----------------------------------
//------------------------ IT Infra Dashboard---------------------------

$(function () {

    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_up').hide();
    $.ajax({
        url:'itInfraDashboardScope',
        type:'post',
        dataType: 'json',
        success: function(data) {
          
            // alert(data)
            $('#itinfraloading').hide();

            //  alert(" 22")
            $('#itinfra').jstree({
                "core" : {
                    'data' : data
                },
                "default" : {
                    "valid_children" : ["default","file"]
                }

            })

//            .on('hover_node.jstree', function(e, data) {
//                //alert("hii" )
//                var $node = $("#" + data.node.id);
//                //  var url = $node.find('a').attr('href');
//                var ip_address = data.node.text.toString();
//                if(ip_address.indexOf(".")!==-1){
//                    //  document.getElementById('mlblName').innerHTML = ip_address;
//                  //  document.getElementById('mlblName2').innerHTML = ip_address;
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
            .on('changed.jstree', function (e, data) {
                var ip_address = data.node.id;
                //alert(ip_address)
                var temp1=new Array();
                temp1=ip_address.toString().split("~");
                var ip="";
                var branch="";

                //  alert(temp1)
                ip=$.trim(temp1[1]);
                var ip1=$.trim(temp1[0]);
                //    alert(ip1)
                //    alert(ip)
                if(temp1.length==2){
                    // alert("jstree")
              //  alert(temp1.length)
                var jspcall = "DHCP_Detail_Page.jsp?ip_address="+ip;
                window.location.href = jspcall;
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


//$('#jstree').on('ip.jstree', function (e)
//{
//    if (!changeAllowed())
//    {
//        e.preventDefault();
//        e.stopImmediatePropagation();
//    }
//});


 //jstree conditional select node
//(function ($, data) {
//  "use strict";
//  $.jstree.defaults.conditionalselect = function () { return true; };
//
//  $.jstree.plugins.conditionalselect = function (temp1, parent) {
//    // own function
//    this.select_node = function (obj, supress_event, prevent_open) {
//      if(this.settings.conditionalselect.call(this, this.get_node(obj))) {
//        parent.select_node.call(this, obj, supress_event, prevent_open);
//      }
//    };
//  };
//})(jQuery)



// .bind("before.jstree", function (e, data) {
//                $('ul li[rel="itinfra"] > a').each(function() {
//                    $(this).click(false);
//                    $(this).dblclick(false);
//                });
//            })