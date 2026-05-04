/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
window.onload = function() {
        //alert("Branch");
        
    var getBranch = 'getBranchnames';
//alert('action='+getBranch);
    $.ajax({
        url:  getBranch,
          type: 'POST'
         


    }).done(function(data) {
      //  alert(data)
        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Select Branch Name--</option>";
        html=html+"<option value='All'>All</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("branchname").innerHTML = html;


    });


};

function getIPAWithHostname() {

    var getuser = 'getHostnameWithIPAddress';
    //alert('action='+getuser);
    $.ajax({
        url: getuser,
        type: 'POST',
        data: "branchname=" + $('#branchname').val()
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
        var html = " <select class='form-control' tabindex='2' id='ipadd' name='ipadd'  multiple='multiple' >";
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

        document.getElementById("ip").innerHTML = html;
        multi();

    });



}

function getIPA() {

    var getuser = 'getHostname';
    //alert('action='+getuser);
    $.ajax({
        url: getuser,
        type: 'POST',
        data: "branchname=" + $('#branchname').val()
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
        var html = " <select class='form-control' tabindex='2' id='ipadd' name='ipadd'  multiple='multiple' >";
 var ind, ip, atmid, len;
        for (var i = 0; i <= length; i++) {

            

             html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

 html += "</select>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }

        document.getElementById("ip").innerHTML = html;
        multi();

    });



}

function getIPA11() {

    var getuser = 'getipadd';
    $.ajax({
        url: getuser,
        type: 'POST',
        data: "branchname=" + $('#branchname').val()
    }).done(function(data) {

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <select class='form-control' tabindex='2' id='ipadd' name='ipadd'  multiple='multiple' >";
 var ind, ip, atmid, len;
        for (var i = 0; i < length; i++) {

            console.log(d[i]);
            ind = d[i].indexOf("~");
            len = d[i].length;
            ip = d[i].substring(0, ind);
            atmid = d[i].substring(ind + 1, len);
            console.log("index" + ind)

            html += '<option value="' + ip + '">' + atmid
                    + '</option>';
        }

 html += "</select>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }

        document.getElementById("ip").innerHTML = html;
        multi();

    });



}

function multi() {
    $("#ipadd").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        enableFiltering:true,
         enableCaseInsensitiveFiltering: true,
    });
}

$(function() {
    var serviceUrl = "getStateDetails";
    var pdf = "pdf";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'

            })
            .done(
                    function(data) {
                        //  alert(data)
                        $('#preloader').fadeOut(3000);
                        $('#step-2').hide();

                        $('#reporttitle').hide();
                        $('.reportHeader').hide();
                        $('.reportHeaderIP').show();
                        var a = $("#dataTable1").DataTable(
                                {
                                    pageLength: 5,
                            lengthChange:false,
//                                    "scrollY": "400px",
//                                    "scrollX": "200px",
//                                    "scrollCollapse": true,
                                    data: data,
                                    buttons: [
//                                        {
//                                            extend: 'csv',
//                                            filename: "Mode Of Whitelist",
//                                            exportOptions: {
//                                                columns: ':visible',
//                                                search: 'applied',
//                                                order: 'applied'
//                                            }
//                                        },
                                        {
                                            extend: 'copy',
                                            filename: 'Mode Of Whitelist',
                                            exportOptions: {
                                                columns: ':visible',
                                                search: 'applied',
                                                order: 'applied'
                                            }
                                        },
                                        {
                                            extend: 'excel',
                                            filename: 'Mode Of Whitelist',
                                            exportOptions: {
                                                columns: ':visible',
                                                search: 'applied',
                                                order: 'applied'
                                            }
                                        },
                                        {
                                            text: 'PDF',
                                            action: function(e, dt, node, config) {
                                                // alert("inside pdf" )
                                                //alert('Button activated' + $('#datepicker').val() + $('#datepicker1').val() + $('#datepicker').val());
                                                $
                                                        .ajax(
                                                                {
                                                                    type: 'POST',
                                                                    url: serviceUrl,
                                                                    dataType: 'json',
                                                                    data: "&download=pdf"

                                                                })
                                                        .done(
                                                                function(data) {
                                                                    // alert(data)
                                                                    //  alert(data[0].fpath + data[0].fname);
                                                                    if (data[0].error === null) {

                                                                        swal({
                                                                            title: '<i>Error Generating PDF</i>',
                                                                            type: 'error',
                                                                            showCancelButton: false,
                                                                            confirmButtonText:
                                                                                    'OK'
                                                                        })

                                                                    } else {
                                                                        //alert("hi..")

                                                                        swal({
                                                                            width: '250',
                                                                            title: "PDF  Generated!",
                                                                            text: "Please download here",
                                                                            
                                                                            confirmButtonClass: "btn btn-success",
                                                                            
                                                                            confirmButtonText: 'Download',
                                                                            preConfirm: function() {
                                                                                var l = window.location;
                                                                                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                                                                                window.location.href = base_url + "/ATM/parameter/download.jsp?fName=" + data[0].fname + "&fPath=" + data[0].fpath;
                                                                            }

                                                                        });

                                                                    }
                                                                }
                                                        );

                                            },
                                            exportOptions: {
                                                columns: ':visible',
                                                search: 'applied',
                                                order: 'applied'
                                            }
                                        },
                                        {
                                            extend: 'print',
                                            text: 'Print',
                                            title: 'View Mode Of Whitelist',
                                            exportOptions: {
                                                modifier: {
                                                    page: 'current'
                                                }
                                            }
                                        },
                                    ],
                                    "oLanguage": {// the caption next to the search box
                                        "sSearch": "Search:"
                                    }
                                });
                        a.buttons().container().appendTo("#dataTable1_wrapper .col-md-6:eq(0)")

                    });
    $('#result').show();
    $('.reportHeaderSelection').show();
    // $('.datatable-buttons').show();
    $('#datatable-buttons').dataTable().fnDestroy();
    $('.dateWiseHide').show();
    $('.stepwizardd').hide();
    $('.btn-danger').show();


});

var callToolTip59 = function(fieldName, status) {
    if (fieldName == "branchname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }


    else if (fieldName == "ip") {
        //$("#email").tooltip('destroy');

        var errorMessage = "<span>Please Select Host Name<span>";
    }

    else if (fieldName == "state") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Mode Type<span>";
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
$('#branchname').on('focusout', function() {
    var usertype = $('#branchname').val();

    if (usertype.trim() == "") {
        callToolTip59('branchname', 'show');
    }
    else {
        callToolTip59('branchname', 'hide');
    }
});



$('#ip').on('focusout', function() {
    //alert($('#drive').find(":selected").text())
    var usertype = $('#ipadd').val();

    if ($('#ipadd').find(":selected").text() == "") {
        //  alert(usertype.trim())
        console.log('abd')
        callToolTip59('ip', 'hide');

    }
    else if ($('#ipadd').val() === "")
    {
        console.log('hvhjcvjhcv')
        callToolTip59('ip', 'show');
    }
//    else{
//        callToolTip59('ip', 'show');
//    }
});

//focus out
$('#state').on('focusout', function() {
    var usertype = $('#state').val();

    if (usertype.trim() == "") {
        callToolTip59('state', 'show');
    }
    else {
        callToolTip59('state', 'hide');
    }
});

$('#branchname').on('focus', function() {
    callToolTip59('branchname', 'destroy');
});

//$('#ipadd').on('focus', function() {
//    callToolTip59('ipadd', 'destroy');
//});



$('#state').on('focus', function() {
    callToolTip59('state', 'destroy');
});

var addStatelistCheck = function() {
    indexError = 0;
    if ($('#branchname').val() === '') {
        callToolTip59('branchname', 'show');
        if (indexError == 0) {
            //$('#lastName').focus();
        }
        indexError = indexError + 1;
    }


    if ($('#state').val().trim() === '') {
        callToolTip59('state', 'show');
        if (indexError == 0) {
            //$('#lastName').focus();
        }
        indexError = indexError + 1;
    }


    var selectedValues = [];
    $("#ipadd :selected").each(function() {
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
//if ($('#ipadd').find(":selected").text()==="") {
//       
//        callToolTip59('ip','show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }





    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}



var addStatelistSave = function() {
     
    $('#spinner1').show();
   
    var serviceUrl = "addSet_Mode";
    //  alert("Save")


    $.ajax({
        url: serviceUrl,
        type: 'post',
        dataType:'json',
        data: "branchname=" + $('#branchname').val()
                + "&state=" + $('#state').val()
                + "&ipadd=" + $('#ipadd').val(),
        success: function(data) { 
            $('#spinner1').hide();
//        alert(data)
            $('#external_usb').modal({
                show: true
            });
            
            $("#ipadd option:selected").prop("selected", false);
            $("#ipadd").multiselect('refresh');
            $('#branchname').val("");
            $('#state').val("");
            $('#ipadd').val("");
            var table = $("#external_usb_param").DataTable({
                'data': data,
                'paging': true,
                'destroy': true,
                'lenghchange': false,
            });
        }
    });



}


$("#submit_State").click(function() {

    if (addStatelistCheck())
    {
        //  $("#submit_State").hide();   
        // $("#submit_Statee").show();
        addStatelistSave();

    }

}).show();



$("#resetbtn").click(function() {
    callToolTip59('branchname', 'destroy');

    callToolTip59('ip', 'destroy');
    callToolTip59('state', 'destroy');
    $("#ipadd option:selected").prop("selected", false);
    $("#ipadd").multiselect('refresh');
    $('#branchname').val("");
    $('#state').val("");
    $('#ipadd').val("");
//    getIPA();


}).show();

