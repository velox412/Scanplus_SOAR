/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Company Details------------------------


$('#backbtn').hide();
var callToolTip59 = function(fieldName, status) {
    if (fieldName == "branchname") {
        //$("#email").tooltip('destroy');

        var errorMessage = "<span>Please Select Branch Name<span>";


    }

    if (fieldName == "ipadd") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Host Name<span>";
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

$('#branchname').on('focusout', function() {
    var usertype = $('#branchname').val();

    if (usertype.trim() == "") {
        callToolTip59('branchname', 'show');
    }
    else {
        callToolTip59('branchname', 'hide');
    }

});


$('#ipadd').on('focusout', function() {
    var usertype = $('#ipadd').val();

    if (usertype.trim() == "") {
        callToolTip59('ipadd', 'show');
    }
    else {
        callToolTip59('ipadd', 'hide');
    }
});

$('#branchname').on('focus', function() {
    callToolTip59('branchname', 'destroy');
});

$('#ipadd').on('focus', function() {
    callToolTip59('ipadd', 'destroy');
});

var addWhitelistCheck = function() {
    indexError = 0;
    if ($('#branchname').val().trim() === '') {
        callToolTip59('branchname', 'show');
        if (indexError == 0) {
            //$('#lastName').focus();
        }
        indexError = indexError + 1;
    }


    if ($('#ipadd').val().trim() === '') {
        callToolTip59('ipadd', 'show');
        if (indexError == 0) {
            //$('#lastName').focus();
        }
        indexError = indexError + 1;
    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}

$("#submit_Whitelist").click(function() {
    if (addWhitelistCheck())
    {
        $('#spinner2').show();
        $('#result').hide();


        var serviceUrl = "manageWhitelistapp";


        $.ajax(
                {
                    type: 'POST',
                    url: serviceUrl,
                    dataType: 'json',
                    data: "&ipadd=" + $('#ipadd').val()
                })
                .done(
                        function(data) {
                            //alert("yurtguyr")
                            $('#step1').hide();
                            $('#spinner2').hide();
                            $('#backbtn').show();
                            $('#result').show();
                            $('#reporttitle').hide();
                            $('.reportHeader').hide();
                            $('.reportHeaderIP').show();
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
                                                exportOptions: {
                                                    columns: ':visible',
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                            },
                                            {
                                                extend: 'excel',
                                                filename: 'WhiteList Application',
                                                exportOptions: {
                                                    columns: ':visible',
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                            },
                                            {
                                                text: 'PDF',
                                                action: function(e, dt, node, config) {
                                                    //alert('Button activated' + $('#datepicker').val() + $('#datepicker1').val() + $('#datepicker').val());
                                                    $
                                                            .ajax(
                                                                    {
                                                                        type: 'POST',
                                                                        url: serviceUrl,
                                                                        dataType: 'json',
                                                                        data: "&ipadd=" + $('#ipadd').val()
                                                                                + "&download=pdf"
                                                                    })
                                                            .done(
                                                                    function(data) {
                                                                        // alert(data[0].fpath + data[0].fname);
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
                                                                                confirmButtonText:
                                                                                        'Download',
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
                                                    order: 'applied'
                                                }
                                            }, {
                                                text: 'Download Policy File',
                                                action: function(e, dt, node, config) {
                                                    var service_Url = "downloadWhitelistApplication";
                                                    swal({
                                                        title: 'Enter Policy Name',
                                                        input: 'text',
                                                        confirmButtonText: 'Create Policy File',
                                                        width: '250'
                                                    }).then(function(text) {
//                                                        swal({
//                                                            type: 'success',
//                                                            html: 'Your Text: ' + text
//                                                        });
                                                        $.ajax({
                                                            type: 'POST',
                                                            url: service_Url,
//                                                                            dataType: 'json',
                                                            data: "&ipadd=" + $('#ipadd').val()
                                                                    + "&policy=" + text
                                                        }).done(
                                                                function(data) {
                                                                    var ss = data.split("~");
                                                                    // alert(ss[0]+""+ss[1]);
                                                                    if (ss[0] === "dr") {

                                                                        swal({
                                                                            title: '<i>' + text + ' Policy Already Exist</i>',
                                                                            type: 'warning',
                                                                            width: '250',
                                                                            showCancelButton: false,
                                                                            confirmButtonText: 'OK'
                                                                        });

                                                                    }

                                                                    else if (ss[0] === "nodata") {

                                                                        swal({
                                                                            title: '<i>Policy name must not be blank</i>',
                                                                            width: '250',
                                                                            showCancelButton: false,
                                                                            confirmButtonText:
                                                                                    'OK'
                                                                        });

                                                                    } else {
                                                                        //alert("hi..")

                                                                        swal({
                                                                            width: '250',
                                                                            title: "PDF  Generated!",
                                                                            text: "Please download here",
                                                                            showCancelButton: !0,
                                                                            confirmButtonClass: "btn btn-success",
                                                                            cancelButtonClass: "btn btn-danger m-l-10",
                                                                            confirmButtonText:
                                                                                    'Download',
                                                                            preConfirm: function() {
                                                                                var l = window.location;
                                                                                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                                                                                window.location.href = base_url + "/downloadFile.action?path=" + ss[1].fpath + "\\" + ss[0];
                                                                            }

                                                                        });

                                                                    }
                                                                }
                                                        );


                                                    });
                                                    // alert('Button activated' + $('#ipadd').val());
//                                                   

                                                },
                                                exportOptions: {
                                                    columns: ':visible',
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                            }
                                        ],
                                        "oLanguage": {// the caption next to the search box
                                            "sSearch": "Search:"
                                        }
                                    });
                            a.buttons().container().appendTo("#datatable-buttons_wrapper .col-md-6:eq(0)")



                        });

        $('.reportHeaderSelection').show();
        // $('.datatable-buttons').show();
        $('#datatable-buttons').dataTable().fnDestroy();
        $('.dateWiseHide').show();
        $('.stepwizardd').hide();
        $('.btn-danger').show();

    }
});

function deletewhite(id) {
    //  alert("inside delete")
    console.log("id:" + id);


    var serviceUrl = "updatewhite";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: 'id=' + id

    }).done(function(data) {

        if (data == "success") {

            swal({
                title: "Deleted!",
                text: "Your file has been deleted.",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

                    window.location.href = base_url + "/View-Whitelist-Application";
                }

            })

        }


        //
        //
        //
        //
    });

//    })
}

$("#resetbtn").click(function() {

    callToolTip59('branchname', 'destroy');
    callToolTip59('ipadd', 'destroy');
    $('#branchname').val("");
//    $("#ipadd option:selected").prop("selected", false);
//    $("#ipadd").multiselect('refresh');
//    $('#ipadd').val("")
    $('#ipadd').val('').trigger('change');


}).show();

function checkStatus1() {

    ($(this).prop("checked", false) ? $("#selectall66").prop("checked", false) : $("#selectall66").prop("checked", true));
}

$("#selectall66").click(function() {
//                alert("inside function")
    if (this.checked) {
        // Iterate each checkbox
        $('.check2').each(function() {
            this.checked = true;
        });
    }
    else
    {
        $('.check2').each(function() {
            this.checked = false;
        });
    }
});


$("#Add_Blacklist").click(function() {
    $('#spinner3').show();
    var checkboxes1 = document.querySelectorAll('input[name="check22"]:checked'), values2 = [];
    Array.prototype.forEach.call(checkboxes1, function(el) {
        values2.push(el.value);

    });
//    alert("Add_Blacklist...." + values2);

    var serviceUrl = 'addtoblacklist';

    $.ajax({
        url: serviceUrl,
        type: 'POST',
        data: "ipaddress=" + values2

    }).done(function(data) {
        $('#spinner3').hide();
        if (data == "clientfail") {


            swal({
                title: "Failed!",
                text: "Client is Not Communicating",
                type: "error",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
            })
        }
        else {
            swal({
                title: "Success!",
                text: "Application Blacklisted Successfully",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
            })
        }




    });
});

$("#submit_Blacklist").click(function() {
    if (addWhitelistCheck())
    {
        $('#spinner2').show();
        $('#result').hide();

        var serviceUrl = "manageBlacklistapp";

        $.ajax(
                {
                    type: 'POST',
                    url: serviceUrl,
                    dataType: 'json',
                    data: "&ipadd=" + $('#ipadd').val()
                })
                .done(
                        function(data) {
                            //alert("yurtguyr")
                            $('#step1').hide();
                            $('#spinner2').hide();
                            $('#backbtn').show();
                            $('#result').show();
                            $('#reporttitle').hide();
                            $('.reportHeader').hide();
                            $('.reportHeaderIP').show();
                            var a = $("#datatable-buttons").DataTable(
                                    {
                                        "pageLength": 10,
                                        retrieve: true,
                                        data: data,
                                        "scrollY": "300px",
                                        scrollCollapse: true,
                                        lengthChange: false,
                                        scroller: false,
                                        "paging": false,
                                        buttons: [
                                            {
                                                extend: 'copy',
                                                exportOptions: {
                                                    columns: ':visible',
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                            },
                                            {
                                                extend: 'excel',
                                                filename: 'WhiteList Application',
                                                exportOptions: {
                                                    columns: ':visible',
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                            },
                                            {
                                                text: 'PDF',
                                                action: function(e, dt, node, config) {
                                                    //alert('Button activated' + $('#datepicker').val() + $('#datepicker1').val() + $('#datepicker').val());
                                                    $
                                                            .ajax(
                                                                    {
                                                                        type: 'POST',
                                                                        url: serviceUrl,
                                                                        dataType: 'json',
                                                                        data: "&ipadd=" + $('#ipadd').val()
                                                                                + "&download=pdf"
                                                                    })
                                                            .done(
                                                                    function(data) {
                                                                        // alert(data[0].fpath + data[0].fname);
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
                                                                                confirmButtonText:
                                                                                        'Download',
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
                                                    order: 'applied'
                                                }
                                            }, {
                                                text: 'Download Policy File',
                                                action: function(e, dt, node, config) {
                                                    var service_Url = "downloadWhitelistApplication";
                                                    swal({
                                                        title: 'Enter Policy Name',
                                                        input: 'text',
                                                        confirmButtonText: 'Create Policy File',
                                                        width: '250'
                                                    }).then(function(text) {
//                                                        swal({
//                                                            type: 'success',
//                                                            html: 'Your Text: ' + text
//                                                        });
                                                        $.ajax({
                                                            type: 'POST',
                                                            url: service_Url,
//                                                                            dataType: 'json',
                                                            data: "&ipadd=" + $('#ipadd').val()
                                                                    + "&policy=" + text
                                                        }).done(
                                                                function(data) {
                                                                    var ss = data.split("~");
                                                                    // alert(ss[0]+""+ss[1]);
                                                                    if (ss[0] === "dr") {

                                                                        swal({
                                                                            title: '<i>' + text + ' Policy Already Exist</i>',
                                                                            type: 'warning',
                                                                            width: '250',
                                                                            showCancelButton: false,
                                                                            confirmButtonText: 'OK'
                                                                        });

                                                                    }

                                                                    else if (ss[0] === "nodata") {

                                                                        swal({
                                                                            title: '<i>Policy name must not be blank</i>',
                                                                            width: '250',
                                                                            showCancelButton: false,
                                                                            confirmButtonText:
                                                                                    'OK'
                                                                        });

                                                                    } else {
                                                                        //alert("hi..")

                                                                        swal({
                                                                            width: '250',
                                                                            title: "PDF  Generated!",
                                                                            text: "Please download here",
                                                                            showCancelButton: !0,
                                                                            confirmButtonClass: "btn btn-success",
                                                                            cancelButtonClass: "btn btn-danger m-l-10",
                                                                            confirmButtonText:
                                                                                    'Download',
                                                                            preConfirm: function() {
                                                                                var l = window.location;
                                                                                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                                                                                window.location.href = base_url + "/downloadFile.action?path=" + ss[1].fpath + "\\" + ss[0];
                                                                            }

                                                                        });

                                                                    }
                                                                }
                                                        );


                                                    });
                                                    // alert('Button activated' + $('#ipadd').val());
//                                                   

                                                },
                                                exportOptions: {
                                                    columns: ':visible',
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                            }
                                        ],
                                        "oLanguage": {// the caption next to the search box
                                            "sSearch": "Search:"
                                        }
                                    });
                            a.buttons().container().appendTo("#datatable-buttons_wrapper .col-md-6:eq(0)")



                        });

        $('.reportHeaderSelection').show();
        // $('.datatable-buttons').show();
        $('#datatable-buttons').dataTable().fnDestroy();
        $('.dateWiseHide').show();
        $('.stepwizardd').hide();
        $('.btn-danger').show();

    }
});

$("#Add_whitelist").click(function() {

    var checkboxes1 = document.querySelectorAll('input[name="check22"]:checked'), values2 = [];
    Array.prototype.forEach.call(checkboxes1, function(el) {
        values2.push(el.value);

    });
//    alert("Add_whitelist...." + values2);
    $('#spinner3').show();
    var serviceUrl = 'addtowhitelist';

    $.ajax({
        url: serviceUrl,
        type: 'POST',
        data: "ipaddress=" + values2

    }).done(function(data) {
        $('#spinner3').hide();
        if (data == "clientfail") {
            swal({
                title: "Failed!",
                text: "Client is Not Communicating",
                type: "error",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

                    window.location.href = base_url + "/dashboard/ManageBlacklistedApps.jsp";
                }

            })
        }
        else {
            swal({
                title: "Success!",
                text: "Application Whitelisted Successfully",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/dashboard/ManageBlacklistedApps.jsp";
                }
            })
        }


    });
});


$("#resetvalue").click(function(){
    $('input[type=checkbox]').prop('checked',false);
    
});
