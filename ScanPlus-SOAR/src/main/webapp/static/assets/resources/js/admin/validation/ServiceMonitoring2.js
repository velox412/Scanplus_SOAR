/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

$(document).ready(function() {
    listing();
});

function listing() {
    $(document).ready(function() {

        $("#dataTable1").DataTable();
    //alert("datatable ");
        var serviceUrl = "serviceMonitoringDetails";
        $.ajax(
                {
                    type: 'POST',
                    url: serviceUrl,
                    dataType: 'json'

                })
                .done(
                        function(data) {
                            console.log("group" + data);
                            //   alert(data);
                            var a = $("#dataTable1").DataTable({
                                lengthChange: !1,
                                "processing": true,
                                // "dom": 'rt',
                                "pageLength": 10,
                                data: data,
                                columns: [
                                    
                                    {
                                        title: "Delete"
                                    },
                                    {
                                        title: "Sr No"
                                    },
                                    {
                                        title: "PC Name"
                                    },
                                    {
                                        title: "IP Address"
                                    },
                                    {
                                        title: "Service Name"
                                    },
                                    {
                                        title: "Type"
                                    },
                                    {
                                        title: "Branch Name"
                                    }
    //                                ,
    //                                {
    //                                    title: "Group Name"
    //                                }


                                ],
                                "oLanguage": {// the caption next to the search box
                                    "sSearch": "Search:"
                                },
                                buttons: ["copy", "excel", "pdf", "colvis"]
                            });


                        });
        $('#dataTable1').dataTable().fnDestroy();
    });

}


var callToolTip1 = function(fieldName, status) {
    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    } else if (fieldName == "group_name") {
        var errorMessage = "<span>Please Select Group Name<span>";
    }
    else if (fieldName == "pcname") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }
    else if (fieldName == "service_name") {
        var errorMessage = "<span>Please Enter Service Name<span>";
    }
    else if (fieldName == "type") {
        var errorMessage = "<span>Please Select Type<span>";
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
//focus out
$('#bname').on('focusout', function() {
    var usertype = $('#bname').val();

    if (usertype.trim() == "") {
        callToolTip1('bname', 'show');
    }
    else {
        callToolTip1('bname', 'hide');
    }
});


$('#group_name').on('focusout', function() {
    var usertype = $('#group_name').val();

    if (usertype.trim() == "") {
        callToolTip1('group_name', 'show');
    }
    else {
        callToolTip1('bname', 'hide');
    }
});

$('#pcname').on('focusout', function() {
    var usertype = $('#pcname').val();

    if (usertype.trim() == "") {
        callToolTip1('pcname', 'show');
    }
    else {
        callToolTip1('pcname', 'hide');
    }
});

$('#service_name').on('focusout', function() {
    var usertype = $('#service_name').val();

    if (usertype.trim() == "") {
        callToolTip1('service_name', 'show');
    }
    else {
        callToolTip1('service_name', 'hide');
    }
});


$('#type').on('focusout', function() {
    var usertype = $('#type').val();

    if (usertype.trim() == "") {
        callToolTip1('type', 'show');
    }
    else {
        callToolTip1('type', 'hide');
    }
});


$('#bname').on('focus', function() {
    callToolTip1('bname', 'destroy');
});
$('#pcname').on('focus', function() {
    callToolTip1('pcname', 'destroy');
});
$('#group_name').on('focus', function() {
    callToolTip1('group_name', 'destroy');
});

$('#service_name').on('focus', function() {
    callToolTip1('service_name', 'destroy');
});


$('#type').on('focus', function() {
    callToolTip1('type', 'destroy');
});

var addServiceCheck = function() {

    indexError = 0;

    var radios = document.getElementsByName("branch");




    if (radios[0].checked == true)
    {

        if ($('#bname').val().trim() === '') {
            //      alert("in check function in if");
            callToolTip1('bname', 'show');
            if (indexError == 0) {

            }
            indexError = indexError + 1;
        }
    }
    else
    {



        if ($('#group_name').val().trim() === '') {
            //      alert("in check function in if");
            callToolTip1('group_name', 'show');
            if (indexError == 0) {

            }
            indexError = indexError + 1;
        }

    }


    var branchchks = document.getElementsByName('pcname');

    if (branchchks.length < 0)
    {


        callToolTip1('pcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if ($('#service_name').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('service_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#type').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('type', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }



    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}
var addServiceMonitoringSave = function() {
//    alert("after submit ")
    $('#spinner1').show();

    var serviceUrl = "addServiceMonitoring2";
//alert("pcname=" + $('#pcname').val()
//        + "&group_name=" + $('#group_name').val()
//        +"&bname=" + $('#bname').val()
//        +"&mode_access=" + $('#mode_access').val()
//        +"&appname=" + $('#appname').val()
//        )
//    alert(serviceUrl)
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data: "pcname=" + $('#pcname').val()
                + "&group_name=" + $('#group_name').val()
                + "&bname=" + $('#bname').val()
                + "&service_name=" + $('#service_name').val()
                + "&type=" + $('#type').val(),
        success: function(data) {
            listing();
            $('#spinner1').hide();
//        alert(data)
            $('#external_usb').modal({
                show: true
            });
            var table = $("#external_usb_param").DataTable({
                'data': data,
                'paging': true,
                'destroy': true,
                'lenghchange': false,
            });
            $('#bname').val("");
            $('#service_name').val("");
            $('#type').val("");
            $("#pcname option:selected").prop("selected", false);
            $("#pcname").multiselect('refresh');
            $("#branch_wise").show("slow", function() {
            });
            brach_name();
            $("#group_wise").hide("fast", function() {
            });            
        }
    });
}

//$("#submit-btn").click(function() {
//    
//    
//    if(!addServiceCheck())
//    {
//        event.preventDefault();
//    }else if(addServiceCheck())
//    {
//        // alert("save function");
//        addServiceMonitoringSave();
//    }
//    
//  
//}).show();

//delete the data
//$("#submit-btn").click(function() {    
//    addServiceMonitoringSave();    
//}).show();
function deleteData_servicemonitoring(srno) {

    swal({
        title: "Are you sure?",
        text: "You want to delete?<br>",
        type: "warning",
        width: 350,
        height: 200,
        showCancelButton: !0,
        confirmButtonClass: "btn btn-success",
        cancelButtonClass: "btn btn-danger m-l-10",
        confirmButtonText: "Yes, Delete it!"
    }).then(function() {
        $("#" + srno).show();
        var serviceUrl = "deleteServiceMonitoring";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'srno=' + srno

        }).done(function(data) {
            $("#" + srno).hide();


            if (data == "success") {
                swal({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    type: "success",
                    width: 350,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function(){
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/Parameters/ServiceMonitoring2.jsp";
               }
            })

            }else {
                swal({                    
                    text: "Client Not Communicating",
                    type: "warning",
                    width: 350,
                    height: 200,
                    showCancelButton: !0,                    
                    confirmButtonClass: "btn btn-success",
//                    preConfirm: function(){
//                    var l = window.location;
//                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                    window.location.href = base_url + "/admin/Parameters/ServiceMonitoring2.jsp";
//               }
            })
                
            }
        });
    })
}


function update_servicemonitoring(id) {

    $.ajax({
        type: 'POST',
        url: 'updateServiceMonitorRow',
        data: 'id=' + id
    }).done(function(data) {
        $("#modelServiceMonitoring").modal("show");
        if (data == null) {

            $('#error').val("Data not found");

        } else {
            var userData = data.split("`");
            $('#pcnameUpdate').val(userData[0]);
            $('#ipaddressupdate').val(userData[1]);
            $('#branchUpdate').val(userData[2]);
//            $('#groupUpdate').val(userData[3]);
            $('#service_name_update').val(userData[3]);
            $('#type_update').val(userData[4]);
            // $('#folder_path_update').val(userData[6]);
            $('#sr_no').val(userData[5]);
//            $("#modelServiceMonitoring").modal("show");
            var a = userData[6];
            if (a = 'undefined')
            {
                $('#groupUpdateffffff').val('NA')
            } else
            {
                $('#groupUpdateffffff').val(userData[6])
            }
        }


    });

}

var callToolTip2 = function(fieldName, status) {

    if (fieldName == "service_name_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Service Name<span>";
    }

    else if (fieldName == "type_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Type<span>";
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
//focus out


$('#service_name_update').on('focusout', function() {
    var usertype = $('#service_name_update').val();

    if (usertype.trim() == "") {
        callToolTip2('service_name_update', 'show');
    }
    else {
        callToolTip2('service_name_update', 'hide');
    }
});

$('#type_update').on('focusout', function() {
    var usertype = $('#type_update').val();

    if (usertype.trim() == "") {
        callToolTip2('type_update', 'show');
    }
    else {
        callToolTip2('type_update', 'hide');
    }
});








var updateServiceCheck = function() {


    indexError = 0;


    if ($('#service_name_update').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip2('service_name_update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#type_update').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip2('type_update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }



    if (indexError > 0) {
        return false;

    } else {
        return true;
    }


}





$("#update_servicemonitoring_btn").click(function() {

    if (!updateServiceCheck())
    {
        event.preventDefault();
    } else if (updateServiceCheck())
    {
        // alert("save function");
        updateServiceMonitoringSave();
    }



}).show();



function updateServiceMonitoringSave() {
//alert("Onclick btn")
//    $('#cnameupdate').val();
//    $('#addressupdate').val();
//    $('#contactnoupdate').val();
//    $('#emailidupdate').val();
//    $('#websiteupdate').val();
//    $('#sr_no').val();



    $.ajax({
        type: 'POST',
        url: 'afterUpdateServiceMonitoring',
        data: "pcnameUpdate=" + $('#pcnameUpdate').val()
                + "&ipaddressupdate=" + $('#ipaddressupdate').val()
                + "&branchUpdate=" + $('#branchUpdate').val()
                 + "&groupUpdate=" + $('#groupUpdate').val()
                + "&service_name_update=" + $('#service_name_update').val()
                + "&type_update=" + $('#type_update').val()
                // + "&folder_path_update=" + $('#folder_path_update').val()
                + "&sr_no=" + $('#sr_no').val(),
        success: function(data) {
alert("success..."+data)
            if (data == "success") {
                swal({
                    title: "Successfully!",
                    text: "Record Updated successfully!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10"
                }).then(function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/Parameters/ServiceMonitoring2.jsp";
                })
            } else {

                swal({
                    title: "Unsuccessfull!",
                    text: "Record not updated!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10"
                }).then(function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/Parameters/ServiceMonitoring2.jsp";
                })
            }
            $('#pcnameUpdate').val("")
            $('#ipaddressupdate').val("")
            $('#groupUpdate').val("")
            $('#branchUpdate').val("")
            $('#mode_access_update').val("")
            $('#funct_update').val("")
            $('#folder_path_update').val("")
            

        }
    })
}
//---------------------------on Submitbutton---------------------
$("#submit-btn").click(function() {
    if (!validate()) {
        event.preventDefault();
    }
    else {
        addServiceMonitoringSave();
    }
}).show();


//-------------------------Validation-------------------------------

function validate()
{
//    alert("In Validate Method()....")
    indexError = 0;
    if ($('#bname').val().trim() === '') {

        callToolTip231('bname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    var selectedValues = [];
    $("#computer :selected").each(function() {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip231('computer', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }

    if ($('#service_name').val() === '') {

        callToolTip231('service_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#type').val().trim() === '') {

        callToolTip231('type', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}

//------------focusout----------
$('#bname').on('focusout', function() {
    var usertype = $('#bname').val();
    if (usertype.trim() == "") {
        callToolTip231('bname', 'show');
    }
    else {
        callToolTip231('bname', 'hide');
    }
});

$('#computer').on('focusout', function() {
    var usertype = $('#pcname').val();

    if ($('#pcname').find(":selected").text() == "") {
        callToolTip231('computer', 'hide');
    }
    else if ($('#pcname').val() === "")
    {
        callToolTip231('computer', 'show');
    }
});

$('#service_name').on('focusout', function() {
    var usertype = $('#service_name').val();
    if (usertype.trim() == "") {
        callToolTip231('service_name', 'show');
    }
    else {
        callToolTip231('service_name', 'hide');
    }
});

$('#type').on('focusout', function() {
    var usertype = $('#type').val();
    if (usertype.trim() == "") {
        callToolTip231('type', 'show');
    }
    else {
        callToolTip231('type', 'hide');
    }
});
//----------FOCUS - END----------

//--------------ON FOCUS--------

$('#bname').on('focus', function() {
    callToolTip231('bname', 'destroy');
});

$('#type').on('focus', function() {
    callToolTip231('type', 'destroy');
});
$('#service_name').on('focus', function() {
    callToolTip231('service_name', 'destroy');
});

$('#computer').on('focus', function() {
    callToolTip231('computer', 'destroy');
});
//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip231 = function(fieldName, status) {

    if (fieldName == "bname") {
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    if (fieldName == "computer") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }
    if (fieldName == "service_name") {
        var errorMessage = "<span>Please Select Service Name<span>";

    }
    if (fieldName == "type") {
        var errorMessage = "<span>Please Select Type<span>";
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
//---------------reset code----------------------
$("#resetbtn").click(function() {

    callToolTip1('bname', 'destroy');
    callToolTip1('group_name', 'destroy');
    callToolTip1('pcname', 'destroy');
    callToolTip1('service_name', 'destroy');
    callToolTip1('type', 'destroy');
    callToolTip231('bname', 'destroy');
    callToolTip231('computer', 'destroy');
    callToolTip231('service_name', 'destroy');
    callToolTip231('type', 'destroy');
    $('#bname').val("");
    $('#service_name').val("");
    $('#type').val("");
    $("#pcname option:selected").prop("selected", false);
    $("#pcname").multiselect('refresh');
    $("#branch_wise").show("slow", function() {
    });
    brach_name();
    $("#group_wise").hide("fast", function() {
    });


}).show();

//
//$("#update_servicemonitoring_btn").click(function() {
//
////    if (!updateServiceCheck())
////    {
////        event.preventDefault();
////    } else if (updateServiceCheck())
////    {
//        // alert("save function");
//        updateServiceMonitoringSave();
////    }
//
//
//
//}).show();