
$('#backbtn').hide();
var callToolTip12 = function (fieldName, status) {

    if (fieldName == "branchname") {
        var errorMessage = "<span>Please Select Branch name<span>";
    }
    if (fieldName == "ipadd") {
        var errorMessage = "<span>Please Select IP Address<span>";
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
        callToolTip12('branchname', 'show');
    }
    else {
        callToolTip12('branchname', 'hide');
    }
});

$('#ipadd').on('focusout', function () {
    var usertype = $('#ipadd').val();

    if (usertype.trim() == "") {
        callToolTip12('ipadd', 'show');
    }
    else {
        callToolTip12('ipadd', 'hide');
    }
});


$('#ipaddress').on('focus', function () {
    callToolTip12('ipaddress', 'destroy');
});
$('#ipadd').on('focus', function () {
    callToolTip12('ipadd', 'destroy');
});


var viewblacklistreport = function () {

    indexError = 0;

    if ($('#branchname').val().trim() === '') {

        callToolTip12('branchname', 'show');

        indexError = indexError + 1;
    }

    if ($('#ipadd').val().trim() === '') {

        callToolTip12('ipadd', 'show');

        indexError = indexError + 1;
    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}

//$("#submit_Blacklist_report").click(function () {
//
//    if (viewblacklistreport())
//    {
//        $('#preloader').show();
//
//        var serviceUrl = "viewBlackReport";
//        $('#step1').hide();
//        $('#backbtn').show();
//        $.ajax(
//                {
//                    type: 'POST',
//                    url: serviceUrl,
//                    dataType: 'json',
//                    data: "&ipadd=" + $('#ipadd').val()
//                })
//                .done(
//                        function (data5) {
//
//                            $('#preloader').fadeOut(3000);
//                            $('#step-2').hide();
//
//                            $('#reporttitle').hide();
//                            $('.reportHeader').hide();
//                            $('.reportHeaderIP').show();
//                            var a = $("#datatable-buttons").DataTable(
//                                    {
//                                         lengthChange: false,
//                                        "pageLength": 5,
//                                        "scrollY": "300px",
//                                        "scrollX": "300px",
//                                        scrollCollapse: true,
//                                        retrieve: true,
//                                        data: data5,
//                                        columns: [
//                                            {
//                                                title: "SR NO"
//                                            },
//                                            {
//                                                title: "Branch Name"
//                                            },
//                                            {
//                                                title: "Application Name", "width": '300px'
//                                            },
//                                            {
//                                                title: "Application Path"
//                                            },
//                                            {
//                                                title: "Application Hash"
//                                            },
//                                            {
//                                                title: "IP Address"
//                                            },
//                                            {
//                                                title: "Host Name"
//                                            },
//                                            {
//                                                title: "User Name", "width": '400px'
//                                            },
//                                            {
//                                                title: "Date & Time", "width": '200px'
//                                            },
//                                        ],
//                                        buttons: [
//                                            {
//                                                extend: 'csv',
//                                                filename: "Black List Report",
//                                                exportOptions: {
//                                                    columns: ':visible',
//                                                    search: 'applied',
//                                                    order: 'applied'
//                                                }
//                                            },
//                                            {
//                                                extend: 'copy',
//                                                filename: "Black List Report",
//                                                exportOptions: {
//                                                    columns: ':visible',
//                                                    search: 'applied',
//                                                    order: 'applied'
//                                                }
//                                            },
//                                            {
//                                                extend: 'excel',
//                                                filename: 'Black List Report',
//                                                exportOptions: {
//                                                    columns: ':visible',
//                                                    search: 'applied',
//                                                    order: 'applied'
//                                                }
//                                            },
//                                            {
//                                                text: 'PDF',
//                                                action: function (e, dt, node, config) {
//                                                    //alert('Button activated' + $('#datepicker').val() + $('#datepicker1').val() + $('#datepicker').val());
//                                                    $
//                                                            .ajax(
//                                                                    {
//                                                                        type: 'POST',
//                                                                        url: serviceUrl,
//                                                                        dataType: 'json',
//                                                                        data: "&ipadd=" + $('#ipadd').val()
//                                                                                + "&download=pdf"
//                                                                    })
//                                                            .done(
//                                                                    function (data) {
//                                                                        // alert(data[0].fpath + data[0].fname);
//                                                                        if (data[0].error === null) {
//
//                                                                            swal({
//                                                                                title: '<i>Error Generating PDF</i>',
//                                                                                type: 'error',
//                                                                                showCancelButton: false,
//                                                                                confirmButtonText:
//                                                                                        'OK'
//                                                                            })
//
//                                                                        } else {
//                                                                            //alert("hi..")
//
//                                                                            swal({
//                                                                                width: '250',
//                                                                                title: "PDF  Generated!",
//                                                                                text: "Please download here",
//                                                                                showCancelButton: !0,
//                                                                                confirmButtonClass: "btn btn-success",
//                                                                                cancelButtonClass: "btn btn-danger m-l-10",
//                                                                                confirmButtonText:
//                                                                                        'Download',
//                                                                                preConfirm: function () {
//                                                                                    var l = window.location;
//                                                                                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                                                                                    window.location.href = base_url + "/ATM/parameter/download.jsp?fName=" + data[0].fname + "&fPath=" + data[0].fpath;
//                                                                                    swal({
//                                                                                        width: '250',
//                                                                                       title: "PDF Generated!", 
//                                                                                    });
//                                                                                }
//
//                                                                            });
//
//                                                                        }
//                                                                    }
//                                                            );
//
//                                                },
//                                                exportOptions: {
//                                                    columns: ':visible',
//                                                    search: 'applied',
//                                                    order: 'applied'
//                                                }
//                                            },
//
//                                        ],
//                                        "oLanguage": {// the caption next to the search box
//                                            "sSearch": "Search:"
//                                        }
//                                    });
//                            a.buttons().container().appendTo("#datatable-buttons_wrapper .col-md-6:eq(0)")
//
//
//
//                        });
//        $('#result').show();
//        $('.reportHeaderSelection').show();
//        // $('.datatable-buttons').show();
//        $('#datatable-buttons').dataTable().fnDestroy();
//        $('.dateWiseHide').show();
//        $('.stepwizardd').hide();
//        $('.btn-danger').show();
//
//    }
//});

$("#resetbtn").click(function () {



    callToolTip12('branchname', 'destroy');
    callToolTip12('ipadd', 'destroy');
    $('#branchname').val('')
    $('#ipadd').val('')

}).show();


$('#back').click(function ()
{

    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    window.location.href = base_url + "/dashboard/viewBlacklistReport.jsp";
})