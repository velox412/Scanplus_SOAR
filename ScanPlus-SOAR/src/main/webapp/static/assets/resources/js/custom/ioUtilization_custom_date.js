window.onload = function() {
//    alert("Hi");
    getIO();
};
setInterval(function() {
    getIO();
}, 50000);

function  getIO() {
    $('#preloader').show();
//    alert("Hi");
    $.ajax({
        type: 'POST',
        url: 'ioutilization_custome_date',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val()
            + "&fromdate=" + $('#fromdate').val()
            + "&todate=" + $('#todate').val(),
        success: function(jsondata_1) {

            $('.dategraph').show();
            $('.icmpform').hide();
            $('.snmpform').hide();
            $('#preloader').fadeOut(3000);

            document.getElementById("avg_io_reads").innerHTML = jsondata_1.values.avg_io_reads;
            document.getElementById("max_io_reads").innerHTML = jsondata_1.values.max_io_reads;
            document.getElementById("min_io_reads").innerHTML = jsondata_1.values.min_io_reads;

            document.getElementById("avg_io_writes").innerHTML = jsondata_1.values.avg_io_writes;
            document.getElementById("max_io_writes").innerHTML = jsondata_1.values.max_io_writes;
            document.getElementById("min_io_writes").innerHTML = jsondata_1.values.min_io_writes;
//            alert(jsondata_1.latency)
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
                        load: function() {
                            this.setTitle(null, {
                                text: 'I/O Read/Write ' + (new Date() - start) + 'ms'
                                        // text: 'IN OUT Traffic ' + (new Date() - start) + 'ms'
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
                        text: 'I/O Utilization'
                    }
                },

                subtitle: {
                    text: 'IO Read Write' // dummy text to reserve space for dynamic subtitle
                },
                series: [
                    {
                        name: 'IO Write',
                        data: jsondata_1.graph.io_writes_array,
                        showInNavigator: true,
                        //  pointStart: data.pointStart,
                        //    pointInterval: data.pointInterval,
                        tooltip: {
                            valueDecimals: 1,
                            valueSuffix: 'kbps'
                        }

                    },
                    {
                        name: 'IO Read',
                        data: jsondata_1.graph.io_reads__array,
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