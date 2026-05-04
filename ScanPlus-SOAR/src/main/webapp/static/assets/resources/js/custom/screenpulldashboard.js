
// ---------------------------------Added By Rameshwar-----------------------------------
//------------------------ IT Infra Dashboard---------------------------

setInterval(function() {
    ipTreeRefreshhome();
}, 15000);

function ipTreeRefreshhome() {
    // alert("iptressrefresh")
    $.getJSON('ScreenPullDashboardTree', {
    })
            .done(function(data) {
                // alert("iptressrefresh")
                $('#showSummaryDataS').jstree(true).settings.core.data = data;
            });
    $('#showSummaryDataS').jstree(true).refresh();
    // $('#showSummaryDataS22').jstree(true).refresh();
    //  $('#loading').hide();
}

$(function() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });


    $('#custom_image_content_up').hide();
    $.ajax({
        url: 'ScreenPullDashboardTree',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            console.log("!@!!!!!!!!!!!" + data);

            $('#loadingpass5').hide();
            $('#showSummaryDataS').jstree({
                "core": {
                    'data': data
                },
//                "plugins": ["contextmenu", "dnd", "search", "sort"],
//                'plugins': ["contextmenu"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                "contextmenu": {
                    items: customMenuOneTime
                }


            })
                    .on('loaded.jstree', function() {
                        $('#showSummaryDataS').jstree('open_all');
                    })
                    .on('hover_node.jstree', function(e, data) {
//                        alert("hii" );
                        var $node = $("#" + data.node.id);
                        //  var url = $node.find('a').attr('href');
                        var ip_address = data.node.text.toString();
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

                        var textOfContain = data.node.text.toString();
                        var indexOfBraces = textOfContain.indexOf("(");
                        var device_name = textOfContain.substring(0, indexOfBraces);
                        var user_name = textOfContain.substring(indexOfBraces + 1, eval(textOfContain.length) - 1);
//                        alert("press "+device_name);


                        $.ajax({
                            url: 'printScreenActivityDetails',
                            type: 'post',
                            dataType: 'json',
                            data: 'device_name=' + device_name,
                            success: function(myBooks) {

                                var html = "";
                                html += "<tbody id='tableBody'>";
                                for (var i = 0; i < myBooks.length; i++) {

                                    html += "<tr>"
                                    html += "<td >" + myBooks[i].srno + "</td>"
                                    html += "<td >" + user_name + "</td>"
                                    html += "<td >" + myBooks[i].date + "</td>"
                                    html += "<td >" + myBooks[i].count + "</td>"
                                    html += "<td><button class='btn btn-primary m-t-10' id='view-printscreen' name='view-printscreen' \n\
					 value='" + user_name + "," + device_name + "'\n\
					 onClick='show_printscreen_details(this.value)'>Pulled Print Screen</button></td>"

                                    html += "</tr>";


                                    tr = $("<tr></tr>");
                                    tr.append("<td>" + myBooks[i].srno + "</td>");
                                    tr.append("<td>" + user_name + "</td>");
                                    tr.append("<td>" + myBooks[i].date + "</td>");
                                    tr.append("<td>" + myBooks[i].count + "</td>");
                                    tr.append("<td></td>");

                                    // $('.table').append(tr);
                                }
                                html = html + "</tbody>"
                                $('.table15').append(html);

                            }
                        });
                        $('#tableBody tr').remove();
                        $("#usernodeid").text("Details of " + device_name);
                        $(".userActivity").css("visibility", "visible");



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
                            console.log(devicetype + " @@@@@@@@@ " + ip)

                            if (devicetype == "ATM")
                            {

                                var jspcall = "ATMDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                            else if (devicetype == "Biometric")
                            {

                                var jspcall1 = "BiometricDetailPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall1;
                            } else if (devicetype == "Pendrive")
                            {

                                var jspcall2 = "PendriveDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall2;
                            } else
                            {

                                var jspcall3 = "IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall3;
                            }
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


$(function() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });


    $('#custom_image_content_up').hide();
    $.ajax({
        url: 'AllZoneTotalSummarySSOneTime',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            console.log("!@!!!!!!!!!!!" + data)
            $('#loadingpass5').hide();
            $('#showSummaryDataSOneTime').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                }
            })

                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.id);
                        //  var url = $node.find('a').attr('href');
                        var ip_address = data.node.text.toString();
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
                            console.log(devicetype + " @@@@@@@@@ " + ip)

                            if (devicetype == "ATM")
                            {

                                var jspcall = "ATMDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                            else if (devicetype == "Biometric")
                            {

                                var jspcall1 = "BiometricDetailPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall1;
                            } else if (devicetype == "Pendrive")
                            {

                                var jspcall2 = "PendriveDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall2;
                            } else
                            {

                                var jspcall3 = "IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall3;
                            }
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

$(function() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });


    $('#custom_image_content_up').hide();
    $.ajax({
        url: 'AllZoneTotalSummarySSOneTimeUnAuth',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            console.log("!@!!!!!!!!!!!" + data)
            $('#loadingpass5').hide();
            $('#showSummaryDataSOneTimeUnAuth').jstree({
                "core": {
                    'data': data
                },
                "default": {
                    "valid_children": ["default", "file"]
                }
            })

                    .on('hover_node.jstree', function(e, data) {
                        //alert("hii" )
                        var $node = $("#" + data.node.id);
                        //  var url = $node.find('a').attr('href');
                        var ip_address = data.node.text.toString();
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
                            console.log(devicetype + " @@@@@@@@@ " + ip)

                            if (devicetype == "ATM")
                            {

                                var jspcall = "ATMDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall;
                            }
                            else if (devicetype == "Biometric")
                            {

                                var jspcall1 = "BiometricDetailPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall1;
                            } else if (devicetype == "Pendrive")
                            {

                                var jspcall2 = "PendriveDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall2;
                            } else
                            {

                                var jspcall3 = "IPDetailsPage.jsp?ip_address=" + ip;
                                window.location.href = jspcall3;
                            }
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




function customMenuOneTime(node) {

//alert("inside customMenuOneTime"+node.original.managed_name);
    var check = node.original.id;

    var items = {
        userItem: {// The "delete" menu item
            label: "Pull ScreenShort",
            action: function() {
                $.ajax({
                    url: 'pullscreenshort',
                    type: 'post',
                    dataType: 'json',
                    data: {
                        policyv: node.original.managed_name
                    },
                    success: function(data) {
//                            alert("data....."+data);

                    }
                });
                $('#modal-submit11').modal({
                    show: true
                });
            }
        },
    };



    return items;


}
