/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl ="getchangeDynamicDetails";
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
                    title: "IP_Address"
                },

                 {
                    title: "File"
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




$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl ="changeDynamicDetails";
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
                    title: "Edit"
                },
                {
                    title: "Delete"
                },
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
                    title: "IP_Address"
                },
                
                 {
                    title: "File"
                },
                {
                    title: "Command"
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



var callToolTip204 = function(fieldName, status) {

    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }else if (fieldName == "pcname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Computer Name<span>";
    }
    else if (fieldName == "myFile") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select File<span>";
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
        callToolTip204('bname', 'show');
    }
    else{
        callToolTip204('bname', 'hide');
    }
});

$('#pcname').on('focusout', function() {
    var usertype = $('#pcname').val();

    if (usertype.trim() == "") {
        callToolTip204('pcname', 'show');
    }
    else{
        callToolTip204('pcname', 'hide');
    }
});

$('#myFile').on('focusout', function() {
    var usertype = $('#myFile').val();

    if (usertype.trim() == "") {
        callToolTip204('myFile', 'show');
    }
    else{
        callToolTip204('myFile', 'hide');
    }
});

$('#bname').on('focus', function() {
    callToolTip204('bname', 'destroy');
});

$('#pcname').on('focus', function() {
    callToolTip204('pcname', 'destroy');
});

$('#myFile').on('focus', function() {
    callToolTip204('myFile', 'destroy');
});

var ChangeDynamicIPCheck = function() {

    //  alert("AddFooterChecvhg ")
    indexError = 0;



    if ($('#bname').val().trim() === '') {
        callToolTip204('bname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if ($('#myFile').val().trim() === '') {
        callToolTip204('myFile', 'show');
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
function addChangeDynamicSave() {

  
    $.ajax({

        type : 'POST',
        url :'addChangeDynamicIP',
           data : "pcname=" + $('#pcname').val()
        +"&bname=" + $('#bname').val()
       +"&filename=" + $('#filename').val()
       
       
    }).done(function(data) {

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
        $('#cname').val("")
        $('#address').val("")
        $('#contactno').val("")
        $('#emailid').val("")
        $('#website').val("")

    });
}




$("#submit-btn").click(function() {

//alert("hiii ")
//    if(addCompanyCheck())
//    {
//        addCompanySave();
//    }
if(!ChangeDynamicIPCheck())
    {
        event.preventDefault();

    }else if(ChangeDynamicIPCheck())
    {
        addChangeDynamicSave();
    }
}).show();


$("#resetbtn").click(function() {

    callToolTip204('bname', 'destroy');
    callToolTip204('pcname', 'destroy');
    callToolTip204('myFile', 'destroy');



}).show();