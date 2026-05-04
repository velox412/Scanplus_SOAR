
$(function() {
    $("#dataTable1").DataTable();
    var serviceUrl = "getLanMonitor";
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
                    title: "SecureIT Agent Status"
                }
                ,
                {
                    title: "Unauthorized Login"
                },
                {
                    title: "LAN Disconnected PC"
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


var callToolTip009 = function(fieldName, status) {

    if (fieldName == "region") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Branch Name<span>";
    }else if (fieldName == "agent") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter SecureIT Status<span>";
    }
    else if (fieldName == "unauth") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Unauthorized Login<span>";
    }
    else if (fieldName == "lan") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter LAN PC Status<span>";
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
$('#region').on('focusout', function() {
    var usertype = $('#region').val();

    if (usertype.trim() == "") {
        callToolTip009('region', 'show');
    }
    else{
        callToolTip009('region', 'hide');
    }
});
$('#agent').on('focusout', function() {
    var usertype = $('#agent').val();

    if (usertype.trim() == "") {
        callToolTip009('agent', 'show');
    }
    else{
        callToolTip009('agent', 'hide');
    }
});
$('#unauth').on('focusout', function() {
    var usertype = $('#unauth').val();

    if (usertype.trim() == "") {
        callToolTip009('unauth', 'show');
    }
    else{
        callToolTip009('unauth', 'hide');
    }
});
$('#lan').on('focusout', function() {
    var usertype = $('#lan ').val();

    if (usertype.trim() == "") {
        callToolTip009('lan', 'show');
    }
    else{
        callToolTip009('lan', 'hide');
    }
});
//-------------------- Update Focusout --------------------
$('#regionNUpdate').on('focusout', function() {
    var usertype = $('#regionNUpdate').val();

    if (usertype.trim() == "") {
        callToolTipUpdate('regionNUpdate', 'show');
    }
    else{
        callToolTipUpdate('regionNUpdate', 'hide');
    }
});
$('#agentUpdate').on('focusout', function() {
    var usertype = $('#agentUpdate').val();

    if (usertype.trim() == "") {
        callToolTipUpdate('agentUpdate', 'show');
    }
    else{
        callToolTipUpdate('agentUpdate', 'hide');
    }
});
$('#unauthUpdate').on('focusout', function() {
    var usertype = $('#unauthUpdate').val();

    if (usertype.trim() == "") {
        callToolTipUpdate('unauthUpdate', 'show');
    }
    else{
        callToolTipUpdate('unauthUpdate', 'hide');
    }
});
$('#lanUpdate').on('focusout', function() {
    var usertype = $('#lanUpdate').val();

    if (usertype.trim() == "") {
        callToolTipUpdate('lanUpdate', 'show');
    }
    else{
        callToolTipUpdate('lanUpdate', 'hide');
    }
});



$('#region').on('focus', function() {
    callToolTip009('region', 'destroy');
});
$('#agent').on('focus', function() {
    callToolTip009('agent', 'destroy');
});
$('#unauth').on('focus', function() {
    callToolTip009('unauth', 'destroy');
});
$('#lan').on('focus', function() {
    callToolTip009('lan', 'destroy');
});
//--------------- Update focus-----------------

$('#regionNUpdate').on('focus', function() {
    callToolTipUpdate('regionNUpdate', 'destroy');
});
$('#agentUpdate').on('focus', function() {
    callToolTipUpdate('agentUpdate', 'destroy');
});
$('#unauthUpdate').on('focus', function() {
    callToolTipUpdate('unauthUpdate', 'destroy');
});
$('#lanUpdate').on('focus', function() {
    callToolTipUpdate('lanUpdate', 'destroy');
});

var callToolTipUpdate = function(fieldName, status) {

    if (fieldName == "regionNUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Branch Name<span>";
    }else if (fieldName == "agentUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter SecureIT Status<span>";
    }
    else if (fieldName == "unauthUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Unauthorized Login<span>";
    }
    else if (fieldName == "lanUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter LAN PC Status<span>";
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


var addLanCheck = function() {

    //  alert("AddFooterChecvhg ")
    indexError = 0;

    if ($('#region').val().trim() === '') {
        callToolTip009('region', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }

    if ($('#agent').val().trim() === '') {
        callToolTip009('agent', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }

    if ($('#unauth').val().trim() === '') {
        callToolTip009('unauth', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }

    if ($('#lan').val().trim() === '') {
        callToolTip009('lan', 'show');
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



var addLanSave = function() {
    //  alert("addFooter")
    var serviceUrl ="lanMonitor";

    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "region=" + $('#region').val()
        + "&agent=" + $('#agent').val()
        + "&unauth=" + $('#unauth').val()
        + "&lan=" + $('#lan').val()

    }).done(function(msg){

        });
}

$("#submit-btn").click(function() {
    if(!addLanCheck())
    {
        event.preventDefault();
    }else if(addLanCheck())
    {
        addLanSave();
    }
}).show();


function deleteLan(srno){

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

        var serviceUrl="deleteLan";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/superadmin/LANMonitoring.jsp";

            }
        });
    })
}


function updateLan(id) {


    $.ajax({
        type : 'POST',
        url : 'updateLan',
        data :'id='+id
    }).done(function(data) {

        if(data==null){

            $('#error').val("Data is not fount");

        }else{

            var userData=data.split(",");

            $('#regionNUpdate').val(userData[0]);
            $('#agentUpdate').val(userData[1]);
            $('#unauthUpdate').val(userData[2]);
            $('#lanUpdate').val(userData[3]);
            $('#sr_no').val(userData[4]);
            $("#modelLan").modal("show");
        }
    // }
    });
}

$("#update_lan_btn").click(function() {
    if(!updateLanCheck())
    {
       event.preventDefault();
    }else if(updateLanCheck())
    {
        updateLanSave111();
    }
}).show();

var updateLanCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#regionNUpdate').val().trim() === '') {
        callToolTipUpdate('regionNUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#agentUpdate').val().trim() === '') {
        callToolTipUpdate('agentUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#unauthUpdate').val().trim() === '') {
        callToolTipUpdate('unauthUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#lanUpdate').val().trim() === '') {
        callToolTipUpdate('lanUpdate', 'show');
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


function updateLanSave111() {

    $('#regionNUpdate').val();
    $('#agentUpdate').val();
    $('#unauthUpdate').val();
    $('#lanUpdate').val();
    $('#sr_no').val();

    $.ajax({

        type : 'POST',
        url : 'updateLanSave',
        data : "regionNUpdate=" + $('#regionNUpdate').val()
        + "&agentUpdate=" + $('#agentUpdate').val()
        + "&unauthUpdate=" + $('#unauthUpdate').val()
        + "&lanUpdate=" + $('#lanUpdate').val()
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
            $('#agentUpdate').val("");
            $('#unauthUpdate').val("");
            $('#lanUpdate').val("");
            $('#sr_no').val("");
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/superadmin/LANMonitoring.jsp";
        }
    })
}

$("#resetbtn").click(function() {

   callToolTip009('region', 'destroy');
   callToolTip009('agent', 'destroy');
   callToolTip009('unauth', 'destroy');
    callToolTip009('lan', 'destroy');
   
}).show();

