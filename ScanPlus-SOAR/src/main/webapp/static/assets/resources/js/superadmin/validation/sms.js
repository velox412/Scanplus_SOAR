
$(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "getSms";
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
                    title: "Device Type"
                },
                {
                    title: "Function Name"
                }
                ,
                {
                    title: "SMS URL"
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


var callToolTip132 = function(fieldName, status) {

    if (fieldName == "type") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Device Type<span>";
    }else if (fieldName == "func") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Function Name<span>";
    }else if (fieldName == "sms") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter SMS URL<span>";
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
$('#type').on('focusout', function() {
    var usertype = $('#type').val();

    if (usertype.trim() == "") {
        callToolTip132('type', 'show');
    }
    else{
        callToolTip132('type', 'hide');
    }
});
$('#func').on('focusout', function() {
    var usertype = $('#func').val();

    if (usertype.trim() == "") {
        callToolTip132('func', 'show');
    }
    else{
        callToolTip132('func', 'hide');
    }
});
$('#sms').on('focusout', function() {
    var usertype = $('#sms').val();

    if (usertype.trim() == "") {
        callToolTip132('sms', 'show');
    }
    else{
        callToolTip132('sms', 'hide');
    }
});
//---------------------- Update focusout-------------

$('#typeupdate').on('focusout', function() {
    var usertype = $('#typeupdate').val();
    if (usertype.trim() == "") {
        callToolTipUpdate('typeupdate', 'show');
    }
    else{
        callToolTipUpdate('typeupdate', 'hide');
    }
});

$('#funcupdate').on('focusout', function() {
    var usertype = $('#funcupdate').val();
    if (usertype.trim() == "") {
        callToolTipUpdate('funcupdate', 'show');
    }
    else{
        callToolTipUpdate('funcupdate', 'hide');
    }
});
$('#smsupdate').on('focusout', function() {
    var usertype = $('#smsupdate').val();

    if (usertype.trim() == "") {
        callToolTipUpdate('smsupdate', 'show');
    }
    else{
        callToolTipUpdate('smsupdate', 'hide');
    }
});


$('#type').on('focus', function() {
    callToolTip132('type', 'destroy');
});
$('#func').on('focus', function() {
    callToolTip132('func', 'destroy');
});
$('#sms').on('focus', function() {
    callToolTip132('sms', 'destroy');
});


$('#typeupdate').on('focus', function() {
    callToolTipUpdate('typeupdate', 'destroy');
});
$('#funcupdate').on('focus', function() {
    callToolTipUpdate('funcupdate', 'destroy');
});
$('#smsupdate').on('focus', function() {
    callToolTipUpdate('smsupdate', 'destroy');
});

var callToolTipUpdate = function(fieldName, status) {

    if (fieldName == "typeupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Device Type<span>";
    }else if (fieldName == "funcupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Function Name<span>";
    }else if (fieldName == "smsupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter SMS URL<span>";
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

var addSmsCheck = function() {

    //  alert("AddFooterChecvhg ")
    indexError = 0;

    if ($('#type').val().trim() === '') {
        callToolTip132('type', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   

    if ($('#func').val().trim() === '') {
        callToolTip132('func', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   

    if ($('#sms').val().trim() === '') {
        callToolTip132('sms', 'show');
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



var addSmsSave = function() {
    // alert("addFooter")
    var serviceUrl ="criticalSms";

    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "type=" + $('#type').val()
        + "&func=" + $('#func').val()
        + "&sms=" + $('#sms').val()


    }).done(function(msg){

        });
}

$("#submit-btn").click(function() {
    if(!addSmsCheck())
    {
        event.preventDefault();
    }else if(addSmsCheck())
    {

        addSmsSave();
    }
}).show();



function deleteSMS(srno){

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

        var serviceUrl="deleteSMS";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/superadmin/CriticalDeviceSms.jsp";

            }
        });
    })
}

function updateSMS(id) {

    $.ajax({
        type : 'POST',
        url : 'updateSMS',
        data :'id='+id
    }).done(function(data) {

        if(data==null){

            $('#error').val("Data is not fount");

        }else{

            var userData=data.split(",");

            $('#typeupdate').val(userData[0]);
            $('#funcupdate').val(userData[1]);
            $('#smsupdate').val(userData[2]);
            $('#sr_no').val(userData[3]);
            $("#modelSMS").modal("show");
        }
    // }
    });
}

$("#update_sms_btn").click(function() {
    if(!updateSMSCheck())
    {
       event.preventDefault();
    }else if(updateSMSCheck())
    {
        updateSMSSave111();
    }
}).show();

var updateSMSCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#typeupdate').val().trim() === '') {
        callToolTipUpdate('typeupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#funcupdate').val().trim() === '') {
        callToolTipUpdate('funcupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#smsupdate').val().trim() === '') {
        callToolTipUpdate('smsupdate', 'show');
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

function updateSMSSave111() {

    $('#typeupdate').val();
    $('#funcupdate').val();
    $('#smsupdate').val();
    $('#sr_no').val();

    $.ajax({

        type : 'POST',
        url : 'updateSMSSave',
        data : "typeupdate=" + $('#typeupdate').val()
        + "&funcupdate=" + $('#funcupdate').val()
        + "&smsupdate=" + $('#smsupdate').val()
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
            $('#typeupdate').val("");
            $('#funcupdate').val("");
            $('#smsupdate').val("");
            $('#sr_no').val("");
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/superadmin/CriticalDeviceSms.jsp";
        }
    })
}

$("#resetbtn").click(function() {

    callToolTip132('type', 'destroy');
    callToolTip132('func', 'destroy');
    callToolTip132('sms', 'destroy');
   
}).show();
