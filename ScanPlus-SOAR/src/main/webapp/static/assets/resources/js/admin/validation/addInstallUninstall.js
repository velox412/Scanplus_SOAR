/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl ="getinstalluninstallap";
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
                    title: "Product"
                },

                 {
                    title: "One Time"
                },
                {
                    title: "Status"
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

var callToolTip200 = function(fieldName, status) {

    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }else if (fieldName == "pcname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Computer Name<span>";
    }
    else if (fieldName == "productname1") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Product Name<span>";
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
        callToolTip200('bname', 'show');
    }
    else{
        callToolTip200('bname', 'hide');
    }
});

$('#pcname').on('focusout', function() {
    var usertype = $('#pcname').val();

    if (usertype.trim() == "") {
        callToolTip200('pcname', 'show');
    }
    else{
        callToolTip200('pcname', 'hide');
    }
});

$('#productname1').on('focusout', function() {
    var usertype = $('#productname1').val();

    if (usertype.trim() == "") {
        callToolTip200('productname1', 'show');
    }
    else{
        callToolTip200('productname1', 'hide');
    }
});

$('#bname').on('focus', function() {
    callToolTip200('bname', 'destroy');
});

$('#pcname').on('focus', function() {
    callToolTip200('pcname', 'destroy');
});

$('#productname1').on('focus', function() {
    callToolTip200('productname1', 'destroy');
});


var addChangeDynamicCheck22 = function() {

    indexError = 0;

   // var  branchchks = document.getElementsByName('pcname');

    if ($('#bname').val().trim() === '') {
        callToolTip200('bname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


//    if ($('#pcname').val().trim() === '') {
//        callToolTip200('pcname', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }

    if ($('#productname1').val().trim() === '') {
        callToolTip200('productname1', 'show');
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

function addInstallUninstallSave() {

   // alert("hiiiiii")
    $.ajax({

        type : 'POST',
        url :'installuninstallap',
        data : "pcname=" + $('#pcname').val()
        +"&bname=" + $('#bname').val()
        +"&product=" + $('#productname1').val()
       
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
       

    });
}





$("#submit-btn").click(function() {

 
    if(!addChangeDynamicCheck22())
        {
            event.preventDefault();
    
        }else if(addChangeDynamicCheck22())
        {
    addInstallUninstallSave();
}
}).show();

function show_product()
{
  
var getProduct='getProduct121';

$.ajax({
        url :getProduct,
        type : 'POST',
       
        data: "bname=" + $('#bname').val()
        +"&pcname=" + $('#pcname').val()

}).done(function(data) {

      var d = data;
    // alert(d);
       var length=d.length;
       var d1;
        d1= d.split(",");
        var html =" <select id='productname1' class='form-control' data-toogle='tooltip' name='productname1' multiple='multiple' >";
        html += '<option value=" ">' +  "Please Select" + '</option>';
        for (var i = 0; i < d1.length-1; i++) {
           
       // alert(d1);
      var j=0;
            html += '<option value="' +d1[i]+ '">' + d1[i]
            + '</option>';
        }
        document.getElementById("productname1").innerHTML=html;
});

}


$("#resetbtn").click(function() {

    callToolTip200('bname', 'destroy');
    callToolTip200('pcname', 'destroy');
    callToolTip200('productname1', 'destroy');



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
        var html = " <select class='form-control' tabindex='2' id='pcname' name='pcname'  multiple='multiple' onchange='show_product()'>";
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