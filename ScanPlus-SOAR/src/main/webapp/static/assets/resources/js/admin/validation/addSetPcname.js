/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

//$(document).ready(function() {
//
//    $("#dataTable1").DataTable();
//
//    var serviceUrl ="changeDynamicDetails";
//    $.ajax(
//    {
//        type : 'POST',
//        url : serviceUrl,
//        dataType : 'json'
//
//    })
//    .done(
//        function(data) {
//            console.log("group"+data);
//         //   alert(data);
//            var a = $("#dataTable1").DataTable({
//                lengthChange : !1,
//                "processing" : true,
//                // "dom": 'rt',
//                "pageLength" : 10,
//                data: data,
//                columns: [
//                      {
//                    title: "Edit"
//                },
//                {
//                    title: "Delete"
//                },
//                 {
//                    title: "Sr No"
//                },
//                {
//                    title: "Branch Name"
//                },
//                {
//                    title: "PC Name"
//                },
//                 {
//                    title: "IP_Address"
//                },
//                
//                 {
//                    title: "File"
//                },
//                {
//                    title: "Command"
//                },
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
//    $('#dataTable1').dataTable().fnDestroy();
//});
//



function addSetPcSave() {

   // alert("hiiiiii")
    $.ajax({

        type : 'POST',
        url :'checkStatus',
        data : "pcname=" + $('#pcname').val()
        +"&bname=" + $('#bname').val()
      +"&driveName=" + $('#driveName').val()
        +"&destinationPath=" + $('#destinationPath').val()
       
       
    }).done(function(data) {

        if(data=="success"){

            swal("Successfull","Your data has been inserted.","success")

        }
        else if(data=="exist")
        {
            swal("Exist","Your data Already Exist.",exist)

        }
        else
        {
            swal("UnSuccessfull","Your data Already Exist.",error)

        }
       

    });
}




$("#submit-btn").click(function() {

    //alert("hiii ")
    //    if(addCompanyCheck())
    //    {
    //        addCompanySave();
    //    }
    //if(!addChangeDynamicCheck())
    //    {
    //        event.preventDefault();
    //
    //    }else if(addChangeDynamicCheck())
    //    {
    addSetPcSave();
//}
}).show();
