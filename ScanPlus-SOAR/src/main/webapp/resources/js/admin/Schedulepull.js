
$('#pulltype').on('change', function() {
    var val = $('#pulltype').val();
    if (val === "daily")
    {
        $('#timepicker8').show();
        $('#intervalval').hide();
        $('#intervalval1').hide();
    }
    if (val === "interval")
    {
        $('#timepicker8').hide();
        $('#intervalval').show();
        $('#intervalval1').show();
    }

});

$("input[type='radio']").click(function()
{
    var val = $("input[name='pathtype']:checked").val();
     var val1 = $("input[name='pathtype']:checked").val();
    console.log(val)
    if (val === "network")
    {
        $('#username').show();
        $('#password').show();
        $('#despath').show();
    }
    if (val === "local")
    {
        $('#username').hide();
        $('#password').hide();
        $('#despath').show();
    }
})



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


function submitSchedule()
{
    console.log('submit vallidation done')
    var despath=$('#despath').val();
    
          despath=despath.replace(/@"\"/g, /@"\\"/);
          console.log('despath='+despath)
    var val = $("input[name='pathtype']:checked").val();
        var val1 = $("input[name='overrride']:checked").val();
        console.log("IP = "+$('#ipadd').val()+"source = "+$('#srcpath').val()+"pathtype = "+val+"destpath = "+despath)
        console.log("Username = "+$('#username').val()+"password = "+$('#password').val()+"pullltype = "+$('#pulltype').val()+"$('#hours').val() = "+"minutes = "+$('#minutes').val())
    $.ajax({
        url: 'schedulefile',
        type: 'post',
        data: "ip=" + $('#ipadd').val()
                + "&src=" + $('#srcpath').val()
                + "&pathtype=" + val
                + "&despath=" + despath
                + "&username=" + $('#username').val()
                + "&password=" + $('#password').val()
                + "&pulltype=" + $('#pulltype').val()
                + "&intervalval=" + $('#hours').val()
                + "&intervalval1=" + $('#minutes').val()
        + "&override=" + val1
        +"&time="+$('#timepicker8').val(),
        
        
        success: function(data) {
console.log(data)
            if (data === "success") {
                swal({
                    title: "Success!",
                    text: "Scheduled successfully",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                        preConfirm: function () {
                            var l = window.location;
                            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                            window.location.href = base_url + "/admin/SchedulePull.jsp";
                        }
                })
            }
            else if (data === "fail") {
                swal({
                    title: "Fail!",
                    text: "Schedule Unsuccessful",
                    type: "error",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                        preConfirm: function () {
                            var l = window.location;
                            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                            window.location.href = base_url + "/admin/SchedulePull.jsp";
                        }
                })
            }
             else if (data === "duplicate") {
                swal({
                    title: "Fail!",
                    text: "Duplicate Entry",
                    type: "error",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                        preConfirm: function () {
                            var l = window.location;
                            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                            window.location.href = base_url + "/admin/SchedulePull.jsp";
                        }
                })
            }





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

