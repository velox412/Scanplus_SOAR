window.onload = function() {

	var html = '<font style="font-size: 13px"> All Device Event Dashboard </font>';
	document.getElementById("b1").innerHTML = html;

	$(function() {
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/EventPieChart";

		$.ajax({
					type : 'POST',
					url : serviceUrl,
					dataType : 'json'
				// data : 'ip='
				})
				.done(
						function(eventdata) {
							if ($("#pieChartevent").length) {
								var pieCharteventCanvas6 = $("#pieChartevent")
										.get(0).getContext("2d");
								var i;
								var text1;
								var all = new Array();
								var name = new Array();
								for (i = 0; i < eventdata.length; i++) {
									// text1 = dest_portdata[i]['y'] ;

									all[i] = eventdata[i]['y'];
									name[i] = eventdata[i]['name'] + ' ('
											+ eventdata[i]['y'] + ')'
								}
								var doughnutPiehostData7 = {
									datasets : [ {
										data : all,
										backgroundColor : [
												'rgba(255, 81, 49, 0.5)',
												'rgba(54, 162, 235, 0.5)',
												'rgba(255, 206, 86, 0.5)',
												'rgba(75, 192, 192, 0.5)',
												'rgba(153, 102, 255, 0.5)',
												'rgba(255, 159, 64, 0.5)',
												'rgba(55, 157, 60, 0.5)',
												'rgba(252, 195, 45, 0.5)',
												'rgba(205, 217, 44, 0.5)',
												'rgba(155, 160, 34, 0.5)',
												'rgba(135, 130, 32, 0.5)',
												'rgb(255, 102, 255,0.5)',
												'rgb(255, 204, 102,0.5)',
												'rgb(102, 255, 51,0.5)',
												'rgb(102, 102, 255,0.5)' ],
										borderColor : [
											'rgba(255, 81, 49, 0.5)',
											'rgba(54, 162, 235, 0.5)',
											'rgba(255, 206, 86, 0.5)',
											'rgba(75, 192, 192, 0.5)',
											'rgba(153, 102, 255, 0.5)',
											'rgba(255, 159, 64, 0.5)',
											'rgba(55, 157, 60, 0.5)',
											'rgba(252, 195, 45, 0.5)',
											'rgba(205, 217, 44, 0.5)',
											'rgba(155, 160, 34, 0.5)',
											'rgba(135, 130, 32, 0.5)',
											'rgb(255, 102, 255,0.5)',
											'rgb(255, 204, 102,0.5)',
											'rgb(102, 255, 51,0.5)',
											'rgb(102, 102, 255,0.5)'],

									} ],

									labels : name
								};
								var pieChartevent = new Chart(
										pieCharteventCanvas6,
										{
											type : 'doughnut',
											data : doughnutPiehostData7,

											options : {
												responsive : true,

												animation : {
													animateScale : true,
													animateRotate : true,

												},

												legend : {
													display : false,
													position : "right",

													labels : {
														fontColor : "white",
														fontSize : 12,
														usePointStyle : true,
														boxWidth : 6,

													},
													onClick : function(event,
															legendItem) {
														// alert('ok')
														// alert(e)

														var myJSON = JSON
																.stringify(legendItem);
														// alert(myJSON)
														var s = legendItem['text'];
														var s2 = s.indexOf("(");
														var res = s.substring(
																0, s2);
														// alert(res)
														onclickInfo(
																"impact_host",
																s);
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

												onHover : function(event,
														elements) {
													$("#pieChartevent")
															.css(
																	"cursor",
																	elements[0] ? "pointer"
																			: "default");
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
																+ label
																+ "&value="
																+ value;
														// console.log(url);
														// alert(url);
														onclickInfo(
																"impact_host",
																label);
													}
												}

											},

										});
								var myLegendContainerhost = document
										.getElementById("legendevent");

								myLegendContainerhost.innerHTML = pieChartevent
										.generateLegend();
								const data = pieChartevent.data;

								var legendItems = myLegendContainerhost
										.getElementsByTagName('li');

								for (var i = 0; i < legendItems.length; i += 1) {
									legendItems[i].addEventListener("click",
											legendClickCallback, false);

								}

								function legendClickCallback(event) {
									event = event || window.event;

									var target = event.target
											|| event.srcElement;

									while (target.nodeName !== 'LI') {
										target = target.parentElement;
									}

									var parent = target.parentElement;

									var chartId = parseInt(parent.classList[0]
											.split("-")[0], 10);

									var chart = Chart.instances[chartId];

									var index = Array.prototype.slice.call(
											parent.children).indexOf(target);

									

									var meta = pieChartevent.getDatasetMeta(0);
									// console.log(meta);
									var item = meta.data[index];
									//console.log(data.labels[index])
									var label = data.labels[index];
									onclickInfo("impact_host", label);

									pieChartevent.update();
								}

								if (pieChartevent.data.datasets[0].data[0] === undefined) {
									new Chart(document
											.getElementById('pieChartevent'), {
										type : 'pie',
										data : {

											datasets : [ {
												backgroundColor : [
														'rgba(255,255,255,0)', // #4765a0.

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
						});
	});
	$(function() {
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/HostPieChart";

		$.ajax({
					type : 'POST',
					url : serviceUrl,
					dataType : 'json'
				})
				.done(
						function(impacthostdata) {
							if ($("#pieCharthost").length) {
								var pieCharthostCanvas6 = $("#pieCharthost")
										.get(0).getContext("2d");
								var i;
								var text1;
								var all = new Array();
								var name = new Array();
								for (i = 0; i < impacthostdata.length; i++) {
									// text1 = dest_portdata[i]['y'] ;

									all[i] = impacthostdata[i]['y'];
									name[i] = impacthostdata[i]['name'] + ' ('
											+ impacthostdata[i]['y'] + ')'
								}
								var doughnutPiehostData7 = {
									datasets : [ {
										data : all,
										backgroundColor : [
												'rgba(255, 81, 49, 0.5)',
												'rgba(54, 162, 235, 0.5)',
												'rgba(255, 206, 86, 0.5)',
												'rgba(75, 192, 192, 0.5)',
												'rgba(153, 102, 255, 0.5)',
												'rgba(255, 159, 64, 0.5)',
												'rgba(55, 157, 60, 0.5)',
												'rgba(252, 195, 45, 0.5)',
												'rgba(205, 217, 44, 0.5)',
												'rgba(155, 160, 34, 0.5)',
												'rgba(135, 130, 32, 0.5)',
												'rgb(255, 102, 255,0.5)',
												'rgb(255, 204, 102,0.5)',
												'rgb(102, 255, 51,0.5)',
												'rgb(102, 102, 255,0.5)' ],
										borderColor : [
											'rgba(255, 81, 49, 0.5)',
											'rgba(54, 162, 235, 0.5)',
											'rgba(255, 206, 86, 0.5)',
											'rgba(75, 192, 192, 0.5)',
											'rgba(153, 102, 255, 0.5)',
											'rgba(255, 159, 64, 0.5)',
											'rgba(55, 157, 60, 0.5)',
											'rgba(252, 195, 45, 0.5)',
											'rgba(205, 217, 44, 0.5)',
											'rgba(155, 160, 34, 0.5)',
											'rgba(135, 130, 32, 0.5)',
											'rgb(255, 102, 255,0.5)',
											'rgb(255, 204, 102,0.5)',
											'rgb(102, 255, 51,0.5)',
											'rgb(102, 102, 255,0.5)'],

									} ],

									labels : name
								};
								var pieCharthost = new Chart(
										pieCharthostCanvas6,
										{
											type : 'doughnut',
											data : doughnutPiehostData7,

											options : {
												responsive : true,

												animation : {
													animateScale : true,
													animateRotate : true,

												},

												legend : {
													display : false,
													position : "right",

													labels : {
														fontColor : "white",
														fontSize : 12,
														usePointStyle : true,
														boxWidth : 6,

													},
													onClick : function(event,
															legendItem) {
														// alert('ok')
														// alert(e)

														var myJSON = JSON
																.stringify(legendItem);
														// alert(myJSON)
														var s = legendItem['text'];
														var s2 = s.indexOf("(");
														var res = s.substring(
																0, s2);
														// alert(res)
														onclickInfo(
																"impact_host",
																s);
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

												onHover : function(event,
														elements) {
													$("#pieCharthost")
															.css(
																	"cursor",
																	elements[0] ? "pointer"
																			: "default");
												},
												onClick : function(e) {
													var activePoints = pieCharthost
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
																+ label
																+ "&value="
																+ value;
														// console.log(url);
														// alert(url);
														onclickInfo(
																"impact_host",
																label);
													}
												}

											},

										});
								var myLegendContainerhost = document
										.getElementById("legendhost");

								myLegendContainerhost.innerHTML = pieCharthost
										.generateLegend();
								const data = pieCharthost.data;

								var legendItems = myLegendContainerhost
										.getElementsByTagName('li');

								for (var i = 0; i < legendItems.length; i += 1) {
									legendItems[i].addEventListener("click",
											legendClickCallback, false);

								}

								function legendClickCallback(event) {
									event = event || window.event;

									var target = event.target
											|| event.srcElement;

									while (target.nodeName !== 'LI') {
										target = target.parentElement;
									}

									var parent = target.parentElement;

									var chartId = parseInt(parent.classList[0]
											.split("-")[0], 10);

									var chart = Chart.instances[chartId];

									var index = Array.prototype.slice.call(
											parent.children).indexOf(target);

									

									var meta = pieCharthost.getDatasetMeta(0);
									// console.log(meta);
									var item = meta.data[index];
								//	console.log(data.labels[index])
									var label = data.labels[index];
									onclickInfo("impact_host", label);

									pieCharthost.update();
								}

								if (pieCharthost.data.datasets[0].data[0] === undefined) {
									new Chart(document
											.getElementById('pieCharthost'), {
										type : 'pie',
										data : {

											datasets : [ {
												backgroundColor : [
														'rgba(255,255,255,0)', // #4765a0.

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
						});
	});
	$(function() {
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/SourceIpPieChart";

		$.ajax({
					type : 'POST',
					url : serviceUrl,
					dataType : 'json'
				})
				.done(
						function(sourcedata) {
							// alert(JSON.stringify(impacthostdata))
							if ($("#pieChartsource").length) {
								var pieChartsourceCanvas6 = $("#pieChartsource")
										.get(0).getContext("2d");
								var i;
								var text1;
								var all = new Array();
								var name = new Array();
								// alert(JSON.stringify(impacthostdata))
								for (i = 0; i < sourcedata.length; i++) {
									// text1 = dest_portdata[i]['y'] ;

									all[i] = sourcedata[i]['y'];
									name[i] = sourcedata[i]['name'] + ' ('
											+ sourcedata[i]['y'] + ')'
								}
								// alert("impacthostdata"+all+""+name)
								var doughnutPiehostData7 = {
									datasets : [ {
										data : all,
										backgroundColor : [
												'rgba(255, 81, 49, 0.5)',
												'rgba(54, 162, 235, 0.5)',
												'rgba(255, 206, 86, 0.5)',
												'rgba(75, 192, 192, 0.5)',
												'rgba(153, 102, 255, 0.5)',
												'rgba(255, 159, 64, 0.5)',
												'rgba(55, 157, 60, 0.5)',
												'rgba(252, 195, 45, 0.5)',
												'rgba(205, 217, 44, 0.5)',
												'rgba(155, 160, 34, 0.5)',
												'rgba(135, 130, 32, 0.5)',
												'rgb(255, 102, 255,0.5)',
												'rgb(255, 204, 102,0.5)',
												'rgb(102, 255, 51,0.5)',
												'rgb(102, 102, 255,0.5)',
												'rgba(255, 81, 49, 0.5)',
												'rgba(54, 162, 235, 0.5)',
												'rgba(255, 206, 86, 0.5)',
												'rgba(75, 192, 192, 0.5)',
												'rgba(153, 102, 255, 0.5)',
												'rgba(255, 159, 64, 0.5)',
												'rgba(55, 157, 60, 0.5)',
												'rgba(252, 195, 45, 0.5)',
												'rgba(205, 217, 44, 0.5)',
												'rgba(155, 160, 34, 0.5)',
												'rgba(135, 130, 32, 0.5)',
												'rgb(255, 102, 255,0.5)',
												'rgb(255, 204, 102,0.5)',
												'rgb(102, 255, 51,0.5)',
												'rgb(102, 102, 255,0.5)',
												'rgba(255, 81, 49, 0.5)',
												'rgba(54, 162, 235, 0.5)',
												'rgba(255, 206, 86, 0.5)',
												'rgba(75, 192, 192, 0.5)',
												'rgba(153, 102, 255, 0.5)',
												'rgba(255, 159, 64, 0.5)',
												'rgba(55, 157, 60, 0.5)',
												'rgba(252, 195, 45, 0.5)',
												'rgba(205, 217, 44, 0.5)',
												'rgba(155, 160, 34, 0.5)',
												'rgba(135, 130, 32, 0.5)',
												'rgb(255, 102, 255,0.5)',
												'rgb(255, 204, 102,0.5)',
												'rgb(102, 255, 51,0.5)',
												'rgb(102, 102, 255,0.5)'],
										borderColor : [
											'rgba(255, 81, 49, 0.5)',
											'rgba(54, 162, 235, 0.5)',
											'rgba(255, 206, 86, 0.5)',
											'rgba(75, 192, 192, 0.5)',
											'rgba(153, 102, 255, 0.5)',
											'rgba(255, 159, 64, 0.5)',
											'rgba(55, 157, 60, 0.5)',
											'rgba(252, 195, 45, 0.5)',
											'rgba(205, 217, 44, 0.5)',
											'rgba(155, 160, 34, 0.5)',
											'rgba(135, 130, 32, 0.5)',
											'rgb(255, 102, 255,0.5)',
											'rgb(255, 204, 102,0.5)',
											'rgb(102, 255, 51,0.5)',
											'rgb(102, 102, 255,0.5)',
											'rgba(255, 81, 49, 0.5)',
											'rgba(54, 162, 235, 0.5)',
											'rgba(255, 206, 86, 0.5)',
											'rgba(75, 192, 192, 0.5)',
											'rgba(153, 102, 255, 0.5)',
											'rgba(255, 159, 64, 0.5)',
											'rgba(55, 157, 60, 0.5)',
											'rgba(252, 195, 45, 0.5)',
											'rgba(205, 217, 44, 0.5)',
											'rgba(155, 160, 34, 0.5)',
											'rgba(135, 130, 32, 0.5)',
											'rgb(255, 102, 255,0.5)',
											'rgb(255, 204, 102,0.5)',
											'rgb(102, 255, 51,0.5)',
											'rgb(102, 102, 255,0.5)',
											'rgba(255, 81, 49, 0.5)',
											'rgba(54, 162, 235, 0.5)',
											'rgba(255, 206, 86, 0.5)',
											'rgba(75, 192, 192, 0.5)',
											'rgba(153, 102, 255, 0.5)',
											'rgba(255, 159, 64, 0.5)',
											'rgba(55, 157, 60, 0.5)',
											'rgba(252, 195, 45, 0.5)',
											'rgba(205, 217, 44, 0.5)',
											'rgba(155, 160, 34, 0.5)',
											'rgba(135, 130, 32, 0.5)',
											'rgb(255, 102, 255,0.5)',
											'rgb(255, 204, 102,0.5)',
											'rgb(102, 255, 51,0.5)',
											'rgb(102, 102, 255,0.5)'],

									} ],

									labels : name
								};
								var pieChartsource = new Chart(
										pieChartsourceCanvas6,
										{
											type : 'doughnut',
											data : doughnutPiehostData7,

											options : {
												responsive : true,

												animation : {
													animateScale : true,
													animateRotate : true,

												},

												legend : {
													display : false,
													position : "right",

													labels : {
														fontColor : "white",
														fontSize : 12,
														usePointStyle : true,
														boxWidth : 6,

													},
													onClick : function(event,
															legendItem) {
														// alert('ok')
														// alert(e)

														var myJSON = JSON
																.stringify(legendItem);
														// alert(myJSON)
														var s = legendItem['text'];
														var s2 = s.indexOf("(");
														var res = s.substring(
																0, s2);
														// alert(res)
														onclickInfo(
																"impact_host",
																s);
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

												onHover : function(event,
														elements) {
													$("#pieChartsource")
															.css(
																	"cursor",
																	elements[0] ? "pointer"
																			: "default");
												},
												onClick : function(e) {
													var activePoints = pieChartsource.getElementsAtEvent(e);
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
																+ label
																+ "&value="
																+ value;
														// console.log(url);
														// alert(url);
														onclickInfo(
																"impact_host",
																label);
													}
												}

											},

										});
								var myLegendContainerhost = document
										.getElementById("legendsource");

								myLegendContainerhost.innerHTML = pieChartsource
										.generateLegend();
								const data = pieChartsource.data;

								var legendItems = myLegendContainerhost
										.getElementsByTagName('li');

								for (var i = 0; i < legendItems.length; i += 1) {
									legendItems[i].addEventListener("click",
											legendClickCallback, false);

								}

								function legendClickCallback(event) {
									event = event || window.event;

									var target = event.target
											|| event.srcElement;

									while (target.nodeName !== 'LI') {
										target = target.parentElement;
									}

									var parent = target.parentElement;

									var chartId = parseInt(parent.classList[0]
											.split("-")[0], 10);

									var chart = Chart.instances[chartId];

									var index = Array.prototype.slice.call(
											parent.children).indexOf(target);

									

									var meta = pieChartsource.getDatasetMeta(0);
									// console.log(meta);
									var item = meta.data[index];
									//console.log(data.labels[index])
									var label = data.labels[index];
									onclickInfo("impact_host", label);

									pieChartsource.update();
								}

								if (pieChartsource.data.datasets[0].data[0] === undefined) {
									new Chart(document
											.getElementById('pieChartsource'), {
										type : 'pie',
										data : {

											datasets : [ {
												backgroundColor : [
														'rgba(255,255,255,0)', // #4765a0.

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
						});
	});

	$(function() {
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/dashboardevent";
		$.ajax({
			url : serviceUrl,
			type : 'post',
			dataType : 'json',
			data : "ip=" + "all",
		}).done(
				function(data) {
					// (data)
					// alert(data[0])
					// alert(data[1])

					var a = Math.round(data[1]);
					var res1 = "(" + a + "/sec) ";
					// alert(a)
					// alert(res1)
					var d = data[0];
					$("#ip_addresshidden1").val(d);

					// document.getElementById("b11").innerHTML = data[1];
					// document.getElementById("b12").innerHTML = data[2]
					var x = 1234567890223;
					data = data[0].toString();

					var lastThree = data.substring(data.length - 3);
					var otherNumbers = data.substring(0, data.length - 3);
					if (otherNumbers != '')
						lastThree = ',' + lastThree;
					var res = otherNumbers
							.replace(/\B(?=(\d{2})+(?!\d))/g, ",")
							+ lastThree;

					if (res === "") {
						$('#currentsummary').text("0");
					} else {
						$('#currentsummary').text(res + " " + res1);
					}
					// $('#notification').text(res);
					// document.getElementById("#currentsummary").innerHTML
					// =data[1];
				});

	});

	$(function() {
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/dashboardthreate";
		$.ajax({
			url : serviceUrl,
			type : 'post',
			dataType : 'json',
			data : "ip=" + "all",
		}).done(
				function(data) {

					// alert(data)
					var total = 0;
					for ( var i in data) {
						total += Number(data[i]);

					}
					// alert(total)
					var upcount1 = data[0];
					// var upcount1=total;
					upcount1 = upcount1.toString();
					var lastThree = upcount1.substring(upcount1.length - 3);
					var otherNumbers = upcount1.substring(0,
							upcount1.length - 3);
					if (otherNumbers != '')
						lastThree = ',' + lastThree;
					var res = otherNumbers
							.replace(/\B(?=(\d{2})+(?!\d))/g, ",")
							+ lastThree;
					// alert(res)
					$('#threateventcount').text(res);
				});

	});
	$(function() {
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/dashboarddevice";
		$.ajax({
			url : serviceUrl,
			type : 'post',
			dataType : 'json',
			data : "ip=" + "all",
		})
				.done(
						function(data) {

							var upcount = data[0];
							upcount = upcount.toString();
							var lastThree = upcount
									.substring(upcount.length - 3);
							var otherNumbers = upcount.substring(0,
									upcount.length - 3);
							if (otherNumbers != '')
								lastThree = ',' + lastThree;
							var res = otherNumbers.replace(
									/\B(?=(\d{2})+(?!\d))/g, ",")
									+ lastThree;
							// alert(res)
							$('#currentdevice').text(res);
						});

	});
	$(function() {
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/dashboardactiontaken";
		$.ajax({
			url : serviceUrl,
			type : 'post',
			dataType : 'json',
			data : "ip=" + "all",
		})
				.done(
						function(data) {

							var upcount = data[0];
							upcount = upcount.toString();
							var lastThree = upcount
									.substring(upcount.length - 3);
							var otherNumbers = upcount.substring(0,
									upcount.length - 3);
							if (otherNumbers != '')
								lastThree = ',' + lastThree;
							var res = otherNumbers.replace(
									/\B(?=(\d{2})+(?!\d))/g, ",")
									+ lastThree;
							// alert(res)
							$('#currentactiontaken').text(res);
						});

	});

	$(function() {
		// alert('ok')
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/eventdatailslist";
		// serviceUrl = "getEventData11";
		// alert(serviceUrl)
		$.ajax({
			type : 'POST',
			url : serviceUrl,
			dataType : 'json',
		// data : "ip=" + "all"
		}).done(function(data) {
			// alert(data)
			var a = $("#EventAllDetails").DataTable({

				"paging" : false,
				"ordering" : false,
				"info" : false,
				"searching" : false,
				data : data,

			});
			// a.buttons().container().appendTo("#dataTable1_wrapper
			// .col-md-6:eq(0)")
		});
	});

	$(function() {
		// alert('ok')
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/eventdatailslist1";
		// serviceUrl = "getEventData11";
		// alert(serviceUrl)
		$.ajax({
			type : 'POST',
			url : serviceUrl,
			dataType : 'json',
		// data : "ip=" + "all"
		}).done(function(data) {
			// alert(data)
			var a = $("#EventAllDetails1").DataTable({

				"paging" : false,
				"ordering" : false,
				"info" : false,
				"searching" : false,
				data : data,

			});
			// a.buttons().container().appendTo("#dataTable1_wrapper
			// .col-md-6:eq(0)")
		});
	});
	$(function() {
		// alert('ok')
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/eventdatailslistsource";
		// serviceUrl = "getEventData11";
		// alert(serviceUrl)
		$
				.ajax({
					type : 'POST',
					url : serviceUrl,
					dataType : 'json',
				// data : "ip=" + "all"
				})
				.done(
						function(data) {
							// alert(JSON.stringify(data))
							var a = $("#EventAllDetailssource")
									.DataTable(
											{
												columns : [
														{
															className : 'f32', // used
															// by
															// world-flags-sprite
															// library
															data : 'country',
															render : function(
																	data, type) {
																// alert(data)
																if (type === 'display') {
																	// alert(data.toLowerCase())
																	var country = data
																			.toLowerCase();
																	// alert(data)

																	if (data !== 'NA') {
																		return '<span class="flag '
																				+ data
																				+ '"></span> ';
																	} else {
																		return '<span class=""></span> ';
																	}

																}

																return data;
															}
														},

														{
															data : 'ip'
														}, {
															data : 'threat'
														}, {
															data : 'count'
														},

												],
												"paging" : false,
												"ordering" : false,
												"info" : false,
												"searching" : false,
												data : data,

											});
							// a.buttons().container().appendTo("#dataTable1_wrapper
							// .col-md-6:eq(0)")
						});
	});

	if ($("#doughnutChart").length) {

		var doughnutChartCanvas = $("#doughnutChart").get(0).getContext("2d");
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/dashboarddevice112";
		$.ajax({
			type : 'POST',
			url : serviceUrl,
			dataType : 'json',
			data : "ip=" + "all"

		}).done(
				function(data) {
					// alert(data)
					// $('#chartloading').hide();
					// var total_IpAddress = data[0]['total_IpAddress'];
					var emergancy = data[0]['emergancy'];
					var name0 = data[0]['name'];

					var color0 = data[0]['color'];
					var alerts = data[1]['alerts'];
					var name1 = data[1]['name1'];
					// alert(name1)
					var color1 = data[1]['color1'];
					var critical = data[2]['critical'];
					// alert(critical)
					var name2 = data[2]['name2'];
					// alert(name2)
					var color2 = data[2]['color2'];
					var error = data[3]['error'];
					// alert(error)
					var name3 = data[3]['name3'];
					// alert(name1)
					var color3 = data[3]['color3'];
					var warning = data[4]['warning'];
					// alert(warning)
					var name4 = data[4]['name4'];
					// alert(name1)
					var color4 = data[4]['color4'];
					var notice = data[5]['notice'];
					// alert(notice)
					var name5 = data[5]['name5'];
					// alert(name1)
					var color5 = data[5]['color5'];
					var information = data[6]['information'];
					// alert(information)
					var name6 = data[6]['name6'];
					// alert(name1)
					var color6 = data[6]['color6'];
					var debug = data[7]['debug'];
					// alert(debug)
					var name7 = data[7]['name7'];
					// alert(name7)
					var color7 = data[7]['color7'];
					var text1;
					var all = new Array();
					var name = new Array();
					var color = new Array();

					all = [ emergancy, alerts, critical, error, warning,
							notice, information, debug ];
					name = [ name0, name1, name2, name3, name4, name5, name6,
							name7 ];
					name1 = [ name0 + '(' + emergancy + ')',
							name1 + '(' + alerts + ')',
							name2 + '(' + critical + ')',
							name3 + '(' + error + ')',
							name4 + '(' + warning + ')',
							name5 + '(' + notice + ')',
							name6 + '(' + information + ')',
							name7 + '(' + debug + ')' ];

					color = [ color0, color1, color2, color3, color4, color5,
							color6, color7 ];
					// alert(all)

					// alert(name)
					var doughnutPieData = {
						datasets : [ {
							data : all,
							backgroundColor : color,
							borderColor : color,
						} ],

						// These labels appear in the legend and in the tooltips
						// when hovering different arcs
						labels : name1,
					// legendText:name1
					};
					var doughnutChart = new Chart(doughnutChartCanvas, {
						type : 'doughnut',
						data : doughnutPieData,
						options : doughnutPieOptions1
					});

					if (doughnutChart.data.datasets[0].data[0] === undefined
							|| (emergancy === '0' && alerts === '0'
									&& critical === '0' && error === '0'
									&& warning === '0' && notice === '0'
									&& information === '0' && debug === '0')) {
						new Chart(document.getElementById('doughnutChart'), {
							type : 'pie',
							data : {

								datasets : [ {
									backgroundColor : [ 'rgba(255,255,255,0)', // #4765a0.

									],
									borderColor : [ 'rgba(255,255,255,255)', ],

									data : [ 1 ]
								} ]
							},
							options : {
								plugins : {
									labels : false
								},
								title : {
									display : false,
									text : 'NO Data Available',
									fontSize : 18,
									fontColor : "white",

								},

							}
						});
					}

				});

	}

	var doughnutPieOptions1 = {
		responsive : true,

		plugins : {
			labels : {
				render : 'percentage',
				fontColor : 'white',
				precision : 0,
				fontSize : 12,

				fontStyle : 'normal',
			}
		},

		legend : {

			display : true,
			position : "right",
			labels : {
				fontColor : "white",
				fontSize : 12,
				usePointStyle : true,
				boxWidth : 6,

			},
		},

		title : {
			display : false,
			position : "top",
			// text: "Top Destination Port",
			fontSize : 23,
			fontColor : "white"
		},
		tooltips : {
			custom : function(tooltip) {
				if (!tooltip)
					return;
				// disable displaying the color box;
				// tooltip.displayColors = false;
			},

		},

		onHover : function(event, elements) {
			$("#doughnutChart").css("cursor",
					elements[0] ? "pointer" : "default");
		}

	};

}
function eventDetails11(user) {

	// alert(user)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/dashboard/eventlisting_rule/" + user;

}
function eventDetails12(user) {

	// alert(user)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/dashboard/eventlisting_ip/" + user;

}

function eventDetailssource(user) {

	// alert(user)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/dashboard/sourcelisting_ip/" + user;

}
$(function() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

	var serviceUrl = base_url
			+ "/geographicaldashboard/geographicaldashboardbarchart";

	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
				data : "ip=" + "all",
			})
			.done(
					function(data) {

						// alert(JSON.stringify(data));

						var date_1 = data[0].Date1;
						var date_2 = data[1].Date1;
						var date_3 = data[2].Date1;
						var date_4 = data[3].Date1;
						var date_5 = data[4].Date1;
						var date_6 = data[5].Date1;
						var date_7 = data[6].Date1;
						var date_8 = data[7].Date1;
						var date_9 = data[8].Date1;
						var date_10 = data[9].Date1;
						var date_11 = data[10].Date1;
						var date_12 = data[11].Date1;
						var date_13 = data[12].Date1;
						var date_14 = data[13].Date1;
						var date_15 = data[14].Date1;
						var date_16 = data[15].Date1;
						var date_17 = data[16].Date1;
						var date_18 = data[17].Date1;
						var date_19 = data[18].Date1;
						var date_20 = data[19].Date1;
						var date_21 = data[20].Date1;
						var date_22 = data[21].Date1;
						var date_23 = data[22].Date1;
						var date_24 = data[23].Date1;

						var eventcount1 = data[0].Count;
						var eventcount2 = data[1].Count;
						var eventcount3 = data[2].Count;
						var eventcount4 = data[3].Count;
						var eventcount5 = data[4].Count;
						var eventcount6 = data[5].Count;
						var eventcount7 = data[6].Count;
						var eventcount8 = data[7].Count;
						var eventcount9 = data[8].Count;
						var eventcount10 = data[9].Count;
						var eventcount11 = data[10].Count;
						var eventcount12 = data[11].Count;
						var eventcount13 = data[12].Count;
						var eventcount14 = data[13].Count;
						var eventcount15 = data[14].Count;
						var eventcount16 = data[15].Count;
						var eventcount17 = data[16].Count;
						var eventcount18 = data[17].Count;
						var eventcount19 = data[18].Count;
						var eventcount20 = data[19].Count;
						var eventcount21 = data[20].Count;
						var eventcount22 = data[21].Count;
						var eventcount23 = data[22].Count;
						var eventcount24 = data[23].Count;

						// alert(eventcount1);

						var bardata = {

							labels : [ date_1, date_2, date_3, date_4, date_5,
									date_6, date_7, date_8, date_9, date_10,
									date_11, date_12, date_13, date_14,
									date_15, date_16, date_17, date_18,
									date_19, date_20, date_21, date_22,
									date_23, date_24 ],
							datasets : [ {
								label : 'Total Events',
								data : [ eventcount1, eventcount2, eventcount3,
										eventcount4, eventcount5, eventcount6,
										eventcount7, eventcount8, eventcount9,
										eventcount10, eventcount11,
										eventcount12, eventcount13,
										eventcount14, eventcount15,
										eventcount16, eventcount17,
										eventcount18, eventcount19,
										eventcount20, eventcount21,
										eventcount22, eventcount23,
										eventcount24 ],
								backgroundColor : [ 'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)'
								// 'rgba(255, 99, 132, 0.2)'

								],
								borderColor : [ 'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)',
										'rgba(20,163,127,0.4)' ],
								borderWidth : 1,
								fill : false
							} ]
						};

						if ($("#datehourChart").length) {
							var ctx = document.getElementById("datehourChart");
							// ctx.height = 150;
							var barChartCanvas = $("#datehourChart").get(0)
									.getContext("2d");

							// This will get the first returned node in the
							// jQuery
							// collection.
							var barChart = new Chart(
									barChartCanvas,
									{
										type : 'bar',
										data : bardata,
										options : {
											plugins : {
												labels : false
											},
											// responsive: true,
											// maintainAspectRatio: false,
											scales : {
												yAxes : [ {
													ticks : {
														beginAtZero : true
													},
													gridLines : {
														color : "rgba(204, 204, 204,0.1)"
													}
												} ],
												xAxes : [ {
													gridLines : {
														color : "rgba(204, 204, 204,0.1)"
													}
												} ]
											},
											legend : {
												display : false
											},
											elements : {
												point : {
													radius : 0
												}
											},
											onHover : function(event, elements) {
												$("#datehourChart").css(
														"cursor",
														elements[0] ? "pointer"
																: "default");
											},
											onClick : function(c, i) {
												e = i[0];
											//	console.log(e._index)
												var x_value = this.data.labels[e._index];
												var y_value = this.data.datasets[0].data[e._index];
												//console.log(x_value);
												//console.log(y_value);
												// alert(x_value)
												// alert(y_value)
												getAllEventListing(x_value,
														"Hr");
											}
										},
									});
						}

					});
});

function onclickInfo(name, data1) {
//	alert(name)
//	 alert(data1)
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/healthdashboard/onclickInfoHealth";
	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
				data : "type=" + name + "&data=" + data1
			})
			.done(
					function(data) {
						if (name === 'impact_host') {
							var html = 'Top Impacted Host Summary - ' + data1;
							document.getElementById("detailsHead").innerHTML = html;
						}

						else if (name === 'top_user') {
							var html = 'Top User Summary - ' + data1;
							document.getElementById("detailsHead").innerHTML = html;
						} else if (name === 'src_ip') {
							var html = 'Top Source IP Summary- ' + data1;
							document.getElementById("detailsHead").innerHTML = html;
						} else if (name === 'dest_ip') {
							var html = 'Top Destination IP Summary- ' + data1;
							document.getElementById("detailsHead").innerHTML = html;
						} else if (name === 'dest_port') {
							var html = 'Top Destination Port Summary- ' + data1;
							document.getElementById("detailsHead").innerHTML = html;
						} else if (name === 'threat') {
							var html = 'Top Threat Summary- ' + data1;
							document.getElementById("detailsHead").innerHTML = html;
						}

						 
						
								$('#onClickDataTableDiv').show();
								$('#onClickDataTable1').hide();
								document.getElementById("onClickDataTable")
										.scrollIntoView();
								$('#onClickDataTable').DataTable().destroy();
								var a = $("#onClickDataTable").DataTable({
								columns : [ 
								{
									data : 'date',
										title:'Date & Time'
								},
								{
									data : 'ip',
									title:'Log Source'
								},
								{
									data : 'device',
									title:'Device Type'
								},
								{
									data : 'branch',
									title:'Branch Name'
								},
								{
									data : 'sourceip',
									title:'Source IP'
								}, 
								 {
									data : 'destionip',
					                title:'Destination'
								},
								 {data : 'level',
									 render: function(data, type, row, meta) {
						                   
										 var per=data+"%"; 
						                	 if(data>71){
						                		
						                		 
						                	
						                    return type === 'display' ?
						                    	
						                    		
						                 '<div class="progress">'+
						                    		   '<div class="progress-bar bg-danger" role="progressbar" style="width: '+per+'" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'+
						                    		   '</div>'
						                    		
						                        :
						                        	data;
						                    
						                	 }
						                	 else if(data>56 &&data<71){
						                		 
						                		 return type === 'display' ?
								                		 '<div class="progress">'+
							                    		   '<div class="progress-bar bg-info" role="progressbar" style="width:'+per+'" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'+
							                    		   '</div>'
							                    		
							                        :
							                        	data;
						                	 }
						                	 else{
						                		 //alert(false)
						                		 return type === 'display' ?
						                		 '<div class="progress">'+
					                    		   '<div class="progress-bar bg-warning" role="progressbar" style="width:'+per+'" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'+
					                    		   '</div>'
					                    		
					                        :
					                        	data;
						                	 }
						                } ,
						                title:'Magnitude'
								 },
							
								   {
									data : 'param',
					                title:'Param'
								}, {
									data : 'value',
					                title:'Value'
								}, {
									data : 'count',
					                title:'Count'
								}, 
								{
								data : 'msg',
								title:'Message'
								}, 
							

								],
								"order" : [ [ 1, "desc" ] ],
								lengthChange : !1,
								pageLength : 10,
								lengthChange : false,
								lengthMenu : [ [ 10, 50, 100, -1 ],
										[ 10, 50, 100, "All" ] ],
								retrieve : true,
								
								scrollX : true,
								data : data,
								 columnDefs : [
									 { "width": 30, "targets": 0 },
									 {
									 "targets" : [ 0, 1, 2,
									 3, 4, 5, 6,9 ],
									 "visible" : true,
									 render : function(data,
									 type, row) {
									
									 return (data == 'NA' || data == 'na') ? '-'
									 : data
									 },
									
									 },
									
							 {
								
								 "targets" : [7,8,10],
							
								 "render" : function(
									 data, type,
								 full, meta) {
									// alert(data)
								 if (data == 'NA'
								 || data== 'na') {
								 return '-';
								 } else {
								 return "<div class='text-wrap width-100'>"
								 + data
									 + "</div>";
								 }
									 },
									
									 }, 
									 ],
									 dom : 'Blfrtip',
									  buttons: [
							            {
							                extend: 'excelHtml5',
							                title: 'Summary Report', 
							                className: 'btn btn-primary m-t-10',
							            },
							            {
							                extend: 'pdfHtml5',
							                title: 'Summary Report',
							                className: 'btn btn-primary m-t-10',
							                pageSize : 'A0',
							            }, {
							                extend: 'copyHtml5',
							                title: 'Summary Report',
							                className: 'btn btn-primary m-t-10',
							            }, {
							                extend: 'csvHtml5',
							                title: 'Summary Report',
							                className: 'btn btn-primary m-t-10',
							            },
							          
							        ],
								language : {

								
									search : 'Search:',
							
								},
								
								
							});

				});

}