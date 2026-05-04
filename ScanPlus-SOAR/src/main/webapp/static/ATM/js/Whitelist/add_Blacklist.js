/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

function ValidateHashCode(hash)
{

    if (/^(?=.*[0-9])(?=.*[a-zA-Z])([a-zA-Z0-9]+)$/.test(hash)) {
        return (true)
    }
    return (false)
}


var callToolTip59 = function (fieldName, status) {
    if (fieldName == "branchname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }

    else if (fieldName == "ip") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Host Name<span>";
    }

    else if (fieldName == "type1") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Type<span>";
    }

    else if (fieldName == "application") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Application Path<span>";
    }
    else if (fieldName == "myFile") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select File<span>";
    }


    else if (fieldName == "hash") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Hash (SHA-256)<span>";
    } else if (fieldName == "hash") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Hash (SHA-256)<span>";
    } else if (fieldName == "iperror") {
        //  alert("hgfjhjhjhj")
        $("#hash").tooltip('destroy');
        fieldName = "hash";
        var errorMessage = "<span>Invalid Hash (SHA-256)<span>";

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

$('#branchname').on('focusout', function () {
    var usertype = $('#branchname').val();

    if (usertype.trim() == "") {
        callToolTip59('branchname', 'show');
    }
    else {
        callToolTip59('branchname', 'hide');
    }
});


$('#ip').on('focusout', function () {

    var usertype = $('#ipadd').val();

    if ($('#ipadd').find(":selected").text() == "") {
        callToolTip59('ip', 'hide');
    }
//    else {
//       callToolTip59('ip', 'show');
//    }
});

$('#type1').on('focusout', function () {
    var usertype = $('#type1').val();

    if (usertype.trim() == "") {
        callToolTip59('type1', 'show');
    }
    else {
        callToolTip59('type1', 'hide');
    }
});

$('#application').on('focusout', function () {
    var usertype = $('#application').val();

    if (usertype.trim() == "") {
        callToolTip59('application', 'show');
    }
    else {
        callToolTip59('application', 'hide');
    }
});



$('#hash').on('focusout', function () {
    var usertype = $('#hash').val();
    //alert(usertype)
//    if (usertype.trim() == "") {
//        callToolTip59('hash', 'show');
//    }
//    else if (!ValidateHashCode(usertype)) {
//     //   alert("ghdghdghg ")
//        callToolTip59('iperror', 'show');
//    }
//    else{
//        callToolTip59('hash', 'hide');
//    }
});



$('#branchname').on('focus', function () {
    callToolTip59('branchname', 'destroy');
});

//$('#ipadd').on('focus', function() {
//    callToolTip59('ipadd', 'destroy');
//});
$('#application').on('focus', function () {
    callToolTip59('application', 'destroy');
});

$('#hash').on('focus', function () {
    callToolTip59('hash', 'destroy');
});

var addWhitelistCheck = function () {

//    alert($('#branchname').val())
//     alert($('#ipadd').text())
    indexError = 0;
    if ($('#branchname').val().trim() === '') {
        callToolTip59('branchname', 'show');
        callToolTip59('ip', 'show');
        if (indexError == 0) {
            //$('#lastName').focus();
        }
        indexError = indexError + 1;
    }

//     if ($('#ipadd').find(":selected").text()==="") {
//      
//        callToolTip59('ip', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
    var selectedValues = [];
    $("#ipadd :selected").each(function () {
        selectedValues.push($(this).val());
    });
    if (selectedValues.toString() === '')
    {

        callToolTip59('ip', 'show');
        if (indexError == 0) {
            //$('#lastName').focus();
        }
        indexError = indexError + 1;

    }

    if ($('#type1').val() === "") {

        callToolTip59('type1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if (($('#type1').val() === "appname") && ($('#application').val() === "")) {

        callToolTip59('application', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if (($('#type1').val() === "chooseapp") && ($('#myFile').val() === "")) {

        callToolTip59('myFile', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if (($('#type1').val() === "appname") && ($('#hash').val() === "")) {

        callToolTip59('hash', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }



//    if ($('#hash').val().trim() === '') {
//        callToolTip59('hash', 'show');
//        if (indexError == 0) {
//        //$('#lastName').focus();
//        }
//        indexError = indexError + 1;
//    }else if(!ValidateHashCode($('#hash').val().trim())) {
//        indexError = indexError + 1;
//
//    } 

    if (indexError > 0) {
        return false;

    } else {
        $('#spinner2').show();
        return true;
    }

}



var addWhitelistSave = function () {
    var app = "";
    var serviceUrl = "addnewWhites";

    if ($('#application').val() === "")
    {

        app = $('#application1').val();
    }
    else {

        app = $('#application').val();
    }



    $.ajax({
        type: 'POST',
        url: serviceUrl,
        enctype: 'multipart/form-data',
        data: "hash=" + $('#hash').val()
                + "&branchname=" + $('#branchname').val()

                + "&application=" + app
                + "&ipadd=" + $('#ipadd').val()
                + "&type=" + $('#type').val(),
        success: function (myBooks) {
            // var data=myBooks.splite(',');
            $("#submit_White").show();
            $("#submit_White_load").hide();
            if (myBooks == "insert")
            {
                swal({
                    title: "Insert!",
                    text: "Record Insert Successfully",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

                        window.location.href = base_url + "/Add-Whitelist-Application";
                    }

                })
            }
            else if (myBooks == "duplicate")
            {
                swal({
                    title: "Duplicate!",
                    text: "Duplicate Record",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

                        window.location.href = base_url + "/Add-Whitelist-Application";
                    }

                })
            }
            else
            {

                swal({
                    title: "Fail!",
                    text: "Record Not Inserted",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

                        window.location.href = base_url + "/Add-Whitelist-Application";
                    }

                })

            }

        }
    });
}


function whitelistapplication() {
      
    if (!addWhitelistCheck())
    {
        event.preventDefault();
    } else if (addWhitelistCheck())
    {
        $("#hostName").val($("#ipadd").val());
//        alert($("#hostName").val())
        return true;
//        addWhitelistSave();
    }

}

function multi() {
    $("#ipadd").multiselect({
        buttonWidth: '523px',
        includeSelectAllOption: true


    });
}

$("#resetbtn").click(function () {

    callToolTip59('branchname', 'destroy');
    callToolTip59('ip', 'destroy');
    callToolTip59('type1', 'destroy');
    callToolTip59('application', 'destroy');
    callToolTip59('myFile', 'destroy');
    callToolTip59('hash', 'destroy');

    $('#hash').val("");
    $('#type1').val("");
    $('#application').val("");
    $('#ipadd').val("");
    $('#branchname').val("");
    $("#chooseid").hide();
    $("#appnameid").hide();
    $("#enterhash").hide();



    getIPAWithHostname();

}).show();

