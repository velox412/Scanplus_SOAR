
$(function() {

    $("#dataTable1").DataTable();
  
    var serviceUrl = "footerDetails";
  //  alert(footerDetails);
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'
    })
    .done(
        function(data) {
            // console.log("SHITAL="+data);
            var a = $("#dataTable1").DataTable({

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
                    title: "Sr No"
                },
                {
                    title: "Version Name"
                },
                {
                    title: "Company Name"
                } ,
{
                    title: "Year"
                } ,
{
                    title: "Version"
                },
                {
                    title: "Website Name"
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

var callToolTip006 = function(fieldName, status) {

    if (fieldName == "versionN") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Version Name<span>";
    }else if (fieldName == "company") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Company Name<span>";
    }
    else if (fieldName == "website") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Website Name<span>";
    }
     else if (fieldName == "weberror") {
        $("#website").tooltip('destroy');
        fieldName = "website";
        var errorMessage = "<span>Invalid Website<span>";
         $("#website").tooltip('destroy');
    }
    else if (fieldName == "year") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Year<span>";
    }
    else if (fieldName == "version") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Version<span>";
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
$('#versionN').on('focusout', function() {
    var usertype = $('#versionN').val();

    if (usertype.trim() == "") {
        callToolTip006('versionN', 'show');
    }
    else{
        callToolTip006('versionN', 'hide');
    }
});
$('#company').on('focusout', function() {
    var usertype = $('#company').val();

    if (usertype.trim() == "") {
        callToolTip006('company', 'show');
    }
    else{
        callToolTip006('company', 'hide');
    }
});
$('#website').on('focusout', function() {
    var web = $('#website').val();

    if (web.trim() == "") {
        callToolTip006('website', 'show');
    }
     else if (!website(web)) {

        callToolTip006('weberror', 'show');

    }
    else{
        callToolTip006('website', 'hide');
    }
});

$('#year').on('focusout', function() {
    var usertype = $('#year ').val();

    if (usertype.trim() == "") {
        callToolTip006('year', 'show');
    }
    else{
        callToolTip006('year', 'hide');
    }
});
$('#version').on('focusout', function() {
    var usertype = $('#version').val();

    if (usertype.trim() == "") {
        callToolTip006('version', 'show');
    }
    else{
        callToolTip006('version', 'hide');
    }
});
//---------------------- Update focusout ----------------------

$('#versionNupdate').on('focusout', function() {
    var usertype = $('#versionNupdate').val();

    if (usertype.trim() == "") {
        callToolTip006('versionNupdate', 'show');
    }
    else{
        callToolTip006('versionNupdate', 'hide');
    }
});

$('#companyupdate').on('focusout', function() {
    var usertype = $('#companyupdate').val();

    if (usertype.trim() == "") {
        callToolTip006('companyupdate', 'show');
    }
    else{
        callToolTip006('companyupdate', 'hide');
    }
});
$('#websiteupdate').on('focusout', function() {
    var web = $('#websiteupdate').val();

    if (web.trim() == "") {
        callToolTipUpdate006('websiteupdate', 'show');
    }
    else if (!website(web)) {

        callToolTipUpdate006('websiteupdateerror', 'show');

    }
    else{
        callToolTipUpdate006('websiteupdate', 'hide');
    }
});
$('#yearupdate').on('focusout', function() {
    var usertype = $('#yearupdate').val();

    if (usertype.trim() == "") {
        callToolTip006('yearupdate', 'show');
    }
    else{
        callToolTip006('yearupdate', 'hide');
    }
});
$('#versionupdate').on('focusout', function() {
    var usertype = $('#versionupdate').val();

    if (usertype.trim() == "") {
        callToolTip006('versionupdate', 'show');
    }
    else{
        callToolTip006('versionupdate', 'hide');
    }
});
//------------------- End update focusout----------------

$('#versionN').on('focus', function() {
    callToolTip006('versionN', 'destroy');
});
$('#company').on('focus', function() {
    callToolTip006('company', 'destroy');
});
$('#website').on('focus', function() {
    callToolTip006('website', 'destroy');
});
$('#year').on('focus', function() {
    callToolTip006('year', 'destroy');
});
$('#version').on('focus', function() {
    callToolTip006('version', 'destroy');
});

//----------- Update focus---------------

$('#versionNupdate').on('focus', function() {
    callToolTipUpdate('versionNupdate', 'destroy');
});

$('#companyupdate').on('focus', function() {
    callToolTipUpdate('companyupdate', 'destroy');
});

$('#websiteupdate').on('focus', function() {
    callToolTipUpdate('websiteupdate', 'destroy');
});

$('#yearupdate').on('focus', function() {
    callToolTipUpdate('yearupdate', 'destroy');
});

$('#versionupdate').on('focus', function() {
    callToolTipUpdate('versionupdate', 'destroy');
});

var callToolTipUpdate = function(fieldName, status) {
    if (fieldName == "versionNupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Version Name<span>";
    }else if (fieldName == "companyupdate") {
        var errorMessage = "<span>Please Enter Company Name<span>";
    }
    else if (fieldName == "websiteupdate") {
        var errorMessage = "<span>Please Enter Website Name<span>";
    }
    else if (fieldName == "yearupdate") {
        var errorMessage = "<span>Please Enter Year<span>";
    }else if (fieldName == "versionupdate") {
        var errorMessage = "<span>Please Enter Version<span>";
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

var addFooterCheck = function() {

     // alert("AddFooterChecvhg ")
    indexError = 0;

    if ($('#versionN').val().trim() === '') {
        callToolTip006('versionN', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   

    if ($('#company').val().trim() === '') {
        callToolTip006('company', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
 

   if ($('#website').val().trim() === '') {
        callToolTip006('website', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

     else if (!website($('#website').val())) {

        callToolTip006('website', 'show');
        if(indexError == 0) {

        }

        indexError = indexError + 1;

    }

    if ($('#year').val().trim() === '') {
        callToolTip006('year', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
 

    if ($('#version').val().trim() === '') {
        callToolTip006('version', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
    //  alert("indexError "+indexError)

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}



var addFooterSave = function() {
      //alert("addFooter")
    var serviceUrl ="addFooter";

     //alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "versionN=" + $('#versionN').val()
        + "&company=" + $('#company').val()
        + "&website=" + $('#website').val()
        + "&year=" + $('#year').val()
        + "&version=" + $('#version').val()

    }).done(function(msg){
      
        });
}

$("#submit-btn").click(function() {
    if(!addFooterCheck())
    {
        event.preventDefault();
    }
    else if(addFooterCheck())
    {
        addFooterSave();
    }
}).show();




function updateFooterDetails() {

    $.ajax({
        type : 'POST',
        url : 'updateFooterr'
    }).done(function(data) {

        if(data==null){

            $('#error').val("Data is not fount");

        }else{

            var userData=data.split(",");
                      
            $('#versionNupdate').val(userData[0]);
            $('#companyupdate').val(userData[1]);
            $('#yearupdate').val(userData[2]);
            $('#versionupdate').val(userData[3]);
            $('#websiteupdate').val(userData[4]);

            $("#modelFooter").modal("show");
        }
    // }
    });

}


$("#update_footer_btn").click(function() {
    if(!updateFooterCheck())
    {
        event.preventDefault();
    }else if(updateFooterCheck())
    {
        updateFooterSave111();
    }
}).show();

var updateFooterCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#versionNupdate').val().trim() === '') {
        callToolTipUpdate('versionNupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#companyupdate').val().trim() === '') {
        callToolTipUpdate('companyupdate', 'show');
        if (indexError == 0) {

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

    if ($('#yearupdate').val().trim() === '') {
        callToolTipUpdate('yearupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#versionupdate').val().trim() === '') {
        callToolTipUpdate('versionupdate', 'show');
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


function updateFooterSave111() {

    $('#versionNupdate').val();
    $('#companyupdate').val();
    $('#websiteupdate').val();
    $('#yearupdate').val();
    $('#versionupdate').val();
   // $('#sr_no').val();

    $.ajax({

        type : 'POST',
        url : 'updateFooterSave',
        data : "versionNupdate=" + $('#versionNupdate').val()
        + "&companyupdate=" + $('#companyupdate').val()
        + "&websiteupdate=" + $('#websiteupdate').val()
        + "&yearupdate=" + $('#yearupdate').val()
        + "&versionupdate=" + $('#versionupdate').val(),
      //  + "&sr_no=" + $('#sr_no').val(),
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
            $('#versionNupdate').val("")
            $('#companyupdate').val("")
            $('#websiteupdate').val("")
            $('#yearupdate').val("")
            $('#versionupdate').val("")
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/superadmin/AddFooter.jsp";
        }
    })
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

           }
           else
               {

               }
    });



}

function website(mobile)
{
   var web = /^(?:(?:https?|ftp):\/\/)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)(?:\.(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)*(?:\.(?:[a-z\u00a1-\uffff]{2,})))(?::\d{2,5})?(?:\/\S*)?$/;
    console.log(web.test(mobile));
    return web.test(mobile);

}
$("#resetbtn").click(function() {

    callToolTip006('versionN', 'destroy');
    callToolTip006('company', 'destroy');
    callToolTip006('website', 'destroy');
    callToolTip006('year', 'destroy');
    callToolTip006('version', 'destroy');

}).show();
