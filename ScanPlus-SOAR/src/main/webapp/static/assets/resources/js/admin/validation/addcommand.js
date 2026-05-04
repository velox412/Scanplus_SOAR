function updateCommand(id) {
////alert("yes call")
    $.ajax({
        type: 'POST',
        url: 'updateCommand',
        data: 'id=' + id,
    }).done(function(data) {
        ////alert("success select data:"+data);
        if (data === null) {

            $('#error').val("Data is not fount");

        } else {
            glob = data;
            var userData = data.split(",");
            $('#ActiName').val(userData[0]);
            $('#ActiComm').val(userData[1]);
            $('#ActiSubComm').val(userData[2]);
            $('#sr_no').val(id);

            //  $("#AddCommandModal").modal("show");
        }
        // }

    });

}



function updateCommandSave() {

// $('#ActiName').val(userData[0]);
//            $('#ActiComm').val(userData[1]);
//            $('#ActiSubComm').val(userData[2]);

////alert($('#ActiName').val());
////alert($('#ActiComm').val());
////alert($('#ActiSubComm').val());

////alert("Yes update called...")
//////alert("a="+a+" b="+ b+" c="+c)
    $.ajax({
        type: 'POST',
        url: 'updateCommandSave',
        data: "ActiName=" + $("#ActiName").val()
                + "&ActiComm=" + $("#ActiComm").val()
                + "&ActiSubComm=" + $("#ActiSubComm").val()
                + "&sr_no=" + $("#sr_no").val(),
        success: function(ab) {
////alert("result"+ab);
            swal({
                title: "Successfully",
                text: "Record has Updated..<br>",
                type: "success",
                width: 350,
                height: 200,
                confirmButtonText: "OK",
                 preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/AddCommand.jsp";
                },
                
                
            });

        }, error: function(ab) {
            ////alert("Error")
        }
    });
}
//function updateCommandSave() {
//
//////alert("Yes update called...")
//    $('#ActiName').val();
//    $('#ActiComm').val();
//    $('#ActiSubComm').val();
//    
//    $('#sr_no').val();
//    $.ajax({
//
//         type : 'POST',
//        url : 'updateCommandSave',
//        data : "ActiName=" + $('#ActiName').val()
//        + "&ActiComm=" + $('#ActiComm').val()
//        + "&ActiSubComm=" + $('#ActiSubComm').val()
//        + "&sr_no=" + $('#sr_no').val(),
//     success: function(data) {
//
//        if(data==="success"){
//
//            swal("Successfull","Your data has been inserted.","success")
//
//        }
//        else if(data==="exist")
//        {
//              swal("Exist","Your data Already Exist.",exist)
//
//        }
//        else
//            {
//                swal("UnSuccessfull","Your data Already Exist.",error)
//
//            }
//        $('#ActiName').val("")
//            $('#ActiComm').val("")
//            $('#ActiSubComm').val("")
//          
//            var l = window.location;
//            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//            window.location.href =base_url+"/admin/AddCommand.jsp";
//     }
//    });
//}


//$("#update_Add_Command").click(function() {
//
//  ////alert("update save ............");
//    if(addCompanyCheck())
//    {
//        updateCommandSave();
//    }
//}
//
//
//------------------------------------------------------------------------
//function updateAddCommand(sr)
//{
//    ////alert("update called" + sr);
//    $.ajax({
//        url: "UpdateCommand", //action name of struts
//        type: "POST",
//        data: 'sr=' + sr,
//        success: function(data22) {
//            console.log("success delete command");
//
//            swal({
//                title: "Successfully",
//                text: "Record has Deleted..<br>",
//                type: "success",
//                width: 350,
//                height: 200,
//                confirmButtonText: "OK"
//            });
//        }
//
////               location.reload(true); //loads from server             
//    });
//
//}



function delete_command(sr)
{
    ////alert("delet called" + sr);
    $.ajax({
        url: "DelCommand", //action name of struts
        type: "POST",
        data: 'sr=' + sr,
        success: function(data22) {
            console.log("success delete command");

            swal({
                title: "Successfully",
                text: "Record has Deleted..<br>",
                type: "success",
                width: 350,
                height: 200,
                confirmButtonText: "OK",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/AddCommand.jsp";
                },
            });
        }

//               location.reload(true); //loads from server             
    });

}


window.onload = function() {
    console.log("onload js show material");
    $.ajax({
        url: "retriveCommandList", //action name of struts
        type: "POST",
       dataType: 'json',
        success: function(data22) {
            console.log("success show user");

            $('#dataTable1').DataTable({
                "paging": true,
                "info": false,
                "lengthMenu": [[10, 50, 100, 500, 1000], [25, 50, 100, 500, "Max"]],
                // "lengthMenu": [[10],[10]],
                "pageLength": 10,
                data: data22,
            });

        },
    });

    //----------------------------------   

    //-------------------------------------------
};

$("#submit_addcommand").click(function(e)
{


    $.ajax({
        url: "commandAdd", //action name of struts
        type: "POST",
        data: 'ActivName=' + $('#ActivName').val()
                + '&ActivComm=' + $('#ActivComm').val()
                + '&ActivSubComm=' + $('#ActivSubComm').val(),
        success: function(data22) {
            console.log(data22);
            if (data22 === 'successinsert') {
                swal({
                    title: "Successfully",
                    text: "Command Added Successfully",
                    type: "success",
                    width: 350,
                    height: 200,
                    confirmButtonClass: "btn btn-success",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/AddCommand.jsp";
                    },
                    confirmButtonText: "OK",
                })

            }
            else {
                swal({
                    title: "Error",
                    text: "Command Failed",
                    type: "error",
                    width: 350,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "Yes, Delete it!"
                })

            }

//swal("Success!", "Record has Updated", "success");

        }
    });


});


var callToolTip4 = function(fieldName, status) {

    alert("in validation")
    if (fieldName === "ActiName") {
        var errorMessage = "<span>Please Enter Activity Name<span>";
    } else if (fieldName === "ActiComm") {
        var errorMessage = "<span>Please Enter Activity Command<span>";
    }
    if (fieldName === "ActiSubComm") {
        var errorMessage = "<span>Please Enter Activity sub command<span>";
    }

    $("#" + fieldName).tooltip({
        trigger: 'manual',
        placement: 'top',
        title: errorMessage,
        animation: true,
        delay: 1000,
        html: true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }
}




function delete_departmentdevice(srno) {
    ////console.log("in delete fun " + srno)

    $.ajax({
        url: "deleteMaterial", //action name of struts
        type: "POST",
        data: 'srno=' + srno,
        success: function(data22) {
            ////console.log("success delete user");


        },
    });



    //----------------------------
    console.log("Hi notification");
    $.notifier({
        "message": "your notification message is here",
        "color1": "white",
        "color2": "black",
        "delay": 3
    });
    //--------------------------------
}
function resetdata() {
 
    $('#ActivName').val('');
    $('#ActivComm').val('');
    $('#ActivSubComm').val('');
    }
    
