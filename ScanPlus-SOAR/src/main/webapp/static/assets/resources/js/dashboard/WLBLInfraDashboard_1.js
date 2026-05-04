/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


// Asset Management



$(function() {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_up').hide();
    $.ajax({
        url: 'WLBLInfraDashboardScope',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            $('#itinfraloading').hide();
            $('#itinfra').jstree({
                "core": {
                    'data': data
                },
                "plugins": ["contextmenu"],
                "search": {
                    "case_sensitive": false,
                    "show_only_matches": true,
                },
                "default": {
                    "valid_children": ["default", "file"]
                },
                contextmenu: {
                    items: customMenu
                }
            })


        }

    });
});

function customMenu(node) {

//  alert(node.id)
    var temp1 = new Array();

    temp1 = node.id.split("^");
    var ip = "";
    var branch = "";


    ip = $.trim(temp1[1]);
    branch = $.trim(temp1[0]);
    // alert(ip)
    // alert(branch);


    var items = {
        Whitelisting: {// The "rename" menu item
            label: "Whitelisting",
            submenu: {
                "Mode_Of_WhiteList": {
                    "label": "Mode Of WhiteList",
                    action: function() {
                       // alert("Mode Of WhiteList")
                        var jspcall = "modeofwhitelist.jsp?ip=" + ip + "&branch=" + branch;
                        window.location.href = jspcall;

                    }

                },
                "View_Mode_Of_WhiteList": {
                    "label": "View Mode Of WhiteList",
                    action: function() {
                        //  alert("View Mode Of WhiteList")
                        var jspcall = "viewmodeofwhitelist.jsp?ip=" + ip + "&branch=" + branch;
                        window.location.href = jspcall;
                    }
                },
                "Add_WhiteList_Application": {
                    "label": "Add WhiteList Application",
                    action: function() {
                        //alert("Add WhiteList Application")
                        var jspcall = "addwhitelistapp.jsp?ip=" + ip + "&branch=" + branch;
                        window.location.href = jspcall;

                    }
                },
                "View_WhiteList_Application": {
                    "label": "View WhiteList Application",
                    action: function() {
                        //alert("View WhiteList Application")
                        var jspcall = "viewWhiteListapp.jsp?ip=" + ip + "&branch=" + branch;
                        window.location.href = jspcall;

                    }
                },
                "View_WhiteList_Report": {
                    "label": "View WhiteList Report",
                    action: function() {
                        //alert("View WhiteList Report")
                        var jspcall = "viewWhitelistingReport.jsp?ip=" + ip + "&branch=" + branch;
                        window.location.href = jspcall;
                    }
                },
                "Manage_WhiteList_Application": {
                    "label": "Manage WhiteList Application",
                    action: function() {
                        //alert("Manage WhiteList Application")
                        var jspcall = "ManageWhiteListApp.jsp?ip=" + ip + "&branch=" + branch;
                        window.location.href = jspcall;
                    }
                },
            }
        },
        BlackListing: {// The "delete" menu item
            label: "BlackListing",
            submenu: {
                "Add_BlackList_Application": {
                    "label": "Add BlackList Application",
                    action: function() {
                        //alert("Add BlackList Application")
                        var jspcall = "addblacklistapp.jsp?ip=" + ip + "&branch=" + branch;
                        window.location.href = jspcall;
                    }
                },
                "View_BlackList_Application": {
                    "label": "View BlackList Application",
                    action: function() {
                        //alert("View BlackList Application")
                        var jspcall = "ViewbBacklistApp.jsp?ip=" + ip + "&branch=" + branch;
                        window.location.href = jspcall;
                    }

                },
                "View_BlackList_Report": {
                    "label": "View BlackList Report",
                    action: function() {
                       // alert("View BlackList Report")
                        var jspcall = "viewBlacklistingReport.jsp?ip=" + ip + "&branch=" + branch;
                        window.location.href = jspcall;

                    }
                }
            }

        },
    };

    if ($(node).hasClass("folder")) {
        // Delete the "delete" menu item
        delete items.deleteItem;
    }

    return items;
}