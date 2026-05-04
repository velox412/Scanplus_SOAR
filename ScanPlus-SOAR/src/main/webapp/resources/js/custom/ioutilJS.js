
setInterval(function() {
//        alert("nw");
    getIO();
    listing();
}, 50000);

function  getIO() {
    $('#preloader').show();
    $.ajax({
        type: 'POST',
        url: 'ioutilization',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val()
                + "&processname=" + $('#processname').val(),
        success: function(jsondata_1) {
//                        alert("iodata..." + JSON.stringify(jsondata_1));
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
                                text: 'I/O Read/Write Bytes ' + (new Date() - start) + 'ms'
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
                    text: 'IO Read Write'
                },
                series: [
                    {
                        name: 'IO Write',
                        data: jsondata_1.graph.io_writes_array,
                        showInNavigator: true,
                        tooltip: {
                            valueDecimals: 1,
                            valueSuffix: 'kbps'
                        }

                    },
                    {
                        name: 'IO Read',
                        data: jsondata_1.graph.io_reads_array,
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

window.onload = function() {


    getIO();
    listing();


};

function listing() {

    $.ajax({
        url: "ioutilizationdetails",
        type: "POST",
        dataType: "json",
        data: 'ipaddress=' + $('#ipaddress').val()
                + "&processname=" + $('#processname').val(),
        success: function(data1) {

//                        alert("data.." + JSON.stringify(data1))
            var table = $("#ioutilizationdetails").DataTable({
                data: data1,
                "paging": false,
                "searching": true,
                "pageLength": 10,
                'scrollY': '400px'
            });
        }
    });
}


$("#start").click(function() {
    $.ajax({
        url: 'ioDiscoverStart',
        type: 'post',
        data: 'ip=' + $('#ipaddress').val() + "&pid=" + $("#processname").val(),
        success: function(data1) {

        }
    });
});

$("#stop").click(function() {
    $.ajax({
        url: 'ioDiscoverStop',
        type: 'post',
        data: 'ip=' + $('#ipaddress').val() + "&pid=" + $("#processname").val(),
        success: function(data1) {

        }
    });
});