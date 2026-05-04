/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Company Details------------------------
$('#backbtn').hide();
var callToolTip59 = function(fieldName, status) {
    if (fieldName == "branchname") {
        //$("#email").tooltip('destroy');
      
        var errorMessage = "<span>Please Select Branch Name</span>";
       
         
    }
    
    if (fieldName == "ipadd") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select IP Address</span>";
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

$('#branchname').on('focusout', function() {
    var usertype = $('#branchname').val();
   
    if (usertype.trim() == "") {
        callToolTip59('branchname', 'show');
    }
    else{
        callToolTip59('branchname', 'hide');
    }
   
});


$('#ipadd').on('focusout', function() {
    var usertype = $('#ipadd').val();

    if (usertype.trim() == "") {
        callToolTip59('ipadd', 'show');
    }
    else{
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
   // alert("gdfgfdhhhhh")
    indexError=0;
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
    
    //alert(indexError)

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}


$("#submit_Whitelist").click(function() {
   
    if(addWhitelistCheck())
    {
         $('#preloader').show();
 $('#step1').hide();
    $('#backbtn').show();
        var serviceUrl ="viewWhiteReport";
     $.ajax(
        {
            type : 'POST',
            url :  serviceUrl,
            dataType:'json',
            data : "&ipadd=" + $('#ipadd').val()
        })
        .done(
            function (data) {
                           //  alert(data)
                            $('#preloader').fadeOut(3000);
                           // $('#step-2').hide();

                            $('#reporttitle').hide();
                            $('.reportHeader').hide();
                            $('.reportHeaderIP').show();
                            var a = $("#datatable-buttons").DataTable(
                                    {
                                        lengthChange: false,
                                        "pageLength": 5,
                                        "scrollY": "300px",
                                        "scrollX": "300px",
                                        scrollCollapse: true,
                                        retrieve: true,
                                        data: data,
                                        columns: [
                                            {
                                                title: "Branch Name"
                                            },
                                            {
                                                title: "Application Name"
                                            },
                                            {
                                                title: "Application Path", "width": "250px"
                                            },
                                            {
                                                title: "Application Hash"
                                            },
                                            {
                                                title: "IP Address"
                                            },
                                            {
                                                title: "Host Name"
                                            },
                                            {
                                                title: "User Name"
                                            },
                                            {
                                                title: "Date & Time", "width": "150px"
                                            },
                                            
                                        ],
                                        buttons: [
                                            {
                                                extend: 'csv',
                                                filename: "White List Report",
                                                exportOptions: {
                                                    columns: ':visible',
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                            },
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
                                                filename: 'White List Report',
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
                                                                                + "&branchname=" + $('#branchname').val()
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
                                                                                       title: "PDF Generated!",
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
                                            }
                                        ],
                                        "oLanguage": {// the caption next to the search box
                                            "sSearch": "Search:"
                                        }
                                    });
                            a.buttons().container().appendTo("#datatable-buttons_wrapper .col-md-6:eq(0)")



                        });
                        $('#result').show();
        $('.reportHeaderSelection').show();
       // $('.datatable-buttons').show();
        $('#datatable-buttons').dataTable().fnDestroy();
        $('.dateWiseHide').show();
        $('.stepwizardd').hide();
        $('.btn-danger').show();

    }
});
    
    



$("#resetbtn").click(function() {
    callToolTip59('branchname','destroy');
    callToolTip59('ipadd','destroy');
    callToolTip59('specifictext','destroy');
    $('#branchname').val("");
    $('#ipadd').val("");
    $('#specifictext').val("");
   
}).show();