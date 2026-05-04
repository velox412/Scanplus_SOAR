// Function to update timerange display in cards
function updateTimerangeDisplay(time) {
    // Map time parameters to display text
    const timeDisplayMap = {
        'Today': 'Today',
        '1w': 'This Week',
        '15m': 'Last 15 Min',
        '30m': 'Last 30 Min',
        '1h': 'Last 1 Hour',
        '24h': 'Last 24 Hours',
        '7d': 'Last 7 Days',
        '30d': 'Last 30 Days',
        '90d': 'Last 90 Days',
        '1y': 'Last 1 Year',
        '24d': 'Last 24 Days'
    };
    
    const displayText = timeDisplayMap[time] || time;
    
    // Update all timerange displays
    $('.timerange-display').text(displayText);
}

window.onload = function() {
    // Initialize with Today's data
    OpenCloseCount("Today");
    getMTTER();
    HighestRiskChart();
    onclickdropdwn("Today");

    function HighestRiskChart() {
        var l = window.location;
        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
        var serviceUrl = base_url + "/dashboard/getMTTData";

        $.ajax({
            type: 'GET',
            url: serviceUrl,
            dataType: 'json',
        }).done(function(sourcedata) {
            var allData = sourcedata[1];
            if (JSON.stringify(sourcedata) == "[]") {
                var lineChart02 = 'No Data Available';
                $('#lineChart').text(lineChart02);
            }
            else {
                getLineChart(allData);
            }
        });
    }

    function getLineChart(eventdata) {
        var legendData = eventdata;
        if ($("#lineChart").length) {
            var pieCharteventCanvas6 = $("#lineChart").get(0).getContext("2d");
            var all = [];
            var name = [];

            for (var i = 0; i < eventdata.length; i++) {
                all[i] = eventdata[i]['avg'];
                name[i] = eventdata[i]['date'];
            }

            var lineChartData = {
                labels: name,
                datasets: [{
                    label: "MTTD/MTTR Data",
                    data: all,
                    borderColor: 'rgb(112, 204, 220)',
                    backgroundColor: 'rgba(112, 204, 220, 0.3)',
                    borderWidth: 2,
                    pointRadius: 5,
                    pointBackgroundColor: 'rgba(220, 38, 127, 255)',
                    pointBorderColor: 'white',
                    fill: false
                }]
            };

            var existingChart = Chart.getChart(pieCharteventCanvas6);
            if (existingChart) {
                existingChart.destroy();
            }

            var lineChart = new Chart(pieCharteventCanvas6, {
                type: 'line',
                data: lineChartData,
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        x: {
                            title: {
                                display: true,
                                text: 'Date',
                                color: 'white',
                                font: {
                                    size: 14
                                }
                            },
                            ticks: {
                                font: { size: 12 },
                                color: "white"
                            }
                        },
                        y: {
                            title: {
                                display: true,
                                text: 'Average',
                                color: 'white',
                                font: {
                                    size: 14
                                }
                            },
                            ticks: {
                                font: { size: 12 },
                                color: "white"
                            },
                            beginAtZero: true
                        }
                    },
                    elements: {
                        line: {
                            tension: 0.3
                        }
                    },
                    plugins: {
                        legend: {
                            display: true
                        },
                        title: {
                            display: false
                        },
                        tooltip: {
                            enabled: true
                        }
                    }
                }
            });
        }
    }
};

function OpenCloseCount(time2) {
    // Show loading spinners
    $('#headerspinner2').show();
    $('#headerspinner').show();
    
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/dashboard/openClosedCount";
    
    console.log("Fetching open/close counts for timerange:", time2);
    console.log("Service URL:", serviceUrl);
    
    $.ajax({
        type: 'GET',
        url: serviceUrl,
        dataType: 'json',
        data: {time: time2},
        success: function(data) {
            console.log("Received data:", data);
            
            // Hide spinners immediately
            $('#headerspinner2').hide();
            $('#headerspinner').hide();
            
            // Check if data exists and update counts
            if(data) {
                // Try different possible keys (case variations)
                var openCount = data.OpenCount || data.openCount || 0;
                var closedCount = data.ClosedCount || data.closedCount || 0;
                
                console.log("Parsed open count:", openCount);
                console.log("Parsed closed count:", closedCount);
                
                // Update the UI
                $("#OpenCount").text(openCount);
                $("#CloseCount").text(closedCount);
                
                // Update timerange display
                updateTimerangeDisplay(time2);
            } else {
                console.warn("No data received");
                $("#OpenCount").text("0");
                $("#CloseCount").text("0");
            }
        },
        error: function(xhr, status, error) {
            console.error("AJAX Error:", error);
            console.error("Status:", status);
            console.error("Response:", xhr.responseText);
            
            // Hide spinners on error
            $('#headerspinner2').hide();
            $('#headerspinner').hide();
            
            // Set default values
            $("#OpenCount").text("0");
            $("#CloseCount").text("0");
            
            // Optional: Show a subtle error message
            console.error("Failed to load alert counts");
        },
        complete: function() {
            // Ensure spinners are always hidden when request completes
            $('#headerspinner2').hide();
            $('#headerspinner').hide();
        }
    });
}

// Optional: Function to update a chart with the counts
function updateStatusChart(openCount, closedCount) {
    // If you have a chart element with id "statusChart"
    var ctx = document.getElementById('statusChart');
    if(ctx) {
        var myChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Open', 'Closed'],
                datasets: [{
                    data: [openCount, closedCount],
                    backgroundColor: [
                        '#c90202', // Open color
                        '#048d23'  // Closed color
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                    },
                    title: {
                        display: true,
                        text: 'Alert Status Distribution'
                    }
                }
            }
        });
    }
}

function getMTTER() {
    $('#mttdspinner').show();
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

    var serviceUrl = base_url + "/dashboard/getMTTData";

    $.ajax({
        type: 'GET',
        url: serviceUrl,
        dataType: 'json',
    }).done(function(data) {
    	alert(JSON.stringify(data));
        console.log("MTTD DATAA" + JSON.stringify(data));
        $('#mttdspinner').hide();
        var average = data[0][0].avgMTTD;

        $("#MTTDCount").text(average)
    });
}

function onclickdropdwn(time) {
    $('#modal-Procedure').modal('hide');

    if (time == '1w') {
        $('#selected_time').html("(This week)");
        const lastweek = new Date();
        lastweek.setDate(lastweek.getDate() - 7);
        let lastweekhours = lastweek.getHours();
        let lastweekMinutes = lastweek.getMinutes();
        let lastweekdate = lastweek.getDate();

        let lastweekmonth = lastweek.getMonth() + 1;
        let lastweekyear = lastweek.getFullYear();

        let lastweekfulldate = `${lastweekdate}-${lastweekmonth}-${lastweekyear}`;

        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();

        let hour = date.getHours();
        let Minute = date.getMinutes();

        let currentDate = `${day}-${month}-${year}`;

        if (Minute < 10) {
            Minute = '0' + Minute;
        }

        if (hour >= 12) {
            $('#datetime').html(
                lastweekfulldate + ' ' + hour + ':' + Minute + ' pm to '
                + currentDate + ' ' + hour + ':' + Minute + ' pm');
        }
        if (hour < 12) {
            $('#datetime').html(
                lastweekfulldate + ' ' + hour + ':' + Minute + ' am to '
                + currentDate + ' ' + hour + ':' + Minute + ' am');
        }

    } else if (time == '1y') {
        $('#selected_time').html("(Last 1 year)");
        const lastYear = new Date();

        // Subtract 1 year from the current date and time
        lastYear.setFullYear(lastYear.getFullYear() - 1);

        let lastYearHours = lastYear.getHours();
        let lastYearMinutes = lastYear.getMinutes();
        let lastYearDate = lastYear.getDate();

        let lastYearMonth = lastYear.getMonth() + 1;
        let lastYearYear = lastYear.getFullYear();

        let lastYearFullDate = `${lastYearDate}-${lastYearMonth}-${lastYearYear}`;

        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();

        let hour = date.getHours();
        let minute = date.getMinutes();

        if (minute < 10) {
            minute = '0' + minute;
        }

        let currentDate = `${day}-${month}-${year}`;
        if (lastYearHours >= 12) {
            $('#datetime').html(
                lastYearFullDate + ' ' + lastYearHours + ':'
                + lastYearMinutes + ' pm to  ' + currentDate + ' '
                + hour + ':' + minute + 'pm'
            );
        }

        if (lastYearHours < 12) {
            $('#datetime').html(
                lastYearFullDate + ' ' + lastYearHours + ':'
                + lastYearMinutes + ' am to  ' + currentDate + ' '
                + hour + ':' + minute + ' am'
            );
        }

    } else if (time == '15m') {
        $('#selected_time').html("(Last 15 minutes)");
        const last15Minutes = new Date();

        // Subtract 15 minutes from the current date and time
        last15Minutes.setMinutes(last15Minutes.getMinutes() - 15);

        let last15MinutesHours = last15Minutes.getHours();
        let last15MinutesMinutes = last15Minutes.getMinutes();
        let last15MinutesDate = last15Minutes.getDate();

        let last15MinutesMonth = last15Minutes.getMonth() + 1;
        let last15MinutesYear = last15Minutes.getFullYear();

        let last15MinutesFullDate = `${last15MinutesDate}-${last15MinutesMonth}-${last15MinutesYear}`;

        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();

        let hour = date.getHours();
        let minute = date.getMinutes();

        if (minute < 10) {
            minute = '0' + minute;
        }

        let currentDate = `${day}-${month}-${year}`;

        if (last15MinutesHours >= 12) {
            $('#datetime').html(
                last15MinutesFullDate + ' ' + last15MinutesHours + ':'
                + last15MinutesMinutes + ' pm  to ' + currentDate
                + ' ' + hour + ':' + minute + ' pm');
        }

        if (last15MinutesHours < 12) {
            $('#datetime').html(
                last15MinutesFullDate + ' ' + last15MinutesHours + ':'
                + last15MinutesMinutes + ' am  to ' + currentDate
                + ' ' + hour + ':' + minute + ' am');
        }

    } else if (time == '30m') {
        $('#selected_time').html("(Last 30 minutes)");
        const last30Minutes = new Date();

        // Subtract 30 minutes from the current date and time
        last30Minutes.setMinutes(last30Minutes.getMinutes() - 30);

        let last30MinutesHours = last30Minutes.getHours();
        let last30MinutesMinutes = last30Minutes.getMinutes();
        let last30MinutesDate = last30Minutes.getDate();

        let last30MinutesMonth = last30Minutes.getMonth() + 1;
        let last30MinutesYear = last30Minutes.getFullYear();

        let last30MinutesFullDate = `${last30MinutesDate}-${last30MinutesMonth}-${last30MinutesYear}`;

        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();

        let hour = date.getHours();
        let minute = date.getMinutes();

        if (minute < 10) {
            minute = '0' + minute;
        }

        let currentDate = `${day}-${month}-${year}`;

        if (hour >= 12) {
            $('#datetime').html(
                last30MinutesFullDate + ' ' + last30MinutesHours + ':'
                + last30MinutesMinutes + ' pm to ' + currentDate
                + ' ' + hour + ':' + minute + ' pm'
            );
        }

        if (hour < 12) {
            $('#datetime').html(
                last30MinutesFullDate + ' ' + last30MinutesHours + ':'
                + last30MinutesMinutes + ' am to ' + currentDate
                + ' ' + hour + ':' + minute + ' am'
            );
        }
    } else if (time == '1h') {
        $('#selected_time').html("(Last 1 hour)");
        const last1Hour = new Date();

        // Subtract 1 hour from the current date and time
        last1Hour.setHours(last1Hour.getHours() - 1);

        let last1HourHours = last1Hour.getHours();
        let last1HourMinutes = last1Hour.getMinutes();
        let last1HourDate = last1Hour.getDate();

        let last1HourMonth = last1Hour.getMonth() + 1;
        let last1HourYear = last1Hour.getFullYear();

        let last1HourFullDate = `${last1HourDate}-${last1HourMonth}-${last1HourYear}`;

        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();

        let hour = date.getHours();
        let minute = date.getMinutes();

        if (minute < 10) {
            minute = '0' + minute;
        }

        let currentDate = `${day}-${month}-${year}`;

        if (hour >= 12) {
            $('#datetime').html(
                last1HourFullDate + ' ' + last1HourHours + ':'
                + last1HourMinutes + ' pm to ' + currentDate + ' '
                + hour + ':' + minute + ' pm');
        }

        if (hour < 12) {
            $('#datetime').html(
                last1HourFullDate + ' ' + last1HourHours + ':'
                + last1HourMinutes + ' am to ' + currentDate + ' '
                + hour + ':' + minute + ' am');
        }
    } else if (time == '24h') {
        $('#selected_time').html("(Last 24 hours)");
        const last24Hours = new Date();

        // Subtract 24 hours (1 day) from the current date and time
        last24Hours.setDate(last24Hours.getDate() - 1);

        let last24HoursHours = last24Hours.getHours();
        let last24HoursMinutes = last24Hours.getMinutes();
        let last24HoursDate = last24Hours.getDate();

        let last24HoursMonth = last24Hours.getMonth() + 1;
        let last24HoursYear = last24Hours.getFullYear();

        let last24HoursFullDate = `${last24HoursDate}-${last24HoursMonth}-${last24HoursYear}`;

        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();

        let hour = date.getHours();
        let minute = date.getMinutes();

        if (minute < 10) {
            minute = '0' + minute;
        }

        let currentDate = `${day}-${month}-${year}`;

        if (hour >= 12) {
            $('#datetime').html(
                last24HoursFullDate + ' ' + last24HoursHours + ':'
                + last24HoursMinutes + ' pm to ' + currentDate
                + ' ' + hour + ':' + minute + ' pm');
        }
        if (hour < 12) {
            $('#datetime').html(
                last24HoursFullDate + ' ' + last24HoursHours + ':'
                + last24HoursMinutes + ' am to ' + currentDate
                + ' ' + hour + ':' + minute + ' am');
        }
    } else if (time == '24d') {
        $('#selected_time').html("(Last 24 days)");
        const last24Days = new Date();

        // Subtract 24 days from the current date and time
        last24Days.setDate(last24Days.getDate() - 24);

        let last24DaysHours = last24Days.getHours();
        let last24DaysMinutes = last24Days.getMinutes();
        let last24DaysDate = last24Days.getDate();

        let last24DaysMonth = last24Days.getMonth() + 1;
        let last24DaysYear = last24Days.getFullYear();

        let last24DaysFullDate = `${last24DaysDate}-${last24DaysMonth}-${last24DaysYear}`;

        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();

        let hour = date.getHours();
        let minute = date.getMinutes();

        if (minute < 10) {
            minute = '0' + minute;
        }

        let currentDate = `${day}-${month}-${year}`;

        if (hour >= 12) {
            $('#datetime').html(
                last24DaysFullDate + ' ' + last24DaysHours + ':'
                + last24DaysMinutes + ' pm to ' + currentDate + ' '
                + hour + ':' + minute + ' pm');
        }

        if (hour < 12) {
            $('#datetime').html(
                last24DaysFullDate + ' ' + last24DaysHours + ':'
                + last24DaysMinutes + ' am to ' + currentDate + ' '
                + hour + ':' + minute + ' am');
        }
    } else if (time == '7d') {
        $('#selected_time').html("(Last 7 days)");
        const last7Days = new Date();

        // Subtract 7 days from the current date and time
        last7Days.setDate(last7Days.getDate() - 7);

        let last7DaysHours = last7Days.getHours();
        let last7DaysMinutes = last7Days.getMinutes();
        let last7DaysDate = last7Days.getDate();

        let last7DaysMonth = last7Days.getMonth() + 1;
        let last7DaysYear = last7Days.getFullYear();

        let last7DaysFullDate = `${last7DaysDate}-${last7DaysMonth}-${last7DaysYear}`;

        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();

        let hour = date.getHours();
        let minute = date.getMinutes();

        if (minute < 10) {
            minute = '0' + minute;
        }

        let currentDate = `${day}-${month}-${year}`;
        if (hour >= 12) {
            $('#datetime').html(
                last7DaysFullDate + ' ' + last7DaysHours + ':'
                + last7DaysMinutes + ' pm to ' + currentDate + ' '
                + hour + ':' + minute + 'pm');
        }
        if (hour < 12) {
            $('#datetime').html(
                last7DaysFullDate + ' ' + last7DaysHours + ':'
                + last7DaysMinutes + ' am to ' + currentDate + ' '
                + hour + ':' + minute + 'am');
        }
    } else if (time == '30d') {
        $('#selected_time').html("(Last 30 days)");
        const last30Days = new Date();

        // Subtract 30 days from the current date and time
        last30Days.setDate(last30Days.getDate() - 30);

        let last30DaysHours = last30Days.getHours();
        let last30DaysMinutes = last30Days.getMinutes();
        let last30DaysDate = last30Days.getDate();

        let last30DaysMonth = last30Days.getMonth() + 1;
        let last30DaysYear = last30Days.getFullYear();

        let last30DaysFullDate = `${last30DaysDate}-${last30DaysMonth}-${last30DaysYear}`;

        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();

        let hour = date.getHours();
        let minute = date.getMinutes();

        if (minute < 10) {
            minute = '0' + minute;
        }

        let currentDate = `${day}-${month}-${year}`;
        if (hour >= 12) {
            $('#datetime').html(
                last30DaysFullDate + ' ' + last30DaysHours + ':'
                + last30DaysMinutes + ' pm to ' + currentDate + ' '
                + hour + ':' + minute + ' pm');
        }

        if (hour < 12) {
            $('#datetime').html(
                last30DaysFullDate + ' ' + last30DaysHours + ':'
                + last30DaysMinutes + ' am to ' + currentDate + ' '
                + hour + ':' + minute + ' am');
        }
    } else if (time == '90d') {
        $('#selected_time').html("(Last 90 days)");
        const last90Days = new Date();

        // Subtract 90 days from the current date and time
        last90Days.setDate(last90Days.getDate() - 90);

        let last90DaysHours = last90Days.getHours();
        let last90DaysMinutes = last90Days.getMinutes();
        let last90DaysDate = last90Days.getDate();

        let last90DaysMonth = last90Days.getMonth() + 1;
        let last90DaysYear = last90Days.getFullYear();

        let last90DaysFullDate = `${last90DaysDate}-${last90DaysMonth}-${last90DaysYear}`;

        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();

        let hour = date.getHours();
        let minute = date.getMinutes();

        if (minute < 10) {
            minute = '0' + minute;
        }

        let currentDate = `${day}-${month}-${year}`;

        if (hour >= 12) {
            $('#datetime').html(
                last90DaysFullDate + ' ' + last90DaysHours + ':'
                + last90DaysMinutes + ' pm to ' + currentDate + ' '
                + hour + ':' + minute + ' pm');
        }

        if (hour < 12) {
            $('#datetime').html(
                last90DaysFullDate + ' ' + last90DaysHours + ':'
                + last90DaysMinutes + ' am to ' + currentDate + ' '
                + hour + ':' + minute + ' am');
        }
    } else {
        $('#selected_time').html("(Today)");
        const date = new Date();

        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();

        let hour = date.getHours();
        let Minute = date.getMinutes();

        let currentDate = `${day}-${month}-${year}`;

        if (Minute < 10) {
            Minute = '0' + Minute;
        }

        if (hour >= 12) {
            $('#datetime').html(
                currentDate + ' 00:00 pm to  ' + hour + ':' + Minute
                + ' pm');
        } else {
            $('#datetime').html(
                currentDate + ' 00:00 am to  ' + hour + ':' + Minute
                + ' am');
        }
    }

    // Show datetime span
    $('#datetime').show();
    
    // Call both functions to update table and card counts
    getData(time);
    OpenCloseCount(time);
}

function showdate_time() {
    $('#modal-Procedure').modal('show');
}

$('#closedate').on('click', function() {
    $('#modal-Procedure').modal('hide');
})

function getData(time) {
    $('#loaderrrrlist').show();
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    serviceUrl = base_url + "/dashboard/MTTRorMTTDlisting";

    $.ajax({
        url: serviceUrl,
        type: 'GET',
        dataType: 'json',
        data: '&time=' + time
    })
    .done(function(data) {
        $('#loaderrrrlist').hide();
        
        if ($.fn.DataTable.isDataTable('#Actionreport')) {
            $('#Actionreport').DataTable().clear().destroy();
        }
        
        var table = $('#Actionreport').DataTable({
            lengthChange: false,
            pageLength: 10,
            data: data,
            searching: true,
            scrollCollapse: true,
            scrollX: true,
            dom: 'Blfrtip',
            columns: [
                { data: "status", title: "Status" },
                { data: "rulename", title: "Title" },
                { data: "severity", title: "Severity" },
                { data: "dateTime", title: "Detection Time" },
                {
                    data: "dateTime",
                    title: "Closure Time",
                    render: function(data, type, row) {
                        // Show closure time ONLY for closed alerts
                        if (row.status && row.status.toString().toLowerCase() === "closed") {
                            return data; // Show timestamp only for closed alerts
                        } else {
                            return ""; // Empty for open alerts
                        }
                    }
                }
            ],
            buttons: [
                {
                    extend: 'copy',
                    title: 'Action Report',
                    exportOptions: {
                        columns: ':visible',
                        search: 'applied',
                        order: 'applied'
                    }
                },
                {
                    extend: 'print',
                    title: 'Action Report',
                    exportOptions: {
                        columns: ':visible',
                        search: 'applied',
                        order: 'applied'
                    }
                },
                {
                    extend: 'excel',
                    title: 'Action Report',
                    exportOptions: {
                        columns: ':visible',
                        search: 'applied',
                        order: 'applied'
                    }
                },
                {
                    extend: 'csv',
                    title: 'Alerts Report',
                    exportOptions: {
                        columns: ':visible',
                        order: 'applied'
                    }
                },
                {
                    text: 'JSON',
                    className: 'btn btn-primary m-t-10',
                    action: function(e, dt, button, config) {
                        var data = dt.buttons.exportData();
                        $.fn.dataTable.fileSave(
                            new Blob([JSON.stringify(data)]),
                            'Action Report.json');
                    }
                },
                {
                    text: 'RAW',
                    className: 'btn btn-primary m-t-10',
                    action: function(e, dt, button, config) {
                        var data = dt.buttons.exportData();
                        $.fn.dataTable.fileSave(
                            new Blob([JSON.stringify(data)]),
                            'Action Report.txt');
                    }
                },
                {
                    text: 'PDF',
                    extend: 'pdfHtml5',
                    className: 'btn btn-primary m-t-10',
                    filename: 'Action Report',
                    orientation: 'landscape',
                    pageSize: 'A4',
                    customize: function(doc) {
                        doc.content.splice(0, 1);
                        doc.pageMargins = [5, 60, 5, 40];
                        doc.defaultStyle.fontSize = 7;
                        doc.defaultStyle.alignment = 'center';
                        doc.styles.tableHeader.alignment = 'center';
                        doc.styles.tableHeader.fontSize = 8;
                        doc.content[0].layout = objLayout;
                        doc.content[0].table.widths = ["7%", "7%", "7%", "7%", "7%", "7%", "7%"];

                        var date1 = new Date();
                        date1 = ("00" + (date1.getMonth() + 1)).slice(-2) + "/" + 
                                ("00" + date1.getDate()).slice(-2) + "/" + 
                                date1.getFullYear();
                        var date = new Date();
                        var time = ("00" + date.getHours()).slice(-2) + ":" + 
                                   ("00" + date.getMinutes()).slice(-2) + ":" + 
                                   ("00" + date.getSeconds()).slice(-2);

                        doc['header'] = (function() {
                            return {
                                columns: [
                                    {
                                        alignment: 'left',
                                        image: veloxlogo,
                                        width: 55
                                    },
                                    {
                                        alignment: 'centre',
                                        bold: true,
                                        text: '',
                                        color: '#3a3c3e',
                                        fontSize: 12,
                                        width: 600,
                                        margin: [250, 0, 0, 0],
                                    },
                                    {
                                        alignment: 'right',
                                        fontSize: 10,
                                        color: '#3a3c3e',
                                        text: 'Generated by VELOX \n\n' + date1 + '  ' + time,
                                    }
                                ],
                                margin: [20, 8]
                            }
                        });

                        doc['footer'] = (function(page, pages) {
                            return {
                                columns: [
                                    {
                                        alignment: 'left',
                                        text: 'Velox Solution Pvt. Ltd.',
                                        fontSize: 10,
                                        color: '#3a3c3e',
                                        margin: [-14, 0]
                                    },
                                    {
                                        alignment: 'right',
                                        color: '#3a3c3e',
                                        text: [' ', {text: page.toString()}, ' / ', {text: pages.toString()}]
                                    }
                                ],
                                margin: [20, 3]
                            }
                        });
                        
                        var objLayout = {};
                        objLayout['hLineWidth'] = function(i) { return .5; };
                        objLayout['vLineWidth'] = function(i) { return .5; };
                        objLayout['hLineColor'] = function(i) { return '#aaa'; };
                        objLayout['vLineColor'] = function(i) { return '#aaa'; };
                        objLayout['paddingLeft'] = function(i) { return 4; };
                        objLayout['paddingRight'] = function(i) { return 4; };
                        doc.content[0].layout = objLayout;
                    },
                    exportOptions: {
                        search: 'applied',
                        order: 'applied'
                    }
                },
                {
                    extend: 'colvis'
                }
            ],
            select: true
        });
        
        table.buttons().container().appendTo('#viewUserList_wrapper .col-sm-6:eq(0)');
    })
    .fail(function(xhr, status, error) {
        $('#loaderrrrlist').hide();
        console.error("Error loading table data:", error);
    });
}