$(function() {
   
        Highcharts.setOptions({
            global: {
                useUTC: false
            }
        });

        // Create the chart
        Highcharts.stockChart('containerRAM', {
            chart: {
                events: {
                    load: function () {

                        // set up the updating of the chart each second
                        var series = this.series[0];
                        setInterval(function () {

                            var cpu_val=25;

                            $.ajax({
                                type : 'POST',
                                url :  'ramUtilization',
                                data:'ipaddress='+$('#ipaddress').val(),
                                success: function(ram)
                                {
//                                    alert("hi"+ram)
                                    var xxx = Number(ram);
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
                name: 'RAM Utilization',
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
                    return data;
                }())
            },


            ]
        });

    });
    
function listing() {
    $.ajax({
        url: "ramUtilTop5Details",
        type: "POST",
        dataType: "json",
        data: 'device_name=' + $('#ipaddress').val(),
        success: function(data1) {

//           alert("data.." + JSON.stringify(data1))
            var table = $("#ramUtilizationTop5Details").dataTable().fnDestroy();
            table = $("#ramUtilizationTop5Details").DataTable({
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
};

setInterval(function(){ 
    listing();
}, 3000);