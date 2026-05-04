$(function()
{

//    alert("pcname..." + $('#ipaddress').val());
    Highcharts.setOptions({
        global: {
            useUTC: false
        }
    });
    // Create the chart
    Highcharts.stockChart('iocontainer', {
        chart: {
            events: {
                load: function() {
//                    alert("load");
                    // set up the updating of the chart each second
                    var series = this.series[0];
//                     alert("series.."+series)
                    var series2 = this.series[1];
//                     alert("series2.."+series2)
//                        alert("set interval"+$('#ipaddress').val());
                    setInterval(function() {
                        var cpu_val = 25;
                        var iograph = "iograph"
                        $.ajax({
                            url: iograph,
                            type: 'POST',
                            data: 'ipaddress=' + $('#ipaddress').val(),
                            success: function(data)
                            {
//                                alert("data"+data)
                                var userData = data.split("#");
                                var traffic = userData[0].split(",");
                                var out_traffic = traffic[0];
                                var in_traffic = traffic[1];


//                                var out_traffic = data.split(",");
//                                var out_traffic1 = out_traffic[0];
//                                var intraffic1 = out_traffic[1];

//                                alert("out_traffic1.."+out_traffic)
//                                alert("intraffic1.."+in_traffic)



//                                alert(in_traffic+""+out_traffic)
                                //  alert(out_traffic)
                                //    alert(in_traffic)
                                var xxx = Number(out_traffic)
//                                 alert("xxx.."+xxx);
                                var xxxx = Number(in_traffic)
//                                 alert("xxxx.."+xxxx);
                                var x = (new Date()).getTime(), // current time
                                        y = xxx;


                                series.addPoint([x, y], true, true);
                                series2.addPoint([x, xxxx], true, true);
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
        series: [
            {
                name: 'Disk Read (Kbps)',
                data: (function() {
                    // generate an array of random data
                    var data = [],
                            time = (new Date()).getTime(),
                            i;
                    for (i = -999; i <= 0; i += 1) {
                        data.push([
                            time + i * 1000,
                            Math.round(Math.random() * 0)

                                    //  10
                        ]);
                    }

                    return data;
                }())
            },
            {
                name: 'Disk Write (Kbps)',
                color: 'red',
                data: (function() {
                    // generate an array of random data
                    var data = [],
                            time = (new Date()).getTime(),
                            i;
                    for (i = -999; i <= 0; i += 1) {
                        data.push([
                            time + i * 1000,
                            Math.round(Math.random() * 0)
                                    //  20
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
        url: "ioUtilTop5Details",
        type: "POST",
        dataType: "json",
        data: 'device_name=' + $('#ipaddress').val(),
        success: function(data1) {

//           alert("data.." + JSON.stringify(data1))
            var table = $("#ioUtilizationTop5Details").dataTable().fnDestroy();
            table = $("#ioUtilizationTop5Details").DataTable({
                data: data1,
                "paging": false,
                "searching": true,
                "pageLength": 10,
                'scrollY': '400px',
                
            })
        }
    });
}

window.onload = function() {
    listing();
}

setInterval(function(){ 
    listing();
}, 3000);
