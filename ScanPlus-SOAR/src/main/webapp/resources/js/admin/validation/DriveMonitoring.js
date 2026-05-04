
/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */




$(document).ready(function() {

    $("#dataTable1").DataTable();
    //alert("datatable ");
    var serviceUrl = "driveMonitoringDetails";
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
                                    title: "Edit"
                                },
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
                                    title: "Mode Of Access"
                                },
                                {
                                    title: "Function"
                                },
                                {
                                    title: "Folder Path"
                                },
                                {
                                    title: "Branch Name"
                                },
                                {
                                    title: "Group Name"
                                }
                            ],
                            "oLanguage": {// the caption next to the search box
                                "sSearch": "Search:"
                            },
                            buttons: ["copy", "excel", "pdf", "colvis"]
                        });


                    });
    $('#dataTable1').dataTable().fnDestroy();
});




var callToolTip88 = function(fieldName, status) {
    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    } else if (fieldName == "group_name") {
        var errorMessage = "<span>Please Select Group Name<span>";
    }
    else if (fieldName == "computer") {
        var errorMessage = "<span>Please Select Computer name<span>";
    }
    else if (fieldName == "folder_path") {
        var errorMessage = "<span>Please Enter Folder Path<span>";
    }
    else if (fieldName == "patherror") {
        $("#folder_path").tooltip('destroy');
        fieldName = "folder_path";
        var errorMessage = "<span>Invalid Folder Path<span>";
    }
    else if (fieldName == "application") {
        var errorMessage = "<span>Please Select Function<span>";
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
        callToolTip88('bname', 'show');
    }
    else {
        callToolTip88('bname', 'hide');
    }
});
$('#group_name').on('focusout', function() {
    var usertype = $('#group_name').val();

    if (usertype.trim() == "") {
        callToolTip88('group_name', 'show');
    }
    else {
        callToolTip88('group_name', 'hide');
    }
});
$('#computer').on('focusout', function() {
    var usertype = $('#pcname').val();

    callToolTip88('computer', 'destroy');
    if (usertype == "") {
        callToolTip88('computer', 'show');
    }
    else {
        callToolTip88('computer', 'hide');
    }
});
$('#folder_path').on('focusout', function() {
    var usertype = $('#folder_path').val();

    if (usertype.trim() == "") {
        callToolTip88('folder_path', 'show');
    }
    else if (!folderpath(usertype)) {

        callToolTip88('patherror', 'show');

    }
    else {
        callToolTip88('folder_path', 'hide');
    }
});

$('#application').on('focusout', function() {
    var usertype = $('#funct').val();

    callToolTip88('application', 'destroy');
    if (usertype == "") {
        callToolTip88('application', 'show');
    }
    else {
        callToolTip88('application', 'hide');
    }
});


$('#bname').on('focus', function() {
    callToolTip88('bname', 'destroy');
});
$('#group_name').on('focus', function() {
    callToolTip88('group_name', 'destroy');
});
$('#computer').on('focus', function() {
    callToolTip88('computer', 'destroy');
});
$('#folder_path').on('focus', function() {
    callToolTip88('folder_path', 'destroy');
    callToolTip88('patherror', 'destroy');
});
$('#application').on('focus', function() {
    callToolTip88('application', 'destroy');
});


var addDriveCheck = function() {

    indexError = 0;

    var radios = document.getElementsByName("branch");




    if (radios[0].checked == true)
    {

        if ($('#bname').val().trim() === '') {
            //      alert("in check function in if");
            callToolTip88('bname', 'show');
            if (indexError == 0) {

            }
            indexError = indexError + 1;
        }
    }
    else
    {



        if ($('#group_name').val().trim() === '') {
            //      alert("in check function in if");
            callToolTip88('group_name', 'show');
            if (indexError == 0) {

            }
            indexError = indexError + 1;
        }

    }




//    var  branchchks = document.getElementsByName('pcname');
//
//    if(branchchks.length<0)
//    {
//
//
//        callToolTip88('pcname', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }

    var computer = $('#pcname').val();
    if (computer.length == 0) {
        callToolTip88('computer', 'show');
        if (indexError == 0)
        {
        }
        indexError = indexError + 1;
    }
    else {
        callToolTip88('computer', 'hide');
    }

//    var  functchchks = document.getElementsByName('funct');
//    if(functchchks.length<0)
//    {
//        callToolTip1('funct', 'show');
//        if (indexError == 0) {
//        }
//        indexError = indexError + 1;
//    }


    var funv = $('#funct').val();
    if (funv.length == 0) {
        callToolTip88('application', 'show');
        if (indexError == 0)
        {
        }
        indexError = indexError + 1;
    }
    else {
        callToolTip88('application', 'hide');
    }


    if ($('#folder_path').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip88('folder_path', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
    }
    else if (!folderpath($('#folder_path').val())) {
        // alert(indexerror)
        callToolTip88('patherror', 'destroy');
        indexError = indexError + 1;
    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}
var addDriveMonitoringSave = function() {
    //   alert("after submit ")

    var serviceUrl = "addDriveMonitoring";
    //  alert(serviceUrl)
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "bname=" + $('#bname').val()
                + "&group_name=" + $('#group_name').val()
                + "&pcname=" + $('#pcname').val()
                + "&mode_access=" + $('#mode_access').val()
                + "&funct=" + $('#funct').val()
                + "&folder_path=" + $('#folder_path').val(),
        success: function(data) {
            if (data == "success") {
                swal({
                    title: "Successfully!",
                    text: "Record Insert successfully!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/Parameters/DriveMonitoring.jsp";
                    }
                })
            }

            else if (data == "update") {
                swal({
                    title: "Successfully!",
                    text: "Record Update successfully!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/Parameters/DriveMonitoring.jsp";
                    }
                })
            }


            else {

                swal({
                    title: "Unsuccessfull!",
                    text: "Record not updated!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/Parameters/DriveMonitoring.jsp";
                    }
                })
            }

        }
    })
}

$("#submit-btn").click(function() {
    // alert("on submit");

    if (!addDriveCheck())
    {
        event.preventDefault();
    } else if (addDriveCheck())
    {
        // alert("save function");
        addDriveMonitoringSave();
    }


}).show();

//delete the data

function deleteData_drivemonitoring(srno) {
    //alert(srno);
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

        var serviceUrl = "deleteDriveMonitoring";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'srno=' + srno

        }).done(function(data) {

            if (data == "success") {
                swal({
                    title: "Deleted!",
                    text: "Record Deleted successfully!",
                    type: "success",
                    width: 300,
                    height: 250,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/Parameters/DriveMonitoring.jsp";
                    }
                })
            }
        });
    })
}


function update_drivemonitoring(id) {
    var str1 = "Mode of Access";
    var str2 = "Functions";
    var str3 = "Folder Path";
    $.ajax({
        type: 'POST',
        url: 'updateDriveMonitorRow',
        data: 'id=' + id
    }).done(function(data) {
        //alert(data)
        if (data == null) {

            $('#error').val("Data not found");

        } else {
            var userData = data;
            userData = data.split("`");
            $('#pcnameUpdate').val(userData[0]);
            $('#ipaddressupdate').val(userData[1]);
            $('#branchUpdate').val(userData[2]);
            $('#groupUpdate').val(userData[3]);
            $('#mode_access_update').val(userData[4]);
            $('#funct_update').val(userData[5]);
            $('#folder_path_update').val(userData[6]);
            //  alert(userData[4]);
//            if(userData[4]==str1)
//            {
//                $('#mode_access_update').val(userData[5]);
//                $('#funct_update').val("");
//                $('#folder_path_update').val("");
//                $( "#mode_qwerty" ).show( "fast", function() {
//                    //  alert("Hiiiiii")
//                    });
//                $( "#funct_qwerty" ).hide( "fast", function() {
//                    //  alert("Hiiiiii")
//                    });
//                $( "#folder_qwerty" ).hide( "fast", function() {
//                    // alert("Hiiiiii")
//                    });
//
//
//            }
//            else if(userData[4]==str2)
//            {
//                $('#funct_update').val(userData[5]);
//                $('#folder_path_update').val("");
//                $('#mode_access_update').val("");
//                $( "#funct_qwerty" ).show( "fast", function() {
//                    //  alert("Hiiiiii")
//                    });
//                $( "#folder_qwerty" ).hide( "fast", function() {
//                    // alert("Hiiiiii")
//                    });
//                $( "#mode_qwerty" ).hide( "fast", function() {
//                    // alert("Hiiiiii")
//                    });
//            }
//            else if(userData[4]==str3)
//            {
//                $('#folder_path_update').val(userData[5]);
//                $('#mode_access_update').val("");
//                $('#funct_update').val("");
//                $( "#folder_qwerty" ).show( "fast", function() {
//                    //  alert("Hiiiiii")
//                    });
//                $( "#mode_qwerty" ).hide( "fast", function() {
//                    //alert("Hiiiiii")
//                    });
//                $( "#funct_qwerty" ).hide( "fast", function() {
//                    //alert("Hiiiiii")
//                    });
//            }

            //alert(userData[6])

            $('#sr_no').val(userData[7]);

            $("#modelDriveMonitoring").modal("show");

            callToolTip88('bname', 'destroy');
            callToolTip88('group_name', 'destroy');
            callToolTip88('folder_path', 'destroy');

            callToolTip88('computer', 'destroy');
            callToolTip88('application', 'destroy');

            callToolTip77('folder_path_update', 'destroy');
        }
        // }

    });

}


var callToolTip77 = function(fieldName, status) {
    if (fieldName == "mode_access_update'") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter MODE ACCESS(%)<span>";
    }

    else if (fieldName == "funct_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter FUNCTION(%)<span>";
    }


    if (fieldName == "folder_path_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Folder Path<span>";
    }

    else if (fieldName == "folderpathupdateerror") {
        $("#folder_path_update").tooltip('destroy');
        fieldName = "folder_path_update";
        var errorMessage = "<span>Invalid Folder Path<span>";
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

    }

    else {
        $("#" + fieldName).tooltip('hide');
    }
}
//focus out
$('#mode_access_update').on('focusout', function() {
    var usertype = $('#mode_access_update').val();

    if (usertype.trim() == "") {
        callToolTip77('mode_access_update', 'show');
    }
    else {
        callToolTip77('mode_access_update', 'hide');
    }
});

$('#funct_update').on('focusout', function() {
    var usertype = $('#funct_update').val();

    if (usertype.trim() == "") {
        callToolTip77('funct_update', 'show');
    }
    else {
        callToolTip77('funct_update', 'hide');
    }
});


$('#folder_path_update').on('focusout', function() {
    var usertype = $('#folder_path_update').val();

    if (usertype.trim() == "") {
        callToolTip77('folder_path_update', 'show');
    }
    else if (!folderpath(usertype)) {

        callToolTip77('folderpathupdateerror', 'show');

    }
    else {
        callToolTip77('folder_path_update', 'hide');
    }
});




var updateDriveCheck = function() {


    indexError = 0;
    if ($('#mode_access_update').val().trim() !== '') {
        //      alert("in check function in if");
        callToolTip77('mode_access_update', 'show');
        if (indexError == 0) {

        }
        indexError = 0;
    }

    else if ($('#funct_update').val().trim() !== '') {
        //      alert("in check function in if");
        callToolTip77('funct_update', 'show');
        if (indexError == 0) {

        }
        indexError = 0;
    }


    if ($('#folder_path_update').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip77('folder_path_update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!folderpath($('#folder_path_update').val())) {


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


$("#update_drivemonitoring_btn").click(function() {

    if (!updateDriveCheck())
    {
        event.preventDefault();
    } else if (updateDriveCheck())
    {
        // alert("save function");
        updateDriveMonitoringSave22();
    }



}).show();



function updateDriveMonitoringSave22() {

    $.ajax({
        type: 'POST',
        url: 'afterUpdateDriveMonitoring',
        data: "pcnameUpdate=" + $('#pcnameUpdate').val()
                + "&ipaddressupdate=" + $('#ipaddressupdate').val()
                + "&branchUpdate=" + $('#branchUpdate').val()
                + "&groupUpdate=" + $('#groupUpdate').val()
                + "&mode_access_update=" + $('#mode_access_update').val()
                + "&funct_update=" + $('#funct_update').val()
                + "&folder_path_update=" + $('#folder_path_update').val()
                + "&sr_no=" + $('#sr_no').val(),
        success: function(data) {

            if (data == "success") {
                swal({
                    title: "Successfully!",
                    text: "Record Updated successfully!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/Parameters/DriveMonitoring.jsp";
                    }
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
                })
            }
            $('#pcnameUpdate').val("")
            $('#ipaddressupdate').val("")
            $('#groupUpdate').val("")
            $('#branchUpdate').val("")
            $('#mode_access_update').val("")
            $('#funct_update').val("")
            $('#folder_path_update').val("")
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href = base_url + "/admin/Parameters/DriveMonitoring.jsp";

        }
    })
}
function folderpath(path)
{
    var folder = /^[a-zA-Z]:\\|\/(\w+\\)*\w*$/;
    console.log(folder.test(path));
    return folder.test(path);

}

//function checkBranch(bname)
//{
//
//
//
//    $.ajax({
//
//        type : 'POST',
//        url : 'checkBranch' ,
//        data :"bname="+bname
//    }).done(function(data) {
//
//        if(data=="success")
//        {
//            //CompanyCheck();
//            swal({
//                title:"Exist!",
//                text:"Branch Name Already Exist!",
//                type:"success",
//                width: 300
//
//
//            })
//
//            $('#bname').val(" ");
//
//        }
//        else
//        {
//
//    }
//    });
//
//
//
//}


$("#resetbtn").click(function() {

    $('#bname').val("");
    $('#folder_path').val("");
    callToolTip88('bname', 'destroy');
    callToolTip88('group_name', 'destroy');
    callToolTip88('folder_path', 'destroy');

    callToolTip88('computer', 'destroy');
    callToolTip88('application', 'destroy');

    $("#pcname option:selected").prop("selected", false);
    $("#pcname").multiselect('refresh');

    $("#funct option:selected").prop("selected", false);
    $("#funct").multiselect('refresh');

    $("#branch_wise").show("slow", function() {
    });
    brach_name();
    $("#group_wise").hide("fast", function() {
    });

}).show();