


var callToolTip133 = function(fieldName, status) {
    if (fieldName == "branch_name") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }else if (fieldName == "computer") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Computer Name<span>";
    }else if (fieldName == "modeparameter") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Thread Name<span>";
    }
    else if (fieldName == "time") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Time<span>";
    }
    else if (fieldName == "time_param") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Parameter<span>";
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
$('#branch_name').on('focusout', function() {
    var usertype = $('#branch_name').val();

    if (usertype.trim() == "") {
        callToolTip133('branch_name', 'show');
    }
    else{
        callToolTip133('branch_name', 'hide');
    }
});
$('#computer').on('focusout', function() {
    var usertype = $('#computer').val();

    if (usertype.trim() == "") {
        callToolTip133('computer', 'show');
    }
    else{
        callToolTip133('computer', 'hide');
    }
});
$('#modeparameter').on('focusout', function() {
    var usertype = $('#modeparameter').val();

    if (usertype.trim() == "") {
        callToolTip133('modeparameter', 'show');
    }
    else{
        callToolTip133('modeparameter', 'hide');
    }
});

$('#time').on('focusout', function() {
    var usertype = $('#time').val();

    if (usertype.trim() == "") {
        callToolTip133('time', 'show');
    }
    else{
        callToolTip133('time', 'hide');
    }
});

$('#time_param').on('focusout', function() {
    var usertype = $('#time_param').val();

    if (usertype.trim() == "") {
        callToolTip133('time_param', 'show');
    }
    else{
        callToolTip133('time_param', 'hide');
    }
});

$('#branch_name').on('focus', function() {
    callToolTip133('branch_name', 'destroy');
});
$('#computer').on('focus', function() {
    callToolTip133('computer', 'destroy');
});
$('#modeparameter').on('focus', function() {
    callToolTip133('modeparameter', 'destroy');
});
$('#time').on('focus', function() {
    callToolTip133('time', 'destroy');
});

$('#time_param').on('focus', function() {
    callToolTip133('time_param', 'destroy');
});

$('#submit-btn').click(function()
{
//    console.log('submit clicked')
//    if (Validate5())
//    {
        submitSchedule()
//    }
})
function downloadfile(path){
     
 console.log(path)
   
 window.location.href="downloadFile.action?path="+path;
    
    
    
}

function submitSchedule()
{
   
 $.ajax({
        url: 'getschedulepullreport',
        type: 'post',
       dataType : 'json',
        data: "ipadd=" + $('#ipadd').val(),
 
        success: function(data) {
             console.log(data)
            $("#backupdiv").show();
     

            $("#dataTable120").DataTable({

                lengthChange : !1,
             
                // "dom": 'rt',
                "pageLength" : 10,
                data: data,
                columns: [
                     {
                    title: "Sr No"
                },
                 {
                    title: "IP Address"
                },
                {
                    title: "Destination Path"
                },
                {
                    title: "Backup Status"
                },
                {
                    title: "Time"
                },
                {
                    title: "Download"
                }
                ],

                            "oLanguage" : { // the caption next to the search box
                                "sSearch" : "Search:"
                            },
                          buttons : [ "copy","excel", "pdf", "colvis" ]
            });
    $('#dataTable120').dataTable().fnDestroy();


        }

    });
}


var callToolTip144 = function(fieldName, status) {

     if (fieldName == "timeupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Time<span>";
    }
    else if (fieldName == "time_paramupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Parameter<span>";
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



$('#timeupdate').on('focusout', function() {
    var usertype = $('#timeupdate').val();

    if (usertype.trim() == "") {
        callToolTip144('timeupdate', 'show');
    }
    else{
        callToolTip144('timeupdate', 'hide');
    }
});

$('#time_paramupdate').on('focusout', function() {
    var usertype = $('#time_paramupdate').val();

    if (usertype.trim() == "") {
        callToolTip144('time_paramupdate', 'show');
    }
    else{
        callToolTip144('time_paramupdate', 'hide');
    }
});



$("#resetbtn").click(function() {

    callToolTip133('branch_name', 'destroy');
    callToolTip133('computer', 'destroy');
    callToolTip133('modeparameter', 'destroy');
    callToolTip133('time', 'destroy');
    callToolTip133('time_param', 'destroy');

}).show();

