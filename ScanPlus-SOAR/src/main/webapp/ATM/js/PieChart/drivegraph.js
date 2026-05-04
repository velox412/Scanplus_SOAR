setInterval(function() {

    drivegraphpiecharts();
}, 15000);


function drivegraphpiecharts() {

//   alert("iniside cpu util");
    var serviceUrl = "drive_util";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'

            }).done(function(data) {
        // alert(data)
        $('#chartloading').hide();




        var total_IpAddress = data[0]['total_distinct_ip'];

        var high_util = data[0]['total_critical_disk'];






//            var normal_util=+total_IpAddress - (+high_util);
        var normal_util = +total_IpAddress;

        $('#t5').text(normal_util);
        $('#t6').text(high_util);
        //  alert(total_unconfigure)

        var chart = new CanvasJS.Chart("driveContainer", {
            theme: "light2",
            animationEnabled: true,
            title: {
                text: "Hard Drives",
                fontFamily: "sans-serif"

            },
//                subtitles: [{
//                        text: "Total Machines:"+total_IpAddress+"  Normal Machines:"+normal_util +" Critical Machines:"+high_util,
//                        fontSize: 15,
//                         verticalAlign: 'bottom',
//                        fontFamily: "sans-serif"
//                    }],
            data: [{
                    type: "doughnut",
                    indexLabelFontSize: 12,
                    radius: 75,
//                        indexLabel: "{label}- {y}",
//                        yValueFormatString: "###0\"\"",
                    click: mm,
                    dataPoints: [
                        {y: normal_util, name: "Normal", color: "green", fontFamily: "sans-serif", x: "normal"},
                        {y: high_util, name: "Critical", color: "red", fontFamily: "sans-serif", x: "critical"}



                    ]
                }]

        });
        function mm(e) {

//      alert( "dataPoint { x:" + e.dataPoint.x + ", y: "+ e.dataPoint.y + " }" );



            $('#drive_util').modal({
                show: true
            });

            $.ajax({
                url: 'drive_check',
                dataType: 'json',
                type: 'POST',
                data: 'status=' + e.dataPoint.x,
                success: function(dataUp) {
                    var table = $("#driveModalTable").DataTable({
                        'data': dataUp,
                        'paging': true,
                        'destroy': true,
                        'lenghchange': false,
                        'order': [[3, "desc"]],
                        'buttons': [
                            {
                                extend: 'print',
                                title: 'Drive Utilization Report',
                                filename: function() {
                                    return 'DriveUtilizationReport';
                                },
                                exportOptions: {
                                    columns: [0,1,2],
                                    search: 'applied',
                                    order: 'applied'
                                }
                            },
                            {
                                extend: 'copy',
                                exportOptions: {
                                    columns: [0,1,2],
                                    search: 'applied',
                                    order: 'applied'
                                }
                            },
                            {
                                extend: 'excel',
                                title: 'Drive Utilization Report',
                                filename: function() {
                                    return 'DriveUtilizationReport';
                                },
                                exportOptions: {
                                    columns: [0,1,2],
                                    search: 'applied',
                                    order: 'applied'
                                }
                            },
                            {
                                extend: 'pdf',
                                title: 'Drive Utilization Report',
                                pageSize: 'A4',
                                orientation: 'potrait',
                                filename: function() {
                                    return 'DriveUtilizationReport';
                                },
                                customize: function(doc) {
                                    doc.content.splice(0, 1);
                                    var now = new Date();
                                    var jsDate = now.getDate() + '-' + (now.getMonth() + 1) + '-' + now.getFullYear();

                                    doc.pageMargins = [20, 60, 20, 30];
                                    doc.defaultStyle.fontSize = 17;
                                    doc.styles.tableHeader.fontSize = 17;
                                    doc['header'] = (function() {
                                        return{
                                            columns: [
                                                {
                                                    image: logo,
                                                    width: 24

                                                },
                                                {
                                                    alignment: 'left',
                                                    italics: true,
                                                    text: 'Velox Solutions Pvt. Ltd.',
                                                    fontSize: 18,
                                                    margin: [10, 0]
                                                },
                                                {
                                                    alignment: 'right',
                                                    fontSize: 14,
                                                    text: 'Drive Utilization Report'
                                                }
                                            ],
                                            margin: 20
                                        }
                                    });

                                    doc['footer'] = (function(page, pages) {
                                        return{
                                            columns: [
                                                {
                                                    alignment: 'left',
                                                    text: ['Created on: ', {text: jsDate.toString()}]
                                                },
                                                {
                                                    alignment: 'right',
                                                    text: ['page ', {text: page.toString()}, ' of ', {text: pages.toString()}]
                                                }
                                            ],
                                            margin: 20

                                        }
                                    });
                                    var objLayout = {};
                                    objLayout['hLineWidth'] = function(i) {
                                        return .5;
                                    };
                                    objLayout['vLineWidth'] = function(i) {
                                        return .5;
                                    };
                                    objLayout['hLineColor'] = function(i) {
                                        return '#aaa';
                                    };
                                    objLayout['vLineColor'] = function(i) {
                                        return '#aaa';
                                    };
                                    objLayout['paddingLeft'] = function(i) {
                                        return 4;
                                    };
                                    objLayout['paddingRight'] = function(i) {
                                        return 4;
                                    };
                                    doc.content[0].layout = objLayout;
                                },
                                exportOptions: {
                                    columns: [0,1,2],
                                    search: 'applied',
                                    order: 'applied'
                                }
                            }]
                    });
                    table.buttons().container().appendTo($('.col-sm-6:eq(0)', table.table().container()));
//                                        .appendTo('#driveModalTable .modal fade');
                }
            });


        }
        chart.render();
    });


}




$(function() {
//   alert("iniside cpu util");
    var serviceUrl = "drive_util";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'

            }).done(function(data) {
        // alert(data)
        $('#chartloading').hide();

        //alert(data[0]['total_distinct_ip'])

        // alert(data[0]['total_critical_disk'])


        var total_IpAddress = data[0]['total_distinct_ip'];

        var high_util = data[0]['total_critical_disk'];






//            var normal_util=+total_IpAddress - (+high_util);            
        var normal_util = +total_IpAddress;
        $('#t5').text(normal_util);
        $('#t6').text(high_util);
        //  alert(total_unconfigure)

        var chart = new CanvasJS.Chart("driveContainer", {
            theme: "light2",
            animationEnabled: true,
            title: {
                text: "Hard Drives",
                fontFamily: "sans-serif"

            },
//                subtitles: [{
//                        text: "Total Machines:"+total_IpAddress+"  Normal Machines:"+normal_util +" Critical Machines:"+high_util,
//                        fontSize: 15,
//                         verticalAlign: 'bottom',
//                        fontFamily: "sans-serif"
//                    }],
            data: [{
                    type: "doughnut",
                    indexLabelFontSize: 12,
                    radius: 75,
//                        indexLabel: "{label}- {y}",
//                        yValueFormatString: "###0\"\"",
                    click: mm,
                    dataPoints: [
                        {y: normal_util, name: "Normal", color: "green", fontFamily: "sans-serif", x: "normal"},
                        {y: high_util, name: "Critical", color: "red", fontFamily: "sans-serif", x: "critical"}



                    ]
                }]

        });
        function mm(e) {

//      alert( "dataPoint { x:" + e.dataPoint.x + ", y: "+ e.dataPoint.y + " }" );



            $('#drive_util').modal({
                show: true
            });

            $.ajax({
                url: 'drive_check',
                dataType: 'json',
                type: 'POST',
                data: 'status=' + e.dataPoint.x,
                success: function(dataUp) {
                    var table = $("#driveModalTable").DataTable({
                        'data': dataUp,
                        'paging': true,
                        'destroy': true,
                        'lenghchange': false,
                        'order': [[3, "desc"]],
                        'buttons': [
                            {
                                extend: 'print',
                                title: 'Drive Utilization Report',
                                filename: function() {
                                    return 'DriveUtilizationReport';
                                },
                                exportOptions: {
                                    columns: [0,1,2],
                                    search: 'applied',
                                    order: 'applied'
                                }
                            },
                            {
                                extend: 'copy',
                                exportOptions: {
                                    columns: [0,1,2],
                                    search: 'applied',
                                    order: 'applied'
                                }
                            },
                            {
                                extend: 'excel',
                                title: 'Drive Utilization Report',
                                filename: function() {
                                    return 'DriveUtilizationReport';
                                },
                                exportOptions: {
                                    columns: [0,1,2],
                                    search: 'applied',
                                    order: 'applied'
                                }
                            },
                            {
                                extend: 'pdf',
                                title: 'Drive Utilization Report',
                                pageSize: 'A4',
                                orientation: 'potrait',
                                filename: function() {
                                    return 'DriveUtilizationReport';
                                },
                                customize: function(doc) {
                                    doc.content.splice(0, 1);
                                    var now = new Date();
                                    var jsDate = now.getDate() + '-' + (now.getMonth() + 1) + '-' + now.getFullYear();

                                    doc.pageMargins = [20, 60, 20, 30];
                                    doc.defaultStyle.fontSize = 17;
                                    doc.styles.tableHeader.fontSize = 17;
                                    doc['header'] = (function() {
                                        return{
                                            columns: [
                                                {
                                                    image: logo,
                                                    width: 24

                                                },
                                                {
                                                    alignment: 'left',
                                                    italics: true,
                                                    text: 'Velox Solutions Pvt. Ltd.',
                                                    fontSize: 18,
                                                    margin: [10, 0]
                                                },
                                                {
                                                    alignment: 'right',
                                                    fontSize: 14,
                                                    text: 'Drive Utilization Report'
                                                }
                                            ],
                                            margin: 20
                                        }
                                    });

                                    doc['footer'] = (function(page, pages) {
                                        return{
                                            columns: [
                                                {
                                                    alignment: 'left',
                                                    text: ['Created on: ', {text: jsDate.toString()}]
                                                },
                                                {
                                                    alignment: 'right',
                                                    text: ['page ', {text: page.toString()}, ' of ', {text: pages.toString()}]
                                                }
                                            ],
                                            margin: 20

                                        }
                                    });
                                    var objLayout = {};
                                    objLayout['hLineWidth'] = function(i) {
                                        return .5;
                                    };
                                    objLayout['vLineWidth'] = function(i) {
                                        return .5;
                                    };
                                    objLayout['hLineColor'] = function(i) {
                                        return '#aaa';
                                    };
                                    objLayout['vLineColor'] = function(i) {
                                        return '#aaa';
                                    };
                                    objLayout['paddingLeft'] = function(i) {
                                        return 4;
                                    };
                                    objLayout['paddingRight'] = function(i) {
                                        return 4;
                                    };
                                    doc.content[0].layout = objLayout;
                                },
                                exportOptions: {
                                    columns:[0,1,2],
                                    search: 'applied',
                                    order: 'applied'
                                }
                            }]
                    });
                    table.buttons().container().appendTo($('.col-sm-6:eq(0)', table.table().container()));
//                                        .appendTo('#driveModalTable .modal fade');
                }
            });


        }
        chart.render();
    });


});


function openModalClear(device_name) {
    
    $('#drive_util').modal('hide');

    $('#DeleteFile').modal({
        show: true
    });
    $("#hiddenIP").val(device_name);
    
//    var serviceUrl = "clear_Drive_Details";
//    $('#spinner111').show();
//    //  alert(serviceUrl)
//    $.ajax({
//        type: 'POST',
//        url: serviceUrl,
//        dataType: 'json',
//        data: "device_name=" + device_name,
//        success: function(data) {
//            $('#spinner111').hide();
////            alert(data);
////            alert(data[0].clear_ip_address);
//            $('#drive_util').modal("hide");           
//            $('#drive_view_details').modal("hide");
//            $('#drive_clear_details_data').hide();
//            $('#drive_clear_details').modal({
//                show: true
//            });      
//            
//            $("#clear_ip_address").text(data[0].clear_ip_address);
////            var table = $("#drive_view_details_data").DataTable({
////                'data': data,
////                'paging': true,
////                'destroy': true,
////                'lenghchange': false,
////            });
//        }
//    })
//    // alert("IP: "+ip)
//    var l = window.location;
//    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//    window.location.href = base_url + "/admin/Parameters/TaskManagerDrive.jsp?ipaddress=" + ip;
}

function openModalDrive(device_name) {
//    alert("View " + device_name);

    var serviceUrl = "view_Drive_Details";
    $('#spinner111').show();
    //  alert(serviceUrl)
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data: "device_name=" + device_name,
        success: function(data) {
            $('#spinner111').hide();
//            alert(data)
            $('#drive_util').modal("hide");
            $('#drive_clear_details').modal("hide");
            
            $("body").attr("style", "background-color: rgb(191, 202, 224); height: auto; min-height: 100%;");
            
            $('#drive_view_details').modal({
                show: true
            });
            
            var table = $("#drive_view_details_data").DataTable({
                'data': data,
                'paging': true,
                'destroy': true,
                'lenghchange': false,
            });
        }
    })
}

$("#tempFile").click(function() {
    $("#spinner1").show();
    $.ajax({
        url: 'deleteTempFile',
        type: 'post',
        data: 'ip=' + $("#hiddenIP").val(),        
        success: function(data) {
//            alert(data)
             $("#spinner1").hide();
            if (data === "success") {
                swal({
                    title: "Success!",
                    text: "Files Deleted Successfully!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                });
            } else {
                swal({
                    title: "Failed!",
                    text: "Client is Not Communicating",
                    type: "error",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                });
            }
        }
    })
});

$("#ManualFile").click(function() {
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var d = base_url + "/dashboard/DeletFileOfAgent.jsp?ipaddress=" + $("#hiddenIP").val();
    window.location.assign(d);
})