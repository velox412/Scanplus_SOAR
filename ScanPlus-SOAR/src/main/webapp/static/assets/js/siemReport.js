var datavalorthis1;
window.onload = function() {

	$('#countdiv').hide();
	$('#piecharttable').hide();
	$('#FromDate').datetimepicker({
		autoclose : true,
		format : 'yyyy-mm-dd hh:ii:ss',
		todayHighlight : !0
	}).on('change', function() {
		callToolTipCreateUser('FromDate', 'hide');
	});

	$("#device_ip").multiselect({
		buttonWidth : '97%',
		includeSelectAllOption : true,
		enableFiltering : true,
	});

	$('#ToDate').datetimepicker({
		autoclose : true,
		format : 'yyyy-mm-dd hh:ii:ss',
		todayHighlight : !0
	}).on('change', function() {
		callToolTipCreateUser('ToDate', 'hide');
	});

	var l = window.location;

	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/report/Showallip";
	$
			.ajax({
				url : serviceUrl,
				type : 'GET',
				dataType : 'json'
			})
			.done(
					function(data) {

						var d = data;

						var length = d.length;
						var html = ' <select class="form-control" style="color: white;background-color: #2A3038;" id="device_ip" name="device_ip" multiple="multiple"  data-toggle="tooltip">';
						for (var i = 0; i < length; i++) {
							html += '<option value="' + d[i] + '">' + d[i]
									+ '</option>';
						}
						document.getElementById("device_ipDivvv").innerHTML = html;
						multi2();

					});

	function multi2() {

		$("#device_ip")
				.multiselect(
						{
							buttonWidth : '97%',
							includeSelectAllOption : true,
							enableFiltering : true,
							// includeFilterClearBtn:false
							enableHTML : true,
							templates : {
								
								filter : '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

								filterClearBtn : '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

							}

						});

		$(document).ready(function() {

			$("#device_ip").change(function() {
				
				callToolTipCreateUser('device_ipDivvv', 'hide');

				getcategory($("#device_ip").val());
			});
		});

	}

	function getcategory(datavalorthis) {

		datavalorthis1 = datavalorthis;

	}

	$('#submit-btn').click(function() {

		if (!checkuserform()) {

			event.preventDefault();
		} else if (checkuserform()) {

			$('#siemreportdiv').hide();
			$('#countdiv').show();
			$('#piecharttable').show();
			events();
			pieChartevent66();
			pieChartsource();
			Top10DestinationIP();

			callToolTipCreateUser('FromDate', 'hide');
			callToolTipCreateUser('ToDate', 'hide');
			callToolTipCreateUser('device_ipDivvv', 'hide');

		
		}
	}).show();

	function events() {
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/report/geteventsoccuredcount";
		$.ajax(
				{
					type : 'POST',
					url : serviceUrl,
					dataType : 'json',
					data : "FromDate=" + $('#FromDate').val() + "&ToDate="
							+ $('#ToDate').val() + "&device_ip="
							+ datavalorthis1

				}).done(function(data) {

			spanvalfinal(data);

		});
	}

}

function spanvalfinal(data) {

	var EventCountSpan = data[0];

	$('#EventCountSpan').text(EventCountSpan);

}

var callToolTipCreateUser = function(fieldName, status) {

	if (fieldName == "FromDate") {
		var errorMessage = "<span>Please select From Date<span>";
	} else if (fieldName == "ToDate") {
		var errorMessage = "<span>Please Select To Date<span>";
	} else if (fieldName == "device_ipDivvv") {
	
		var errorMessage = "<span>Please Select Device IP<span>";
	}

	$("#" + fieldName).tooltip({
		trigger : 'manual',
		placement : 'top',
		title : errorMessage,
		animation : true,
		delay : 1000,
		html : true
	});

	if (status == "show") {

		$("#" + fieldName).tooltip('show');

	} else {
		$("#" + fieldName).tooltip('hide');
	}

}
var checkuserform = function() {

	indexError = 0;
	var alphaExp = /^[a-zA-Z]+$/;
	if ($('#FromDate').val().trim() === '') {
		callToolTipCreateUser('FromDate', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} else {

		var a = document.getElementById('FromDate').value;
		var b = document.getElementById('ToDate').value;

		if (Date.parse(a) > Date.parse(b)) {

			swal({
				background : '#191c24',
				text : "To Date should be Greater than From Date",
				width : 400,
				confirmButtonText : "OK",
				preConfirm : function() {
					location.reload();
				}
			})
			return false;
		}
	}

	if ($('#ToDate').val().trim() === '') {
		callToolTipCreateUser('ToDate', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	
	var groupMultiselectedValues1 = [];
	$("#device_ip :selected").each(function() {
		groupMultiselectedValues1.push($(this).val());
	});
	if (groupMultiselectedValues1.toString() === '') {
		
		callToolTipCreateUser('device_ipDivvv', 'show');

		if (indexError == 0) {
		}
		indexError = indexError + 1;

	} else {

		callToolTipCreateUser('device_ipDivvv', 'hide');
	}
	

	if (indexError > 0) {

		return false;

	} else {
		return true;

	}
};
$('#FromDate').on('focus', function() {
	callToolTipCreateUser('FromDate', 'destroy');
});
$('#ToDate').on('click', function() {
	callToolTipCreateUser('ToDate', 'destroy');
});
$('#device_ipDivvv').on('focus', function() {
	callToolTipCreateUser('device_ipDivvv', 'destroy');
});
$("#resetbtn").click(function() {

	$('#FromDate').val("");
	$('#ToDate').val("");
	$("#device_ip").multiselect("clearSelection");
	$("#device_ip").multiselect( 'refresh' );
	
	callToolTipCreateUser('FromDate', 'hide');
	callToolTipCreateUser('ToDate', 'hide');
	callToolTipCreateUser2('device_ipDivvv', 'hide');

}).show();
/*-------------------*/
function pieChartsource() {
	var legendData;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/SourceIpPieChart2";

	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
				data : "FromDate=" + $('#FromDate').val() + "&ToDate="
						+ $('#ToDate').val() + "&device_ip=" + datavalorthis1
			}).done(function(sourcedata) {

		if (JSON.stringify(sourcedata) == "[]") {

			$('#topSourcescardbody').hide();
			$('#topthreatscardbody02').show();
			var pieChartevent02 = 'No Data Available Yet';
			$('#pieChartevent02').text(pieChartevent02);

		} else {

			pieChartsource222(sourcedata);

		}

	});
}
function Top10DestinationIP() {
	var legendDestination;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/DestinationIpPieChart2";

	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
				data : "FromDate=" + $('#FromDate').val() + "&ToDate="
						+ $('#ToDate').val() + "&device_ip=" + datavalorthis1

			}).done(function(destinationdata) {

		if (JSON.stringify(destinationdata) == "[]") {

			$('#topDestinationbody').hide();
			$('#topDestinationbody04').show();
			var pieChartDestination04 = 'No Data Available Yet';
			$('#pieChartDestination04').text(pieChartDestination04);

		} else {
			Top10DestinationIP888(destinationdata);

		}

	});
}
function pieChartevent66() {
	var legendData;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/EventPieChart2";

	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
				data : "FromDate=" + $('#FromDate').val() + "&ToDate="
						+ $('#ToDate').val() + "&device_ip=" + datavalorthis1
			}).done(function(eventdata) {
		if (JSON.stringify(eventdata) == "[]") {
		//	alert(eventdata)
			$('#topthreatscardbody').hide();
			$('#topthreatscardbody66').show();
			var pieChartevent66 = 'No Data Available Yet';
			$('#pieChartevent66').text(pieChartevent66);

		} else {
			trialpichartfun(eventdata);

		}
	});
}

function trialpichartfun(eventdata) {
	var legendData;

	legendData = eventdata;
	if ($("#pieChartevent").length) {
		var pieCharteventCanvas6 = $("#pieChartevent").get(0).getContext("2d");
		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		for (i = 0; i < eventdata.length; i++) {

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

									var myJSON = JSON.stringify(legendItem);

									var s = legendItem['text'];
									var s2 = s.indexOf("(");
									var res = s.substring(0, s2);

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

								if (activePoints[0]) {
									var chartData = activePoints[0]['_chart'].config.data;
									var idx = activePoints[0]['_index'];

									var label = chartData.labels[idx];
									var value = chartData.datasets[0].data[idx];

									var url = "http://example.com/?label="
											+ label + "&value=" + value;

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

}
function ConvertToTableEvent(jData) {

	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Rule Name";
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

	legendTableeventunique(jData);
}
function legendTableeventunique(jData) {

	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Rule Name";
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

	$('#legendTableeventunique').append($table);

}
function pieChartsource222(sourcedata) {
	var legendData;

	legendData = sourcedata;
	// alert(JSON.stringify(impacthostdata))
	if ($("#pieChartsource").length) {
		var pieChartsourceCanvas6 = $("#pieChartsource").get(0)
				.getContext("2d");
		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		// alert(JSON.stringify(impacthostdata))
		// alert(sourcedata.length);
		for (i = 0; i < sourcedata.length; i++) {
			// text1 = dest_portdata[i]['y'] ;

			all[i] = sourcedata[i]['y'];
			name[i] = sourcedata[i]['name'] + ' (' + sourcedata[i]['y'] + ')'
		}
		// alert("impacthostdata"+all+""+name)
		var doughnutPiehostData7 = {
			datasets : [ {
				data : all,
				backgroundColor : [

				// test 'rgba(214, 213, 168, 0.9)',

				'rgba(	112, 204, 220, 255)', 'rgba(220, 38, 127, 255)',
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
		var pieChartsource = new Chart(
				pieChartsourceCanvas6,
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
								$("#pieChartsource").css("cursor",
										elements[0] ? "pointer" : "default");
							},
							onClick : function(e) {
								var activePoints = pieChartsource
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
		ConvertToTableSourceIP(legendData);
	

		if (pieChartsource.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieChartsource'), {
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

}

function ConvertToTableSourceIP(jData) {

	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Log Source";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Total";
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

	$('#legendsourceTable').append($table);

	legendsourceTableunique(jData);
}
function legendsourceTableunique(jData) {
	// console.log(jData);
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Log Source";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Total";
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
	// console.log($table);

	$('#legendsourceTableunique').append($table);

}
function Top10DestinationIP888(destinationdata) {
	var destinationdata;

	legendDestination = destinationdata;
	if ($("#pieChartDestination").length) {
		var pieChartDestinationCanvas6 = $("#pieChartDestination").get(0)
				.getContext("2d");
		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		for (i = 0; i < destinationdata.length; i++) {
			all[i] = destinationdata[i]['y'];
			name[i] = destinationdata[i]['name'] + ' ('
					+ destinationdata[i]['y'] + ')'
		}
		var doughnutPiehostData7 = {
			datasets : [ {
				data : all,
				backgroundColor : [

				// test 'rgba(214, 213, 168, 0.9)',

				'rgba(149, 209, 60,255)', 'rgba(	112, 204, 220, 255)',
						'rgba(220, 38, 127, 255)',

						'rgba(60,109,240,255)', 'rgba(18, 163, 180, 255)',
						'rgba(47, 75, 124, 255)', 'rgba(137, 162, 246, 255)',
						'rgba(55, 157, 60, 255)', 'rgba(0, 65, 68, 255)',
						'rgba(249, 93, 106, 255)',

				],
				borderColor : [ 'rgba(149, 209, 60,0.5)',
						'rgba(	112, 204, 220, 0.5)', 'rgba(220, 38, 127, 0.5)',

						'rgba(60,109,240,0.5)', 'rgba(18, 163, 180, 0.5)',
						'rgba(47, 75, 124, 0.5)', 'rgba(137, 162, 246, 0.5)',
						'rgba(55, 157, 60, 0.5)', 'rgba(0, 65, 68, 0.5)',
						'rgba(249, 93, 106, 0.5)',

				],

			} ],

			labels : name
		};
		var pieChartDestonation = new Chart(
				pieChartDestinationCanvas6,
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
									var myJSON = JSON.stringify(legendItem);
									var s = legendItem['text'];
									var s2 = s.indexOf("(");
									var res = s.substring(0, s2);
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
								$("#pieChartDestination").css("cursor",
										elements[0] ? "pointer" : "default");
							},
							onClick : function(e) {
								var activePoints = pieChartDestonation
										.getElementsAtEvent(e);
								if (activePoints[0]) {
									var chartData = activePoints[0]['_chart'].config.data;
									var idx = activePoints[0]['_index'];
									var label = chartData.labels[idx];
									var value = chartData.datasets[0].data[idx];

									var url = "http://example.com/?label="
											+ label + "&value=" + value;
									onclickInfo("impact_host", label);
								}
							}

						}

					},

				});

		ConvertToTableDestinationIP(legendDestination);

		if (pieChartDestonation.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieChartDestination'), {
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

}

function ConvertToTableDestinationIP(jData) {
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Destination IP";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Total";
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

	$('#legendTableDestination').append($table);
	legendTableDestinationunique(jData);
}
function legendTableDestinationunique(jData) {

	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "name") {
			index = "Destination IP";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Total";
			$headerTr.append($('<th class="customeTable"/>').html(index));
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

	$('#legendTableDestinationunique').append($table);

}
/*----------------------*/
function showpiechartthreats() {

	$('#topthreatscardbody').show();
	$('#topthreatscardbody2').hide();
	$('#topthreatscardfooter').show();

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa fa-pie-chart" aria-hidden="true"></i></span></a>';

	document.getElementById("buttonchartthreats").innerHTML = html;
}

function showtableinfothreats() {

	$('#topthreatscardbody').hide();
	$('#topthreatscardbody2').show();
	$('#topthreatscardfooter').hide();

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa  fa-table" aria-hidden="true"></i></span></a>';

	document.getElementById("buttonchartthreats").innerHTML = html;
}
function showpiechartSource() {

	$('#topSourcescardbody').show();
	$('#topSourcescardbody2').hide();
	$('#legendsourceTablefooter').show();

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa fa-pie-chart" aria-hidden="true"></i></span></a>';

	document.getElementById("buttonchartSource").innerHTML = html;
}

function showtableinfoSource() {

	$('#topSourcescardbody').hide();
	$('#topSourcescardbody2').show();
	$('#legendsourceTablefooter').hide();

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa  fa-table" aria-hidden="true"></i></span></a>';

	document.getElementById("buttonchartSource").innerHTML = html;
}
function showpiechartDestination() {

	$('#topDestinationbody').show();
	$('#topDestinationbody2').hide();
	$('#legendTableDestinationdiv').show();

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa fa-pie-chart" aria-hidden="true"></i></span></a>';

	document.getElementById("buttonchartDestination").innerHTML = html;
}

function showtableinfoDestination() {

	$('#topDestinationbody2').show();
	$('#topDestinationbody').hide();

	$('#legendTableDestinationdiv').hide();

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa  fa-table" aria-hidden="true"></i></span></a>';

	document.getElementById("buttonchartDestination").innerHTML = html;
}

