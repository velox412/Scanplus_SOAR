


$(function() {
//alert("hello")

  
    $("#dataTable120").DataTable();

    var serviceUrl = "getSchedulerDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json',
        
    })
    .done(
        function(data) {
         //alert("Mandar = "+data);
            $("#dataTable120").DataTable({

                lengthChange : !1,
             
                // "dom": 'rt',
                "pageLength" : 10,
                data: data,
                columns: [
                     {
                    title: "Sr No"
                },
                 {
                    title: "IP Address"
                },
                 {
                    title: "Source Path"
                },
                {
                    title: "Destination Path"
                },
                {
                    title: "Schedule Type"
                },
                {
                    title: "Schedule Time"
                },
                {
                    title: "Destination Path Type"
                }
                ],

                            "oLanguage" : { // the caption next to the search box
                                "sSearch" : "Search:"
                            },
                          buttons : [ "copy","excel", "pdf", "colvis" ]
            });



        });
    $('#dataTable120').dataTable().fnDestroy();
});


var callToolTip231 = function(fieldName, status) {

    if (fieldName == "user") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter User Name<span>";
    }else if (fieldName == "pass") {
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
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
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
    else{
        callToolTip231('user', 'hide');
    }
});
$('#type').on('focusout', function() {
    var usertype = $('#type').val();

    if (usertype.trim() == "") {
        callToolTip231('type', 'show');
    }
    else{
        callToolTip231('type', 'hide');
    }
});
$('#pass').on('focusout', function() {
    var usertype = $('#pass').val();

    if (usertype.trim() == "") {
        callToolTip231('pass', 'show');
    }
    else{
        callToolTip231('pass', 'hide');
    }
});
$('#Cpass').on('focusout', function() {
    var usertype = $('#Cpass ').val();

    if (usertype.trim() == "") {
        callToolTip231('Cpass', 'show');
    }
    else{
        callToolTip231('Cpass', 'hide');
    }
});

// ----------------------------------Update--------------------------


$('#usernameupdate').on('focusout', function() {
    var web = $('#usernameupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('usernameupdate', 'show');
    }
    else{
        callToolTipUpdate('usernameupdate', 'hide');
    }
});

$('#passwordupdate').on('focusout', function() {
    var web = $('#passwordupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('passwordupdate', 'show');
    }
    else{
        callToolTipUpdate('passwordupdate', 'hide');
    }
});

$('#confirmpassupdate').on('focusout', function() {
    var web = $('#confirmpassupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('confirmpassupdate', 'show');
    }
    else{
        callToolTipUpdate('confirmpassupdate', 'hide');
    }
});

$('#typeupdate').on('focusout', function() {
    var web = $('#typeupdate').val();
    if (web.trim() == "") {
        callToolTipUpdate('typeupdate', 'show');
    }
    else{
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
    }else if (fieldName == "passwordupdate") {
        var errorMessage = "<span>Please Enter Password<span>";
    }
    else if (fieldName == "confirmpassupdate") {
        var errorMessage = "<span>Please Enter Confirm Password<span>";
    }
    else if (fieldName == "typeupdate") {
        var errorMessage = "<span>Please Select Type<span>";
    }
    


    $("#" + fieldName).tooltip({
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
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
    var serviceUrl ="addUsers";

    // //alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "user=" + $('#user').val()
        + "&pass=" + $('#pass').val()
        + "&Cpass=" + $('#Cpass').val()

     + "&type=" + $('#type').val()

    }).done(function(data){
        if(data=="success"){

            swal("Successfull","Your data has been inserted.","success")

        }
        

        });
}

$("#submit-btn").click(function() {
    if(!addUserCheck())
    {
        event.preventDefault();
    }else  if(addUserCheck())
    {
        addUserSave();
    }
}).show();


function deleteUser(srno){

    swal({
        title:"Are you sure?",
        text:"You want to delete?<br>",
        type:"warning",
        width:350,
        height:200,
        showCancelButton:!0,
        confirmButtonClass:"btn btn-success",
        cancelButtonClass:"btn btn-danger m-l-10",
        confirmButtonText:"Yes, Delete it!"
    }).then(function(){

        var serviceUrl="deleteUser";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/superadmin/AddUsers.jsp";

            }
        });
    })
}


function updateUser(id) {


    $.ajax({
        type : 'POST',
        url : 'updateUser',
        data :'id='+id
    }).done(function(data) {

        if(data==null){

            $('#error').val("Data is not fount");

        }else{

            var userData=data.split(",");

             $('#usernameupdate').val(userData[0]);
             $('#typeupdate').val(userData[1]);
            $('#sr_no').val(userData[2]);
            $("#modelUser").modal("show");

        }
    // }
    });

}


$("#update_user_btn").click(function() {
   if(!updateUserCheck())
    {
       event.preventDefault();
    }else if(updateUserCheck())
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

        type : 'POST',
        url : 'updateUserSave',
        data : "usernameupdate=" + $('#usernameupdate').val()
        + "&passwordupdate=" + $('#passwordupdate').val()
        + "&confirmpassupdate=" + $('#confirmpassupdate').val()
        + "&typeupdate=" + $('#typeupdate').val()
        + "&sr_no=" + $('#sr_no').val(),
        success: function(data) {

            if(data=="success"){
                swal({
                    title:"Successfully!",
                    text:"Record Updated successfully!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }


            else if(data=="exist"){
                swal({
                    title:"Exist!",
                    text:"Your Data Already Exist!",
                    type:"exist",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }


            else{

                swal({
                    title:"Unsuccessfull!",
                    text:"Record not updated!",
                    type:"error",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
            $('#usernameupdate').val("")
            $('#passwordupdate').val("")
            $('#confirmpassupdate').val("")
            $('#typeupdate').val("")
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/superadmin/AddUsers.jsp";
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

