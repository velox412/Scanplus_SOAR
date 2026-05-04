

$(function()

{
   
        Highcharts.setOptions({
            global: {
                useUTC: false
            }
        });

        // Create the chart
        Highcharts.stockChart('container', {
            chart: {
                events: {
                    load: function () {

                        // set up the updating of the chart each second
                        var series = this.series[0];
                        setInterval(function () {

                            var cpu_val=25;

                            $.ajax({
                                type : 'POST',
                                url :  'cpuUtil',
                                data:'ipaddress='+$('#ipaddress').val(),
                                success: function(cpu)
                                {
//                                    alert("hi")
                                    var xxx = Number(cpu);
                                    var x = (new Date()).getTime(), // current time
                                    y =xxx;


                                    series.addPoint([x, y], true, true);
                                }
                            });


                        }, 1000);
                    }
                }
            },

            rangeSelector: {
                buttons: [{
                    count: 1,
                    type: 'minute',
                    text: '1M'
                }, {
                    count: 5,
                    type: 'minute',
                    text: '5M'
                }, {
                    type: 'all',
                    text: 'All'
                }],
                inputEnabled: false,
                selected: 0
            },

            title: {
                text: ''
            },

            exporting: {
                enabled: false
            },

            series: [{
                name: 'CPU Utilization',
                data: (function () {
                    // generate an array of random data
                    var data = [],
                    time = (new Date()).getTime(),
                    i;
                    for (i = -999; i <= 0; i += 1) {
                        data.push([
                            time + i * 1000,
                            Math.round(0)
                            ]);
                    }
                    //                                for (i = -999; i <= 0; i += 1) {
                    //                                    data.push([
                    //                                        time + i * 1000,
                    //                                        20
                    //                                    ]);
                    //                                }
                    return data;
                }())
            },


            ]
        });

    });