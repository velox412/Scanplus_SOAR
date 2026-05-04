window.onload = function() {

	// setTimeout(function () {
	// $('#container').show();
	// $('#headerspinner1').hide();

	Highcharts
			.chart(
					'container',
					{
						chart : {
							backgroundColor : 'none',
							type : 'spline',
							animation : Highcharts.svg, // don't animate in old
														// IE
							marginRight : 10,
							events : {
								load : function() {
									// set up the updating of the chart each
									// second
									var series = this.series[0];
									setInterval(function() {
										var x = (new Date()).getTime(), // current
																		// time77yy
										y = Math.random();
										series.addPoint([ x, y ], true, true);
									}, 1000);
								}
							}
						}, 
						time : {
							useUTC : false,
							style : {
								color : 'white'
							}
						}, 
						title : {
							text : 'MTR',
							style : {
								color : 'white'
							}
						}, 
						accessibility : {
							announceNewData : {
								enabled : true,
								minAnnounceInterval : 15000,
								announcementFormatter : function(allSeries,
										newSeries, newPoint) {
									if (newPoint) {
										return 'New point added. Value: '
												+ newPoint.y;
									}
									return false;
								}
							}
						}, 
						xAxis : {
							title : {
								text : 'may,april'
							},
							type : 'datetime',
							tickPixelInterval : 150,
							labels : {

								style : {
									color : 'white' // Set the desired color for
													// the y-axis labels
								}
							}
						}, 
						yAxis : {
							title : {
								text : 'Value'
							},
							plotLines : [ {
								value : [ 'rohit', 'Administrator', 'velox',
										'rohit', 'shantanu', 'Administrator',
										'rohit', 'rohit' ],
								width : 1,
								color : '#57c7d4'
							} ],
							labels : {

								style : {
									color : 'white' // Set the desired color for
													// the y-axis labels
								}
							}
						}, 
						tooltip : {
							headerFormat : '<b>{series.name}</b><br/>',
							pointFormat : '{point.x:%Y-%m-%d %H:%M:%S}<br/>{point.y:.2f}'
						},

						legend : {
							enabled : false
						},

						exporting : {
							enabled : false
						},

						series : [ {
							name : 'data',
							data : (function() {
								// generate an array of random data
								var data = [], time = (new Date()).getTime(), i;

								for (i = -19; i <= 0; i += 1) {
									data.push({
										x : time + i * 1000,
										y : Math.random()
									});
								}
								return data;
							}())
						} ]
					});
	// }, 2500);

	// setTimeout(function () {
	// $('#container3').show();
	// $('#headerspinner3').hide();
	Highcharts
			.chart(
					'container3',
					{
						chart : {
							backgroundColor : 'none',
							type : 'column'
						},
						title : {
							text : 'SLA Compliance',
							style : {
								color : 'white'
							}
						},
						xAxis : {
							categories : [ 'Rohit', 'Administrator',
									'shantanu', 'Admin',
							// 'May',
							// 'Jun',
							// 'Jul',
							// 'Aug',
							// 'Sep',
							// 'Oct',
							// 'Nov',
							// 

							],
							color : {
								style : 'white'
							},
							ticks : {
								fontColor : "white", // this here
							},
							crosshair : true,
							labels : { 
								style : {
									color : 'white' // Set the desired color for
													// the y-axis labels
								}
							}
						},
						yAxis : {
							min : 0,
							labels : {
								style : {
									color : 'white' // Set the desired color for
													// the y-axis labels
								}
							}

						},
						exporting : {
							enabled : false
						},

						tooltip : {
							headerFormat : '<span style="font-size:10px">{point.key}</span><table>',
							pointFormat : '<tr><td style="color:{series.color};padding:0">{series.name}: </td>'
									+ '<td style="padding:0"><b>{point.y:.1f} %</b></td></tr>',
							footerFormat : '</table>',
							shared : true,
							useHTML : true
						},
						plotOptions : {
							column : {
								pointPadding : 0.2,
								borderWidth : 0
							}
						},
						series : [ {
							name : 'CG',
							data : [ 49.9, 71.5, 106.4, 129.2 ],
							color : "#f96868",

						}, {
							name : 'JS',
							data : [ 83.6, 78.8, 98.5, 93.4 ],
							color : "#f6e84e",

						}, {
							name : 'ML',
							data : [ 48.9, 38.8, 39.3, 41.4 ],
							color : "#57c7d4",

						}, {
							name : 'NTH',
							data : [ 42.4, 33.2, 34.5, 39.7 ],
							color : "#f2a654",

						} ]
					});
	// }, 2500);

	// setTimeout(function () {
	// $('#container2').show();
	// $('#headerspinner2').hide();
	Highcharts.chart('container2', {

		chart : {
			backgroundColor : 'none',
			polar : true
		},

		title : {
			text : 'Alerts per SOC Analyst',
			style : {
				color : 'white'
			}
		},

		pane : {
			startAngle : 0,
			endAngle : 360
		},
		exporting : {
			enabled : false
		},
		xAxis : {
			tickInterval : 45,
			min : 0,
			max : 360,
			labels : {
				format : '{value}°',
				style : {
					color : 'white' // Set the desired color for the y-axis
									// labels
				}
			}
		},

		yAxis : {
			min : 0,
			labels : {

				style : {
					color : 'white' // Set the desired color for the y-axis
									// labels
				}
			}
		},

		plotOptions : {
			series : {
				pointStart : 0,
				pointInterval : 45
			},
			column : {
				pointPadding : 0,
				groupPadding : 0
			}
		},

		series : [ {
			type : 'column',
			name : 'Rohit',
			data : [ 8, 7, 6, 5, 4, 3, 2, 1 ],
			pointPlacement : 'between',
			color : "#2e2555",
		}, {
			type : 'line',
			name : 'Administator',
			data : [ 1, 2, 3, 4, 5, 6, 7, 8 ],
			color : "#f96868",
		}, {
			type : 'area',
			name : 'Shantanu',
			data : [ 1, 8, 2, 7, 3, 6, 4, 5 ],
			color : "#57c7d4",
		} ]
	});
	// }, 2500);

	// if(time==1)
	// {
	// setTimeout(() => {
	// alert("rstt")
	// my();
	// }, 1000);
	//	

	// setTimeout(function () {
	my();

	// }, 1500);
	// }

};
// var time=1;

function my() {
	// time=0;
	$('#mycontanor').show();
	// $('#headerspinner').hide();
	Highcharts.chart('mycontanor', {
		chart : {
			backgroundColor : 'none',
			type : 'areaspline'
		},
		title : {
			text : 'Alert Volume',
			align : 'left',
			style : {
				color : 'white'
			}
		},

		legend : {
			layout : 'vertical',
			align : 'left',
			verticalAlign : 'top',
			x : 120,
			y : 70,
			floating : true,
			borderWidth : 1,
			backgroundColor : Highcharts.defaultOptions.legend.backgroundColor
					|| '#FFFFFF'
		},
		xAxis : {
			plotBands : [ { // Highlight the two last years
				from : 2019,
				to : 2020,
				color : 'rgba(68, 170, 213, .2)'
			} ]
		},
		yAxis : {
			title : {
				text : ''
			}
		},
		tooltip : {
			shared : true,
			headerFormat : '<b>Alert Volume{point.x}</b><br>'
		},
		credits : {
			text : 'Velox.com',
			enabled : true
		},
		exporting : {
			enabled : false
		},

		plotOptions : {
			series : {
				pointStart : 2000
			},
			areaspline : {
				fillOpacity : 0.5
			}
		},
		series : [
				{
					name : '',
					data : [ 38000, 37300, 37892, 38564, 36770, 36026, 34978,
							35657, 35620, 35971, 36409, 36435, 34643, 34956,
							33199, 31136, 30835, 31611, 30666, 30319, 31766 ]
				},
				{
					name : '',
					data : [ 22534, 23599, 24533, 25195, 25896, 27635, 29173,
							32646, 35686, 37709, 39143, 36829, 35031, 36202,
							35140, 33718, 37773, 42556, 43820, 46445, 50048 ]
				} ]
	});
}