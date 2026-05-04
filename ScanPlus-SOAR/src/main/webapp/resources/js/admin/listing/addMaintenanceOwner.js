/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Company Details------------------------
$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "deviceMaintenanceListing";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
            //console.log("SHITAL="+data);
            var a = $("#dataTable1").DataTable({

                lengthChange : !1,
                "processing" : true,
                // "dom": 'rt',
                "pageLength" : 5,
                data: data,
                columns: [
                 {
                    title: "Sr No"
                },
                {
                    title: "Company Name"
                },
                {
                    title: "Branch Name"
                },
                {
                    title: "Device Type"
                },
                {
                    title: "Owner Name"
                },
                {
                    title: "Email ID"
                },
                 {
                    title: "Mobile NO."
                },
                {
                    title: "Other Contact No."
                },
                {
                    title: "Escalator-1 Name"
                },
                {
                    title: "Escalator-1 Email ID"
                },
                {
                    title: "Escalator-1 Mobile NO."
                },
                {
                    title: "Escalator-1 Other Contact No."
                },
                {
                    title: "Escalator-2 Name"
                },
                {
                    title: "Escalator-2 Email ID"
                },
                {
                    title: "Escalator-2 Mobile NO."
                },
                {
                    title: "Escalator-2 Other Contact No."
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
