$(function() {
   
        Highcharts.setOptions({
            global: {
                useUTC: false
            }
        });

        // Create the chart
        Highcharts.stockChart('containerCPU', {
            chart: {
                events: {
                    load: function () {

                        // set up the updating of the chart each second
                        var series = this.series[0];
                        setInterval(function () {

                            var cpu_val=25;

                            $.ajax({
                                type : 'POST',
                                url :  'cpuUtilization',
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
                    var data = [],
                    time = (new Date()).getTime(),
                    i;
                    for (i = -999; i <= 0; i += 1) {
                        data.push([
                            time + i * 1000,
                            Math.round(0)
//                            Math.round(Math.random() * 100)
                            ]);
                    }
                    return data;
                }())
            },


            ]
        });

    });

function listing() {
    $.ajax({
        url: "cpuUtilTop5Details",
        type: "POST",
        dataType: "json",
        data: 'device_name=' + $('#ipaddress').val(),
        success: function(data1) {

//           alert("data.." + JSON.stringify(data1))
            var table = $("#cpuUtilizationTop5Details").dataTable().fnDestroy();
            table = $("#cpuUtilizationTop5Details").DataTable({
                data: data1,
                "paging": false,
                "searching": true,
                "pageLength": 10,
                'scrollY': '400px'
                
            });
        }
    });
}

window.onload = function() {
    listing();
}

setInterval(function(){ 
    listing();
}, 3000);