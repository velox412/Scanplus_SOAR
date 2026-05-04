window.onload = function() {

	compliencetableonload();
	chartlinegraghtrengrad();
	myCharttrengaudge();
	myygaudge();
	chartlinegraph2();

	setTimeout(function() {
		hosttable();
	}, 3000);

}

function directtodetailpage(user) {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/dashboard/DetailDataDashboard/" + user;

}

function compliencetableonload() {
	var jData = [ {
		"COMPLIENCE NAME" : "ISO 27031",
		"TYPE" : "IT disaster recovery",

		"IP" : "182.48.194.218",
		"Missing Config" : "5"

	}, {
		"COMPLIENCE NAME" : "NIST CSF",
		"TYPE" : "framework ",

		"IP" : "10.255.252.156",
		"Missing Config" : "10"
	}, {
		"COMPLIENCE NAME" : "NIST SP 800-53",
		"TYPE" : "cloud security",

		"IP" : "198.155.0.30",
		"Missing Config" : "4"

	}, {
		"COMPLIENCE NAME" : "COSO",
		"TYPE" : "Internal controls",

		"IP" : "61.81.0.190",
		"Missing Config" : "1"

	}, {
		"COMPLIENCE NAME" : "NIST SP 800-171",
		"TYPE" : "security frameworks",

		"IP" : "182.48.194.219",
		"Missing Config" : "8",

	}, {
		"COMPLIENCE NAME" : "ISO 27018",
		"TYPE" : "cloud computing",

		"IP" : "208.91.112.63",
		"Missing Config" : "5"

	}, {
		"COMPLIENCE NAME" : "CIS",
		"TYPE" : "Network",

		"IP" : "192.168.0.190",
		"Missing Config" : "2"

	}, {
		"COMPLIENCE NAME" : "NIST SP 800-53",
		"TYPE" : "cloud security",

		"IP" : "182.48.194.218",
		"Missing Config" : "1"

	}, {
		"COMPLIENCE NAME" : "NIST SP 800-171",
		"TYPE" : "security frameworks",

		"IP" : "49.88.112.114",
		"Missing Config" : "8"

	}, {
		"COMPLIENCE NAME" : "NIST CSF",
		"TYPE" : "framework ",

		"IP" : "182.48.194.218",
		"Missing Config" : "10"
	}, {
		"COMPLIENCE NAME" : "CIS",
		"TYPE" : "Network",

		"IP" : "192.168.0.201",
		"Missing Config" : "7"

	}, {
		"COMPLIENCE NAME" : "COSO",
		"TYPE" : "Internal controls",

		"IP" : "198.155.0.30",
		"Missing Config" : "3",

	}, {
		"COMPLIENCE NAME" : "COBIT",
		"TYPE" : "security management",

		"IP" : "192.168.0.202",
		"Missing Config" : "6"

	}, {
		"COMPLIENCE NAME" : "HITRUST",
		"TYPE" : "Risk analysis",

		"IP" : "182.48.194.218",
		"Missing Config" : "5"

	}, {
		"COMPLIENCE NAME" : "NIST SP 1800",
		"TYPE" : "frameworks",

		"IP" : "198.155.0.31",
		"Missing Config" : "3"

	}, {
		"COMPLIENCE NAME" : "ISO 27018",
		"TYPE" : "cloud computing",

		"IP" : "192.168.0.165",
		"Missing Config" : "5"

	}, {
		"COMPLIENCE NAME" : "COBIT",
		"TYPE" : "security management",

		"IP" : "192.168.0.156",
		"Missing Config" : "1"

	}, {
		"COMPLIENCE NAME" : "HITRUST",
		"TYPE" : "Risk analysis",

		"IP" : "182.48.194.218",
		"Missing Config" : "4"

	}, {
		"COMPLIENCE NAME" : "NIST SP 1800",
		"TYPE" : "frameworks",

		"IP" : "182.05.194.128",
		"Missing Config" : "8"

	}, {
		"COMPLIENCE NAME" : "COSO",
		"TYPE" : "Internal controls",

		"IP" : "182.48.194.218",
		"Missing Config" : "6"

	}, {
		"COMPLIENCE NAME" : "ISO 27040",
		"TYPE" : "storage security",

		"IP" : "182.48.23.1",
		"Missing Config" : "2"
	}, {
		"COMPLIENCE NAME" : "ISO 27799",
		"TYPE" : "HIPAA",

		"IP" : "182.48.29.214",
		"Missing Config" : "15"

	}, {
		"COMPLIENCE NAME" : "NIST SP 800-53",
		"TYPE" : "cloud security",

		"IP" : "182.63.25.175",
		"Missing Config" : "3"

	} ];
	compliencetable(jData);

}

function compliencetable(jData) {

	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable1" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable1"/>');

	for ( var index in arrJSON[0]) {

		$headerTr.append($('<th class="customeTable1"/>').html(index));
	}
	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable1"/>');
		for ( var index in arrJSON[i]) {
			$tableTr.append($('<td class="customeTable1"/>').html(
					arrJSON[i][index]));
		}
		$table.append($tableTr);
	}

	$('#tableforComplience').append($table);

}

function chartlinegraghtrengrad() {

	var ctx = document.getElementById("chartlinegraghtrengrad")
			.getContext("2d");

	/** * Gradient ** */
	var gradient = ctx.createLinearGradient(0, 0, 0, 400);
	gradient.addColorStop(0, 'rgba(250,174,50,1)');
	gradient.addColorStop(1, 'rgb(197,148,75,0)');
	/** ************ */

	var data = {
		labels : [ "10:00PM", "11:00PM", "12:00PM", "01:00PM", "02:00PM",
				"03:00PM", "04:00PM" ],
		datasets : [ {
			fillColor : gradient, // Put the gradient here as a fill color
			strokeColor : "#ff6c23",
			pointColor : "#ff6c2300",
			pointStrokeColor : "#ff6c2300",
			pointHighlightFill : "#ff6c2300",
			pointHighlightStroke : "#ff6c2300",

			data : [ 25, 32, 22, 28, 22, 30, 38 ],

		} ]
	};

	var options = {
		responsive : true,
		datasetStrokeWidth : 0,
		tooltipFillColor : "rgba(0,0,0,0.8)",

	};

	var myLineChart = new Chart(ctx).Line(data, options);

}

function myCharttrengaudge() {

	var ctx = document.getElementById("chartlinegraghtrend").getContext("2d");

	/** * Gradient ** */
	var gradient = ctx.createLinearGradient(0, 0, 0, 400);
	gradient.addColorStop(0, 'rgba(0,0,0,0)');
	gradient.addColorStop(1, 'rgba(0,0,0,0)');
	/** ************ */

	var data = {
		labels : [ "4/10", "5/10", "6/10", "7/10", "8/10", "9/10", "10/10",
				"11/10", "12/10", "14/10" ],
		datasets : [ {
			fillColor : gradient, // Put the gradient here as a fill color
			strokeColor : "#d72b1c",
			pointColor : "#d72b1c",
			pointStrokeColor : "#d72b1c",
			pointHighlightFill : "#d72b1c",
			pointHighlightStroke : "#d72b1c",
			data : [ 3, 25, 10, 22, 13, 29, 18, 30, 22, 35 ]
		} ]
	};

	var options = {
		responsive : true,
		datasetStrokeWidth : 2,
		pointDotStrokeWidth : 1,
		tooltipFillColor : "rgba(0,0,0,0.8)",

	};

	var myLineChart = new Chart(ctx).Line(data, options);

}

function myygaudge() {

	$(function() {
		$('#perhalfpi1').highcharts({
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
				type : 'gauge',
				plotBackgroundColor : null,
				plotBorderWidth : 0,
				plotShadow : false,
				height : 400,

			},
			plotOptions : {
				pie : {
					allowPointSelect : true,
					cursor : 'pointer',
					dataLabels : {
						enabled : false,
					},
					/*
					 * startAngle : -90, endAngle : 32, center : [ '2%', '2%' ]
					 */
					startAngle : -90,
					endAngle : 90,
					center : [ '47%', '15%' ]
				}
			},
			tooltip : {
				pointFormat : '{series.name}: <b>{point.percentage:.1f}%</b>'
			},
			series : [ {
				colors : [ '#ff0000', '#212442' ],
				borderColor : [ '#ff0000', '#212442' ],
				type : 'pie',
				name : 'Percent Of reduction',
				innerSize : '75%',
				data : [ [ '35 %', 35 ], [ '65', 65 ],

				]
			} ]
		});
	});

}
function chartlinegraph2() {
	Highcharts.chart('container', {
		title : {
			text : 'Complience Chart',
			style : {
				color : '#d72b1c',
				fill : '#d72b1c',
				fontWeight : 'bold',
				fontSize : '23px'

			}

		},

		yAxis : {
			title : {
				text : ''
			},
			gridLineColor : '#197F07'
		},

		xAxis : {
			categories : [ 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul',
					'Aug', 'Sep', 'Oct', 'Nov' ],

			accessibility : {
				rangeDescription : ''
			},

		},

		legend : {
			layout : 'vertical',
			align : 'right',
			verticalAlign : 'middle'
		},

		plotOptions : {
			series : {
				label : {
					connectorAllowed : false
				},

			}
		},

		series : [ {

			data : [ 43934, 48656, 65165, 81827, 112143, 142383, 171533,
					165174, 155157, 161454, 154610 ]
		} ],

		responsive : {
			rules : [ {
				condition : {
					maxWidth : 500
				},
				chartOptions : {
					legend : {
						layout : 'horizontal',
						align : 'center',
						verticalAlign : 'bottom'
					}
				}
			} ]
		}

	});

}

function hosttable() {

	// alert('ok')
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/devicetypedashboard/statewiseipdispaly";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',

	}).done(function(data) {
		// alert(data)
		var a = $("#EventAllDetails1").DataTable({

			"paging" : false,
			"ordering" : false,
			"info" : false,
			"searching" : false,
			scrollY : true,
			data : data,

		});

		$('#headerspinner').hide();

	});

}