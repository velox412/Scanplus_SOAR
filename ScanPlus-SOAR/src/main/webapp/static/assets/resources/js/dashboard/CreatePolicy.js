/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

// ---------------------------------Added By SHital -----------------------------------
//------------------------ IT Infra Dashboard---------------------------
var dataPolicy;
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
            console.log("Data@@@"+data)
            $('#itinfraloading').hide();
            $('#itinfra').jstree({
                  contextmenu: {
                    items: customMenu
                },
                       "plugins": ["contextmenu", "dnd", "search"],
                "core" : {
                    'data' : data
                },
                "default" : {
                    "valid_children" : ["default","file"]
                }
              
            })

            
            getPolicyName();
           
           

        }

    });
    
    function customMenu(node ) {
console.log(node);
    var items = {
        renameItem: {// The "rename" menu item
            label: "Set Policy",
            action: function() {
                console.log("Nodeee@@"+node);
            },
            "submenu": dataPolicy
        },
      
    };

//    if ($(node).hasClass("folder")) {
//        // Delete the "delete" menu item
//        delete items.deleteItem;
//    }

    return items;
}
});



function  getPolicyName() {
    $.ajax({
        url: 'policyContext',
        type: 'post',
        dataType: 'json',
        success: function(data) {
            console.log("POlicy name"+data);
            dataPolicy = data;
            for (var i = 0; i < dataPolicy.length; i++) {

                dataPolicy[i].action = setPolicyTo;

            }
        }


    });
}

function setPolicyTo(data) {
    console.log(data);
    console.log("clicked " + data.item.id);
    console.log("clicked " + data.reference[0].innerText);

    $.ajax({
        url: 'policyContextInsertTss',
        type: 'post',
        //dataType: 'json',
        data: {
            policy: data.item.id,
            element: data.reference[0].innerText
        },
        success: function(data) {
            // showTree();
            console.log(data);
            if (data == "errorpolicyFileError") {
                swal({
                    title: "Policy Pushing Failed",
                    text: "Policy File Not Exists",
                    type: "warning",
                    width: 300,
                    //  showCancelButton:!0,
                    confirmButtonClass: "btn btn-success"
                            // cancelButtonClass:"btn btn-danger m-l-10"
                })



            }
            if (data == "error") {
                swal({
                    title: "Policy Pushing Failed",
                    text: "Client Is Not Communicating",
                    type: "warning",
                    width: 300,
                    //  showCancelButton:!0,
                    confirmButtonClass: "btn btn-success"
                            // cancelButtonClass:"btn btn-danger m-l-10"
                })



            } else if (data == "success") {

                swal({
                    title: "Success",
                    text: "Policy Pushed Successfully ",
                    type: "success",
                    width: 300,
                    //showCancelButton:!0,
                    confirmButtonClass: "btn btn-success"
                            // cancelButtonClass:"btn btn-danger m-l-10"
                })
            }

        }
    });
}
