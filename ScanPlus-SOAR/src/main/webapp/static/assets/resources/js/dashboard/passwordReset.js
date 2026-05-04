
function checkPass(){

    //Store the password field objects into variables ...
    var pass1 = document.getElementById('password');
    var pass2 = document.getElementById('cpassword');
    //Store the Confimation Message Object ...
    var message = document.getElementById('confirmMessage');
    //Set the colors we will be using ...
    var goodColor = "#66cc66";
    var badColor = "#ff6666";

    if(pass1.value == pass2.value){

        pass2.style.backgroundColor = goodColor;
        message.style.color = goodColor;
        message.innerHTML = "Passwords Match!"
    }else{

        pass2.style.backgroundColor = badColor;
        message.style.color = badColor;

        message.innerHTML = "Passwords Do Not Match!"
    }
}

function passwordvalid() {
    //  alert("inside submit button")
//    $('#spinner10').show();
//    $('#submit-btn1').hide();

    // alert("inside loding")
    if (!PasswordResetCheck2())
    {
        event.preventDefault();
    } else if (PasswordResetCheck2())
    {
        addPasswordSave1();
    }

}

var PasswordResetCheck2 = function() {

    // alert("insdie password check")
    indexError = 0;

    // alert(indexError)
    if ($('#username1').val().trim() === '') {
        callToolTip12('username1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    } else {
        callToolTip12('username1', 'hide');
    }

    if ($('#password').val().trim() === '') {
        callToolTip12('password', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    } else {
        callToolTip12('password', 'hide');
    }

    // alert(indexError)
    if ($('#cpassword').val().trim() === '') {
        callToolTip12('cpassword', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    } else {
        callToolTip12('cpassword', 'hide');
    }

    if ($('#password').val() != $('#cpassword').val()) {

        callToolTip12('password1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    } else {
        callToolTip12('password1', 'hide');
    }



    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}

function addPasswordSave1() {
    $('#spinner10').show();
    var serviceUrl = "resetPass_new1";

    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: {
            username: $('#username1').val(),
            password: $('#password').val(),
            cpassword: $('#cpassword').val(),
            ip: $('#ip').val(), }
    }).done(function(data) {
//        alert(data)
        $('#spinner10').hide();
        $('#submit-btn1').show();
        if (data == "success")
        {
            $('#spinner3').hide();
            swal({
                title: "Successful!",
                text: "Password Set Successfully!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/ZoneDashboard.jsp";
                }
            })



        }
        else if (data == "fail")
        {
            swal({
                title: "Fail!",
                text: "Client is Not Communicating",
                type: "warning",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10"
            })

        }

        else
        {
            swal({
                title: "Fail!",
                text: data,
                type: "warning",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10"
            })

        }

    })
//    var l = window.location;
//    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//    window.location.href =base_url+"/ATM/home.jsp";
//  window.location.href =base_url+"/admin/Parameters/PasswordReset.jsp";



    $('#username').val("");
    $('#password').val("");
    $('#cpassword').val("");

}


var callToolTip12 = function(fieldName, status) {
//alert("inside calltooltip")
    if (fieldName == "username1") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Username<span>";
        $('#submit-btn1').show();
        $('#loadingpass').hide();
    }


    else if (fieldName == "password") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Password<span>";
        $('#submit-btn1').show();
        $('#loadingpass').hide();
    }
    else if (fieldName == "cpassword") {
        //  alert("insdie calltolltip")     
        var errorMessage = "<span>Please Enter Confirm Password<span>";
        $('#submit-btn1').show();
        $('#loadingpass').hide();
    }

    else if (fieldName == "password1") {
        //  alert("insdie calltolltip")     
        var errorMessage = "<span>Password Must Be Match<span>";
        $('#submit-btn1').show();
        $('#loadingpass').hide();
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

$('#username1').on('focusout', function() {
    var usertype = $('#username1').val();

    if (usertype.trim() == "") {
        callToolTip12('username1', 'show');
    }
    else {
        callToolTip12('username1', 'hide');
    }
});

$('#password').on('focusout', function() {

    var usertype = $('#password').val();

    if (usertype.trim() == "") {
        callToolTip12('password', 'show');
    }
    else {
        callToolTip12('password', 'hide');
    }
});


$('#cpassword').on('focusout', function() {
    var usertype = $('#cpassword').val();

    if (usertype.trim() == "") {
        callToolTip12('cpassword', 'show');
    }
    else {
        callToolTip12('cpassword', 'hide');
    }
});

$('#username1').on('focus', function() {
    callToolTip12('username1', 'destroy');
});

$('#password').on('focus', function() {
    callToolTip12('password', 'destroy');
});

$('#cpassword').on('focus', function() {
    callToolTip12('cpassword', 'destroy');
});

function resetbtn() {
    var dropDown = document.getElementById("username1");
    dropDown.selectedIndex = 0;
    $("#password").val("");
    $("#cpassword").val("");
    var pass2 = document.getElementById('cpassword');
    pass2.style.backgroundColor = "white";
    var message = document.getElementById('confirmMessage');
    message.innerHTML="";
    callToolTip12('cpassword', 'hide');
    callToolTip12('password', 'hide');
    callToolTip12('username1', 'hide');

}

function callfocuspass() {   
        callToolTip12('password','hide');  
}

function callfocusoutpass() {   
    if($('#password').val().trim() == ""){
        //alert("no value is there")
        callToolTip12('password','show');
    }
    else {
        //alert("value is there")
        callToolTip12('password','hide');
    }
}

function callfocuscpass() {   
        callToolTip12('cpassword','hide');  
}

function callfocusoutcpass() { 
    if($('#cpassword').val().trim() == ""){
        //alert("no value is there")
        callToolTip12('cpassword','show');
    }
    else {
        //alert("value is there")
        callToolTip12('cpassword','hide');
    }
}


function callfocususer() {   
        callToolTip12('username1','hide');  
}

function callfocusoutuser() {   
    if($('#username1').val().trim() == ""){
        //alert("no value is there")
        callToolTip12('username1','show');
    }
    else {
        //alert("value is there")
        callToolTip12('username1','hide');
    }
}