/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

// ---------------------------------Added By SHital -----------------------------------
//------------------------ IT Infra Dashboard---------------------------

$(function() {
//    alert("traee...")
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });


    $('#custom_image_content_up').hide();
    $.ajax({
        url: 'GeoTaggingTree',
        type: 'post',
        dataType: 'json',
        success: function(data) {
//           alert("data...."+ JSON.stringify(data));
            var ip_address;
            $('#itinfraloading').hide();
            $('#itinfra').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                }
            })


                    .on('loaded.jstree', function() {
                        $('#itinfra').jstree('open_all');
                    })

                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.id);
                        //  var url = $node.find('a').attr('href');
                        ip_address = data.node.text.toString();
                        console.log(ip_address)
                        if (ip_address.indexOf(".") !== -1) {
                            //  document.getElementById('mlblName').innerHTML = ip_address;
                            document.getElementById('mlblName2').innerHTML = ip_address;
                            var temp = new Array()
                            $.ajax({
                                type: "POST",
                                url: "jquery_getdata/getrestrictapp.jsp",
                                data: "r_ip=" + ip_address,
                                success: function(html) {
                                    temp = html.toString().split("^")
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
                    .on('changed.jstree', function(e, data) {
                        var i, j, r = [];
                        for (i = 0, j = data.selected.length; i < j; i++) {
                            r.push(data.instance.get_node(data.selected[i]).id);
                        }

                        var data = r.join(', '),
                                substring = "~";
                        //  console.log();

                        if (data.indexOf(substring) !== -1) {


                            var devicetype = data.substring(0, data.indexOf("~"));
                            var ip = data.substring(data.indexOf("^") + 1);
                            var iptemp = data.split("~");
                            console.log(devicetype + " @@@@@@@@@ " + ip)
//                    alert("data...."+ JSON.stringify(data)  + ", "+iptemp);

                            if (devicetype == "Router")
                            {

                                var jspcall = "GeoTagging.jsp?ip_address=" + iptemp[0];
                                window.location.href = jspcall;
                            }
                            else
                            {
                                var jspcall = "GeoTagging.jsp?ip_address=" + iptemp[0];
                                window.location.href = jspcall;
                            }
                        }

                    });

        }

    });
});




$(function() {
// alert($('#ipaddress').val()); 

    $.ajax({
        url: 'GeoTaggingDetails',
        type: 'post',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {
//            alert("data...." + JSON.stringify(myBooks));

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {
//                alert(myBooks[i].assettype);
                if (myBooks[i].assettype.includes("Remove")) {
//                    alert("inside ifff.....")
                    html += "<tr style='background-color: lightsalmon;'>"
                    html += "<td id='Save' onclick='f1()'>" + myBooks[i].routerip + "</td>"
                    html += "<td >" + myBooks[i].routername + "</td>"
                    html += "<td >" + myBooks[i].branchname + "</td>"
                    html += "<td >" + myBooks[i].protocol + "</td>"
                    html += "<td >" + myBooks[i].deviceip + "</td>"

                    html += "<td >" + myBooks[i].timemin + "</td>"
                    html += "<td >" + myBooks[i].macaddress + "</td>"
                    html += "<td >" + myBooks[i].type + "</td>"
                    html += "<td >" + myBooks[i].interfacetime + "</td>"
                    html += "<td >" + myBooks[i].assettype + "</td>"

                    html += "</tr>";
//                    alert("after tr...")
                }
                else if (myBooks[i].assettype.includes("Add")) {
                    html += "<tr style='background-color: lightgreen;'>"
                    html += "<td id='Save' onclick='f2()'>" + myBooks[i].routerip + "</td>"
                    html += "<td >" + myBooks[i].routername + "</td>"
                    html += "<td >" + myBooks[i].branchname + "</td>"
                    html += "<td >" + myBooks[i].protocol + "</td>"
                    html += "<td >" + myBooks[i].deviceip + "</td>"

                    html += "<td >" + myBooks[i].timemin + "</td>"
                    html += "<td >" + myBooks[i].macaddress + "</td>"
                    html += "<td >" + myBooks[i].type + "</td>"
                    html += "<td >" + myBooks[i].interfacetime + "</td>"
                    html += "<td >" + myBooks[i].assettype + "</td>"


                    html += "</tr>";
                }
                else
                {
                    html += "<tr>"
                    html += "<td id='Save' onclick='f3()'>" + myBooks[i].routerip + "</td>"
                    html += "<td >" + myBooks[i].routername + "</td>"
                    html += "<td >" + myBooks[i].branchname + "</td>"
                    html += "<td >" + myBooks[i].protocol + "</td>"
                    html += "<td >" + myBooks[i].deviceip + "</td>"

                    html += "<td >" + myBooks[i].timemin + "</td>"
                    html += "<td >" + myBooks[i].macaddress + "</td>"
                    html += "<td >" + myBooks[i].type + "</td>"
                    html += "<td >" + myBooks[i].interfacetime + "</td>"
                    html += "<td >" + myBooks[i].assettype + "</td>"


                    html += "</tr>";
                }

            }
            html = html + "</tbody>"
            $('.table3').append(html);

        }
    });
});

function f1()
{
//       alert("f1 called");
    //form validation that recalls the page showing with supplied inputs.    
}
function f2()
{
//       alert("f2 called");
    //form validation that recalls the page showing with supplied inputs.    
}
function f3()
{
//       alert("f3 called");
    //form validation that recalls the page showing with supplied inputs.    
}







