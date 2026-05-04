window.onload = function() {
	// alert("ghdh")
	getFirstPieChart();
	getFirstPieChart1();
	getFirstPieChart2();
	getFirstPieChart2aaadabar();

	lasttwoPiechart();
}






function getFirstPieChart() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getTimePerIncident";
	$.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
				data : '_csrf=' + $('input[name=_csrf]').val()
			})
			.done(
					function(data1) {
                    var Network=data1[0];
					var Phishing = data1[1];
					var UEBAAlert = data1[2];
	Highcharts.chart('container1', {
  chart: {
    type: 'column'
  },
  title: {
    text: 'Time per incident Type By Analyst',
    style: {
      color: 'white'
    }
  },
  colors: ['#1e6740', '#081187', '#2b0859'],
  exporting: {
    enabled: false
  },
  credits: {
    enabled: false
  },
  xAxis: {
    categories: ["malik Affan", "Adminstrator", "rohit wagh"],
    crosshair: true,
    labels: {
      style: {
        color: 'white'
      }
    }
  },
  yAxis: {
    min: 0,
    title: {
      text: 'Minutes',
      style: {
        color: 'white'
      }
    },
    labels: {
      style: {
        color: 'white'
      }
    }
  },
  tooltip: {
    headerFormat: '<span style="font-size:23px">{point.key}</span><table>',
    pointFormat: '<tr><td style="color:{series.color};padding:0">{series.name}: </td>' +
      '<td style="padding:0"><b>{point.y:.f} </b></td></tr>',
    footerFormat: '</table>',
    shared: true,
    useHTML: true
  },
  plotOptions: {
    column: {
      pointPadding: 0.2,
      borderWidth: 0
    }
  },
  series: [{
    name: 'Network',
  //data: [90, 80, 75]
    data: Network,
  }, {
    name: 'Phishing',
//    data: [78, 89, 70]
    data: Phishing,
  }, {
    name: 'UEBA',
//    data: [70, 90, 78]
    data: UEBAAlert,
  }],
  legend: {
    itemStyle: {
      color: 'white'
    }
  }
});

});

}


//function getFirstPieChart() {
//
//	Highcharts
//			.chart(
//					'container1',
//					{
//						chart : {	
//							type : 'column'
//						},
//						title : {
//							text : 'Time per incident Type By Analyst',
//							style : {
//								color : '#ffff',
//
//							}
//						},
//						colors : [ '#1e6740', "#081187", "#2b0859" ],
//						exporting : {
//							enabled : false
//						},
//						// subtitle: {
//						// text: 'Source: WorldClimate.com'
//						// },
//						xAxis : {
//							categories : [ 'malik', 'Adminstrator',
//									'rohit', 'infra', 'management',
//									'security', ],
//							crosshair : true
//						},
//						yAxis : {
//							min : 0,
//							title : {
//								text : 'Minuites',
//								style : {
//									color : '#ffff',
//
//								}
//							}
//						},
////						tooltip : {
////							headerFormat : '<span style="font-size:10px">{point.key}</span><table>',
////							pointFormat : '<tr><td style="color:{series.color};padding:0">{series.name}: </td>'
////									+ '<td style="padding:0"><b>{point.y:.f} </b></td></tr>',
////							footerFormat : '</table>',
////							shared : true,
////							useHTML : true
////						},
//						
//						
//						tooltip : {
//							headerFormat : '<span style="font-size:23px">{point.key}</span><table>',
//							pointFormat : '<tr><td style="color:{series.color};padding:0">{series.name}: </td>'
//									+ '<td style="padding:0"><b>{point.y:.f} </b></td></tr>',
//							footerFormat : '</table>',
//							shared : true,
//							useHTML : true
//						},
//						
//						
//						plotOptions : {
//							column : {
//								pointPadding : 0.2,
//								borderWidth : 0
//							}
//						},
//						series : [ {
//							name : 'Critical',
//							data : [ 90, 80, 75 ]
//
//						}, {
//							name : 'MAJOR',
//							data : [ 78, 89, 70 ]
//
//						}, {
//							name : 'Minor',
//							data : [ 70, 90, 78 ]
//
//						}, {
//							name : 'Warning',
//							data : [ 69, 89, 75 ]
//
//						}
//
//						]
//					});
//}
function getFirstPieChart1() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getAutomationRatio";
	$.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
				data : '_csrf=' + $('input[name=_csrf]').val()
			})
			.done(
					function(data1) {
//						alert(JSON.stringify(data1[0][0]))
//						alert(JSON.stringify(data1[0][1]))
//                    var FullyAutoamted=data1[0];
//					var PartiallyAutomated= data1[1];
	Highcharts.chart('container2', {
		chart : {
			plotBackgroundColor : null,
			plotBorderWidth : null,
			plotShadow : false,
			type : 'pie',

		},

		tooltip : {
			pointFormat : '{series.name}: <b>{point.percentage:.1f}</b>'
		},
		title : {
			text : 'Automation Ratio',
			style : {
				color : '#ffff',

			}
		},
		credits: {
                        enabled: false
                },
		exporting : {
			enabled : false
		},
		plotOptions : {
			pie : {
				allowPointSelect : true,
				cursor : 'pointer',
				dataLabels : {
					enabled : false,
					format : '<b>{point.name}</b>: {point.percentage:.1f} '
				}
			}
		},
		series : [ {
			innerSize : '80%',

			name : '',
			borderRadius : 5,

			colorByPoint : true,
			data : [ {
				name : 'Fully Autoamted',
				y : data1[0][0],

			}, {
				name : 'Partially Automated',
				y : data1[0][1]
			} ]
		} ]
	});
})
}
var options1 = {
	responsive : true,
	title : {
		display : true,
		position : "top",
		text : "Student A",
		fontSize : 20,
		fontColor : "#111"
	},
	legend : {
		display : false,
		position : "bottom",
		labels : {
			// fontColor : "#454545",
			fontColor : "#333",
			fontSize : 16
		}
	}
};
var data1 = {
	// labels : [ "HTML", "CSS", "JS", "Java", "SQL" ],
	labels : allSubject,
	datasets : [ {
		label : "Subject",
		data : [ 43, 32, 20, 38, 41 ],
		data : allScore,
		backgroundColor : [ "#DEB887", "#A9A9A9", "#DC143C", "#F4A460",
				"#2E8B57" ],
		borderColor : [ "#454545", "#454545", "#454545", "#454545", "#454545" ],
		borderWidth : [ 1, 1, 1, 1, 1 ]
	} ]
};
function getFirstPieChart2() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getFaultsCount";
	$.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
				data : '_csrf=' + $('input[name=_csrf]').val()
			})
			.done(
					function(data2) {
						console.log(JSON.stringify(data2))
						const allArray = [];
						for (var i = 0; i < data2.length; i++) {
							var endpoint = data2[i]['Endpoint_Security'];
							var cloud = data2[i]['Cloud_Security'];
							var network = data2[i]['Network_Security'];
							var dataArray = [ endpoint, cloud, network ]; 
							allArray.push(dataArray);
							console.log(JSON.stringify(dataArray))
						}
						console.log(JSON.stringify(allArray))
	
	Highcharts.chart('container3', {
	                   
  chart: {
    type: 'column'
  },
  title: {
    text: '<span style="color: white;">Faults Counts By Domain</span>',
    style: {
      color: 'white'
    }
  },
  exporting: {
    enabled: false
  },
  credits: {
    enabled: false
  },
  legend: {
    itemStyle: {
      color: 'white'
    }
  },
  xAxis: {
    categories: ['Endpoint Alert','Cloud Alert', 'Network Alert'],
    crosshair: true,
    labels: {
      style: {
        color: 'white'
      }
    }
  },
  yAxis: {
    min: 0,
    title: {
      text: 'Count',
      style: {
        color: 'white'
      }
    },
    labels: {
      style: {
        color: 'white'
      }
    }
  },
  tooltip: {
    headerFormat: '<span style="font-size:23px">{point.key}</span><table>',
    pointFormat: '<tr><td style="color:{series.color};padding:0">{series.name}: </td>' +
      '<td style="padding:0"><b>{point.y:.f} </b></td></tr>',
    footerFormat: '</table>',
    shared: true,
    useHTML: true
  },
  plotOptions: {
    column: {
      pointPadding: 0.2,
      borderWidth: 0
    }
  },
  series: [{
    name: 'Affan',
    data: allArray[0]
  }, {
    name: 'Rohit',
    data: allArray[1]
  }, {
    name: 'Manish',
    data: allArray[2]
  }]
});
})
}
function getFirstPieChart2aaadabar() {
	var mychart = Highcharts.chart('aadabar', {
  chart: {
    plotBackgroundColor: null,
    plotBorderWidth: null,
    plotShadow: false,
    type: 'bar',
    height: '300'
  },
  title: {
    text: 'All Incident By Status wise',
    style: {
      color: '#ffff'
    }
  },
  xAxis: {
    categories: ['Closed Investigation', 'Closed Investigation', 'Open Investigation'],
    labels: {
      style: {
        color: 'white'
      }
    }
  },
  yAxis: {
    labels: {
      style: {
        color: 'white'
      }
    }
  },
  exporting: {
    enabled: false
  },
  credits: {
    enabled: false
  },
  tooltip: {
    pointFormat: '{series.name}: <b>{point.percentage:.1f}</b>'
  },
  plotOptions: {
    bar: {
      dataLabels: {
        enabled: true,
        format: '{y}',
        style: {
          color: 'white'
        }
      }
    }
  },
  series: [{
    name: '',
    borderRadius: 4,
    colorByPoint: true,
    data: [{
      name: 'Closed Investigation',
      y: 50
    }, {
      name: 'Closed Investigation',
      y: 88
    }, {
      name: 'Open Investigation',
      y: 88
    }]
  }]
});


}
function lasttwoPiechart() {
	
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getFullyAutomationRatio";
	$.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
				data : '_csrf=' + $('input[name=_csrf]').val()
			})
			.done(
					function(data11) {
				 var FullyAutomated=data11[0][0];
				 var FullyNotAutomated=data11[0][1];
	Highcharts.chart('twad1', {
  chart: {
    plotBackgroundColor: null,
    plotBorderWidth: null,
    plotShadow: false,
    type: 'pie',
    height: '300'
  },
  title: {
    text: 'Automation Ratio YTD',
    style: {
      color: '#ffff'
    }
  },
  exporting: {
    enabled: false
  },
  credits: {
    enabled: false
  },
  tooltip: {
    pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>'
  },
  plotOptions: {
    pie: {
      allowPointSelect: true,
      cursor: 'pointer',
      dataLabels: {
        enabled: true,
        format: '<b>{point.name}</b>: {point.percentage:.1f}%',
        style: {
          color: 'white'
        }
      }
    }
  },
  series: [{
    innerSize: '75%',
    name: '',
    borderRadius: 5,
    colorByPoint: true,
    data: [{
      name: 'Fully Not Automated',
      y: FullyNotAutomated
    }, {
      name: 'Fully Automated',
      y: FullyAutomated
    }]
  }]
});
})



  var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getPartiallyAutomationRatio";
	$.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
				data : '_csrf=' + $('input[name=_csrf]').val()
			})
			.done(
					function(data111) {
				 var PartiallyNotAutomated=data111[0][0];
				 var PartiallyAutomated=data111[0][1];
	Highcharts.chart('twad2', {
  chart: {
    plotBackgroundColor: null,
    plotBorderWidth: null,
    plotShadow: false,
    type: 'pie',
    height: '300'
  },
  title: {
    text: 'Automation Ratio YTD',
    style: {
      color: '#ffff'
    }
  },
  exporting: {
    enabled: false
  },
  credits: {
    enabled: false
  },
  tooltip: {
    pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>'
  },
  plotOptions: {
    pie: {
      allowPointSelect: true,
      cursor: 'pointer',
      dataLabels: {
        enabled: true,
        format: '<b>{point.name}</b>: {point.percentage:.1f}%',
        style: {
          color: 'white'
        }
      }
    }
  },
  series: [{
    innerSize: '75%',
    name: '',
    borderRadius: 5,
    colorByPoint: true,
    data: [{
      name: 'Partially Not Automated',
      y: PartiallyNotAutomated
    }, {
      name: 'Partially Automated',
      y: PartiallyAutomated
    }]
  }]
});
})
}