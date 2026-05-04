/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Company Details------------------------


$('#backbtn').hide();
var callToolTip59 = function (fieldName, status) {
    if (fieldName == "branchname") {
        //$("#email").tooltip('destroy');

        var errorMessage = "<span>Please Select OEM<span>";


    }

    if (fieldName == "ipadd") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select ATM ID<span>";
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

$('#branchname').on('focusout', function () {
    var usertype = $('#branchname').val();

    if (usertype.trim() == "") {
        callToolTip59('branchname', 'show');
    }
    else {
        callToolTip59('branchname', 'hide');
    }

});


$('#ipadd').on('focusout', function () {
    var usertype = $('#ipadd').val();

    if (usertype.trim() == "") {
        callToolTip59('ipadd', 'show');
    }
    else {
        callToolTip59('ipadd', 'hide');
    }
});

$('#branchname').on('focus', function () {
    callToolTip59('branchname', 'destroy');
});

$('#ipadd').on('focus', function () {
    callToolTip59('ipadd', 'destroy');
});

var addWhitelistCheck = function () {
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
        $('#result').hide();
        return true;
    }

}



$("#submit_Whitelist").click(function () {

    if (addWhitelistCheck())
    {
        $('#spinner').show();
        
        // $('#step1').hide();
        //$('#backbtn').show();
        var serviceUrl = "viewmanageWhitelists";


        $.ajax(
                {
                    type: 'POST',
                    url: serviceUrl,
                    dataType: 'json',
                    data: "&ipadd=" + $('#ipadd').val()
                })
                .done(
                        function (data) {
                            $('#spinner').show();
                            //  $('#step-2').hide();
                            $('#step1').hide();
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
                                                    columns: [1, 2, 3, 4, 5],
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                            },
                                            {
                                                extend: 'excel',
                                                filename: 'WhiteList Application',
                                                exportOptions: {
                                                    columns: [1, 2, 3, 4, 5],
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                            },
                                            {
                                                text: 'PDF',
                                                action: function (e, dt, node, config) {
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
                                                                    function (data) {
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
                                                                                preConfirm: function () {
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
//$('#result').show();
    }
});



function managewhite() {

    var nameContent = document.getElementById('branchname').value;





    var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function (el) {
        values.push(el.value);
//alert("inside delete "+values)

    });
    // alert(values)
    var temp = new Array();
    var apphash = "";
    var ipadd = "";
    var apppath = "";
    var appname = "";

//    var bname = "";
//    var pass = "";
//
    temp = values.toString().split(",");

    if (temp == 0)
    {
        swal({
            width: '250',
            text: "Select Atleast One IP Address",
        });
    }
    else {


        for (var i = 0; i < temp.length; i++)
        {

            var apppath1 = document.getElementById("apppath" + temp[i]).value;
            apppath += apppath1 + ","
            var ipadd1 = document.getElementById("ipadd" + temp[i]).value;
            ipadd += ipadd1 + ","
            var appname1 = document.getElementById("appname" + temp[i]).value;
            appname += appname1 + ","
            var apphash1 = document.getElementById("apphash" + temp[i]).value;
            apphash += apphash1 + ","



        }
        //  alert(apppath)
        //  alert(ipadd)
        //  alert(appname)
        // alert(apphash)


        var serviceUrl = "insertmanagewhitelist";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: "&ipadd=" + ipadd
                    + "&apppath=" + apppath
                    + "&appname=" + appname
                    + "&apphash=" + apphash
                    + "&nameContent=" + nameContent
        }).done(function (data) {
            //   alert(data)
            if (data === "success") {
                var newdata = data.split(",");
                //  alert(newdata[0]+","+newdata[1]+","+newdata[2]);
                swal({
                    title: "Success!",
                    text: "Inserted Succesfully",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/ATM/parameter/ManageApplication.jsp";
                    }
                })

            } else if (data === "failuree") {
                swal({
                    title: "Fail!",
                    text: "Client Not Communicating",
                    type: "error",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

                        window.location.href = base_url + "/ATM/parameter/ManageApplication.jsp";
                    }

                })
            } else if (data === "duplicate") {
                swal({
                    title: "Duplicate!",
                    text: "Record Already Exist!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

                        window.location.href = base_url + "/ATM/parameter/ManageApplication.jsp";
                    }

                })
            }






        });
    }// else closed


}
//$('input:checkbox').removeAttr('checked');
$("#resetbtn").click(function () {

    callToolTip59('branchname', 'destroy');
    callToolTip59('ipadd', 'destroy');
    $('#branchname').val("");
    $('#ipadd').val("")


}).show();


$('#resetbtn4').click(function()
{
   $('.check2').each(function () {
            this.checked = false;
        });
    
});

//$("#chekcall").click(function () {
//    // alert("inside function")
//    if (this.checked) {
//        // Iterate each checkbox
//        $(':checkbox').each(function () {
//            this.checked = true;
//
//        });
//        scdfv();
//    }
//    else
//    {
//        $(':checkbox').each(function () {
//            this.checked = false;
//        });
//        scdfv();
//    }
//
//
//});