$(function() {
    $.ajax({
        url: 'getExpiryDetails',
        type: 'POST',
        dataType: 'json',
        success: function(data) {
//            alert(data);
            $('#expiryAsset').DataTable({
                data: data
            });
        }
    });






    $.ajax({
        url: 'getPredictionDetails',
        type: 'POST',
        dataType: 'json',
        success: function(data) {
            $("#prediction").dataTable().fnDestroy();
            $('#prediction').DataTable({
                data: data
            });
            $('<span class="pull-left">Select Month:</span><div class="pull-left">' +
                    '<select class="form-control" id="getMonth" onchange="getPredictionByMonth()">' +
                    '<option value="" disabled selected>Please Select</option>' +
                    '<option value="1">1</option>' +
                    '<option value="2">2</option>' +
                    '<option value="3">3</option>' +
                    '</select>' +
                    '</div>').appendTo("#prediction_wrapper .dataTables_filter");

            $(".dataTables_filter label").addClass("pull-right");
            
            $(".dataTables_length").addClass("col-sm-2");
            
        }
    });

});



function getPredictionByMonth() {
    $.ajax({
        url: 'getPredictionByMonth',
        type: 'POST',
        dataType: 'json',
        data: "getMonth=" + $('#getMonth').val()
    }).done(function(data) {
        $("#prediction").dataTable().fnDestroy();
        $('#prediction').DataTable({
                data: data
            });
            $('<span class="pull-left">Select Month:</span><div class="pull-left">' +
                    '<select class="form-control" id="getMonth" onchange="getPredictionByMonth()" >' +
                    '<option value="" disabled selected>Please Select</option>' +
                    '<option value="1">1</option>' +
                    '<option value="2">2</option>' +
                    '<option value="3">3</option>' +
                    '</select>' +
                    '</div>').appendTo("#prediction_wrapper .dataTables_filter");

            $(".dataTables_filter label").addClass("pull-right");
            $(".dataTables_length").addClass("col-sm-2");

    });
}





$(function() {
    // alert("inside")
    var serviceUrl = "getWarrantyPie";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json'

    }).done(function(data) {
        console.log("Warranty12: " + data)
        $('#chartloading1').hide();

        var total_product = data[0]['total_product'];
        var total_expired = data[0]['total_expired'];
        var total_unexpired = data[0]['total_unexpired'];


        var ExpiredPrcent = data[0]['ExpiredPrcent'];
        var UnExpiredPrcent = data[0]['UnExpiredPrcent'];

//        alert(ExpiredPrcent +" "+UnExpiredPrcent)

        var data = [];
//        if (total_product != 0)
//        {
//            data.push({y: total_product, label: "Total", color: "green", x: "total_product"});
//        }
        if (total_expired != 0)
        {
            data.push({y: total_expired, label: "Expired", color: "green", x: "total_expired"});
        }
        if (total_unexpired != 0)
        {
            data.push({y: total_unexpired, label: "Unexpired", color: "orange", x: "total_unexpired"});
        }


        var chart = new CanvasJS.Chart("chart1", {
            theme: "light2",
            animationEnabled: true,
            title: {
                text: "Warranty",
                fontFamily: "sans-serif"
            },
            subtitles: [{
                    text: "Total:" + total_product + "   Expired:" + total_expired +"("+ExpiredPrcent+"%)"+ "   Unexpired:" + total_unexpired +"("+UnExpiredPrcent+"%)",
//                    + "\n Expired Prcent:" + ExpiredPrcent +"%"+ " Unexpired Prcent:" + UnExpiredPrcent+"%"
                    fontSize: 12,
                    fontFamily: "sans-serif",
                    verticalAlign: "bottom"

                }],
            data: [{
                    type: "doughnut",
                    indexLabelFontSize: 12,
                    radius: 75,
                    indexLabel: "{label}- {y}",
                    yValueFormatString: "###0\"\"",
                    click: mm,
                    dataPoints: data
                }]

        });
        
        
        function mm(e) {
            var serviceUrl = "getWarrantyPieList";
            $.ajax({
                type: 'POST',
                url: serviceUrl,
                async: false,
                dataType: 'json',
                data: "atm=" + e.dataPoint.x
            }).done(function(data) {
                $('#dataTable1').DataTable().destroy();
                var a = $("#dataTable1").DataTable(
                        {
                            lengthChange: !1,
                            "pageLength": 10,
                            retrieve: true,
                            data: data,
                            "oLanguage": {
                                "sSearch": "Search:"
                            }
                        });
            })
            $('#modal-Warranty').modal({
                show: true
            });
        }
        chart.render();
    });
});





$(function() {
    // alert("inside")
    var serviceUrl = "getAMCPie";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json'

    }).done(function(data) {
        console.log("Warranty: " + data)
        $('#chartloading2').hide();

        var total_product = data[0]['total_product'];
        var total_expired = data[0]['total_expired'];
        var total_unexpired = data[0]['total_unexpired'];

        var ExpiredPrcent = data[0]['ExpiredPrcent'];
        var UnExpiredPrcent = data[0]['UnExpiredPrcent'];

        var data = [];
//        if (total_product != 0)
//        {
//            data.push({y: total_product, label: "Total", color: "green", x: "Total"});
//        }
        if (total_expired != 0)
        {
            data.push({y: total_expired, label: "Expired", color: "green", x: "total_expired"});
        }
        if (total_unexpired != 0)
        {
            data.push({y: total_unexpired, label: "Unexpired", color: "orange", x: "total_unexpired"});
        }


        var chart = new CanvasJS.Chart("chart2", {
            theme: "light2",
            animationEnabled: true,
            title: {
                text: "AMC",
                fontFamily: "sans-serif"
            },
            subtitles: [{
                    text: "Total:" + total_product + "   Expired:" + total_expired +"("+ExpiredPrcent+"%)"+ "   Unexpired:" + total_unexpired +"("+UnExpiredPrcent+"%)",
                    fontSize: 12,
                    fontFamily: "sans-serif",
                    verticalAlign: "bottom"
                }],
            data: [{
                    type: "doughnut",
                    indexLabelFontSize: 12,
                    radius: 75,
                    indexLabel: "{label}- {y}",
                    yValueFormatString: "###0\"\"",
                    click: mm,
                    dataPoints: data
                }]

        });
        function mm(e) {
            var serviceUrl = "getAMCPieList";
            $.ajax({
                type: 'POST',
                url: serviceUrl,
                async: false,
                dataType: 'json',
                data: "atm=" + e.dataPoint.x
            }).done(function(data) {
                $('#dataTable2').DataTable().destroy();
                var a = $("#dataTable2").DataTable(
                        {
                            lengthChange: !1,
                            "pageLength": 10,
                            retrieve: true,
                            data: data,
                            "oLanguage": {
                                "sSearch": "Search:"
                            }
                        });
            })
            $('#modal-AMC').modal({
                show: true
            });
        }
        chart.render();
    });
});




$(function() {
    // alert("inside")
    var serviceUrl = "getInsurencePie";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json'

    }).done(function(data) {
        console.log("getInsurencePie: " + data)
        $('#chartloading3').hide();

        var total_product = data[0]['total_product'];
        var total_expired = data[0]['total_expired'];
        var total_unexpired = data[0]['total_unexpired'];

        var ExpiredPrcent = data[0]['ExpiredPrcent'];
        var UnExpiredPrcent = data[0]['UnExpiredPrcent'];

        var data = [];
//        if (total_product != 0)
//        {
//            data.push({y: total_product, label: "Total", color: "green", x: "Total"});
//        }
        if (total_expired != 0)
        {
            data.push({y: total_expired, label: "Expired", color: "green", x: "total_expired"});
        }
        if (total_unexpired != 0)
        {
            data.push({y: total_unexpired, label: "Unexpired", color: "orange", x: "total_unexpired"});
        }


        var chart = new CanvasJS.Chart("chart3", {
            theme: "light2",
            animationEnabled: true,
            title: {
                text: "Insurance",
                fontFamily: "sans-serif"
            },
            subtitles: [{
                    text: "Total:" + total_product + "   Expired:" + total_expired +"("+ExpiredPrcent+"%)"+ "   Unexpired:" + total_unexpired +"("+UnExpiredPrcent+"%)",
                    fontSize: 12,
                    fontFamily: "sans-serif",
                    verticalAlign: "bottom"
                }],
            data: [{
                    type: "doughnut",
                    indexLabelFontSize: 12,
                    radius: 75,
                    indexLabel: "{label}- {y}",
                    yValueFormatString: "###0\"\"",
                    click: mm,
                    dataPoints: data
                }]

        });
        function mm(e) {

            var serviceUrl = "getInsurancePieList";
            $.ajax({
                type: 'POST',
                url: serviceUrl,
                async: false,
                dataType: 'json',
                data: "atm=" + e.dataPoint.x
            }).done(function(data) {
                $('#dataTable3').DataTable().destroy();
                var a = $("#dataTable3").DataTable(
                        {
                            lengthChange: !1,
                            "pageLength": 10,
                            retrieve: true,
                            data: data,
                            "oLanguage": {
                                "sSearch": "Search:"
                            }
                        });
            })
            $('#modal-Insurance').modal({
                show: true
            });

        }
        chart.render();
    });
});





//
//
//$(function() {
//    // alert("inside")
////    var serviceUrl = "getAMCExpiry";
//var serviceUrl = "getWarrantyExpiry";
//    $.ajax(
//            {
//                type: 'POST',
//                url: serviceUrl,
//                dataType: 'json'
//
//            }).done(function(data) {
//
//        $('#chartloading3').hide();
//        var total_IpAddress = data[0][ 'total_IpAddress'];
//
//        var total_prevent = data[0]['total_prevent'];
//
//        var total_allow = data[0]['total_allow'];
//
//        var total_detect = data[0]['total_detect'];
//
//        var total_detect = data[0]['total_detect'];
//
//        var temp = parseInt(total_prevent) + parseInt(total_allow) + parseInt(total_detect);
//        var total_unconfigure = total_IpAddress - temp;
//        var data = [];
//        if (total_prevent != 0)
//        {
//            data.push({y: total_prevent, label: "Prevent", color: "green", x: "prevent"});
//        }
//        if (total_allow != 0)
//        {
//            data.push({y: total_allow, label: "Allow", color: "Red", x: "allowed"});
//        }
//        if (total_detect != 0)
//        {
//            data.push({y: total_detect, label: "Detect", color: "#191970", x: "Detect"});
//        }
//        if (total_unconfigure != 0)
//        {
//            data.push({y: total_unconfigure, label: "Notconfigured", color: "#ffc107", x: "unconfigured"});
//        }
//
//        var chart = new CanvasJS.Chart("chart2", {
//            theme: "light2",
//            animationEnabled: true,
//            title: {
//                text: "AMC Expiry",
//                fontFamily: "sans-serif"
//            },
//            subtitles: [{
//                    text: "Expired:" + total_prevent + " Renewd:" + total_allow + " Detect:" + total_detect + " Notconfigured:" + total_unconfigure,
//                    fontSize: 14,
//                    fontFamily: "sans-serif"
//                }],
//            data: [{
//                    type: "doughnut",
//                    indexLabelFontSize: 12,
//                    radius: 75,
//                    indexLabel: "{label}- {y}",
//                    yValueFormatString: "###0\"\"",
//                    click: mm,
//                    dataPoints: data
//                }]
//
//        });
//        function mm(e) {
//            var serviceUrl = "UBList";
//            $.ajax({
//                type: 'POST',
//                url: serviceUrl,
//                async: false,
//                dataType: 'json',
//                data: "atm=" + e.dataPoint.x
//            }).done(function(data) {
//                $('#dataTable1').DataTable().destroy();
//                var a = $("#dataTable1").DataTable(
//                        {
//                            lengthChange: !1,
//                            "pageLength": 10,
//                            retrieve: true,
//                            data: data,
//                            buttons: [
//                                {
//                                    extend: 'print',
//                                    title: 'USB Protection Report',
//                                    exportOptions: {
//                                        columns: ':visible',
//                                        search: 'applied',
//                                        order: 'applied'
//                                    }
//                                },
//                                {
//                                    extend: 'csv',
//                                    filename: "USB Protection Report",
//                                    exportOptions: {
//                                        columns: ':visible',
//                                        search: 'applied',
//                                        order: 'applied'
//                                    }
//                                },
//                                {
//                                    extend: 'copy',
//                                    exportOptions: {
//                                        columns: ':visible',
//                                        search: 'applied',
//                                        order: 'applied'
//                                    }
//                                },
//                                {
//                                    extend: 'excel',
//                                    filename: 'USB Protection Report',
//                                    exportOptions: {
//                                        columns: ':visible',
//                                        search: 'applied',
//                                        order: 'applied'
//                                    }
//                                },
//                                {
//                                    text: 'PDF',
//                                    action: function(e, dt, node, config) {
//
//                                        $.ajax(
//                                                {
//                                                    type: 'POST',
//                                                    url: serviceUrl,
//                                                    dataType: 'json',
//                                                    data: "&download=pdf"
//                                                })
//                                                .done(
//                                                        function(data) {
//                                                            if (data[0].error === null) {
//
//                                                                swal({
//                                                                    title: '<i>Error Generating PDF</i>',
//                                                                    type: 'error',
//                                                                    showCancelButton: false,
//                                                                    confirmButtonText:
//                                                                            'OK'
//                                                                })
//
//                                                            } else {
//
//                                                                swal({
//                                                                    width: '250',
//                                                                    title: "PDF  Generated!",
//                                                                    text: "Please download here",
//                                                                    showCancelButton: !0,
//                                                                    confirmButtonClass: "btn btn-success",
//                                                                    cancelButtonClass: "btn btn-danger m-l-10",
//                                                                    confirmButtonText: 'Download',
//                                                                    preConfirm: function() {
//
//
//                                                                        var l = window.location;
//                                                                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                                                                        window.location.href = base_url + "/ATM/parameter/download.jsp?fName=" + data[0].fname + "&fPath=" + data[0].fpath;
//                                                                    }
//
//                                                                });
//
//                                                            }
//                                                        }
//                                                );
//                                    },
//                                    exportOptions: {
//                                        columns: ':visible',
//                                        search: 'applied',
//                                        order: 'applied'
//                                    }
//                                }
//                            ],
//                            "oLanguage": {
//                                "sSearch": "Search:"
//                            }
//                        });
//            })
//            $('#modal-antivirus').modal({
//                show: true
//            });
//
//        }
//        chart.render();
//    });
//});
//
//
//
//
//
//
//
//$(function() {
//    // alert("inside")
////    var serviceUrl = "getInsuranceExpiry";
//var serviceUrl = "getWarrantyExpiry";
//    $.ajax(
//            {
//                type: 'POST',
//                url: serviceUrl,
//                dataType: 'json'
//
//            }).done(function(data) {
//
//        $('#chartloading2').hide();
//        var total_IpAddress = data[0][ 'total_IpAddress'];
//
//        var total_prevent = data[0]['total_prevent'];
//
//        var total_allow = data[0]['total_allow'];
//
//        var total_detect = data[0]['total_detect'];
//
//        var total_detect = data[0]['total_detect'];
//
//        var temp = parseInt(total_prevent) + parseInt(total_allow) + parseInt(total_detect);
//        var total_unconfigure = total_IpAddress - temp;
//        var data = [];
//        if (total_prevent != 0)
//        {
//            data.push({y: total_prevent, label: "Prevent", color: "green", x: "prevent"});
//        }
//        if (total_allow != 0)
//        {
//            data.push({y: total_allow, label: "Allow", color: "Red", x: "allowed"});
//        }
//        if (total_detect != 0)
//        {
//            data.push({y: total_detect, label: "Detect", color: "#191970", x: "Detect"});
//        }
//        if (total_unconfigure != 0)
//        {
//            data.push({y: total_unconfigure, label: "Notconfigured", color: "#ffc107", x: "unconfigured"});
//        }
//
//        var chart = new CanvasJS.Chart("chart3", {
//            theme: "light2",
//            animationEnabled: true,
//            title: {
//                text: "Insurance Expiry",
//                fontFamily: "sans-serif"
//            },
//            subtitles: [{
//                    text: "Expired:" + total_prevent + " Renewd:" + total_allow + " Detect:" + total_detect + " Notconfigured:" + total_unconfigure,
//                    fontSize: 14,
//                    fontFamily: "sans-serif"
//                }],
//            data: [{
//                    type: "doughnut",
//                    indexLabelFontSize: 12,
//                    radius: 75,
//                    indexLabel: "{label}- {y}",
//                    yValueFormatString: "###0\"\"",
//                    click: mm,
//                    dataPoints: data
//                }]
//
//        });
//        function mm(e) {
//            var serviceUrl = "UBList";
//            $.ajax({
//                type: 'POST',
//                url: serviceUrl,
//                async: false,
//                dataType: 'json',
//                data: "atm=" + e.dataPoint.x
//            }).done(function(data) {
//                $('#dataTable1').DataTable().destroy();
//                var a = $("#dataTable1").DataTable(
//                        {
//                            lengthChange: !1,
//                            "pageLength": 10,
//                            retrieve: true,
//                            data: data,
//                            buttons: [
//                                {
//                                    extend: 'print',
//                                    title: 'USB Protection Report',
//                                    exportOptions: {
//                                        columns: ':visible',
//                                        search: 'applied',
//                                        order: 'applied'
//                                    }
//                                },
//                                {
//                                    extend: 'csv',
//                                    filename: "USB Protection Report",
//                                    exportOptions: {
//                                        columns: ':visible',
//                                        search: 'applied',
//                                        order: 'applied'
//                                    }
//                                },
//                                {
//                                    extend: 'copy',
//                                    exportOptions: {
//                                        columns: ':visible',
//                                        search: 'applied',
//                                        order: 'applied'
//                                    }
//                                },
//                                {
//                                    extend: 'excel',
//                                    filename: 'USB Protection Report',
//                                    exportOptions: {
//                                        columns: ':visible',
//                                        search: 'applied',
//                                        order: 'applied'
//                                    }
//                                },
//                                {
//                                    text: 'PDF',
//                                    action: function(e, dt, node, config) {
//
//                                        $.ajax(
//                                                {
//                                                    type: 'POST',
//                                                    url: serviceUrl,
//                                                    dataType: 'json',
//                                                    data: "&download=pdf"
//                                                })
//                                                .done(
//                                                        function(data) {
//                                                            if (data[0].error === null) {
//
//                                                                swal({
//                                                                    title: '<i>Error Generating PDF</i>',
//                                                                    type: 'error',
//                                                                    showCancelButton: false,
//                                                                    confirmButtonText:
//                                                                            'OK'
//                                                                })
//
//                                                            } else {
//
//                                                                swal({
//                                                                    width: '250',
//                                                                    title: "PDF  Generated!",
//                                                                    text: "Please download here",
//                                                                    showCancelButton: !0,
//                                                                    confirmButtonClass: "btn btn-success",
//                                                                    cancelButtonClass: "btn btn-danger m-l-10",
//                                                                    confirmButtonText: 'Download',
//                                                                    preConfirm: function() {
//
//
//                                                                        var l = window.location;
//                                                                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                                                                        window.location.href = base_url + "/ATM/parameter/download.jsp?fName=" + data[0].fname + "&fPath=" + data[0].fpath;
//                                                                    }
//
//                                                                });
//
//                                                            }
//                                                        }
//                                                );
//                                    },
//                                    exportOptions: {
//                                        columns: ':visible',
//                                        search: 'applied',
//                                        order: 'applied'
//                                    }
//                                }
//                            ],
//                            "oLanguage": {
//                                "sSearch": "Search:"
//                            }
//                        });
//            })
//            $('#modal-antivirus').modal({
//                show: true
//            });
//
//        }
//        chart.render();
//    });
//});