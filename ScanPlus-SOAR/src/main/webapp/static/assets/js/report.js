function createShiftCharts(data) {
    // Process data for charts
    const shiftTypeCounts = {};
    const shiftTimeDistribution = {};
    
    // Process data for charts
    data.forEach(item => {
        // Count shift types
        if (shiftTypeCounts[item.shiftType]) {
            shiftTypeCounts[item.shiftType]++;
        } else {
            shiftTypeCounts[item.shiftType] = 1;
        }
        
        // Count shift times
        if (shiftTimeDistribution[item.shiftTime]) {
            shiftTimeDistribution[item.shiftTime]++;
        } else {
            shiftTimeDistribution[item.shiftTime] = 1;
        }
    });
    
    // Prepare data for charts
    const pieChartData = [];
    const pieColors = ['#4A90E2', '#50E3C2', '#F5A623', '#D0021B', '#9013FE', '#BD10E0', '#7ED321'];
    
    let colorIndex = 0;
    for (const type in shiftTypeCounts) {
        pieChartData.push({
            name: type,
            y: shiftTypeCounts[type],
            color: pieColors[colorIndex % pieColors.length]
        });
        colorIndex++;
    }
    
    const barChartCategories = Object.keys(shiftTimeDistribution);
    const barChartData = [];
    
    
    colorIndex = 0;
    for (const category of barChartCategories) {
        barChartData.push({
            name: category,
            y: shiftTimeDistribution[category],
            color: ['#4A90E2', '#50E3C2', '#F5A623', '#D0021B', '#9013FE', '#BD10E0'][colorIndex % 6]
        });
        colorIndex++;
    }
    

    Highcharts.chart('pieChartContainer', {
        chart: {
            type: 'pie',
            backgroundColor: '#13152a', 
            style: {
                fontFamily: 'Arial, sans-serif'
            },
            borderRadius: 10,
            spacing: [30, 30, 30, 30],
            height: 450 
        },
        title: {
            text: 'Shift Time Distribution',
                style: {
                    color: '#e97531',
                    fontWeight: 'bold',
                    fontSize: '10px' 
                }
            },
           
     
        tooltip: {
            headerFormat: '',
            pointFormat: '{point.name}: {point.percentage:.1f}%',
            backgroundColor: 'rgba(30, 35, 64, 0.9)',
            borderWidth: 0,
            style: {
                color: '#ffffff'
            }
        },
        accessibility: {
            point: {
                valueSuffix: '%'
            }
        },
        legend: {
            enabled: true,
            layout: 'horizontal',
            align: 'center',
            verticalAlign: 'bottom',
            itemStyle: {
                color: '#ffffff',
                fontSize: '14px',
                fontWeight: 'normal'
            },
            symbolRadius: 0, 
            itemMarginTop: 5,
            itemMarginBottom: 5,
            itemDistance: 20
        },
        credits: {
            enabled: false
        },
        plotOptions: {
            pie: {
                allowPointSelect: false,
                cursor: 'pointer',
                borderWidth: 0,
                colors: [
                    '#4A90E2', '#50E3C2', '#F5A623', 
                    '#D0021B', '#9013FE', '#BD10E0'
                ],
                dataLabels: {
                    enabled: true,
                    distance: -35,
                    format: '{point.percentage:.1f}%',
                    filter: {
                        property: 'percentage',
                        operator: '>',
                        value: 4
                    },
                    style: {
                        color: '#ffffff',
                        textOutline: 'none',
                        fontWeight: 'normal',
                        fontSize: '14px'
                    }
                },
                showInLegend: true,
                innerSize: '80%',
                center: ['48%', '30%'],
                size: '60%', 
                states: {
                    hover: {
                        brightness: 0.1
                    }
                }
            }
        },
        series: [{
            name: 'Shift Types',
            colorByPoint: true,
            data: pieChartData
        }],
        exporting: {
            enabled: false
        }
    });
    
   
    setTimeout(function() {
       
        const pieChart = $('#pieChartContainer').highcharts();
        if (pieChart) {
       
            const centerX = pieChart.plotLeft + pieChart.plotWidth / 2;
            const centerY = pieChart.plotTop + pieChart.plotHeight / 2;
            
           
            pieChart.renderer.text('Shift Type', centerX, centerY - 10)
                .attr({
                    align: 'center',
                    zIndex: 10
                })
                .css({
                    color: '#ffffff',
                    fontSize: '16px',
                    fontWeight: 'bold'
                })
                .add();
        }
    }, 200);
   
    
    Highcharts.chart('barChartContainer', {
        chart: {
            type: 'column',
            backgroundColor: '#13152a', 
            style: {
                fontFamily: 'Arial, sans-serif'
            },
            borderRadius: 10,
            spacing: [30, 30, 30, 30],
            height: 300
        },
        title: {
            text: 'Shift Time Distribution',
            style: {
                color: '#e97531',
                fontWeight: 'bold',
                fontSize: '20px' 
            }
        },
        xAxis: {
            categories: barChartCategories,
            labels: {
                style: {
                    color: '#ffffff',
                    fontSize: '13px' 
                },
                rotation: -45,
                align: 'right'
            },
            lineColor: '#2d3250',
            tickColor: '#2d3250'
        },
        yAxis: {
            min: 0,
            title: {
                text: 'Number of Employees',
                style: {
                    color: '#ffffff',
                    fontSize: '14px' 
                }
            },
            labels: {
                style: {
                    color: '#ffffff',
                    fontSize: '12px'
                }
            },
            gridLineColor: 'rgba(45, 50, 80, 0.6)',
            gridLineDashStyle: 'dash'
        },
        legend: {
            enabled: false
        },
        tooltip: {
            headerFormat: '<span style="font-size:14px;font-weight:bold">{point.key}</span><table>',
            pointFormat: '<tr><td style="padding:3px"><b>Employees:</b> </td>' +
                       '<td style="padding:3px;text-align:right"><b>{point.y}</b></td></tr>',
            footerFormat: '</table>',
            backgroundColor: 'rgba(30, 35, 64, 0.9)',
            borderWidth: 0,
            style: {
                color: '#ffffff'
            },
            useHTML: true
        },
        plotOptions: {
            column: {
                borderRadius: 5,
                borderWidth: 0,
                pointPadding: 0.2,
                maxPointWidth: 35, 
                groupPadding: 0.1 
            }
        },
        series: [{
            name: 'Shift Times',
            data: barChartData
        }],
        credits: {
            enabled: false
        },
        exporting: {
            enabled: false
        }
    });
    
    setTimeout(function() {
        document.getElementById('pieChartContainer').classList.add('chart-loaded');
        document.getElementById('barChartContainer').classList.add('chart-loaded');
    }, 100);
}
function initShiftReportFeatures() {
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) {
        fileInput.addEventListener("change", function () {
            if (fileInput.files.length > 0) {
                fileInput.classList.add("selected");
            } else {
                fileInput.classList.remove("selected");
            }
        });
    }
    
    $('#uploadForm').on('submit', function (e) {
        e.preventDefault();
        var formData = new FormData(this);
        var l = window.location;
        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
        var uploadUrl = base_url + "/dashboard/uploadShiftReport";
        
       
        $('#result').html('<p class="text-info">Uploading and processing file...</p>');
        
        $.ajax({
            url: uploadUrl,
            type: 'POST',
            data: formData,
            contentType: false,
            processData: false,
            success: function (response) {
                $('#result').html('<p>' + response + '</p>');
                loadEmployeeShiftTable(); 
            },
            error: function () {
                $('#result').html('<p class="text-danger">Error uploading file.</p>');
            }
        });
    });
}

function loadEmployeeShiftTable() {
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/dashboard/getEmployeeShiftDetails";
    
    $.ajax({
        type: 'GET',
        url: serviceUrl,
        dataType: 'json',
        beforeSend: function() {
            $('#pieChartContainer').addClass('chart-loading');
            $('#barChartContainer').addClass('chart-loading');
        },
        success: function (data) {
            $('#Listing_Copy').DataTable({
                lengthChange: false,
                pageLength: 10,
                data: data,
                destroy: true,
                responsive: true,
                autoWidth: false,
                columns: [
                    { data: 'employeeName' },
                    { data: 'shiftDate' },
                    { data: 'shiftType' },
                    { data: 'shiftTime' }
                ],
                "dom": '<"top"f>rt<"bottom"ip>',
                "language": {
                    "search": "Search:",
                    "paginate": {
                        "next": "Next",
                        "previous": "Previous"
                    },
                    "info": "Showing _START_ to _END_ of _TOTAL_ entries"
                },
                "drawCallback": function() {
                    $('.dataTables_paginate > .pagination').addClass('pagination-sm');
                }
            });
          
            if ($('#pieChartContainer').length > 0 && $('#barChartContainer').length > 0) {
                createShiftCharts(data);
            } else {
                console.error('Chart containers not found');
            }
        },
        error: function () {
            console.error('Error loading shift data');
            $('#pieChartContainer').html('<div class="text-center py-5"><p>Unable to load chart data</p></div>');
            $('#barChartContainer').html('<div class="text-center py-5"><p>Unable to load chart data</p></div>');
        },
        complete: function() {
            // Remove loading class
            $('#pieChartContainer').removeClass('chart-loading');
            $('#barChartContainer').removeClass('chart-loading');
        }
    });
}

$(document).ready(function () {
    initShiftReportFeatures();
    loadEmployeeShiftTable();
});