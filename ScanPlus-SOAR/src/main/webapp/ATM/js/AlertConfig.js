/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

function validateEmail() {
    var ret = true;
    var reg = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
    // console.log("email:"+.value)
    var emailField = $('#esc_mail').val();
    console.log('check email:' + reg.test($('#emailid').val()))
    if (reg.test(emailField) == false) {
        // callToolTipWrong('email', 'show');
        ret = false;
    } else {
        ret = true;
    }
    return ret;
}

function validateEmaill() {
    var ret = true;
    var reg = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
    // console.log("email:"+.value)
    var emailField = $('#esc_mailcc').val();
    console.log('check email:' + reg.test($('#esc_mailcc').val()))
    if (reg.test(emailField) == false) {
        // callToolTipWrong('email', 'show');
        ret = false;
    } else {
        ret = true;
    }
    return ret;
}



function phonenumber() {
    var inputtxt = $('#cname').val();

    var phoneno = /^\d{10}$/;
    if (inputtxt.match(phoneno)) {
        return true;
    } else {
        // callToolTipWrong('phnnno', 'show');
        return false;
    }
}


var callToolTip3 = function(fieldName, status) {
    if (fieldName === "func2") {
        var errorMessage = "<span>Please Enter Rule Name  <span>";
    }
    else if (fieldName === "branch1") {
        var errorMessage = "<span> Please Select Branch Name <span>";
    } else if (fieldName === "esc_mail") {
        var errorMessage = "<span> Please Enter Escalator Emial ID <span>";
    } else if (fieldName === "esc_mailID") {
        var errorMessage = "<span> Please Enter Correct Escalator Emial ID <span>";
    } else if (fieldName === "esc_mailcc") {
        var errorMessage = "<span> Please Enter Escalator Emial CC ID <span>";
    } else if (fieldName === "esc_mailccID") {
        var errorMessage = "<span> Please Enter Correct Escalator Emial CC ID <span>";
    } else if (fieldName === "phnno") {
        var errorMessage = "<span> Please Enter Correct Contact No <span>";
    } else if (fieldName === "cname") {
        var errorMessage = "<span> Please Enter Contact No <span>";
    } else if (fieldName === "Time") {
        var errorMessage = "<span> Please Select Time <span>";
    }




    $("#" + fieldName).tooltip({
        trigger: 'manual',
        placement: 'top',
        title: errorMessage,
        animation: true,
        delay: 1000,
        html: true
    });

    if (status === "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }
};





var mailAlertCheck = function() {
    indexError = 0;
    if ($('#functionname').find(":selected").text() === "") {

        callToolTip3('func2', 'show');

        indexError = indexError + 1;
    }


    //alert("emailid value "+$('#esc_mail').val());
    if ($('#esc_mail').val().trim() === '') {
        //  alert("empty emailid")
        callToolTip3('esc_mailID', 'hide');
        callToolTip3('esc_mail', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    } else if (!validateEmail()) {
        //console.log('inside invalid email')
        callToolTip3('esc_mail', 'hide');
        callToolTip3('esc_mailID', 'show');
        indexError = indexError + 1;
    }

    if ($('#esc_mailcc').val().trim() === '') {
        //  alert("empty emailid")
        callToolTip3('esc_mailccID', 'hide');
        callToolTip3('esc_mailcc', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    } else if (!validateEmaill()) {
        //console.log('inside invalid email')
        callToolTip3('esc_mailcc', 'hide');
        callToolTip3('esc_mailccID', 'show');
        indexError = indexError + 1;
    }


    var selectedValues = [];
    $("#branchname1 :selected").each(function() {
        selectedValues.push($(this).val());
    });
    // alert("selectedValues " + selectedValues.length);
    if (selectedValues.toString() === '') {
        callToolTip3('branch1', 'show');

        indexError = indexError + 1;
    }



    if ($('#cname').val().trim() === '') {
        callToolTip3('cname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    } else if (!phonenumber()) {
        //console.log('inside invalid contact number')
        callToolTip3('phnno', 'show');
        indexError = indexError + 1;

    }

    if ($('#Time').val().trim() === '' || $('#Time').val().trim() === '0:00') {
        callToolTip3('Time', 'show');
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



$("#submit-btnAlert").click(function() {

    if (!mailAlertCheck())
    {
        // alert("inside if");
        event.preventDefault();

    } else if (mailAlertCheck())
    {
        //alert("inside else");
        alertConfigsave();
    }

}).show();







var alertConfigsave = function() {
 //  alert("inside alert alert config");
    // alert("Inside alert Config save")
    // callToolTip231('function2', 'hide');
    // callToolTip231('func2', 'hide');
    var radioValueMail = $("input[name='mail']:checked").val();
    // console.log(radioValueMail);

    var radioValueSMS = $("input[name='SMS']:checked").val();
    console.log(radioValueSMS);
    //alert("cnmae "+ $('#cname').val());
    //alert("branch name: "+$('#branchname1').val());
    //alert("escmail "+$('#esc_mail').val());
    // alert("time "+$('#Time').val());
    // alert("radioValueSMS "+radioValueSMS);
    // alert("radioValueSMS "+radioValueMail);


    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/"
            + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/insertalertconfig";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "cname=" + $('#cname').val()
                + "&branchname1=" + $('#branchname1').val()
                + "&esc_mail=" + $('#esc_mail').val()
                + "&func2=" + $('#functionname').val()
                + "&esc_mailcc=" + $('#esc_mailcc').val()
                + "&mailActive=" + radioValueMail
                + "&smsActive=" + radioValueSMS
                + "&time=" + $('#Time').val()




    }).done(function(data) {

        alert(data);
        if (data == "success")
        {
            swal({
                title: "Insert!",
                text: "Data Inserted",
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
                    window.location.href = base_url + "/admin/AlertConfig.jsp";
                }

            })
        }
        else if (data == "duplicate") {
            swal({
                title: "Duplicate!",
                text: "Data Already Exists",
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
                    window.location.href = base_url + "/admin/AlertConfig.jsp";
                }

            })

        }



        $('#cname').val('');
        $('#branchname1').val('');
        // $('#branch1').val('');
        $('#esc_mail').val('');
        $('#func2').val('');
        $('#esc_mailcc').val('');
        $('#mailActive').val('');
        $('#smsActive').val('');
        $('#Time').val('00:07');







    });
}


//Focus In 
$('#func2').on('focus', function() {
    callToolTip3('func2', 'destroy');
});
$('#branch1').on('focus', function() {
    callToolTip3('branchname1', 'destroy');
     callToolTip3('branch1', 'destroy');
});
$('#esc_mail').on('focus', function() {
    callToolTip3('esc_mailID', 'destroy');
    callToolTip3('esc_mail', 'destroy');
});
$('#esc_mailcc').on('focus', function() {
    callToolTip3('esc_mailcc', 'destroy');
    callToolTip3('esc_mailccID', 'destroy');
});
$('#cname').on('focus', function() {
    callToolTip3('cname', 'destroy');
    callToolTip3('phnno', 'destroy');
});
$('#Time').on('focus', function() {
    callToolTip3('Time', 'destroy');
});



$('#func2').on('focusout', function() {
	callToolTip3('func2', 'destroy');
	var usertype = $('#functionname').val();

	if (usertype == "") {
		callToolTip3('func2', 'show');
	} else {
		callToolTip3('func2', 'hide');
	}
	
});


$('#branch1').on('focusout', function() {
	callToolTip3('branch1', 'destroy');
        callToolTip3('branchname1', 'destroy');
	var usertype = $('#branchname1').val();

	if (usertype == "") {
		callToolTip3('branchname1', 'show');
                //callToolTip3('func2', 'show');
	} else {
		callToolTip3('branch1', 'hide');
                callToolTip3('branchname1', 'show');
	}
	
});




$("#resetbtnAlert").click(function() {

    $('#cname').val('');
    // $('#branchname1').val('');
    $('#esc_mail').val('');
    $('#esc_mailcc').val('');
    $('#mailActive').val('');
    $('#smsActive').val('');
    $('#Time').val('0:07');
    $("#functionname option:selected").prop("selected", false);
    $("#functionname").multiselect('refresh');
    $("#func2 option:selected").prop("selected", false);

    $("#branchname1 option:selected").prop("selected", false);
    $("#branchname1").multiselect('refresh');
    $("#branch1 option:selected").prop("selected", false);



    callToolTip3('functionname', 'destroy');
    callToolTip3('func2', 'destroy');
    callToolTip3('branch1', 'destroy');
    callToolTip3('branchname1', 'destroy');
    callToolTip3('esc_mailID', 'destroy');
    callToolTip3('esc_mail', 'destroy');
    callToolTip3('esc_mailccID', 'destroy');
    callToolTip3('esc_mailcc', 'destroy');
    callToolTip3('phnno', 'destroy');
    callToolTip3('cname', 'destroy');
    callToolTip3('Time', 'destroy');




}).show();