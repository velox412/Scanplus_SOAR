


var callToolTip12 = function (fieldName, status) {
//alert("inside calltooltip")
    if (fieldName == "username") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Username<span>";
        $('#submit-btn').show();
        $('#loadingpass').hide();
    }


    else if (fieldName == "password") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Password<span>";
        $('#submit-btn').show();
        $('#loadingpass').hide();
    }
    else if (fieldName == "cpassword") {
        //  alert("insdie calltolltip")     
        var errorMessage = "<span>Please Enter Confirm Password<span>";
        $('#submit-btn').show();
        $('#loadingpass').hide();
    }
    
     else if (fieldName == "password1") {
        //  alert("insdie calltolltip")     
        var errorMessage = "<span>Password does not Match<span>";
        $('#submit-btn').show();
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

$('#username').on('focusout', function () {
    var usertype = $('#username').val();

    if (usertype.trim() == "") {
        callToolTip12('username', 'show');
    }
    else {
        callToolTip12('username', 'hide');
    }
});

$('#password').on('focusout', function () {
    
    var usertype = $('#password').val();

    if (usertype.trim() == "") {
        callToolTip12('password', 'show');
    }
    else {
        callToolTip12('password', 'hide');
    }
});


$('#cpassword').on('focusout', function () {
    var usertype = $('#cpassword').val();

    if (usertype.trim() == "") {
        callToolTip12('cpassword', 'show');
    }
    else {
        callToolTip12('cpassword', 'hide');
    }
});






$('#username').on('focus', function () {
    callToolTip12('username', 'destroy');
});

$('#password').on('focus', function () {
    callToolTip12('password', 'destroy');
});

$('#cpassword').on('focus', function () {
    callToolTip12('cpassword', 'destroy');
});




   var PasswordResetCheck2 = function () {

    // alert("insdie password check")
    indexError = 0;

    // alert(indexError)
    if ($('#username').val().trim() === '') {
        callToolTip12('username', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#password').val().trim() === '') {
        callToolTip12('password', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    // alert(indexError)




    if ($('#cpassword').val().trim() === '') {
        callToolTip12('cpassword', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#password').val() != $('#cpassword').val()) {
    
        callToolTip12('password1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }



    if (indexError > 0) {
        return false;

    } else {
         $('#spinner1').show();
        return true;
    }
}





function passwordvalid() {
     // alert("inside submit button")
  //  $('#loadingpass').show();
  //  $('#submit-btn').hide();

    // alert("inside loding")
    if (!PasswordResetCheck2())
    {
        event.preventDefault();
    } else if (PasswordResetCheck2())
    {
        addPasswordSave1();
    }

}



function addPasswordSave1() {
 //alert($('#ipadd').val())
    var serviceUrl = "resetpassword";
     $('#spinner1').show();
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: {username: $('#username').val(),
            password: $('#password').val(),
            cpassword: $('#cpassword').val(),
            ip: $('#ipadd').val(), 
        }
    }).done(function (data) {
     // alert(data)
       // $('#loadingpass').hide();
       // $('#submit-btn').show();
        $('#spinner1').hide();
        if (data == "success")
        {
            $('#loadingpass').hide();
            swal({
                title: "Successfully!",
                text: "Password Set Successfully!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/UserAccessControl/resetpassword.jsp";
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

    $('#username').val("");
    $('#password').val("");
    $('#cpassword').val("");

}
  $("#resetbtnsuccess").click(function() {
				callToolTip12('username','destroy');
				callToolTip12('password','destroy');
                                callToolTip12('cpassword','destroy');
                                callToolTip12('password1','destroy');
				
				$('#username').val("");
				$('#password').val("");	  
                                $('#cpassword').val("");	

				}).show();


$(".toggle-password").click(function() {

  $(this).toggleClass("fa-eye fa-eye-slash");
  var input = $($(this).attr("toggle"));
  if (input.attr("type") == "password") {
    input.attr("type", "text");
  } else {
    input.attr("type", "password");
  }
});
