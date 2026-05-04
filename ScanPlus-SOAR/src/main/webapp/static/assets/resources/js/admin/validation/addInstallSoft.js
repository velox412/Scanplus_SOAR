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



function addInstallUninstallSave() {

    alert("hiiiiii")
    $.ajax({

        type : 'POST',
        url :'installsoft',
        data : "pcname=" + $('#pcname').val()
        +"&bname=" + $('#bname').val()
        +"&sourcepath=" + $('#sourcepath').val()
       +"&exepath=" + $('#exepath').val()
       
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

    alert("hiii ")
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
    addInstallUninstallSave();
//}
}).show();

function show_product(pcname)
{
  
var getProduct='getProduct';

$.ajax({
        url :getProduct,
        type : 'POST',
       
        data: "bname=" + $('#bname').val()
        +"&pcname=" + $('#pcname').val()

}).done(function(data) {

      var d = data;
    // alert(d);
       var length=d.length;
       var d1;
        d1= d.split(",");
        var html =" <select id='productname1' class='form-control' data-toogle='tooltip' name='productname1' multiple='multiple' >";
        html += '<option value=" ">' +  "Please Select" + '</option>';
        for (var i = 0; i < d1.length; i++) {
           
       // alert(d1);
      var j=0;
            html += '<option value="' +d1[i]+ '">' + d1[i]
            + '</option>';
        }
        document.getElementById("productname1").innerHTML=html;
});

}
