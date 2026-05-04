var callToolTip = function (fieldName, status) {

    if (fieldName == "username") {
        var errorMessage = "<span>Please Enter Username<span>";
    } else if (fieldName == "password") {
        var errorMessage = "<span>Please Enter Password<span>";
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

$('#username').on('focusout', function () {
    var username = $('#username').val();

    if (username.trim() == "") {
        callToolTip('username', 'show');
    } else {
        callToolTip('username', 'hide');
    }
});

$('#password').on('focusout', function () {
    if ($('#password').val().trim() == "") {
        callToolTip('password', 'show');
    } else {
        callToolTip('password', 'hide');
    }
});

$('#username').on('focus', function () {
    callToolTip('email', 'destroy');
});

$('#password').on('focus', function () {
    callToolTip('password', 'destroy');
});

var loginCheck = function () {

    //console.log(emailExistCheck());
    var indexError = 0;

    if ($('#username').val().trim() === '') {
        callToolTip('username', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    } else {

        indexError = 0;
    }

    if ($('#password').val().trim() === '') {
        callToolTip('password', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    } else {

        indexError = 0;
    }

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}

$("#login-button").click(function () {

    if (!loginCheck())
    {
        event.preventDefault();
    } 
}).show();


$('.forgot-password').click(function () {
    var serviceUrl = getBaseURL() + "forgot/forgotPassword";
    window.location.href = serviceUrl;
});

$('.register-member').click(function () {
    var serviceUrl = getBaseURL() + "register/show";
    window.location.href = serviceUrl;
});
