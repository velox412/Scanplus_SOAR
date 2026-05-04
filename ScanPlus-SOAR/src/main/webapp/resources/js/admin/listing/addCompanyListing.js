///*
// * To change this template, choose Tools | Templates
// * and open the template in the editor.
// */
//
//
///*
// * To change this template, choose Tools | Templates
// * and open the template in the editor.
// */
//
//
////-------------------Company Details------------------------
//$(document).ready(function() {
//
//    $("#dataTable1").DataTable();
//
//    var serviceUrl = "compDetails";
//    $.ajax(
//    {
//        type : 'POST',
//        url : serviceUrl,
//        dataType : 'json'
//
//    })
//    .done(
//        function(data) {
//            //console.log("SHITAL="+data);
//           $("#dataTable1").DataTable({
//
//                lengthChange : !1,
//                "processing" : true,
//                // "dom": 'rt',
//                "pageLength" : 10,
//                destroy: "true",
//                data: data,
//                columns: [
//                    {
//                    title: "Edit"
//                },
//                {
//                    title: "Delete"
//                },
//                 {
//                    title: "Sr No"
//                },
//                {
//                    title: "Company Name"
//                },
//                {
//                    title: "Address"
//                },
//                {
//                    title: "Email ID"
//                },
//                {
//                    title: "Website"
//                },
//                {
//                    title: "Contact No"
//                }
//
//
//                ],
//
//                            "oLanguage" : { // the caption next to the search box
//                                "sSearch" : "Search:"
//                            },
//                          buttons : [ "copy","excel", "pdf", "colvis" ]
//            });
//
//
//        });
//    //$('#dataTable1').dataTable().fnDestroy();
//});
