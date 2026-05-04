$(function() {
    // alert("inside")
    var serviceUrl = "osProtectedTss";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'

            }).done(function(data) {
        //    alert(data)
        $('#chartloadingUSB').hide();
         var total_IpAddress = data[0][ 'total_IpAddress'];

        var total_prevent = data[0]['total_prevent'];

        var total_allow = data[0]['total_allow'];
        
        var total_detect = data[0]['total_detect'];
        
        var total_detect = data[0]['total_detect'];
        
        var temp = parseInt(total_prevent )+ parseInt(total_allow) + parseInt(total_detect);
        console.log("tatal ipaddress"+total_IpAddress);
        console.log("tatal total_prevent"+total_prevent);
        console.log("tatal total_allow"+total_allow);
        console.log("tatal total_detect"+total_detect);
        console.log("tatal temp"+temp);


        var total_unconfigure = total_IpAddress - temp;
   console.log("total unconfigure"+total_unconfigure)  ;   



      //  var total_unconfigure = +total_IpAddress - (+total_prevent + +total_allow);
         var data = [];
        
        if (total_prevent != 0)
        {
            data.push({y: total_prevent, label: "Prevent", color: "green", x: "prevent"});
        }
        if (total_allow != 0)
        {
            data.push({y: total_allow, label: "Allow", color: "Red", x: "allowed"});
        }
        if (total_detect != 0)
        {
            data.push({y: total_detect, label: "Detect", color: "#191970", x: "Detect"});
        }
        if (total_unconfigure != 0)
        {
            data.push({y: total_unconfigure, label: "Notconfigured", color: "#ffc107", x: "unconfigured"});
        }

        var chart = new CanvasJS.Chart("usbContainer", {
            theme: "light2",
            animationEnabled: true,
            title: {
                text: "USB Protected Machines",
                fontFamily: "sans-serif"
            },
            subtitles: [{
                    text: "Prevent:" + total_prevent + " Allow:" + total_allow + " Detect:" + total_detect + " Notconfigured:" + total_unconfigure,
                    fontSize: 14,
                    fontFamily: "sans-serif"
                }],
            data: [{
                    type: "doughnut",
                    indexLabelFontSize: 12,
                    radius: 75,
                    indexLabel: "{label}- {y}",
                    yValueFormatString: "###0\"\"",
                    click: mm,
                    dataPoints:
                            data
//                                [
//                        {y: total_allow, label: "Allow", color: "Red",fontFamily: "sans-serif",x:"allowed"},
//                        {y: total_prevent, label: "Prevent", color: "green",fontFamily: "sans-serif",x:"prevent"},
//                        {y: total_unconfigure, label: "Notconfigured", color: "#ffc107",fontFamily: "sans-serif",x:"unconfigured"},
//                    ]
                }]

        });
        function mm(e){
               var serviceUrl = "UBList";
      //  alert( "mandar "+ e.dataSeries.type+ ", dataPoint { x:" + e.dataPoint.x + ", y: "+ e.dataPoint.y + " }" );
        
//           var l = window.location;
//      var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//       window.location.href = base_url + "/dashboard/USBListing.jsp?atm="+e.dataPoint.x;

//alert(e.dataPoint.x)
  $.ajax({
        type : 'POST',
        url : serviceUrl,
        async:false,
        dataType : 'json',
        data:"atm="+e.dataPoint.x      
    }).done(function(data) {
      //  alert("cjxs"+data)
                           $('#dataTable1').DataTable().destroy();
                            var a = $("#dataTable1").DataTable(
                                    {
                                        lengthChange: !1,
                                        "pageLength": 10,
                                        retrieve: true,
                                         data: data,
                                        buttons: [
                                            {
                                                extend: 'print',
                                                title: 'USB Protection Report',
                                                exportOptions: {
                                                    columns: ':visible',
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                            },
                                            {
                                                extend: 'csv',
                                                filename: "USB Protection Report",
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
                                                filename: 'USB Protection Report',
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
                                                                        data: "&download=pdf"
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
                                                                                confirmButtonText:'Download',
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
                                            }
                                        ],
                                        
                                        
                                        
                                        "oLanguage": {// the caption next to the search box
                                            "sSearch": "Search:"
                                        }
                                    });
              //     a.buttons().container().appendTo("#dataTable1_wrapper .col-md-6:eq(0)")

        })
      //  alert("hgkfg")
  $('#modal-antivirus').modal({
                show: true
            });
      
        }
        chart.render();
    });



});
function explodePie(e) {
    for (var i = 0; i < e.dataSeries.dataPoints.length; i++) {
        if (i !== e.dataPointIndex)
            e.dataSeries.dataPoints[i].exploded = false;
    }
}

function USBlist() {
    //alert("in func")
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    window.location.href = base_url + "/dashboard/USBListing.jsp";



}

function OSNAPlist()
{
    // alert("in usb")
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    window.location.href = base_url + "/ATM/parameter/OSNAPlisting.jsp";
} 