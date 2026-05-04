

function validateEmail(emailid){

    var remail = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    console.log(remail.test(emailid));

    return remail.test(emailid);
}

function website(website)
{
   var weba = /^(?:(?:https?|ftp):\/\/)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)(?:\.(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)*(?:\.(?:[a-z\u00a1-\uffff]{2,})))(?::\d{2,5})?(?:\/\S*)?$/;
    console.log(weba.test(website));
    return weba.test(website);

}


//$("#modelCompany").modal("show");

//function validateEmail(email){
//
//    var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
//    console.log(re.test(email));
//
//    return re.test(email);
//belowcode is right
//function validateEmail(emailid) {
//  var reEmail = /^(?:[\w\!\#\$\%\&\'\*\+\-\/\=\?\^\`\{\|\}\~]+\.)*[\w\!\#\$\%\&\'\*\+\-\/\=\?\^\`\{\|\}\~]+@(?:(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9\-](?!\.)){0,61}[a-zA-Z0-9]?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9\-](?!$)){0,61}[a-zA-Z0-9]?)|(?:\[(?:(?:[01]?\d{1,2}|2[0-4]\d|25[0-5])\.){3}(?:[01]?\d{1,2}|2[0-4]\d|25[0-5])\]))$/;
//
//  if(!emailid.match(reEmail)) {
//    alert("Invalid email address");
//    return false;
//  }
//
//  return true;
//
//}

$(function () {

    var serviceUrl = "compDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {


            //console.log("SHITAL="+data);
            $("#dataTable1").DataTable({

                lengthChange : !1,
                "processing" : true,
                // "dom": 'rt',
                "pageLength" : 10,
                destroy: "true",
                data: data,
                columns: [
                {
                    title: "Edit",
                    bSortable:false
                },
                {
                    title: "Delete",
                    bSortable:false
                },
                {
                    title: "Sr No"
                },
                {
                    title: "Company Name"
                },
                {
                    title: "Address"
                },
                {
                    title: "Email ID"
                },
                {
                    title: "Website"
                },
                {
                    title: "Contact No"
                }


                ],

                "oLanguage" : { // the caption next to the search box
                    "sSearch" : "Search:"
                },
                buttons : [ "copy","excel", "pdf", "colvis" ]
            });


        });


});


var callToolTip = function(fieldName, status) {
    if (fieldName == "cname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Company Name<span>";
    }

    else if (fieldName == "address") {
        var errorMessage = "<span>Please Enter Address<span>";
    }
    if (fieldName == "contactno") {
        var errorMessage = "<span>Please Enter Contact No<span>";
    }

     else if (fieldName == "contacterror") {
        $("#contactno").tooltip('destroy');
        fieldName = "contactno";
        var errorMessage = "<span>Invalid Contact No<span>";


    }
  if (fieldName == "emailid")
    {
        
        var errorMessage = "<span>Please Enter Email ID<span>";
    }
     else if (fieldName == "emailerror") {
        $("#emailid").tooltip('destroy');
        fieldName = "emailid";
        var errorMessage = "<span>Invalid Email<span>";
    }
//    else if (fieldName == "emailiderror") {
//        $("#emailid").tooltip('destroy');
//        fieldName = "emailid";
//        var errorMessage = "<span>Duplicate Email<span>";
//    }

 if (fieldName == "website") {
        var errorMessage = "<span>Please Enter Website<span>";
    }
    else if (fieldName == "weberror") {
        $("#website").tooltip('destroy');
        fieldName = "website";
        var errorMessage = "<span>Invalid Website<span>";
         $("#website").tooltip('destroy');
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
$('#cname').on('focusout', function() {
    var cname = $('#cname').val();

    if (cname.trim() == "") {
        callToolTip('cname', 'show');
    }


    else{
        callToolTip('cname', 'hide');
    }
});
$('#address').on('focusout', function() {
    var address = $('#address').val();

    if (address.trim() == "") {
        callToolTip('address', 'show');
    }
    else{
        callToolTip('address', 'hide');
    }
});
$('#contactno').on('focusout', function() {
    var contact = $('#contactno').val();

    if (contact.trim() == "") {
        callToolTip('contactno', 'show');
    }
    else if (!phonenumber(contact)) {

        callToolTip('contacterror', 'show');

    }
    else{
        callToolTip('contactno', 'hide');
    }
});
$('#emailid').on('focusout', function() {
    var email = $('#emailid').val();

    if (email.trim() == "") {
        callToolTip('emailid', 'show');
    }
//    else if (!validateEmail(email)) {
//
//        callToolTip('emailerror', 'show');
//
//    }
//    else if (!checkEmail1(email)) {
//
//        callToolTip('emailiderror', 'show');
//
//    }
    else{
        callToolTip('emailid', 'hide');
    }
});
$('#website').on('focusout', function() {
    var web = $('#website').val();

    if (web.trim() == "") {
        callToolTip('website', 'show');
    }
     else if (!website(web)) {

        callToolTip('weberror', 'show');

    }
    else{
        callToolTip('website', 'hide');
    }
});



$('#cnameupdate').on('focusout', function() {
    var web = $('#cnameupdate').val();

    if (web.trim() == "") {
        callToolTipUpdate('cnameupdate', 'show');
    }
    else{
        callToolTipUpdate('cnameupdate', 'hide');
    }
});

$('#addressupdate').on('focusout', function() {
    var web = $('#addressupdate').val();

    if (web.trim() == "") {
        callToolTipUpdate('addressupdate', 'show');
    }
    else{
        callToolTipUpdate('addressupdate', 'hide');
    }
});

$('#contactnoupdate').on('focusout', function() {
    var web = $('#contactnoupdate').val();

    if (web.trim() == "") {
        callToolTipUpdate('contactnoupdate', 'show');
    }
     else if (!phonenumber(web)) {

        callToolTipUpdate('contactnoupdateerror', 'show');

    }
    else{
        callToolTipUpdate('contactnoupdate', 'hide');
    }
});

$('#emailidupdate').on('focusout', function() {
    var web = $('#emailidupdate').val();

    if (web.trim() == "") {
        callToolTipUpdate('emailidupdate', 'show');
    }
    else if (!validateEmail(web)) {

        callToolTipUpdate('emailidupdateerror', 'show');

    }
    else{
        callToolTipUpdate('emailidupdate', 'hide');
    }
});

$('#websiteupdate').on('focusout', function() {
    var web = $('#websiteupdate').val();

    if (web.trim() == "") {
        callToolTipUpdate('websiteupdate', 'show');
    }
    else if (!website(web)) {

        callToolTipUpdate('websiteupdateerror', 'show');

    }
    else{
        callToolTipUpdate('websiteupdate', 'hide');
    }
});




$('#cname').on('focus', function() {
    callToolTip('cname', 'destroy');
});
$('#address').on('focus', function() {
    callToolTip('address', 'destroy');
});
$('#contactno').on('focus', function() {
    callToolTip('contactno', 'destroy');
});
$('#emailid').on('focus', function() {
    callToolTip('emailid', 'destroy');
});
$('#website').on('focus', function() {
    callToolTip('website', 'destroy');
});

$('#cnameupdate').on('focus', function() {
    callToolTipUpdate('cnameupdate', 'destroy');
});
$('#addressupdate').on('focus', function() {
    callToolTipUpdate('addressupdate', 'destroy');
});
$('#contactnoupdate').on('focus', function() {
    callToolTipUpdate('contactnoupdate', 'destroy');
});
$('#emailidupdate').on('focus', function() {
    callToolTipUpdate('emailidupdate', 'destroy');
});
$('#websiteupdate').on('focus', function() {
    callToolTipUpdate('websiteupdate', 'destroy');
});


var addCompanyCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#cname').val().trim() === '') {
        callToolTip('cname', 'show');
        
        indexError = indexError + 1;
    }

    if ($('#address').val().trim() === '') {
        callToolTip('address', 'show');
        
        indexError = indexError + 1;
    }

    if ($('#contactno').val().trim() === '') {

        callToolTip('contactno', 'show');
       

        indexError = indexError + 1;

    }
   else if (!phonenumber($('#contactno').val())) {


        

        indexError = indexError + 1;

    }
    
    if ($('#emailid').val().trim() === '') {
        callToolTip('emailid', 'show');
       
        indexError = indexError + 1;
    } 
//    else if (!validateEmail($('#email').val())) {
//else if(!emailid.match($('#emailid').val())){
//        callToolTip('emailid', 'show');
//       
//        indexError = indexError + 1;
//    }
    
//if ($('#emailid').val().trim() === '') {
//        callToolTip('emailid', 'show');
//       this is right code
//        indexError = indexError + 1;
//    } 
//    else if(!emailid.match(reEmail)) {
//    alert("Invalid email address");
//    return false;
//  }
//    else if (!validateEmail($('#emailid').val())) {
//        callToolTip('emailid', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }$('#emailid').on('focusout', function() {
//    var usertype = $('#emailid').val();
//
//    if (usertype.trim() == "") {
//
//        callToolTip('emailid', 'show');
//    }
//     else if (!validateEmail(usertype)) {
//
//        callToolTip('emailid', 'show');
//     
//    }
//    else {
//
//        callToolTip('emailid', 'hide');
//    }
//});
//    else if (!validateEmail($('#emailid').val())) {
//
//
//        if(indexError == 0) {
//
//        }
//
//        indexError = indexError + 1;

//    }
//
//    else if (!checkEmail1($('#emailid').val())) {
//
//callToolTip('emailiderror', 'show');
//        if(indexError == 0) {
//
//        }
//
//        indexError = indexError + 1;
//
//    }

    if ($('#website').val().trim() === '') {
        callToolTip('website', 'show');
        
        indexError = indexError + 1;
    }

//     else if (!website($('#website').val())) {
//else if(!emailid.match(remail))



    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}






function addCompanySave() {
//alert("djfgsjfg")
    var cname=$('#cname').val();
    var address=$('#address').val();
    var contactno=$('#contactno').val();
    var emailid=$('#emailid').val();
    var website=$('#website').val();
    $.ajax({

        type : 'POST',
        url : 'addCompany' ,
        data :"cname="+cname+"&address="+address+"&contactno="+contactno+"&emailid="+emailid+"&website="+website
    }).done(function(data) {
//alert("in side add company"+data)
        if(data=="success"){

            //swal("Successfull","Your data has been inserted.","success")
            swal({
                title: "Successfull!",
                text: "Record Inserted!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/AddCompany.jsp";
                }
            })

        }
        else if(data=="exist")
        {
              swal("Exist","Your data Already Exist.",exist)

        }
        else
            {
                swal("UnSuccessfull","Your data Already Exist.",error)

            }
        $('#cname').val("")
        $('#address').val("")
        $('#contactno').val("")
        $('#emailid').val("")
        $('#website').val("")

    });
}


$("#submit_addcompany").click(function() {

  //alert("hhhhhhh");
//    if(addCompanyCheck())
//    {
//        addCompanySave();
//    }
if(!addCompanyCheck())
    {
        event.preventDefault();

    }else if(addCompanyCheck())
    {
        addCompanySave();
    }
}).show();



function deleteData(srno){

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

        var serviceUrl="deleteCompany";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/AddCompany.jsp";

            }
        });
    })
}



function updateCompany(id) {

    $.ajax({
        type : 'POST',
        url : 'updateComp',
        data :'id='+id
    }).done(function(data) {

        if(data==null){

            $('#error').val("Data is not fount");

        }else{
            var userData=data.split(",");
            $('#cnameupdate').val(userData[0]);
            $('#addressupdate').val(userData[1]);
            $('#contactnoupdate').val(userData[2]);
            $('#emailidupdate').val(userData[3]);
            $('#websiteupdate').val(userData[4]);
            $('#sr_no').val(userData[5]);
            $("#modelCompany").modal("show");
        }
    // }

    });

}

//function updateCompanySave() {
//
//    $('#cnameupdate').val();
//    $('#addressupdate').val();
//    $('#contactnoupdate').val();
//    $('#emailidupdate').val();
//    $('#websiteupdate').val();
//    $('#sr_no').val();
//
//
//
//    $.ajax({
//
//        type : 'POST',
//        url : 'updateCompanySave1',
//        data : "cname=" + $('#cnameupdate').val()
//        + "&address=" + $('#addressupdate').val()
//        + "&contactno=" + $('#contactnoupdate').val()
//        + "&emailid=" + $('#emailidupdate').val()
//        + "&website=" + $('#websiteupdate').val()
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
//            $('#cnameupdate').val("")
//            $('#addressupdate').val("")
//            $('#contactnoupdate').val("")
//            $('#emailidupdate').val("")
//            $('#websiteupdate').val("")
//            var l = window.location;
//            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//            window.location.href =base_url+"/admin/AddCompany.jsp";
//        }
//    })
//}

function updateCompanySave() {

    $('#cnameupdate').val();
    $('#addressupdate').val();
    $('#contactnoupdate').val();
    $('#emailidupdate').val();
    $('#websiteupdate').val();
    $('#sr_no').val();
    $.ajax({

         type : 'POST',
        url : 'updateCompanySave1',
        data : "cname=" + $('#cnameupdate').val()
        + "&address=" + $('#addressupdate').val()
        + "&contactno=" + $('#contactnoupdate').val()
        + "&emailid=" + $('#emailidupdate').val()
        + "&website=" + $('#websiteupdate').val()
        + "&sr_no=" + $('#sr_no').val(),
     success: function(data) {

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
        $('#cnameupdate').val("")
            $('#addressupdate').val("")
            $('#contactnoupdate').val("")
            $('#emailidupdate').val("")
            $('#websiteupdate').val("")
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/AddCompany.jsp";
     }
    });
}






var callToolTipUpdate = function(fieldName, status) {

    if (fieldName == "cnameupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Company Name<span>";
        
       
    }else if (fieldName == "addressupdate") {
        var errorMessage = "<span>Please Enter Address<span>";
    }
    else if (fieldName == "contactnoupdate") {
        var errorMessage = "<span>Please Enter Contact No<span>";
    }
       else if (fieldName == "contactnoupdateerror") {
        $("#contactnoupdate").tooltip('destroy');
        fieldName = "contactnoupdate";
        var errorMessage = "<span>Invalid Contact No<span>";
    }
    else if (fieldName == "emailidupdate") {
        var errorMessage = "<span>Please Enter Email ID<span>";
    }

    else if (fieldName == "emailidupdateerror") {
        $("#emailidupdate").tooltip('destroy');
        fieldName = "emailidupdate";
        var errorMessage = "<span>Invalid Email<span>";
         $("#emailid").tooltip('destroy');
    }
    else if (fieldName == "websiteupdate") {
        var errorMessage = "<span>Please Enter Website<span>";
    }
else if (fieldName == "websiteupdateerror") {
        $("#websiteupdate").tooltip('destroy');
        fieldName = "websiteupdate";
        var errorMessage = "<span>Invalid Website<span>";
         $("#website").tooltip('destroy');
    }

if (fieldName == "emailid") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter E<span>";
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




var updateCompanyCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#cnameupdate').val().trim() === '') {
        callToolTipUpdate('cnameupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#addressupdate').val().trim() === '') {
        callToolTipUpdate('addressupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#contactnoupdate').val().trim() === '') {
        callToolTipUpdate('contactnoupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!phonenumber($('#contactnoupdate').val())) {


        if(indexError == 0) {

        }

        indexError = indexError + 1;

    }
    if ($('#emailidupdate').val().trim() === '') {
        callToolTipUpdate('emailidupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

      else if (!validateEmail($('#emailidupdate').val())) {

      //  callToolTip('emailid', 'show');
        if(indexError == 0) {

        }

        indexError = indexError + 1;

    }

    if ($('#websiteupdate').val().trim() === '') {
        callToolTipUpdate('websiteupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

 else if (!website($('#websiteupdate').val())) {

        callToolTip('website', 'show');
        if(indexError == 0) {

        }

        indexError = indexError + 1;

    }

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}



$("#update_comp_btn").click(function() {
//    if(updateCompanyCheck())
//    {
//        updateCompanySave();
//    }
if(!updateCompanyCheck())
    {
        event.preventDefault();

    }else if(updateCompanyCheck())
    {
        updateCompanySave();
    }
}).show();



var CompanyCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#cname').val().trim() === '') {

        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {


  callToolTipCmpny('cname', 'show');
        indexError = 0;
    }

}


////focus out
//$('#cname').on('focusout', function() {
//    var cname = $('#cname').val();
//
//    if (cname.trim() == "") {
//       callToolTipCmpny('cname', 'hide');
//    }
//    else{
//
//         callToolTipCmpny('cname', 'show');
//    }
//});
//
//
//var callToolTipCmpny = function(fieldName1, status1) {
//
//
//    if (fieldName1 == "cname") {
//        //$("#email").tooltip('destroy');
//
//        var errorMessage1 = "<span>Already Exist Company Name<span>";
//    }
//
//    $("#" + fieldName1).tooltip({
//        trigger : 'manual',
//        placement : 'top',
//        title : errorMessage1,
//        animation : true,
//        delay : 1000,
//        html : true
//    });
//
//    if (status1 == "show") {
//
//        $("#" + fieldName1).tooltip('show');
//
//    } else {
//        $("#" + fieldName1).tooltip('hide');
//    }
//}
//
//$('#cname').on('focus', function() {
//    callToolTipCmpny('cname', 'destroy');
//});
function checkCompany(cname)
{



      $.ajax({

        type : 'POST',
        url : 'checkCompany' ,
        data :"cname="+cname
    }).done(function(data) {
//alert("data"+data);
       if(data=="success")
           {
               //CompanyCheck();
                  swal({
                    title:"Exist!",
                    text:"Company Name Already Exist!",
                    type:"success",
                    width: 300


                })

                $('#cname').val(" ");
                $('#cnameupdate').val(" ");
           }
           else
               {

               }
    });



}


function checkContact(cname)
{



      $.ajax({

        type : 'POST',
        url : 'checkContact' ,
        data :"cname="+cname
    }).done(function(data) {

       if(data=="success")
           {
               //CompanyCheck();
                  swal({
                    title:"Exist!",
                    text:"Contact Number Already Exist!",
                    type:"success",
                    width: 300


                })

                $('#contactno').val(" ");
                  $('#contactnoupdate').val(" ");

           }
           else
               {

               }
    });



}

function checkWebsite(cname)
{



      $.ajax({

        type : 'POST',
        url : 'checkWeb' ,
        data :"cname="+cname
    }).done(function(data) {

       if(data=="success")
           {
               //CompanyCheck();
                  swal({
                    title:"Exist!",
                    text:"Website Already Exist!",
                    type:"success",
                    width: 300


                })

                $('#website').val(" ");
                $('#websiteupdate').val(" ");
           }
           else
               {

               }
    });



}


function checkEmail1(email)
{
//alert(email)
      $.ajax({

        type : 'POST',
        url : 'checkEmail' ,
        data :"email="+email
    }).done(function(data) {
//alert(data)
       if(data=="success")
           {
               //CompanyCheck();
                  swal({
                    title:"Exist!",
                    text:"Email ID Already Exist!",
                    type:"success",
                    width: 300


                })

                $('#emailid').val(" ");
                 $('#emailidupdate').val(" ");
           }
           else
               {

               }
    });



}

function validateEmail(email){

    var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    console.log(re.test(email));

    return re.test(email);
}

function phonenumber(mobile)
{
    var phoneno = /^\d{10}$/;
    console.log(phoneno.test(mobile));
    return phoneno.test(mobile);

}

function website(website)
{
   var web = /^(?:(?:https?|ftp):\/\/)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)(?:\.(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)*(?:\.(?:[a-z\u00a1-\uffff]{2,})))(?::\d{2,5})?(?:\/\S*)?$/;
    console.log(web.test(website));
    return web.test(website);

}




 $("#resetbtn").click(function() {

    callToolTip('cname', 'destroy');
     callToolTip('address', 'destroy');
      callToolTip('emailid', 'destroy');
       callToolTip('contactno', 'destroy');
        callToolTip('website', 'destroy');

}).show();