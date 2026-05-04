/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


function anti_list(branchname,antivirus_status){
alert("xcvhkdhvk in js"+ branchname)
    var serviceUrl ="AntivirusReportSuccess";
alert(branchname+antivirus_status+serviceUrl)

    $.ajax({

        type : 'POST',
        url :  serviceUrl,
        dataType:'json',
        data :"BranchName="+branchname
            +"&antivirus_status="+antivirus_status,
        success: function(data5) {
            alert(data5)
            var table = $('#Listing').DataTable( {
                lengthChange: false,
                data: data5,
                destroy: true,
                buttons: [ 'copy', 'excel', 'pdf', 'colvis' ]
            } );

            table.buttons().container()
            .appendTo( '#Listing_wrapper .col-sm-6:eq(0)' );



        }

    });

}
