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
        url:'dbDashboard',
        type:'post',
        dataType: 'json',
        success: function(data) {
            $('#itinfraloading1').hide();
            $('#dbinfo').jstree({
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
                            substring = "~";
                            // alert("data ="+data)
                            //alert("data ="+data.indexOf(substring)!==-1)
                            //  console.log();
                            if(data.indexOf(substring)!==-1){
                             //   alert("alert si s"+data)
                                var temp=new Array();
                                var ip = data.substring(0,data.indexOf("~"));
                                var interface1 = data.substring(data.indexOf("~")+1);
temp=data.split("~");
                                var jspcall = "DBDetails.jsp?ip_address="+temp[1];
                                //window.location.href = jspcall;
                                window.open(jspcall);
                            }

                            else {

                                data = data.substring(data.indexOf("T")+17, data.lastIndexOf("?"));
                                var jspcall = "DB_IP_Details.jsp?getip="+data;
                                //window.location.href = jspcall;
                                window.open(jspcall);

                            }






                            //                            }
                        });

        }

    });
});



