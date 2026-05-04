//$("#submit-btn").click(function() {
//    FHDEStatusReportSave();
//}).show();


var FHDEStatusReportSave = function() {

//$('#step1').hide();
    var serviceUrl = "FHDEStatusReport";

    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json',
                data: "oem=" + $('#oem').val()
                        + "&bname=" + $('#bname').val()
                        + "&pcname=" + $('#pcname').val()
                        + "&status=" + $('#ipadd').val()

            })
            .done(
                    function(data) {
//                        alert(data)
                        $('#step1').hide();
                        var a = $("#datatable-buttons").DataTable(
                                {
                                    "pageLength": 10,
                                    retrieve: true,
                                    data: data,
                                    "scrollY": "300px",
                                    "scrollX": "300px",
                                    scrollCollapse: true,
                                    lengthChange: false,
                                    scroller: false,
                                    "paging": false,
                                    buttons: [
                                        {
                                            extend: 'copy',
                                            filename: "FHDE Status Report",
                                            exportOptions: {
                                                columns: ':visible',
                                                search: 'applied',
                                                order: 'applied'
                                            }
                                        },
                                        {
                                            extend: 'excel',
                                            filename: 'FHDE Status Report',
                                            exportOptions: {
                                                columns: ':visible',
                                                search: 'applied',
                                                order: 'applied'
                                            }
                                        },
                                        {
                                            text: 'PDF',
                                            action: function(e, dt, node, config) {
                                                $.ajax(
                                                        {
                                                            type: 'POST',
                                                            url: serviceUrl,
                                                            dataType: 'json',
                                                            data: "oem=" + $('#oem').val()
                                                                    + "&customer=" + $('#customer').val()
                                                                    + "&branch=" + $('#branch').val()
                                                                    + "&status=" + $('#ipadd').val()
                                                                    + "&download=pdf"

                                                        })
                                                        .done(
                                                                function(data) {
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
                                                                            showCancelButton: !0,
                                                                            confirmButtonClass: "btn btn-success",
                                                                            cancelButtonClass: "btn btn-danger m-l-10",
                                                                            confirmButtonText: 'Download',
                                                                            preConfirm: function() {
                                                                                var l = window.location;
                                                                                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                                                                                window.location.href = base_url + "/ATM/parameter/download.jsp?fName=" + data[0].fname + "&fPath=" + data[0].fpath;

                                                                                swal({
                                                                                    width: '250',
                                                                                    title: "PDF  Downloaded!",
                                                                                    confirmButtonClass: "btn btn-success",
                                                                                });

                                                                            }

                                                                        });

                                                                    }
                                                                }
                                                        );

                                            },
                                            exportOptions: {
                                                columns: ':visible',
                                                search: 'applied',
                                                order: 'applied',
                                            }
                                        },
                                        {
                                            extend: 'print',
                                            text: 'Print',
                                            title: 'FHDE Status Report',
                                            exportOptions: {
                                                columns: ':visible',
                                                modifier: {
                                                    page: 'current'
                                                }

                                            }

                                        },
                                    ],
                                    "oLanguage": {
                                        "sSearch": "Search:"
                                    }
                                });
                        a.buttons().container().appendTo("#datatable-buttons_wrapper .col-md-6:eq(0)")
                    });
};




$(document).ready(function() {
    var getBranch = 'getBranchValues';

    $.ajax({
        url: getBranch,
        type: 'POST',
        dataType: 'json'

    }).done(function(data) {
        var d = data;
        var length = d.length;
        var html = " <option value=''>--Select Branch--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }
        document.getElementById("bname").innerHTML = html;
    });
});


function getPcName21() {
    var getBranch = 'getPCValues';
    $.ajax({
        url: getBranch,
        type: 'POST',
        dataType: 'json',
        data: "bname=" + $('#bname').val()
    }).done(function(data) {
        var d = data;
        var length = d.length;
        var d1;
        var html = " <option value=''>--Select Computer--</option>";
        for (var i = 0; i < length; i++) {
            d1 = d[i].toString().split(",");
            var j = 0;
            html += '<option value="' + d[i] + '">' + d1[j]
                    + '</option>';
        }
        document.getElementById("pcname").innerHTML = html;
    });
}

//-------------------------Validation-------------------------------

function validate()
{
    indexError = 0;
    if ($('#bname').val().trim() === '') {

        callToolTip231('bname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    if ($('#pcname').val().trim() === '') {

        callToolTip231('pcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#ipadd').val().trim() === '-1') {

        callToolTip231('ipadd', 'show'); 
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

//------------focusout----------
$('#bname').on('focusout', function () {
    var usertype = $('#bname').val();
    if (usertype.trim() == "") {
        callToolTip231('bname', 'show');
    }
    else {
        callToolTip231('bname', 'hide');
    }
});



$('#pcname').on('focusout', function () {
    var usertype = $('#pcname').val();
    if (usertype.trim() == "") {
        callToolTip231('pcname', 'show');
    }
    else {
        callToolTip231('pcname', 'hide');
    }
});

$('#ipadd').on('focusout', function () {
    var usertype = $('#ipadd').val();
    if (usertype.trim() == "-1") {
        callToolTip231('ipadd', 'show');
    }
    else {
        callToolTip231('ipadd', 'hide');
    }
});
//----------FOCUS - END----------

//--------------ON FOCUS--------

$('#bname').on('focus', function () {
    callToolTip231('bname', 'destroy');
});

$('#pcname').on('focus', function () {
    callToolTip231('pcname', 'destroy');
});
$('#ipadd').on('focus', function () {
    callToolTip231('ipadd', 'destroy');
});


//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip231 = function (fieldName, status) {

    if (fieldName == "bname") {
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    if (fieldName == "pcname") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }
    if (fieldName == "ipadd") {
        var errorMessage = "<span>Please Status<span>";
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
//-------------reset btn-----------
$('#resetbtn').click(function(){
    callToolTip231('bname', 'hide');
    callToolTip231('pcname', 'hide');
    callToolTip231('ipadd', 'hide');
   
});

