var callToolTip1772 = function(fieldName, status) {
    if (fieldName == "username1") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Username<span>";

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
        callToolTip1772('username1', 'show');
    }
    else {
        callToolTip1772('username1', 'hide');
    }
});

$('#username1').on('focus', function() {
    callToolTip1772('username1', 'destroy');
});

var PasswordResetCheck55 = function() {

    indexError = 0;

    if ($('#username1').val().trim() === '') {
        callToolTip177('username1', 'show');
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


function credentila() {

    if (!PasswordResetCheck55())
    {
        event.preventDefault();
    } else if (PasswordResetCheck55())
    {
        addPasswordSave55();
    }

}

function addPasswordSave55() {
    var id = $("#ip1").val();
    var val = $("#username1").val();

    $('#spinner4').show();
    $.ajax({
        type: "POST",
        url: "checkCredentials2",
        data: "username=" + val + "&ip=" + id,
        success: function(html1) {
            $('#spinner4').hide();
            //alert(html1)
            if (html1 == "success")
            {
                swal({
                    title: "Successful!",
                    text: "Credentials Matched",
                    type: "success",
                    width: 300,
                    confirmButtonClass: "btn btn-success",
                })
            }
            else if (html1 == "nullPassword")
            {
                swal({
                    title: "Fail!",
                    text: "Please Enter Password",
                    type: "warning",
                    width: 300,
                    confirmButtonClass: "btn btn-success",
                })

            }

            else if (html1 == "failTCP")
            {
                swal({
                    title: "Fail!",
                    text: "Client is Not Communicating",
                    type: "warning",
                    width: 300,
                    confirmButtonClass: "btn btn-success",
                })

            }
            else if (html1 == "failPassword")
            {
                swal({
                    title: "Fail!",
                    text: "Username Password Wrong",
                    type: "warning",
                    width: 300,
                    confirmButtonClass: "btn btn-success",
                })

            }
            else if (html1 == "policyPresent")
            {
                swal({
                    title: "Fail!",
                    text: "Policy Already Set",
                    type: "warning",
                    width: 300,
                    confirmButtonClass: "btn btn-success",
                })

            }
            else
            {

                swal({
                    title: "Something Went Wrong..!!",
                    text: "Password is Not Match!:" + html1,
                    type: "warning",
                    width: 300,
                    confirmButtonClass: "btn btn-danger",
                })

            }

            var dropDown = document.getElementById("username1");
            dropDown.selectedIndex = 0;
           

        }
    });


}

function callfocususercred() {
    callToolTip1772('username1', 'hide');
}

function callfocusoutusercred() {
    if ($('#username1').val().trim() == "") {
        //alert("no value is there")
        callToolTip1772('username1', 'show');
    }
    else {
        //alert("value is there")
        callToolTip1772('username1', 'hide');
    }
}

function resetbtn1() {
    $('#username1').val("");
}
;
