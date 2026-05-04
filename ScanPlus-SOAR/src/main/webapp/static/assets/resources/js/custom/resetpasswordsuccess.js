

$("#reset-password").click(function () {

    if (!resetpassword1())
    {
        event.preventDefault();
    } else if (resetpassword1()) {
        resetpassword();
    }

}).show();


var resetpassword1 = function () {

    //  alert("insdie password check")
    indexError = 0;
     var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function (el) {
        values.push(el.value);
    });
    // alert(indexError)
//     if ($('#password').val() != $('#cpassword').val()) {
//        //   alert("insidepasswordcheck")
//        callToolTip231('password1', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
    
    
    
    if ($('#password').val().trim() === '') {
        callToolTip13('password', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#cpassword').val().trim() === '') {
        callToolTip13('cpassword', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#cpassword').val().trim() != $('#password').val().trim()) {
        callToolTip13('password1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }else if (values.length == 0)
    {
        swal({
            text: "Please Select At Least One IP Address",
            width: 400
        })
    }

   

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}


var callToolTip13 = function (fieldName, status) {
//alert("inside calltooltip")
    if (fieldName == "password") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Password<span>";

    }


    else if (fieldName == "cpassword") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Confirm Password<span>";

    }
    else if (fieldName == "password1") {
        //  alert("insdie calltolltip")     
        var errorMessage = "<span>Password does not Match<span>";
        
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

$('#password').on('focusout', function () {
    var usertype = $('#password').val();

    if (usertype.trim() == "") {
        callToolTip13('password', 'show');
    }
    else {
        callToolTip13('password', 'hide');
    }
});


$('#cpassword').on('focusout', function () {
    var usertype = $('#cpassword').val();

    if (usertype.trim() == "") {
        callToolTip13('cpassword', 'show');
    }
    else {
        callToolTip13('cpassword', 'hide');
    }
});
$('#password').on('focus', function () {
    callToolTip13('password', 'destroy');
});

$('#cpassword').on('focus', function () {
    callToolTip13('cpassword', 'destroy');
});


$('#resetbtn').click(function ()
{
    callToolTip13('password', 'destroy');
    callToolTip13('cpassword', 'destroy');

})

var resetpassword = function () {
    //alert("inside reseet")
    var password = $("#password").val()
    var cpassword = $("#cpassword").val()
    var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function (el) {
        values.push(el.value);


    });

    var temp = new Array();
    var srno = "";
    var ipadd = "";
    var uname = "";
    var bname = "";
    var pass = "";

    temp = values.toString().split(",");


    for (var i = 0; i < temp.length; i++)
    {

        var ipadd1 = document.getElementById("ipadd" + temp[i]).value;
        ipadd += ipadd1 + ","
        var uname1 = document.getElementById("uname" + temp[i]).value;
        uname += uname1 + ","



    }


    // alert($('#check1').values())
    //alert(values)
    //alert(ipadd)
    //alert(uname)
    var serviceUrl = "resetmultipalpasswordsuccess";
$('#spinner2').show();
//alert(serviceUrl)
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "srno=" + values.toString()
                + "&ipadd=" + ipadd
                + "&uname=" + uname
                + "&pass=" + password


    }).done(function (data) {
$('#spinner2').hide();
        swal({
            text: data,
            width: 300,
            showCancelButton: !0,
            confirmButtonClass: "btn btn-success",
            cancelButtonClass: "btn btn-danger m-l-10",
            preConfirm: function () {
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href = base_url + "/UserAccessControl/resetpasswordmultipal.jsp";
            }
        })

    });

}


$("#selectall55").click(function () {
    // alert("inside function")
    if (this.checked) {
        // Iterate each checkbox
        $(':checkbox').each(function () {
            this.checked = true;
        });
    }
    else
    {
        $(':checkbox').each(function () {
            this.checked = false;
        });
    }


});


$('#ResetBtn5').click(function ()
{
     callToolTip13('password1', 'destroy');
     $('.selek33').each(function () {
        this.checked = false;
    });
    
    $('.check2').each(function () {
        this.checked = false;     
    });
    
    callToolTip13('password', 'destroy');
    $('password').val("");
    callToolTip13('cpassword', 'destroy');
    $('cpassword').val("");
    
})
$(".toggle-password").click(function() {

  $(this).toggleClass("fa-eye fa-eye-slash");
  var input = $($(this).attr("toggle"));
  if (input.attr("type") == "password") {
    input.attr("type", "text");
  } else {
    input.attr("type", "password");
  }
});

