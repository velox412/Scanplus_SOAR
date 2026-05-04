/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Company Details------------------------
$('#backbtn').hide();
var callToolTip = function (fieldName, status) {
    if (fieldName == "branchname") {
//$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select OEM<span>";
    }
    if (fieldName == "ipadd") {
//$("#email").tooltip('destroy');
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
        callToolTip('branchname', 'show');
    }
    else {
        callToolTip('branchname', 'hide');
    }
});
$('#ipadd').on('focusout', function () {
    var usertype = $('#ipadd').val();
    if (usertype.trim() == "") {
        callToolTip('ipadd', 'show');
    }
    else {
        callToolTip('ipadd', 'hide');
    }
});
$('#ipaddress').on('focus', function () {
    callToolTip('ipaddress', 'destroy');
});
$('#ipadd').on('focus', function () {
    callToolTip('ipadd', 'destroy');
});
var viewwhitelist = function () {

    indexError = 0;
    if ($('#branchname').val().trim() === '') {

        callToolTip('branchname', 'show');
        indexError = indexError + 1;
    }


    if ($('#ipadd').val().trim() === '') {

        callToolTip('ipadd', 'show');
        indexError = indexError + 1;
    }



    if (indexError > 0) {
        return false;
    } else {
        return true;
    }

}

$("#submit_Blacklist").click(function () {
//alert("Data")

    if (viewwhitelist())
    {
        $('#spinner').show();

//var l = Ladda.create( document.querySelector( '.ladda-button' ) );
        //  l.start();



        var serviceUrl = "viewBlacklistlisting";
        //alert("before ajax")
        //$('#step1').hide();
        $('#backbtn').show();
        $.ajax(
                {
                    type: 'POST',
                    url: serviceUrl,
                    dataType: 'json',
                    data: "&ipadd=" + $('#ipadd').val()
                })
                .done(
                        function (data) {
                           // alert(data)
                            $('#result').show();
                            //      l.stop();
                            $('#spinner').hide();
                            //   $('#step-2').hide();
                            $('#step1').hide();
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
                                                filename: "BlackListed Application",
                                                exportOptions: {
                                                    columns: [1, 2, 3, 4],
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                            },
                                            {
                                                extend: 'excel',
                                                filename: 'BlackListed Application',
                                                exportOptions: {
                                                    columns: [1, 2, 3, 4],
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
                                                                                confirmButtonText: 'Download',
                                                                                preConfirm: function () {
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
                                                    columns: [1, 2, 3, 4],
//                                                      columns: "thead th:not(.noExport)",
//                                                    columns: ':visible',
                                                    search: 'applied',
                                                    order: 'applied',
                                                }
                                            },
                                            {
                                                extend: 'print',
                                                text: 'Print',
                                                title: 'BlackListed Application',
                                                exportOptions: {
                                                    columns: [1, 2, 3, 4],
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
//        function deleteblack(id) {
//
//        console.log("id:" + id);
//        
//         swal({
//        title:"Are you sure?",
//        text:"You want to delete?",
//        type:"warning",
//        width:350,
//        height:200,
//        showCancelButton:!0,
//        confirmButtonClass:"btn btn-success",
//        cancelButtonClass:"btn btn-danger m-l-10",
//        confirmButtonText:"Yes, delete it!",
//         preConfirm: function() {
//                var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                        window.location.href = base_url + "/ATM/parameter/ViewbBacklistApp.jsp";
//                }
//    }).then(function(){
//           var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                        window.location.href = base_url + "/ATM/parameter/ViewbBacklistApp.jsp";    
//    })
//                }

function manageblack() {

    var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function (el) {
        values.push(el.value);


    });
    // alert(values)
    var temp = new Array();
    var apphash = "";
    var ipadd = "";
    // var apppath = "";
    var appname = "";

//    var bname = "";
//    var pass = "";
//
    temp = values.toString().split(",");
    //alert(temp)
//
    for (var i = 0; i < temp.length; i++)
    {

//        var apppath1 = document.getElementById("apppath" + temp[i]).value;
//        apppath += apppath1 + ","
        var ipadd1 = document.getElementById("ipadd" + temp[i]).value;
        ipadd += ipadd1 + ","
        var appname1 = document.getElementById("appname" + temp[i]).value;
        appname += appname1 + ","
        var apphash1 = document.getElementById("apphash" + temp[i]).value;
        apphash += apphash1 + ","



    }
    //  alert(apppath)
    // alert(ipadd)
    // alert(appname)
    // alert(apphash)
      $('#spinner1').show();
    var serviceUrl = "insertmanageblacklist";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "&ipadd=" + ipadd
                //  + "&apppath=" + apppath
                + "&appname=" + appname
                + "&apphash=" + apphash
    }).done(function (data) {
       console.log(data)
       $('#spinner1').hide();
        // if(data=="success"){
        var newdata = data.split(",");
        //  alert(newdata[0]+","+newdata[1]+","+newdata[2]);
        if (data == "deleted") {
            swal({
                title: "Success!",
                text: "Deleted Succesfully",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/ATM/parameter/ViewbBacklistApp.jsp";
                }
            })

        }
        else if (data == "failuree") {
            swal({
                title: "Fail!",
                text: "Client Not Communicating",
                type: "error",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/ATM/parameter/ViewbBacklistApp.jsp";
                }
            })
        }





    });
}



$("#resetbtn").click(function () {

    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    window.location.href = base_url + "/ATM/parameter/ViewbBacklistApp.jsp";

//callToolTip('branchname', 'destroy');
//        callToolTip('ipadd', 'destroy');
//        $('#branchname').val("");
//        $('#ipadd').val("");
//         $('#result').hide();
}).show();