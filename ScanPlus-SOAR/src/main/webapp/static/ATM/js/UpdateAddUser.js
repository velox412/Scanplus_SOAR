//window.onload=managetabb();

function manageuser() {

    $('#div3').hide();
    $('#div2').hide();
    $('#div1').show();


}
function managereports() {
    $('#div3').hide();
    $('#div2').show();
    $('#div1').hide();
}

function managetabb() {
    $('#div3').show();
    $('#div2').hide();
    $('#div1').hide();
}

$('#checkAll2').click(function()
{

    $.each($("input[name='check2']:checked"), function() {
        favorite.push($(this).val());

    });

});

$("#checkAll2").click(function() {
    // //////alert("inside function")
    if (this.checked) {
        // Iterate each checkbox
        $("input[name='check2']").prop('checked', true);
        $("input[name='check2']").prop('checked', true);
    }
    else
    {
        $("input[name='check2']").prop('checked', false);
        $("input[name='check2']").prop('checked', false);
    }

})


$("#checkAll3").click(function() {
    // //////alert("inside function")
    if (this.checked) {
        // Iterate each checkbox
        $("input[name='check3']").prop('checked', true);
        $("input[name='check3']").prop('checked', true);
    }
    else
    {
        $("input[name='check3']").prop('checked', false);
        $("input[name='check3']").prop('checked', false);
    }

})


$('#Manage-Application').on('hidden.bs.modal', function(e)
{
    location.reload();
});

//$("#submit-btn").click(function () {
//    //alert("submit")
//    if (!addUserCheck())
//    {
//        event.preventDefault();
//    } else if (addUserCheck())
//    {
//        //alert("adduser")
//        addUserSave();
//    }
//}).show();


//window.onload = function() {
//
//    var getBranch = 'get_Branch_Name';
//
//    $.ajax({
//        url: getBranch,
//        type: 'POST'
//    }).done(function(data) {
//
//        var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//        var html = "<select   class='form-control' tabindex='6' id='bname' name='bname' onchange='JavaScript:showDeviceName(this.value)' multiple='multiple'>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }
//        html += "</select>";
//        ////alert(html)
//        document.getElementById("bname").innerHTML = html;
//
//
//    });
//
//}



function showDeviceName(branchname) {

    if (branchname === "ALL") {
        var html = " <option value=''>--Select PC Name --</option>";
        html += " <option value='ALL-COMPUTER'>--All PC--</option>";
        document.getElementById("cname").innerHTML = html;
    }
    else {



        var serviceUrl = 'getDevicePCName';
        $.ajax({
            url: serviceUrl,
            type: 'POST',
            data: 'branchname=' + branchname
        }).done(function(data) {

            var pollingHost = data;
            var d = pollingHost.split(",");
            var length = d.length - 1;
            var html = " <option value=''>--Select PC Name --</option>";
            html += " <option value='ALL-COMPUTER'>--All PC--</option>";
            for (var i = 0; i < length; i++) {
                html += '<option value="' + d[i] + '">' + d[i]
                        + '</option>';
            }

            document.getElementById("cname").innerHTML = html;
        });

    }
}


$("#checkAll").click(function() {
    // //alert("inside function")
    if (this.checked) {
        // Iterate each checkbox
        $("input[name='check']").prop('checked', true);
        $("input[name='check1']").prop('checked', true);
    }
    else
    {
        $("input[name='check']").prop('checked', false);
        $("input[name='check1']").prop('checked', false);
    }


});



function validateEmail() {
    var ret = true;
    var reg = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
    //console.log("email:"+.value)
    var emailField = $('#mail').val();
    console.log('check email:' + reg.test($('#mail').val()))
    if (reg.test(emailField) == false)
    {
        //callToolTipWrong('email', 'show');
        ret = false;
    }
    else
    {
        ret = true;
    }
    return ret;
}


function phonenumber()
{
    var inputtxt = $('#cno').val();
    console.log(inputtxt)
    var phoneno = /^\d{10}$/;
    if (inputtxt.match(phoneno))
    {
        return true;
    }
    else
    {
        callToolTipWrong('phnnno', 'show');
        return false;
    }
}

function validateEmail1() {
    var ret = true;
    var reg = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
    //console.log("email:"+.value)
    var emailField = $('#mailupdate').val();
    console.log('check email:' + reg.test($('#mailupdate').val()))
    if (reg.test(emailField) == false)
    {
        callToolTipWrong('emailupdate', 'show');
        ret = false;
    }
    else
    {
        ret = true;
    }
    return ret;
}


function phonenumber1()
{
    var inputtxt = $('#cnoupdate').val();
    console.log(inputtxt)
    var phoneno = /^\d{10}$/;
    if (inputtxt.match(phoneno))
    {
        return true;
    }
    else
    {
        callToolTipWrong('cnoupdate', 'show');
        return false;
    }
}


function checkPassstrength()
{
    var pass = $('#pass').val();
    var ret = true;
    ;
    // //alert(pass)
    var specailcharatcers = "!#$%&'()*+,-./:;<=>?@[\]^_`{|}~";
    var passwordscore = 0;
    $('#note').show();
    for (var i = 0; i < pass.length; i++)
    {
        if (specailcharatcers.indexOf(pass.charAt(i)) > -1)
        {
            passwordscore += 20;
        }
    }

    if (/[a-z]/.test(pass))
    {
        console.log('inside lowercase')
        passwordscore += 20;
    }
    if (/[A-Z]/.test(pass))
    {
        console.log('inside uppercase')
        passwordscore += 20;
    }
    if (/[\d]/.test(pass))
    {
        console.log('inside numbers')
        passwordscore += 20;
    }
    if (pass.length >= 7)
    {
        console.log('inside length')
        passwordscore += 20;
    }
    ////alert(passwordscore)
    var strength = "Weak";
    if (passwordscore >= 100)
    {
        strength = "Strong";
    }
    else if (passwordscore >= 80)
    {
        strength = "Medium";
    }
    else if (passwordscore >= 60)
    {
        strength = "Weak";
    }

    ////alert('strength now:'+strength)
    document.getElementById('label').innerHTML = strength;
    $('#label').show();
    if (strength === "Strong")
    {
        document.getElementById('label').style.color = "green";
        $('#note').hide()
    }
    else if (strength === "Medium")
    {
        document.getElementById('label').style.color = "yellow";
    }
    else if (strength === "Weak")
    {
        document.getElementById('label').style.color = "red";
    }

    if (strength === "Strong")
    {
        callToolTipUpdate1('label', 'destroy');
        ret = true;
        $('#note').hide()
    }
    else
    {
        //callToolTipUpdate1('label', 'show');
        ret = false;

    }
    return ret;
}

function checkPassstrength1()
{
    var pass = $('#passwreset').val();
    var ret = true;
    ;
    // //alert(pass)
    var specailcharatcers = "!#$%&'()*+,-./:;<=>?@[\]^_`{|}~";
    var passwordscore = 0;
    $('#note').show();
    for (var i = 0; i < pass.length; i++)
    {
        if (specailcharatcers.indexOf(pass.charAt(i)) > -1)
        {
            console.log('pass contains specail character')
            passwordscore += 20;
        }
    }

    if (/[a-z]/.test(pass))
    {
        console.log('pass contains lowercase')
        passwordscore += 20;
    }
    if (/[A-Z]/.test(pass))
    {
        console.log('pass contains uppercase')
        passwordscore += 20;
    }
    if (/[\d]/.test(pass))
    {
        console.log('pass contains number')
        passwordscore += 20;
    }
    if (pass.length >= 7)
    {
        console.log('pass length >7')
        passwordscore += 20;
    }
    ////alert(passwordscore)
    var strength = "Weak";
    if (passwordscore >= 100)
    {
        strength = "Strong";
    }
    else if (passwordscore >= 80)
    {
        strength = "Medium";
    }
    else if (passwordscore >= 60)
    {
        strength = "Weak";
    }

    ////alert('strength now:'+strength)
    document.getElementById('label').innerHTML = strength;
    $('#label').show();
    if (strength === "Strong")
    {
        document.getElementById('label').style.color = "green";
        $('#note1').hide()
    }
    else if (strength === "Medium")
    {
        document.getElementById('label').style.color = "yellow";
    }
    else if (strength === "Weak")
    {
        document.getElementById('label').style.color = "red";
    }

    if (strength === "Strong")
    {
        callToolTipUpdate1('label', 'destroy');
        ret = true;
        $('#note1').hide()
    }
    else
    {
        callToolTipUpdate1('label', 'show');
        ret = false;

    }
    return ret;
}


var callToolTip231 = function(fieldName, status) {

    if (fieldName == "user") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter User Name<span>";
    } else if (fieldName == "pass") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Password<span>";
    }
    else if (fieldName == "Cpass") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Confirm Password<span>";
    }
    else if (fieldName == "pass") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Password<span>";
    }
    else if (fieldName == "fname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter First Name<span>";
    }
    else if (fieldName == "fname1") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Character only for First Name<span>";
    }
    else if (fieldName == "lname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Last Name<span>";
    }
    else if (fieldName == "lname1") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>lease Enter Character only for Last Name<span>";
    }
    else if (fieldName == "user1") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>lease Enter Character only for Last Name<span>";
    }
    else if (fieldName == "mail") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Email Id<span>";
    }
    else if (fieldName == "cno") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Contact No<span>";
    }

    else if (fieldName == "type") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Type<span>";
    } else if (fieldName == "passnotmatch") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Password Not Matched!<span>";
    }
    else if (fieldName == "passwreset") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Password<span>";
    }
    else if (fieldName == "usernamereset") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Username<span>";
    }
    else if (fieldName == "cpassreset") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Confirm Password<span>";
    }


    else if (fieldName == "multioem") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select  OEM<span>";
    }

//    else if (fieldName == "cname1") {
//        //$("#email").tooltip('destroy');
//        var errorMessage = "<span>Please Select  Customer Name<span>";
//    } else if (fieldName == "cname3") {
//        //$("#email").tooltip('destroy');
//        var errorMessage = "<span>Please Select  Branch Name<span>";
//    }
    else if (fieldName === "manage") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Define  scope to user<span>";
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

//function resetTooltip(){
//    
//  // $("#manage").tooltip('hide'); 
//}

//focus out
$('#user').on('focusout', function() {
    var usertype = $('#user').val();

    if (usertype.trim() == "") {
        callToolTip231('user', 'show');
    }
    else {
        callToolTip231('user', 'hide');
    }
});
$('#type').on('focusout', function() {
    var usertype = $('#type').val();

    if (usertype.trim() == "") {
        callToolTip231('type', 'show');
    }
    else {
    }
});
$('#pass').on('focusout', function() {
    var usertype = $('#pass').val();

    if (usertype.trim() == "") {
        callToolTip231('pass', 'show');
    }
    else {
        callToolTip231('pass', 'hide');
    }
});
$('#Cpass').on('focusout', function() {
    var usertype = $('#Cpass ').val();

    if (usertype.trim() == "") {
        callToolTip231('Cpass', 'show');
    }
    else {
        callToolTip231('Cpass', 'hide');
    }
});
$('#fname').on('focusout', function() {
    var usertype = $('#fname ').val();

    if (usertype.trim() == "") {
        callToolTip231('fname', 'show');
    }
    else {
        callToolTip231('fname', 'hide');
    }
});
$('#lname').on('focusout', function() {
    var usertype = $('#lname ').val();

    if (usertype.trim() == "") {
        callToolTip231('lname', 'show');
    }
    else {
        callToolTip231('lname', 'hide');
    }
});
$('#mail').on('focusout', function() {
    var usertype = $('#mail ').val();

    if (usertype.trim() == "") {
        callToolTip231('mail', 'show');
    }
    else if (!validateEmail())
    {
        console.log('invali email')
        callToolTipWrong('email', 'hide');
    }
    else {
        callToolTip231('mail', 'hide');
    }
});
$('#cno').on('focusout', function() {
    var usertype = $('#cno ').val();

    if (usertype.trim() == "") {
        callToolTip231('cno', 'show');
    }
    else {
        callToolTip231('cno', 'hide');
    }
});



$('#multioem').on('focusout', function() {
    callToolTip231('multioem', 'destroy');
    var usertype = $('#oem').val();

    if (usertype.trim() == "") {
        callToolTip231('oem', 'show');
    }
    else {
        callToolTip231('oem', 'hide');
    }
    $
});


//$('#cname1').on('focusout', function () {
//    callToolTip231('cname1', 'destroy');
//    var usertype = $('#cname').val();
//
//    if (usertype.trim() == "") {
//        callToolTip231('cname', 'show');
//    }
//    else {
//        callToolTip231('cname', 'hide');
//    }
//    $
//});
//
//$('#cname3').on('focusout', function () {
//    callToolTip231('cname3', 'destroy');
//    var usertype = $('#bname').val();
//
//    if (usertype.trim() == "") {
//        callToolTip231('bname', 'show');
//    }
//    else {
//        callToolTip231('bname', 'hide');
//    }
//    $
//});


// ----------------------------------Update--------------------------


$('#usernameupdate').on('focusout', function() {
    var web = $('#usernameupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('usernameupdate', 'show');
    }
    else {
        callToolTipUpdate('usernameupdate', 'hide');
    }
});

$('#fnameupdate').on('focusout', function() {
    var web = $('#fnameupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('fnameupdate', 'show');
    }
    else {
        callToolTipUpdate('fnameupdate', 'hide');
    }
});

$('#lnameupdate').on('focusout', function() {
    var web = $('#lnameupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('lnameupdate', 'show');
    }
    else {
        callToolTipUpdate('lnameupdate', 'hide');
    }
});

$('#typeupdate').on('focusout', function() {
    var web = $('#typeupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('typeupdate', 'show');
    }
    else {
        callToolTipUpdate('typeupdate', 'hide');
    }
});
$('#mailupdate').on('focusout', function() {
    var web = $('#mailupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('mailupdate', 'show');
    }
    else {
        callToolTipUpdate('mailupdate', 'hide');
    }
});
$('#cnoupdate').on('focusout', function() {
    var web = $('#cnoupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('cnoupdate', 'show');
    }
    else {
        callToolTipUpdate('cnoupdate', 'hide');
    }
});


//---------------------- End Update function----------------------

$('#user').on('focus', function() {
    callToolTip231('user', 'destroy');
});
$('#fname').on('focus', function() {
    callToolTip231('fname', 'destroy');
});
$('#lname').on('focus', function() {
    callToolTip231('lname', 'destroy');
});
$('#mail').on('focus', function() {
    callToolTipWrong('email', 'destroy');
    callToolTip231('mail', 'destroy');
});
$('#cno').on('focus', function() {
    callToolTip231('cno', 'destroy');
    callToolTipWrong('phnnno', 'hide');
});
$('#user').on('focus', function() {
    callToolTip231('user', 'destroy');
});
//$('#cname').on('focus', function () {
//    callToolTip231('cname', 'destroy');
//});

$('#type').on('focus', function() {
    callToolTip231('type', 'destroy');
});
$('#pass').on('focus', function() {
    callToolTip231('pass', 'destroy');
});
$('#Cpass').on('focus', function() {
    callToolTip231('Cpass', 'destroy');
});
$('#year').on('focus', function() {
    callToolTip231('year', 'destroy');
});
//$('#bname').on('focus', function () {
//    callToolTip231('bname', 'destroy');
//});

//----------- Update function focus--------------
$('#usernameupdate').on('focus', function() {
    callToolTipUpdate('usernameupdate', 'destroy');
});
$('#passwordupdate').on('focus', function() {
    callToolTipUpdate('passwordupdate', 'destroy');
});
$('#confirmpassupdate').on('focus', function() {
    callToolTipUpdate('confirmpassupdate', 'destroy');
});
$('#typeupdate').on('focus', function() {
    callToolTipUpdate('typeupdate', 'destroy');
});


//------------------- Update call function -----------------------------------
var callToolTipUpdate = function(fieldName, status) {
    if (fieldName == "mail") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Correct Email ID<span>";
    } else if (fieldName == "cno") {
        var errorMessage = "<span>Please Enter Correct Contact No<span>";
    }
    else if (fieldName == "pass") {
        var errorMessage = "<span>Please Enter Password More then 6 Characters<span>";
    }
    else if (fieldName == "usernameupdate") {
        var errorMessage = "<span>Please Enter Username<span>";
    }
    else if (fieldName == "fnameupdate") {
        var errorMessage = "<span>Please Enter First Name<span>";
    }
    else if (fieldName == "fnameupdate1") {
        var errorMessage = "<span>Please Enter Character only for First Name<span>";
    }
    else if (fieldName == "lnameupdate") {
        var errorMessage = "<span>Please Enter Last Name<span>";
    }
    else if (fieldName == "lnameupdate1") {
        var errorMessage = "<span>Please Enter Character only for Last Name<span>";
    }
    else if (fieldName == "mailupdate") {
        var errorMessage = "<span>Please Enter Email ID<span>";
    }

    else if (fieldName == "cnoupdate") {
        fieldName = "cnoupdate"
        $("#phnupdate").tooltip('destroy');
        var errorMessage = "<span>Please Enter contact No<span>";
    }
    else if (fieldName == "emailupdate") {
        var errorMessage = "<span>Please Enter Correct contact No<span>";
    }
    else if (fieldName == "phnupdate") {
        fieldName = "phnupdate"
        $("#cnoupdate").tooltip('destroy');
        var errorMessage = "<span>Please Enter Correct Contact No<span>";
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

var callToolTipWrong = function(fieldName, status) {
    if (fieldName == "email") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Correct Email ID<span>";
    } else if (fieldName == "phnnno") {
        var errorMessage = "<span>Please Enter Correct Contact No<span>";
    } else if (fieldName == "emailupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Correct Email ID<span>";
    } else if (fieldName == "cnoupdate") {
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
}

var callToolTipUpdate1 = function(fieldName, status) {
    if (fieldName == "label") {
        var errorMessage = "<span>Password Must contain atleast one number,one lowercase,one uppercase and one special character<span>";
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



var addUserCheck = function() {

    //  //alert("AddFooterChecvhg ")
    indexError = 0;
    var alphaExp = /^[a-zA-Z '.-]+$/;
    if ($('#fname').val().trim() === '') {
        callToolTip231('fname', 'show');

        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!$('#fname').val().match(alphaExp))
    {
        callToolTip231('fname1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#lname').val().trim() === '') {
        callToolTip231('lname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!$('#lname').val().match(alphaExp))
    {
        callToolTip231('lname1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#mail').val().trim() === '') {
        callToolTip231('mail', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    else if (!validateEmail())
    {
        console.log('inside invalid email')
        callToolTipUpdate('email', 'show');
        indexError = indexError + 1;
    }
    if ($('#cno').val().trim() === '') {
        callToolTip231('cno', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!phonenumber())
    {
        console.log('inside invalid contact number')
        //callToolTipWrong('phnno', 'show');
        indexError = indexError + 1;

    }

    if ($('#user').val().trim() === '') {
        callToolTip231('user', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!$('#user').val().trim().match(alphaExp))
    {
        callToolTip231('user1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#pass').val().trim() === '') {
        callToolTip231('pass', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }




    if ($('#Cpass').val().trim() === '') {
        callToolTip231('Cpass', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if (!($('#Cpass').val().trim() === '' && $('#pass').val().trim() === '')) {
        if (!checkPass())
        {
            indexError = indexError + 1;
        }

    }
    if (!checkPassstrength())
    {

        callToolTipUpdate1('label', 'show');
        indexError = indexError + 1;
    }

    if ($('#type').val().trim() === '') {
        callToolTip231('type', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }





    if ($('#oem').find(":selected").text() === "") {

        callToolTip231('multioem', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


//
//        if ($('#cname1').find(":selected").text() === "") {
//
//        callToolTip231('cname1', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//
//    if ($('#cname3').find(":selected").text() === "") {
//
//        callToolTip231('cname3', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }

    var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function(el) {
        values.push(el.value);
    });

    if (!values.length > 0)
    {
        callToolTip231('manage', 'show');
        indexError = indexError + 1;

    }
    else if (values.length > 0)
    {
        callToolTip231('manage', 'hide');
//         indexError = indexError + 1;

    }



    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}


var resetPassCheck = function() {

    //  //alert("AddFooterChecvhg ")
    indexError = 0;

    //    if ($('#usernamereset').val().trim() === '') {
    //        callToolTip231('usernamereset', 'show');
    //        if (indexError == 0) {
    //
    //        }
    //        indexError = indexError + 1;
    //    }
    if ($('#passwreset').val().trim() === '') {
        callToolTip231('passwreset', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!checkPassstrength1())
    {
        callToolTipUpdate1('label', 'show');
        indexError = indexError + 1;
    }

    if ($('#cpassreset').val().trim() === '') {
        callToolTip231('cpassreset', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if (!checkPass1())
    {
        indexError = indexError + 1;
    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}


$(function() {

    $("#dataTable1").DataTable();
////alert("vdshfsgfhsf")
    var serviceUrl = "getUsers1";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'
            })
            .done(
                    function(data) {
                        // //alert("Pratiksha="+data);
                        $("#dataTable1").DataTable({
                            lengthChange: !1,
                            "processing": true,
                            // "dom": 'rt',
                            "pageLength": 10,
                            data: data,
                            columns: [
//                                {
//                                    title: "Sr No"
//                                },
                                {
                                    title: "User Name"
                                },
                                {
                                    title: "Type"
                                },
                                {
                                    title: "Contact No"
                                },
                                {
                                    title: "Email Id"
                                },
                                {
                                    title: "First Name"
                                },
                                {
                                    title: "Last Name"
                                },
                                {
                                    title: "Actions"
                                },
                            ],
                            "oLanguage": {// the caption next to the search box
                                "sSearch": "Search:"
                            },
                            buttons: ["copy", "excel", "pdf", "colvis"]
                        });



                    });
    $('#dataTable1').dataTable().fnDestroy();
});

function manageuserdetails(id, username1) {

    // //alert("id-=" + id)
////alert("username1-=" + username1)

    $('input[name="check"]').prop('checked', false);
    $('input[name="check1"]').prop('checked', false);
    $('input[name="checkAll1"]').prop('checked', false);
    $('input[name="check2"]').prop('checked', false);
    $('input[name="checkAll2"]').prop('checked', false);
    $('input[name="check3"]').prop('checked', false);
    $('input[name="checkAll3"]').prop('checked', false);
    $('input[name="check4"]').prop('checked', false);
    $('input[name="checkAll4"]').prop('checked', false);
    $('input[name="check5"]').prop('checked', false);
    $('input[name="checkAll5"]').prop('checked', false);
    $('input[name="check6"]').prop('checked', false);
    $('input[name="checkAll6"]').prop('checked', false);
    $('input[name="check7"]').prop('checked', false);
    $('input[name="checkAll7"]').prop('checked', false);
    $('input[name="check8"]').prop('checked', false);
    $('input[name="checkAll8"]').prop('checked', false);
    $('input[name="check9"]').prop('checked', false);
    $('input[name="checkAll9"]').prop('checked', false);
    $('input[name="check10"]').prop('checked', false);
    $('input[name="checkAll10"]').prop('checked', false);
    $('input[name="check11"]').prop('checked', false);
    $('input[name="checkAll11"]').prop('checked', false);
    $('input[name="check12"]').prop('checked', false);
    $('input[name="checkAll12"]').prop('checked', false);
    $('input[name="check13"]').prop('checked', false);
    $('input[name="checkAll13"]').prop('checked', false);
    $('input[name="check14"]').prop('checked', false);
    $('input[name="checkAll14"]').prop('checked', false);
    $('input[name="check15"]').prop('checked', false);
    $('input[name="checkAll15"]').prop('checked', false);
    $('input[name="check16"]').prop('checked', false);
    $('input[name="checkAll16"]').prop('checked', false);

    $.ajax({
        type: 'POST',
        url: 'ManageUserDet',
        data: 'id=' + id
                + "&username1=" + username1,
    }).done(function(data) {
        // //alert("manage"+data)
        var data1 = data.split("#")

        var userData = data1[0].split(",");
        var userData1 = data1[1].split(",");
        // //alert("userData==" + userData)

        ////alert("sdgfsdfg" + userData[0])

        if (userData.includes('Raised-Requset'))

        {
            //   //alert("tss security")
            $('#tsssecurity').prop("checked", true);
        }
        if (userData.includes('View-Raised-Ticket'))

        {
            //   //alert("tss security")
            $('#tsssecurity1').prop("checked", true);
        }

        if (userData.includes('USB-Access-Status'))

        {
            $('#tbaAtmid1').prop("checked", true);
        }
        if (userData.includes('Antivirus-Status'))

        {
            $('#tbaAtmid2').prop("checked", true);
        }
        if (userData.includes('Admin-Access-Control'))

        {
            $('#tbaAtmid3').prop("checked", true);
        }
        if (userData.includes('Unexpected-Shutdowns'))

        {
            $('#tbaAtmid4').prop("checked", true);
        }
        if (userData.includes('Bandwidth-Impact-Apps'))

        {
            $('#tbaAtmid5').prop("checked", true);
        }


        if (userData.includes('Raise-Ticket'))

        {
            $('#dashboardsummary1').prop("checked", true);
        }
        if (userData.includes('Ticket-Generation-Tool'))

        {
            $('#dashboardsummary2').prop("checked", true);
        }
        if (userData.includes('Classify-Ticket'))

        {
            $('#dashboardsummary3').prop("checked", true);
        }
        if (userData.includes('Add-Employee'))

        {
            $('#addEmployee').prop("checked", true);
        }
        if (userData.includes('Add-Department'))

        {
            $('#addDepartment').prop("checked", true);
        }
        if (userData.includes('Add-Department-Device'))

        {
            $('#addDepartDevice').prop("checked", true);
        }
        if (userData.includes('Add-User'))

        {
            $('#addUser').prop("checked", true);
        }
        if (userData.includes('Add-Branch'))

        {
            $('#addBranch').prop("checked", true);
        }
        if (userData.includes('Add-Material'))

        {
            $('#addMatrial').prop("checked", true);
        }
        if (userData.includes('Department-Escalation'))

        {
            $('#Escaltion').prop("checked", true);

        }
        if (userData.includes('Chat-Bot'))

        {
            $('#Chatbot').prop("checked", true);

        }
        if (userData.includes('Asset-Accurancy'))

        {
            $('#AssetAccurancy').prop("checked", true);

        }

        if (userData.includes('Hard-Drive'))

        {
            $('#HardDrive').prop("checked", true);

        }


//        if (userData.includes('Dashboard-Summary3'))
//
//        {
//            $('#dashboardsummary3').prop("checked", true);
//        }
//        if (userData.includes('Dashboard-Summary'))
//
//        {
//            $('#dashboardsummary').prop("checked", true);
//        }


        if (userData.includes('ITInfrastructureHorizonatal'))

        {
            $('#ITInfrsHorizatal').prop("checked", true);
        }

        if (userData.includes('ITInfrastructureVertical'))

        {
            $('#ITInfrsVertical').prop("checked", true);
        }
        if (userData.includes('Policy-dashboard'))

        {
            $('#policydashboard').prop("checked", true);
        }
        if (userData.includes('Zone-Wise-Dashboard'))

        {
            $('#ZoneWiseDashboard').prop("checked", true);
        }
        if (userData.includes('Asset-management'))

        {
            $('#Assetmang').prop("checked", true);
        }



        if (userData.includes('Add-ATMOEM'))

        {
            $('#ADDOEM').prop("checked", true);
        }
        if (userData.includes('Unauthorized-Software'))

        {
            $('#UnauthrorizeSoftware').prop("checked", true);
        }

        if (userData.includes('Risk-Management'))

        {
            $('#RISKmanagement').prop("checked", true);
        }
        if (userData.includes('outRisk-management'))

        {
            $('#outRiskmanagement').prop("checked", true);
        }
        if (userData.includes('NMSBoard'))

        {
            $('#NMS1').prop("checked", true);
        }
        if (userData.includes('NetworkMang-Security'))

        {
            $('#NetMangSecurity').prop("checked", true);
        }
        if (userData.includes('Secure-Config'))

        {
            $('#SecureConfig').prop("checked", true);
        }
        if (userData.includes('remove-MEDIA'))

        {
            $('#removeMEDIA').prop("checked", true);
        }

        if (userData.includes('backup-restore'))

        {
            $('#backupandrestore').prop("checked", true);
        }
        if (userData.includes('UseraccesscontrolMnag'))

        {
            $('#Useraccesscontrol').prop("checked", true);
        }




        if (userData.includes('ViewATMData'))

        {
            $('#Autorun').prop("checked", true);
        }

        if (userData.includes('Education-Awareness'))

        {
            $('#education').prop("checked", true);
        }

        if (userData.includes('antivirus-Patchmange'))

        {
            $('#antivirus').prop("checked", true);
        }



        if (userData.includes('Masters'))

        {
            $('#Master').prop("checked", true);
        }

        if (userData.includes('Parameters'))
        {

            $('#Parameter').prop("checked", true);
        }
        if (userData.includes('Auto-config'))

        {
            $('#Autoconfig').prop("checked", true);
        }
        if (userData.includes('Settings'))

        {
            $('#setting').prop("checked", true);
        }


        if (userData.includes('Super-Setting'))

        {
            $('#SuperSetting').prop("checked", true);
        }
        if (userData.includes('Super-Threadpolicy'))

        {
            $('#SuperThreadpolicy').prop("checked", true);
        }


        if (userData.includes('Health-report'))

        {
            $('#Healthreport').prop("checked", true);
        }
        if (userData.includes('Policy-report'))

        {
            $('#Policyreport').prop("checked", true);
        }
        if (userData.includes('Compliance-report'))

        {
            $('#Compliancereport').prop("checked", true);
        }
        if (userData.includes('Graphs'))

        {
            $('#graph').prop("checked", true);
        }


        if (userData.includes('createApplicationUser'))

        {
            $('#createApplicationuser').prop("checked", true);
        }
        if (userData.includes('ViewApplicationUser'))

        {
            $('#viewViewApplicationuserapp').prop("checked", true);
        }





        $("#Manage-Application").modal("show");
        document.getElementById('dynamic-read').innerHTML = ("<button style='margin-left: 45%;' onclick='update_App_User(\"" + id + "\",\"" + username1 + "\");' class='btn btn-primary m-t-10' type='submit'><span>Update</span></button>");

    });



}

function update_App_User(id, username1) {

    console.log("username==" + username1)
//   var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
//    Array.prototype.forEach.call(checkboxes, function (el) {
//        values.push(el.value);
//
//    });
    var all_values = new Array();
    var rght_click = new Array();
//    all_values = values.toString();
    $("input:checkbox[class=moduleds]:checked").each(function() {
        all_values.push($(this).val());
    });
    console.log("ashfkafkjafkjafaf" + all_values)

    $("input:checkbox[class=moduleds1]:checked").each(function() {
        rght_click.push($(this).val());
    });
    console.log("rght_click==" + rght_click)

    $.ajax({
        type: 'POST',
        url: 'updateuserdet',
        data: 'all_values=' + all_values
                + "&username1=" + username1
                + "&rght_click=" + rght_click,
        success: function(data) {

            if (data == "success") {
                swal({
                    title: "Successfully!",
                    text: "Record Updated",
                    type: "success",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/ViewAppUser.jsp";
                    }
                })
            }





            else {

                swal({
                    title: "error!",
                    text: "Record not updated!",
                    type: "error",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/ViewAppUser.jsp";
                    }
                })
            }


        }
    })

}

$('#checkalldashboard').click(function()
{
    if ($(this).is(":checked"))
    {
        $("input[name='check']").prop('checked', true);
    }
    else
    {
        $("input[name='check']").prop('checked', false);
    }
});
$("input[name='check']").click(function()
{
    if ($("input[name='check']:checked").length == $("input[name='check']").length)
    {
        $("input[name='check1']").prop('checked', true);
    }
    else
    {
        $("input[name='check1']").prop('checked', false);
    }
});
$('#checkallEPS').click(function()
{
    if ($(this).is(":checked"))
    {
        $("input[name='check']").prop('checked', true);
    }
    else
    {
        $("input[name='check']").prop('checked', false);
    }
});
$("input[name='check']").click(function()
{
    if ($("input[name='check']:checked").length == $("input[name='check']").length)
    {
        $("input[name='check2']").prop('checked', true);
    }
    else
    {
        $("input[name='check2']").prop('checked', false);
    }
});
$('#checkallCyber').click(function()
{
    if ($(this).is(":checked"))
    {
        $("input[name='check']").prop('checked', true);
    }
    else
    {
        $("input[name='check']").prop('checked', false);
    }
});
$("input[name='check']").click(function()
{
    if ($("input[name='check']:checked").length == $("input[name='check']").length)
    {
        $("input[name='check3']").prop('checked', true);
    }
    else
    {
        $("input[name='check3']").prop('checked', false);
    }
});
$('#checkallAdmin').click(function()
{
    if ($(this).is(":checked"))
    {
        $("input[name='check']").prop('checked', true);
    }
    else
    {
        $("input[name='check']").prop('checked', false);
    }
});
$("input[name='check']").click(function()
{
    if ($("input[name='check']:checked").length == $("input[name='check']").length)
    {
        $("input[name='check4']").prop('checked', true);
    }
    else
    {
        $("input[name='check4']").prop('checked', false);
    }
});
$('#checkallSuperAdmin').click(function()
{
    if ($(this).is(":checked"))
    {
        $("input[name='check']").prop('checked', true);
    }
    else
    {
        $("input[name='check']").prop('checked', false);
    }
});
$("input[name='check']").click(function()
{
    if ($("input[name='check']:checked").length == $("input[name='check']").length)
    {
        $("input[name='check5']").prop('checked', true);
    }
    else
    {
        $("input[name='check5']").prop('checked', false);
    }
});
$('#checkallReport').click(function()
{
    if ($(this).is(":checked"))
    {
        $("input[name='check']").prop('checked', true);
    }
    else
    {
        $("input[name='check']").prop('checked', false);
    }
});
$("input[name='check']").click(function()
{
    if ($("input[name='check']:checked").length == $("input[name='check']").length)
    {
        $("input[name='check6']").prop('checked', true);
    }
    else
    {
        $("input[name='check6']").prop('checked', false);
    }
});
$('#checkallSetting').click(function()
{
    if ($(this).is(":checked"))
    {
        $("input[name='check']").prop('checked', true);
    }
    else
    {
        $("input[name='check']").prop('checked', false);
    }
});
$("input[name='check']").click(function()
{
    if ($("input[name='check']:checked").length == $("input[name='check']").length)
    {
        $("input[name='check7']").prop('checked', true);
    }
    else
    {
        $("input[name='check7']").prop('checked', false);
    }
});


function resetPass(id)
{
    $.ajax({
        type: 'POST',
        url: 'resetPassData',
        data: 'id=' + id
    }).done(function(data) {
        ////alert(data)
        var userdata = data.split(',');
        $('#sr_noreset').val(userdata[0]);
        $('#usernamereset').val(userdata[1]);
        $("#modelreset").modal("show");


        // }
    });
}

$("#ResetUserBtn").click(function() {
//alert("jfgsddsfd")
//    if (resetPassCheck())
//    {
    $.ajax({
        type: 'POST',
        url: 'resetPassword1',
        data: 'id=' + $('#sr_noreset').val() +
                '&usernamereset=' + $('#usernamereset').val() +
                '&passwreset=' + $('#passwreset').val() +
                '&cpassreset=' + $('#cpassreset').val()

    }).done(function(data) {
        if (data == "success") {
            swal({
                title: "Successfully!",
                text: "Password Reset Succussfull",
                type: "success",
                width: 300,
                height: 200,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/ViewAppUser.jsp";
                }
            })
        }


        else if (data == "duplicate") {
            swal({
                title: "Exist!",
                text: "Data Already Exist!",
                type: "exist",
                width: 300,
                height: 200,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/ViewAppUser.jsp";
                }
            })
        }


        else {

            swal({
                title: "Unsuccessfull!",
                text: "Record not updated!",
                type: "error",
                width: 300,
                height: 200,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/ViewAppUser.jsp";
                }
            })
        }

    });


    //}
})


var addUserSave = function() {
    ////alert( $('#oem').val())
    //  //alert( $('#cname').val())
    $('.spinner').show();
    var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function(el) {
        values.push(el.value);

    });

    var rght_click = new Array();
//    all_values = values.toString();



    $("input:checkbox[class=moduleds1]:checked").each(function() {
        rght_click.push($(this).val());
    });
    //  //alert(values);
    // //alert('inside submit method');
    var serviceUrl = "addUsers1";
    //var s=   document.getElementById('#bname').value;
    // //alert("fgdg" + rght_click);
    console.log('add user metho' + $('#bname').val());
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "user=" + $('#user').val()
                + "&pass=" + $('#pass').val()
                + "&Cpass=" + $('#Cpass').val()
                + "&type=" + $('#type').val()
                + "&fname=" + $('#fname').val()
                + "&lname=" + $('#lname').val()
                + "&mail=" + $('#mail').val()
                + "&cno=" + $('#cno').val()
                + "&oem=" + $('#oem').val()
                + "&cname=" + $('#cname').val()
                + "&bname=" + $('#bname').val()
                + "&userrights=" + values
                + "&rght_click=" + rght_click

    }).done(function(data) {
        // //alert("hfdg"+data)
        $('.spinner').hide();
        console.log("data return:" + data)
        if (data == "success") {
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
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/CreateAppUser.jsp";
                }

            })

        }
        else if (data == "passwordnotmatch") {
            swal({
                title: "Insert!",
                text: "Record Not Inserted",
                type: "success",
                width: 300,
                height: 200,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/CreateAppUser.jsp";
                }

            })

        } else if (data == "duplicate") {
            swal({
                title: "Duplicate!",
                text: "Record Exists",
                type: "success",
                width: 300,
                height: 200,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/CreateAppUser.jsp";
                }

            })

        }

    });
}

$("#resetbtn").click(function() {
////alert("fdhgf")
    //  $("#oem option:selected").prop("selected", false);
    //  $("#oem").multiselect('refresh');

    $("#cname option:selected").prop("selected", false);
    $("#cname").multiselect('refresh');

    callToolTip231('multioem', 'destroy');
    callToolTip231('cname1', 'destroy');

    $("#cname2").tooltip('hide');
    $("#manage").tooltip('hide');
    callToolTip231('user', 'destroy');
    callToolTip231('user1', 'destroy');
    callToolTip231('type', 'destroy');
    callToolTip231('pass', 'destroy');
    callToolTip231('Cpass', 'destroy');
    callToolTip231('year', 'destroy');
    callToolTip231('fname', 'destroy');
    callToolTip231('fname1', 'destroy');
    callToolTip231('lname', 'destroy');
    callToolTip231('lname1', 'destroy');
    callToolTip231('mail', 'destroy');
    callToolTip231('cno', 'destroy');
    callToolTipWrong('email', 'destroy');
    callToolTipWrong('phnnno', 'destroy');
    callToolTipUpdate1('label', 'destroy');

    document.getElementById('Cpass').style.backgroundColor = "white";
    $('#note1').hide();
    $('#note').hide();
    $('#label').hide();
    $('#user').val('');
    $('#type').val('');
    $('#pass').val('');
    $('#Cpass').val('');
    $('#fname').val('');
    $('#lname').val('');
    $('#mail').val('');
    $('#cno').val('');
    $('#year').val('');
    $('#cnmae2').val('');



}).show();



function deleteUser(srno) {

    swal({
        title: "Are you sure?",
        text: "You want to delete?",
        type: "warning",
        width: 350,
        height: 200,
        showCancelButton: !0,
        confirmButtonClass: "btn btn-success",
        cancelButtonClass: "btn btn-danger m-l-10",
        confirmButtonText: "Yes, Delete it!"
    }).then(function() {

        var serviceUrl = "deleteUser1";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'srno=' + srno

        }).done(function(data) {
////alert("deleet"+data)
            if (data == "success") {
                swal({
                    title: "Delete!",
                    text: "Record Deleted",
                    type: "success",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/ViewAppUser.jsp";
                    }

                })

            }
        });
    })
}


function updateUser(id) {


    $.ajax({
        type: 'POST',
        url: 'updateUser1',
        data: 'id=' + id
    }).done(function(data) {
////alert("updateuserid"+data)
        if (data == null) {

            $('#error').val("Data is not fount");

        } else {

            var userData = data.split(",");

            $('#fnameupdate').val(userData[0]);
            $('#lnameupdate').val(userData[1]);
            $('#mailupdate').val(userData[2]);
            $('#cnoupdate').val(userData[3]);
            $('#usernameupdate').val(userData[4]);
            $('#typeupdate').val(userData[5]);
            $('#sr_no').val(userData[6]);
            $("#modelUser").modal("show");

        }
        // }
    });

}




$("#update_user_btn").click(function() {
    if (!updateUserCheck())
    {
        event.preventDefault();
    } else if (updateUserCheck())
    {
        // //alert("update submit")
        updateUserSave111();
    }
}).show();


var updateUserCheck = function() {
    var alphaExp = /^[a-zA-Z]+$/;
    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#fnameupdate').val().trim() === '') {
        callToolTipUpdate('fnameupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    ////alert(!$('#fnameupdate').val().match(alphaExp))
    else if (!$('#fnameupdate').val().match(alphaExp))
    {
        callToolTipUpdate('fnameupdate1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#lnameupdate').val().trim() === '') {
        callToolTipUpdate('lnameupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    ////alert(!$('#lnameupdate').val().match(alphaExp))
    else if (!$('#lnameupdate').val().match(alphaExp))
    {
        callToolTipUpdate('lnameupdate1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#mailupdate').val().trim() === '') {
        callToolTipUpdate('mailupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!validateEmail1())
    {
        console.log('inside invalid email')
        callToolTipUpdate('emailupdate', 'show');
        indexError = indexError + 1;
    }


    if ($('#cnoupdate').val().trim() === '') {
        callToolTipUpdate('cnoupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!phonenumber1())
    {
        console.log('inside invalid contact number')
        callToolTipUpdate('phnupdate', 'show');
        indexError = indexError + 1;

    }

    //    if ($('#usernameupdate').val().trim() === '') {
    //        callToolTipUpdate('usernameupdate', 'show');
    //        if (indexError == 0) {
    //
    //        }
    //        indexError = indexError + 1;
    //    }


    if ($('#typeupdate').val().trim() === '') {
        callToolTipUpdate('typeupdate', 'show');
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


function updateUserSave111() {

    $('#usernameupdate').val();
    $('#passwordupdate').val();
    $('#confirmpassupdate').val();
    $('#typeupdate').val();
    $('#sr_no').val();

    var cname = $('#hostnameupdate').val();
    var bname = $('#branchUpdate').val();
    console.log('bname:' + bname)
    $.ajax({
        type: 'POST',
        url: 'updateUserSave1',
        data: "usernameupdate=" + $('#usernameupdate').val()
                + "&fnameupdate=" + $('#fnameupdate').val()
                + "&lnameupdate=" + $('#lnameupdate').val()
                + "&mailupdate=" + $('#mailupdate').val()
                + "&cnoupdate=" + $('#cnoupdate').val()
                + "&typeupdate=" + $('#typeupdate').val()
                + "&sr_no=" + $('#sr_no').val()
                + "&branchUpdate=" + bname
                + "&hostnameupdate=" + cname,
        success: function(data) {
////alert("update"+data)
            if (data == "success") {
                swal({
                    title: "Successfully!",
                    text: "Record Updated",
                    type: "success",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/ViewAppUser.jsp";
                    }
                })
            }


            else if (data == "duplicate") {
                swal({
                    title: "Exist!",
                    text: "Data Already Exist!",
                    type: "success",
                    width: '300px',
                    height: '90px !important',
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/ViewAppUser.jsp";
                    }
                })
            }


            else {

                swal({
                    title: "Unsuccessfull!",
                    text: "Record not updated!",
                    type: "error",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/ViewAppUser.jsp";
                    }
                })
            }
            $('#usernameupdate').val("")
            $('#passwordupdate').val("")
            $('#confirmpassupdate').val("")
            $('#typeupdate').val("")

        }
    })
}

//------------------shital--------------------



/* global favorite  */
var favorite = [];
$('#Manage-Application').on('hidden.bs.modal', function(e)
{
    location.reload();
});


$("#CreateApps").click(function() {

    var checkboxes1 = document.querySelectorAll('input[name="check"]:checked'), values2 = [];
    Array.prototype.forEach.call(checkboxes1, function(el) {
        values2.push(el.value);

    });
    var checkboxes2 = document.querySelectorAll('input[name="check2"]:checked'), values3 = [];
    Array.prototype.forEach.call(checkboxes2, function(el) {
        values3.push(el.value);

    });
    var checkboxes3 = document.querySelectorAll('input[name="check3"]:checked'), values4 = [];
    Array.prototype.forEach.call(checkboxes3, function(el) {
        values4.push(el.value);

    });
    var favorite = values2;
    var reports = values3;
    var tablist = values4;
//    alert(values2);
//    alert(values3);
//    alert(values4);

    $.ajax({
        url: "addUsers1",
        type: "POST",
        data: "fname=" + $('#fname').val()
                + "&lname=" + $('#lname').val()
                + "&mail=" + $('#mail').val()
                + "&cno=" + $('#cno').val()
                + "&user=" + $('#user').val()
                + "&pass=" + $('#pass').val()
                + "&Cpass=" + $('#Cpass').val()
                + "&bname=" + $('#bname').val()
                + "&cname=" + $('#cname').val()
                + "&favorite=" + favorite
                + "&reports=" + reports
                + "&tablist=" + tablist,
        success: function(data22) {
//            alert(data22);
            if (data22 == "success") {
                swal({
                    title: "Successfull!",
                    text: "User created successfully!",
                    type: "success",
                    width: 350,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/CreateAppUser.jsp";
                    }
                });
            } else if (data22 == "exist") {
                swal({
                    title: "Exist!",
                    text: "Username already exist!",
                    type: "info",
                    width: 350,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/CreateAppUser.jsp";
                    }
                });
            } else {
                swal({
                    title: "Error!",
                    text: "Something Wrong!",
                    type: "warning",
                    width: 350,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/CreateAppUser.jsp";
                    }
                });
            }




        },
    });

});



window.onload = function() {
    
    multiPC();

    $.ajax({
        type: "post",
        url: 'get_Branch_Name',
        success: function(data) {
            var pollingHost = data;
            var d = pollingHost.split(",");
            var length = d.length - 1;
            var html = "<select   class='form-control' tabindex='6' id='bname' name='bname' onchange='JavaScript:showDeviceName(this.value)' multiple='multiple'>";
            for (var i = 0; i < length; i++) {
                html += '<option value="' + d[i] + '">' + d[i]
                        + '</option>';
            }
            html += "</select>";
            ////alert(html)
            document.getElementById("bname").innerHTML = html;

            multi();
            // multi();
        }
        //prompt("aa");
    });




    function multi() {


        $("#bname").multiselect({
            includeSelectAllOption: true,
            buttonWidth: '515px',
            maxHeight: 150,
            enableFiltering: true

        });

    }



},
        $("bname").change(function() {


    //////alert("The text has been changed.");



});


function multiPC() {
//////alert("in multipc--")

    $("#cname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '515px',
        maxHeight: 150,
        enableFiltering: true

    });

}
var a = "A";
function showDeviceName(branchname)
{
    var branchvalues = $('#bname').val();
    if (branchvalues === "ALL") {

        var html = "";
        html += "";
        document.getElementById("cname").innerHTML = html;
        multiPC();
    }
    else {


        var serviceUrl = 'getDevicePCName';

        $.ajax({
            url: serviceUrl,
            type: 'POST',
            data: 'branchvalues=' + branchvalues
        }).done(function(data) {

            var aa = data.split(',');
            var ererererer1 = "";
            var len = aa.length - 1;
            for (var i = 0; i < aa.length - 1; i++)
            {
                ererererer1 = ererererer1 + '<option value=' + aa[i] + '>' + aa[i] + '</option>';
            }


            $("#cname").multiselect('destroy');
            $('#cname').html(ererererer1);

            multiPC();
        });

    }
}



$("#checkAll").click(function() {
    // //////alert("inside function")
    if (this.checked) {
        // Iterate each checkbox
        $("input[name='check']").prop('checked', true);
         $("input[name='check2']").prop('checked', false);
         $("input[name='check3']").prop('checked', false);
    }
    else
    {
       $("input[name='check2']").prop('checked', false);
         $("input[name='check3']").prop('checked', false);
    }

})





function validateEmail() {
    var ret = true;
    var reg = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
    //console.log("email:"+.value)
    var emailField = $('#mail').val();
    console.log('check email:' + reg.test($('#mail').val()))
    if (reg.test(emailField) === false)
    {
        //callToolTipWrong('email', 'show');
        ret = false;
    }
    else
    {
        ret = true;
    }
    return ret;
}


function phonenumber()
{
    var inputtxt = $('#cno').val();
    console.log(inputtxt)
    var phoneno = /^\d{10}$/;
    if (inputtxt.match(phoneno))
    {
        return true;
    }
    else
    {
        callToolTipWrong('phnnno', 'show');
        return false;
    }
}

function validateEmail1() {
    var ret = true;
    var reg = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
    //console.log("email:"+.value)
    var emailField = $('#mailupdate').val();
    console.log('check email:' + reg.test($('#mailupdate').val()))
    if (reg.test(emailField) == false)
    {
        callToolTipWrong('emailupdate', 'show');
        ret = false;
    }
    else
    {
        ret = true;
    }
    return ret;
}


function phonenumber1()
{
    var inputtxt = $('#cnoupdate').val();
    console.log(inputtxt)
    var phoneno = /^\d{10}$/;
    if (inputtxt.match(phoneno))
    {
        return true;
    }
    else
    {
        callToolTipWrong('cnoupdate', 'show');
        return false;
    }
}


function checkPassstrength()
{
    var pass = $('#pass').val();
    var ret = true;
    ;
    // //////alert(pass)
    var specailcharatcers = "!#$%&'()*+,-./:;<=>?@[\]^_`{|}~";
    var passwordscore = 0;
    $('#note').show();
    for (var i = 0; i < pass.length; i++)
    {
        if (specailcharatcers.indexOf(pass.charAt(i)) > -1)
        {
            passwordscore += 20;
        }
    }

    if (/[a-z]/.test(pass))
    {
        console.log('inside lowercase')
        passwordscore += 20;
    }
    if (/[A-Z]/.test(pass))
    {
        console.log('inside uppercase')
        passwordscore += 20;
    }
    if (/[\d]/.test(pass))
    {
        console.log('inside numbers')
        passwordscore += 20;
    }
    if (pass.length >= 7)
    {
        console.log('inside length')
        passwordscore += 20;
    }
    ////////alert(passwordscore)
    var strength = "Weak";
    if (passwordscore >= 100)
    {
        strength = "Strong";
    }
    else if (passwordscore >= 80)
    {
        strength = "Medium";
    }
    else if (passwordscore >= 60)
    {
        strength = "Weak";
    }

    ////////alert('strength now:'+strength)
    document.getElementById('label').innerHTML = strength;
    $('#label').show();
    if (strength === "Strong")
    {
        document.getElementById('label').style.color = "green";
        $('#note').hide()
    }
    else if (strength === "Medium")
    {
        document.getElementById('label').style.color = "yellow";
    }
    else if (strength === "Weak")
    {
        document.getElementById('label').style.color = "red";
    }

    if (strength === "Strong")
    {
        callToolTipUpdate1('label', 'destroy');
        ret = true;
        $('#note').hide()
    }
    else
    {
        //callToolTipUpdate1('label', 'show');
        ret = false;

    }
    return ret;
}

function checkPassstrength1()
{
    var pass = $('#passwreset').val();
    var ret = true;
    ;
    // //////alert(pass)
    var specailcharatcers = "!#$%&'()*+,-./:;<=>?@[\]^_`{|}~";
    var passwordscore = 0;
    $('#note').show();
    for (var i = 0; i < pass.length; i++)
    {
        if (specailcharatcers.indexOf(pass.charAt(i)) > -1)
        {
            console.log('pass contains specail character')
            passwordscore += 20;
        }
    }

    if (/[a-z]/.test(pass))
    {
        console.log('pass contains lowercase')
        passwordscore += 20;
    }
    if (/[A-Z]/.test(pass))
    {
        console.log('pass contains uppercase')
        passwordscore += 20;
    }
    if (/[\d]/.test(pass))
    {
        console.log('pass contains number')
        passwordscore += 20;
    }
    if (pass.length >= 7)
    {
        console.log('pass length >7')
        passwordscore += 20;
    }
    ////////alert(passwordscore)
    var strength = "Weak";
    if (passwordscore >= 100)
    {
        strength = "Strong";
    }
    else if (passwordscore >= 80)
    {
        strength = "Medium";
    }
    else if (passwordscore >= 60)
    {
        strength = "Weak";
    }

    ////////alert('strength now:'+strength)
    document.getElementById('label').innerHTML = strength;
    $('#label').show();
    if (strength === "Strong")
    {
        document.getElementById('label').style.color = "green";
        $('#note1').hide()
    }
    else if (strength === "Medium")
    {
        document.getElementById('label').style.color = "yellow";
    }
    else if (strength === "Weak")
    {
        document.getElementById('label').style.color = "red";
    }

    if (strength === "Strong")
    {
        callToolTipUpdate1('label', 'destroy');
        ret = true;
        $('#note1').hide()
    }
    else
    {
        callToolTipUpdate1('label', 'show');
        ret = false;

    }
    return ret;
}


var callToolTip231 = function(fieldName, status) {

    if (fieldName == "user") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter User Name<span>";
    } else if (fieldName == "pass") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Password<span>";
    }
    else if (fieldName == "Cpass") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Confirm Password<span>";
    }
    else if (fieldName == "pass") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Password<span>";
    }
    else if (fieldName == "fname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter First Name<span>";
    }
    else if (fieldName == "fname1") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Character only for First Name<span>";
    }
    else if (fieldName == "lname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Last Name<span>";
    }
    else if (fieldName == "lname1") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>lease Enter Character only for Last Name<span>";
    }
    else if (fieldName == "user1") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>lease Enter Character only for Last Name<span>";
    }
    else if (fieldName == "mail") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Email Id<span>";
    }
    else if (fieldName == "cno") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Contact No<span>";
    }

    else if (fieldName == "type") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Type<span>";
    } else if (fieldName == "passnotmatch") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Password Not Matched!<span>";
    }
    else if (fieldName == "passwreset") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Password<span>";
    }
    else if (fieldName == "usernamereset") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Username<span>";
    }
    else if (fieldName == "cpassreset") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Confirm Password<span>";
    }


    else if (fieldName == "multioem") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select  OEM<span>";
    }

//    else if (fieldName == "cname1") {
//        //$("#email").tooltip('destroy');
//        var errorMessage = "<span>Please Select  Customer Name<span>";
//    } else if (fieldName == "cname3") {
//        //$("#email").tooltip('destroy');
//        var errorMessage = "<span>Please Select  Branch Name<span>";
//    }
    else if (fieldName === "manage") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Define  scope to user<span>";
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

//function resetTooltip(){
//    
//  // $("#manage").tooltip('hide'); 
//}

//focus out
$('#user').on('focusout', function() {
    var usertype = $('#user').val();

    if (usertype.trim() == "") {
        callToolTip231('user', 'show');
    }
    else {
        callToolTip231('user', 'hide');
    }
});
$('#type').on('focusout', function() {
    var usertype = $('#type').val();

    if (usertype.trim() == "") {
        callToolTip231('type', 'show');
    }
    else {
    }
});
$('#pass').on('focusout', function() {
    var usertype = $('#pass').val();

    if (usertype.trim() == "") {
        callToolTip231('pass', 'show');
    }
    else {
        callToolTip231('pass', 'hide');
    }
});
$('#Cpass').on('focusout', function() {
    var usertype = $('#Cpass ').val();

    if (usertype.trim() == "") {
        callToolTip231('Cpass', 'show');
    }
    else {
        callToolTip231('Cpass', 'hide');
    }
});
$('#fname').on('focusout', function() {
    var usertype = $('#fname ').val();

    if (usertype.trim() == "") {
        callToolTip231('fname', 'show');
    }
    else {
        callToolTip231('fname', 'hide');
    }
});
$('#lname').on('focusout', function() {
    var usertype = $('#lname ').val();

    if (usertype.trim() == "") {
        callToolTip231('lname', 'show');
    }
    else {
        callToolTip231('lname', 'hide');
    }
});
$('#mail').on('focusout', function() {
    var usertype = $('#mail ').val();

    if (usertype.trim() == "") {
        callToolTip231('mail', 'show');
    }
    else if (!validateEmail())
    {
        console.log('invali email')
        callToolTipWrong('email', 'hide');
    }
    else {
        callToolTip231('mail', 'hide');
    }
});
$('#cno').on('focusout', function() {
    var usertype = $('#cno ').val();

    if (usertype.trim() == "") {
        callToolTip231('cno', 'show');
    }
    else {
        callToolTip231('cno', 'hide');
    }
});



$('#multioem').on('focusout', function() {
    callToolTip231('multioem', 'destroy');
    var usertype = $('#oem').val();

    if (usertype.trim() == "") {
        callToolTip231('oem', 'show');
    }
    else {
        callToolTip231('oem', 'hide');
    }
    $
});


//$('#cname1').on('focusout', function () {
//    callToolTip231('cname1', 'destroy');
//    var usertype = $('#cname').val();
//
//    if (usertype.trim() == "") {
//        callToolTip231('cname', 'show');
//    }
//    else {
//        callToolTip231('cname', 'hide');
//    }
//    $
//});
//
//$('#cname3').on('focusout', function () {
//    callToolTip231('cname3', 'destroy');
//    var usertype = $('#bname').val();
//
//    if (usertype.trim() == "") {
//        callToolTip231('bname', 'show');
//    }
//    else {
//        callToolTip231('bname', 'hide');
//    }
//    $
//});


// ----------------------------------Update--------------------------


$('#usernameupdate').on('focusout', function() {
    var web = $('#usernameupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('usernameupdate', 'show');
    }
    else {
        callToolTipUpdate('usernameupdate', 'hide');
    }
});

$('#fnameupdate').on('focusout', function() {
    var web = $('#fnameupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('fnameupdate', 'show');
    }
    else {
        callToolTipUpdate('fnameupdate', 'hide');
    }
});

$('#lnameupdate').on('focusout', function() {
    var web = $('#lnameupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('lnameupdate', 'show');
    }
    else {
        callToolTipUpdate('lnameupdate', 'hide');
    }
});

$('#typeupdate').on('focusout', function() {
    var web = $('#typeupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('typeupdate', 'show');
    }
    else {
        callToolTipUpdate('typeupdate', 'hide');
    }
});
$('#mailupdate').on('focusout', function() {
    var web = $('#mailupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('mailupdate', 'show');
    }
    else {
        callToolTipUpdate('mailupdate', 'hide');
    }
});
$('#cnoupdate').on('focusout', function() {
    var web = $('#cnoupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('cnoupdate', 'show');
    }
    else {
        callToolTipUpdate('cnoupdate', 'hide');
    }
});


//---------------------- End Update function----------------------

$('#user').on('focus', function() {
    callToolTip231('user', 'destroy');
});
$('#fname').on('focus', function() {
    callToolTip231('fname', 'destroy');
});
$('#lname').on('focus', function() {
    callToolTip231('lname', 'destroy');
});
$('#mail').on('focus', function() {
    callToolTipWrong('email', 'destroy');
    callToolTip231('mail', 'destroy');
});
$('#cno').on('focus', function() {
    callToolTip231('cno', 'destroy');
    callToolTipWrong('phnnno', 'hide');
});
$('#user').on('focus', function() {
    callToolTip231('user', 'destroy');
});
//$('#cname').on('focus', function () {
//    callToolTip231('cname', 'destroy');
//});

$('#type').on('focus', function() {
    callToolTip231('type', 'destroy');
});
$('#pass').on('focus', function() {
    callToolTip231('pass', 'destroy');
});
$('#Cpass').on('focus', function() {
    callToolTip231('Cpass', 'destroy');
});
$('#year').on('focus', function() {
    callToolTip231('year', 'destroy');
});
//$('#bname').on('focus', function () {
//    callToolTip231('bname', 'destroy');
//});

//----------- Update function focus--------------
$('#usernameupdate').on('focus', function() {
    callToolTipUpdate('usernameupdate', 'destroy');
});
$('#passwordupdate').on('focus', function() {
    callToolTipUpdate('passwordupdate', 'destroy');
});
$('#confirmpassupdate').on('focus', function() {
    callToolTipUpdate('confirmpassupdate', 'destroy');
});
$('#typeupdate').on('focus', function() {
    callToolTipUpdate('typeupdate', 'destroy');
});


//------------------- Update call function -----------------------------------
var callToolTipUpdate = function(fieldName, status) {
    if (fieldName == "mail") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Correct Email ID<span>";
    } else if (fieldName == "cno") {
        var errorMessage = "<span>Please Enter Correct Contact No<span>";
    }
    else if (fieldName == "pass") {
        var errorMessage = "<span>Please Enter Password More then 6 Characters<span>";
    }
    else if (fieldName == "usernameupdate") {
        var errorMessage = "<span>Please Enter Username<span>";
    }
    else if (fieldName == "fnameupdate") {
        var errorMessage = "<span>Please Enter First Name<span>";
    }
    else if (fieldName == "fnameupdate1") {
        var errorMessage = "<span>Please Enter Character only for First Name<span>";
    }
    else if (fieldName == "lnameupdate") {
        var errorMessage = "<span>Please Enter Last Name<span>";
    }
    else if (fieldName == "lnameupdate1") {
        var errorMessage = "<span>Please Enter Character only for Last Name<span>";
    }
    else if (fieldName == "mailupdate") {
        var errorMessage = "<span>Please Enter Email ID<span>";
    }

    else if (fieldName == "cnoupdate") {
        fieldName = "cnoupdate"
        $("#phnupdate").tooltip('destroy');
        var errorMessage = "<span>Please Enter contact No<span>";
    }
    else if (fieldName == "emailupdate") {
        var errorMessage = "<span>Please Enter Correct contact No<span>";
    }
    else if (fieldName == "phnupdate") {
        fieldName = "phnupdate"
        $("#cnoupdate").tooltip('destroy');
        var errorMessage = "<span>Please Enter Correct Contact No<span>";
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

var callToolTipWrong = function(fieldName, status) {
    if (fieldName == "email") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Correct Email ID<span>";
    } else if (fieldName == "phnnno") {
        var errorMessage = "<span>Please Enter Correct Contact No<span>";
    } else if (fieldName == "emailupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Correct Email ID<span>";
    } else if (fieldName == "cnoupdate") {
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
}

var callToolTipUpdate1 = function(fieldName, status) {
    if (fieldName == "label") {
        var errorMessage = "<span>Password Must contain atleast one number,one lowercase,one uppercase and one special character<span>";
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



var addUserCheck = function() {

    //  //////alert("AddFooterChecvhg ")
    indexError = 0;
    var alphaExp = /^[a-zA-Z '.-]+$/;
    if ($('#fname').val().trim() === '') {
        callToolTip231('fname', 'show');

        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!$('#fname').val().match(alphaExp))
    {
        callToolTip231('fname1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#lname').val().trim() === '') {
        callToolTip231('lname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!$('#lname').val().match(alphaExp))
    {
        callToolTip231('lname1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#mail').val().trim() === '') {
        callToolTip231('mail', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    else if (!validateEmail())
    {
        console.log('inside invalid email')
        callToolTipUpdate('email', 'show');
        indexError = indexError + 1;
    }
    if ($('#cno').val().trim() === '') {
        callToolTip231('cno', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!phonenumber())
    {
        console.log('inside invalid contact number')
        //callToolTipWrong('phnno', 'show');
        indexError = indexError + 1;

    }

    if ($('#user').val().trim() === '') {
        callToolTip231('user', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!$('#user').val().trim().match(alphaExp))
    {
        callToolTip231('user1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#pass').val().trim() === '') {
        callToolTip231('pass', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }




    if ($('#Cpass').val().trim() === '') {
        callToolTip231('Cpass', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if (!($('#Cpass').val().trim() === '' && $('#pass').val().trim() === '')) {
        if (!checkPass())
        {
            indexError = indexError + 1;
        }

    }
    if (!checkPassstrength())
    {

        callToolTipUpdate1('label', 'show');
        indexError = indexError + 1;
    }

    if ($('#type').val().trim() === '') {
        callToolTip231('type', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }





    if ($('#oem').find(":selected").text() === "") {

        callToolTip231('multioem', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


//
//        if ($('#cname1').find(":selected").text() === "") {
//
//        callToolTip231('cname1', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//
//    if ($('#cname3').find(":selected").text() === "") {
//
//        callToolTip231('cname3', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }

    var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function(el) {
        values.push(el.value);
    });

    if (!values.length > 0)
    {
        callToolTip231('manage', 'show');
        indexError = indexError + 1;

    }
    else if (values.length > 0)
    {
        callToolTip231('manage', 'hide');
//         indexError = indexError + 1;

    }



    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}


var resetPassCheck = function() {

    //  //////alert("AddFooterChecvhg ")
    indexError = 0;

    //    if ($('#usernamereset').val().trim() === '') {
    //        callToolTip231('usernamereset', 'show');
    //        if (indexError == 0) {
    //
    //        }
    //        indexError = indexError + 1;
    //    }
    if ($('#passwreset').val().trim() === '') {
        callToolTip231('passwreset', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!checkPassstrength1())
    {
        callToolTipUpdate1('label', 'show');
        indexError = indexError + 1;
    }

    if ($('#cpassreset').val().trim() === '') {
        callToolTip231('cpassreset', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if (!checkPass1())
    {
        indexError = indexError + 1;
    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}


//$(function() {
//
//
//    var serviceUrl = "getUsers1";
//    $.ajax(
//            {
//                type: 'POST',
//                url: serviceUrl,
//                dataType: 'json'
//            })
//            .done(
//                    function(data) {
//                        //  alert("Pratiksha= "+data);
//                        $("#dataTable1").DataTable({
//                            lengthChange: !1,
//                            "processing": true,
//                            paging: false,
//                            searching: false,
//                            // "dom": 'rt',
//                            "pageLength": 10,
//                            data: data,
//                            columns: [
////                                {
////                                    title: "Sr No"
////                                },
//                                {
//                                    title: "User Name"
//                                },
//                                {
//                                    title: "Type"
//                                },
//                                {
//                                    title: "Contact No"
//                                },
//                                {
//                                    title: "Email Id"
//                                },
//                                {
//                                    title: "First Name"
//                                },
//                                {
//                                    title: "Last Name"
//                                },
//                                {
//                                    title: "Actions"
//                                },
//                            ],
//                            "oLanguage": {// the caption next to the search box
//                                "sSearch": "Search:"
//                            },
//                            buttons: ["copy", "excel", "pdf", "colvis"]
//                        });
//
//
//
//                    });
//    //  $('#dataTable1').dataTable().fnDestroy();
//});

function manageuserdetails(id, username1) {

    // //////alert("id-=" + id)
////////alert("username1-=" + username1)

    $('input[name="check"]').prop('checked', false);
    $('input[name="check1"]').prop('checked', false);
    $('input[name="checkAll1"]').prop('checked', false);
    $('input[name="check2"]').prop('checked', false);
    $('input[name="checkAll2"]').prop('checked', false);
    $('input[name="check3"]').prop('checked', false);
    $('input[name="checkAll3"]').prop('checked', false);
    $('input[name="check4"]').prop('checked', false);
    $('input[name="checkAll4"]').prop('checked', false);
    $('input[name="check5"]').prop('checked', false);
    $('input[name="checkAll5"]').prop('checked', false);
    $('input[name="check6"]').prop('checked', false);
    $('input[name="checkAll6"]').prop('checked', false);
    $('input[name="check7"]').prop('checked', false);
    $('input[name="checkAll7"]').prop('checked', false);
    $('input[name="check8"]').prop('checked', false);
    $('input[name="checkAll8"]').prop('checked', false);
    $('input[name="check9"]').prop('checked', false);
    $('input[name="checkAll9"]').prop('checked', false);
    $('input[name="check10"]').prop('checked', false);
    $('input[name="checkAll10"]').prop('checked', false);
    $('input[name="check11"]').prop('checked', false);
    $('input[name="checkAll11"]').prop('checked', false);
    $('input[name="check12"]').prop('checked', false);
    $('input[name="checkAll12"]').prop('checked', false);
    $('input[name="check13"]').prop('checked', false);
    $('input[name="checkAll13"]').prop('checked', false);
    $('input[name="check14"]').prop('checked', false);
    $('input[name="checkAll14"]').prop('checked', false);
    $('input[name="check15"]').prop('checked', false);
    $('input[name="checkAll15"]').prop('checked', false);
    $('input[name="check16"]').prop('checked', false);
    $('input[name="checkAll16"]').prop('checked', false);

    $.ajax({
        type: 'POST',
        url: 'ManageUserDet',
        data: 'id=' + id
                + "&username1=" + username1,
    }).done(function(data) {
        // //////alert("manage"+data)
        var data1 = data.split("#")

        var userData = data1[0].split(",");
        var userData1 = data1[1].split(",");
        // //////alert("userData==" + userData)

        ////////alert("sdgfsdfg" + userData[0])

        if (userData.includes('TSS-Security'))

        {
            //   //////alert("tss security")
            $('#tsssecurity').prop("checked", true);
        }

        if (userData.includes('TBA-ATM-ID'))

        {
            $('#tbaAtmid').prop("checked", true);
        }


        if (userData.includes('Dashboard-Summary3'))

        {
            $('#dashboardsummary3').prop("checked", true);
        }
        if (userData.includes('Dashboard-Summary'))

        {
            $('#dashboardsummary').prop("checked", true);
        }


        if (userData.includes('ITInfrastructureHorizonatal'))

        {
            $('#ITInfrsHorizatal').prop("checked", true);
        }

        if (userData.includes('ITInfrastructureVertical'))

        {
            $('#ITInfrsVertical').prop("checked", true);
        }
        if (userData.includes('Policy-dashboard'))

        {
            $('#policydashboard').prop("checked", true);
        }
        if (userData.includes('Zone-Wise-Dashboard'))

        {
            $('#ZoneWiseDashboard').prop("checked", true);
        }
        if (userData.includes('Asset-management'))

        {
            $('#Assetmang').prop("checked", true);
        }



        if (userData.includes('Add-ATMOEM'))

        {
            $('#ADDOEM').prop("checked", true);
        }
        if (userData.includes('Unauthorized-Software'))

        {
            $('#UnauthrorizeSoftware').prop("checked", true);
        }

        if (userData.includes('Risk-Management'))

        {
            $('#RISKmanagement').prop("checked", true);
        }
        if (userData.includes('outRisk-management'))

        {
            $('#outRiskmanagement').prop("checked", true);
        }
        if (userData.includes('NMSBoard'))

        {
            $('#NMS1').prop("checked", true);
        }
        if (userData.includes('NetworkMang-Security'))

        {
            $('#NetMangSecurity').prop("checked", true);
        }
        if (userData.includes('Secure-Config'))

        {
            $('#SecureConfig').prop("checked", true);
        }
        if (userData.includes('remove-MEDIA'))

        {
            $('#removeMEDIA').prop("checked", true);
        }

        if (userData.includes('backup-restore'))

        {
            $('#backupandrestore').prop("checked", true);
        }
        if (userData.includes('UseraccesscontrolMnag'))

        {
            $('#Useraccesscontrol').prop("checked", true);
        }




        if (userData.includes('ViewATMData'))

        {
            $('#Autorun').prop("checked", true);
        }

        if (userData.includes('Education-Awareness'))

        {
            $('#education').prop("checked", true);
        }

        if (userData.includes('antivirus-Patchmange'))

        {
            $('#antivirus').prop("checked", true);
        }



        if (userData.includes('Masters'))

        {
            $('#Master').prop("checked", true);
        }

        if (userData.includes('Parameters'))
        {

            $('#Parameter').prop("checked", true);
        }
        if (userData.includes('Auto-config'))

        {
            $('#Autoconfig').prop("checked", true);
        }
        if (userData.includes('Settings'))

        {
            $('#setting').prop("checked", true);
        }


        if (userData.includes('Super-Setting'))

        {
            $('#SuperSetting').prop("checked", true);
        }
        if (userData.includes('Super-Threadpolicy'))

        {
            $('#SuperThreadpolicy').prop("checked", true);
        }


        if (userData.includes('Health-report'))

        {
            $('#Healthreport').prop("checked", true);
        }
        if (userData.includes('Policy-report'))

        {
            $('#Policyreport').prop("checked", true);
        }
        if (userData.includes('Compliance-report'))

        {
            $('#Compliancereport').prop("checked", true);
        }
        if (userData.includes('Graphs'))

        {
            $('#graph').prop("checked", true);
        }


        if (userData.includes('createApplicationUser'))

        {
            $('#createApplicationuser').prop("checked", true);
        }
        if (userData.includes('ViewApplicationUser'))

        {
            $('#viewViewApplicationuserapp').prop("checked", true);
        }





        $("#Manage-Application").modal("show");
        document.getElementById('dynamic-read').innerHTML = ("<button style='margin-left: 45%;' onclick='update_App_User(\"" + id + "\",\"" + username1 + "\");' class='btn btn-primary m-t-10' type='submit'><span>Update</span></button>");

    });



}

function update_App_User(id, username1) {

    console.log("username==" + username1)
//   var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
//    Array.prototype.forEach.call(checkboxes, function (el) {
//        values.push(el.value);
//
//    });
    var all_values = new Array();
    var rght_click = new Array();
//    all_values = values.toString();
    $("input:checkbox[class=moduleds]:checked").each(function() {
        all_values.push($(this).val());
    });
    console.log("ashfkafkjafkjafaf" + all_values)

    $("input:checkbox[class=moduleds1]:checked").each(function() {
        rght_click.push($(this).val());
    });
    console.log("rght_click==" + rght_click)

    $.ajax({
        type: 'POST',
        url: 'updateuserdet',
        data: 'all_values=' + all_values
                + "&username1=" + username1
                + "&rght_click=" + rght_click,
        success: function(data) {

            if (data == "success") {
                swal({
                    title: "Successfully!",
                    text: "Record Updated",
                    type: "success",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/ViewAppUser.jsp";
                    }
                })
            }





            else {

                swal({
                    title: "error!",
                    text: "Record not updated!",
                    type: "error",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/ViewAppUser.jsp";
                    }
                })
            }


        }
    })

}

$('#checkAll').click(function()
{
    //////alert("before start loop...");
    // favorite = [];
    $.each($("input[name='check']:checked"), function() {
        favorite.push($(this).val());
        // //////alert("value added...");
    });
    //////alert("My favourite sports are: " + favorite.join(", "));
});

//$("input[name='check']").click(function()
//{
//    //////alert("one click...");
////   var favorite = [];
//           $.each($("input[name='check']:checked"), function(){
//               favorite.push($(this).val());
//              // //////alert("value added...");
//           });
//           //////alert("My favourite ONE are: " + favorite.join(", "));
//           
//          
//    
//    
//    
//    
//    
//});





$("input[name='check']").click(function()
{
    // //////alert("one click...");
//   var favorite = [];
    //$.each($("input[name='check']:checked"), function(){
    favorite.push($(this).val());
    // //////alert("value added...");
    // });
    //////alert("My favourite ONE are: " + favorite.join(", "));







});


//$('#manage').click(function()
//{
//    //////alert("call to ajx with value="+favorite)
//     $.ajax({
//                    url:"addScope",  //action name of struts
//                    type:"POST",
//                    data: "favorite=" + favorite,
//               
//                    
//                    success: function(data22){
//                        //////////alert("success show user");
//                       
//                            
//                            
//                    },
//                    
//                
//                });
//});

$("input[name='check']").click(function()
{
    if ($("input[name='check']:checked").length == $("input[name='check']").length)
    {
        $("input[name='check1']").prop('checked', true);
    }
    else
    {
        $("input[name='check1']").prop('checked', false);
    }
});
$('#checkallEPS').click(function()
{
    if ($(this).is(":checked"))
    {
        $("input[name='check']").prop('checked', true);
    }
    else
    {
        $("input[name='check']").prop('checked', false);
    }
});
$("input[name='check']").click(function()
{
//    if ($("input[name='check']:checked").length == $("input[name='check']").length)
//    {
//        $("input[name='check2']").prop('checked', true);
//    }
//    else
//    {
//        $("input[name='check2']").prop('checked', false);
//    }
});
$('#checkallCyber').click(function()
{
    if ($(this).is(":checked"))
    {
        $("input[name='check']").prop('checked', true);
    }
    else
    {
        $("input[name='check']").prop('checked', false);
    }
});
$("input[name='check']").click(function()
{
//    if ($("input[name='check']:checked").length == $("input[name='check']").length)
//    {
//        $("input[name='check3']").prop('checked', true);
//    }
//    else
//    {
//        $("input[name='check3']").prop('checked', false);
//    }
});
$('#checkallAdmin').click(function()
{
    if ($(this).is(":checked"))
    {
        $("input[name='check']").prop('checked', true);
    }
    else
    {
        $("input[name='check']").prop('checked', false);
    }
});
$("input[name='check']").click(function()
{
    if ($("input[name='check']:checked").length == $("input[name='check']").length)
    {
        $("input[name='check4']").prop('checked', true);
    }
    else
    {
        $("input[name='check4']").prop('checked', false);
    }
});
$('#checkallSuperAdmin').click(function()
{
    if ($(this).is(":checked"))
    {
        $("input[name='check']").prop('checked', true);
    }
    else
    {
        $("input[name='check']").prop('checked', false);
    }
});
$("input[name='check']").click(function()
{
    if ($("input[name='check']:checked").length == $("input[name='check']").length)
    {
        $("input[name='check5']").prop('checked', true);
    }
    else
    {
        $("input[name='check5']").prop('checked', false);
    }
});
$('#checkallReport').click(function()
{
    if ($(this).is(":checked"))
    {
        $("input[name='check']").prop('checked', true);
    }
    else
    {
        $("input[name='check']").prop('checked', false);
    }
});
$("input[name='check']").click(function()
{
    if ($("input[name='check']:checked").length == $("input[name='check']").length)
    {
        $("input[name='check6']").prop('checked', true);
    }
    else
    {
        $("input[name='check6']").prop('checked', false);
    }
});
$('#checkallSetting').click(function()
{
    if ($(this).is(":checked"))
    {
        $("input[name='check']").prop('checked', true);
    }
    else
    {
        $("input[name='check']").prop('checked', false);
    }
});
$("input[name='check']").click(function()
{
    if ($("input[name='check']:checked").length == $("input[name='check']").length)
    {
        $("input[name='check7']").prop('checked', true);
    }
    else
    {
        $("input[name='check7']").prop('checked', false);
    }
});


function resetPass(id)
{
    $.ajax({
        type: 'POST',
        url: 'resetPassData',
        data: 'id=' + id
    }).done(function(data) {
        ////////alert(data)
        var userdata = data.split(',');
        $('#sr_noreset').val(userdata[0]);
        $('#usernamereset').val(userdata[1]);
        $("#modelreset").modal("show");


        // }
    });
}

$("#reset_user_btn").click(function() {

    if (resetPassCheck())
    {
        $.ajax({
            type: 'POST',
            url: 'resetPassword',
            data: 'id=' + $('#sr_noreset').val() +
                    '&usernamereset=' + $('#usernamereset').val() +
                    '&passwreset=' + $('#passwreset').val() +
                    '&cpassreset=' + $('#cpassreset').val()

        }).done(function(data) {
            if (data == "success") {
                swal({
                    title: "Successfully!",
                    text: "Password Reset Succussfull",
                    type: "success",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/ViewAppUser.jsp";
                    }
                })
            }


            else if (data == "duplicate") {
                swal({
                    title: "Exist!",
                    text: "Data Already Exist!",
                    type: "exist",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/ViewAppUser.jsp";
                    }
                })
            }


            else {

                swal({
                    title: "Unsuccessfull!",
                    text: "Record not updated!",
                    type: "error",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/ViewAppUser.jsp";
                    }
                })
            }

        });


    }
})


//var addUserSave = function () {
//    ////////alert( $('#oem').val())
//    //////alert( $('#cname').val())
//    $('.spinner').show();
//    var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
//    Array.prototype.forEach.call(checkboxes, function (el) {
//        values.push(el.value);
//
//    });
//
//    var rght_click = new Array();
////    all_values = values.toString();
//
//
//
//    $("input:checkbox[class=moduleds1]:checked").each(function () {
//        rght_click.push($(this).val());
//    });
//    //////alert(values);
//    //////alert('inside submit method');
//    var serviceUrl = "addUsers1";
//    //var s=   document.getElementById('#bname').value;
//   // //////alert("fgdg" + rght_click);
//    console.log('add user metho' + $('#bname').val());
//    $.ajax({
//        type: 'POST',
//        url: serviceUrl,
//        data: "user=" + $('#user').val(),
//                + "&pass=" + $('#pass').val(),
//                + "&Cpass=" + $('#Cpass').val(),
//                + "&type=" + $('#type').val(),
//                + "&fname=" + $('#fname').val(),
//                + "&lname=" + $('#lname').val(),
//                + "&mail=" + $('#mail').val(),
//                + "&cno=" + $('#cno').val(),
//                
//                + "&cname=" + $('#cname').val(),
//                + "&bname=" + $('#bname').val(),
//                + "&manage=" + $('#manage').val()
//               
//
//    }).done(function (data) {
//        //////alert("hfdg"+data)
//        $('.spinner').hide();
//        console.log("data return:" + data)
//        if (data == "success") {
//            swal({
//                title: "Insert!",
//                text: "Record Inserted",
//                type: "success",
//                width: 300,
//                height: 200,
//                showCancelButton: !0,
//                confirmButtonClass: "btn btn-danger",
//                cancelButtonClass: "btn btn-danger m-l-10",
//                confirmButtonText: "OK",
//                preConfirm: function () {
//                    var l = window.location;
//                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                    window.location.href = base_url + "/admin/CreateAppUser.jsp";
//                }
//
//            })
//
//        }
//        else if (data == "passwordnotmatch") {
//            swal({
//                title: "Insert!",
//                text: "Record Not Inserted",
//                type: "success",
//                width: 300,
//                height: 200,
//                showCancelButton: !0,
//                confirmButtonClass: "btn btn-danger",
//                cancelButtonClass: "btn btn-danger m-l-10",
//                confirmButtonText: "OK",
//                preConfirm: function () {
//                    var l = window.location;
//                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                    window.location.href = base_url + "/admin/CreateAppUser.jsp";
//                }
//
//            })
//
//        } else if (data == "duplicate") {
//            swal({
//                title: "Duplicate!",
//                text: "Record Exists",
//                type: "success",
//                width: 300,
//                height: 200,
//                showCancelButton: !0,
//                confirmButtonClass: "btn btn-danger",
//                cancelButtonClass: "btn btn-danger m-l-10",
//                confirmButtonText: "OK",
//                preConfirm: function () {
//                    var l = window.location;
//                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                    window.location.href = base_url + "/admin/CreateAppUser.jsp";
//                }
//
//            })
//
//        }
//
//    });
//}

$("#resetbtn").click(function() {
//////alert("fdhgf")
    //  $("#oem option:selected").prop("selected", false);
    //  $("#oem").multiselect('refresh');

    $("#cname option:selected").prop("selected", false);
    $("#cname").multiselect('refresh');

    callToolTip231('multioem', 'destroy');
    callToolTip231('cname1', 'destroy');

    $("#cname2").tooltip('hide');
    $("#manage").tooltip('hide');
    callToolTip231('user', 'destroy');
    callToolTip231('user1', 'destroy');
    callToolTip231('type', 'destroy');
    callToolTip231('pass', 'destroy');
    callToolTip231('Cpass', 'destroy');
    callToolTip231('year', 'destroy');
    callToolTip231('fname', 'destroy');
    callToolTip231('fname1', 'destroy');
    callToolTip231('lname', 'destroy');
    callToolTip231('lname1', 'destroy');
    callToolTip231('mail', 'destroy');
    callToolTip231('cno', 'destroy');
    callToolTipWrong('email', 'destroy');
    callToolTipWrong('phnnno', 'destroy');
    callToolTipUpdate1('label', 'destroy');

    document.getElementById('Cpass').style.backgroundColor = "white";
    $('#note1').hide();
    $('#note').hide();
    $('#label').hide();
    $('#user').val('');
    $('#type').val('');
    $('#pass').val('');
    $('#Cpass').val('');
    $('#fname').val('');
    $('#lname').val('');
    $('#mail').val('');
    $('#cno').val('');
    $('#year').val('');
    $('#cnmae2').val('');



}).show();
