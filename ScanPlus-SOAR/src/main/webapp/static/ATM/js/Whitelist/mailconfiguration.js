/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
function validateEmail(email){

    var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    console.log(re.test(email));

    return re.test(email);
}

var callToolTipx = function(fieldName, status) {

 if (fieldName == "hostname") {
        var errorMessage = "<span>Please Enter Hostname</span>";
    }
   if (fieldName == "authentication") {
        var errorMessage = "<span>Please Enter Authentication</span>";
    }
    if (fieldName == "port") {
        var errorMessage = "<span>Please Enter Port Number</span>";
    }
    if (fieldName == "pass") {
        var errorMessage = "<span>Please Enter password</span>";
    }
  
    //      var errorMessage = "<span>Please Enter Name</span>";
    //    }
    if (fieldName == "mailid") {
        var errorMessage = "<span>Please Enter Sender Email</span>";
    }
    else if (fieldName == "sendEmaillable") {
        $("#mailid").tooltip('destroy');
//        fieldName = "mailid";
        var errorMessage = "<span>Invalid Email ID<span>";
    }
    
    if (fieldName == "senderid") {
        var errorMessage = "<span>Please Enter Sender ID</span>";
    }
    else if (fieldName == "sendidlable") {
        $("#senderid").tooltip('destroy');
//        fieldName = "senderid";
        var errorMessage = "<span>Invalid Sender ID<span>";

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
$('#hostname').on('focusout', function() {
    var usertype = $('#hostname').val();

    if (usertype.trim() == "") {
        callToolTipx('hostname', 'show');
    }
    else{
        callToolTipx('hostname', 'hide');
    }
});
$('#authentication').on('focusout', function() {
    var usertype = $('#authentication').val();

    if (usertype == "-1") {
        callToolTipx('authentication', 'show');
    }
    else{
        callToolTipx('authentication', 'hide');
    }
});
$('#port').on('focusout', function() {
    var usertype = $('#port').val();

    if (usertype.trim() == "") {
        callToolTipx('port', 'show');
    }
    else{
        callToolTipx('port', 'hide');
    }
});
$('#pass').on('focusout', function() {
    var usertype = $('#pass').val();

    if (usertype.trim() == "") {
        callToolTipx('pass', 'show');
    }
    else{
        callToolTipx('pass', 'hide');
    }
});


$('#mailid').on('focusout', function() {
    var usertype = $('#mailid').val();    

    if (usertype.trim() === "") {
        callToolTipx('sendEmaillable', 'hide');
        callToolTipx('mailid', 'show');        
                
    }
    
    else if ((!validateEmail(usertype)) && (usertype.trim() != '')) {
        
        callToolTipx('emailid', 'hide');
        callToolTipx('sendEmaillable', 'show');
     
    }
    else{
        callToolTipx('mailid', 'hide');
    }
});

$('#senderid').on('focusout', function() {
    var usertype = $('#senderid').val();    
    if (usertype.trim() === "") {        
        callToolTipx('sendidlable', 'hide');
        callToolTipx('senderid', 'show');
    }
    
    else if ((!validateEmail(usertype)) && (usertype.trim() != '')) {
        
        callToolTipx('senderid', 'hide');
        callToolTipx('sendidlable', 'show');
     
    }
    else{
        callToolTipx('senderid', 'hide');
    }
});


$('#mailid').on('focus', function() {
    callToolTipx('mailid', 'destroy');
    callToolTipx('sendEmaillable', 'destroy');
});
$('#hostname').on('focus', function() {
    callToolTipx('hostname', 'destroy');
});
$('#authentication').on('focus', function() {
    callToolTipx('authentication', 'destroy');
});
$('#port').on('focus', function() {
    callToolTipx('port', 'destroy');
});
$('#pass').on('focus', function() {
    callToolTipx('pass', 'destroy');
});

$('#senderid').on('focus', function() {
    callToolTipx('senderid', 'destroy');
    callToolTipx('sendidlable', 'destroy');
});



var adddeviceCheck = function() {
   
    indexError = 0;
  
   if ($('#hostname').val().trim() === '') {
        callToolTipx('hostname', 'show');

        indexError = indexError + 1;
    }
    
    
    if ($('#authentication').val() === '-1') {
        callToolTipx('authentication', 'show');

        indexError = indexError + 1;
    }

     if ($('#port').val().trim() === '') {
        callToolTipx('port', 'show');

        indexError = indexError + 1;
    }
    if ($('#pass').val().trim() === '') {
        callToolTipx('pass', 'show');

        indexError = indexError + 1;
    }

    if ($('#mailid').val().trim() === '') {
	callToolTipx('mailid', 'show');
	indexError = indexError + 1;        
    }
    if ((!validateEmail($('#mailid').val())) && ($('#mailid').val().trim() !== '')) {
            callToolTipx('sendEmaillable', 'show');        
            indexError = indexError + 1;        
    }

     if ($('#senderid').val().trim() === '') {
            callToolTipx('senderid', 'show');
            indexError = indexError + 1;        
    }
    if (!validateEmail($('#senderid').val()) && ($('#senderid').val().trim() !== '')) {
            callToolTipx('sendidlable', 'show');        
            indexError = indexError + 1;        
    }
    
   
   
   
    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}

var hardEncypSave = function() {
    // alert("hardEncypSave")
    var serviceUrl ="insertmailconfig";
     // alert($('#hostname').val())
    //   alert($('#authentication').val())
   //alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "hostname=" + $('#hostname').val()
        //        + "&drive=" + $('#drive').val()
        + "&authentication=" + $('#authentication').val()
        + "&port=" + $('#port').val()
        + "&mailid=" + $('#mailid').val()
        + "&senderid=" + $('#senderid').val()
       + "&pass=" + $('#pass').val(),
        success:function(data){
             alert(data);
      //  $("#submit_hard").show();   
       // $("#submit_hard_load").hide();
    
   if(data=="insert"){
            swal({
                title:"Insert!",
                text:"Record Insert Successfully",
                type:"success",
                width: 300,
                showCancelButton:!0,
                confirmButtonClass:"btn btn-danger",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
               
                    window.location.href =base_url+"/superadmin/MailConfiguration1.jsp";
                }

                   
            })
                
        }
        
          else{
            swal({
                title:"Update!",
                text:"Record Updated Successfully",
                type:"success",
                width: 300,
                showCancelButton:!0,
                confirmButtonClass:"btn btn-danger",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
               
                    window.location.href =base_url+"/superadmin/MailConfiguration1.jsp";
                }
            })
        }
        }
       
       
       
   
    });
     
  

}

$("#submit_blacklist").click(function() {

   if(!adddeviceCheck())
    {
        event.preventDefault();

    }else if(adddeviceCheck())
    {
      hardEncypSave();
    }
    
        
    
}).show();

var sendmailCheck = function () {
   
    indexError = 0;

    
   
   if ($('#tomail').val().trim() === '') {
        callToolTipSend2('tomail', 'show');

        indexError = indexError + 1;
    }
    else if (!validateEmail($('#tomail').val())) {
        callToolTipSend2('tomaillabel', 'show');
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


$("#test_button").click(function() {
    
    if(!adddeviceCheck())
    {
        event.preventDefault();

    }else if(adddeviceCheck())
    {
        $("#modelSendmail").modal("show");
    }
    
}).show();

//$("#test_button").click(function() {
//    
//    
//        $("#modelSendmail").modal("show");
//    
//}).show();

$("#send_btn").click(function() {
   
    if(!sendmailCheck())
    {
        event.preventDefault();

    }else 
    {
      var serviceUrl="sendmaill2345";
    //alert()
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        data: "tomail=" + $('#tomail').val() 
        +"&authentication=" + $('#authentication').val() 
        
        +"&hostname=" + $('#hostname').val()
        + "&port=" + $('#port').val()
        + "&mailid=" + $('#mailid').val()
        + "&senderid=" + $('#senderid').val()
       + "&pass=" + $('#pass').val(),

        success: function (data) {
            console.log(data);

            if (data == "success") {
                swal({
                    title: "Successfully Send!",
                    text: "Record Updated",
                    type: "success",
                    width: '300px',
                    height: '100px',
                    showCancelButton: !0,
//                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
//                    preConfirm: function () {
//                        var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                        window.location.href = base_url + "/Mail-Config";
//                    }
                })
                
                
            }


            else if (data == "duplicate") {
                swal({
                    title: "Exist!",
                    text: "Data Already Exist!",
                    type: "success",
                    width: '300px',
                    height: '100px',
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
//                    preConfirm: function () {
//                        var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                        window.location.href = base_url + "/Mail-Config";
//                    }
                })
            }


            else if (data == "fail") {

                swal({
                    title: "Unsuccessfull Send!",
                    text: "Email Sending Failed !",
                    type: "error",
                    width: '300px',
                    height:'100px',
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
//                    preConfirm: function () {
//                        var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                        window.location.href = base_url + "/Mail-Config";
//                    }
                })
            }
            
//             $('#tomail').val("")
//             $('#hostname').val("")
//             $('#port').val("")
//             $('#mailid').val("")
//             $('#senderid').val("")
//              $('#pass').val("")
             
           
//$('#modelSendmail').hide();
        }
        
    });
    }
    
        
    

   
   
   
    //alert($('#tomail').val())
   
    });

var callToolTipSend2= function (fieldName, status) {
    
    if (fieldName == "tomail") {
        var errorMessage = "<span>Please Enter Email</span>";
    }
    else if (fieldName == "tomaillabel") {
        $("#tomail").tooltip('destroy');
        fieldName = "tomail";
        var errorMessage = "<span>Invalid Email ID<span>";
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




$('#tomail').on('focusout', function () {
    var usertype = $('#tomail').val();

    if (usertype.trim() == "") {
        callToolTipSend2('tomail', 'show');
    }
    else if (!validateEmail(usertype)) {

        callToolTipx('tomaillabel', 'show');
     
    }
    else {
        callToolTipSend2('tomail', 'hide');
    }
});
//$('#subject').on('focusout', function () {
//    var usertype = $('#subject').val();
//
//    if (usertype.trim() == "") {
//        callToolTipSend2('subject', 'show');
//    }
//    else {
//        callToolTipSend2('subject', 'hide');
//    }
//});






$('#tomail').on('focus', function () {
    callToolTipSend2('tomail', 'destroy');
});




$(document).ready(function() {
//    alert("inside listing");
  // var l = Ladda.create( document.querySelector( '.ladda-button' ) );
   // alert("Data")
//   l.start();
//    $("#dataTable2").DataTable();

    var serviceUrl = "maillist1";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) { 
        //    l.stop();    
//        alert(data);
        $('#dataTable2').dataTable().fnDestroy();
        var a= $("#dataTable2").DataTable(
                {
//                    lengthChange: !1,
                    pageLength: 10,
                    lengthChange: true,
                    lengthMenu: [[10, 50, 100, -1], [10, 50, 100, "All"]],
                    retrieve: true,
//                    dom: 'Blfrtip',
                    data: data,
              
                    "oLanguage": {// the caption next to the search box
                        "sSearch": "Search:"
                    }
                });
        //     a.buttons().container().appendTo("#dataTable1_wrapper .col-md-6:eq(0)")

    });
    
//         $('#result').show();
//        $('.reportHeaderSelection').show();
//       // $('.datatable-buttons').show();
//       
//        $('.dateWiseHide').show();
//        $('.stepwizardd').hide();
//        $('.btn-danger').show();
    
});

$("#resetbtn").click(function() {
 
   callToolTipx('authentication', 'destroy');

    callToolTipx('mailid', 'destroy');
    callToolTipx('senderid', 'destroy');
    callToolTipx('sendEmaillable', 'destroy');
    callToolTipx('sendidlable', 'destroy');
    callToolTipx('hostname', 'destroy');
    callToolTipx('auth', 'destroy');
    callToolTipx('port', 'destroy');
    callToolTipx('pass', 'destroy');
    $("#mailid").val("");
	$("#senderid").val("");
	$("#hostname").val('');
	$("#authentication").val('-1');
	$("#port").val('');
	$("#pass").val('');

   
    


}).show();
