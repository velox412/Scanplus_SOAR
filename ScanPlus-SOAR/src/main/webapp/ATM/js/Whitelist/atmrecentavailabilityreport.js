
 window.onload = function () {
    //alert("asfasfafafaf")
    var serviceUrl = "atmrecentavailability";
    $.ajax({
        type : 'POST',
        url : serviceUrl,
        async:false,
        dataType : 'json'          
    }).done(  
            
                    function(data) {
                        
                          
                            var a = $("#dataTable1").DataTable(
                                    {
                                        lengthChange: !1,
                                        "pageLength": 10,
                                        retrieve: true,
                                        data: data,
                                        
                                        
                                         buttons: [
                                             {
                                    text: 'Datewise Report',
                                    action: function (e, dt, node, config) {
                                        
                                       var l = window.location;
                                                                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                                                                        window.location.href = base_url + "/ATM/parameter/AtmAvailabilityReport.jsp";
                                    }
                                },
//                                            {
//                                                extend: 'csv',
//                                                filename: "ATM Availability",
//                                                exportOptions: {
//                                                    columns: ':visible',
//                                                    search: 'applied',
//                                                    order: 'applied'
//                                                }
//                                            },
                                            {
                                                extend: 'copy',
                                                filename: 'ATM Availability',
                                                exportOptions: {
                                                    columns: ':visible',
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                            },
                                            {
                                                extend: 'excel',
                                                filename: 'ATM Availability',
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
                                                                                showCancelButton: !0,
                                                                                confirmButtonClass: "btn btn-success",
                                                                                cancelButtonClass: "btn btn-danger m-l-10",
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
                                             title: ' White Listed',
                                             exportOptions: {
                                             modifier: {
                                             page: 'all'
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
    


}
      
    

