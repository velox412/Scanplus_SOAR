window.onload = function() {
    getIO();
};
setInterval(function() {
    getIO();
}, 50000);

function  getIO() {
    $('#preloader').show();
    $.ajax({
        type: 'POST',
        url: 'cpu_utilization_last24',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val()
                + "&type=" + $('#type').val(),
        success: function(jsondata_1) {

            $('.dategraph').show();
            $('.icmpform').hide();
            $('.snmpform').hide();
            $('#preloader').fadeOut(3000);

            document.getElementById("max_cpu_usage").innerHTML = jsondata_1.values.max_cpu_usage;
            document.getElementById("min_cpu_usage").innerHTML = jsondata_1.values.min_cpu_usage;
            document.getElementById("avg_cpu_usage").innerHTML = jsondata_1.values.avg_cpu_usage;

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
                                text: 'CPU ' + (new Date() - start) + 'ms'                                        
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
                        text: 'CPU Utilization'
                    }
                },

                subtitle: {
                    text: 'CPU'
                },
                series: [
                    {
                        name: 'CPU Usage',
                      //  data: jsondata_1.graph.cpu_usage_graph,
                         data: jsondata_1.graph.cpu_usage_graph,
                        showInNavigator: true,
                        tooltip: {
                            valueDecimals: 1,
                            valueSuffix: '%'
                        }

                    }

                ]

            });


        }

    });


}