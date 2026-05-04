


$(function() {



    $("#dataTable1").DataTable();

    var serviceUrl = "manageWhitelistsReport";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json',
                data: "ipadd=" + $('#ipadd').val()
                        + "&branch=" + $('#branchss').val()
            })
            .done(
                    function(data) {
                        ////alert("SHITAL=" + data);
                        $("#dataTable1").DataTable({
                            lengthChange: !1,
                            "processing": true,
                            // "dom": 'rt',
                            "pageLength": 10,
                            data: data,
                            columns: [
                                {
                                    title: "Select"
                                },
                                {
                                    title: "Sr No"
                                },
                                {
                                    title: "IP Address"
                                },
                                {
                                    title: "Application Path"
                                },
                                {
                                    title: "Application Name"
                                },
                                {
                                    title: "Application Hash"
                                }


                            ],
                            "oLanguage": {// the caption next to the search box
                                "sSearch": "Search:"
                            },
                            buttons: ["copy", "excel", "pdf", "colvis"]
                        });



                    });
    $('#dataTable1').dataTable().fnDestroy();
});

function managewhite() {
    //alert("Managewhite")
    var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function(el) {
        values.push(el.value);
////alert("inside delete "+values)

    });
    // //alert(values)
    var temp = new Array();
    var apphash = "";
    var ipadd = "";
    var apppath = "";
    var appname = "";

//    var bname = "";
//    var pass = "";
//
    temp = values.toString().split(",");

    if (temp == 0)
    {
        swal({
            width: '250',
            text: "Select Atleast One IP Address",
        });
    }
    else {


        for (var i = 0; i < temp.length; i++)
        {

            var apppath1 = document.getElementById("apppath" + temp[i]).value;
            apppath += apppath1 + ","
            var ipadd1 = document.getElementById("ipadd" + temp[i]).value;
            ipadd += ipadd1 + ","
            var appname1 = document.getElementById("appname" + temp[i]).value;
            appname += appname1 + ","
            var apphash1 = document.getElementById("apphash" + temp[i]).value;
            apphash += apphash1 + ","



        }
      

        var serviceUrl = "insertmanagewhitelist";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: "&ipadd=" + ipadd
                    + "&apppath=" + apppath
                    + "&appname=" + appname
                    + "&apphash=" + apphash
        }).done(function(data) {
          //alert(data)
            if (data === "success") {
                var newdata = data.split(",");
                //  //alert(newdata[0]+","+newdata[1]+","+newdata[2]);
                swal({
                    title: "Success!",
                    text: "Inserted Succesfully",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/dashboard/WLBLDashboard.jsp";
                    }
                })

            } else if (data === "failuree") {
                swal({
                    title: "Fail!",
                    text: "Client Not Communicating",
                    type: "error",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

                        window.location.href = base_url + "/ATM/dashboard/WLBLDashboard.jsp";
                    }

                })
            } else if (data === "duplicate") {
                swal({
                    title: "Duplicate!",
                    text: "Record Already Exist!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

                        window.location.href = base_url + "/dashboard/WLBLDashboard.jsp";
                    }

                })
            }






        });
    }// else closed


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

    else if (fieldName == "type") {
        //$("#email").tooltip('destroy');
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
        callToolTip231('type', 'hide');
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

$('#passwordupdate').on('focusout', function() {
    var web = $('#passwordupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('passwordupdate', 'show');
    }
    else {
        callToolTipUpdate('passwordupdate', 'hide');
    }
});

$('#confirmpassupdate').on('focusout', function() {
    var web = $('#confirmpassupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('confirmpassupdate', 'show');
    }
    else {
        callToolTipUpdate('confirmpassupdate', 'hide');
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


//---------------------- End Update function----------------------

$('#user').on('focus', function() {
    callToolTip231('user', 'destroy');
});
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
    if (fieldName == "usernameupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter User Name<span>";
    } else if (fieldName == "passwordupdate") {
        var errorMessage = "<span>Please Enter Password<span>";
    }
    else if (fieldName == "confirmpassupdate") {
        var errorMessage = "<span>Please Enter Confirm Password<span>";
    }
    else if (fieldName == "typeupdate") {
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



var addUserCheck = function() {

    //  //alert("AddFooterChecvhg ")
    indexError = 0;

    if ($('#user').val().trim() === '') {
        callToolTip231('user', 'show');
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


    if ($('#type').val().trim() === '') {
        callToolTip231('type', 'show');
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



var addUserSave = function() {
    //  //alert("addFooter")
    var serviceUrl = "addUsers";

    // //alert(serviceUrl)
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "user=" + $('#user').val()
                + "&pass=" + $('#pass').val()
                + "&Cpass=" + $('#Cpass').val()

                + "&type=" + $('#type').val()

    }).done(function(data) {
        if (data == "success") {

            swal("Successfull", "Your data has been inserted.", "success")

        }


    });
}

$("#submit-btn").click(function() {
    if (!addUserCheck())
    {
        event.preventDefault();
    } else if (addUserCheck())
    {
        addUserSave();
    }
}).show();


function deleteUser(srno) {

    swal({
        title: "Are you sure?",
        text: "You want to delete?<br>",
        type: "warning",
        width: 350,
        height: 200,
        showCancelButton: !0,
        confirmButtonClass: "btn btn-success",
        cancelButtonClass: "btn btn-danger m-l-10",
        confirmButtonText: "Yes, Delete it!"
    }).then(function() {

        var serviceUrl = "deleteUser";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'srno=' + srno

        }).done(function(data) {

            if (data == "success") {
                swal("Deleted!", "Your file has been deleted.", "success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href = base_url + "/superadmin/AddUsers.jsp";

            }
        });
    })
}


function updateUser(id) {


    $.ajax({
        type: 'POST',
        url: 'updateUser',
        data: 'id=' + id
    }).done(function(data) {

        if (data == null) {

            $('#error').val("Data is not fount");

        } else {

            var userData = data.split(",");

            $('#usernameupdate').val(userData[0]);
            $('#typeupdate').val(userData[1]);
            $('#sr_no').val(userData[2]);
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
        updateUserSave111();
    }
}).show();

var updateUserCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#usernameupdate').val().trim() === '') {
        callToolTipUpdate('usernameupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#passwordupdate').val().trim() === '') {
        callToolTipUpdate('passwordupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#confirmpassupdate').val().trim() === '') {
        callToolTipUpdate('confirmpassupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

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

    $.ajax({
        type: 'POST',
        url: 'updateUserSave',
        data: "usernameupdate=" + $('#usernameupdate').val()
                + "&passwordupdate=" + $('#passwordupdate').val()
                + "&confirmpassupdate=" + $('#confirmpassupdate').val()
                + "&typeupdate=" + $('#typeupdate').val()
                + "&sr_no=" + $('#sr_no').val(),
        success: function(data) {

            if (data == "success") {
                swal({
                    title: "Successfully!",
                    text: "Record Updated successfully!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10"
                })
            }


            else if (data == "exist") {
                swal({
                    title: "Exist!",
                    text: "Your Data Already Exist!",
                    type: "exist",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10"
                })
            }


            else {

                swal({
                    title: "Unsuccessfull!",
                    text: "Record not updated!",
                    type: "error",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10"
                })
            }
            $('#usernameupdate').val("")
            $('#passwordupdate').val("")
            $('#confirmpassupdate').val("")
            $('#typeupdate').val("")
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href = base_url + "/superadmin/AddUsers.jsp";
        }
    })
}


$("#resetbtn").click(function() {

    callToolTip231('user', 'destroy');
    callToolTip231('type', 'destroy');
    callToolTip231('pass', 'destroy');
    callToolTip231('Cpass', 'destroy');
    callToolTip231('year', 'destroy');

}).show();

function checkPass()
{

    //Store the password field objects into variables ...
    var pass1 = document.getElementById('pass');
    var pass2 = document.getElementById('Cpass');
    //Store the Confimation Message Object ...
    var message = document.getElementById('confirmMessage');
    //Set the colors we will be using ...
    var goodColor = "#66cc66";
    var badColor = "#ff6666";

    if (pass1.value == pass2.value) {

        pass2.style.backgroundColor = goodColor;
        message.style.color = goodColor;
        message.innerHTML = "Passwords Match!"
    } else {

        pass2.style.backgroundColor = badColor;
        message.style.color = badColor;

        message.innerHTML = "Passwords Do Not Match!"
    }
}

function checkPass1()
{

    //Store the password field objects into variables ...
    var pass1 = document.getElementById('passwordupdate');
    var pass2 = document.getElementById('confirmpassupdate');
    //Store the Confimation Message Object ...
    var message = document.getElementById('confirmMessage');
    //Set the colors we will be using ...
    var goodColor = "#66cc66";
    var badColor = "#ff6666";

    if (pass1.value == pass2.value) {

        pass2.style.backgroundColor = goodColor;
        message.style.color = goodColor;
        message.innerHTML = "Passwords Match!"
    } else {

        pass2.style.backgroundColor = badColor;
        message.style.color = badColor;

        message.innerHTML = "Passwords Do Not Match!"
    }
}

