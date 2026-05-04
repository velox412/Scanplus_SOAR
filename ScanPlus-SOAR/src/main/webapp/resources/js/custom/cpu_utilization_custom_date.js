
    window.onload = function() {

    $('#preloader').show();
//    alert("Hi");
    $.ajax({
        type: 'POST',
        url: 'cpu_utilization_custom_date',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val()
            + "&fromdate=" + $('#fromdate').val()
            + "&todate=" + $('#todate').val(),
        success: function(jsondata_1) {

            $('.dategraph').show();
            $('.icmpform').hide();
            $('.snmpform').hide();
            $('#preloader').fadeOut(3000);

            document.getElementById("avg_cpu_usage").innerHTML = jsondata_1.values.avg_cpu_usage;
            document.getElementById("max_cpu_usage").innerHTML = jsondata_1.values.max_cpu_usage;
            document.getElementById("min_cpu_usage").innerHTML = jsondata_1.values.min_cpu_usage;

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
                                text: 'CPU Usage ' + (new Date() - start) + 'ms'
                                        // text: 'IN OUT Traffic ' + (new Date() - start) + 'ms'
                            });
                        }
                    },
                    zoomType: 'x'
                },
                rangeSelector: {
                    buttons: [{
                            type: 'day',
                            count: 3,
                            text: '3d'
                        }, {
                            type: 'week',
                            count: 1,
                            text: '1w'
                        }, {
                            type: 'month',
                            count: 1,
                            text: '1m'
                        }, {
                            type: 'month',
                            count: 6,
                            text: '6m'
                        }, {
                            type: 'year',
                            count: 1,
                            text: '1y'
                        }, {
                            type: 'all',
                            text: 'All'
                        }],
                    selected: 3
                },
                yAxis: {
                    title: {
                        text: 'CPU Utilization'
                    }
                },

                subtitle: {
                    text: 'CPU Utilization' // dummy text to reserve space for dynamic subtitle
                },
                series: [
                    {
                        name: 'CPU Usage',
                        data: jsondata_1.graph.cpu_usage_graph,
                        showInNavigator: true,
                        //  pointStart: data.pointStart,
                        //    pointInterval: data.pointInterval,
                        tooltip: {
                            valueDecimals: 1,
                            valueSuffix: '%'
                        }

                    },
                    
                ]

            });


        }

    });


}
