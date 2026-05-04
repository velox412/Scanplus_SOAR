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
        url: 'ram_utilization_last24',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val()
                + "&type=" + $('#type').val(),
        success: function(jsondata_1) {

            $('.dategraph').show();
            $('.icmpform').hide();
            $('.snmpform').hide();
            $('#preloader').fadeOut(3000);

            document.getElementById("min_ram_usage").innerHTML = jsondata_1.values.min_ram_usage;
            document.getElementById("max_ram_usage").innerHTML = jsondata_1.values.max_ram_usage;
            document.getElementById("avg_ram_usage").innerHTML = jsondata_1.values.avg_ram_usage;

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
                                text: 'RAM ' + (new Date() - start) + 'ms'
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
                        text: 'RAM Utilization'
                    }
                },

                subtitle: {
                    text: 'RAM'
                },
                series: [
                    {
                        name: 'RAM Usage',
                        data: jsondata_1.graph.ram_usage_graph,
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