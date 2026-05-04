$(function() {
	
	$('#top10IpPieShow_div').hide();

});

$("#createPieSubmit")
		.click(
				function() {
					var legendData;
					var l = window.location;
					var base_url = l.protocol + "//" + l.host + "/"
							+ l.pathname.split('/')[1];
					var serviceUrl = base_url + "/admin/createPieChart";
					$
							.ajax(
									{
										type : 'POST',
										url : serviceUrl,
										dataType : 'json',
										data : "groupBy=" + $('#groupBy').val()
												+ "&limit=" + $("#limit").val(),
									})
							.done(
									function(data) {
										$('#top10IpPieShow_div').show();

										legendData = data;
										if ($("#pieChartData").length) {
											var pieChartDataCanvas6 = $(
													"#pieChartData").get(0)
													.getContext("2d");
											var i;
											var text1;
											var all = new Array();
											var name = new Array();
											for (i = 0; i < data.length; i++) {
												all[i] = data[i]['y'];
												name[i] = data[i]['name']
														+ ' (' + data[i]['y']
														+ ')'
											}
											var doughnutPiehostData7 = {
												datasets : [ {
													data : all,
													backgroundColor : [

															// test 'rgba(214,
															// 213, 168, 0.9)',
															'rgba(149, 209, 60,255)',
															'rgba(	112, 204, 220, 255)',
															'rgba(220, 38, 127, 255)',
															'rgba(60,109,240,255)',
															'rgba(18, 163, 180, 255)',
															'rgba(47, 75, 124, 255)',
															'rgba(137, 162, 246, 255)',
															'rgba(55, 157, 60, 255)',
															'rgba(0, 65, 68, 255)',
															'rgba(249, 93, 106, 255)', ],
													borderColor : [
															'rgba(149, 209, 60,0.5)',
															'rgba(	112, 204, 220, 0.5)',
															'rgba(220, 38, 127, 0.5)',
															'rgba(60,109,240,0.5)',
															'rgba(18, 163, 180, 0.5)',
															'rgba(47, 75, 124, 0.5)',
															'rgba(137, 162, 246, 0.5)',
															'rgba(55, 157, 60, 0.5)',
															'rgba(0, 65, 68, 0.5)',
															'rgba(249, 93, 106, 0.5)', ],
												} ],

												labels : name
											};
											var pieChartData = new Chart(
													pieChartDataCanvas6,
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
																	onClick : function(
																			event,
																			legendItem) {
																		var myJSON = JSON
																				.stringify(legendItem);
																		var s = legendItem['text'];
																		var s2 = s
																				.indexOf("(");
																		var res = s
																				.substring(
																						0,
																						s2);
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
																	custom : function(
																			tooltip) {
																		if (!tooltip)
																			return;
																	},
																},
																onHover : function(
																		event,
																		elements) {
																	$(
																			"#pieChartData")
																			.css(
																					"cursor",
																					elements[0] ? "pointer"
																							: "default");
																},
																onClick : function(
																		e) {
																	var activePoints = pieChartDestonation
																			.getElementsAtEvent(e);
																	if (activePoints[0]) {
																		var chartData = activePoints[0]['_chart'].config.data;
																		var idx = activePoints[0]['_index'];
																		var label = chartData.labels[idx];
																		var value = chartData.datasets[0].data[idx];

																		var url = "http://example.com/?label="
																				+ label
																				+ "&value="
																				+ value;
																		onclickInfo(
																				"impact_host",
																				label);
																	}
																}

															}

														},

													});

											ConvertToTable(legendData);

											if (pieChartData.data.datasets[0].data[0] === undefined) {
												new Chart(
														document
																.getElementById('pieChartData'),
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
				});

function ConvertToTable(jData) {
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "name") {
			index = "Source IP";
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

	$('#legendTableData').append($table);
}

$("#addFilterBtn").click(function() {
	if (searchVal.length === 0) {
		$("#conditionDiv").hide();
	} else {
		$("#conditionDiv").show();
	}
	$("#addFilterModel").modal("show");
});
var myObject = null;
var searchVal = [];
var data = "";
$("#addFields").click(
		function() {

			var indicator = $("#indicator").val();
			var operator = $("#operator").val();
			var value = $("#value").val();
			var condition = $("#condition").val();
			myObject = new Object();
			myObject.indicator = indicator;
			myObject.operator = operator;
			myObject.value = value;
			myObject.condition = condition;
			searchVal.push(myObject);
			if (condition === "-1") {
				var query = indicator + " " + operator + " " + value + " ";
			} else {
				var query = condition + " " + indicator + " " + operator + " "
						+ value + " ";
			}

			data += query;

			// var data="<div class='row'><font style='font-size: 13px; color:
			// white;'><b><span><lable style='color: white;'
			// id='1'>"+query+"</lable></span></b></font></div>"
			$("#conditionData").text("");
			$("#conditionData").text(data);
			$("#addFilterModel").modal("hide");
			//console.log(searchVal)
		})

$("#generateListing").click(function() {
	var myString = JSON.stringify(searchVal);
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/generateListing";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "value=" + myString + "&filter=" + $("#filter").val(),
	}).done(function(data) {
	});
});
