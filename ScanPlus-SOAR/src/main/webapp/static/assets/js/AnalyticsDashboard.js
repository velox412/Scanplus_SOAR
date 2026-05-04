
window.onload= function()
{
	getFirstPieChart();
}
function getFirstPieChart() {
//#1e1e2f
	Highcharts
			.chart(
					'pieChartdevicetypeevent',
					{
						chart : {
							type : 'column'
						},
						title : {
							text : 'Open Network Alerts',
							style: {
                            color: 'white'  
                         },
						},
						  colors: ['#ff0d0d',"#ff860d","#ffd70d","#b2ff0d"],
						exporting: { enabled: false },
						// subtitle: {
						// text: 'Source: WorldClimate.com'
						// },
						xAxis : {
							categories : [ 'Alvin Cart', 'Calvine Singlet', 'framework',
							'Security'
									 ],
							crosshair : true
						},
						yAxis : {
							min : 0,
							title : {
								text : 'Minuites'
							}
						},
						
						
						tooltip : {
							headerFormat : '<span style="font-size:10px">{point.key}</span><table>',
							pointFormat : '<tr><td style="color:{series.color};padding:0">{series.name}: </td>'
									+ '<td style="padding:0"><b>{point.y:.f} </b></td></tr>',
							footerFormat : '</table>',
							shared : true,
							useHTML : true
						},
						plotOptions : {
							column : {
								pointPadding : 0.2,
								borderWidth : 0
							},
							
           						
      						 
						},
						series : [ {
							name : 'Critical',
							data : [ 27,15,13],
							

						}, {
							name : 'MAJOR',
							data : [50, 27,34 ],
							

						}, {
							name : 'Minor',
							data : [ 67,84,55 ],
						

						}, {
							name : 'Warning',
							data : [ 70,81,76]

						}

						]
					});
					
					Highcharts.chart('container', {
  colors: ['#0d86ff', '#0ddfff', '#CD7F32'],
  chart: {
    type: 'column',
    inverted: true,
    polar: true
  },
  title: {
    text: 'Open UEBA Alerts URL Visited',
    style: {
      color: 'white'  
    },
    align: 'left'
  },
   exporting :{enabled :false},
  subtitle: {
    text: '',
    align: 'left'
  },
  tooltip: {
    outside: true
  },
  pane: {
    size: '85%',
    innerSize: '20%',
    endAngle: 270
  },
  xAxis: {
    tickInterval: 1,
    labels: {
      align: 'right',
      useHTML: true,
      allowOverlap: true,
      step: 1,
      y: 3,
      style: {
        fontSize: '13px'
      }
    },
    lineWidth: 0,
    categories: [
      'Check This Out <span class="f16"><span id="flag" class="flag no">' +
      '</span></span>',
      'Approve Invoice <span class="f16"><span id="flag" class="flag us">' +
      '</span></span>'
    ]
  },
  yAxis: {
    crosshair: {
      enabled: true,
      color: '#333'
    },
    lineWidth: 0,
    tickInterval: 25,
    reversedStacks: false,
    endOnTick: true,
    showLastLabel: true
  },
  plotOptions: {
    column: {
      stacking: 'normal',
      borderWidth: 0,
      pointPadding: 0,
      groupPadding: 0.15
    }
  },
  series: [{
    name: 'Check This Out',
    data: [148, 113]
  }, {
    name: 'Approve Invoice',
    data: [113, 122]
  }]
});
Highcharts.chart('container1', {
    colors: ['#01BAF2', '#71BF45', '#FAA74B', '#B37CD2'],
    chart: {
        type: 'pie'
    },
    accessibility: {
        point: {
            valueSuffix: '%'
        }
    },
    title: {
        text: 'Open Phishing Alerts',
        style: {
      color: 'white'  
    },
    },
     exporting :{enabled :false},
    subtitle: {
        text: ''
    },
    tooltip: {
        pointFormat: '{series.name}: <b>{point.percentage:.0f}%</b>'
    },
    plotOptions: {
        pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            dataLabels: {
                enabled: true,
                format: '{point.name}: {y} %'
            },
            showInLegend: true
        }
    },
    series: [{
        name: 'Registrations',
        colorByPoint: true,
        innerSize: '75%',
        data: [{
            name: '',
            y: 68.1
        }, {
            name: '',
            y: 11.0
        }, {
            name: '',
            y: 11.2
        }, {
            name: '',
            y: 9.7
        }]
    }]
});

}


  