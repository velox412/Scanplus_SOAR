/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Company Details------------------------


$(function() {
   // alert("Data")
    var serviceUrl ="viewApplicationInfo";
    $
       
    .ajax(
    {
        type : 'POST',
        url :  serviceUrl,
        dataType:'json',
        data : "&groupname=" + $('#groupname').val()
    })
    .done(
        function (data) {
       
            $('#preloader').fadeOut(3000);
            $('#step-2').hide();

            $('#reporttitle').hide();
            $('.reportHeader').hide();
            $('.reportHeaderIP').show();
            var a = $("#datatable-buttons").DataTable(
            {
                lengthChange: !1,
                "pageLength": 10,
                retrieve: true,
                data: data,
             
                "oLanguage": {// the caption next to the search box
                    "sSearch": "Search:"
                }
            });
            a.buttons().container().appendTo("#datatable-buttons_wrapper .col-md-6:eq(0)")



        });
    $('.reportHeaderSelection').show();
    $('.datatable-buttons').show();
    $('.dateWiseHide').show();
    $('.stepwizardd').hide();
    $('.btn-danger').show();



    
    
});