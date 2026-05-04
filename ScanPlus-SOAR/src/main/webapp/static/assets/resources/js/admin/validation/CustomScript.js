/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl ="getCustomScript";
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
                    title: "PC Name"
                },
                {
                    title: "Commands"
                },
                 {
                    title: "Date"
                },

                 {
                    title: "Time"
                },
                {
                    title: "Change Date"
                },
                 {
                    title: "Change Time"
                },
                  {
                    title: "Script Status"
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







var callToolTip221 = function(fieldName, status) {

    if (fieldName == "branch_name") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }else if (fieldName == "computer") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Computer Name<span>";
    }
    else if (fieldName == "policy") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Policy<span>";
    }

    else if (fieldName == "pname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Policy Name<span>";
    }

    else if (fieldName == "commands") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Commands<span>";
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

$('#branch_name').on('focusout', function() {
    var usertype = $('#branch_name').val();

    if (usertype.trim() == "") {
        callToolTip222('branch_name', 'show');
    }
    else{
        callToolTip222('branch_name', 'hide');
    }
});

$('#computer').on('focusout', function() {
    var usertype = $('#computer').val();

    if (usertype.trim() == "") {
        callToolTip222('computer', 'show');
    }
    else{
        callToolTip222('computer', 'hide');
    }
});


$('#policy').on('focusout', function() {
    var usertype = $('#policy').val();

    if (usertype.trim() == "") {
        callToolTip222('policy', 'show');
    }
    else{
        callToolTip222('policy', 'hide');
    }
});


$('#pname').on('focusout', function() {
    var usertype = $('#pname').val();

    if (usertype.trim() == "") {
        callToolTip222('pname', 'show');
    }
    else{
        callToolTip222('pname', 'hide');
    }
});

$('#commands').on('focusout', function() {
    var usertype = $('#commands').val();

    if (usertype.trim() == "") {
        callToolTip222('commands', 'show');
    }
    else{
        callToolTip222('commands', 'hide');
    }
});


$('#branch_name').on('focus', function() {
    callToolTip222('branch_name', 'destroy');
});

$('#computer').on('focus', function() {
    callToolTip222('computer', 'destroy');
});

$('#policy').on('focus', function() {
    callToolTip222('policy', 'destroy');
});

$('#pname').on('focus', function() {
    callToolTip222('pname', 'destroy');
});

$('#commands').on('focus', function() {
    callToolTip222('commands', 'destroy');
});



var PasswordResetCheck = function() {

    //  alert("AddFooterChecvhg ")
    indexError = 0;

    if ($('#branch_name').val().trim() === '') {
        callToolTip222('branch_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    var  branchchks = document.getElementsByName('computer');

    if(branchchks.length<0)
    {


        callToolTip1('computer', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }




    if ($('#branch_name').val().trim() === '') {
        callToolTip222('branch_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if ($('#policy').val().trim() === '') {
        callToolTip222('policy', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#pname').val().trim() === '') {
        callToolTip222('pname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if ($('#commands').val().trim() === '') {
        callToolTip222('commands', 'show');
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

function addPasswordResetSave22() {

    var serviceUrl ="CustomScript";

    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "branch_name=" + $('#branch_name').val()
        +"&computer=" + $('#computer').val()
        +"&policy=" + $('#policy').val()
        +"&pname=" + $('#pname').val()
        +"&commands=" + $('#commands').val()
    }).done(function(data) {
            alert(data)
        var l = window.location;
        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
        window.location.href =base_url+"/admin/Parameters/CustomScript.jsp";

    })
}

$("#submit-btn").click(function() {

    //
    //
    //    if(!PasswordResetCheck())
    //    {
    //        event.preventDefault();
    //    }else  if(PasswordResetCheck())
    //    {
    addPasswordResetSave22();
//  }

}).show();






$("#resetbtn").click(function() {

    callToolTip222('branch_name', 'destroy');
    callToolTip222('computer', 'destroy');
    callToolTip222('policy', 'destroy');
    callToolTip222('pname', 'destroy');
    callToolTip222('commands', 'destroy');


}).show();