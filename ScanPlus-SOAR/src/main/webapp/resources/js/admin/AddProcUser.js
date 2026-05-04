//$(function() {
//    $("#dataTable1").DataTable();
//    var serviceUrl = "getUsers";
//    $.ajax(
//    {
//        type : 'POST',
//        url : serviceUrl,
//        dataType : 'json'
//    })
//    .done(
//        function(data) {
//           // console.log("SHITAL="+data);
//            $("#dataTable1").DataTable({
//
//                lengthChange : !1,
//                "processing" : true,
//                // "dom": 'rt',
//                "pageLength" : 10,
//                data: data,
//                columns: [
//                     {
//                    title: "Edit"
//                },
//                 {
//                    title: "Delete"
//                },
//                 {
//                    title: "Sr No"
//                },
//                {
//                    title: "User Name"
//                },
//                {
//                    title: "Type"
//                }
//                ],
//                            "oLanguage" : { // the caption next to the search box
//                                "sSearch" : "Search:"
//                            },
//                          buttons : [ "copy","excel", "pdf", "colvis" ]
//            });
//        });
//    $('#dataTable1').dataTable().fnDestroy();
//});

function validateEmail(emailid){
    if (/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(emailid)) {
        return (true)
    }
    return (false)
}

function ipaddress(ipaddress)
{
    if (/^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(ipaddress)) {
        return (true)
    }
    return (false)
}

function onlyNumbers(e) {           
            var charCode;
            if (e.keyCode > 0) {
                charCode = e.which || e.keyCode;
            }
            else if (typeof (e.charCode) != "undefined") {
                charCode = e.which || e.keyCode;
            }
            if (charCode == 46)
                return true
            if (charCode > 31 && (charCode < 48 || charCode > 57))
                return false;
            return true;
}

var callToolTip231 = function(fieldName, status) {

    if (fieldName == "user") {
        var errorMessage = "<span>Please Enter User Name<span>";
    }
    else if (fieldName == "pass") {
        var errorMessage = "<span>Please Enter Password<span>";
    }
    else if (fieldName == "Cpass") {
        var errorMessage = "<span>Please Enter Confirm Password<span>";
    }
    else if (fieldName == "fname") {
        var errorMessage = "<span>Please Enter First Name<span>";
    }
    else if (fieldName == "lname") {
        var errorMessage = "<span>Please Enter Last Name<span>";
    }
    else if (fieldName == "userid") {
        var errorMessage = "<span>Please Enter Employee Code<span>";
    }
    else if (fieldName == "deptCode") {
        var errorMessage = "<span>Please Select Department<span>";
    }
    else if (fieldName == "registerip") {
        var errorMessage = "<span>Please Enter Register IP<span>";
    }
    else if (fieldName == "registeripEr") {
        var errorMessage = "<span>Invalid IP Address<span>";
    }
    else if (fieldName == "emailid") {
        var errorMessage = "<span>Please Enter Email ID<span>";
    }
    else if (fieldName == "emailidEr") {
        var errorMessage = "<span>Invalid  Email ID<span>";
    }
    else if (fieldName == "mobile") {
        var errorMessage = "<span>Please Enter Mobile Number<span>";
    }
    else if (fieldName == "branchCode") {
        var errorMessage = "<span>Please Select Branch<span>";
    }
    else if (fieldName == "password1") {
        var errorMessage = "<span>Please Select  password</span>";
    }
    
    else if (fieldName == "cpassword2") {
        var errorMessage = "<span>Please Select Confirm password</span>";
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

$('#fname').on('focusout', function() {
    var usertype = $('#fname').val();

    if (usertype.trim() == "") {
        callToolTip231('fname', 'show');
    }
    else{
        callToolTip231('fname', 'hide');
    }
});

$('#lname').on('focusout', function() {
    var usertype = $('#lname').val();

    if (usertype.trim() == "") {
        callToolTip231('lname', 'show');
    }
    else{
        callToolTip231('lname', 'hide');
    }
});

$('#userid').on('focusout', function() {
    var usertype = $('#userid').val();

    if (usertype.trim() == "") {
        callToolTip231('userid', 'show');
    }
    else{
        callToolTip231('userid', 'hide');
    }
});

$('#deptCode').on('focusout', function() {
    var usertype = $('#deptCode').val();

    if (usertype.trim() == "") {
        callToolTip231('deptCode', 'show');
    }
    else{
        callToolTip231('deptCode', 'hide');
    }
});

$('#branchCode').on('focusout', function() {
    var usertype = $('#branchCode').val();

    if (usertype.trim() == "") {
        callToolTip231('branchCode', 'show');
    }
    else{
        callToolTip231('branchCode', 'hide');
    }
});

$('#registerip').on('focusout', function() {
    var usertype = $('#registerip').val();

    if (usertype.trim() == "") {
        callToolTip231('registerip', 'show');
    }
    else if (!ipaddress(usertype)) {
        callToolTip231('registeripEr', 'show');
    }
    else{
        callToolTip231('registerip', 'hide');
    }
});

$('#emailid').on('focusout', function() {
    var usertype = $('#emailid').val();

    if (usertype.trim() == "") {
        callToolTip231('emailid', 'show');
    }
    else if (!validateEmail(usertype)) {
        callToolTip231('emailidEr', 'show');
    }
    else{
        callToolTip231('emailid', 'hide');
    }
});
$('#mobile').on('focusout', function() {
    var usertype = $('#mobile').val();

    if (usertype.trim() == "") {
        callToolTip231('mobile', 'show');
    }
    else{
        callToolTip231('mobile', 'hide');
    }
});

$('#password1').on('focusout', function() {
    var usertype = $('#password1').val();

    if (usertype.trim() == "") {
        callToolTip231('password1', 'show');
    }
    else{
        callToolTip231('password1', 'hide');
    }
});

   $('#cpassword2').on('focusout', function() {
    var usertype = $('#cpassword2').val();

    if (usertype.trim() == "") {
        callToolTip231('cpassword2', 'show');
    }
    else{
        callToolTip231('cpassword2', 'hide');
    }
});


$('#password1').on('focus', function() {
    callToolTip231('password1', 'destroy');
});
$('#cpassword2').on('focus', function() {
    callToolTip231('cpassword2', 'destroy');
});
$('#user').on('focus', function() {
    callToolTip231('user', 'destroy');
});
$('#pass').on('focus', function() {
    callToolTip231('pass', 'destroy');
});
$('#Cpass').on('focus', function() {
    callToolTip231('Cpass', 'destroy');
});
$('#fname').on('focus', function() {
    callToolTip231('fname', 'destroy');
});
$('#lname').on('focus', function() {
    callToolTip231('lname', 'destroy');
});

$('#userid').on('focus', function() {
    callToolTip231('userid', 'destroy');
});
$('#deptCode').on('focus', function() {
    callToolTip231('deptCode', 'destroy');
});
$('#branchCode').on('focus', function() {
    callToolTip231('branchCode', 'destroy');
});
$('#registerip').on('focus', function() {
    callToolTip231('registerip', 'destroy');
    callToolTip231('registeripEr', 'destroy');
});

$('#mobile').on('focus', function() {
    callToolTip231('mobile', 'destroy');
});
$('#emailid').on('focus', function() {
    callToolTip231('emailid', 'destroy');
    callToolTip231('emailidEr', 'destroy');
});




var addUserCheck = function() {

 //  console.log("AddFooterChecvhg ")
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
   
    if ($('#fname').val().trim() === '') {
        callToolTip231('fname', 'show');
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
    
    if ($('#userid').val().trim() === '') {
        callToolTip231('userid', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#deptCode').val().trim() === '') {
        callToolTip231('deptCode', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    if ($('#branchCode').val().trim() === '') {
        callToolTip231('branchCode', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    if ($('#registerip').val().trim() === '') {
        callToolTip231('registerip', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!ipaddress($('#registerip').val())) {
        callToolTip231('registeripEr', 'show');
        indexError = indexError + 1;
    }
    
    if ($('#mobile').val().trim() === '') {
        callToolTip231('mobile', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#emailid').val().trim() === '') {
        callToolTip231('emailid', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!validateEmail($('#emailid').val())) {
        callToolTip231('emailidEr', 'show');
        indexError = indexError + 1;
    }
    
    
    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}



var addUserSave = function() {
//console.log($('#branchCode').val())
    var serviceUrl ="addProcUsers";
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "user=" + $('#user').val()
        + "&pass=" + $('#pass').val()
        + "&Cpass=" + $('#Cpass').val()
        + "&emailid=" + $('#emailid').val()
        + "&mobile=" + $('#mobile').val()
        + "&fname=" + $('#fname').val()
        + "&lname=" + $('#lname').val()
        + "&userid=" + $('#userid').val()
        + "&registerip=" + $('#registerip').val()
        + "&deptCode=" + $('#deptCode').val()
        + "&branchCode=" + $('#branchCode').val()

    }).done(function(data){
        
        if(data=="success"){

            swal({
                    title:"successfull!",
                    text:"Record Inserted!",
                    type:"success",
                    width:300,
                    showCancelButton: !0,
                    confirmButtonText: 'OK',
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/AddProcUser.jsp";
                    }
                })
            }
            else
            {
                swal({
                    title:"Unsuccessful!",
                    text:"Record Not Inserted!",
                    type:"error",
                    width:300,
                    showCancelButton: !0,
                    confirmButtonText: 'OK',
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/AddProcUser.jsp";
                    }
                }) 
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


$("#resetbtn").click(function() {

    callToolTip231('user', 'destroy');
    callToolTip231('pass', 'destroy');
    callToolTip231('Cpass', 'destroy');
    
    callToolTip231('fname', 'destroy');
    callToolTip231('lname', 'destroy');
    callToolTip231('userid', 'destroy');
    callToolTip231('deptCode', 'destroy');
    callToolTip231('registerip', 'destroy');
    callToolTip231('branchCode', 'destroy');
    callToolTip231('emailid', 'destroy');
    callToolTip231('mobile', 'destroy');
    
    callToolTip231('registeripEr', 'destroy');
    
    callToolTip231('emailidEr', 'destroy');
    
    $('#user').val("");
    $('#pass').val("");
    $('#Cpass').val("");
    $('#fname').val("");
    $('#lname').val("");
    $('#userid').val("");
    $('#deptCode').val("");
    $('#branchCode').val("");
    $('#registerip').val("");
    
    $('#emailid').val("");
    $('#mobile').val("");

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







// ----------------------------------Update--------------------------

//
//$('#usernameupdate').on('focusout', function() {
//    var web = $('#usernameupdate').val();
//    if (web.trim() == "") {
//        callToolTipUpdate('usernameupdate', 'show');
//    }
//    else{
//        callToolTipUpdate('usernameupdate', 'hide');
//    }
//});
//
//$('#passwordupdate').on('focusout', function() {
//    var web = $('#passwordupdate').val();
//    if (web.trim() == "") {
//        callToolTipUpdate('passwordupdate', 'show');
//    }
//    else{
//        callToolTipUpdate('passwordupdate', 'hide');
//    }
//});
//
//$('#confirmpassupdate').on('focusout', function() {
//    var web = $('#confirmpassupdate').val();
//    if (web.trim() == "") {
//        callToolTipUpdate('confirmpassupdate', 'show');
//    }
//    else{
//        callToolTipUpdate('confirmpassupdate', 'hide');
//    }
//});
//
//$('#typeupdate').on('focusout', function() {
//    var web = $('#typeupdate').val();
//    if (web.trim() == "") {
//        callToolTipUpdate('typeupdate', 'show');
//    }
//    else{
//        callToolTipUpdate('typeupdate', 'hide');
//    }
//});


//---------------------- End Update function----------------------


//----------- Update function focus--------------
//$('#usernameupdate').on('focus', function() {
//    callToolTipUpdate('usernameupdate', 'destroy');
//});
//$('#passwordupdate').on('focus', function() {
//    callToolTipUpdate('passwordupdate', 'destroy');
//});
//$('#confirmpassupdate').on('focus', function() {
//    callToolTipUpdate('confirmpassupdate', 'destroy');
//});
//$('#typeupdate').on('focus', function() {
//    callToolTipUpdate('typeupdate', 'destroy');
//});


//------------------- Update call function -----------------------------------
//var callToolTipUpdate = function(fieldName, status) {
//    if (fieldName == "usernameupdate") {
//        //$("#email").tooltip('destroy');
//        var errorMessage = "<span>Please Enter User Name<span>";
//    }else if (fieldName == "passwordupdate") {
//        var errorMessage = "<span>Please Enter Password<span>";
//    }
//    else if (fieldName == "confirmpassupdate") {
//        var errorMessage = "<span>Please Enter Confirm Password<span>";
//    }
//    else if (fieldName == "typeupdate") {
//        var errorMessage = "<span>Please Select Type<span>";
//    }
//    
//
//
//    $("#" + fieldName).tooltip({
//        trigger : 'manual',
//        placement : 'top',
//        title : errorMessage,
//        animation : true,
//        delay : 1000,
//        html : true
//    });
//
//    if (status == "show") {
//
//        $("#" + fieldName).tooltip('show');
//
//    } else {
//        $("#" + fieldName).tooltip('hide');
//    }
//}



//function deleteUser(srno){
//
//    swal({
//        title:"Are you sure?",
//        text:"You want to delete?<br>",
//        type:"warning",
//        width:350,
//        height:200,
//        showCancelButton:!0,
//        confirmButtonClass:"btn btn-success",
//        cancelButtonClass:"btn btn-danger m-l-10",
//        confirmButtonText:"Yes, Delete it!"
//    }).then(function(){
//
//        var serviceUrl="deleteUser";
//        $.ajax({
//
//            type : 'POST',
//            url : serviceUrl,
//            data :'srno='+srno
//
//        }).done(function(data) {
//
//            if(data=="success"){
//                swal("Deleted!","Your file has been deleted.","success")
//                var l = window.location;
//                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                window.location.href =base_url+"/superadmin/AddUsers.jsp";
//
//            }
//        });
//    })
//}
//
//
//function updateUser(id) {
//
//
//    $.ajax({
//        type : 'POST',
//        url : 'updateUser',
//        data :'id='+id
//    }).done(function(data) {
//
//        if(data==null){
//
//            $('#error').val("Data is not fount");
//
//        }else{
//
//            var userData=data.split(",");
//
//             $('#usernameupdate').val(userData[0]);
//             $('#typeupdate').val(userData[1]);
//            $('#sr_no').val(userData[2]);
//            $("#modelUser").modal("show");
//
//        }
//    // }
//    });
//
//}
//
//
//$("#update_user_btn").click(function() {
//   if(!updateUserCheck())
//    {
//       event.preventDefault();
//    }else if(updateUserCheck())
//    {
//        updateUserSave111();
//    }
//}).show();
//
//var updateUserCheck = function() {
//
//    //console.log(emailExistCheck());
//    indexError = 0;
//
//    if ($('#usernameupdate').val().trim() === '') {
//        callToolTipUpdate('usernameupdate', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//
//    if ($('#passwordupdate').val().trim() === '') {
//        callToolTipUpdate('passwordupdate', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//
//    if ($('#confirmpassupdate').val().trim() === '') {
//        callToolTipUpdate('confirmpassupdate', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//
//    if ($('#typeupdate').val().trim() === '') {
//        callToolTipUpdate('typeupdate', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//
//    if (indexError > 0) {
//        return false;
//
//    } else {
//        return true;
//    }
//
//}
//
//
//function updateUserSave111() {
//
//    $('#usernameupdate').val();
//    $('#passwordupdate').val();
//    $('#confirmpassupdate').val();
//    $('#typeupdate').val();
//    $('#sr_no').val();
//
//    $.ajax({
//
//        type : 'POST',
//        url : 'updateUserSave',
//        data : "usernameupdate=" + $('#usernameupdate').val()
//        + "&passwordupdate=" + $('#passwordupdate').val()
//        + "&confirmpassupdate=" + $('#confirmpassupdate').val()
//        + "&typeupdate=" + $('#typeupdate').val()
//        + "&sr_no=" + $('#sr_no').val(),
//        success: function(data) {
//
//            if(data=="success"){
//                swal({
//                    title:"Successfully!",
//                    text:"Record Updated successfully!",
//                    type:"success",
//                    width: 300,
//                    showCancelButton:!0,
//                    confirmButtonClass:"btn btn-success",
//                    cancelButtonClass:"btn btn-danger m-l-10"
//                })
//            }
//
//
//            else if(data=="exist"){
//                swal({
//                    title:"Exist!",
//                    text:"Your Data Already Exist!",
//                    type:"exist",
//                    width: 300,
//                    showCancelButton:!0,
//                    confirmButtonClass:"btn btn-success",
//                    cancelButtonClass:"btn btn-danger m-l-10"
//                })
//            }
//
//
//            else{
//
//                swal({
//                    title:"Unsuccessfull!",
//                    text:"Record not updated!",
//                    type:"error",
//                    width: 300,
//                    showCancelButton:!0,
//                    confirmButtonClass:"btn btn-danger",
//                    cancelButtonClass:"btn btn-danger m-l-10"
//                })
//            }
//            $('#usernameupdate').val("")
//            $('#passwordupdate').val("")
//            $('#confirmpassupdate').val("")
//            $('#typeupdate').val("")
//            var l = window.location;
//            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//            window.location.href =base_url+"/superadmin/AddUsers.jsp";
//        }
//    })
//}




//function checkPass1()
//                {
//
//                    //Store the password field objects into variables ...
//                    var pass1 = document.getElementById('passwordupdate');
//                    var pass2 = document.getElementById('confirmpassupdate');
//                    //Store the Confimation Message Object ...
//                    var message = document.getElementById('confirmMessage');
//                    //Set the colors we will be using ...
//                    var goodColor = "#66cc66";
//                    var badColor = "#ff6666";
//
//                    if(pass1.value == pass2.value){
//
//                        pass2.style.backgroundColor = goodColor;
//                        message.style.color = goodColor;
//                        message.innerHTML = "Passwords Match!"
//                    }else{
//
//                        pass2.style.backgroundColor = badColor;
//                        message.style.color = badColor;
//
//                        message.innerHTML = "Passwords Do Not Match!"
//                    }
//                }






$ (function() {
    var getDept='getDepartmentCode';
    $.ajax({
        url :getDept,
        type : 'POST',
        //dataType:'json'
}).done(function(data) {
    //console.log(data)
      
       var d = data.split(",");
       var ind, ip, atmid, len;
       var length=d.length-1;
        var html =" <option value=''>--Select Department Name--</option>";
        for (var i = 0; i < length; i++) {
            ind = d[i].indexOf("~");
            len = d[i].length;
            ip = d[i].substring(0, ind);
            atmid = d[i].substring(ind + 1, len);
            console.log("ip" + ip+" atmid="+atmid)
            console.log("index" + ind)
            html += '<option value="' +d[i]+ '">'  + ip +' - '+ atmid
            + '</option>';
        }
        //console.log(html)
        document.getElementById("deptCode").innerHTML=html;
    });
});




$ (function() {
    
    
     $.ajax({
                    url:'retriveAddUser',
                    type:'POST',
                    dataType: 'json',                   
                    success: function(data22){
                       // alert(data22);
                       
                             $('#showAddUserTab').DataTable( {
                                //"paging": true,
                                "scrollX": true,
                                "scrollY": '350px',
                                "lengthMenu": [[10, 50, 100, 500, 1000],[25, 50, 100, 500, "Max"]],
                                // "lengthMenu": [[10],[10]],
                                 //"pageLength": 10,
                                 "info":false,
                            data:data22,
                            
                            } );
                            
                    },
                    
                
                });
    
    
    var getDept='getBranchCode';
    $.ajax({
        url :getDept,
        type : 'POST',
        //dataType:'json'
}).done(function(data) {
   
        var d = data.split(",");
         var ind, ip, atmid, len;
         var length=d.length-1;
        var html =" <option value=''>--Select Branch Name--</option>";
        for (var i = 0; i < length; i++) {
            ind = d[i].indexOf("~");
            len = d[i].length;
            ip = d[i].substring(0, ind);
            atmid = d[i].substring(ind + 1, len);
            console.log("ip" + ip+" atmid="+atmid)
            console.log("index" + ind)
            
            html += '<option value="' +d[i]+ '">' + ip +' - '+ atmid
            + '</option>';
        }
        
        document.getElementById("branchCode").innerHTML=html;
    });
});



$ (function() {
    console.log("adadad")
    var getDept='getregisteripnotinipaddress';
    $.ajax({
        url :getDept,
        type : 'POST',
        //dataType:'json'
}).done(function(data) {
   console.log("qqq "+data)
        var d = data.split(",");
         
        var html =" <option value=''>--Select IP Address--</option>";
        for (var i = 0; i < d.length; i++) {
            
            
            html += '<option value="' +d[i]+ '">' +d[i]+'</option>';
        }
        
        document.getElementById("registerip").innerHTML=html;
    });
});

$("#updateAddUser").click(function (e) 
{
    //////console.log("Updatefun here")
    
     $.ajax({
        url: "updateAddUser", //action name of struts
        type: "POST",
                data: 'sr1=' + $('#sr1').val()
                + '&fname1=' + $('#fname1').val()
                + '&lname1=' + $('#lname1').val()
                + '&username1=' + $('#username1').val()
                + '&emailid1=' + $('#emailid1').val()
                + '&mobile1=' + $('#mobile1').val()
                + '&pass1=' + $('#pass1').val()
                + '&Cpass1=' + $('#Cpass1').val()
                + '&branch1=' + $('#branch1').val()
                + '&dept1=' + $('#dept1').val()
                + '&registerip1=' + $('#registerip1').val()
                + '&empcode1=' + $('#empcode1').val(),
                
        success: function(data22) {
           //console.log("success update user");
swal({
        title:"Successfully",
        text:"Record updated<br>",
        type:"warning",
        width:350,
        height:200,
        showCancelButton:!0,
        confirmButtonClass:"btn btn-success",
        cancelButtonClass:"btn btn-danger m-l-10",
        confirmButtonText:"Yes, Delete it!",
       
    })


        },
    });
});


       
function deleteUser(srno){
//console.log("in delete fun "+srno);

    $.ajax({
        url: "DeleteUser", //action name of struts
        type: "POST",
       data: 'srno=' + srno,
        success: function(data22) {
           swal({
        title:"Successfully",
        text:"Record Deleted<br>",
        type:"warning",
        width:350,
        height:200,
        showCancelButton:!0,
        confirmButtonClass:"btn btn-success",
        cancelButtonClass:"btn btn-danger m-l-10",
        confirmButtonText:"Yes, Delete it!"
        
       // $('#example').DataTable().ajax.reload();
    })
 //
        }


    });

}     



function updateFetchUser()
{
    
    $.ajax({
                    url:"getBranch",  //action name of struts
                    type:"POST",
                    //dataType: 'json', 
                    
                    success: function(shital){
                        //console.log("success branch loaded");
                        var gethtml= '<option value=-1>--Please Select--</option>';
                          
                            var array = shital.split(',');
                            console.log("book:"+shital);
                            for(var i=0;i<array.length-1;i++)
                            {
                               
                                gethtml=gethtml+'<option value="'+array[i]+'">'+array[i]+'</option>';
                                //console.log("Hello");
                            }
                            
                            $('#branch1').html(gethtml);    
                            
                    }
                    
                
                });
                
                
             $.ajax({
                    url:"getDept",  //action name of struts
                    type:"POST",
                    //dataType: 'json', 
                    
                    success: function(shital){
                        //console.log("success branch loaded");
                        var gethtml= '<option value=-1>--Please Select--</option>';
                          
                            var array = shital.split(',');
                            console.log("book:"+shital);
                            for(var i=0;i<array.length-1;i++)
                            {
                               
                                gethtml=gethtml+'<option value="'+array[i]+'">'+array[i]+'</option>';
                                //console.log("Hello");
                            }
                            
                            $('#dept1').html(gethtml);    
                            
                    }
                    
                
                });      
                
                
                
                

                
    //////console.log("update modal show fun")
    var a=arguments[0]
    var b=arguments[1]
    var c=arguments[2]
    var d=arguments[3]
    var e=arguments[4]
    var f=arguments[5]
    var g=arguments[6]
    var h=arguments[7]
    var i=arguments[8]
    var j=arguments[9]
    var k=arguments[10]
    var l=arguments[11]
    
    
    
    
    $('#sr1').val(a);
    $('#branch1').val(b);
    $('#username1').val(c);
    $('#fname1').val(d);
    $('#pass1').val(e);
    $('#Cpass1').val(f);
    $('#lname1').val(g);
    $('#registerip1').val(h);
    $('#dept1').val(i);
    $('#mobile1').val(j);
    $('#emailid1').val(k);
   $('#deptcode1').val(l);
   
   }
   
   
   
   // resetpassword  
   
   function resetPassword(username1){
   // console.log("in reset password"+username1);
    $('#usernamereset').val(username1);
    
    console.log("resetPassword"+username1);
   
     
  $("#resetpassword").modal("show");
}



$('#submit-button').click(function()
    {
      //  console.log("submit")
//        validation reset pwd//////////////////////
        if(!userReset())
        {
            
        }
        else if(userReset())
        {
        var serviceUrl ="resetPassword";
        
       // console.log("password"+ $('#password1').val());
      //  console.log("cpasswordd"+ $('#cpassword2').val());
         $.ajax({

        type : 'POST',
        url : serviceUrl,
        data :'username1='+$('#usernamereset').val()+
                '&password1='+ $('#password1').val()+
                   '&cpassword2='+ $('#cpassword2').val(),
                
        
    }).done(function(data) {
       
                   // console.log("datatat"+data);
        
                        $('#password1').val("");
                        $('#cpassword2').val("");
                        $('#username1').val("");
                        
                        
                         if (data === 'update') {
                           // console.log("in elseee"+data)
                            swal({
                                text: "Password Update Successfully",
                                width: 300,
                                confirmButtonClass: "btn btn-success",
                                confirmButtonText:
                                        'OK',
                                preConfirm: function () {
                                   var l = window.location;
                                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                                    window.location.href = base_url + "/admin/AddProcUser.jsp";
                                }
                            })

                        }else {

                            swal({
                                text: "Old Password Not Correct",
                                width: 300,
                                confirmButtonClass: "btn btn-success",
                            })

                        }
                 
    }); 
        }
        
        
    
    })
   
   
   
   
   
   
   var userReset = function() {

    indexError = 0;
    

 
 if ($('#password1').val().trim() === '') {
        callToolTip231('password1', 'show');
        if (indexError == 0) {       
        }
        indexError = indexError + 1;
    } 
 
 
    if ($('#cpassword2').val().trim() === '') {
        callToolTip231('cpassword2', 'show');
        if (indexError == 0) {       
        }
        indexError = indexError + 1;
    } 


    
     var chkpass=$('#password1').val();
     var chkconpass=$('#cpassword2').val();
    if(chkpass ==chkconpass )
       {

       }
       else
           {
               indexError = 1;
           }

  

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}


   $('#reset-pwd').click(function(){
         
   callToolTip231('password1', 'destroy');

   callToolTip231('cpassword2', 'destroy');
         
            //$('#usernamereset').val('');
               $('#password1').val('');
                  $('#cpassword2').val('');
         
     });
 
 //new
 
  $("#sr1").text({minDate: -1, maxDate: -2}).attr('readonly', 'readonly');
    $("#sr1").prop('disabled', true);
