window.onload = function() {

	var valueofdetails = $('#valueofdetails').val();
	$('#detailvalueget').text(valueofdetails);
	$('#assetpiechartsDiv').hide();

	piechartwindowsdataonload();
	piechartLinuxdataonload();
	piechartMaconload();
	topologynodespre();
	tableoneclick(valueofdetails);
}

function tableoneclick(valueofdetails) {
	if (valueofdetails == "Total incidence") {
		var jData = [ {
			"SOURCE" : "192.168.0.1",
			"DESTINATION" : "182.48.194.218",
			"TYPE" : "open",
			"ASSIGNED" : "operation2",
			"Layer" : "network",
			" Date& Time" : "2022-09-06 12:18:16"
		}, {
			"SOURCE" : "198.155.0.30",
			"DESTINATION" : "10.255.252.156",
			"TYPE" : "close",
			"ASSIGNED" : "operation1",
			"Layer" : "HIPS",
			" Date& Time" : "2022-04-14 15:12:53"
		}, {
			"SOURCE" : "192.168.0.230",
			"DESTINATION" : "239.255.102.18",
			"TYPE" : "open",
			"ASSIGNED" : "operation1",
			"Layer" : "NIPS",
			" Date& Time" : "2022-08-29 12:18:14"
		}, {
			"SOURCE" : "61.81.0.190",
			"DESTINATION" : "182.48.194.219",
			"TYPE" : "close",
			"ASSIGNED" : "operation2",
			"Layer" : "NIPS",
			" Date& Time" : "2022-04-06 11:32:59"
		}, {
			"SOURCE" : "208.91.112.63",
			"DESTINATION" : "192.168.0.190",
			"TYPE" : "open",
			"ASSIGNED" : "operation3",
			"Layer" : "HIPS",
			" Date& Time" : "2022-01-29 13:32:15"
		}, {
			"SOURCE" : "49.88.112.114",
			"DESTINATION" : "192.168.0.201",
			"TYPE" : "open",
			"ASSIGNED" : "operation1",
			"Layer" : "Network",
			" Date& Time" : "2022-08-09 18:13:40"
		}, {
			"SOURCE" : "198.155.0.30",
			"DESTINATION" : "192.168.0.202",
			"TYPE" : "close",
			"ASSIGNED" : "operation2",
			"Layer" : "HIPS",
			" Date& Time" : "2022-04-06 13:41:50"
		}, {
			"SOURCE" : "198.155.0.31",
			"DESTINATION" : "192.168.0.165",
			"TYPE" : "close",
			"ASSIGNED" : "operation3",
			"Layer" : "NIPS",
			" Date& Time" : "2022-04-11 11:32:59"
		} ];
		tableone(jData);
	} else if (valueofdetails == "Resolve incidence") {

		var jData = [ {
			"SOURCE" : "169.254.65.242",
			"DESTINATION" : "192.168.0.205",
			"TYPE" : "close",
			"ASSIGNED" : "operation1",
			"Layer" : "HIPS",
			" Date& Time" : "2022-03-03 12:51:21"
		}, {
			"SOURCE" : "169.254.23.227",
			"DESTINATION" : "192.168.0.201",
			"TYPE" : "open",
			"ASSIGNED" : "operation2",
			"Layer" : "NIPS",
			" Date& Time" : "2022-08-29 12:06:52"
		}, {
			"SOURCE" : "192.168.0.201",
			"DESTINATION" : "192.168.0.165",
			"TYPE" : "close",
			"ASSIGNED" : "operation3",
			"Layer" : "network",
			" Date& Time" : "2022-03-11 15:21:17"
		}, {
			"SOURCE" : "192.168.0.230",
			"DESTINATION" : "172.29.64.1",
			"TYPE" : "close",
			"ASSIGNED" : "operation3",
			"Layer" : "network",
			" Date& Time" : "2022-03-03 12:38:13"
		}, {
			"SOURCE" : "118.25.6.39",
			"DESTINATION" : "192.168.0.100",
			"TYPE" : "close",
			"ASSIGNED" : "operation2",
			"Layer" : "NIPS",
			" Date& Time" : "2022-02-18 18:02:28"
		}, {
			"SOURCE" : "239.255.255.250",
			"DESTINATION" : "192.168.0.217",
			"TYPE" : "open",
			"ASSIGNED" : "operation1",
			"Layer" : "HIPS",
			" Date& Time" : "2022-03-14 18:36:43"
		}, {
			"SOURCE" : "224.0.0.252",
			"DESTINATION" : "192.168.0.29",
			"TYPE" : "open",
			"ASSIGNED" : "operation3",
			"Layer" : "NIPS",
			" Date& Time" : "2022-03-22 16:29:30"
		}, {
			"SOURCE" : "151.101.154.137",
			"DESTINATION" : "192.168.0.139",
			"TYPE" : "close",
			"ASSIGNED" : "operation3",
			"Layer" : "HIPS",
			" Date& Time" : "2022-03-20 11:50:30"
		} ];
		tableone(jData);

	} else if (valueofdetails == "Unsecured") {
		$('#topologynoderowdiv').show();
	} else if (valueofdetails == "Unprotected") {
		$('#topologynoderowdiv').show();
	} else if (valueofdetails == "Assets in violation") {

		var jData = [ {
			"CVE" : "CVE-2022-22476",
			"CVSS SCORE" : "5",
			"VULNERABILITY ASSESSMENT" : "Identity spoofing",
			"DEVICES" : "1",
			"GLOBAL EXPLOIT ACTIVITY" : "1",

		}, {
			"CVE" : "CVE-2022-22393",
			"CVSS SCORE" : "3.1",
			"VULNERABILITY ASSESSMENT" : "Information disclosure",
			"DEVICES" : "2",
			"GLOBAL EXPLOIT ACTIVITY" : "1",

		}, {
			"CVE" : "CVE-2021-39038",
			"CVSS SCORE" : "4.4",
			"VULNERABILITY ASSESSMENT" : "Clickjacking vulnerability",
			"DEVICES" : "2",
			"GLOBAL EXPLOIT ACTIVITY" : "1",

		}, {
			"CVE" : "CVE-2021-23450",
			"CVSS SCORE" : "9.8",
			"VULNERABILITY ASSESSMENT" : "Remote code execution",
			"DEVICES" : "3",
			"GLOBAL EXPLOIT ACTIVITY" : "1",
		}, {
			"CVE" : "CVE-2020-10693",
			"CVSS SCORE" : "5.3",
			"VULNERABILITY ASSESSMENT" : "Bypass security",
			"DEVICES" : "1",
			"GLOBAL EXPLOIT ACTIVITY" : "1",

		}, {
			"CVE" : "CVE-2018-25031",
			"CVSS SCORE" : "5.4",
			"VULNERABILITY ASSESSMENT" : "Spoofing attack",
			"DEVICES" : "3",
			"GLOBAL EXPLOIT ACTIVITY" : "1",
		}, {
			"CVE" : "CVE-2021-39031",
			"CVSS SCORE" : "7.5",
			"VULNERABILITY ASSESSMENT" : "LDAP injection",
			"DEVICES" : "1",
			"GLOBAL EXPLOIT ACTIVITY" : "1",
		}, {
			"CVE" : "CVE-2022-22310",
			"CVSS SCORE" : "4.8",
			"VULNERABILITY ASSESSMENT" : "Information Disclosure",
			"DEVICES" : "1",
			"GLOBAL EXPLOIT ACTIVITY" : "1",

		} ];
		tableone(jData);
		$('#assetpiechartsDiv').show();
	} else if (valueofdetails == "Accounts in violation") {
	}

}

function tableone(jData) {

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

	$('#tablefordatadetails').append($table);

}

function piechartwindowsdataonload() {
	var destinationdata = [ {
		"name" : "192.168.0.1",
		"y" : 48
	}, {
		"name" : "192.168.0.201",
		"y" : 52
	} ];
	piechartwindowsdata(destinationdata);
}

function piechartwindowsdata(destinationdata) {

	if ($("#pieChartWindows").length) {
		var pieChartDestinationCanvas6 = $("#pieChartWindows").get(0)
				.getContext("2d");
		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		for (i = 0; i < destinationdata.length; i++) {
			all[i] = destinationdata[i]['y'];

		}
		var doughnutPiehostData7 = {
			datasets : [ {
				data : all,
				backgroundColor : [ 'rgba(242, 112, 160, 1)',
						'rgb(19 ,21 ,42,1)'

				],
				borderColor : [ 'rgba(242, 112, 160, 1)',
						'rgb(38 ,34 ,34 , 0.7)'

				],

			} ],

		};
		var pieChartDestonation = new Chart(pieChartDestinationCanvas6, {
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

					},
					title : {
						display : false,
						position : "top",
						fontSize : 23,
						fontColor : "white"
					},

				}

			},

		});

		if (pieChartDestonation.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieChartWindows'), {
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
function piechartLinuxdataonload() {

	var destinationdata = [ {
		"name" : "192.168.0.1",
		"y" : 20
	}, {
		"name" : "192.168.0.201",
		"y" : 80
	} ];
	piechartLinuxdata(destinationdata);

}

function piechartLinuxdata(destinationdata) {

	if ($("#pieChartLinux").length) {
		var pieChartDestinationCanvas6 = $("#pieChartLinux").get(0).getContext(
				"2d");
		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		for (i = 0; i < destinationdata.length; i++) {
			all[i] = destinationdata[i]['y'];

		}
		var doughnutPiehostData7 = {
			datasets : [ {
				data : all,
				backgroundColor : [ 'rgb(16 ,180, 211,1)', 'rgb(19 ,21 ,42,1)'

				],
				borderColor : [ 'rgb(16 ,180, 211,1)', 'rgb(38 ,34 ,34 , 0.7)'

				],

			} ],

		};
		var pieChartDestonation = new Chart(pieChartDestinationCanvas6, {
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

					},
					title : {
						display : false,
						position : "top",
						fontSize : 23,
						fontColor : "white"
					},

				}

			},

		});

		if (pieChartDestonation.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieChartLinux'), {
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

function piechartMaconload() {

	var destinationdata = [ {
		"name" : "192.168.0.1",
		"y" : 30
	}, {
		"name" : "192.168.0.201",
		"y" : 70
	} ];
	piechartMacdata(destinationdata);

}

function piechartMacdata(destinationdata) {

	if ($("#pieChartMac").length) {
		var pieChartDestinationCanvas6 = $("#pieChartMac").get(0).getContext(
				"2d");
		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		for (i = 0; i < destinationdata.length; i++) {
			all[i] = destinationdata[i]['y'];

		}
		var doughnutPiehostData7 = {
			datasets : [ {
				data : all,
				backgroundColor : [ 'rgb(250, 186, 42,1)', 'rgb(19 ,21 ,42,1)'

				],
				borderColor : [ 'rgb(250, 186, 42,1)', 'rgb(38 ,34 ,34 , 0.7)'

				],

			} ],

		};
		var pieChartDestonation = new Chart(pieChartDestinationCanvas6, {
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

					},
					title : {
						display : false,
						position : "top",
						fontSize : 23,
						fontColor : "white"
					},

				}

			},

		});

		if (pieChartDestonation.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieChartMac'), {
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

function topologynodespre() {

	var deviceList = [ {
		"Device_name" : "Router_1_loc1",
		"Message" : "IP Address Conflict",
		"IP" : "182.63.25.175",
		"severity" : "High"

	}, {
		"Device_name" : "Router_2_loc1",
		"Message" : "The Network Path Cannot Be Found",
		"IP" : "182.63.25.175",
		"severity" : "medium"

	}, {
		"Device_name" : "Router_3_loc1",
		"Message" : "Duplicate Name Exists on the Network",
		"IP" : "182.63.25.175",
		"severity" : "High"

	}, {
		"Device_name" : "Router_4_loc1",
		"Message" : "Limited or No Connectivity",
		"IP" : "182.63.25.175",
		"severity" : "medium"

	}, {
		"Device_name" : "Router_5_loc1",
		"Message" : "Connected With Limited Access",
		"IP" : "182.63.25.175",
		"severity" : "medium"

	}, {
		"Device_name" : "Router_1_loc2",
		"Message" : "Unable to Join Network Failure",
		"IP" : "182.63.25.175",
		"severity" : "High"

	}, {
		"Device_name" : "Router_2_loc2",
		"Message" : "Unable to Establish the VPN Connection",
		"IP" : "182.63.25.175",
		"severity" : "low"

	}, {
		"Device_name" : "Router_3_loc2",
		"Message" : "Physical connectivity issues",
		"IP" : "182.63.25.175",
		"severity" : "medium"

	}, {
		"Device_name" : "Router_4_loc2",
		"Message" : "Slow DNS lookups",
		"IP" : "182.63.25.175",
		"severity" : "High"

	}, {
		"Device_name" : "Router_1_loc3",
		"Message" : "Duplicate and static IP addresses",
		"IP" : "182.63.25.175",
		"severity" : "medium"

	}, {
		"Device_name" : "Router_2_loc3",
		"Message" : "Exhausted IP addresses",
		"IP" : "182.63.25.175",
		"severity" : "High"

	}, {
		"Device_name" : "Router_3_loc3",
		"Message" : "VLAN problem",
		"IP" : "182.63.25.175",
		"severity" : "low"

	}, {
		"Device_name" : "Router_4_loc3",
		"Message" : "VPN problems",
		"IP" : "182.63.25.175",
		"severity" : "medium"

	}, {
		"Device_name" : "Router_5_loc3",
		"Message" : "connection error",
		"IP" : "182.63.25.175",
		"severity" : "High"

	}, {
		"Device_name" : "Router_6_loc3",
		"Message" : "Excessive usage",
		"IP" : "182.63.25.175",
		"severity" : "medium"

	}, {
		"Device_name" : "Router_1_loc4",
		"Message" : "connectivity issue",
		"IP" : "182.63.25.175",
		"severity" : "medium"

	}, {
		"Device_name" : "Router_2_loc4",
		"Message" : "Slow Network",
		"IP" : "182.63.25.175",
		"severity" : "High"

	}, {
		"Device_name" : "Router_3_loc4",
		"Message" : "Slow DNS lookups",
		"IP" : "182.63.25.175",
		"severity" : "High"

	}, {
		"Device_name" : "Router_4_loc4",
		"Message" : "Excessive usage",
		"IP" : "182.63.25.175",
		"severity" : "medium"

	}, {
		"Device_name" : "Router_1_loc5",
		"Message" : "VLAN problem",
		"IP" : "182.63.25.175",
		"severity" : "medium"

	}, {
		"Device_name" : "Router_2_loc5",
		"Message" : "Physical connectivity issues",
		"IP" : "182.63.25.175",
		"severity" : "low"

	}, {
		"Device_name" : "Router_3_loc5",
		"Message" : "The Network Path Cannot Be Found",
		"IP" : "182.63.25.175",
		"severity" : "High"

	}, {
		"Device_name" : "Router_4_loc5",
		"Message" : "IP Address Conflict",
		"IP" : "182.63.25.175",
		"severity" : "low"

	}, {
		"Device_name" : "Router_1_loc6",
		"Message" : "Limited or No Connectivity",
		"IP" : "182.63.25.175",
		"severity" : "low"

	}, {
		"Device_name" : "Router_2_loc6",
		"Message" : "IP Address Conflict",
		"IP" : "182.63.25.175",
		"severity" : "High"

	}, {
		"Device_name" : "Router_3_loc6",
		"Message" : "Excessive usage",
		"IP" : "182.63.25.175",
		"severity" : "medium"

	}, {
		"Device_name" : "Router_1_loc7",
		"Message" : "The Network Path Cannot Be Found",
		"IP" : "182.63.25.175",
		"severity" : "low"

	}, {
		"Device_name" : "Router_2_loc7",
		"Message" : "Physical connectivity issues",
		"IP" : "182.63.25.175",
		"severity" : "medium"

	} ];

	var nodedataa = [ [ 'Center', 'location_0' ], [ 'Center', 'location_1' ],
			[ 'Center', 'location_2' ], [ 'Center', 'location_3' ],
			[ 'Center', 'location_4' ], [ 'Center', 'location_5' ],
			[ 'Center', 'location_6' ], [ 'Center', 'location_7' ],
			[ 'location_1', 'Router_1_loc1' ],
			[ 'location_1', 'Router_2_loc1' ],
			[ 'location_1', 'Router_3_loc1' ],
			[ 'location_1', 'Router_4_loc1' ],
			[ 'location_1', 'Router_5_loc1' ],
			[ 'location_2', 'Router_1_loc2' ],
			[ 'location_2', 'Router_2_loc2' ],
			[ 'location_2', 'Router_3_loc2' ],
			[ 'location_2', 'Router_4_loc2' ],
			[ 'location_3', 'Router_1_loc3' ],
			[ 'location_3', 'Router_2_loc3' ],
			[ 'location_3', 'Router_3_loc3' ],
			[ 'location_3', 'Router_4_loc3' ],
			[ 'location_3', 'Router_5_loc3' ],
			[ 'location_3', 'Router_6_loc3' ],
			[ 'location_4', 'Router_1_loc4' ],
			[ 'location_4', 'Router_2_loc4' ],
			[ 'location_4', 'Router_3_loc4' ],
			[ 'location_4', 'Router_4_loc4' ],
			[ 'location_5', 'Router_1_loc5' ],
			[ 'location_5', 'Router_2_loc5' ],
			[ 'location_5', 'Router_3_loc5' ],
			[ 'location_5', 'Router_4_loc5' ],
			[ 'location_6', 'Router_1_loc6' ],
			[ 'location_6', 'Router_2_loc6' ],
			[ 'location_6', 'Router_3_loc6' ],
			[ 'location_7', 'Router_1_loc7' ],
			[ 'location_7', 'Router_2_loc7' ] ];
	topologynodes(deviceList, nodedataa);
	topologytable(deviceList);
}

function topologynodes(deviceList, nodedataa) {

	var nodeList = [];
	let node = new Object();

	node["location_0"] = "location_0";
	node["location_1"] = "location_1";
	node["location_2"] = "location_2";
	node["location_3"] = "location_3";
	node["location_4"] = "location_4";
	node["location_5"] = "location_5";
	node["location_6"] = "location_6";
	node["location_7"] = "location_7";
	node["Center"] = "DNS resolution errors, TCP connection timeout";

	for (var i = 0; i < deviceList.length; i++) {
		var devicename = deviceList[i].Device_name;
		var message = deviceList[i].Message;

		node[devicename] = message;

	}
	nodeList.push(node);

	// console.log("noooddee listtt::::>>" + JSON.stringify(nodeList));

	(function(H) {
		function symbolWrap(proceed, symbol, x, y, w, h, options) {
			if (symbol.indexOf('text:') === 0) {
				var text = symbol.split(':')[1], svgElem = this.text(text, x,
						y + h).css({
					fontFamily : 'FontAwesome',
					fontSize : h * 2
				});

				if (svgElem.renderer.isVML) {
					svgElem.fillSetter = function(value, key, element) {
						element.style.color = H.Color(value).get('rgb');
					};
				}
				return svgElem;
			}
			return proceed.apply(this, [].slice.call(arguments, 1));
		}
		H.wrap(H.SVGRenderer.prototype, 'symbol', symbolWrap);
		if (H.VMLRenderer) {
			H.wrap(H.VMLRenderer.prototype, 'symbol', symbolWrap);
		}

		// Load the font for SVG files also
		H
				.wrap(
						H.Chart.prototype,
						'getSVG',
						function(proceed) {
							var svg = proceed.call(this);
							svg = '<?xml-stylesheet type="text/css" '
									+ 'href="http://netdna.bootstrapcdn.com/font-awesome/4.1.0/css/font-awesome.min.css" ?>'
									+ svg;
							return svg;
						});
	}(Highcharts));
	// Add the nodes option through an event call. We want to start with the
	// parent
	// item and apply separate colors to each child element, then the same color
	// to
	// grandchildren.
	Highcharts
			.addEvent(
					Highcharts.Series,
					'afterSetOptions',
					function(e) {
						// var colors = Highcharts.getOptions().colors, i = 0,
						// nodes = {};

						var colors = [ 'rgba(112, 204, 220, 255)',
								'rgba(220, 38, 127, 255)',
								'rgba(149, 209, 60,255)',
								'rgba(60,109,240,255)',
								'rgba(18, 163, 180, 255)',
								'rgba(47, 75, 124, 255)',
								'rgba(137, 162, 246, 255)',
								'rgba(55, 157, 60, 255)',
								'rgba(0, 65, 68, 255)',
								'rgba(249, 93, 106, 255)' ];
						j = 0, nodes = {};

						if (this instanceof Highcharts.Series.types.networkgraph
								&& e.options.id === 'lang-tree') {
							e.options.data
									.forEach(function(link) {
										// alert(String(link));

										if (link[0] === 'Center') {
											nodes['Center'] = {
												id : 'Center',
												marker : {
													radius : 10,
													symbol : 'text:\uf233', // fa-server

												// width : 35,
												// height : 45
												},
												icon : '\uf233',
												color : colors[9]
											};
											nodes[link[1]] = {
												id : link[1],
												marker : {
													radius : 10,
													symbol : 'text:\uf041', // fa-location

													width : 35,
													height : 45
												},
												icon : '\uf041',
												color : colors[j++]
											};

										} else if (link[0] === 'location_1'
												|| link[0] === 'location_2'
												|| link[0] === 'location_3'
												|| link[0] === 'location_4'
												|| link[0] === 'location_5'
												|| link[0] === 'location_6'
												|| link[0] === 'location_7') {
											var severitylevel = "";

											for (var i = 0; i < deviceList.length; i++) {
												var devicenamefor = deviceList[i].Device_name;
												if (link[1] === devicenamefor) {
													severitylevel = deviceList[i].severity;
												}

											}

											if (severitylevel === 'High') {

												nodes[link[1]] = {
													id : link[1],
													marker : {
														radius : 10,
														symbol : 'url(/SecureIT-SIEM/resources/LoginPage/images/routerpngred-01.png)', // fa-router

														width : 60,
														height : 70
													},

													color : colors[10],

												}

											} else if (severitylevel === 'medium') {
												nodes[link[1]] = {
													id : link[1],
													marker : {
														radius : 10,
														symbol : 'url(/SecureIT-SIEM/resources/LoginPage/images/routerpngorange-01.png)', // fa-router

														width : 60,
														height : 70
													},

													color : colors[10],

												}

											} else if (severitylevel === 'low') {

												nodes[link[1]] = {
													id : link[1],
													marker : {
														radius : 10,
														symbol : 'url(/SecureIT-SIEM/resources/LoginPage/images/routerpnggreen-01.png)', // fa-router

														width : 60,
														height : 70
													},

													color : colors[10],

												}

											} else {
												nodes[link[1]] = {
													id : link[1],
													marker : {
														radius : 10,
														symbol : 'url(/SecureIT-SIEM/resources/LoginPage/images/routerpng-01.png)', // fa-router

														width : 60,
														height : 70
													},

													color : colors[10],

												}

											}

										} else if (nodes[link[0]]
												&& nodes[link[0]].color) {
											nodes[link[1]] = {
												id : link[1],

												color : nodes[link[0]].color
											};
										}
									});

							e.options.nodes = Object.keys(nodes).map(
									function(id) {
										return nodes[id];
									});
						}
					});

	Highcharts.chart('containertopologynode', {
		chart : {
			type : 'networkgraph',
			height : '100%'
		},
		title : {
			text : 'The Network Tree',
			style : {
				color : "white",
				textOutline : false
			}
		},
		subtitle : {
			text : ' '
		},
		plotOptions : {
			networkgraph : {
				keys : [ 'from', 'to' ],
			// layoutAlgorithm : {
			// enableSimulation : true,
			// // friction : -0.1
			// }
			}
		},
		series : [ {
			accessibility : {
				enabled : false
			},
			layoutAlgorithm : {
				enableSimulation : false,
			// friction : -0.8

			},
			dataLabels : {
				enabled : true,
				linkFormat : '',
				allowOverlap : true,
				style : {
					color : "white",
					textOutline : false
				}
			},

			id : 'lang-tree',

			data : nodedataa
		} ],
		tooltip : {
			style : {

				fontSize : '16px'
			},

			enabled : true,
			useHTML : true,
			formatter : function() {

				var nodeData = nodeList;
				var param = this.point.name;

				var param1 = nodeData[0][param];
				return param1;

			},

		},
	});

}

function topologytable(jData) {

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
			if (index === "severity") {
				var level = arrJSON[i][index];
				if (level === 'low') {
					$tableTr
							.append($(
									'<td class="customeTable1" style="color: #59ac5c; font-weight: 600;"/>')
									.html(arrJSON[i][index]));
				} else if (level === 'medium') {
					$tableTr
							.append($(
									'<td class="customeTable1" style="color: #f9a012; font-weight: 600;"/>')
									.html(arrJSON[i][index]));
				} else if (level === 'High') {
					$tableTr
							.append($(
									'<td class="customeTable1" style="color: #ef3f50; font-weight: 600;"/>')
									.html(arrJSON[i][index]));
				}

			} else {
				$tableTr.append($('<td class="customeTable1"/>').html(
						arrJSON[i][index]));
			}

		}
		$table.append($tableTr);
	}

	$('#containertopologytable').append($table);

}