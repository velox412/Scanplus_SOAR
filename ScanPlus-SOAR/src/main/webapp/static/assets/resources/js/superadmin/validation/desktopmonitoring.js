

$(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "getDesktopDet";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'
    })
    .done(
        function(data) {
            // console.log("SHITAL="+data);
            var a = $("#dataTable1").DataTable({

                lengthChange : !1,
                "processing" : true,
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
                    title: "Branch Name"
                },
                {
                    title: "Restricted Application"
                }
                ,
                {
                    title: "Restricted Website"
                }
                ,
                {
                    title: "Exceed Drive"
                }
                ,
                {
                    title: "Exceed RAM"
                }
                ,
                {
                    title: "Exceed CPU"
                }
                ,
                {
                    title: "Internet Disconnected"
                }
                ,
                {
                    title: "Install Apps"
                }
                ,
                {
                    title: "Uninstall Apps"
                }
                ,
                {
                    title: "Antivirus Out Of Date"
                }
                ,
                {
                    title: "External USB"
                }
                ],

                "oLanguage" : { // the caption next to the search box
                    "sSearch" : "Search:"
                },
                buttons : [ "copy","excel", "pdf", "colvis" ]
            });

            a.buttons().container().appendTo(
                "#datatable-buttons_wrapper .col-md-6:eq(0)")
        });
    $('#dataTable1').dataTable().fnDestroy();
});


var callToolTip005 = function(fieldName, status) {

    if (fieldName == "regionN") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Branch Name<span>";
    }else if (fieldName == "regionA") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Restricted App<span>";
    }
    else if (fieldName == "regionW") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Restricted Website<span>";
    }
     else if (fieldName == "weberror") {
        $("#regionW").tooltip('destroy');
        fieldName = "regionW";
        var errorMessage = "<span>Invalid Website<span>";
         $("#regionW").tooltip('destroy');
    }
    else if (fieldName == "exceedD") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Exceed Drive<span>";
    }
    else if (fieldName == "exceedR") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Exceed RAM<span>";
    }
    else if (fieldName == "exceedC") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Exceed CPU<span>";
    }
    else if (fieldName == "internet") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Internet Status<span>";
    }
    else if (fieldName == "instal") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Install Application<span>";
    }
    else if (fieldName == "uninstall") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Uninstall Application<span>";
    }
    else if (fieldName == "anti") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Antivirus Status<span>";
    }
    else if (fieldName == "external") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter External USB<span>";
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
$('#regionN').on('focusout', function() {
    var usertype = $('#regionN').val();

    if (usertype.trim() == "") {
        callToolTip005('regionN', 'show');
    }
    else{
        callToolTip005('regionN', 'hide');
    }
});
$('#regionA').on('focusout', function() {
    var usertype = $('#regionA').val();

    if (usertype.trim() == "") {
        callToolTip005('regionA', 'show');
    }
    else{
        callToolTip005('regionA', 'hide');
    }
});
//$('#regionW').on('focusout', function() {
//    var usertype = $('#regionW').val();
//
//    if (usertype.trim() == "") {
//        callToolTip005('regionW', 'show');
//    }
//    else{
//        callToolTip005('regionW', 'hide');
//    }
//});
$('#regionW').on('focusout', function() {
    var web = $('#regionW').val();

    if (web.trim() == "") {
        callToolTip005('regionW', 'show');
    }
     else if (!website(web)) {

        callToolTip005('weberror', 'show');

    }
    else{
        callToolTip005('regionW', 'hide');
    }
});
$('#exceedD').on('focusout', function() {
    var usertype = $('#exceedD').val();

    if (usertype.trim() == "") {
        callToolTip005('exceedD', 'show');
    }
    else{
        callToolTip005('exceedD', 'hide');
    }
});
$('#exceedR').on('focusout', function() {
    var usertype = $('#exceedR').val();

    if (usertype.trim() == "") {
        callToolTip005('exceedR', 'show');
    }
    else{
        callToolTip005('exceedR', 'hide');
    }
});
$('#exceedC').on('focusout', function() {
    var usertype = $('#exceedC').val();

    if (usertype.trim() == "") {
        callToolTip005('exceedC', 'show');
    }
    else{
        callToolTip005('exceedC', 'hide');
    }
});
$('#internet').on('focusout', function() {
    var usertype = $('#internet').val();

    if (usertype.trim() == "") {
        callToolTip005('internet', 'show');
    }
    else{
        callToolTip005('internet', 'hide');
    }
});
$('#instal').on('focusout', function() {
    var usertype = $('#instal').val();

    if (usertype.trim() == "") {
        callToolTip005('instal', 'show');
    }
    else{
        callToolTip005('instal', 'hide');
    }
});
$('#uninstall').on('focusout', function() {
    var usertype = $('#uninstall').val();

    if (usertype.trim() == "") {
        callToolTip005('uninstall', 'show');
    }
    else{
        callToolTip005('uninstall', 'hide');
    }
});
$('#anti').on('focusout', function() {
    var usertype = $('#anti').val();

    if (usertype.trim() == "") {
        callToolTip005('anti', 'show');
    }
    else{
        callToolTip005('anti', 'hide');
    }
});
$('#external').on('focusout', function() {
    var usertype = $('#external').val();

    if (usertype.trim() == "") {
        callToolTip005('external', 'show');
    }
    else{
        callToolTip005('external', 'hide');
    }
});
//------------------ Update focus out-----------------------

$('#regionNUpdate').on('focusout', function() {
    var usertype = $('#regionNUpdate').val();

    if (usertype.trim() == "") {
        callToolTipUpdate('regionNUpdate', 'show');
    }
    else{
        callToolTipUpdate('regionNUpdate', 'hide');
    }
});
$('#regionAUpdate').on('focusout', function() {
    var usertype = $('#regionAUpdate').val();

    if (usertype.trim() == "") {
        callToolTipUpdate('regionAUpdate', 'show');
    }
    else{
        callToolTipUpdate('regionAUpdate', 'hide');
    }
});
//$('#regionWUpdate').on('focusout', function() {
//    var usertype = $('#regionWUpdate').val();
//
//    if (usertype.trim() == "") {
//        callToolTipUpdate('regionWUpdate', 'show');
//    }
//    else{
//        callToolTipUpdate('regionWUpdate', 'hide');
//    }
//});
$('#regionWUpdate').on('focusout', function() {
    var web = $('#regionWUpdate').val();

    if (web.trim() == "") {
        callToolTipUpdate('regionWUpdate', 'show');
    }
    else if (!website(web)) {

        callToolTipUpdate('websiteupdateerror', 'show');

    }
    else{
        callToolTipUpdate('regionWUpdate', 'hide');
    }
});
$('#exceedDUpdate').on('focusout', function() {
    var usertype = $('#exceedDUpdate').val();

    if (usertype.trim() == "") {
        callToolTipUpdate('exceedDUpdate', 'show');
    }
    else{
        callToolTipUpdate('exceedDUpdate', 'hide');
    }
});
$('#exceedRUpdate').on('focusout', function() {
    var usertype = $('#exceedRUpdate').val();

    if (usertype.trim() == "") {
        callToolTipUpdate('exceedRUpdate', 'show');
    }
    else{
        callToolTipUpdate('exceedRUpdate', 'hide');
    }
});
$('#exceedCUpdate').on('focusout', function() {
    var usertype = $('#exceedCUpdate').val();

    if (usertype.trim() == "") {
        callToolTipUpdate('exceedCUpdate', 'show');
    }
    else{
        callToolTipUpdate('exceedCUpdate', 'hide');
    }
});
$('#internetUpdate').on('focusout', function() {
    var usertype = $('#internetUpdate').val();

    if (usertype.trim() == "") {
        callToolTipUpdate('internetUpdate', 'show');
    }
    else{
        callToolTipUpdate('internetUpdate', 'hide');
    }
});
$('#instalUpdate').on('focusout', function() {
    var usertype = $('#instalUpdate').val();

    if (usertype.trim() == "") {
        callToolTipUpdate('instalUpdate', 'show');
    }
    else{
        callToolTipUpdate('instalUpdate', 'hide');
    }
});
$('#uninstallUpdate').on('focusout', function() {
    var usertype = $('#uninstallUpdate').val();

    if (usertype.trim() == "") {
        callToolTipUpdate('uninstallUpdate', 'show');
    }
    else{
        callToolTipUpdate('uninstallUpdate', 'hide');
    }
});
$('#antiUpdate').on('focusout', function() {
    var usertype = $('#antiUpdate').val();

    if (usertype.trim() == "") {
        callToolTipUpdate('antiUpdate', 'show');
    }
    else{
        callToolTipUpdate('antiUpdate', 'hide');
    }
});
$('#externalUpdate').on('focusout', function() {
    var usertype = $('#externalUpdate').val();

    if (usertype.trim() == "") {
        callToolTipUpdate('externalUpdate', 'show');
    }
    else{
        callToolTipUpdate('externalUpdate', 'hide');
    }
});
//--------------------- End update focus out----------------------

$('#regionN').on('focus', function() {
    callToolTip005('regionN', 'destroy');
});

$('#regionA').on('focus', function() {
    callToolTip005('regionA', 'destroy');
});

$('#regionW').on('focus', function() {
    callToolTip005('regionW', 'destroy');
});

$('#exceedD').on('focus', function() {
    callToolTip005('exceedD', 'destroy');
});
$('#exceedR').on('focus', function() {
    callToolTip005('exceedR', 'destroy');
});
$('#exceedC').on('focus', function() {
    callToolTip005('exceedC', 'destroy');
});
$('#internet').on('focus', function() {
    callToolTip005('internet', 'destroy');
});
$('#instal').on('focus', function() {
    callToolTip005('instal', 'destroy');
});
$('#uninstall').on('focus', function() {
    callToolTip005('uninstall', 'destroy');
});
$('#anti').on('focus', function() {
    callToolTip005('anti', 'destroy');
});
$('#external').on('focus', function() {
    callToolTip005('external', 'destroy');
});
//------------------------ Focus update-----------------------
$('#regionNUpdate').on('focus', function() {
    callToolTipUpdate('regionNUpdate', 'destroy');
});
$('#regionAUpdate').on('focus', function() {
    callToolTipUpdate('regionAUpdate', 'destroy');
});
$('#regionWUpdate').on('focus', function() {
    callToolTipUpdate('regionWUpdate', 'destroy');
});
$('#exceedDUpdate').on('focus', function() {
    callToolTipUpdate('exceedDUpdate', 'destroy');
});
$('#exceedRUpdate').on('focus', function() {
    callToolTipUpdate('exceedRUpdate', 'destroy');
});
$('#exceedCUpdate').on('focus', function() {
    callToolTipUpdate('exceedCUpdate', 'destroy');
});
$('#internetUpdate').on('focus', function() {
    callToolTipUpdate('internetUpdate', 'destroy');
});
$('#instalUpdate').on('focus', function() {
    callToolTipUpdate('instalUpdate', 'destroy');
});
$('#uninstallUpdate').on('focus', function() {
    callToolTipUpdate('uninstallUpdate', 'destroy');
});
$('#antiUpdate').on('focus', function() {
    callToolTipUpdate('antiUpdate', 'destroy');
});
$('#externalUpdate').on('focus', function() {
    callToolTipUpdate('externalUpdate', 'destroy');
});

var callToolTipUpdate = function(fieldName, status) {

    if (fieldName == "regionNUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Branch Name<span>";
    }else if (fieldName == "regionAUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Restricted App<span>";
    }
    else if (fieldName == "regionWUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Restricted Web<span>";
    }
    else if (fieldName == "exceedDUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Exceed Drive<span>";
    }
    else if (fieldName == "exceedRUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Exceed RAM<span>";
    }
    else if (fieldName == "exceedCUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Exceed CPU<span>";
    }
    else if (fieldName == "internetUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Internet Status<span>";
    }
    else if (fieldName == "instalUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Install Application<span>";
    }
    else if (fieldName == "uninstallUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Uninstall Application<span>";
    }
    else if (fieldName == "antiUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Antivirus Status<span>";
    }
    else if (fieldName == "externalUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter External USB<span>";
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

var addDesktopCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#regionN').val().trim() === '') {
        callToolTip005('regionN', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#regionA').val().trim() === '') {
        callToolTip005('regionA', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
//    if ($('#regionW').val().trim() === '') {
//        callToolTip005('regionW', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//    else {
//
//        indexError = 0;
//    }
  if ($('#regionW').val().trim() === '') {
        callToolTip005('regionW', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

     else if (!website($('#regionW').val())) {

        callToolTip005('regionW', 'show');
        if(indexError == 0) {

        }

        indexError = indexError + 1;

    }
    if ($('#exceedD').val().trim() === '') {
        callToolTip005('exceedD', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#exceedR').val().trim() === '') {
        callToolTip005('exceedR', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#exceedC').val().trim() === '') {
        callToolTip005('exceedC', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#internet').val().trim() === '') {
        callToolTip005('internet', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#instal').val().trim() === '') {
        callToolTip005('instal', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#uninstall').val().trim() === '') {
        callToolTip005('uninstall', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#anti').val().trim() === '') {
        callToolTip005('anti', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#external').val().trim() === '') {
        callToolTip005('external', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}



var addDesktopSave = function() {
    //alert("add company")addCompany
    var serviceUrl ="addDesktop";

    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "regionN=" + $('#regionN').val()
        + "&regionA=" + $('#regionA').val()
        + "&regionW=" + $('#regionW').val()
        + "&exceedD=" + $('#exceedD').val()
        + "&exceedR=" + $('#exceedR').val()
        + "&exceedC=" + $('#exceedC').val()
        + "&internet=" + $('#internet').val()
        + "&instal=" + $('#instal').val()
        + "&uninstall=" + $('#uninstall').val()
        + "&anti=" + $('#anti').val()
        + "&external=" + $('#external').val()


    }).done(function(data){

           if(data=="success"){

            swal("Successfull","Your data has been inserted.","success")

        }
        else if(data=="exist")
        {
              swal("Exist","Your data Already Exist.",exist)

        }
        else
            {
                swal("UnSuccessfull","Your data Already Exist.",error)

            }

        });
}

$("#submit-btn").click(function() {
    if(!addDesktopCheck())
    {
    event.preventDefault();
    }else if(addDesktopCheck())
    {
        addDesktopSave();
    }
}).show();


function deleteDesktop(srno){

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

        var serviceUrl="deleteDesktop";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/superadmin/DesktopMonitoring.jsp";

            }
        });
    })
}


function updateDesktop(id) {


    $.ajax({
        type : 'POST',
        url : 'updateDesktop',
        data :'id='+id
    }).done(function(data) {

        if(data==null){

            $('#error').val("Data is not fount");

        }else{

            var userData=data.split(",");

            $('#regionNUpdate').val(userData[0]);
            $('#regionAUpdate').val(userData[1]);
            $('#regionWUpdate').val(userData[2]);
            $('#exceedDUpdate').val(userData[3]);
            $('#exceedRUpdate').val(userData[4]);
            $('#exceedCUpdate').val(userData[5]);
            $('#internetUpdate').val(userData[6]);
            $('#instalUpdate').val(userData[7]);
            $('#uninstallUpdate').val(userData[8]);
            $('#antiUpdate').val(userData[9]);
            $('#externalUpdate').val(userData[10]);
            $('#sr_no').val(userData[11]);
            $("#modelDesktop").modal("show");
        }
    // }
    });
}

$("#update_desktop_btn").click(function() {
    if(!updateDesktopCheck())
    {
       event.preventDefault();
    }else if(updateDesktopCheck())
    {
        updateDesktopSave111();
    }
}).show();

var updateDesktopCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#regionNUpdate').val().trim() === '') {
        callToolTipUpdate('regionNUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#regionAUpdate').val().trim() === '') {
        callToolTipUpdate('regionAUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

//    if ($('#regionWUpdate').val().trim() === '') {
//        callToolTipUpdate('regionWUpdate', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
 if ($('#regionWUpdate').val().trim() === '') {
        callToolTipUpdate('regionWUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

 else if (!website($('#regionWUpdate').val())) {

        callToolTip('regionW', 'show');
        if(indexError == 0) {

        }

        indexError = indexError + 1;

    }

    if ($('#exceedDUpdate').val().trim() === '') {
        callToolTipUpdate('exceedDUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#exceedRUpdate').val().trim() === '') {
        callToolTipUpdate('exceedRUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#exceedCUpdate').val().trim() === '') {
        callToolTipUpdate('exceedCUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#internetUpdate').val().trim() === '') {
        callToolTipUpdate('internetUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#instalUpdate').val().trim() === '') {
        callToolTipUpdate('instalUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#uninstallUpdate').val().trim() === '') {
        callToolTipUpdate('uninstallUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#antiUpdate').val().trim() === '') {
        callToolTipUpdate('antiUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#externalUpdate').val().trim() === '') {
        callToolTipUpdate('externalUpdate', 'show');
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


function updateDesktopSave111() {

    $('#regionNUpdate').val();
    $('#regionAUpdate').val();
    $('#regionWUpdate').val();
    $('#exceedDUpdate').val();
    $('#exceedRUpdate').val();
    $('#exceedCUpdate').val();
    $('#internetUpdate').val();
    $('#instalUpdate').val();
    $('#uninstallUpdate').val();
    $('#antiUpdate').val();
    $('#externalUpdate').val();
    $('#sr_no').val();

    $.ajax({

        type : 'POST',
        url : 'updateDesktopSave',
        data : "regionNUpdate=" + $('#regionNUpdate').val()
        + "&regionAUpdate=" + $('#regionAUpdate').val()
        + "&regionWUpdate=" + $('#regionWUpdate').val()
        + "&exceedDUpdate=" + $('#exceedDUpdate').val()
        + "&exceedRUpdate=" + $('#exceedRUpdate').val()
        + "&exceedCUpdate=" + $('#exceedCUpdate').val()
        + "&internetUpdate=" + $('#internetUpdate').val()
        + "&instalUpdate=" + $('#instalUpdate').val()
        + "&uninstallUpdate=" + $('#uninstallUpdate').val()
        + "&antiUpdate=" + $('#antiUpdate').val()
        + "&externalUpdate=" + $('#externalUpdate').val()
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
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }


            else if(data=="exist"){
                swal({
                    title:"Exist!",
                    text:"Your Data Already Exist!",
                    type:"exist",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }


            else{

                swal({
                    title:"Unsuccessfull!",
                    text:"Record not updated!",
                    type:"error",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
            $('#regionNUpdate').val("");
            $('#regionAUpdate').val("");
            $('#regionWUpdate').val("");
            $('#exceedDUpdate').val("");
            $('#exceedRUpdate').val("");
            $('#exceedCUpdate').val("");
            $('#internetUpdate').val("");
            $('#instalUpdate').val("");
            $('#uninstallUpdate').val("");
            $('#antiUpdate').val("");
            $('#externalUpdate').val("");
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/superadmin/DesktopMonitoring.jsp";
        }
    })
}
function website(mobile)
{
   var web = /^(?:(?:https?|ftp):\/\/)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)(?:\.(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)*(?:\.(?:[a-z\u00a1-\uffff]{2,})))(?::\d{2,5})?(?:\/\S*)?$/;
    console.log(web.test(mobile));
    return web.test(mobile);

}

$("#resetbtn").click(function() {

    callToolTip005('regionN', 'destroy');
    callToolTip005('regionA', 'destroy');
    callToolTip005('regionW', 'destroy');
    callToolTip005('exceedD', 'destroy');
    callToolTip005('exceedR', 'destroy');
    callToolTip005('exceedC', 'destroy');
    callToolTip005('internet', 'destroy');
    callToolTip005('instal', 'destroy');
    callToolTip005('uninstall', 'destroy');
    callToolTip005('anti', 'destroy');
    callToolTip005('external', 'destroy');
}).show();

