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
        url:'assetManagement',
        type:'post',
        dataType: 'json',
        success: function(data) {
            $('#itinfraloading').hide();
            $('#itasset').jstree({
                "core" : {
                    'data' : data
                },
                "default" : {
                    "valid_children" : ["default","file"]
                }
            })

            .on('hover_node.jstree', function(e, data) {
                //alert("hii" )
                var $node = $("#" + data.node.text);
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
                substring = "$";
                console.log("IP ADRESSssssssssss="+r);

                if(data.indexOf(substring)!==-1){


                    var devicetype=data.substring(data.indexOf("$")+1);
                    console.log("Pcnmae="+devicetype);
                    var ip = data.substring(data.indexOf("$")+1);
                     //alert(devicetype+" @@@@@@@@@ "+ip)

                        var jspcall3 = "IPDetailsPage.jsp?ip_address="+ip;
                        window.location.href = jspcall3;
                        
                    
                }
            });

        }

    });
});