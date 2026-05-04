$(function() {
	
	var cases2;
	var legendData;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/mitrepichartip";

	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json'
			})
			.done(
					function(impacthostdata) {

						legendData = impacthostdata;
						if ($("#pieCharthost1").length) {
							var pieCharthost1Canvas6 = $("#pieCharthost1").get(
									0).getContext("2d");
							var i;
							var text1;
							var all = new Array();
							var name = new Array();
							for (i = 0; i < impacthostdata.length; i++) {

								all[i] = 10;
								name[i] = impacthostdata[i]['name'] + ' ('
										+ impacthostdata[i]['y'] + ')'
							}

							var doughnutPiehostData7 = {
								datasets : [ {

									data : all,
									backgroundColor : [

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

								} ],

								labels : name
							};
							var pieCharthost1 = new Chart(
									pieCharthost1Canvas6,
									{
										type : 'doughnut',
										data : doughnutPiehostData7,

										options : {
											cutout : '65%',
											radius : '90%',
											aspectRatio : 2,
											responsive : false,
											maintainAspectRatio : false,
											animation : {
												animateScale : true,
												animateRotate : false,

											},

											plugins : {
												legend : {

													display : false,
													position : "right",

													labels : {
														fontColor : "white",
														fontSize : 8,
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
													$("#pieCharthost1")
															.css(
																	"cursor",
																	elements[0] ? "pointer"
																			: "default");
												},
												onClick : function(e) {
													var activePoints = pieCharthost1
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

											}
										},

									});

							ConvertToTable(legendData);

							if (pieCharthost1.data.datasets[0].data[0] === undefined) {
								new Chart(document
										.getElementById('pieCharthost1'), {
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

	AlertdisPiechartdata();
	attckdispiechartData();
	PiechartCasedisprifunction();
	alersemipichart();

});

function ConvertToTable(jData) {
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "name") {
			index = "IP Address";
		} else if (index === "y") {
			index = "Total";
		}
		$headerTr.append($('<th class="customeTable"/>').html(index));
	}
	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for ( var index in arrJSON[i]) {
			$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
		}
		$table.append($tableTr);
	}

	$('#legendTablehost2').append($table);
}

function AlertdisPiechartdata() {
	var legendData;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/mitrepichartDis";

	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json'
			})
			.done(
					function(impacthostdata) {
						legendData = impacthostdata;
						if ($("#Piechartalerdis").length) {
							var PiechartalerdisCanvas6 = $("#Piechartalerdis")
									.get(0).getContext("2d");
							var i;
							var text1;
							var all = new Array();
							var name = new Array();
							for (i = 0; i < impacthostdata.length; i++) {

								all[i] = 10;
								name[i] = impacthostdata[i]['name'] + ' ('
										+ impacthostdata[i]['y'] + ')'
							}

							var doughnutPiehostData7 = {
								datasets : [ {

									data : all,
									backgroundColor : [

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

								} ],

								labels : name
							};
							var Piechartalerdis = new Chart(
									PiechartalerdisCanvas6,
									{
										type : 'doughnut',
										data : doughnutPiehostData7,

										options : {
											cutout : '65%',
											radius : '90%',
											aspectRatio : 2,
											responsive : false,
											maintainAspectRatio : false,
											animation : {
												animateScale : true,
												animateRotate : false,

											},

											plugins : {
												legend : {

													display : false,
													position : "right",

													labels : {
														fontColor : "white",
														fontSize : 8,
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
													$("#Piechartalerdis")
															.css(
																	"cursor",
																	elements[0] ? "pointer"
																			: "default");
												},
												onClick : function(e) {
													var activePoints = Piechartalerdis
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

											}
										},

									});

							ConvertToTable1(legendData);

							if (Piechartalerdis.data.datasets[0].data[0] === undefined) {
								new Chart(document
										.getElementById('Piechartalerdis'), {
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

}

function ConvertToTable1(jData) {
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "name") {
			index = "Parameter";
		} else if (index === "y") {
			index = "Total";
		}
		$headerTr.append($('<th class="customeTable"/>').html(index));
	}
	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for ( var index in arrJSON[i]) {
			$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
		}
		$table.append($tableTr);
	}

	$('#legendTablealerdis').append($table);
}

function attckdispiechartData() {
	var legendData;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/attckdispiechartData";

	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json'
			})
			.done(
					function(impacthostdata) {
						legendData = impacthostdata;
						if ($("#Piechartattackdis").length) {
							var PiechartattackdisCanvas6 = $(
									"#Piechartattackdis").get(0).getContext(
									"2d");
							var i;
							var text1;
							var all = new Array();
							var name = new Array();
							for (i = 0; i < impacthostdata.length; i++) {

								all[i] = 10;
								name[i] = impacthostdata[i]['name'] + ' ('
										+ impacthostdata[i]['y'] + ')'
							}

							var doughnutPiehostData7 = {
								datasets : [ {

									data : all,
									backgroundColor : [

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

								} ],

								labels : name
							};
							var Piechartattackdis = new Chart(
									PiechartattackdisCanvas6,
									{
										type : 'doughnut',
										data : doughnutPiehostData7,

										options : {
											cutout : '65%',
											radius : '90%',
											aspectRatio : 2,
											responsive : false,
											maintainAspectRatio : false,
											animation : {
												animateScale : true,
												animateRotate : false,

											},

											plugins : {
												legend : {

													display : false,
													position : "right",

													labels : {
														fontColor : "white",
														fontSize : 8,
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
													$("#Piechartattackdis")
															.css(
																	"cursor",
																	elements[0] ? "pointer"
																			: "default");
												},
												onClick : function(e) {
													var activePoints = Piechartattackdis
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

											}
										},

									});

							ConvertToTable2(legendData);

							if (Piechartattackdis.data.datasets[0].data[0] === undefined) {
								new Chart(document
										.getElementById('Piechartattackdis'), {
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

}

function ConvertToTable2(jData) {
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "name") {
			index = "Time";
		} else if (index === "y") {
			index = "Alert Count";
		}
		$headerTr.append($('<th class="customeTable"/>').html(index));
	}
	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for ( var index in arrJSON[i]) {
			$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
		}
		$table.append($tableTr);
	}

	$('#legendTattackdis').append($table);
}

function PiechartCasedisprifunction() {
	var legendData;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/PiechartCasedispri";

	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json'
			})
			.done(
					function(impacthostdata) {
						legendData = impacthostdata;
						if ($("#PiechartCasedispri").length) {
							var PiechartCasedispriCanvas6 = $(
									"#PiechartCasedispri").get(0).getContext(
									"2d");
							var i;
							var text1;
							var all = new Array();
							var name = new Array();
							for (i = 0; i < impacthostdata.length; i++) {

								all[i] = 10;
								name[i] = impacthostdata[i]['name'] + ' ('
										+ impacthostdata[i]['y'] + ')'
							}

							var doughnutPiehostData7 = {
								datasets : [ {

									data : all,
									backgroundColor : [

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

								} ],

								labels : name
							};
							var PiechartCasedispri = new Chart(
									PiechartCasedispriCanvas6,
									{
										type : 'doughnut',
										data : doughnutPiehostData7,

										options : {
											cutout : '65%',
											radius : '90%',
											aspectRatio : 2,
											responsive : false,
											maintainAspectRatio : false,
											animation : {
												animateScale : true,
												animateRotate : false,

											},

											plugins : {
												legend : {

													display : false,
													position : "right",

													labels : {
														fontColor : "white",
														fontSize : 8,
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
													$("#PiechartCasedispri")
															.css(
																	"cursor",
																	elements[0] ? "pointer"
																			: "default");
												},
												onClick : function(e) {
													var activePoints = PiechartCasedispri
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

											}
										},

									});

							ConvertToTable3(legendData);

							if (PiechartCasedispri.data.datasets[0].data[0] === undefined) {
								new Chart(
										document
												.getElementById('PiechartCasedispri'),
										{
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

}

function ConvertToTable3(jData) {
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "name") {
			index = "Message";
		} else if (index === "y") {
			index = "Count";
		}
		$headerTr.append($('<th class="customeTable"/>').html(index));
	}
	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for ( var index in arrJSON[i]) {
			$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
		}
		$table.append($tableTr);
	}

	$('#legendCasedispri').append($table);
}

function alersemipichart() {

	$(function() {
		$('#perhalfpi').highcharts({
			credits : {
				enabled : false
			},
			exporting : {
				enabled : false
			},
			title : {
				text : ''
			},
			chart : {
				plotBackgroundColor : null,
				plotBorderWidth : 0,
				plotShadow : false
			},
			plotOptions : {
				pie : {
					allowPointSelect : true,
					cursor : 'pointer',
					dataLabels : {
						enabled : false,
					},
					startAngle : -90,
					endAngle : 90,
					center : [ '50%', '75%' ]
				}
			},
			tooltip : {
				pointFormat : '{series.name}: <b>{point.percentage:.1f}%</b>'
			},
			series : [ {
				colors : [ '#f2c94a', '#f2c94a' ],
				borderColor : [ '#f2c94a', '#13152a' ],
				type : 'pie',
				name : 'Percent Of reduction',
				innerSize : '80%',
				data : [ [ '0 %', 0 ], [ '', 34.1 ],

				]
			} ]
		});
	});

}
cases();
function cases(){
	
	//alert("in cases")
	
	
	var legendData;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/cases";

	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json'
			})
			.done(
					function(cases) {
                    //alert(JSON.stringify(cases))
						cases2 = cases;
						//alert(cases2)
                	spanid();
					});
}
function spanid() {

	$('#cases').text(cases2);
}
