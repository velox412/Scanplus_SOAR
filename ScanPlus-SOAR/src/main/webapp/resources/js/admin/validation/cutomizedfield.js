
$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl ="getCustomizedFieldData";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
         //   alert(data )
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
    brach_name();
    getPcName();
});

$(function() {
    $.ajax({
        url: 'getFieldValuesDropDown',
        type: 'POST'

    }).done(function(data) {

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;

        var html = "<select id='fieldNm' class='form-control' data-toogle='tooltip' name='fieldName' multiple='multiple'>";

        for (var i = 0; i < length; i++)
        {

            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }
        document.getElementById("fieldNm").innerHTML = html;
        multicust();
    });
})

var callToolTip1234 = function(fieldName, status) {
    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Branch Name<span>";
    }
    if (fieldName == "pcname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Computer Name<span>";
    }
    if (fieldName == "fieldNm") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Field Name<span>";
    }
    if (fieldName == "fieldValue") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Field Value<span>";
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
$('#fieldNm').on('focusout', function() {
    var usertype = $('#fieldNm').val();

    if (usertype.trim() == "") {
        callToolTip1234('fieldNm', 'show');
    }
    else {
        callToolTip1234('fieldNm', 'hide');
    }
});
$('#bname').on('focusout', function() {
    var usertype = $('#bname').val();

    if (usertype.trim() == "") {
        callToolTip1234('bname', 'show');
    }
    else {
        callToolTip1234('bname', 'hide');
    }
});
$('#pcname').on('focusout', function() {
    var usertype = $('#pcname').val();

    if (usertype.trim() == "") {
        callToolTip1234('pcname', 'show');
    }
    else {
        callToolTip1234('pcname', 'hide');
    }
});
$('#fieldValue').on('focusout', function() {
    var usertype = $('#fieldValue').val();

    if (usertype.trim() == "") {
        callToolTip1234('fieldValue', 'show');
    }
    else {
        callToolTip1234('fieldValue', 'hide');
    }
});



$('#bname').on('focus', function() {
    callToolTip1234('bname', 'destroy');
});
$('#pcname').on('focus', function() {
    callToolTip1234('pcname', 'destroy');
});
$('#fieldNm').on('focus', function() {
    callToolTip1234('fieldNm', 'destroy');
});
$('#fieldValue').on('focus', function() {
    callToolTip1234('fieldValue', 'destroy');
});


var addCustomFieldCheck = function() {

     indexError = 0;

    if ($('#bname').val().trim() === '') {
        callToolTip1234('bname', 'show');
        indexError = indexError + 1;
    }

   if ($('#fieldValue').val().trim() === '') {
        callToolTip1234('fieldValue', 'show');
        indexError = indexError + 1;
    }

     var  pcname = document.getElementsById('pcname');
    if(pcname.length<0)
    {


        callToolTip01('pcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
      var  fieldName = document.getElementsById('fieldNm');
    if(fieldName.length<0)
    {


        callToolTip01('fieldNm', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }





    if (indexError > 0)
    {
        return false;
    }

    else {

        return true;
    }

}


var addCustomFieldSave = function() {

    var serviceUrl = 'addCustomizedFieldData';

    // alert(serviceUrl)
    $.ajax({
        url: serviceUrl,
        type: 'POST',
        data: "bname=" + $('#bname').val() +
                "&pcname=" + $('#pcname').val() +
                "&fieldName=" + $('#fieldNm').val() +
                "&fieldValue=" + $('#fieldValue').val()

    }).done(function(data) {
     //   alert(data);
        if (data == "success") {

            swal("Successfull", "Your data has been inserted.", "success")

        }
        else if (data == "exist")
        {
            swal("Exist", "Your data Already Exist.", exist)

        }
        else
        {
            swal("UnSuccessfull", "Your data Already Exist.", error)

        }
        $('#fieldName').val("")
    });
}
$("#submit-btn").click(function(event) {

//    if (!addCustomFieldCheck())
//    {
//
//        event.preventDefault();
//
//    } else
 //       if (addCustomFieldCheck())
//    {
        addCustomFieldSave();
 //   }


}).show();



$("#resetbtn").click(function() {


    callToolTip59('fieldName', 'destroy');

}).show();





function multicust()
{
    $("#fieldNm").multiselect({
        includeSelectAllOption: true
    });

}

