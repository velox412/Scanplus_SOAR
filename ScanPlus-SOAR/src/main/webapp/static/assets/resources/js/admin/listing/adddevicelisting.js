/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Branch Details------------------------
$(document).ready(function() {



    $("#dataTable1").DataTable();
 
    var serviceUrl = "deviceDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'
       
       

    })
    .done(
        function(data) {
           // console.log("SHITAL="+data);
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
                    title: "User Name"
                }
                ,
                {
                    title: "IPAddress"
                },
                {
                    title: "PC Name"
                }

                ],

                            "oLanguage" : { // the caption next to the search box
                                "sSearch" : "Search:"
                            },
                          buttons : [ "copy","excel", "pdf", "colvis" ]
            });

                    a.buttons().container().appendTo(
                        "#datatable-buttons_wrapper .col-md-6:eq(0)")



        });
    $('#dataTable1').dataTable().fnDestroy();
});
