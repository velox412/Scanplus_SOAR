
//$("#submit-btn").click(function() {
//
//
//    addCustomer();
//});
//
//--------------------onsubmit button------------
$("#submit-btn").click(function() {
//    alert("submit")
    if (!validate()) {
        event.preventDefault();
    }
    else {
        addCustomer();
    }

}).show();
function addCustomer() {
//    alert("submit123")
    $.ajax({
        type: 'POST',
        url: 'add_cust',
        data: "fname=" + $('#f_name').val()
                + "&lname=" + $('#l_name').val()
                + "&uname=" + $('#u_name').val()
                + "&dname=" + $('#d_name').val()
    }).done(function(data) {
//        alert(data)
        
    if (data == "success") {
                swal({
                    title: "Successfully!",
                    text: "Record Inserted successfully!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10"
                }).then(function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url +"/Add_Cust.jsp" ;
                })
            } else {

                swal({
                    title: "Unsuccessfull!",
                    text: "Record Already Exist!",
                    type: "info",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10"
                }).then(function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Add_Cust.jsp";
                })
            }
     
    });
}




//-------------------------Validation-------------------------------

function validate()
{
    indexError = 0;
    if ($('#f_name').val().trim() === '') {

        callToolTip231('f_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if ($('#l_name').val().trim() === '') {

        callToolTip231('l_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#d_name').val().trim() === '') {

        callToolTip231('d_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#u_name').val().trim() === '') {

        callToolTip231('u_name', 'show');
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

//------------focusout----------
$('#f_name').on('focusout', function() {
    var usertype = $('#f_name').val();
    if (usertype.trim() == "") {
        callToolTip231('f_name', 'show');
    }
    else {
        callToolTip231('f_name', 'hide');
    }
});



$('#l_name').on('focusout', function() {
    var usertype = $('#l_name').val();
    if (usertype.trim() == "") {
        callToolTip231('l_name', 'show');
    }
    else {
        callToolTip231('l_name', 'hide');
    }
});

$('#u_name').on('focusout', function() {
    var usertype = $('#u_name').val();
    if (usertype.trim() == "") {
        callToolTip231('u_name', 'show');
    }
    else {
        callToolTip231('u_name', 'hide');
    }
});

$('#d_name').on('focusout', function() {
    var usertype = $('#d_name').val();
    if (usertype.trim() == "") {
        callToolTip231('d_name', 'show');
    }
    else {
        callToolTip231('d_name', 'hide');
    }
});
//----------FOCUS - END----------

//--------------ON FOCUS--------

$('#f_name').on('focus', function() {
    callToolTip231('f_name', 'destroy');
});

$('#l_name').on('focus', function() {
    callToolTip231('l_name', 'destroy');
});
$('#u_name').on('focus', function() {
    callToolTip231('u_name', 'destroy');
});

$('#d_name').on('focus', function() {
    callToolTip231('d_name', 'destroy');
});
//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip231 = function(fieldName, status) {

    if (fieldName == "f_name") {
        var errorMessage = "<span>Please Select First Name<span>";
    }
    if (fieldName == "l_name") {
        var errorMessage = "<span>Please Select Last Name<span>";
    }
    if (fieldName == "u_name") {
        var errorMessage = "<span>Please Select Username(Domain)<span>";
    }
    if (fieldName == "d_name") {
        var errorMessage = "<span>Please Select Department<span>";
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
//-------------reset btn-----------
$('#resetbtn').click(function() {
    callToolTip231('f_name', 'hide');
    callToolTip231('l_name', 'hide');
    callToolTip231('u_name', 'hide');
    callToolTip231('d_name', 'hide');
    $('#f_name').val("");
    $('#l_name').val("");
    $('#u_name').val("");
    $('#d_name').val("");
});


      