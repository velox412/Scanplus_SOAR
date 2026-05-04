
setInterval(function () {
//        alert("nw");
    getNW();
    listing();
}, 50000);

function  getNW() {
    $('#preloader').show();
    $.ajax({
        type: 'POST',
        url: 'nwutilization',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val()
                + "&processname=" + $('#processname').val(),
        success: function (jsondata_1) {
//                        alert("iodata..." + JSON.stringify(jsondata_1));
            $('.dategraph').show();
            $('.icmpform').hide();
            $('.snmpform').hide();
            $('#preloader').fadeOut(3000);

            document.getElementById("avg_out_traffic").innerHTML = jsondata_1.values.avg_out_traffic;
            document.getElementById("max_out_traffic").innerHTML = jsondata_1.values.max_out_traffic;
            document.getElementById("min_out_traffic").innerHTML = jsondata_1.values.min_out_traffic;

            document.getElementById("avg_in_traffic").innerHTML = jsondata_1.values.avg_in_traffic;
            document.getElementById("max_in_traffic").innerHTML = jsondata_1.values.max_in_traffic;
            document.getElementById("min_in_traffic").innerHTML = jsondata_1.values.min_in_traffic;

            // Create a timer
            var start = +new Date();
            // Create the chart

            Highcharts.setOptions({
                global: {
                    useUTC: false
                }
            });
            Highcharts.stockChart('chartContainer', {
                chart: {
                    events: {
                        load: function () {
                            this.setTitle(null, {
                                text: 'IN OUT Traffic ' + (new Date() - start) + 'ms'
                            });
                        }
                    },
                    zoomType: 'x'
                },
                rangeSelector: {
                    buttons: [{
                            type: 'all',
                            text: 'All'
                        }],
                    selected: 3
                },
                yAxis: {
                    title: {
                        text: 'Bandwidth Utilization'
                    }
                },
                subtitle: {
                    text: 'IN OUT Traffic'
                },
                series: [
                    {
                        name: 'OUT Traffic',
                        data: jsondata_1.graph.out_traffic_array,
                        showInNavigator: true,
                        tooltip: {
                            valueDecimals: 1,
                            valueSuffix: 'kbps'
                        }

                    },
                    {
                        name: 'IN Traffic',
                        data: jsondata_1.graph.in_traffic_array,
                        showInNavigator: true,
                        tooltip: {
                            valueDecimals: 1,
                            valueSuffix: 'kbps'
                        }
                    }
                ]

            });


        }

    });


}

window.onload = function () {


    getNW();
    listing();


};
function listing() {
    
    $.ajax({
        url: "nwutilizationdetails",
        type: "POST",
        dataType: "json",
        data: 'ipaddress=' + $('#ipaddress').val()
                + "&processname=" + $('#processname').val(),
        success: function (data1) {

//                        alert("data.." + JSON.stringify(data1))
            var table = $("#nwutilizationdetails1").DataTable({
                data: data1,
                "paging": false,
                "searching": true,
                "pageLength": 10,
                'scrollY': '400px'
            });
        }
    });
}

$(function () {

    $("#SavePngButton").click(function () {


        html2canvas($("#FullDivToScreenShot"), {
            onrendered: function (canvas) {
                //alert("onrendered emthod: ")
                canvas.toBlob(function (blob) {
                    //you can changename
                    var name = "Bandwidth Graph.pdf";
                    var imgData = canvas.toDataURL(blob);
                    var doc = new jsPDF('p', 'mm');
                    doc.addImage(imgData, 'PNG', 10, 10, 205, 150);
                    doc.save(name);
                });
            }
        });
    });
});

$(function () {

    $("#SaveJPGButton").click(function () {


        html2canvas($("#FullDivToScreenShot"), {
            onrendered: function (canvas) {
                //alert("onrendered emthod: ")
                canvas.toBlob(function (blob) {
                    //you can changename
                    saveAs(blob, "Bandwidth Graph.jpeg");
                });
            }
        });
    });
});

function print_report() {
    $("#print").hide();
    $("#SavePngButton").hide();
    $("#SaveJPGButton").hide();


    window.print();
    window.location.reload();
    $("#print").show();
}

$("#start").click(function () {
    $.ajax({
        url: 'nwutilizationgraphStart',
        type: 'post',
        data: 'ip=' + $('#ipaddress').val() 
                + "&pid=" + $("#processname").val(),
        success: function (data1) {

        }
    })
})

$("#stop").click(function () {
    $.ajax({
        url: 'nwutilizationgraphStop',
        type: 'post',
        data: 'ip=' + $('#ipaddress').val() 
                + "&pid=" + $("#processname").val(),
        success: function (data1) {

        }
    })
})


