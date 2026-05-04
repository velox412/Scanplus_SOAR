
$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl ="getpasswordReset";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
            console.log("group"+data);
         //   alert(data);
            var a = $("#dataTable1").DataTable({
                lengthChange : !1,
                "processing" : true,
                // "dom": 'rt',
                "pageLength" : 10,
                data: data,
                columns: [

                 {
                    title: "Sr No"
                },
                {
                    title: "Branch Name"
                },
                {
                    title: "PC Name"
                },
                 {
                    title: "IPAddress"
                },

                 {
                    title: "Username"
                },
                {
                    title: "Password"
                },
                 {
                    title: "ConfirmPassword"
                },

                ],

                            "oLanguage" : { // the caption next to the search box
                                "sSearch" : "Search:"
                            },
                          buttons : [ "copy","excel", "pdf", "colvis" ]
            });


        });
    $('#dataTable1').dataTable().fnDestroy();
});







var callToolTip231 = function(fieldName, status) {

    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }else if (fieldName == "pcname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select PC Name<span>";
    }
    else if (fieldName == "username") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Username<span>";
    }

    else if (fieldName == "pass") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Password<span>";
    }

    else if (fieldName == "pass1") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Confirm Password<span>";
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

$('#bname').on('focusout', function() {
    var usertype = $('#bname').val();

    if (usertype.trim() == "") {
        callToolTip231('bname', 'show');
    }
    else{
        callToolTip231('bname', 'hide');
    }
});

$('#pcname').on('focusout', function() {
    var usertype = $('#pcname').val();

    if (usertype.trim() == "") {
        callToolTip231('pcname', 'show');
    }
    else{
        callToolTip231('pcname', 'hide');
    }
});


$('#username').on('focusout', function() {
    var usertype = $('#username').val();

    if (usertype.trim() == "") {
        callToolTip231('username', 'show');
    }
    else{
        callToolTip231('username', 'hide');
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

$('#pass1').on('focusout', function() {
    var usertype = $('#pass1').val();

    if (usertype.trim() == "") {
        callToolTip231('pass1', 'show');
    }
    else{
        callToolTip231('pass1', 'hide');
    }
});


$('#bname').on('focus', function() {
    callToolTip231('bname', 'destroy');
});

$('#pcname').on('focus', function() {
    callToolTip231('pcname', 'destroy');
});

$('#username').on('focus', function() {
    callToolTip231('username', 'destroy');
});

$('#pass').on('focus', function() {
    callToolTip231('pass', 'destroy');
});

$('#pass1').on('focus', function() {
    callToolTip231('pass1', 'destroy');
});



var PasswordResetCheck = function() {

    //  alert("AddFooterChecvhg ")
    indexError = 0;

    if ($('#bname').val().trim() === '') {
        callToolTip231('bname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    
    var  branchchks = document.getElementsByName('pcname');

//    if(branchchks.length<0)
//    {
//
//
//        callToolTip1('pcname', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
    
    
    
    
    if ($('#bname').val().trim() === '') {
        callToolTip231('bname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
   
    if ($('#username').val().trim() === '') {
        callToolTip231('username', 'show');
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
   

    if ($('#pass1').val().trim() === '') {
        callToolTip231('pass1', 'show');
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

function addPasswordResetSave() {
    $('#spinner1').show();
    var serviceUrl ="passwordReset";
  
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "branchname=" + $('#bname').val()
        +"&pcname=" + $('#pcname').val()
        +"&username=" + $('#username').val()
        +"&pass=" + $('#pass').val()
        +"&pass1=" + $('#pass1').val()
    }).done(function(data) {
           // alert(data)
      $('#spinner1').hide();

            $('#external_usb').modal({
                show: true
            });
            var table = $("#external_usb_param").DataTable({
                'data': data,
                'paging': true,
                'destroy': true,
                'lenghchange': false
            });
      
    })
     var l = window.location;
        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
        window.location.href =base_url+"/admin/Parameters/PasswordReset.jsp";
   //  window.location.href =base_url+"/admin/Parameters/PasswordReset.jsp";

}

$("#submit-btn").click(function() {
 
    //
    //
        if(!PasswordResetCheck())
        {
            event.preventDefault();
        }else  if(PasswordResetCheck())
        {
    addPasswordResetSave();
  }
   
}).show();

 

function checkPass1()
{
                   
    //Store the password field objects into variables ...
    var pass1 = document.getElementById('pass');
    var pass2 = document.getElementById('pass1');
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
                
                
$("#resetbtn").click(function() {

    callToolTip231('bname', 'destroy');
    callToolTip231('pcname', 'destroy');
    callToolTip231('username', 'destroy');
    callToolTip231('pass', 'destroy');
    callToolTip231('pass1', 'destroy');
   

}).show();

function getIPAWithHostname() {

    var getuser = 'getHostnameWithIPAddress';
    //alert('action='+getuser);
    $.ajax({
        url: getuser,
        type: 'POST',
        data: "branchname=" + $('#bname').val()
    }).done(function(data) {
//alert(data);
//     var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//        var html = " <option value=''>--Select OEM--</option>";
//        html=html+"<option value='All'>All</option>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <select class='form-control' tabindex='2' id='pcname' name='pcname'  multiple='multiple' >";
 var ind, ip, atmid, len;
        for (var i = 0; i <= length-1; i++) {

            var d1 = d[i].split("~");

             html += '<option value="' + d[i] + '">' + d1[0]
                    + '</option>';
        }

 html += "</select>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }

        document.getElementById("computer").innerHTML = html;
        multi();

    });

}

function multi() {
//    $("#pcname").multiselect({
//        includeSelectAllOption: true,
//        buttonWidth: '100%',
//        enableFiltering:true,
//         enableCaseInsensitiveFiltering: true,
//    });
    $("#pcname").multiselect({
        includeSelectAllOption: true,
        enableFiltering:true,
        buttonWidth: '100%'
    });
}