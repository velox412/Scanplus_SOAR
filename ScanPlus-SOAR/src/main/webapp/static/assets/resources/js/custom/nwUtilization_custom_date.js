window.onload = function() {

    $('#preloader').show();
//    alert("Hi");
    $.ajax({
        type: 'POST',
        url: 'nwutilization_custome_date',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val()
            + "&fromdate=" + $('#fromdate').val()
            + "&todate=" + $('#todate').val(),
        success: function(jsondata_1) {

            $('.dategraph').show();
            $('.icmpform').hide();
            $('.snmpform').hide();
            $('#preloader').fadeOut(3000);

            document.getElementById("avg_in_traffic").innerHTML = jsondata_1.values.avg_in_traffic;
            document.getElementById("max_in_traffic").innerHTML = jsondata_1.values.max_in_traffic;
            document.getElementById("min_in_traffic").innerHTML = jsondata_1.values.min_in_traffic;

            document.getElementById("avg_out_traffic").innerHTML = jsondata_1.values.avg_out_traffic;
            document.getElementById("max_out_traffic").innerHTML = jsondata_1.values.max_out_traffic;
            document.getElementById("min_out_traffic").innerHTML = jsondata_1.values.min_out_traffic;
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
                                text: 'IN/OUT Traffic ' + (new Date() - start) + 'ms'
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
                        text: 'Network Utilization'
                    }
                },

                subtitle: {
                    text: 'IN/OUT Traffic' // dummy text to reserve space for dynamic subtitle
                },
                series: [
                    {
                        name: 'OUT Traffic',
                        data: jsondata_1.graph.out_traffic_array,
                        showInNavigator: true,
                        //  pointStart: data.pointStart,
                        //    pointInterval: data.pointInterval,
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


};