$(function() {
	// alert('ok')
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/report/reportareachart";
	// var serviceUrl = "BarChartsWindowEventLog";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "ip=" + "all",
	}).done(
			function(data) {
				
				

				/*
				 * console.log("this is my datattatata ::::>>>" +
				 * JSON.stringify(data));
				 */
				// console.log("in reportareachart")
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
				if (data.length < 7) {

					chartdatalenght = data.length;

				} else {

					chartdatalenght = 7;

				}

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

				if ($("#areaChart8").length) {
					var multiAreaCanvas = $("#areaChart8").get(0).getContext(
							"2d");
					var multiAreaChart = new Chart(multiAreaCanvas, {
						type : 'line',
						data : multiAreaData,
						options : multiAreaOptions
					});
				}

			});
	$('#headerspinner11').hide();
});
