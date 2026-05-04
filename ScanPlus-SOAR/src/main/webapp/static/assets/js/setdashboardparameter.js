
   
   

$(document).ready(function() {
	var l = window.location;
  	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
  	var serviceUrl = base_url + "/admin/lisitngsetparameterdashbord";

    
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) { 
        //    l.stop();    
//        alert(data);
        $('#dashboardtable').dataTable().fnDestroy();
        var a= $("#dashboardtable").DataTable(
               
                	{
        				'rowCallback' : function(row, data,
        						index) {
        					$(row).css('color', 'white')
        				},
        				columnDefs : [ {
        					targets : '_all',
        					render : function(data, type, row) {
        						return (data == 'NA' || data == 'na') ? '-' : data
        					}
        				} ],
//                    lengthChange: !1,
                   
                    lengthChange: false,
//                    "bPaginate": false,
//                    "bLengthChange": false,
//                    "bFilter": true,
//                    "bInfo": false,
//                    "bAutoWidth": false,
                    retrieve: true,
//                    dom: 'Blfrtip',
                    data: data,
                    "searching": false
//                    "oLanguage": {// the caption next to the search box
//                        "sSearch": "Search:"
//                    }
                });
        //     a.buttons().container().appendTo("#dataTable1_wrapper .col-md-6:eq(0)")

    });
    

    
});
$("#submitsetparameter").click(function () {

//    if (!addNodeCheck())
//    {
//        event.preventDefault();
//
//    } else if (addNodeCheck())
//    {
        //alert("inside else")
        setparameterdashboard();
   // }

}).show();

function setparameterdashboard() {
var l = window.location;
var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
var serviceUrl = base_url + "/admin/setparameterdashboard";
var favorite = [];


$.ajax({
    type: 'POST',
    url: serviceUrl,
    data: "month=" + $('#month').val()   
            + "&days=" + $("#days").val()
            + "&hours=" + $('#hours').val()
            

}).done(function (data) {
    // alert("data" + data);
      if (data === "insert") {
          $('#modelUserforCreateRule').modal('hide');
          swal({
          	background:'#191c24',
              title: "Insert!",
              text: "Record Inserted",
              type: "success",
              width: 300,
              height: 200,
              showCancelButton: false,
              confirmButtonClass: "btn btn-danger",
              cancelButtonClass: "btn btn-danger m-l-10",
              confirmButtonText: "OK"
          })
                  .then(function (data) {
                      var l = window.location;
                      var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                      window.location.href = base_url + "/admin/adminsetdashboard";
                  });

      } else if (data === "update") {

          swal({
          	background:'#191c24',
              title: "Update!",
              text: "Update Record",
              type: "success",
              width: 300,
              height: 200,
              showCancelButton: false,
              confirmButtonClass: "btn btn-danger",
              cancelButtonClass: "btn btn-danger m-l-10",
              confirmButtonText: "OK",
          })
                  .then(function (data) {
                      var l = window.location;
                      var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                      window.location.href = base_url + "/admin/adminsetdashboard";
                  });

      }

  });


}

$('#resetbtn').click(function () {


    $('#month').val('0');
    $('#days').val('0');
    $('#hours').val('0');

})