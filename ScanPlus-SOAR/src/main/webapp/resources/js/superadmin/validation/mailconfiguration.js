
$(function() {
 $('#sendemail').val("");
        $('#pass').val("");
    $("#dataTable1").DataTable();

    var serviceUrl = "mailDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'
    })
    .done(
        function(data) {
            // console.log("SHITAL="+data);
            $("#dataTable1").DataTable({

                lengthChange : !1,
                "processing" : true,
                // "dom": 'rt',
                "pageLength" : 10,
                data: data,
                columns: [
                {
                    title: "Edit"
                },
                {
                    title: "Delete"
                },
                {
                    title: "Sr No"
                },
                {
                    title: "Host Name"
                },
                {
                    title: "Authentication"
                },
                {
                    title: "Port"
                },
                {
                    title: "Sender Email ID"
                }
                ],

                "oLanguage" : { // the caption next to the search box
                    "sSearch" : "Search:"
                },
                buttons : [ "copy","excel", "pdf", "colvis" ]
            });



        });
    $('#dataTable1').dataTable().fnDestroy();
});


var callToolTip007 = function(fieldName, status) {

    if (fieldName == "host") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Host Name<span>";
    }else if (fieldName == "auth") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Authentication<span>";
    }
    else if (fieldName == "port") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Port<span>";
    }
    else if (fieldName == "sendemail") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Email Address<span>";
    }
    else if (fieldName == "emailerror") {
        $("#sendemail").tooltip('destroy');
        fieldName = "sendemail";
        var errorMessage = "<span>Invalid Email<span>";
    }
    else if (fieldName == "pass") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Password<span>";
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
$('#host').on('focusout', function() {
    var usertype = $('#host').val();

    if (usertype.trim() == "") {
        callToolTip007('host', 'show');
    }
    else{
        callToolTip007('host', 'hide');
    }
});
$('#auth').on('focusout', function() {
    var usertype = $('#auth').val();

    if (usertype.trim() == "") {
        callToolTip007('auth', 'show');
    }
    else{
        callToolTip007('auth', 'hide');
    }
});
$('#port').on('focusout', function() {
    var usertype = $('#port').val();

    if (usertype.trim() == "") {
        callToolTip007('port', 'show');
    }
    else{
        callToolTip007('port', 'hide');
    }
});
$('#sendemail').on('focusout', function() {
    var usertype = $('#sendemail ').val();

    if (usertype.trim() == "") {
        callToolTip007('sendemail', 'show');
    }
    else if (!validateEmail(usertype)) {

        callToolTip007('emailerror', 'show');

    }
    else{
        callToolTip007('sendemail', 'hide');
    }
});
$('#pass').on('focusout', function() {
    var usertype = $('#pass').val();

    if (usertype.trim() == "") {
        callToolTip007('pass', 'show');
    }
    else{
        callToolTip007('pass', 'hide');
    }
});


// ------------- Update focusout----------------
$('#hostupdate').on('focusout', function() {
    var web = $('#hostupdate').val();

    if (web.trim() == "") {
        callToolTipUpdate('hostupdate', 'show');
    }
    else{
        callToolTipUpdate('hostupdate', 'hide');
    }
});
$('#authupdate').on('focusout', function() {
    var web = $('#authupdate').val();

    if (web.trim() == "") {
        callToolTipUpdate('authupdate', 'show');
    }
    else{
        callToolTipUpdate('authupdate', 'hide');
    }
});
$('#portupdate').on('focusout', function() {
    var web = $('#portupdate').val();

    if (web.trim() == "") {
        callToolTipUpdate('portupdate', 'show');
    }
    else{
        callToolTipUpdate('portupdate', 'hide');
    }
});
$('#sendemailupdate').on('focusout', function() {
    var web = $('#sendemailupdate').val();

    if (web.trim() == "") {
        callToolTipUpdate('sendemailupdate', 'show');
    }
    else{
        callToolTipUpdate('sendemailupdate', 'hide');
    }
});
$('#passupdate').on('focusout', function() {
    var web = $('#passupdate').val();

    if (web.trim() == "") {
        callToolTipUpdate('passupdate', 'show');
    }
    else{
        callToolTipUpdate('passupdate', 'hide');
    }
});

$('#host').on('focus', function() {
    callToolTip007('host', 'destroy');
});
$('#auth').on('focus', function() {
    callToolTip007('auth', 'destroy');
});
$('#port').on('focus', function() {
    callToolTip007('port', 'destroy');
});
$('#sendemail').on('focus', function() {
    callToolTip007('sendemail', 'destroy');
});
$('#pass').on('focus', function() {
    callToolTip007('pass', 'destroy');
});


//----------------- Update --------------

$('#hostupdate').on('focus', function() {
    callToolTipUpdate('hostupdate', 'destroy');
});

$('#authupdate').on('focus', function() {
    callToolTipUpdate('authupdate', 'destroy');
});

$('#portupdate').on('focus', function() {
    callToolTipUpdate('portupdate', 'destroy');
});
$('#sendemailupdate').on('focus', function() {
    callToolTipUpdate('sendemailupdate', 'destroy');
});
$('#passupdate').on('focus', function() {
    callToolTipUpdate('passupdate', 'destroy');
});


var callToolTipUpdate = function(fieldName, status) {
    if (fieldName == "hostupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Host Name<span>";
    }else if (fieldName == "authupdate") {
        var errorMessage = "<span>Please Select Authentication<span>";
    }
    else if (fieldName == "portupdate") {
        var errorMessage = "<span>Please Enter Port<span>";
    }
    else if (fieldName == "sendemailupdate") {
        var errorMessage = "<span>Please Enter Sender Email ID<span>";
    }else if (fieldName == "passupdate") {
        var errorMessage = "<span>Please Enter Password<span>";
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

var addMailCheck = function() {

    // alert("AddFooterChecvhg ")
    indexError = 0;

    if ($('#host').val().trim() === '') {
        callToolTip007('host', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   

    if ($('#auth').val().trim() === '') {
        callToolTip007('auth', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   

    if ($('#port').val().trim() === '') {
        callToolTip007('port', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   

    if ($('#pass').val().trim() === '') {
        callToolTip007('pass', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
  

    if ($('#sendemail').val().trim() === '') {
        callToolTip007('sendemail', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    //    else {
    //
    //        indexError = 0;
    //    }
    //  alert("indexError "+indexError)

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}



var addMailSave = function() {
    //   alert("addFooter")
    var serviceUrl ="mailConfiguration";

    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "host=" + $('#host').val()
        + "&port=" + $('#port').val()
        + "&sendemail=" + $('#sendemail').val()
        + "&pass=" + $('#pass').val()
        + "&auth=" + $('#auth').val()

    }).done(function(msg){
          if(data=="success"){

            swal("Successfull","Your data has been inserted.","success")

        }
        else if(data=="exist")
        {
              swal("Exist","Your data Already Exist.",exist)

        }
        else
            {
                swal("UnSuccessfull","Your data Already Exist.",error)

            }

        $('#sendemail').val("");
        $('#pass').val("");
        $('#host').val("");
        $('#port').val("");
        $('#auth').val("");
    });
}

$("#submit-btn").click(function() {
    if(!addMailCheck())
    {
        event.preventDefault();
    }else if(addMailCheck())
    {
        addMailSave();
    }
}).show();


function deleteMail(srno){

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

        var serviceUrl="deleteMail";
        $.ajax({
            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/superadmin/MailConfiguration.jsp";

            }
        });
    })
}


function updateMail(id) {


    $.ajax({
        type : 'POST',
        url : 'updateMail',
        data :'id='+id
    }).done(function(data) {

        if(data==null){

            $('#error').val("Data is not fount");

        }else{

            var userData=data.split(",");

            $('#hostupdate').val(userData[0]);
            $('#authupdate').val(userData[1]);
            $('#portupdate').val(userData[2]);
            $('#sendemailupdate').val(userData[3]);
            $('#passupdate').val(userData[4]);
            $('#sr_no').val(userData[5]);
            $("#modelMail").modal("show");

        }
    // }
    });

}

$("#update_mail_btn").click(function() {
    if(!updateMailCheck())
    {
        event.preventDefault();
    }else if(updateMailCheck())
    {
        updateMailSave111();
    }
}).show();

//function checkEmail(sendemail)
//{
//
//      $.ajax({
//
//        type : 'POST',
//        url : 'checkEmail' ,
//        data :"sendemail="+sendemail
//    }).done(function(data) {
//
//       if(data=="success")
//           {
//               //CompanyCheck();
//                  swal({
//                    title:"Exist!",
//                    text:"Email ID Already Exist!",
//                    type:"success",
//                    width: 300
//
//
//                })
//
//                $('#sendemail').val(" ");
//
//           }
//           else
//               {
//
//               }
//    });
//
//
//
//}

var updateMailCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#hostupdate').val().trim() === '') {
        callToolTipUpdate('hostupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#authupdate').val().trim() === '') {
        callToolTipUpdate('authupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#portupdate').val().trim() === '') {
        callToolTipUpdate('portupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#sendemailupdate').val().trim() === '') {
        callToolTipUpdate('sendemailupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#passupdate').val().trim() === '') {
        callToolTipUpdate('passupdate', 'show');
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

function validateEmail(usertype){

    var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    console.log(re.test(usertype));

    return re.test(usertype);
}

function updateMailSave111() {

    $('#hostupdate').val();
    $('#authupdate').val();
    $('#portupdate').val();
    $('#sendemailupdate').val();
    $('#passupdate').val();
    $('#sr_no').val();

    $.ajax({
        type : 'POST',
        url : 'updateMailSave',
        data : "hostupdate=" + $('#hostupdate').val()
        + "&authupdate=" + $('#authupdate').val()
        + "&portupdate=" + $('#portupdate').val()
        + "&sendemailupdate=" + $('#sendemailupdate').val()
        + "&passupdate=" + $('#passupdate').val()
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
            
            $('#hostupdate').val("");
            $('#authupdate').val("");
            $('#portupdate').val("");
            $('#sendemailupdate').val("");
            $('#passupdate').val("");
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/superadmin/MailConfiguration.jsp";
        }
    })
}


$("#resetbtn").click(function() {

    callToolTip007('host', 'destroy');
    callToolTip007('auth', 'destroy');
    callToolTip007('port', 'destroy');
    callToolTip007('sendemail', 'destroy');
    callToolTip007('pass', 'destroy');

}).show();
