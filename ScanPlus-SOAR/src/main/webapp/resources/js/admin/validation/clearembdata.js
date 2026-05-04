
/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



function listing() {
$(document).ready(function() {

    $("#dataTable1").DataTable();
    //alert("datatable ");
    var serviceUrl = "driveMonitoringDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'
         
    })
    .done(
        function(data) {
            console.log("group"+data);
            //   alert(data);
            var a = $("#dataTable1").DataTable({
                lengthChange : !1,
                "processing" : true,
                "scrollX": true,
                // "dom": 'rt',
                "pageLength" : 10,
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

                "oLanguage" : { // the caption next to the search box
                    "sSearch" : "Search:"
                },
                buttons : [ "copy","excel", "pdf", "colvis" ]
            });


        });
    $('#dataTable1').dataTable().fnDestroy();
});

}

//
//var callToolTip88 = function(fieldName, status) {
//    if (fieldName == "bname") {
//        //$("#email").tooltip('destroy');
//        var errorMessage = "<span>Please Select Branch Name<span>";
//    }else if (fieldName == "group_name") {
//        var errorMessage = "<span>Please Select Group Name<span>";
//    }
//    else if (fieldName == "computer") {
//        var errorMessage = "<span>Please Select Computer name<span>";
//    }
//    else if (fieldName == "folder_path") {
//        var errorMessage = "<span>Please Enter Folder Path<span>";
//    }
//    else if (fieldName == "patherror") {
//        $("#folder_path").tooltip('destroy');
//        fieldName = "folder_path";
//        var errorMessage = "<span>Invalid Folder Path<span>";
//    }
//    else if (fieldName == "application") {
//        var errorMessage = "<span>Please Select Function<span>";
//    }
//
//
//
//
//    $("#" + fieldName).tooltip({
//        trigger : 'manual',
//        placement : 'top',
//        title : errorMessage,
//        animation : true,
//        delay : 1000,
//        html : true
//    });
//
//    if (status == "show") {
//
//        $("#" + fieldName).tooltip('show');
//
//    } else {
//        $("#" + fieldName).tooltip('hide');
//    }
//}
//focus out
//$('#bname').on('focusout', function() {
//    var usertype = $('#bname').val();
//
//    if (usertype.trim() == "") {
//        callToolTip88('bname', 'show');
//    }
//    else{
//        callToolTip88('bname', 'hide');
//    }
//});
//$('#group_name').on('focusout', function() {
//    var usertype = $('#group_name').val();
//
//    if (usertype.trim() == "") {
//        callToolTip88('group_name', 'show');
//    }
//    else{
//        callToolTip88('group_name', 'hide');
//    }
//});
//$('#computer').on('focusout', function() {
//    var usertype = $('#pcname').val();
//
//    callToolTip88('computer', 'destroy');
//if (usertype == "") {
//        callToolTip88('computer', 'show');
//    }
//    else{
//        callToolTip88('computer', 'hide');
//    }
//});
//$('#folder_path').on('focusout', function() {
//    var usertype = $('#folder_path').val();
//
//    if (usertype.trim() == "") {
//        callToolTip88('folder_path', 'show');
//    }
//    else if (!folderpath(usertype)) {
//
//        callToolTip88('patherror', 'show');
//
//    }
//    else{
//        callToolTip88('folder_path', 'hide');
//    }
//});
//
//$('#application').on('focusout', function() {
//    var usertype = $('#funct').val();
//
//   callToolTip88('application', 'destroy');
//if (usertype == "") {
//        callToolTip88('application', 'show');
//    }
//    else{
//        callToolTip88('application', 'hide');
//    }
//});
//
//
//$('#bname').on('focus', function() {
//    callToolTip88('bname', 'destroy');
//});
//$('#group_name').on('focus', function() {
//    callToolTip88('group_name', 'destroy');
//});
//$('#computer').on('focus', function() {
//    callToolTip88('computer', 'destroy');
//});
//$('#folder_path').on('focus', function() {
//    callToolTip88('folder_path', 'destroy');
//    callToolTip88('patherror', 'destroy');
//});
//$('#application').on('focus', function() {
//    callToolTip88('application', 'destroy');
//});

var callToolTip88 = function(fieldName, status) {
    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }else if (fieldName == "group_name") {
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
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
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
    else{
        callToolTip88('bname', 'hide');
    }
});
$('#group_name').on('focusout', function() {
    var usertype = $('#group_name').val();

    if (usertype.trim() == "") {
        callToolTip88('group_name', 'show');
    }
    else{
        callToolTip88('group_name', 'hide');
    }
});
$('#computer').on('focusout', function() {
    var usertype = $('#pcname').val();

    callToolTip88('computer', 'destroy');
if (usertype == "") {
        callToolTip88('computer', 'show');
    }
    else{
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
    else{
        callToolTip88('folder_path', 'hide');
    }
});

$('#application').on('focusout', function() {
    var usertype = $('#funct').val();

   callToolTip88('application', 'destroy');
if (usertype == "") {
        callToolTip88('application', 'show');
    }
    else{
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

    
        if ($('#bname').val().trim() === '') {
            //      alert("in check function in if");
            callToolTip88('bname', 'show');
            if (indexError == 0) {

            }
            indexError = indexError + 1;
        }
    
  

//
//        if ($('#group_name').val().trim() === '') {
//            //      alert("in check function in if");
//            callToolTip88('group_name', 'show');
//            if (indexError == 0) {
//
//            }
//            indexError = indexError + 1;
//        }

   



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
    else{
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
    else{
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
var clearEmbDataSave = function() {
//                  alert("after submit ")

                    var serviceUrl = "ClearEmbData";
                    $('#spinner1').show();
                    //  alert(serviceUrl)
                    $.ajax({
                        type: 'POST',
                        url: serviceUrl,
                        dataType: 'json',
                        data: "bname=" + $('#bname').val()   
                                + "&pcname=" + $('#pcname').val()
                                + "&funct=" + $('#funct').val(),
                        success: function(data) {
                            $('#spinner1').hide();
//                       alert("data  :"+data)
                            $('#external_usb').modal({
                                show: true
                            });
                            var table = $("#external_usb_param").DataTable({
                                'data': data,
                                'paging': true,
                                'destroy': true,
                                'lenghchange': false,
                            });
                        }
                    })
                }

//$("#submit-btn").click(function() {
////     alert("on submit");
//    
////    if(!addDriveCheck())
////    {
////        event.preventDefault();
////    }else if(addDriveCheck())
////    {
//        listing();
//        // alert("save function");
//        addDriveMonitoringSave();
////    }
//
//
//}).show();



$("#submit-btn").click(function() {
//     alert("on submit");

//    if(!addDriveCheck())
//    {
//        event.preventDefault();
//    }else if(addDriveCheck())
//    {
//        // alert("save function");
//        listing();
        clearEmbDataSave();
//    }


}).show();



$("#refr").click(function() {
  
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    window.location.href =base_url+"/admin/Parameters/TruEmbTabModules.jsp";

}).show();


function deleteData_drivemonitoring(srno){
    //alert(srno);
    swal({
        title:"Are you sure?",
        text:"You want to delete?<br>",
        type:"warning",
        width:350,
        height:200,
        showCancelButton:!0,
        confirmButtonClass:"btn btn-success",
        cancelButtonClass:"btn btn-danger m-l-10",
        confirmButtonText:"Yes, Delete it!"
    }).then(function(){
        $("#"+srno).show();
        var serviceUrl="deleteDriveMonitoring";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {
            $("#"+srno).hide();
            if(data=="success"){
                swal({
                    title:"Deleted!",
                    text:"Record Deleted successfully!",
                    type:"success",
                    width: 300,
                    height:250,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/Parameters/Drive_Monitoring.jsp";
                    }
                })
            }
        });
    })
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
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    }

    else {
        $("#" + fieldName).tooltip('hide');
    }
}


$("#update_drivemonitoring_btn").click(function() {

    if(!updateDriveCheck()) {
        event.preventDefault();
    }else if(updateDriveCheck()) {
        // alert("save function");
        updateDriveMonitoringSave22();
    }



}).show();



function folderpath(path)
{
    var folder = /^[a-zA-Z]:\\|\/(\w+\\)*\w*$/;
    console.log(folder.test(path));
    return folder.test(path);

}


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

    $( "#branch_wise" ).show( "slow", function() {
        });
    brach_name();
    $( "#group_wise" ).hide( "fast", function() {
        });

}).show();



function update_drivemonitoring(id) {
    var str1="Mode of Access";
    var str2="Functions";
    var str3="Folder Path";
    $.ajax({
        type : 'POST',
        url : 'updateDriveMonitorRow',
        data :'id='+id
    }).done(function(data) {
        //alert(data)
        if(data==null){

            $('#error').val("Data not found");

        }else{
            var userData=data;
            userData=data.split("`");
            $('#pcnameUpdate').val(userData[0]);
            $('#ipaddressupdate').val(userData[1]);
            $('#branchUpdate').val(userData[2]);
            $('#groupUpdate').val(userData[3]);
            $('#mode_access_update').val(userData[4]);
            $('#funct_update').val(userData[5]);
            $('#folder_path_update').val(userData[6]);
  

            $('#sr_no').val(userData[7]);

            $("#modelDriveMonitoring").modal("show");
  
        }

    });

}




function updateDriveMonitoringSave22() {
// alert("Hi")
    $.ajax({

        type : 'POST',
        url : 'afterUpdateDriveMonitoring',
        data : "pcnameUpdate=" + $('#pcnameUpdate').val()
        + "&ipaddressupdate=" + $('#ipaddressupdate').val()
        + "&branchUpdate=" + $('#branchUpdate').val()
        + "&groupUpdate=" + $('#groupUpdate').val()
        + "&mode_access_update=" + $('#mode_access_update').val()
        + "&funct_update=" + $('#funct_update').val()
        + "&folder_path_update=" + $('#folder_path_update').val()
        + "&sr_no=" + $('#sr_no').val(),
        success: function(data) {

            if(data=="success"){
                swal({
                    title:"Successfully!",
                    text:"Record Updated successfully!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10",
                     preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/Parameters/Drive_Monitoring.jsp";
                    }
                })
            }else{

                swal({
                    title:"Unsuccessfull!",
                    text:"Record not updated!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/Parameters/Drive_Monitoring.jsp";
                    }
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


var updateDriveCheck = function() {

    indexError = 0;

    var selectedValues = [];    
    $("#funct_update :selected").each(function(){
        selectedValues.push($(this).val()); 
    });
   
    if(selectedValues.toString()==='') {       
        callToolTip121('fn', 'show');        
        indexError = indexError + 1;             
    }
    
    if ($('#folder_path_update').val().trim() === '') {
        callToolTip121('folder_path_update', 'show');        
        indexError = indexError + 1;
    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
};


$('#folder_path_update').on('focusout', function() {
    var usertype = $('#folder_path_update').val();

    if (usertype.trim() == "") {
        callToolTip121('folder_path_update', 'show');
    }
    else{
        callToolTip121('folder_path_update', 'hide');
    }
});

$('#fn').on('focusout', function () {
       var usertype = $('#funct_update').val();

    if ($('#funct_update').find(":selected").text() == "") {
        callToolTip121('fn', 'hide');
    }
    else if ($('#funct_update').val() === "")
    {
        callToolTip121('fn', 'show');
    }
});





$('#folder_path_update').on('focus', function() {
    callToolTip121('folder_path_update', 'destroy');
});

$('#fn').on('focus', function() {
    callToolTip121('fn', 'destroy');
});


var callToolTip121 = function(fieldName, status) {
     
    if (fieldName == "fn") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter FUNCTION(%)<span>";
    }


    if (fieldName == "folder_path_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Folder Path<span>";
    }

    $("#" + fieldName).tooltip({
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    }

    else {
        $("#" + fieldName).tooltip('hide');
    } 
}