/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */






$('#submit-user').click(function() {
    //alert("inside submit");
    if (!checkuserform()) {
        //  alert("inside if");	
        // console.log("inside if")
        event.preventDefault();
    } else if (checkuserform()) {
        // console.log("inside else")
        //  alert("inside addNewUser");
        addNewUser();
    }
}).show();






function addNewUser() {

    var serviceUrl = "addNewUser";


    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "username=" + $('#username').val()
                + "&password=" + $('#password').val()
                + "&cpassword=" + $('#cpassword').val()
                + "&type=" + $('#type').val()
                + "&firstname=" + $('#firstname').val()
                + "&lastname=" + $('#lastname').val()
                + "&email=" + $('#emailid').val()
                + "&contact=" + $('#contact').val()


    }).done(function(data) {
        if (data === "success") {

            swal({
                title: "Insert!",
                text: "Record Inserted",
                type: "success",
                width: 300,
                height: 200,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
            })
                    .then(function(data) {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/CreateApplicationUser.jsp";
                    });

        }
        else if (data == "duplicate") {
            swal({
                title: "Duplicate!",
                text: "Record Exists",
                type: "success",
                width: 300,
                height: 200,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK"


            })
                    .then(function(data) {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/CreateApplicationUser.jsp";
                    });

        }
        else if((data == "error")){

            swal({
                title: "Error!",
                text: "Record Exists",
                type: "fail",
                width: 300,
                height: 200,
                // showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
            })
                    .then(function(data) {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/CreateApplicationUser.jsp";
                    });

        }

    });




}














var callToolTipWrong = function(fieldName, status) {
    if (fieldName == "email") {
        // $("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Correct Email ID<span>";
    } else if (fieldName == "phnnno") {
        var errorMessage = "<span>Please Enter Correct Contact No<span>";
    } else if (fieldName == "emailupdate") {
        // $("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Correct Email ID<span>";
    }

    else if (fieldName == "cnoupdate") {
        var errorMessage = "<span>Please Enter Correct Contact No<span>";
    }

    else if (fieldName == "pass") {
        var errorMessage = "<span>Please Enter Password More then 6 Characters<span>";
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
};


var callToolTipCreateUser = function(fieldName, status) {

    if (fieldName == "firstname") {
        var errorMessage = "<span>Please Enter First Name<span>";
    } else if (fieldName == "lastname") {
        var errorMessage = "<span>Please Enter Last Name<span>";
    } else if (fieldName == "emailid") {
        var errorMessage = "<span>Please Enter Email ID<span>";
    } else if (fieldName == "email") {
        // $("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Valid Email ID<span>";
    } else if (fieldName == "contact") {
        var errorMessage = "<span>Please Enter Contact Number<span>";
    } else if (fieldName == "username") {
        var errorMessage = "<span>Please Enter User Name<span>";
    } else if (fieldName == "password") {
        var errorMessage = "<span>Please Enter Password<span>";
    } else if (fieldName == "passnotmatch") {
        // $("#email").tooltip('destroy');
        var errorMessage = "<span>Password Not Matched!<span>";
    } else if (fieldName == "cpassword") {
        var errorMessage = "<span>Please Enter Confirm Password<span>";
    } else if (fieldName == "type") {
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





var callToolTipUpdate1 = function(fieldName, status) {
    if (fieldName == "label") {
        var errorMessage = "";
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

function validateEmail() {
    var ret = true;
    var reg = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
    // console.log("email:"+.value)
    var emailField = $('#emailid').val();
    console.log('check email:' + reg.test($('#emailid').val()))
    if (reg.test(emailField) == false) {
        // callToolTipWrong('email', 'show');
        ret = false;
    } else {
        ret = true;
    }
    return ret;
}

function phonenumber() {
    var inputtxt = $('#contact').val();

    var phoneno = /^\d{10}$/;
    if (inputtxt.match(phoneno)) {
        return true;
    } else {
        callToolTipWrong('phnnno', 'show');
        return false;
    }
}



function checkPass() {
    var ret = true;
    // Store the password field objects into variables ...
    var pass1 = document.getElementById('password');

    var pass2 = document.getElementById('cpassword');

    // Store the Confimation Message Object ...
    var message = document.getElementById('confirmMessage');
    // Set the colors we will be using ...
    var goodColor = "#66cc66";
    var badColor = "#ff6666";
    $('#note1').hide();
    if (pass1.value === "" && pass2.value === "") {
        ret = false;
    } else if (pass1.value == pass2.value) {

        pass2.style.backgroundColor = goodColor;

        document.getElementById('note1').innerHTML = "Password match!";
        document.getElementById('note1').style.color = "green";
        $('#note1').show();
        ret = true;
    } else {

        pass2.style.backgroundColor = badColor;
        document.getElementById('note1').innerHTML = "Password does not match!";
        document.getElementById('note1').style.color = "red";
        $('#note1').show();

        ret = false;
    }
    return ret;
}

function checkPassstrength() {

    var pass = $('#password').val();
    var ret = true;
    ;
    // console.log(pass)
    var specailcharatcers = "!#$%&'()*+,-./:;<=>?@[\]^_`{|}~";
    var passwordscore = 0;
    $('#note').show();
    for (var i = 0; i < pass.length; i++) {
        if (specailcharatcers.indexOf(pass.charAt(i)) > -1) {
            passwordscore += 20;
        }
    }

    if (/[a-z]/.test(pass)) {
        console.log('inside lowercase')
        passwordscore += 20;
    }
    if (/[A-Z]/.test(pass)) {
        console.log('inside uppercase')
        passwordscore += 20;
    }
    if (/[\d]/.test(pass)) {
        console.log('inside numbers')
        passwordscore += 20;
    }
    if (pass.length >= 7) {
        console.log('inside length')
        passwordscore += 20;
    }
    // console.log(passwordscore)
    var strength = "Weak";
    if (passwordscore >= 100) {
        strength = "Strong";
    } else if (passwordscore >= 80) {
        strength = "Medium";
    } else if (passwordscore >= 60) {
        strength = "Weak";
    }

    // console.log('strength now:'+strength)
    document.getElementById('label').innerHTML = strength;
    $('#label').show();
    if (strength === "Strong") {
        document.getElementById('label').style.color = "green";
        $('#note').hide()
    } else if (strength === "Medium") {
        document.getElementById('label').style.color = "yellow";
    } else if (strength === "Weak") {
        document.getElementById('label').style.color = "red";
    }

    if (strength === "Strong") {
        callToolTipUpdate1('label', 'destroy');
        ret = true;
        $('#note').hide()
    } else {
        // callToolTipUpdate1('label', 'show');
        ret = false;

    }
    return ret;
}

var checkuserform = function() {
//alert("inside checkuserform");
    // console.log("AddFooterChecvhg ")
    indexError = 0;
    var alphaExp = /^[a-zA-Z]+$/;
    if ($('#firstname').val().trim() === '') {
        callToolTipCreateUser('firstname', 'show');

        if (indexError == 0) {

        }
        indexError = indexError + 1;
    } else if (!$('#firstname').val().match(alphaExp)) {
        callToolTipCreateUser('fristname1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#lastname').val().trim() === '') {
        callToolTipCreateUser('lastname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    } else if (!$('#lastname').val().match(alphaExp)) {
        callToolTipCreateUser('lastname1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#emailid').val().trim() === '') {
        callToolTipCreateUser('emailid', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    else if (!validateEmail()) {
        //console.log('inside invalid email')
        callToolTipCreateUser('mail', 'show');
        indexError = indexError + 1;
    }
    if ($('#contact').val().trim() === '') {
        callToolTipCreateUser('contact', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    } else if (!phonenumber()) {
        //console.log('inside invalid contact number')
        callToolTipWrong('phnno', 'show');
        indexError = indexError + 1;

    }

    if ($('#username').val().trim() === '') {
        callToolTipCreateUser('username', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if ($('#password').val().trim() === '') {
        callToolTipCreateUser('password', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }

    if ($('#cpassword').val().trim() === '') {
        callToolTipCreateUser('cpassword', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if (!($('#cpassword').val().trim() === '' && $('#cpassword').val().trim() === '')) {
        if (!checkPass()) {
            indexError = indexError + 1;
        }

    }
    if (!checkPassstrength()) {

        callToolTipUpdate1('label', 'show');
        indexError = indexError + 1;
    }

    if ($('#type').val().trim() === '') {
        callToolTipCreateUser('type', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if (indexError > 0) {

        return false;

    } else {
        return true;

    }
};



// focus out
$('#firstname').on('focusout', function() {
    var usertype = $('#firstname').val();

    if (usertype == "") {
        callToolTipCreateUser('firstname', 'show');
    } else {
        callToolTipCreateUser('firstname', 'hide');
    }
});
$('#lastname').on('focusout', function() {
    var usertype = $('#lastname').val();

    if (usertype == "") {
        callToolTipCreateUser('lastname', 'show');
    } else {
        callToolTipCreateUser('lastname', 'hide');
    }
});
$('#emailid').on('focusout', function() {
    var usertype = $('#emailid ').val();

    if (usertype == "") {
        callToolTipCreateUser('emailid', 'show');
    } else if (!validateEmail()) {
        console.log('invalid email')
        callToolTipCreateUser('email', 'show');
    } else {
        callToolTipCreateUser('emailid', 'hide');
    }
});
$('#contact').on('focusout', function() {
    var usertype = $('#contact').val();

    if (usertype == "") {
        callToolTipCreateUser('contact', 'show');
    } else {
        callToolTipCreateUser('contact', 'hide');
    }
});
$('#username').on('focusout', function() {
    var usertype = $('#username').val();

    if (usertype == "") {
        callToolTipCreateUser('username', 'show');
    } else {
        callToolTipCreateUser('username', 'hide');
    }
});
$('#password').on('focusout', function() {
    var usertype = $('#password').val();

    if (usertype == "") {
        callToolTipCreateUser('password', 'show');
    } else {
        callToolTipCreateUser('password', 'hide');
    }
});
$('#cpassword').on('focusout', function() {
    var usertype = $('#cpassword ').val();

    if (usertype == "") {
        callToolTipCreateUser('cpassword', 'show');
    } else {
        callToolTipCreateUser('cpassword', 'hide');
    }
});
$('#type').on('focusout', function() {
    var usertype = $('#type').val();

    if (usertype == "") {
        callToolTipCreateUser('type', 'show');
    } else {
        callToolTipCreateUser('type', 'hide');
    }
});



//on focus





$('#firstname').on('focus', function() {
    callToolTipCreateUser('firstname', 'destroy');
});
$('#lastname').on('focus', function() {
    callToolTipCreateUser('lastname', 'destroy');
});
$('#emailid').on('focus', function() {
    callToolTipCreateUser('emailid', 'destroy');
    callToolTipCreateUser('email', 'destroy');
});
$('#contact').on('focus', function() {
    callToolTipCreateUser('contact', 'destroy');
    callToolTipWrong('phnnno', 'destroy');
});
$('#username').on('focus', function() {
    callToolTipCreateUser('username', 'destroy');
    callToolTipCreateUser('username', 'hide');
});
$('#password').on('focus', function() {
    callToolTipCreateUser('password', 'destroy');
});
$('#cpassword').on('focus', function() {
    callToolTipCreateUser('cpassword', 'destroy');
});

$('#type').on('focus', function() {
    callToolTipCreateUser('type', 'destroy');
});





$("#reset-user").click(function() {

    $('.moduleds1').each(function() {
        this.checked = false;
    });

    //console.log("inside reset")
    //$("#oem option:selected").prop("selected", false);
    //$("#oem").multiselect('refresh');





    $("#manage").tooltip('hide');

    callToolTipCreateUser('username', 'destroy');
    callToolTipCreateUser('username1', 'destroy');
    callToolTipCreateUser('type', 'destroy');
    callToolTipCreateUser('password', 'destroy');
    callToolTipCreateUser('cpassword', 'destroy');

    callToolTipCreateUser('firstname', 'destroy');
    callToolTipCreateUser('firstname1', 'destroy');
    callToolTipCreateUser('lastname', 'destroy');
    callToolTipCreateUser('lastname1', 'destroy');
    callToolTipCreateUser('emailid', 'destroy');
    callToolTipCreateUser('contact', 'destroy');
    callToolTipCreateUser('email', 'destroy');
    callToolTipCreateUser('phnnno', 'destroy');
    callToolTipUpdate1('label', 'destroy');
    callToolTipCreateUser('manage', 'destroy');

    document.getElementById('cpassword').style.backgroundColor = "white";
    $('#note1').hide();
    $('#note').hide();
    $('#label').hide();
    $('#username').val('');
    $('#type').val('');
    $('#password').val('');
    $('#cpassword').val('');
    $('#firstname').val('');
    $('#lastname').val('');
    $('#emailid').val('');
    $('#contact').val('');
    $('#oem').val('');
    $('#cname').val('');
    $('#bname').val('');

    $('.moduleds').each(function() {
        this.checked = false;
    });

}).show();