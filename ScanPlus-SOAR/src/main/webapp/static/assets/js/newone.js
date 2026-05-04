window.onload = function() {
	

// var eventdata=[{
// "onclick": "<a onclick='eventDetails11(\"High\");' style=\"\r\n cursor:
// pointer;\r\n\">High</a>",
// "name": "High",
// "y": 10
// }, {
// "onclick": "<a onclick='eventDetails11(\"Informational\");' style=\"\r\n
// cursor: pointer;\r\n\">Informational</a>",
// "name": "Informational",
// "y": 1
// },
// {
// "onclick": "<a onclick='eventDetails11(\"Low\");' style=\"\r\n cursor:
// pointer;\r\n\">Low</a>",
// "name": "Low",
// "y": 6
// },
// {
// "onclick": "<a onclick='eventDetails11(\"Medium\");' style=\"\r\n cursor:
// pointer;\r\n\">Medium</a>",
// "name": "Medium",
// "y": 32
// }
// ,
// {
// "onclick": "<a onclick='eventDetails11(\"Unknown\");' style=\"\r\n cursor:
// pointer;\r\n\">Unknown</a>",
// "name": "Unknown",
// "y": 1
// }
//
// ]



var eventdata1=[{
        "onclick": "<a onclick='eventDetails11(\"Closed\");' style=\"\r\n    cursor: pointer;\r\n\">Closed</a>",
        "name": "Closed",
        "y": 100
}, {
        "onclick": "<a onclick='eventDetails11(\"open\");' style=\"\r\n    cursor: pointer;\r\n\">open</a>",
        "name": "open",
        "y": 0
}]

// var eventdata2=[{
// "onclick": "<a onclick='eventDetails11(\"Positive\");' style=\"\r\n cursor:
// pointer;\r\n\">Positive</a>",
// "name": "Positive",
// "y": 90
// }, {
// "onclick": "<a onclick='eventDetails11(\"Negative\");' style=\"\r\n cursor:
// pointer;\r\n\">Negative</a>",
// "name": "Negative ",
// "y": 10
// }
// ]


// var eventdata3=[{
// "onclick": "<a onclick='eventDetails11(\"Positive\");' style=\"\r\n cursor:
// pointer;\r\n\">Positive</a>",
// "name": "Positive",
// "y": 10
// }, {
// "onclick": "<a onclick='eventDetails11(\"Negative\");' style=\"\r\n cursor:
// pointer;\r\n\">Negative</a>",
// "name": "Negative",
// "y": 90
// }
//
// ]

// var eventdata4=[{
// "onclick": "<a onclick='eventDetails11(\"Positive\");' style=\"\r\n cursor:
// pointer;\r\n\">Positive</a>",
// "name": "Positive",
// "y": 10
// }, {
// "onclick": "<a onclick='eventDetails11(\"Negative\");' style=\"\r\n cursor:
// pointer;\r\n\">Negative</a>",
// "name": "Negative",
// "y": 90
// }

// ]
var data=[{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2023-06-07",
		"Alerts1": 16874,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2023-06-06",
		"Alerts1": 10444,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2023-06-02",
		"Alerts1": 5054,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2023-05-29",
		"Alerts1": 1,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2023-04-10",
		"Alerts1": 6,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2023-01-09",
		"Alerts1": 20,
		"Warning1": 0
	},
	{
		"Emergency1": 256,
		"Error1": 856,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 54,
		"Notice1": 0,
		"Date1": "2022-10-09",
		"Alerts1": 962,
		"Warning1": 69
	},
	{
		"Emergency1": 25,
		"Error1": 0,
		"Information1": 145,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-10-08",
		"Alerts1": 569,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 69,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 256,
		"Date1": "2022-10-07",
		"Alerts1": 942,
		"Warning1": 0
	},
	{
		"Emergency1": 56,
		"Error1": 0,
		"Information1": 85,
		"Critical1": 59,
		"Debug1": 0,
		"Notice1": 96,
		"Date1": "2022-10-06",
		"Alerts1": 1404,
		"Warning1": 56
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 5,
		"Notice1": 0,
		"Date1": "2022-10-05",
		"Alerts1": 56,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 54,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-10-03",
		"Alerts1": 156,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-10-02",
		"Alerts1": 5381,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 145006,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-08-09",
		"Alerts1": 22,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-07-28",
		"Alerts1": 840,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-07-21",
		"Alerts1": 17,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-06-23",
		"Alerts1": 5,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-04-15",
		"Alerts1": 34,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 12,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-04-08",
		"Alerts1": 677,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 13,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-04-07",
		"Alerts1": 360,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-04-06",
		"Alerts1": 871,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-04-05",
		"Alerts1": 136,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-04-01",
		"Alerts1": 34,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-03-31",
		"Alerts1": 2,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-03-30",
		"Alerts1": 21,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-03-24",
		"Alerts1": 134,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-03-22",
		"Alerts1": 8,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 1,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-03-19",
		"Alerts1": 0,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 1,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 1,
		"Date1": "2022-03-16",
		"Alerts1": 0,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-03-14",
		"Alerts1": 359,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-02-24",
		"Alerts1": 1,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-02-18",
		"Alerts1": 854,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-01-31",
		"Alerts1": 136,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2022-01-28",
		"Alerts1": 358,
		"Warning1": 0
	},
	{
		"Emergency1": 0,
		"Error1": 0,
		"Information1": 0,
		"Critical1": 0,
		"Debug1": 0,
		"Notice1": 0,
		"Date1": "2021-06-30",
		"Alerts1": 37,
		"Warning1": 0
	}
]

	getDevices();
getSeverity();
getStatus();
   trialpichartfun(eventdata);
   trialpichartfun1(eventdata1);  
  // truefalsepositiveRate(eventdata2)
 // truefalsepositiveRate2(eventdata3)
// Caseclosdeby();
// TopUserBarChart(data);
   
   
   };
   
   
   
   function TopUserBarChart(caseoverdata) {

 alert("fghhhhhhhhhhhh" +caseoverdata);
				console.log(caseoverdata);
				var dataPoints = [];
				var x, y = 0;

				var dataPoints1 = [];
				var dataPoints2 = [];
				var dataPoints3 = [];
				var dataPoints4 = [];
				var dataPoints5 = [];
				var dataPoints6 = [];
				var dataPoints7 = [];
				var dataPoints8 = [];

				let chartdatalenght = 0;
				

				for (i = 0; i < chartdatalenght; i++) {

					var date_1 = data[i].Date1;
					var d1 = new Date(date_1);
					var datestring_1 = d1.getDate() + "/" + (d1.getMonth() + 1)
							+ "/" + d1.getFullYear().toString().substr(-2);

					dataPoints.push(datestring_1);

					dataPoints1.push(data[i].Emergency1);
					dataPoints2.push(data[i].Alerts1);
					dataPoints3.push(data[i].Critical1);
					dataPoints4.push(data[i].Error1);
					dataPoints5.push(data[i].Warning1);
					dataPoints6.push(data[i].Notice1);
					dataPoints7.push(data[i].Information1);
					dataPoints8.push(data[i].Debug1);

				}

				var multiAreaData = {
					labels : dataPoints,
					datasets : [ {
						label : 'Emergency',
						data : dataPoints1,
						borderColor : [ 'rgba(255, 99, 132, 0.5)' ],
						backgroundColor : [ 'rgba(255, 99, 132, 0.5)' ],
						borderWidth : 1,
						fill : true
					}, {
						label : 'Alerts',
						data : dataPoints2,
						borderColor : [ 'rgba(54, 162, 235, 0.5)' ],
						backgroundColor : [ 'rgba(54, 162, 235, 0.5)' ],
						borderWidth : 1,
						fill : true
					}, {
						label : 'Critical',
						data : dataPoints3,
						borderColor : [ 'rgba(255, 206, 86, 0.5)' ],
						backgroundColor : [ 'rgba(255, 206, 86, 0.5)' ],
						borderWidth : 1,
						fill : true
					}, {
						label : 'Error',
						data : dataPoints4,
						borderColor : [ 'rgba(153, 102, 255, 0.2)' ],
						backgroundColor : [ 'rgba(153, 102, 255, 0.2)' ],
						borderWidth : 1,
						fill : true
					}, {
						label : 'Warning',
						data : dataPoints5,
						borderColor : [ 'rgba(54, 162, 235, 1)' ],
						backgroundColor : [ 'rgba(54, 162, 235, 1)' ],
						borderWidth : 1,
						fill : true
					}, {
						label : 'Notice',
						data : dataPoints6,
						borderColor : [ 'rgba(75, 192, 192, 0.2)' ],
						backgroundColor : [ 'rgba(75, 192, 192, 0.2)' ],
						borderWidth : 1,
						fill : true
					}, {
						label : 'Information',
						data : dataPoints7,
						borderColor : [ 'rgba(255, 159, 64, 0.2)' ],
						backgroundColor : [ 'rgba(255, 159, 64, 0.2)' ],
						borderWidth : 1,
						fill : true
					}, {
						label : 'Debug',
						data : dataPoints8,
						borderColor : [ 'rgba(75, 192, 192, 1)' ],
						backgroundColor : [ 'rgba(75, 192, 192, 1)' ],
						borderWidth : 1,
						fill : true
					} ]
				};

				var multiAreaOptions = {
					legend : {

						display : true,
						position : "right",
						labels : {
							fontColor : "white",
							fontSize : 8,
							usePointStyle : true,
							boxWidth : 7,

						},
					},
					plugins : {
						filler : {
							propagate : true
						}
					},
					elements : {
						point : {
							radius : 0
						}
					},
					scales : {
						xAxes : [ {
							gridLines : {

								color : "rgba(204, 204, 204,0.1)"
							}
						} ],
						yAxes : [ {
							gridLines : {
								color : "rgba(204, 204, 204,0.1)"
							}
						} ]
					}
				}

				if ($("#areaChart2").length) {
					var multiAreaCanvas = $("#areaChart2").get(0).getContext(
							"2d");
					var multiAreaChart = new Chart(multiAreaCanvas, {
						type : 'line',
						data : multiAreaData,
						options : multiAreaOptions
					});
				}	
}
   
   
   
   
   
   
   
   
   
   
   
   
   
   
// Highcharts.chart('mypiechart', {
// chart : {
// plotBackgroundColor : null,
// plotBorderWidth : null,
// plotShadow : false,
// type : 'pie'
// },
// title : {
// align: 'center',
// text : ' Severity',
// style: {
// color: 'white'
// }
// },
// exporting :{enabled :false},
// tooltip : {
// pointFormat : '{series.name}: <b>{point.percentage:.1f}</b>'
// },
//
// plotOptions : {
// pie : {
// allowPointSelect : true,
// cursor : 'pointer',
// dataLabels : {
// enabled : false,
// format : '<b>{point.name}</b>: {point.percentage:.1f} '
// }
// }
// },
//		
// credits: {
// enabled: false
// },
//		
// series : [ {
// innerSize : '80%',
//
// name : '',
// borderRadius : 5,
//
// colorByPoint : true,
// data : [ {
// name : 'Low',
// y : 20,
//
// }, {
// name : 'Medium',
// y : 42
// }
// , {
// name : 'High',
// y : 20
// }, {
// name : 'Informational',
// y : 12
// }, {
// name : 'Unknown',
// y : 6
// }
//			
// ]
// } ]
// });
//	
// var options1 = {
// responsive : true,
// title : {
// display : false,
// position : "top",
// text : "Student A",
// fontSize : 20,
// fontColor : "#FFA500"
// },
// legend : {
// display : false,
// position : "bottom",
// labels : {
// fontColor : "#454545",
// //fontColor : "#008000",
// fontSize : 16
// }
// }
// };
// var data1 = {
// labels : [ "HTML", "CSS", "JS", "Java", "SQL" ],
// // labels : allSubject,
// datasets : [ {
// label : "Subject",
// data : [ 43, 32, 20, 38, 41 ],
// // data : allScore,
// backgroundColor : [ "#DEB887", "#A9A9A9", "#DC143C", "#F4A460",
// "#2E8B57" ],
// borderColor : [ "#454545", "#454545", "#454545", "#454545", "#454545" ],
// borderWidth : [ 1, 1, 1, 1, 1 ]
// } ]
//
//	
// };
//	
	
	// // true and false
	
// Highcharts.chart('secondpiechart', {
// chart : {
// plotBackgroundColor : null,
// plotBorderWidth : null,
// plotShadow : false,
// type : 'pie'
//			
// },
// title : {
// align: 'center',
// text : 'Status' ,
// style: {
// color: 'white'
// }
// },
// exporting :{enabled :false},
// tooltip : {
// pointFormat : '{series.name}: <b>{point.percentage:.1f}</b>'
// },
//
// plotOptions : {
// pie : {
// allowPointSelect : true,
// cursor : 'pointer',
// dataLabels : {
// enabled : false,
// format : '<b>{point.name}</b>: {point.percentage:.1f} '
// }
// }
// },
// credits: {
// enabled: false
// },
// series : [ {
// innerSize : '80%',
//
// name : 'Status',
// borderRadius : 5,
//
// colorByPoint : true,
// data : [ {
// name : 'Incomplete Status',
// y : 0,
// colors: ['#ff6600'],
//
//
// }, {
// name : 'complete Status',
// y : 100,
// colors: ['#ff6600'],
// } ]
// } ]
// });
//	
//	
//
// var options1 = {
// responsive : true,
// title : {
// display : true,
// position : "top",
// text : "Student A",
// fontSize : 20,
// fontColor : "#F0E68C"
// },
// legend : {
// display : false,
// position : "bottom",
// labels : {
// // fontColor : "#454545",
// fontColor : "#FFD700",
// fontSize : 16
// }
// }
// };
// var data1 = {
// labels : [ "HTML", "CSS", "JS", "Java", "SQL" ],
// // labels : allSubject,
// datasets : [ {
// label : "Subject",
// data : [ 43, 32, 20, 38, 41 ],
// // data : allScore,
// backgroundColor : [ "#DEB887", "#A9A9A9", "#DC143C", "#F4A460",
// "#2E8B57" ],
// borderColor : [ "#3336FF", "#3336FF", "#3336FF", "#3336FF", "#3336FF" ],
// borderWidth : [ 1, 1, 1, 1, 1 ]
// } ]
//
//	
// };
	
	
	
	



// // start
Highcharts.chart('thirdpiechart', {
    chart: {
        type: 'column'
    },
    
    
    title: {
        align: 'center',
        text: 'Case Closed By' ,
         style: {
          color: 'white',
           fontSize: '14px',
}        
    },
    subtitle: {
        align: 'left',
        text: ''
    },
    accessibility: {
        announceNewData: {
            enabled: true
        }
    },
    xAxis: {
        type: 'category',
        labels : {

         style : {
            color : 'white' 
                                                                                                 
                }
               }
    },
    yAxis: {
        title: {
            text: ''
        },
    },
    legend: {
        enabled: false
    },
    plotOptions: {
        series: {
            borderWidth: 0,
            dataLabels: {
                enabled: true,
                format: '{point.y:.1f}%'
            }
        }
    },
     exporting :{enabled :false},
     
     credits: {
                        enabled: false
                },

    tooltip: {
        headerFormat: '<span style="font-size:11px">{series.name}</span><br>',
        pointFormat: '<span style="color:{point.color}">{point.name}</span>: <b>{point.y:.2f}%</b> of total<br/>'
    },

    series: [
        {
            name: 'Closed By',
            colorByPoint: true,
            

            data: [
                {
                    name: 'Shahid',
                    y: 50.00,
                    drilldown: ''
                },
                {
                    name: 'Affan',
                    y: 25.00,
                    drilldown: ''
                },
                {
                    name: 'Sagar',
                    y: 20.00,
                    drilldown: ''
                },
                {
                    name: 'Swapnil',           
                    y: 5.00,
                    drilldown: ''
                },
               
              
               
            ]
        }
    ],
    drilldown: {
        breadcrumbs: {
            position: {
                align: 'right'
            }
        },
        series: [
            {
                name: 'Chrome',
                id: 'Chrome',
                data: [
                    [
                        'v65.0',
                        0.1
                    ],
                    [
                        'v64.0',
                        1.3
                    ],
                    [
                        'v63.0',
                        53.02
                    ],
                    [
                        'v62.0',
                        1.4
                    ],
                    [
                        'v61.0',
                        0.88
                    ],
                    [
                        'v60.0',
                        0.56
                    ],
                    [
                        'v59.0',
                        0.45
                    ],
                    [
                        'v58.0',
                        0.49
                    ],
                    [
                        'v57.0',
                        0.32
                    ],
                    [
                        'v56.0',
                        0.29
                    ],
                    [
                        'v55.0',
                        0.79
                    ],
                    [
                        'v54.0',
                        0.18
                    ],
                    [
                        'v51.0',
                        0.13
                    ],
                    [
                        'v49.0',
                        2.16
                    ],
                    [
                        'v48.0',
                        0.13
                    ],
                    [
                        'v47.0',
                        0.11
                    ],
                    [
                        'v43.0',
                        0.17
                    ],
                    [
                        'v29.0',
                        0.26
                    ]
                ]
            },
            {
                name: 'Firefox',
                id: 'Firefox',
                data: [
                    [
                        'v58.0',
                        1.02
                    ],
                    [
                        'v57.0',
                        7.36
                    ],
                    [
                        'v56.0',
                        0.35
                    ],
                    [
                        'v55.0',
                        0.11
                    ],
                    [
                        'v54.0',
                        0.1
                    ],
                    [
                        'v52.0',
                        0.95
                    ],
                    [
                        'v51.0',
                        0.15
                    ],
                    [
                        'v50.0',
                        0.1
                    ],
                    [
                        'v48.0',
                        0.31
                    ],
                    [
                        'v47.0',
                        0.12
                    ]
                ]
            },
            {
                name: 'Internet Explorer',
                id: 'Internet Explorer',
                data: [
                    [
                        'v11.0',
                        6.2
                    ],
                    [
                        'v10.0',
                        0.29
                    ],
                    [
                        'v9.0',
                        0.27
                    ],
                    [
                        'v8.0',
                        0.47
                    ]
                ]
            },
            {
                name: 'Safari',
                id: 'Safari',
                data: [
                    [
                        'v11.0',
                        3.39
                    ],
                    [
                        'v10.1',
                        0.96
                    ],
                    [
                        'v10.0',
                        0.36
                    ],
                    [
                        'v9.1',
                        0.54
                    ],
                    [
                        'v9.0',
                        0.13
                    ],
                    [
                        'v5.1',
                        0.2
                    ]
                ]
            },
            {
                name: 'Edge',
                id: 'Edge',
                data: [
                    [
                        'v16',
                        2.6
                    ],
                    [
                        'v15',
                        0.92
                    ],
                    [
                        'v14',
                        0.4
                    ],
                    [
                        'v13',
                        0.1
                    ]
                ]
            },
            {
                name: 'Opera',
                id: 'Opera',
                data: [
                    [
                        'v50.0',
                        0.96
                    ],
                    [
                        'v49.0',
                        0.82
                    ],
                    [
                        'v12.1',
                        0.14
                    ]
                ]
            }
        ]
    }
});



Highcharts.chart('caseovertime', {
    chart: {
        type: 'area',
        inverted: true,
        
    },
    title: {
        text: ' Cases By Source Over Time',
         align: 'center',
          style: {
          color: 'white',
           fontSize: '14px',
}
    },
    
   colors: ['#99de40', '#4bc0c0', '#e83e8e'],  // 99de40 /// #897140 #4bc0c0
												// #e83e8e
    accessibility: {
        keyboardNavigation: {
            seriesNavigation: {
                mode: 'serialize'
            }
        }
    },
    tooltip: {
        pointFormat: '&#8226; {series.name}: <b>{point.y}</b>'
    },
    legend: {
        layout: 'vertical',
        align: 'right',
        verticalAlign: 'top',
        x: 0,
        y: 0,
        floating: true,
        borderWidth: 1,
        backgroundColor:
            Highcharts.defaultOptions.legend.backgroundColor || '#13152a'
    },
       
    yAxis: {	
       labels: {
         format: '{text}%',            
		style : {
		color : 'white' 
		}
  },       
        title: {
            text: ''
        }
    }, 
    plotOptions: {
        series: {
            pointStart: 2,
             pointEnd: 10 ,
        },
        area: {
            fillOpacity: 2
        }
    },
    exporting :{enabled :false},
    credits: {
                        enabled: false
                },
 series: [{
        name: 'Affan',
        data: [16.44, 20.89, 22.40, 28.03, 19.52, 25.49, 44.46, 60.44]  // 119.44
    }, {
        name: 'Shahid',
        data: [9.49, 19.08, 26.88, 39.94, 55.01, 69.65, 94.17, 35.93]  // 129.93
    },
    {
        name: 'Sagar',
        data: [15.49, 20, 21.88, 23.94, 35.01, 59.65, 64.17, 81.93]  // 91.93
    }
    ]


});








// function caseovertime()
// {
// Highcharts.chart('caseovertime', {
// chart: {
// type: 'area',
// inverted: true,
//        
// },
// title: {
// text: ' Cases By Source Over Time',
// align: 'center',
// style: {
// color: 'white'
// }
// },
// accessibility: {
// keyboardNavigation: {
// seriesNavigation: {
// mode: 'serialize'
// }
// }
// },
// tooltip: {
// pointFormat: '&#8226; {series.name}: <b>{point.y}</b>'
// },
// legend: {
// layout: 'vertical',
// align: 'right',
// verticalAlign: 'top',
// x: -150,
// y: 100,
// floating: true,
// borderWidth: 1,
// backgroundColor:
// Highcharts.defaultOptions.legend.backgroundColor || '#FFFFFF'
// },
// yAxis: {
// labels: {
// format: '{text}:AM'
// },
//        
// title: {
// text: ''
// }
// },
// plotOptions: {
// series: {
// pointStart: 15
// },
// area: {
// fillOpacity: 2
// }
// },
// exporting :{enabled :false},
// credits: {
// enabled: false
// },
// series: [{
// name: '',
// data: [11.44, 14.89, 21.40, 34.03, 51.52, 70.49, 94.46, 129.44]
// }, {
// name: '',
// data: [5.49, 12.08, 26.88, 39.94, 55.01, 69.65, 84.17, 117.93]
// },
// {
// name: '',
// data: [5.49, 17, 26.88, 3.94, 25.01, 69.65, 34.17, 1.93]
// }
// ]
// });
//
// }


// Highcharts.chart('twad1', {
// chart : {
// plotBackgroundColor : null,
// plotBorderWidth : null,
// plotShadow : false,
// type : 'pie'
// },
// exporting :{enabled :false},
// tooltip : {
// pointFormat : '{series.name}: <b>{point.percentage:.1f}</b>'
// },
//
// plotOptions : {
// pie : {
// allowPointSelect : true,
// cursor : 'pointer',
// dataLabels : {
// enabled : false,
// format : '<b>{point.name}</b>: {point.percentage:.1f} '
// }
// }
// },
// series : [ {
// innerSize : '95%',
//
// name : '',
// borderRadius : 5,
//
// colorByPoint : true,
// data : [ {
// name : 'siem1',
// y : 12,
//
// }, {
// name : 'siem2',
// y : 88
// } ]
// } ]
// });
//
//	
// Highcharts.chart('twad2', {
// chart : {
// plotBackgroundColor : null,
// plotBorderWidth : null,
// plotShadow : false,
// type : 'pie'
// },
// exporting :{enabled :false},
// tooltip : {
// pointFormat : '{series.name}: <b>{point.percentage:.1f}</b>'
// },
//
// plotOptions : {
// pie : {
// allowPointSelect : true,
// cursor : 'pointer',
// dataLabels : {
// enabled : false,
// format : '<b>{point.name}</b>: {point.percentage:.1f} '
// }
// }
// },
// credits: {
// enabled: false
// },
// series : [ {
// innerSize : '95%',
//
// name : '',
// borderRadius : 5,
//
// colorByPoint : true,
// data : [ {
// name : 'siem1',
// y : 88,
//
// }, {
// name : 'siem2',
// y : 12
// } ]
// } ]
// });
 
	
	
  





//
// function validchart()
// {
//
// const dataPrev = {
// 2020: [
// ['South Korea', 9],
// ['Japan', 12],
// ['Australia', 8],
// ['Germany', 17],
// ['Russia', 19],
// ['China', 26],
// ['Great Britain', 27],
// ['United States', 46]
// ],
// 2016: [
// ['South Korea', 13],
// ['Japan', 7],
// ['Australia', 8],
// ['Germany', 11],
// ['Russia', 20],
// ['China', 38],
// ['Great Britain', 29],
// ['United States', 47]
// ],
// 2012: [
// ['South Korea', 13],
// ['Japan', 9],
// ['Australia', 14],
// ['Germany', 16],
// ['Russia', 24],
// ['China', 48],
// ['Great Britain', 19],
// ['United States', 36]
// ],
// 2008: [
// ['South Korea', 9],
// ['Japan', 17],
// ['Australia', 18],
// ['Germany', 13],
// ['Russia', 29],
// ['China', 33],
// ['Great Britain', 9],
// ['United States', 37]
// ],
// 2004: [
// ['South Korea', 8],
// ['Japan', 5],
// ['Australia', 16],
// ['Germany', 13],
// ['Russia', 32],
// ['China', 28],
// ['Great Britain', 11],
// ['United States', 37]
// ],
// 2000: [
// ['South Korea', 7],
// ['Japan', 3],
// ['Australia', 9],
// ['Germany', 20],
// ['Russia', 26],
// ['China', 16],
// ['Great Britain', 1],
// ['United States', 44]
// ]
// };
//
// const data = {
// 2020: [
// ['South Korea', 6],
// ['Japan', 27],
// ['Australia', 17],
// ['Germany', 10],
// ['Russia', 20],
// ['China', 38],
// ['Great Britain', 22],
// ['United States', 39]
// ],
// 2016: [
// ['South Korea', 9],
// ['Japan', 12],
// ['Australia', 8],
// ['Germany', 17],
// ['Russia', 19],
// ['China', 26],
// ['Great Britain', 27],
// ['United States', 46]
// ],
// 2012: [
// ['South Korea', 13],
// ['Japan', 7],
// ['Australia', 8],
// ['Germany', 11],
// ['Russia', 20],
// ['China', 38],
// ['Great Britain', 29],
// ['United States', 47]
// ],
// 2008: [
// ['South Korea', 13],
// ['Japan', 9],
// ['Australia', 14],
// ['Germany', 16],
// ['Russia', 24],
// ['China', 48],
// ['Great Britain', 19],
// ['United States', 36]
// ],
// 2004: [
// ['South Korea', 9],
// ['Japan', 17],
// ['Australia', 18],
// ['Germany', 13],
// ['Russia', 29],
// ['China', 33],
// ['Great Britain', 9],
// ['United States', 37]
// ],
// 2000: [
// ['South Korea', 8],
// ['Japan', 5],
// ['Australia', 16],
// ['Germany', 13],
// ['Russia', 32],
// ['China', 28],
// ['Great Britain', 11],
// ['United States', 37]
// ]
// };
//
// const countries = [{
// name: 'South Korea',
// flag: 'kr',
// color: 'rgb(207, 36, 39)'
// }, {
// name: 'Japan',
// flag: 'jp',
// color: 'rgb(201, 36, 39)'
// }, {
// name: 'Australia',
// flag: 'au',
// color: 'rgb(0, 85, 180)'
// }, {
// name: 'Germany',
// flag: 'de',
// color: 'rgb(0, 1, 0)'
// }, {
// name: 'Russia',
// flag: 'ru',
// color: 'rgb(240, 240, 240)'
// }, {
// name: 'China',
// flag: 'cn',
// color: 'rgb(255, 217, 68)'
// }, {
// name: 'Great Britain',
// flag: 'gb',
// color: 'rgb(0, 82, 180)'
// }, {
// name: 'United States',
// flag: 'us',
// color: 'rgb(215, 0, 38)'
// }];
//
//
// const getData = data => data.map((country, i) => ({
// name: country[0],
// y: country[1],
// color: countries[i].color
// }));
//
// const chart = Highcharts.chart('thirdpiechart', {
// chart: {
// type: 'column'
// },
// exporting :{enabled :false},
// title: {
// text: ' ',
// align: 'left'
// },
// subtitle: {
// text: ' <a ' +
// 'href="https://olympics.com/en/olympic-games/tokyo-2020/medals"' +
// 'target="_blank">Olympics</a>',
// align: 'left'
// },
// plotOptions: {
// series: {
// grouping: false,
// borderWidth: 0
// }
// },
// credits: {
// enabled: false
// },
// legend: {
// enabled: false
// },
// tooltip: {
// shared: true,
// headerFormat: '<span style="font-size: 15px">{point.point.name}</span><br/>',
// pointFormat: '<span style="color:{point.color}">\u25CF</span> {series.name}:
// <b>{point.y} medals</b><br/>'
// },
// xAxis: {
// type: 'category',
// accessibility: {
// description: 'Countries'
// },
// max: 4,
// labels: {
// useHTML: true,
// animate: true,
// formatter: ctx => {
// let flag;
//
// countries.forEach(function (country) {
// if (country.name === ctx.value) {
// flag = country.flag;
// }
// });
//
// return `${flag.toUpperCase()}<br><span class="f32">
// <span class="flag ${flag}"></span>
// </span>`;
// },
// style: {
// textAlign: 'center'
// }
// }
// },
// yAxis: [{
// title: {
// text: 'Gold medals'
// },
// showFirstLabel: false
// }],
// series: [{
// color: 'rgba(158, 159, 163, 0.5)',
// pointPlacement: -0.2,
// linkedTo: 'main',
// data: dataPrev[2020].slice(),
// name: '2016'
// }, {
// name: '2020',
// id: 'main',
// dataSorting: {
// enabled: true,
// matchByName: true
// },
// dataLabels: [{
// enabled: true,
// inside: true,
// style: {
// fontSize: '16px'
// }
// }],
// data: getData(data[2020]).slice()
// }],
// exporting: {
// allowHTML: true
// }
// });
//
// const locations = [
// {
// city: 'Tokyo',
// year: 2020
// }, {
// city: 'Rio',
// year: 2016
// }, {
// city: 'London',
// year: 2012
// }, {
// city: 'Beijing',
// year: 2008
// }, {
// city: 'Athens',
// year: 2004
// }, {
// city: 'Sydney',
// year: 2000
// }
// ];
//
// locations.forEach(location => {
// const btn = document.getElementById(location.year);
//
// btn.addEventListener('click', () => {
//
// document.querySelectorAll('.buttons button.active')
// .forEach(active => {
// active.className = '';
// });
// btn.className = 'active';
//
// chart.update({
// title: {
// text: 'Summer Olympics ' + location.year +
// ' - Top 5 countries by Gold medals'
// },
// subtitle: {
// text: ' ' +
// (location.year - 4) + ' - Source: <a
// href="https://olympics.com/en/olympic-games/' +
// (location.city.toLowerCase()) + '-' + (location.year) + '/medals"
// target="_blank">Olympics</a>'
// },
// series: [{
// name: location.year - 4,
// data: dataPrev[location.year].slice()
// }, {
// name: location.year,
// data: getData(data[location.year]).slice()
// }]
// }, true, false, {
// duration: 800
// });
// });
// });
// }
//

// function lastchart()
// {
//
// Highcharts.chart('truefalse', {
// chart : {
// plotBackgroundColor : null,
// plotBorderWidth : null,
// plotShadow : false,
// type : 'pie'
// },
// exporting :{enabled :false},
// tooltip : {
// pointFormat : '{series.name}: <b>{point.percentage:.1f}</b>'
// },
//		
// credits: {
// enabled: false
// },
//
// plotOptions : {
// pie : {
// allowPointSelect : true,
// cursor : 'pointer',
// dataLabels : {
// enabled : false,
// format : '<b>{point.name}</b>: {point.percentage:.1f} '
// }
// }
// },
// series : [ {
// innerSize : '80%',
//
// name : '',
// borderRadius : 5,
//
// colorByPoint : true,
// data : [ {
// name : 'siem1',
// y : 15,
//
// }, {
// name : 'siem2',
// y : 85
// } ]
// } ]
// });
//	
// var options1 = {
// responsive : true,
// title : {
// display : true,
// position : "top",
// text : "Student A",
// fontSize : 20,
// fontColor : "#111"
// },
// legend : {
// display : false,
// position : "bottom",
// labels : {
// // fontColor : "#454545",
// fontColor : "#333",
// fontSize : 16
// }
// }
// };
// var data1 = {
// labels : [ "HTML", "CSS", "JS", "Java", "SQL" ],
// // labels : allSubject,
// datasets : [ {
// label : "Subject",
// data : [ 43, 32, 20, 38, 41 ],
// // data : allScore,
// backgroundColor : [ "#DEB887", "#A9A9A9", "#DC143C", "#F4A460",
// "#2E8B57" ],
// borderColor : [ "#454545", "#454545", "#454545", "#454545", "#454545" ],
// borderWidth : [ 1, 1, 1, 1, 1 ]
// } ]
//
//	
// };
	
//	
// Highcharts.chart('secondpiechart', {
// chart : {
// plotBackgroundColor : null,
// plotBorderWidth : null,
// plotShadow : false,
// type : 'pie'
// },
// exporting :{enabled :false},
// tooltip : {
// pointFormat : '{series.name}: <b>{point.percentage:.1f}</b>'
// },
//
// plotOptions : {
// pie : {
// allowPointSelect : true,
// cursor : 'pointer',
// dataLabels : {
// enabled : false,
// format : '<b>{point.name}</b>: {point.percentage:.1f} '
// }
// }
// },
// series : [ {
// innerSize : '80%',
//
// name : '',
// borderRadius : 5,
//
// colorByPoint : true,
// data : [ {
// name : 'siem1',
// y : 0,
//
// }, {
// name : 'siem2',
// y : 100,
// } ]
// } ]
// });
//	
// var options1 = {
// responsive : true,
// title : {
// display : true,
// position : "top",
// text : "Student A",
// fontSize : 20,
// fontColor : "#111"
// },
// legend : {
// display : false,
// position : "bottom",
// labels : {
// // fontColor : "#454545",
// fontColor : "#333",
// fontSize : 16
// }
// }
// };
// var data1 = {
// labels : [ "HTML", "CSS", "JS", "Java", "SQL" ],
// // labels : allSubject,
// datasets : [ {
// label : "Subject",
// data : [ 43, 32, 20, 38, 41 ],
// // data : allScore,
// backgroundColor : [ "#DEB887", "#A9A9A9", "#DC143C", "#F4A460",
// "#2E8B57" ],
// borderColor : [ "#454545", "#454545", "#454545", "#454545", "#454545" ],
// borderWidth : [ 1, 1, 1, 1, 1 ]
// } ]
//
//	
// };

// }



// function myfunction12()
// {
//	
//	
// Highcharts.chart('adadadff', {
// chart : {
// plotBackgroundColor : null,
// plotBorderWidth : null,
// plotShadow : false,
// type : 'pie'
//			
// },
// title : {
// text : ' True/ False Positive Rate' ,
// align: 'center',
// style: {
// color: 'white'
// }
//							
// },
// exporting :{enabled :false},
// tooltip : {
// pointFormat : '{series.name}: <b>{point.percentage:10%}</b>'
// },
//
// plotOptions : {
// pie : {
// allowPointSelect : true,
// cursor : 'pointer',
// dataLabels : {
// enabled : false,
// format : '<b>{point.name}</b>: {point.percentage:10%} '
// }
// }
// },
//		
// credits: {
// enabled: false
// },
// series : [ {
// innerSize : '80%',
//
// name : 'Status',
// borderRadius : 5,
//
// colorByPoint : true,
// data : [
// {
//				
// name : 'False Positive',
// y : 10,
//				
//
// },
// {
//				
// name : 'False Positive',
// y : 60,
//				
//
// }, {
// name : 'False Negative',
// y : 30,
// } ]
// } ]
// });
//	
// var options1 = {
// responsive : true,
// title : {
// display : true,
// position : "top",
// text : "Student A",
// fontSize : 20,
// fontColor : "#6869"
// },
// legend : {
// display : false,
// position : "bottom",
// labels : {
// // fontColor : "#454545",
// fontColor : "#FFD700",
// fontSize : 16
// }
// }
// };
// var data1 = {
// labels : [ "HTML", "CSS", "JS" ],
// // labels : allSubject,
// datasets : [ {
// label : "Subject",
// data : [ 43, 32, 20, 38, 41 ],
// // data : allScore,
// backgroundColor : [ "#DC143C", "#78655",
// "#2E8B57" ],
// borderColor : [ "#FFEBCD", "#FFEBCD", "#FFEBCD", "##FFEBCD", "#FFEBCD" ],
// borderWidth : [ 1, 1, 1, 1, 1 ]
// } ]
//
//
//	
// };
	



//
// Highcharts.chart('adadadff', {
// chart: {
// type: 'pie'
// },
// title: {
// text: 'True/False Positive Rate',
// style: {
// color: 'white'
// }
//        
// },
// plotOptions: {
// pie: {
// innerSize: '80%' // Adjust the innerSize to create a donut chart
// }
// },
// credits: {
// enabled: false
// },
// exporting :{enabled :false},
// series: [{
// name: 'Rate %',
// data: [
// ['True Positive', 90],
// ['False Negative', 10]
// ]
// }]
// });
//
//
//
//
// Highcharts.chart('adadadff1', {
// chart: {
// type: 'pie'
// },
// title: {
// text: 'True/False Positive Rate',
// style: {
// color: 'white'
// }
//        
// },
// plotOptions: {
// pie: {
// innerSize: '80%' // Adjust the innerSize to create a donut chart
// }
// },
// credits: {
// enabled: false
// },
// exporting :{enabled :false},
// series: [{
// name: 'Rate %',
// data: [
// ['True Positive', 10],
// ['False Negative', 90]
// ]
// }]
// });



// Highcharts.chart('adadadff1', {
// chart : {
// plotBackgroundColor : null,
// plotBorderWidth : null,
// plotShadow : false,
// type : 'pie'
//			
// },
// title : {
// text : ' True/ False Positive Rate',
// align: 'center',
// style: {
// color: 'white'
// }
// },
// exporting :{enabled :false},
// tooltip : {
// pointFormat : '{series.name}: <b>{point.percentage:90%}</b>'
// },
//
// plotOptions : {
// pie : {
// allowPointSelect : true,
// cursor : 'pointer',
// dataLabels : {
// enabled : false,
// format : '<b>{point.name}</b>: {point.percentage:10%} '
// }
// }
// },
// credits: {
// enabled: false
// },
// series : [ {
// innerSize : '80%',
//
// name : 'Status',
// borderRadius : 5,
//
// colorByPoint : true,
// data : [ {
// name : 'False Positive',
// y : 10,
//				
//
// }, {
// name : 'False Negative',
// y : 90,
// } ]
// } ]
// });
//	
// var options1 = {
// responsive : true,
// title : {
// display : true,
// position : "top",
// text : "Student A",
// fontSize : 20,
// fontColor : "#F0E68C"
// },
// legend : {
// display : false,
// position : "bottom",
// labels : {
// // fontColor : "#454545",
// fontColor : "#FFD700",
// fontSize : 16
// }
// }
// };
// var data1 = {
// labels : [ "HTML", "CSS", "JS", "Java", "SQL" ],
// // labels : allSubject,
// datasets : [ {
// label : "Subject",
// data : [ 43, 32, 20, 38, 41 ],
// // data : allScore,
// backgroundColor : [ "#DEB887", "#A9A9A9", "#DC143C", "#6869",
// "#2E8B57" ],
// borderColor : [ "#FFEBCD", "#FFEBCD", "#FFEBCD", "##FFEBCD", "#FFEBCD" ],
// borderWidth : [ 1, 1, 1, 1, 1 ]
// } ]
//
//	
// };
	
	
// }



// severity function

function trialpichartfun(eventdata) {
	var legendData;


	legendData = eventdata;
// alert(JSON.stringify(legendData))
	if ($("#pieChartevent").length) {
		var pieCharteventCanvas6 = $("#pieChartevent").get(0).getContext("2d");
		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		for (i = 0; i < eventdata.length; i++) {
			// text1 = dest_portdata[i]['y'] ;

			all[i] = eventdata[i]['y'];
			name[i] = eventdata[i]['name'] + ' (' + eventdata[i]['y'] + ')'
		}
		var doughnutPiehostData7 = {
			indexLabel : "#percent%",
			innerRadius : "10%",
			indexLabelPlacement : "inside",
			datasets : [ {
				data : all,
				backgroundColor : [

				// test 'rgba(214, 213, 168, 0.9)',

				'rgb(	112, 204, 220)', 'rgba(220, 38, 127, 255)',
						'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
						'rgba(18, 163, 180, 255)', 'rgba(47, 75, 124, 255)',
						'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)',
						'rgba(0, 65, 68, 255)', 'rgba(249, 93, 106, 255)',

				],
				borderColor : [

				'rgba(	112, 204, 220, 0.5)', 'rgba(220, 38, 127, 0.5)',
						'rgba(149, 209, 60,0.5)', 'rgba(60,109,240,0.5)',
						'rgba(18, 163, 180, 0.5)', 'rgba(47, 75, 124, 0.5)',
						'rgba(137, 162, 246, 0.5)', 'rgba(55, 157, 60, 0.5)',
						'rgba(0, 65, 68, 0.5)', 'rgba(249, 93, 106, 0.5)',

				],

			} ],

			labels : name
		};
		var pieChartevent = new Chart(
				pieCharteventCanvas6,
				{
					type : 'doughnut',
					data : doughnutPiehostData7,

					options : {
						cutout : '80%',
						radius : '90%',
						aspectRatio : 2,
						responsive : false,
						maintainAspectRatio : false,
						animation : {
							animateScale : true,
							animateRotate : true,

						},

						plugins : {
							legend : {
								display : false,
								position : "right",

								labels : {
									fontColor : "white",
									fontSize : 12,
									usePointStyle : true,
									boxWidth : 6,

								},
								onClick : function(event, legendItem) {
									// alert('ok')
									// alert(e)

									var myJSON = JSON.stringify(legendItem);
									// alert(myJSON)
									var s = legendItem['text'];
									var s2 = s.indexOf("(");
									var res = s.substring(0, s2);
									// alert(res)
									onclickInfo("impact_host", s);
								},
							},
							title : {
								display : false,
								position : "top",
								fontSize : 23,
								fontColor : "white"
							},
							tooltips : {
								custom : function(tooltip) {
									if (!tooltip)
										return;
								},

							},

							onHover : function(event, elements) {
								$("#pieChartevent").css("cursor",
										elements[0] ? "pointer" : "default");
							},
							onClick : function(e) {
								var activePoints = pieChartevent
										.getElementsAtEvent(e);
								// var myJSON =
								// JSON.stringify(pieChartdevicetypeevent.getElementsAtEvent(e));
								// alert(activePoints[0])
								if (activePoints[0]) {
									var chartData = activePoints[0]['_chart'].config.data;
									var idx = activePoints[0]['_index'];
									// alert(idx)
									var label = chartData.labels[idx];
									var value = chartData.datasets[0].data[idx];

									var url = "http://example.com/?label="
											+ label + "&value=" + value;
									// console.log(url);
									// alert(url);
									onclickInfo("impact_host", label);
								}
							}

						}
					},

				});

		ConvertToTableEvent(legendData);
		if (pieChartevent.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieChartevent'), {
				type : 'pie',
				data : {

					datasets : [ {
						backgroundColor : [ 'rgba(255,255,255,0)', // #4765a0.

						],

						data : [ 1 ]
					} ]
				},
				options : {
					title : {
						display : false,
						text : 'no data'
					}
				}
			});
		}
	}
// $('#headerspinner6').hide();
}


function ConvertToTableEvent(jData) {

	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Severity";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Count";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "name") {

		}

	}

	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for ( var index in arrJSON[i]) {
			if (index === "name") {

			} else {
				$tableTr.append($('<td class="customeTable"/>').html(
						arrJSON[i][index]));
			}
		}
		$table.append($tableTr);
	}
	$('#legendTableevent').append($table);

}








// ////////// Status

function trialpichartfun1(eventdata1) {
	var legendData;


	legendData = eventdata1;
// alert(JSON.stringify(legendData))
	if ($("#pieCharthost").length) {
		var pieCharteventCanvas6 = $("#pieCharthost").get(0).getContext("2d");
		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		for (i = 0; i < eventdata1.length; i++) {
			// text1 = dest_portdata[i]['y'] ;

			all[i] = eventdata1[i]['y'];
			name[i] = eventdata1[i]['name'] + ' (' + eventdata1[i]['y'] + ')'
		}
		var doughnutPiehostData7 = {
			indexLabel : "#percent%",
			innerRadius : "10%",
			indexLabelPlacement : "inside",
			datasets : [ {
				data : all,
				backgroundColor : [

				// test 'rgba(214, 213, 168, 0.9)',

// 'rgb( 112, 204, 220)', 'rgba(220, 38, 127, 255)',
// 'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
// 'rgba(18, 163, 180, 255)', 'rgba(47, 75, 124, 255)',
// 'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)',
// 'rgba(0, 65, 68, 255)', 'rgba(249, 93, 106, 255)',
   '#99de40', 
				],
				borderColor : [

				'rgba(	112, 204, 220, 0.5)', 'rgba(220, 38, 127, 0.5)',
						'rgba(149, 209, 60,0.5)', 'rgba(60,109,240,0.5)',
						'rgba(18, 163, 180, 0.5)', 'rgba(47, 75, 124, 0.5)',
						'rgba(137, 162, 246, 0.5)', 'rgba(55, 157, 60, 0.5)',
						'rgba(0, 65, 68, 0.5)', 'rgba(249, 93, 106, 0.5)',
            
				],

			} ],

			labels : name
		};
		
		
		var pieChartevent = new Chart(
				pieCharteventCanvas6,
				{
					type : 'doughnut',
					data : doughnutPiehostData7,

					options : {
						cutout : '80%',
						radius : '90%',
						aspectRatio : 2,
						responsive : false,
						maintainAspectRatio : false,
						animation : {
							animateScale : true,
							animateRotate : true,

						},

						plugins : {
							legend : {
								display : false,
								position : "right",

								labels : {
									fontColor : "white",
									fontSize : 12,
									usePointStyle : true,
									boxWidth : 6,

								},
								onClick : function(event, legendItem) {
									// alert('ok')
									// alert(e)

									var myJSON = JSON.stringify(legendItem);
									// alert(myJSON)
									var s = legendItem['text'];
									var s2 = s.indexOf("(");
									var res = s.substring(0, s2);
									// alert(res)
									onclickInfo("impact_host", s);
								},
							},
							title : {
								display : false,
								position : "top",
								fontSize : 23,
								fontColor : "white"
							},
							tooltips : {
								custom : function(tooltip) {
									if (!tooltip)
										return;
								},

							},

							onHover : function(event, elements) {
								$("#pieCharthost").css("cursor",
										elements[0] ? "pointer" : "default");
							},
							onClick : function(e) {
								var activePoints = pieChartevent
										.getElementsAtEvent(e);
								// var myJSON =
								// JSON.stringify(pieChartdevicetypeevent.getElementsAtEvent(e));
								// alert(activePoints[0])
								if (activePoints[0]) {
									var chartData = activePoints[0]['_chart'].config.data;
									var idx = activePoints[0]['_index'];
									// alert(idx)
									var label = chartData.labels[idx];
									var value = chartData.datasets[0].data[idx];

									var url = "http://example.com/?label="
											+ label + "&value=" + value;
									// console.log(url);
									// alert(url);
									onclickInfo("impact_host", label);
								}
							}

						}
					},

				});

		ConvertToTableEvent12(legendData);
		if (pieChartevent.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieCharthost'), {
				type : 'pie',
				data : {

					datasets : [ {
						backgroundColor : [ 'rgba(255,255,255,0)', // #4765a0.
                        
						],

						data : [ 1 ]
					} ]
				},
				options : {
					title : {
						display : false,
						text : '100%'
					}
				}
			});
		}
	}
// $('#headerspinner6').hide();
}


function ConvertToTableEvent12(jData) {

	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Status";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Percentage";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "name") {

		}

	}

	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for ( var index in arrJSON[i]) {
			if (index === "name") {

			} else {
				$tableTr.append($('<td class="customeTable"/>').html(
						arrJSON[i][index]));
			}
		}
		$table.append($tableTr);
	}

	$('#legendTablehost').append($table);

}




// // true / false
//
// function truefalsepositiveRate(eventdata2) {
// var legendData;
//
//
// legendData = eventdata2;
//
// if ($("#pieChartDestination").length) {
// var pieCharteventCanvas6 = $("#pieChartDestination").get(0).getContext("2d");
// var i;
// var text1;
// var all = new Array();
// var name = new Array();
// for (i = 0; i < eventdata2.length; i++) {
// // text1 = dest_portdata[i]['y'] ;
//
// all[i] = eventdata2[i]['y'];
// name[i] = eventdata2[i]['name'] + ' (' + eventdata2[i]['y'] + ')'
// }
// var doughnutPiehostData7 = {
// indexLabel : "#percent%",
// innerRadius : "10%",
// indexLabelPlacement : "inside",
// datasets : [ {
// data : all,
// backgroundColor : [
//
// // test 'rgba(214, 213, 168, 0.9)',
//
// 'rgb( 112, 204, 220)', 'rgba(220, 38, 127, 255)',
// 'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
// 'rgba(18, 163, 180, 255)', 'rgba(47, 75, 124, 255)',
// 'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)',
// 'rgba(0, 65, 68, 255)', 'rgba(249, 93, 106, 255)',
//
// ],
// borderColor : [
//
// 'rgba( 112, 204, 220, 0.5)', 'rgba(220, 38, 127, 0.5)',
// 'rgba(149, 209, 60,0.5)', 'rgba(60,109,240,0.5)',
// 'rgba(18, 163, 180, 0.5)', 'rgba(47, 75, 124, 0.5)',
// 'rgba(137, 162, 246, 0.5)', 'rgba(55, 157, 60, 0.5)',
// 'rgba(0, 65, 68, 0.5)', 'rgba(249, 93, 106, 0.5)',
//
// ],
//
// } ],
//
// labels : name
// };
// var pieChartevent = new Chart(
// pieCharteventCanvas6,
// {
// type : 'doughnut',
// data : doughnutPiehostData7,
//
// options : {
// cutout : '80%',
// radius : '90%',
// aspectRatio : 2,
// responsive : false,
// maintainAspectRatio : false,
// animation : {
// animateScale : true,
// animateRotate : true,
//
// },
//
// plugins : {
// legend : {
// display : false,
// position : "right",
//
// labels : {
// fontColor : "white",
// fontSize : 12,
// usePointStyle : true,
// boxWidth : 6,
//
// },
// onClick : function(event, legendItem) {
// // alert('ok')
// // alert(e)
//
// var myJSON = JSON.stringify(legendItem);
// // alert(myJSON)
// var s = legendItem['text'];
// var s2 = s.indexOf("(");
// var res = s.substring(0, s2);
// // alert(res)
// onclickInfo("impact_host", s);
// },
// },
// title : {
// display : false,
// position : "top",
// fontSize : 23,
// fontColor : "white"
// },
// tooltips : {
// custom : function(tooltip) {
// if (!tooltip)
// return;
// },
//
// },
//
// onHover : function(event, elements) {
// $("#pieChartDestination").css("cursor",
// elements[0] ? "pointer" : "default");
// },
// onClick : function(e) {
// var activePoints = pieChartevent
// .getElementsAtEvent(e);
// // var myJSON =
// // JSON.stringify(pieChartdevicetypeevent.getElementsAtEvent(e));
// // alert(activePoints[0])
// if (activePoints[0]) {
// var chartData = activePoints[0]['_chart'].config.data;
// var idx = activePoints[0]['_index'];
// // alert(idx)
// var label = chartData.labels[idx];
// var value = chartData.datasets[0].data[idx];
//
// var url = "http://example.com/?label="
// + label + "&value=" + value;
// // console.log(url);
// // alert(url);
// onclickInfo("impact_host", label);
// }
// }
//
// }
// },
//
// });
//
// ConvertToTableEventForHost(legendData);
//
// // var myLegendContainerhost = document
// // .getElementById("legendevent");
// //
// // myLegendContainerhost.innerHTML =
// // pieChartevent
// // .generateLegend();
// // const data = pieChartevent.data;
// //
// // var legendItems = myLegendContainerhost
// // .getElementsByTagName('li');
// //
// // for (var i = 0; i < legendItems.length; i +=
// // 1) {
// // legendItems[i].addEventListener("click",
// // legendClickCallback, false);
// //
// // }
// //
// // function legendClickCallback(event) {
// // event = event || window.event;
// //
// // var target = event.target
// // || event.srcElement;
// //
// // while (target.nodeName !== 'LI') {
// // target = target.parentElement;
// // }
// //
// // var parent = target.parentElement;
// //
// // var chartId = parseInt(parent.classList[0]
// // .split("-")[0], 10);
// //
// // var chart = Chart.instances[chartId];
// //
// // var index = Array.prototype.slice.call(
// // parent.children).indexOf(target);
// //
// //
// //
// // var meta = pieChartevent.getDatasetMeta(0);
// // // console.log(meta);
// // var item = meta.data[index];
// // console.log(data.labels[index])
// // var label = data.labels[index];
// // onclickInfo("impact_host", label);
// //
// // pieChartevent.update();
// // }
//
// if (pieChartevent.data.datasets[0].data[0] === undefined) {
// new Chart(document.getElementById('pieChartDestination'), {
// type : 'pie',
// data : {
//
// datasets : [ {
// backgroundColor : [ 'rgba(255,255,255,0)', // #4765a0.
//
// ],
//
// data : [ 1 ]
// } ]
// },
// options : {
// title : {
// display : false,
// text : 'no data'
// }
// }
// });
// }
// }
// // $('#headerspinner6').hide();
// }


function ConvertToTableEventForHost(jData) {

	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Rate";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Percentage";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "name") {

		}

	}

// $table.append($headerTr);
// for (var i = 0; i < arrJSON.length; i++) {
// var $tableTr = $('<tr class="customeTable"/>');
// for ( var index in arrJSON[i]) {
// if (index === "name") {
//
// } else {
// $tableTr.append($('<td class="customeTable"/>').html(
// arrJSON[i][index]));
// }
// }
// $table.append($tableTr);
// }
//
// $('#legendTableDestination').append($table);

}






//	
// function truefalsepositiveRate2(eventdata3)
// {
// var legendData;
//
//
// legendData = eventdata3;
//
// if ($("#pieChartsource").length) {
// var pieCharteventCanvas6 = $("#pieChartsource").get(0).getContext("2d");
// var i;
// var text1;
// var all = new Array();
// var name = new Array();
// for (i = 0; i < eventdata3.length; i++) {
// // text1 = dest_portdata[i]['y'] ;
//
// all[i] = eventdata3[i]['y'];
// name[i] = eventdata3[i]['name'] + ' (' + eventdata3[i]['y'] + ')'
// }
// var doughnutPiehostData7 = {
// indexLabel : "#percent%",
// innerRadius : "10%",
// indexLabelPlacement : "inside",
// datasets : [ {
// data : all,
// backgroundColor : [
//
// // test 'rgba(214, 213, 168, 0.9)',
//
// 'rgb( 112, 204, 220)', 'rgba(220, 38, 127, 255)',
// 'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
// 'rgba(18, 163, 180, 255)', 'rgba(47, 75, 124, 255)',
// 'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)',
// 'rgba(0, 65, 68, 255)', 'rgba(249, 93, 106, 255)',
//
// ],
// borderColor : [
//
// 'rgba( 112, 204, 220, 0.5)', 'rgba(220, 38, 127, 0.5)',
// 'rgba(149, 209, 60,0.5)', 'rgba(60,109,240,0.5)',
// 'rgba(18, 163, 180, 0.5)', 'rgba(47, 75, 124, 0.5)',
// 'rgba(137, 162, 246, 0.5)', 'rgba(55, 157, 60, 0.5)',
// 'rgba(0, 65, 68, 0.5)', 'rgba(249, 93, 106, 0.5)',
//
// ],
//
// } ],
//
// labels : name
// };
// var pieChartevent = new Chart(
// pieCharteventCanvas6,
// {
// type : 'doughnut',
// data : doughnutPiehostData7,
//
// options : {
// cutout : '80%',
// radius : '90%',
// aspectRatio : 2,
// responsive : false,
// maintainAspectRatio : false,
// animation : {
// animateScale : true,
// animateRotate : true,
//
// },
//
// plugins : {
// legend : {
// display : false,
// position : "right",
//
// labels : {
// fontColor : "white",
// fontSize : 12,
// usePointStyle : true,
// boxWidth : 6,
//
// },
// onClick : function(event, legendItem) {
// // alert('ok')
// // alert(e)
//
// var myJSON = JSON.stringify(legendItem);
// // alert(myJSON)
// var s = legendItem['text'];
// var s2 = s.indexOf("(");
// var res = s.substring(0, s2);
// // alert(res)
// onclickInfo("impact_host", s);
// },
// },
// title : {
// display : false,
// position : "top",
// fontSize : 23,
// fontColor : "white"
// },
// tooltips : {
// custom : function(tooltip) {
// if (!tooltip)
// return;
// },
//
// },
//
// onHover : function(event, elements) {
// $("#pieChartsource").css("cursor",
// elements[0] ? "pointer" : "default");
// },
// onClick : function(e) {
// var activePoints = pieChartevent
// .getElementsAtEvent(e);
// // var myJSON =
// // JSON.stringify(pieChartdevicetypeevent.getElementsAtEvent(e));
// // alert(activePoints[0])
// if (activePoints[0]) {
// var chartData = activePoints[0]['_chart'].config.data;
// var idx = activePoints[0]['_index'];
// // alert(idx)
// var label = chartData.labels[idx];
// var value = chartData.datasets[0].data[idx];
//
// var url = "http://example.com/?label="
// + label + "&value=" + value;
// // console.log(url);
// // alert(url);
// onclickInfo("impact_host", label);
// }
// }
//
// }
// },
//
// });
//
// ConvertToTableEventForP(legendData);
//
//		
//
// if (pieChartevent.data.datasets[0].data[0] === undefined) {
// new Chart(document.getElementById('pieChartsource'), {
// type : 'pie',
// data : {
//
// datasets : [ {
// backgroundColor : [ 'rgba(255,255,255,0)', // #4765a0.
//
// ],
//
// data : [ 1 ]
// } ]
// },
// options : {
// title : {
// display : false,
// text : 'no data'
// }
// }
// });
// }
// }
// // $('#headerspinner6').hide();
// }


// function ConvertToTableEventForP(jData) {
//
// var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
// var $table = $('<table class="customeTable" style="width=100%;"/>');
// var $headerTr = $('<tr class="customeTable"/>');
//
// for ( var index in arrJSON[0]) {
// if (index === "onclick") {
// index = "Rate";
// $headerTr.append($('<th class="customeTable"/>').html(index));
// } else if (index === "y") {
// index = "Percentage";
// $headerTr.append($('<th class="customeTable"/>').html(index));
// } else if (index === "name") {
//
// }
//
// }
//
// $table.append($headerTr);
// for (var i = 0; i < arrJSON.length; i++) {
// var $tableTr = $('<tr class="customeTable"/>');
// for ( var index in arrJSON[i]) {
// if (index === "name") {
//
// } else {
// $tableTr.append($('<td class="customeTable"/>').html(
// arrJSON[i][index]));
// }
// }
// $table.append($tableTr);
// }
//
// $('#legendsourceTable').append($table);
// }



// // case over time
function Caseclosdeby()
{
	var chartColors = {
  color1: 'rgba(77, 166, 255, 0.5)',
  color2: 'rgba(218, 165, 32, 0.5)',
  color3: 'rgba(175, 0, 42, 0.5)'
};

var ctx = document.getElementById("areaChart2").getContext("2d");
var myChart = new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Swimmy Test', 'C.chumble', 'Admin', 'Soar'],
    datasets: [{
      label: 'Dataset 1',
      backgroundColor: [
        chartColors.color1,
        chartColors.color1,
        chartColors.color1,
        chartColors.color1
      ],
      data: [29, 57, 65, 42]
    }],
  }
});

var colorChangeValue = 50; // set this to whatever is the deciding color change
							// value
var dataset = myChart.data.datasets[0];
for (var i = 0; i < dataset.data.length; i++) {
  if (dataset.data[i] < 30) {
    dataset.backgroundColor[i] = chartColors.color1;
  }
  else if ((dataset.data[i] > 31) && (dataset.data[i] <= 60)){
    dataset.backgroundColor[i] = chartColors.color2;
  }
  else{
   dataset.backgroundColor[i] = chartColors.color3;
  }
}
myChart.update();
}


function getDevices() {
	
	  // alert("Student!!");
	    
	    var l = window.location;
	    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	    
	    var serviceurl1 = base_url + '/devicetypedashboard/getDevices';
	    $.ajax({
	        type: 'GET',
	        url: serviceurl1,
	        dataType: 'JSON',

	        success: function(response) {
	        	// alert("response in "+response)
	            $('#Devices').DataTable().destroy();
	            $('#Devices').DataTable({
	                data: response,
	                "searching": false,
	                "bPaginate": false,
	                "bLengthChange": false,
	                "bFilter": true,
	                "bInfo": false,
	                "bAutoWidth": false,
	                paging: false,
	                scrollCollapse: true,
	                
	                scrollY: '50vh',
	                	 scrollY: "300px", // Set the vertical scroll height
											// here
	                     scrollCollapse: true,
	                     paging: false // Disable default pagination
	            });
	            var xValues = ["Negative", "Positive"];
	    		var yValues = [response[0][0], response[1][0]];
	    		var barColors = ["#b91d47", "#00aba9", "#0d0dff"];

	            const myChart = new Chart("pieChartDestination", {
	            type: "pie",
	            data: {
	                labels: xValues,
	                datasets: [{
	                    backgroundColor: [

						// test 'rgba(214, 213, 168, 0.9)',

						'rgba(	112, 204, 220, 255)',
								'rgba(220, 38, 127, 255)',
								'rgba(149, 209, 60,255)',
								'rgba(60,109,240,255)',
								'rgba(18, 163, 180, 255)',
								'rgba(47, 75, 124, 255)',
								'rgba(137, 162, 246, 255)',
								'rgba(55, 157, 60, 255)',
								'rgba(0, 65, 68, 255)',
								'rgba(249, 93, 106, 255)',

						],
						borderColor : [

						'rgba(	112, 204, 220, 0.5)',
								'rgba(220, 38, 127, 0.5)',
								'rgba(149, 209, 60,0.5)',
								'rgba(60,109,240,0.5)',
								'rgba(18, 163, 180, 0.5)',
								'rgba(47, 75, 124, 0.5)',
								'rgba(137, 162, 246, 0.5)',
								'rgba(55, 157, 60, 0.5)',
								'rgba(0, 65, 68, 0.5)',
								'rgba(249, 93, 106, 0.5)',

						],
						 data: yValues
                }],
	            },
	            options: {
	                cutout: '80%',
	                radius: '90%',
	                aspectRatio: 1.5,
	                responsive: false,
	                maintainAspectRatio: false,
	                onClick: function (event, elements) {
	                    if (elements && elements.length > 0) {
	                        const clickedElement = elements[0];
	                        const label = myChart.data.labels[clickedElement.index];
	                        const data = myChart.data.datasets[0].data[clickedElement.index];
	                        // Replace this with your desired logic
	                    // alert(`Clicked: ${label} - Count: ${data}`);
	                 // alert(label+":"+label);
	                        
	                       DevicesListingdata(label)
	                    }
	                },
// animation: {
// animateScale: true,
// animateRotate: true,
// },
	                plugins: {
	                    legend: {
	                        labels: {
	                            usePointStyle: true,
	                            generateLabels: (chart) => {
	                                const datasets = chart.data.datasets;
	                                return datasets[0].data.map((data, i) => ({
	                                    text: `${chart.data.labels[i]}:  ${data}`,
	                                    fillStyle: datasets[0].backgroundColor[i],
	                                }))
	                            }
	                        },
	                        position: 'bottom',
	                        display: false
	                    }
	                }
	            }
	        });	
 
	        }
	    
	    });
	   
}; 



function DevicesListingdata(label)
{
//alert(label)
var l = window.location;
 	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
 	var serviceUrl = base_url + "/devicetypedashboard/devicesListingdata";
 	$.ajax({
        url: serviceUrl,
        type: 'GET',
        dataType: 'json',
        data : 'label='+ label ,
        success: function (list) {	 
	 setTimeout(function(){   		
        	$('#devicesListingdataTable').DataTable({  
        lengthChange: false,
        pageLength: 5,
        data: list,
        scrollCollapse: true,
        paging: false,
        searching: false,
        ordering: false,
        scrollX: true,
        scrollY: true,
        destroy: true     	    		 		       					      
        	});
        	} ,500)
         	$("#modelviewDevicesListingdata").modal('show');       	      	
        } 
     });			
}

	    

	
	    
function getSeverity(){
	   // alert("Severity!!");
	
	    
	    var l = window.location;
	    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	    
	    var serviceurl1 = base_url + '/devicetypedashboard/getSeverity';
	    $.ajax({
	        type: 'GET',
	        url: serviceurl1,
	        dataType: 'JSON',

	        success: function(response) {
	         //alert("response in severity::"+JSON.stringify(response));
	            $('#Severity').DataTable().destroy();
	            $('#Severity').DataTable({	            	
	                data: response,
	                "searching": false,
	                "bPaginate": false,
	                "bLengthChange": false,
	                "bFilter": true,
	                "bInfo": false,
	                "bAutoWidth": false,
	                
	              
	            });
	           
	            
	            var xValues = ["Critical", "High","Low","Medium"];
    		    var yValues = [response[0][1], response[1][1],response[2][1],response[3][1]];
	    		var barColors = ["#b91d47", "#00aba9", "#0d0dff","#16ff00"];

	            const myChart = new Chart("pieChartevent", {
	            type: "pie",
	            data: {
	                labels: xValues,
	                datasets: [{
	                    backgroundColor: [

						// test 'rgba(214, 213, 168, 0.9)',

						'rgba(	112, 204, 220, 255)',
								'rgba(220, 38, 127, 255)',
								'rgba(149, 209, 60,255)',
								'rgba(60,109,240,255)',
								'rgba(18, 163, 180, 255)',
								'rgba(47, 75, 124, 255)',
								'rgba(137, 162, 246, 255)',
								'rgba(55, 157, 60, 255)',
								'rgba(0, 65, 68, 255)',
								'rgba(249, 93, 106, 255)',

						],
						borderColor : [

						'rgba(	112, 204, 220, 0.5)',
								'rgba(220, 38, 127, 0.5)',
								'rgba(149, 209, 60,0.5)',
								'rgba(60,109,240,0.5)',
								'rgba(18, 163, 180, 0.5)',
								'rgba(47, 75, 124, 0.5)',
								'rgba(137, 162, 246, 0.5)',
								'rgba(55, 157, 60, 0.5)',
								'rgba(0, 65, 68, 0.5)',
								'rgba(249, 93, 106, 0.5)',

						],
						 data: yValues
                }],
	            },
	            options: {
	                cutout: '80%',
	                radius: '90%',
	                aspectRatio: 1.5,
	                responsive: false,
	                maintainAspectRatio: false,
	                onClick: function (event, elements) {
	                    if (elements && elements.length > 0) {
	                        const clickedElement = elements[0];
	                        const label = myChart.data.labels[clickedElement.index];
	                        const data = myChart.data.datasets[0].data[clickedElement.index];
	                        // Replace this with your desired logic
	                    // alert(`Clicked: ${label} - Count: ${data}`);
	                 // alert(label+":"+label);
	                        
	                        severitywiseListingdata(label)
	                    }
	                },
// animation: {
// animateScale: true,
// animateRotate: true,
// },
	                plugins: {
	                    legend: {
	                        labels: {
	                            usePointStyle: true,
	                            generateLabels: (chart) => {
	                                const datasets = chart.data.datasets;
	                                return datasets[0].data.map((data, i) => ({
	                                    text: `${chart.data.labels[i]}:  ${data}`,
	                                    fillStyle: datasets[0].backgroundColor[i],
	                                }))
	                            }
	                        },
	                        position: 'bottom',
	                        display: false
	                    }
	                }
	            }
	        });	
	            
	    	}
	    });

	    
	};
	
	
function severitywiseListingdata(label1)
{
// alert(label1)
var l = window.location;
 	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
 	var serviceUrl = base_url + "/devicetypedashboard/severitywiseListingdata";
 	$.ajax({
        url: serviceUrl,
        type: 'GET',
        dataType: 'json',
        data : 'label1='+ label1 ,
        success: function (list) {	 
	 setTimeout(function(){   		
        	$('#severitywiseListingdataTable').DataTable({  
        lengthChange: false,
        pageLength: 5,
        data: list,
        scrollCollapse: true,
        paging: true,
        searching: false,
        ordering: true,
        scrollX: true,
        scrollY: true,
        destroy: true     	    		 		       					      
        	});
        	} ,500)
         	$("#modelviewseveritywiseListingdata").modal('show');       	      	
        } 
     });			
}

	
	
	
	
	
	function getStatus(){
		var l = window.location;
	    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	    
	    var serviceurl1 = base_url + '/devicetypedashboard/getStatus';
	    $.ajax({
	        type: 'GET',
	        url: serviceurl1,
	        dataType: 'JSON',

	        success: function(response) {
	     // alert("response in status::"+JSON.stringify(response));
	            $('#Status').DataTable().destroy();
	            $('#Status').DataTable({	            	
	                data: response,
	                "searching": false,
	                "bPaginate": false,
	                "bLengthChange": false,
	                "bFilter": true,
	                "bInfo": false,
	                "bAutoWidth": false,
	                paging:false,
	                
	              
	            });
	            
	          
                
	            var xValues = ["Open", "Closed","InProgress","Reopened","Resolved","Pending","Ignored"];
	    		var yValues = [response[0][1], response[1][1],response[2][1],response[3][1],response[4][1],response[5][1],response[6][1]];
	    		var barColors = ["#b91d47", "#00aba9", "#0d0dff","#16ff00","#fc00ff","#fdbb2d","#e994e1"];

	            const myChart = new Chart("pieCharthost", {
	            type: "pie",
	            data: {
	                labels: xValues,
	                datasets: [{
	                    backgroundColor:[

						// test 'rgba(214, 213, 168, 0.9)',

						'rgba(	112, 204, 220, 255)',
								'rgba(220, 38, 127, 255)',
								'rgba(149, 209, 60,255)',
								'rgba(60,109,240,255)',
								'rgba(18, 163, 180, 255)',
								'rgba(47, 75, 124, 255)',
								'rgba(137, 162, 246, 255)',
								'rgba(55, 157, 60, 255)',
								'rgba(0, 65, 68, 255)',
								'rgba(249, 93, 106, 255)',

						],
						borderColor : [

						'rgba(	112, 204, 220, 0.5)',
								'rgba(220, 38, 127, 0.5)',
								'rgba(149, 209, 60,0.5)',
								'rgba(60,109,240,0.5)',
								'rgba(18, 163, 180, 0.5)',
								'rgba(47, 75, 124, 0.5)',
								'rgba(137, 162, 246, 0.5)',
								'rgba(55, 157, 60, 0.5)',
								'rgba(0, 65, 68, 0.5)',
								'rgba(249, 93, 106, 0.5)',

						],
						 data: yValues
                }],
	            },
	            options: {
	                cutout: '80%',
	                radius: '90%',
	                aspectRatio: 1.5,
	                responsive: false,
	                maintainAspectRatio: false,
	                onClick: function (event, elements) {
	                    if (elements && elements.length > 0) {
	                        const clickedElement = elements[0];
	                        const label = myChart.data.labels[clickedElement.index];
	                        const data = myChart.data.datasets[0].data[clickedElement.index];
	                        // Replace this with your desired logic
	                    // alert(`Clicked: ${label} - Count: ${data}`);
	                 // alert(label+":"+label);
	                        
	                        statuswiseListingdata(label)
	                    }
	                },
// animation: {
// animateScale: true,
// animateRotate: true,
// },
	                plugins: {
	                    legend: {
	                        labels: {
	                            usePointStyle: true,
	                            generateLabels: (chart) => {
	                                const datasets = chart.data.datasets;
	                                return datasets[0].data.map((data, i) => ({
	                                    text: `${chart.data.labels[i]}:  ${data}`,
	                                    fillStyle: datasets[0].backgroundColor[i],
	                                }))
	                            }
	                        },
	                        position: 'bottom',
	                        display: false
	                    }
	                }
	            }
	        });	
	            
	}
	    });
	}
	
	
	
	function statuswiseListingdata(label)
	{
//	alert(label)
	var l = window.location;
	 	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	 	var serviceUrl = base_url + "/devicetypedashboard/statuswiseListingdata";
	 	$.ajax({
	        url: serviceUrl,
	        type: 'GET',
	        dataType: 'json',
	        data : 'label='+ label ,
	        success: function (list) {	 
		 setTimeout(function(){   		
	        	$('#statuswiseListingdataTable').DataTable({  
	        lengthChange: false,
	        pageLength: 5,
	        data: list,
//	        scrollCollapse: true,
            paging: false,
	        searching: false,
	        ordering: true,
	        scrollX: true,
	        scrollY: true,
	        destroy: true     	    		 		       					      
	        	});
	        	} ,500)
	         	$("#modelviewStatuswiseListingdata").modal('show');       	      	
	        } 
	     });			
	}
	
	
	
	
	
	
	
	
	
	    
	
	$(document).ready(function() {
	    var dataTableWrapper = $('.dataTables_wrapper');

	    function checkScrollbar() {
	        if (dataTableWrapper[0].scrollWidth > dataTableWrapper[0].clientWidth) {
	            dataTableWrapper.addClass('has-overflow');
	        } else {
	            dataTableWrapper.removeClass('has-overflow');
	        }
	    }

	    checkScrollbar();

	    $(window).resize(checkScrollbar);
	});

	
	