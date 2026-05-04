$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "deviceOwnerListing";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
            //console.log("SHITAL="+data);
            var a = $("#dataTable1").DataTable({

                lengthChange : !1,
                "processing" : true,
                // "dom": 'rt',
                "pageLength" : 5,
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
                    title: "Company Name"
                },
                {
                    title: "Branch Name"
                },
                {
                    title: "Device Type"
                },
                {
                    title: "Owner Name"
                },
                {
                    title: "Email ID"
                },
                {
                    title: "Mobile NO."
                },
                {
                    title: "Other Contact No."
                },
                {
                    title: "Escalator-1 Name"
                },
                {
                    title: "Escalator-1 Email ID"
                },
                {
                    title: "Escalator-1 Mobile NO."
                },
                {
                    title: "Escalator-1 Other Contact No."
                },
                {
                    title: "Escalator-2 Name"
                },
                {
                    title: "Escalator-2 Email ID"
                },
                {
                    title: "Escalator-2 Mobile NO."
                },
                {
                    title: "Escalator-2 Other Contact No."
                }

                ],

                "oLanguage" : { // the caption next to the search box
                    "sSearch" : "Search:"
                },
                buttons : [ "copy","excel", "pdf", "colvis" ]
            });

            a.buttons().container().appendTo(
                "#datatable-buttons_wrapper .col-md-6:eq(0)")



        });
    $('#dataTable1').dataTable().fnDestroy();
});


var callToolTipx = function(fieldName, status) {

  
    if (fieldName == "cname") {

        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Company Name</span>";
       
            
    }else if (fieldName == "bname1") {
        var errorMessage = "<span>Please Select Branch Name</span>";
    }
    else if (fieldName == "device_type") {
        var errorMessage = "<span>Please Select Device Type</span>";
    }
    else if (fieldName == "name1"){

        var errorMessage = "<span>Please Enter Device Owner Name</span>";
    }
    else if (fieldName == "name2"){

        var errorMessage = "<span>Please Enter Escalator1</span>";
        
    }
    //     else if (fieldName =="name3"){
    //
    //      var errorMessage = "<span>Please Enter Name</span>";
    //    }
    else if (fieldName == "email1") {
        var errorMessage = "<span>Please Enter Email</span>";
    }
    else if (fieldName == "emailerror") {
        $("#email1").tooltip('destroy');
        fieldName = "email1";
        var errorMessage = "<span>Invalid Email<span>";
    }
    else if (fieldName == "email2"){
        var errorMessage = "<span>Please Enter Email</span>";
    }
    else if (fieldName == "emailerror2") {
        $("#email2").tooltip('destroy');
        fieldName = "email2";
        var errorMessage = "<span>Invalid Email<span>";
    }
    //    else if (fieldName =="email3"){
    //        var errorMessage = "<span>Please Enter Email3</span>";
    //    }
    else if (fieldName =="mobile11"){
        var errorMessage = "<span>Please Enter Mobile No</span>";
    }else if (fieldName == "contacterror") {
        $("#mobile11").tooltip('destroy');
        fieldName = "mobile11";
        var errorMessage = "<span>Invalid Contact No<span>";
    }
    else if (fieldName =="mobile2"){
        var errorMessage = "<span>Please Enter Mobile No</span>";
    }else if (fieldName == "contacterror2") {
        $("#mobile2").tooltip('destroy');
        fieldName = "mobile2";
        var errorMessage = "<span>Invalid Contact No<span>";
    }
    //     else if (fieldName =="mobile3"){
    //        var errorMessage = "<span>Please Enter Mobile No</span>";
    //    }
    //
    //     else if (fieldName =="phone1"){
    //        var errorMessage = "<span>Please Enter Phone</span>";
    //    }
    //     else if (fieldName =="phone2"){
    //        var errorMessage = "<span>Please Enter Phone</span>";
    //    }
    //     else if (fieldName =="phone3"){
    //        var errorMessage = "<span>Please Enter Phone</span>";
    //    }
    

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
    var usertype = $('#cname').val();

    if (usertype.trim() == "") {
        callToolTipx('cname', 'show');
    }
    else{
        callToolTipx('cname', 'hide');
    }
});
$('#bname1').on('focusout', function() {
    var usertype = $('#bname1').val();

    if (usertype.trim() == "") {
        callToolTipx('bname1', 'show');
    }
    else{
        callToolTipx('bname1', 'hide');
    }
});
$('#device_type').on('focusout', function() {
    var usertype = $('#device_type').val();

    if (usertype.trim() == "") {
        callToolTipx('device_type', 'show');
    }
    else{
        callToolTipx('device_type', 'hide');
    }
});
$('#name1').on('focusout', function() {
    var usertype = $('#name1').val();
    //alert("dshbvfsdjv")
    if (usertype.trim() == "") {
        callToolTipx('name1', 'show');
    }
    else{
        callToolTipx('name1', 'hide');
    }
});
$('#name2').on('focusout', function() {
    var usertype = $('#name2').val();
 
    if (usertype.trim() == "") {
        callToolTipx('name2', 'show');
    }
    
  
    else{
        callToolTipx('name2', 'hide');
    }
});
//$('#name3').on('focusout', function() {
//    var usertype = $('#name3').val();
//
//    if (usertype.trim() == "") {
//        callToolTipx('name3', 'show');
//    }
//    else{
//        callToolTipx('name3', 'hide');
//    }
//});
$('#email1').on('focusout', function() {
    var usertype = $('#email1').val();


    if (usertype.trim() == "") {
        callToolTipx('email1', 'show');
    }
    else if (!validateEmail(usertype)) {
        callToolTipx('emailerror', 'show');
    }
    else{
        callToolTipx('email1', 'hide');
    }
});
$('#email2').on('focusout', function() {
    var usertype = $('#email2').val();

    if (usertype.trim() == "") {
        callToolTipx('email2', 'show');
    } else if (!validateEmail(usertype)) {
        callToolTipx('emailerror2', 'show');
    }
    else{
        callToolTipx('email2', 'hide');
    }
});
//$('#email3').on('focusout', function() {
//    var usertype = $('#email3').val();
//
//    if (usertype.trim() == "") {
//        callToolTipx('email3', 'show');
//    }
//    else{
//        callToolTipx('email3', 'hide');
//    }
//});
$('#mobile11').on('focusout', function() {
    var usertype = $('#mobile11').val();

    if (usertype.trim() == "") {
        callToolTipx('mobile11', 'show');
    }else if (!phonenumber(usertype)) {

        callToolTipx('contacterror', 'show');

    }
    else{
        callToolTipx('mobile11', 'hide');
    }
});
$('#mobile2').on('focusout', function() {
    var usertype = $('#mobile2').val();

    if (usertype.trim() == "") {
        callToolTipx('mobile2', 'show');
    }else if (!phonenumber(usertype)) {

        callToolTipx('contacterror2', 'show');

    }
    else{
        callToolTipx('mobile2', 'hide');
    }
});
//$('#mobile3').on('focusout', function() {
//    var usertype = $('#mobile3').val();
//
//    if (usertype.trim() == "") {
//        callToolTipx('mobile3', 'show');
//    }
//    else{
//        callToolTipx('mobile3', 'hide');
//    }
//});
//$('#phone1').on('focusout', function() {
//    var usertype = $('#phone1').val();
//
//    if (usertype.trim() == "") {
//        callToolTipx('phone1', 'show');
//    }
//    else{
//        callToolTipx('phone1', 'hide');
//    }
//});
//$('#phone2').on('focusout', function() {
//    var usertype = $('#phone2').val();
//
//    if (usertype.trim() == "") {
//        callToolTipx('phone2', 'show');
//    }
//    else{
//        callToolTipx('phone2', 'hide');
//    }
//});
//$('#phone3').on('focusout', function() {
//    var usertype = $('#phone3').val();
//
//    if (usertype.trim() == "") {
//        callToolTipx('phone3', 'show');
//    }
//    else{
//        callToolTipx('phone3', 'hide');
//    }
//});








$('#cname').on('focus', function() {
    callToolTipx('cname', 'destroy');
});
$('#bname1').on('focus', function() {
    callToolTipx('address', 'destroy');
});
$('#device_type').on('focus', function() {
    callToolTipx('contactno', 'destroy');
});
$('#name1').on('focus', function() {
    callToolTipx('name1', 'destroy');
});
$('#name2').on('focus', function() {
    callToolTipx('name2', 'destroy');
});
//$('#name3').on('focus', function() {
//    callToolTipx('name3', 'destroy');
//});
$('#email1').on('focus', function() {
    callToolTipx('email1', 'destroy');
});
$('#email2').on('focus', function() {
    callToolTipx('email2', 'destroy');
});
//$('#email3').on('focus', function() {
//    callToolTipx('email3', 'destroy');
//});
$('#mobile11').on('focus', function() {
    callToolTipx('mobile11', 'destroy');
});
$('#mobile2').on('focus', function() {
    callToolTipx('mobile2', 'destroy');
});
//$('#mobile3').on('focus', function() {
//    callToolTipx('mobile3', 'destroy');
//});
//$('#phone1').on('focus', function() {
//    callToolTipx('phone1', 'destroy');
//});
//$('#phone2').on('focus', function() {
//    callToolTipx('phone2', 'destroy');
//});
//$('#phone3').on('focus', function() {
//    callToolTipx('phone3', 'destroy');
//});

function checkEmail(email1)
{

    $.ajax({

        type : 'POST',
        url : 'checkEmail' ,
        data :"email1="+email1
    }).done(function(data) {

        if(data=="success")
        {
            //CompanyCheck();
            swal({
                title:"Exist!",
                text:"Email ID Already Exist!",
                type:"success",
                width: 300


            })

            $('#email1').val(" ");

        }
        else
        {

    }
    });



}


function validateEmail(usertype){

    var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    console.log(re.test(usertype));

    return re.test(usertype);
}

var adddeviceCheck = function() {
    //alert("on check")
    //console.log(emailExistCheck());
    indexError = 0;
    //alert($('#cname').val().trim())


    if ($('#cname').val().trim() === '') {
        callToolTipx('cname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
  

    //  alert($('#bname1').val())
//    if ($('#bname1').val() === '') {
//        callToolTipx('bname1', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//    else {
//
//        indexError = 0;
//    }
  var  bname1 = document.getElementsByName('bname1');
    if(bname1.length<0)
    {


        callToolTipx('bname1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
  
    if ($('#device_type').val().trim() === '') {
        callToolTipx('device_type', 'show');
        if (indexError == 0) {
    
        }
        indexError = indexError + 1;
    }
   
    //alert($('#name1').val())
    if ($('#name1').val().trim() === '') {
        callToolTipx('name1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    if ($('#name2').val().trim() === '') {
        callToolTipx('name2', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
  
    //if ($('#name3').val().trim() === '') {
    //        callToolTipx('name3', 'show');
    //        if (indexError == 0) {
    //
    //        }
    //        indexError = indexError + 1;
    //    }
    //    else {
    //
    //        indexError = 0;
    //    }

    if ($('#email1').val().trim() === '') {
        callToolTipx('email1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!validateEmail($('#email1').val())) {
        callToolTipx('emailerror', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
    if ($('#email2').val().trim() === '') {
        callToolTipx('email2', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   else if (!validateEmail($('#email2').val())) {
        callToolTipx('emailerror2', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
    //if ($('#email3').val().trim() === '') {
    //        callToolTipx('email3', 'show');
    //        if (indexError == 0) {
    //
    //        }
    //        indexError = indexError + 1;
    //    }
    //    else {
    //
    //        indexError = 0;
    //    }

    if ($('#mobile11').val().trim() === '') {
        callToolTipx('mobile11', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }else if (!phonenumber($('#mobile11').val())) {
        callToolTipx('contacterror', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

  
    if ($('#mobile2').val().trim() === '') {
        callToolTipx('mobile2', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (!phonenumber($('#mobile2').val())) {
        callToolTipx('contacterror2', 'show');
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

var adddeviceSavee = function() {

    var serviceUrl ="addDeviceOwner";

    //alert("SHITAL="+serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "cname=" + $('#cname').val()
        + "&bname1=" + $('#bname1').val()
        + "&device_type=" + $('#device_type').val()
        + "&name1=" + $('#name1').val()
        + "&name2=" + $('#name2').val()
        + "&name3=" + $('#name3').val()
        + "&email1=" + $('#email1').val()
        + "&email2=" + $('#email2').val()
        + "&email3=" + $('#email3').val()
        + "&phone1=" + $('#phone1').val()
        + "&phone2=" + $('#phone2').val()
        + "&phone3=" + $('#phone3').val()
        + "&mobile11=" + $('#mobile11').val()
        + "&mobile2=" + $('#mobile2').val()
        + "&mobile3=" + $('#mobile3').val()
    }).done(function(data) {

        if(data=="success"){
            swal({
                    title:"successfull!",
                    text:"Record Inserted!",
                    type:"success",
                    width:350,
                    height:200,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/AddDeviceOwner_1.jsp";
                    }
                })
            }
            else if(data=="exist"){

	swal({
                title: "Duplicate!",
                text: "Data Already Exits !",
                type: "warning",
                width: 350,
                height: 200,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/AddDeviceOwner_1.jsp";
                }
            })



                }
                else{

                swal({
                    title:"Unsuccessfull!",
                    text:"Record not updated!",
                    type:"error",
                    width:350,
                    height:200,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/AddDeviceOwner_1.jsp";
                    }
                })  
            }

        
        
        
    //   alert(serviceUrl)
    // alert(msg)
    //        if (msg.status === 'success') {
    //
    //            window.location.href ="addCompany";
    //        } else {
    //    //   alert("Check Again");
    //    //window.location.href = getBaseURL() + "register/show";
    //    }
    });
}

$("#submit-btn").click(function() {
    //alert("on submit");
    if(!adddeviceCheck())
    {
        event.preventDefault();

    }else if(adddeviceCheck())
    {
        adddeviceSavee();
    }
    
}).show();

function deleteData_branch(srno){
    //alert(srno);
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

        var serviceUrl="delete_DeviceOwner";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                

            }
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/AddDeviceOwner_1.jsp";
        });
    })
}


function update_branch(id) {


    callToolTipx('cname', 'destroy');

    callToolTipx('bname1', 'destroy');

    callToolTipx('device_type', 'destroy');

    callToolTipx('name1', 'destroy');

    callToolTipx('name2', 'destroy');

    callToolTipx('email1', 'destroy');

    callToolTipx('email2', 'destroy');

    callToolTipx('mobile11', 'destroy');

    callToolTipx('mobile2', 'destroy');
    //alert(id)
    $.ajax({
        type : 'POST',
        url : 'updateDeviceOwnerRow',
        data :'id='+id
    }).done(function(data) {
        //  alert(data)
        if(data==null){

            $('#error').val("Data not found");

        }else{
            var userData=data.split("`");
            $('#cnameUpdate').val(userData[0]);
            $('#bnameUpdate').val(userData[1]);
            $('#deviceUpdate').val(userData[2]);
            $('#name1Update').val(userData[3]);
            $('#email1Update').val(userData[4]);
            $('#mobile11Update').val(userData[5]);
            $('#phone1Update').val(userData[6]);
            $('#name2Update').val(userData[7]);
            $('#email2Update').val(userData[8]);
            $('#mobile2Update').val(userData[9]);
            $('#phone2Update').val(userData[10]);
            $('#name3Update').val(userData[11]);
            $('#email3Update').val(userData[12]);
            $('#mobile3Update').val(userData[13]);
            $('#phone3Update').val(userData[14]);
            $('#sr_no').val(userData[15]);
            $("#modelPCINGROUP").modal("show");
        }


    });

}



var callToolTipx2 = function(fieldName, status) {

  
    if (fieldName == "cnameUpdate") {

        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Company Name</span>";
       
            
    }else if (fieldName == "bname1Update") {
        var errorMessage = "<span>Please Select Branch Name</span>";
    }
    else if (fieldName == "device_typeUpdate") {
        var errorMessage = "<span>Please Select Device Type</span>";
    }
    else if (fieldName == "name1Update"){

        var errorMessage = "<span>Please Enter Device Owner Name</span>";
    }
    else if (fieldName == "name2Update"){

        var errorMessage = "<span>Please Enter Escalator1</span>";
        
    }
    //     else if (fieldName =="name3"){
    //
    //      var errorMessage = "<span>Please Enter Name</span>";
    //    }
    else if (fieldName == "email1Update") {
        var errorMessage = "<span>Please Enter Email</span>";
    }else if (fieldName == "emailerror") {
        $("#email1Update").tooltip('destroy');
        fieldName = "email1Update";
        var errorMessage = "<span>Invalid Email<span>";
    }
    else if (fieldName == "email2Update"){
        var errorMessage = "<span>Please Enter Email</span>";
    }else if (fieldName == "emailerror2") {
        $("#email2Update").tooltip('destroy');
        fieldName = "email2Update";
        var errorMessage = "<span>Invalid Email<span>";
    }
    //    else if (fieldName =="email3"){
    //        var errorMessage = "<span>Please Enter Email3</span>";
    //    }
    else if (fieldName =="mobile11Update"){
        var errorMessage = "<span>Please Enter Mobile No</span>";
    }else if (fieldName == "contacterror") {
        $("#mobile11Update").tooltip('destroy');
        fieldName = "mobile11Update";
        var errorMessage = "<span>Invalid Contact No<span>";
    }
    else if (fieldName =="mobile2Update"){
        var errorMessage = "<span>Please Enter Mobile No</span>";
    }else if (fieldName == "contacterror2") {
        $("#mobile2Update").tooltip('destroy');
        fieldName = "mobile2Update";
        var errorMessage = "<span>Invalid Contact No<span>";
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
$('#cnameUpdate').on('focusout', function() {
    var usertype = $('#cnameUpdate').val();

    if (usertype.trim() == "") {
        callToolTipx2('cnameUpdate', 'show');
    }
    else{
        callToolTipx2('cnameUpdate', 'hide');
    }
});
$('#bname1Update').on('focusout', function() {
    var usertype = $('#bname1Update').val();

    if (usertype.trim() == "") {
        callToolTipx2('bname1Update', 'show');
    }
    else{
        callToolTipx2('bname1Update', 'hide');
    }
});
$('#device_typeUpdate').on('focusout', function() {
    var usertype = $('#device_typeUpdate').val();

    if (usertype.trim() == "") {
        callToolTipx2('device_typeUpdate', 'show');
    }
    else{
        callToolTipx2('device_typeUpdate', 'hide');
    }
});
$('#name1Update').on('focusout', function() {
    var usertype = $('#name1Update').val();
    //alert("dshbvfsdjv")
    if (usertype.trim() == "") {
        callToolTipx2('name1Update', 'show');
    }
    else{
        callToolTipx2('name1Update', 'hide');
    }
});
$('#name2Update').on('focusout', function() {
    var usertype = $('#name2Update').val();
 
    if (usertype.trim() == "") {
        callToolTipx2('name2Update', 'show');
    }
    
  
    else{
        callToolTipx2('name2Update', 'hide');
    }
});

$('#email1Update').on('focusout', function() {
    var usertype = $('#email1Update').val();

    if (usertype.trim() == "") {
        callToolTipx2('email1Update', 'show');
    }
     else if (!validateEmail(usertype)) {

        callToolTipx2('emailerror', 'show');

    }
    else{
        callToolTipx2('email1Update', 'hide');
    }
});
$('#email2Update').on('focusout', function() {
    var usertype = $('#email2Update').val();

    if (usertype.trim() == "") {
        callToolTipx2('email2Update', 'show');
    }
     else if (!validateEmail(usertype)) {

        callToolTipx2('emailerror2', 'show');

    }
    else{
        callToolTipx2('email2Update', 'hide');
    }
});

$('#mobile11Update').on('focusout', function() {
    var usertype = $('#mobile11Update').val();

    if (usertype.trim() == "") {
        callToolTipx2('mobile11Update', 'show');
    }else if (!phonenumber(usertype)) {

        callToolTipx2('contacterror', 'show');

    }
    else{
        callToolTipx2('mobile11Update', 'hide');
    }
});
$('#mobile2Update').on('focusout', function() {
    var usertype = $('#mobile2Update').val();

    if (usertype.trim() == "") {
        callToolTipx2('mobile2Update', 'show');
    }else if (!phonenumber(usertype)) {

        callToolTipx2('contacterror2', 'show');

    }
    else{
        callToolTipx2('mobile2Update', 'hide');
    }
});



$('#cnameUpdate').on('focus', function() {
    callToolTipx2('cnameUpdate', 'destroy');
});
$('#bname1Update').on('focus', function() {
    callToolTipx2('bname1Update', 'destroy');
});
$('#device_typeUpdate').on('focus', function() {
    callToolTipx2('device_typeUpdate', 'destroy');
});
$('#name1Update').on('focus', function() {
    callToolTipx2('name1Update', 'destroy');
});
$('#name2Update').on('focus', function() {
    callToolTipx2('name2Update', 'destroy');
});
//$('#name3').on('focus', function() {
//    callToolTipx('name3', 'destroy');
//});
$('#email1Update').on('focus', function() {
    callToolTipx2('email1Update', 'destroy');
});
$('#email2Update').on('focus', function() {
    callToolTipx2('email2Update', 'destroy');
});
//$('#email3').on('focus', function() {
//    callToolTipx('email3', 'destroy');
//});
$('#mobile11Update').on('focus', function() {
    callToolTipx2('mobile11Update', 'destroy');
});
$('#mobile2Update').on('focus', function() {
    callToolTipx2('mobile2Update', 'destroy');
});


var updatedeviceownerCheck = function() {
    // alert("on check")
    //console.log(emailExistCheck());
    indexError = 0;
    
  
    if ($('#name1Update').val() === '') {
        callToolTipx2('name1Update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    if ($('#name2Update').val() === '') {
        callToolTipx2('name2Update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
   

    if ($('#email1Update').val() === '') {
        callToolTipx2('email1Update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }else if (!validateEmail($('#email1Update').val())) {
        callToolTipx2('emailerror', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
    if ($('#email2Update').val() === '') {
        callToolTipx2('email2Update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }else if (!validateEmail($('#email2Update').val())) {
        callToolTipx2('emailerror2', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    //if ($('#email3').val().trim() === '') {
    //        callToolTipx('email3', 'show');
    //        if (indexError == 0) {
    //
    //        }
    //        indexError = indexError + 1;
    //    }
    //    else {
    //
    //        indexError = 0;
    //    }

    if ($('#mobile11Update').val() === '') {
        callToolTipx2('mobile11Update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }else if (!phonenumber($('#mobile11Update').val())) {
        callToolTipx2('contacterror', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
  
    if ($('#mobile2Update').val() === '') {
        callToolTipx2('mobile2Update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }else if (!phonenumber($('#mobile2Update').val())) {
        callToolTipx2('contacterror2', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
  //  alert(indexError)
    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}



$("#update_deviceOwner_btn").click(function() {

    if(!updatedeviceownerCheck())
    {
        event.preventDefault();

    }else if(updatedeviceownerCheck())
    {
        updateDeviceOwnerSave();
    }

}).show();



function updateDeviceOwnerSave() {
    //alert(
    //         "&phone1Update=" + $('#phone1Update').val()
    //        )
    $.ajax({

        type : 'POST',
        url : 'afterUpdateDeviceOwner',
        data : "name1Update=" + $('#name1Update').val()
        + "&email1Update=" + $('#email1Update').val()
        +"&mobile11Update=" + $('#mobile11Update').val()
        + "&phone1Update=" + $('#phone1Update').val()
        + "&name2Update=" + $('#name2Update').val()
        +"&email2Update=" + $('#email2Update').val()
        + "&mobile2Update=" + $('#mobile2Update').val()
        + "&phone2Update=" + $('#phone2Update').val()
        +"&name3Update=" + $('#name3Update').val()
        + "&email3Update=" + $('#email3Update').val()
        + "&mobile3Update=" + $('#mobile3Update').val()
        +"&phone3Update=" + $('#phone3Update').val()
        + "&sr_no=" + $('#sr_no').val(),
        success: function(data) {

            if(data=="success"){
            swal({
                    title:"successfull!",
                    text:"Record Inserted!",
                    type:"success",
                    width:350,
                    height:200,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/AddDeviceOwner_1.jsp";
                    }
                })
            }
            else if(data=="exist"){

	swal({
                title: "Duplicate!",
                text: "Data Already Exits !",
                type: "warning",
                width: 350,
                height: 200,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/AddDeviceOwner_1.jsp";
                }
            })



                }
                else{

                swal({
                    title:"Unsuccessfull!",
                    text:"Record not updated!",
                    type:"error",
                    width:350,
                    height:200,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/AddDeviceOwner_1.jsp";
                    }
                })  
            }
            $('#cnameUpdate').val("");
            $('#bnameUpdate').val("");
            $('#deviceUpdate').val("");
            $('#name1Update').val("");
            $('#email1Update').val("");
            $('#mobile11Update').val("");
            $('#phone1Update').val("");
            $('#name2Update').val("");
            $('#email2Update').val("");
            $('#mobile2Update').val("");
            $('#phone2Update').val("");
            $('#name3Update').val("");
            $('#email3Update').val("");
            $('#mobile3Update').val("");
            $('#phone3Update').val("");

            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/AddDeviceOwner_1.jsp";

        }
    })
}



$("#resetbtn").click(function() {
 
    callToolTipx('cname', 'destroy');

    callToolTipx('bname1', 'destroy');

    callToolTipx('device_type', 'destroy');

    callToolTipx('name1', 'destroy');

    callToolTipx('name2', 'destroy');

    callToolTipx('email1', 'destroy');

    callToolTipx('email2', 'destroy');

    callToolTipx('mobile11', 'destroy');

    callToolTipx('mobile2', 'destroy');


}).show();




//function validateEmail(email){
//
//    var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
//    console.log(re.test(email));
//
//    return re.test(email);
//}

function phonenumber(mobile)
{
    var phoneno = /^\d{10}$/;
    console.log(phoneno.test(mobile));
    return phoneno.test(mobile);

}