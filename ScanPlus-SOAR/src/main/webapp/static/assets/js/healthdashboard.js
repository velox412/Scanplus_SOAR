$(function() {
	var html = '<font style="font-size: 13px">Health Dashboard</font>';
	document.getElementById("b1").innerHTML = html;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/healthdashboard/healthdashboardcount";

	$.ajax({
		url : serviceUrl,
		type : 'post',
		dataType : 'json',
		data : "ip=" + "all",
	}).done(
			function(data) {

				// alert(data)
				var upcount = data[0];
				var upcount1 = data[1];
				var upcount2 = data[2];
				var user = data[3];
				// var downcount1 = data[4];
				// var downcount2 = data[5];
				// var user = data[6];

				// var x = +upcount + +downcount;
				// var y = +upcount1 + +downcount1;
				// var z = +upcount2 + +downcount2;
				// upcount += downcount; //Do the math!
				var x = upcount;
				var y = upcount1;
				var z = upcount2;
				x = x.toString();
				var lastThree = x.substring(x.length - 3);
				var otherNumbers = x.substring(0, x.length - 3);
				if (otherNumbers != '')
					lastThree = ',' + lastThree;
				var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",")
						+ lastThree;
				y = y.toString();
				var lastThree1 = y.substring(y.length - 3);
				var otherNumbers1 = y.substring(0, y.length - 3);
				if (otherNumbers1 != '')
					lastThree1 = ',' + lastThree1;
				var res1 = otherNumbers1.replace(/\B(?=(\d{2})+(?!\d))/g, ",")
						+ lastThree1;
				z = z.toString();
				var lastThree2 = z.substring(z.length - 3);
				var otherNumbers2 = z.substring(0, z.length - 3);
				if (otherNumbers2 != '')
					lastThree2 = ',' + lastThree2;
				var res2 = otherNumbers2.replace(/\B(?=(\d{2})+(?!\d))/g, ",")
						+ lastThree2;
				// alert(res)
			//	$('#currentcount').text(res);
				$('#sourceipcount').text(res1);
				$('#destipcount').text(res2);
				$('#usercount').text(user);
				// document.getElementById("b11").innerHTML = data[4];
				// document.getElementById("b12").innerHTML = data[5];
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
				//(data)
				//alert(data[0])
				//alert(data[1])
							
							var a = Math.round(data[1]);
							var res1="("+a+"/sec) ";
							//alert(a)
				//alert(res1)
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
					$('#currentsummary').text(res+" "+res1);
				}
				// $('#notification').text(res);
				//document.getElementById("#currentsummary").innerHTML =data[1];
			});
	
	
});
$(function() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/healthdashboard/healthdashboarddestip1";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : 'ip='
	}).done(function(data) {
		// alert(data)
		var myJSON = JSON.stringify(data);
		//alert(myJSON);
		// var newuserdata = data[0]['newuser'];
		// newuser(newuserdata);
		var impacthostdata = data[0]['impacthost'];
		impacthost(impacthostdata);
		var myJSON = JSON.stringify(impacthostdata);
		// alert(myJSON)
		var userdata = data[0]['user'];
		topUser(userdata);
		//console.log("topUser   ::: :  :: : :"+userdata);

		var src_ipdada = data[0]['srcip'];
		toSourceIp(src_ipdada);

		var dest_ipdada = data[0]['destip'];
		topDesstIp(dest_ipdada);
		// alert(dest_ipdada.length)
		var dest_portdata = data[0]['destport'];
		topDestport(dest_portdata);
		// alert(dest_portdata.length===0)
		var threat_ipdada = data[0]['threat'];
		topThreat(threat_ipdada);

	});

});

function newuser(newuserdata) {
	if ($("#pieChart5").length) {
		var pieChartCanvas5 = $("#pieChart5").get(0).getContext("2d");
		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		for (i = 0; i < newuserdata.length; i++) {
			// text1 = dest_portdata[i]['y'] ;

			all[i] = newuserdata[i]['y4'];
			name[i] = newuserdata[i]['name4'] + '(' + newuserdata[i]['y4']
					+ ')'
		}
		var doughnutPieData6 = {
			datasets : [ {
				data : all,
				backgroundColor : [ 'rgba(255, 81, 49, 0.5)',
						'rgba(54, 162, 235, 0.5)', 'rgba(255, 206, 86, 0.5)',
						'rgba(75, 192, 192, 0.5)', 'rgba(153, 102, 255, 0.5)',
						'rgba(255, 159, 64, 0.5)', 'rgba(55, 157, 60, 0.5)',
						'rgba(252, 195, 45, 0.5)', 'rgba(205, 217, 44, 0.5)',
						'rgba(155, 160, 34, 0.5)', 'rgba(135, 130, 32, 0.5)' ],
				borderColor : [ 'rgba(255, 81, 49, 0.5)',
						'rgba(54, 162, 235, 0.5)', 'rgba(255, 206, 86, 0.5)',
						'rgba(75, 192, 192, 0.5)', 'rgba(153, 102, 255, 0.5)',
						'rgba(255, 159, 64, 0.5)', 'rgba(55, 157, 60, 0.5)',
						'rgba(252, 195, 45, 0.5)', 'rgba(205, 217, 44, 0.5)',
						'rgba(155, 160, 34, 0.5)', 'rgba(135, 130, 32, 0.5)' ],
				dataNme : name
			} ],

			// These labels appear in the legend and in the
			// tooltips
			// when hovering different arcs
			labels : name
		};
		var pieChart5 = new Chart(pieChartCanvas5, {
			type : 'doughnut',
			data : doughnutPieData6,
			options : {
				responsive : true,
				animation : {
					animateScale : true,
					animateRotate : true,

				},

				legend : {
					display : true,
					position : "right",
					labels : {
						fontColor : "white",
						fontSize : 8,
						usePointStyle : true,
						boxWidth : 7,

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
						onclickInfo("User_act", s);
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
					},

				},

				onHover : function(event, elements) {
					$("#pieChart5").css("cursor",
							elements[0] ? "pointer" : "default");
				},
				onClick : function(e) {
					var activePoints = pieChart5.getElementsAtEvent(e);
					// var myJSON =
					// JSON.stringify(pieChartdevicetypeevent.getElementsAtEvent(e));
					// alert(activePoints[0])
					if (activePoints[0]) {
						var chartData = activePoints[0]['_chart'].config.data;
						var idx = activePoints[0]['_index'];
						// alert(idx)
						var label = chartData.labels[idx];
						var value = chartData.datasets[0].data[idx];

						var url = "http://example.com/?label=" + label
								+ "&value=" + value;
						//console.log(url);
						// alert(url);
						onclickInfo("User_act", label);
					}
				}

			},
		});
		// var pieChart5 = new Chart(pieChartCanvas5, {
		// type : 'pie',
		// data : doughnutPieData6,
		// options : {
		// responsive : true,
		// animation : {
		// animateScale : true,
		// animateRotate : true,
		//
		// },
		//
		// legend : {
		// display : true,
		// position : "right",
		// labels : {
		// fontColor : "white",
		// fontSize : 8,
		// usePointStyle : true,
		// boxWidth : 7,
		//
		// },
		// },
		// title : {
		// display : false,
		// position : "top",
		// // text: "Top Destination Port",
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
		// $("#pieChart").css("cursor",
		// elements[0] ? "pointer" : "default");
		// },
		// onClick : function(e) {
		// var activePoints = pieChart5.getElementsAtEvent(e);
		// var selectedIndex = activePoints[0]._index;
		// var dataInfo = this.data.datasets[0].dataNme[selectedIndex]
		// console.log(dataInfo);
		// // alert(dataInfo)
		// onclickInfo("User_act", dataInfo);
		// }
		//
		// },
		//
		// });

		if (pieChart5.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieChart5'), {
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
function impacthost(impacthostdata) {
	
	legendData = impacthostdata;
	if ($("#pieCharthost").length) {
		var pieCharthostCanvas6 = $("#pieCharthost").get(0).getContext("2d");
		// pieChartCanvas6.width = 1000;
		// pieChartCanvas6.height = 1000;
		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		// alert(JSON.stringify(impacthostdata))
		for (i = 0; i < impacthostdata.length; i++) {
			// text1 = dest_portdata[i]['y'] ;

			all[i] = impacthostdata[i]['y5'];
			name[i] = impacthostdata[i]['name5'] + ' ('
					+ impacthostdata[i]['y5'] + ')'
//			if (impacthostdata[i]['name5'].length > 8) {
//				name[i] = impacthostdata[i]['name5'].substring(0, 8) + '...'
//						+ '(' + impacthostdata[i]['y5'] + ')';
//			}
		}
		// alert("impacthostdata"+all+""+name)
		var doughnutPiehostData7 = {
			datasets : [ {
				data : all,
				backgroundColor : [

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
			
				 
			} ],

			// These labels appear in the legend and in the
			// tooltips
			// when hovering different arcs
			labels : name
		};
		var pieCharthost = new Chart(pieCharthostCanvas6, {
			type : 'doughnut',
			data : doughnutPiehostData7,

			options : {
				cutout : '80%',
				radius : '90%',
				aspectRatio: 2,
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

				}
			},

		});
		ConvertToTableEvent(legendData);
		var myLegendContainerhost = document.getElementById("legendhost");
		// generate HTML legend
		//console.log( pieCharthost.generateLegend());
		
		
		/*myLegendContainerhost.innerHTML = pieCharthost.generateLegend();
		 const data = pieCharthost.data;
	       
		var legendItems = myLegendContainerhost.getElementsByTagName('li');
		
		for (var i = 0; i < legendItems.length; i += 1) {
		  legendItems[i].addEventListener("click", legendClickCallback, false);
		  
		}
		
		function legendClickCallback(event) {
		  event = event || window.event;
		  
		  var target = event.target || event.srcElement;
		  
		  while (target.nodeName !== 'LI') {
		    target = target.parentElement;
		  }
		 
		  
		 
		  var parent = target.parentElement;
		
		  var chartId = parseInt(parent.classList[0].split("-")[0], 10);
		
		  var chart = Chart.instances[chartId];
		
		  var index = Array.prototype.slice.call(parent.children).indexOf(target);
		  
		  //console.log( pieCharthost.data.datasets[index])


		  var meta = pieCharthost.getDatasetMeta(0);
		 // console.log(meta);
			var item = meta.data[index];
			console.log (data.labels[index])
			var label=data.labels[index];
			onclickInfo("impact_host", label);
			//var label = meta.labels[index];
		//	console.log(item.text);
//		  if (item.hidden === null || item.hidden === false) {
//		    item.hidden = true;
//		    target.classList.add('hidden');
//		  } else {
//		    target.classList.remove('hidden');
//		    item.hidden = null;
//		  }
		  pieCharthost.update();
		}
		// var pieChart6 = new Chart(pieChartCanvas6, {
		// type : 'pie',
		// data : doughnutPieData7,
		// options : {
		// responsive : true,
		// animation : {
		// animateScale : true,
		// animateRotate : true,
		//
		// },
		//
		// legend : {
		// display : true,
		// position : "right",
		// labels : {
		// fontColor : "white",
		// fontSize : 8,
		// usePointStyle : true,
		// boxWidth : 7,
		//
		// },
		// },
		// title : {
		// display : false,
		// position : "top",
		// // text: "Top Impacted Host",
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
		// $("#pieChart6").css("cursor",
		// elements[0] ? "pointer" : "default");
		// },
		// onClick : function(e) {
		// var activePoints = pieChart6.getElementsAtEvent(e);
		// var selectedIndex = activePoints[0]._index;
		// var dataInfo = this.data.datasets[0].dataNme[selectedIndex]
		// console.log(dataInfo);
		// // alert(dataInfo)
		// onclickInfo("impact_host", dataInfo);
		// }
		//
		// },
		//
		// });
//		Chart.pluginService.register({
//			  beforeDraw: function(chart) {
//			    var width = chart.chart.width,
//			        height = chart.chart.height,
//			        ctx = chart.chart.ctx;
//
//			    ctx.restore();
//			    var fontSize = (height / 114).toFixed(2);
//			    ctx.font = fontSize + "em sans-serif";
//			    ctx.textBaseline = "middle";
//
//			    var text = "Top Impacted Host",
//			        textX = Math.round((width - ctx.measureText(text).width) / 2),
//			        textY = height / 2;
//
//			    ctx.fillText(text, textX, textY);
//			    ctx.save();
//			  }
//			});
		if (pieCharthost.data.datasets[0].data[0] === undefined) {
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
						text : 'no data'
					}
				}
			});
		}*/
	}
}
function topUser(userdata) {
//	console.log("inside top uuuuussseerrr");
	if ($("#pieChartuser").length) {
		var pieChartuserCanvas4 = $("#pieChartuser").get(0).getContext("2d");

		var i;
		var text1;
		var all = new Array();
		var name = new Array();

		for (i = 0; i < userdata.length; i++) {
			all[i] = userdata[i]['y4'];
			name[i] = userdata[i]['name4'] + ' (' + userdata[i]['y4'] + ')'
//			if (userdata[i]['name4'].length > 8) {
//				name[i] = userdata[i]['name4'].substring(0, 8) + '...' + '('
//						+ userdata[i]['y4'] + ')';
//			}
		}
	//	console.log("piiii chart top 10 user   :::  data :: "+all+"    "+name);

		var doughnutPieuserData5 = {
			datasets : [ {
				data : all,
				backgroundColor : [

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

				dataNme : name
			} ],
			labels : name
		};
		var pieChartuser = new Chart(pieChartuserCanvas4, {
			type : 'doughnut',
			data : doughnutPieuserData5,
			options : {
				cutout : '80%',
				radius : '90%',
				aspectRatio: 2,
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
						$("#pieChartuser")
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

				}
			},
		});
		ConvertToTableEvent1(userdata);
		var myLegendContaineruser = document.getElementById("legenduser");
		// generate HTML legend
		//console.log( pieChartuser.generateLegend());
		
		
		/*myLegendContaineruser.innerHTML = pieChartuser.generateLegend();
		 const data = pieChartuser.data;
		var legendItems = myLegendContaineruser.getElementsByTagName('li');
		for (var i = 0; i < legendItems.length; i += 1) {
		  legendItems[i].addEventListener("click", legendClickCallback, false);
		}

		function legendClickCallback(event) {
		  event = event || window.event;

		  var target = event.target || event.srcElement;
		  while (target.nodeName !== 'LI') {
		    target = target.parentElement;
		  }
		  var parent = target.parentElement;
		  var chartId = parseInt(parent.classList[0].split("-")[0], 10);
		  var chart = Chart.instances[chartId];
		  var index = Array.prototype.slice.call(parent.children).indexOf(target);
		  var meta = pieChartuser.getDatasetMeta(0);
		  //console.log(index);
			var item = meta.data[index];

			console.log (data.labels[index])
			var label=data.labels[index];
			onclickInfo("top_user", label);
//		  if (item.hidden === null || item.hidden === false) {
//		    item.hidden = true;
//		    target.classList.add('hidden');
//		  } else {
//		    target.classList.remove('hidden');
//		    item.hidden = null;
//		  }
		  pieChartuser.update();
		}
		// var pieChart4 = new Chart(pieChartCanvas4, {
		// type : 'pie',
		// data : doughnutPieData5,
		// options : {
		// responsive : true,
		// animation : {
		// animateScale : true,
		// animateRotate : true,
		//
		// },
		//
		// legend : {
		// display : true,
		// position : "right",
		// labels : {
		// fontColor : "white",
		// fontSize : 8,
		// usePointStyle : true,
		// boxWidth : 7,
		//
		// },
		// },
		// title : {
		// display : false,
		// position : "top",
		// // text: "Top Destination Port",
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
		// $("#pieChart").css("cursor",
		// elements[0] ? "pointer" : "default");
		// },
		// onClick : function(e) {
		// var activePoints = pieChart4.getElementsAtEvent(e);
		// var selectedIndex = activePoints[0]._index;
		// var dataInfo = this.data.datasets[0].dataNme[selectedIndex]
		// console.log(dataInfo);
		// onclickInfo("top_user", dataInfo);
		// }
		// },
		// });
		if (pieChartuser.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieChartuser'), {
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
					title : {
						display : false,
						text : 'NO Data Available',
						fontSize : 18,
						fontColor : "white",

					}
				}
			});
		}*/
	}
}

function toSourceIp(src_ipdada) {
	if ($("#pieChartsrpip").length) {
		var pieChartsrpipCanvas1 = $("#pieChartsrpip").get(0).getContext("2d");

		var i;
		var text1;
		var all1 = new Array();
		var name = new Array();
		for (i = 0; i < src_ipdada.length; i++) {
			all1[i] = src_ipdada[i]['y1'];
			name[i] = src_ipdada[i]['name1'] + ' (' + src_ipdada[i]['y1'] + ')'
//			if (src_ipdada[i]['name1'].length > 8) {
//				name[i] = src_ipdada[i]['name1'].substring(0,8) + '...' + '('
//						+ src_ipdada[i]['y1'] + ')';
//			}
		}

		var doughnutPiesrpipData1 = {

			datasets : [ {
				data : all1,

				backgroundColor : [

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

				dataNme : name
			} ],
			labels : name
		};
		var pieChartsrpip = new Chart(pieChartsrpipCanvas1, {
			type : 'doughnut',
			data : doughnutPiesrpipData1,
			options : {
				cutout : '80%',
				radius : '90%',
				aspectRatio: 2,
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
						$("#pieChartsrpip")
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

				}
			},
		});
		
		ConvertToTableEvent2(src_ipdada);
		var myLegendContainersrpip = document.getElementById("legendsrpip");
		// generate HTML legend
		//console.log( pieChartsrpip.generateLegend());
		
		
		/*myLegendContainersrpip.innerHTML = pieChartsrpip.generateLegend();
		 const data = pieChartsrpip.data;
		var legendItems = myLegendContainersrpip.getElementsByTagName('li');
		for (var i = 0; i < legendItems.length; i += 1) {
		  legendItems[i].addEventListener("click", legendClickCallback, false);
		}

		function legendClickCallback(event) {
		  event = event || window.event;

		  var target = event.target || event.srcElement;
		  while (target.nodeName !== 'LI') {
		    target = target.parentElement;
		  }
		  var parent = target.parentElement;
		  var chartId = parseInt(parent.classList[0].split("-")[0], 10);
		  var chart = Chart.instances[chartId];
		  var index = Array.prototype.slice.call(parent.children).indexOf(target);
		  var meta = pieChartsrpip.getDatasetMeta(0);
		  //console.log(index);
			var item = meta.data[index];
			 console.log (data.labels[index])
				var label=data.labels[index];
				onclickInfo("src_ip", label);

		  pieChartsrpip.update();
		}
	
	
		if (pieChartsrpip.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieChartsrpip'), {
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
		}*/

	}
}

function topDesstIp(dest_ipdada) {
	if ($("#pieChartdesip").length) {
		var pieChartdesipCanvas2 = $("#pieChartdesip").get(0).getContext("2d");
		var i;
		var text1;
		var all2 = new Array();
		var name = new Array();
		for (i = 0; i < dest_ipdada.length; i++) {
			all2[i] = dest_ipdada[i]['y2'];
			name[i] = dest_ipdada[i]['name2'] + ' (' + dest_ipdada[i]['y2']
					+ ')'
//			if (dest_ipdada[i]['name2'].length > 8) {
//				name[i] = dest_ipdada[i]['name2'].substring(0, 8) + '...'
//						+ '(' + dest_ipdada[i]['y2'] + ')';
//			}
		}
//console.log("Name of ip:"+name);
		var doughnutPiedesipData2 = {
			datasets : [ {
				data : all2,
				backgroundColor : [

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

				dataNme : name
			} ],
			labels : name
		};
		var pieChartdesip = new Chart(pieChartdesipCanvas2, {
			type : 'doughnut',
			data : doughnutPiedesipData2,
			options : {
				cutout : '80%',
				radius : '90%',
				aspectRatio: 2,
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
						$("#pieChartdesip")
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

				}
			},
		});
		ConvertToTableEvent3(dest_ipdada);
		var myLegendContainerdesip = document.getElementById("legenddesip");
		// generate HTML legend
		//console.log( pieChartdesip.generateLegend());
		
		
		/*myLegendContainerdesip.innerHTML = pieChartdesip.generateLegend();
		const data = pieChartdesip.data;
		var legendItems = myLegendContainerdesip.getElementsByTagName('li');
		for (var i = 0; i < legendItems.length; i += 1) {
		  legendItems[i].addEventListener("click", legendClickCallback, false);
		}

		function legendClickCallback(event) {
		  event = event || window.event;

		  var target = event.target || event.srcElement;
		  while (target.nodeName !== 'LI') {
		    target = target.parentElement;
		  }
		  var parent = target.parentElement;
		  var chartId = parseInt(parent.classList[0].split("-")[0], 10);
		  var chart = Chart.instances[chartId];
		  var index = Array.prototype.slice.call(parent.children).indexOf(target);
		  var meta = pieChartdesip.getDatasetMeta(0);
		 // console.log(index);
			var item = meta.data[index];
			 console.log (data.labels[index])
				var label=data.labels[index];
				onclickInfo("dest_ip", label);
//		  if (item.hidden === null || item.hidden === false) {
//		    item.hidden = true;
//		    target.classList.add('hidden');
//		  } else {
//		    target.classList.remove('hidden');
//		    item.hidden = null;
//		  }
		  pieChartdesip.update();
		}
		// var pieChart2 = new Chart(pieChartCanvas2, {
		// type : 'pie',
		// data : doughnutPieData2,
		// options : {
		// responsive : true,
		// animation : {
		// animateScale : true,
		// animateRotate : true,
		//
		// },
		//
		// legend : {
		// display : true,
		// position : "right",
		// labels : {
		// fontColor : "white",
		// fontSize : 8,
		// usePointStyle : true,
		// boxWidth : 7,
		//
		// },
		// },
		// title : {
		// display : false,
		// position : "top",
		// // text: "Top Destination Port",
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
		// $("#pieChart").css("cursor",
		// elements[0] ? "pointer" : "default");
		// },
		// onClick : function(e) {
		// var activePoints = pieChart2.getElementsAtEvent(e);
		// var selectedIndex = activePoints[0]._index;
		// var dataInfo = this.data.datasets[0].dataNme[selectedIndex]
		// console.log("The data : " + dataInfo);
		// onclickInfo("dest_ip", dataInfo);
		// }
		// },
		// });
		if (pieChartdesip.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieChartdesip'), {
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
		}*/

	}
}

function topDestport(dest_portdata) {
	if ($("#pieChartdesport").length) {
		var pieChartdesportCanvas = $("#pieChartdesport").get(0).getContext("2d");

		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		for (i = 0; i < dest_portdata.length; i++) {
			all[i] = dest_portdata[i]['y'];
			name[i] = dest_portdata[i]['name'] + ' (' + dest_portdata[i]['y']
					+ ')'
//			if (dest_portdata[i]['name'].length > 8) {
//				name[i] = dest_portdata[i]['name'].substring(0, 8) + '...'
//						+ '(' + dest_portdata[i]['y'] + ')';
//			}
		}

		var doughnutPiedesportData = {
			datasets : [ {
				data : all,
				backgroundColor : [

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

				dataNme : name
			} ],

			// These labels appear in the legend and in the tooltips
			// when hovering different arcs
			labels : name
		};
		var pieChartdesport = new Chart(pieChartdesportCanvas, {
			type : 'doughnut',
			data : doughnutPiedesportData,
			options : {
				cutout : '80%',
				radius : '90%',
				aspectRatio: 2,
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
						$("#pieChartdesport")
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

				}
			},
		});
		ConvertToTableEvent4(dest_portdata);
		var myLegendContainerdesport = document.getElementById("legenddesport");
		// generate HTML legend
		//console.log( pieChartdesport.generateLegend());
		
		
		/*myLegendContainerdesport.innerHTML = pieChartdesport.generateLegend();
		const data = pieChartdesport.data;
		var legendItems = myLegendContainerdesport.getElementsByTagName('li');
		for (var i = 0; i < legendItems.length; i += 1) {
		  legendItems[i].addEventListener("click", legendClickCallback, false);
		}

		function legendClickCallback(event) {
		  event = event || window.event;

		  var target = event.target || event.srcElement;
		  while (target.nodeName !== 'LI') {
		    target = target.parentElement;
		  }
		  var parent = target.parentElement;
		  var chartId = parseInt(parent.classList[0].split("-")[0], 10);
		  var chart = Chart.instances[chartId];
		  var index = Array.prototype.slice.call(parent.children).indexOf(target);
		  var meta = pieChartdesport.getDatasetMeta(0);
		 // console.log(index);
			var item = meta.data[index];
			 console.log (data.labels[index])
				var label=data.labels[index];
				onclickInfo("dest_port", label);
//		  if (item.hidden === null || item.hidden === false) {
//		    item.hidden = true;
//		    target.classList.add('hidden');
//		  } else {
//		    target.classList.remove('hidden');
//		    item.hidden = null;
//		  }
		  pieChartdesport.update();
		}
		// var pieChart = new Chart(pieChartCanvas, {
		// type : 'pie',
		// data : doughnutPieData4,
		// options : {
		// responsive : true,
		// animation : {
		// animateScale : true,
		// animateRotate : true,
		//
		// },
		//
		// legend : {
		// display : true,
		// position : "right",
		// labels : {
		// fontColor : "white",
		// fontSize : 8,
		// usePointStyle : true,
		// boxWidth : 7,
		//
		// },
		// },
		// title : {
		// display : false,
		// position : "top",
		// // text: "Top Destination Port",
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
		// $("#pieChart").css("cursor",
		// elements[0] ? "pointer" : "default");
		// },
		// onClick : function(e) {
		// var activePoints = pieChart.getElementsAtEvent(e);
		// var selectedIndex = activePoints[0]._index;
		// var dataInfo = this.data.datasets[0].dataNme[selectedIndex]
		// console.log("The data : " + dataInfo);
		// onclickInfo("dest_port", dataInfo);
		// }
		// },
		// });

		if (pieChartdesport.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieChartdesport'), {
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
					title : {
						display : false,
						text : 'NO Data Available',
						fontSize : 18,
						fontColor : "white",

					}
				}
			});
		}*/
	}
}

function topThreat(threat_ipdada) {
	if ($("#pieChartthreat").length) {
		var pieChartthreatCanvas3 = $("#pieChartthreat").get(0).getContext("2d");

		var i;
		var text1;
		var all3 = new Array();
		var name = new Array();
		
		for (i = 0; i < threat_ipdada.length; i++) {
			all3[i] = threat_ipdada[i]['y3'];
		
			name[i] = threat_ipdada[i]['name3'] + ' (' + threat_ipdada[i]['y3']
					+ ')'
//			if (threat_ipdada[i]['name3'].length > 8) {
//				name[i] = threat_ipdada[i]['name3'].substring(0,8) + '...'
//						+ '(' + threat_ipdada[i]['y3'] + ')';
//			}
		}
	//	console.log(name)
		var doughnutPiethreatData3 = {
			datasets : [ {
				data : all3,
				backgroundColor : [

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
				label : name
			} ],
			labels : name
		};
		var pieChartthreat = new Chart(pieChartthreatCanvas3, {
			type : 'doughnut',
			data : doughnutPiethreatData3,
			options : {
				cutout : '80%',
				radius : '90%',
				aspectRatio: 2,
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
						$("#pieChartthreat")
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

				}
			},
		});
		ConvertToTableEvent5(threat_ipdada);
		var myLegendContainerthreat = document.getElementById("legendthreat");
		// generate HTML legend
	//	console.log( pieChartthreat.generateLegend());
		
		
		myLegendContainerthreat.innerHTML = pieChartthreat.generateLegend();
		const data = pieChartthreat.data;
		var legendItems = myLegendContainerthreat.getElementsByTagName('li');
		for (var i = 0; i < legendItems.length; i += 1) {
		  legendItems[i].addEventListener("click", legendClickCallback, false);
		}

		function legendClickCallback(event) {
		  event = event || window.event;

		  var target = event.target || event.srcElement;
		  while (target.nodeName !== 'LI') {
		    target = target.parentElement;
		  }
		  var parent = target.parentElement;
		  var chartId = parseInt(parent.classList[0].split("-")[0], 10);
		  var chart = Chart.instances[chartId];
		  var index = Array.prototype.slice.call(parent.children).indexOf(target);
		  var meta = pieChartthreat.getDatasetMeta(0);
		 // console.log(index);
			var item = meta.data[index];
			// console.log (data.labels[index])
				var label=data.labels[index];
				onclickInfo("threat", label);
//
//		  if (item.hidden === null || item.hidden === false) {
//		    item.hidden = true;
//		    target.classList.add('hidden');
//		  } else {
//		    target.classList.remove('hidden');
//		    item.hidden = null;
//		  }
		  pieChartthreat.update();
		}
		// bind onClick event to all LI-tags of the legend
	
		// });

		// var pieChart3 = new Chart(pieChartCanvas3, {
		// type : 'pie',
		// data : doughnutPieData3,
		// options : {
		// responsive : true,
		// animation : {
		// animateScale : true,
		// animateRotate : true,
		//
		// },
		//		
		// legend : {
		// display : true,
		// position : "right",
		// labels : {
		// fontColor : "white",
		// fontSize : 8,
		// usePointStyle : true,
		// boxWidth : 7,
		//						
		// },
		// // onHover: function(event, legendItem) {
		// // //alert('ok')
		// // //alert(e)
		// //
		// // var myJSON = JSON.stringify(legendItem);
		// // //alert(myJSON)
		// // var s=legendItem['text'];
		// // var s2=s.indexOf("(");
		// // var res = s.substring(0,s2);
		// // //alert(res)
		// // onclickInfo("threat", s);
		// // document.getElementById("pieChart3").style.cursor = 'pointer';
		// // },
		// //
		//
		//
		// },
		// title : {
		// display : false,
		// position : "top",
		// // text: "Top Destination Port",
		// fontSize : 23,
		// fontColor : "white"
		// },
		// tooltips : {
		// custom : function(tooltip) {
		// if (!tooltip)
		// return;
		// },
		//				
		//				
		// },
		//
		// onHover : function(event, elements) {
		// $("#pieChart3").css("cursor",
		// elements[0] ? "pointer" : "default");
		// },
		// onClick : function(e) {
		// var activePoints = pieChart3.getElementsAtEvent(e);
		// var selectedIndex = activePoints[0]._index;
		// var dataInfo = this.data.datasets[0].dataNme[selectedIndex]
		// console.log("The data : " + dataInfo);
		// onclickInfo("threat", dataInfo);
		// }
		// },
		//		
		// });
		if (pieChartthreat.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieChartthreat'), {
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
					title : {
						display : false,
						text : 'NO Data Available',
						fontSize : 18,
						fontColor : "white",

					}
				}
			});
		}
		

	}
}

function onclickInfo(name, data1) {
	//alert(name)
	// alert(data1)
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
						// alert(data1)
						// if (name === 'User_act') {
						// var html = '<Center><h3 class="box-title"><b
						// style="font-size:20px;color: white;">Top User
						// Activity Summary('
						// + data1 + ') </b></h3></Center>';
						// document.getElementById("detailsHead").innerHTML =
						// html;
						// }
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
								//	{
//									className : 'details-control',
//									defaultContent : '',
//									data : null,
//									orderable : false
//								}, 
//								{
//									data : 'action',
//									title:'Action'
//								},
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
										 
//						                    var num = "100%";
//						                    var result="style='width: 100%' ";
//						                 
//						                   
//						                     var   color="class='progress-bar progress-bar-danger'";
						                  //alert(data)
						                   
										 var per=data+"%"; 
						                	 if(data>71){
						                		
						                		 
						                	
						                    return type === 'display' ?
						                     //   '<progress class="progress-bar-danger" style="width: 100%;height: 20px;color:red"  value="' +90+'" max="100"></progress>' 
						                    //		  "<div class='progress progress-small'>" 
						                    		
						                    	
						                    		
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
//									 {
//									 "targets" : [12],
//									 "visible" : false,
//									 "searchable" : false,
//									 },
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
//											orientation : 'landscape',
//										exportOptions : {
//											columns :[ 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],
//											//columns : ':visible',
//											//columns : ':visible',
//												search : 'applied',
//												order : 'applied'
//											}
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

//								var a = $("#onClickDataTable")
//										.DataTable(
//												{
//													"order" : [ [ 0, "desc" ] ],
//													'rowCallback' : function(row, data,
//															index) {
//														alert(data[6])
//														 var per=data[6]+"%"; 
//														alert(per)
//									                	 if(data[6]>71){
//									                		
//									                		 
//									                	
//									                   
//									                     //   '<progress class="progress-bar-danger" style="width: 100%;height: 20px;color:red"  value="' +90+'" max="100"></progress>' 
//									                    //		  "<div class='progress progress-small'>" 
//									                    		
//									                    	
//									                    		
//									                 '<div class="progress">'+
//									                    		   '<div class="progress-bar bg-danger" role="progressbar" style="width: '+per+'" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'+
//									                    		   '</div>'
//									                    		
//									                      
//									                    
//									                	 }
//									                	 else if(data[6]>56 &&data[6]<71){
//									                		 
//									                		
//											                		 '<div class="progress">'+
//										                    		   '<div class="progress-bar bg-info" role="progressbar" style="width:'+per+'" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'+
//										                    		   '</div>'
//										                    		
//										                       
//									                	 }
//									                	 else{
//									                		 alert(per)
//									             
//									                		 '<div class="progress">'+
//								                    		   '<div class="progress-bar bg-warning" role="progressbar" style="width:'+per+'" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'+
//								                    		   '</div>'
//								                    		
//								                     
//									                	 }
//
//													},
////													columnDefs : [
////														
////															{
////																"targets" : [ 0, 1, 2,
////																		3, 4, 5, 7, 9 ],
////																"visible" : true,
////																render : function(data,
////																		type, row) {
////
////																	return (data == 'NA' || data == 'na') ? '-'
////																			: data
////																},
////
////															},
////															{
////
////																"render" : function(
////																		data, type,
////																		full, meta) {
////																	if (data == 'NA'
////																			|| data == 'na') {
////																		return '-';
////																	} else {
////																		return "<div class='text-wrap width-100'>"
////																				+ data
////																				+ "</div>";
////																	}
////																},
////																"targets" : [ 8, 10],
////															} ],
//													lengthChange : !1,
//													pageLength : 10,
//													lengthChange : false,
//													lengthMenu : [ [ 10, 50, 100, -1 ],
//															[ 10, 50, 100, "All" ] ],
//													retrieve : true,
//													// dom : 'Blfrtip',
//													scrollX : true,
//													data : data,
//													
//				
//													
//													  buttons: [
//												            {
//												                extend: 'excelHtml5',
//												                title: 'Summary Report'
//												            },
//												            {
//												                extend: 'pdfHtml5',
//												                title: 'Summary Report',
//												                pageSize : 'A0',
////																orientation : 'landscape',
////															exportOptions : {
////																columns :[ 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],
////																//columns : ':visible',
////																//columns : ':visible',
////																	search : 'applied',
////																	order : 'applied'
////																}
//												            }, {
//												                extend: 'copyHtml5',
//												                title: 'Summary Report'
//												            }, {
//												                extend: 'csvHtml5',
//												                title: 'Summary Report'
//												            },
//												          
//												        ],
//
//													"oLanguage" : {// the caption
//														// next to the
//														// search box
//														"sSearch" : "Search:"
//													}
//												})
//										.buttons()
//										.container()
//										.appendTo(
//												'#onClickDataTable_wrapper .col-md-6:eq(0)');
//						 
//					
//
				});

}
//am4core.ready(function() {
//	var l = window.location;
//	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//	var serviceUrl = base_url + "/healthdashboard/healthdashboarddestip1";
//
//	$.ajax({
//		type : 'POST',
//		url : serviceUrl,
//		dataType : 'json',
//		data : 'ip='
//	}).done(
//			function(data) {
//
//				var src_ipdada = data[0]['srcip'];
//				var dest_ipdada = data[0]['destip'];
//				var threat_ipdada = data[0]['threat'];
//				var userdata = data[0]['user'];
//
//				// Themes begin
//				// 3d pie
//				am4core.useTheme(am4themes_dark);
//				am4core.useTheme(am4themes_animated);
//				// Themes end
//
//				var chart = am4core.create("chartdiv", am4charts.PieChart3D);
//				chart.hiddenState.properties.opacity = 0; // this creates
//				// initial fade-in
//
//				// chart.legend = new am4charts.Legend();
//
//				chart.data = threat_ipdada;
//
//				var series = chart.series.push(new am4charts.PieSeries3D());
//				series.dataFields.value = "y3";
//				series.dataFields.category = "name3";
//
//				// piechart
//				am4core.useTheme(am4themes_dark);
//				am4core.useTheme(am4themes_animated);
//				// Themes end
//
//				// Create chart instance
//				var chart = am4core.create("chartdiv1", am4charts.PieChart);
//
//				// Add data
//				chart.data = threat_ipdada;
//
//				// Add and configure Series
//				var pieSeries = chart.series.push(new am4charts.PieSeries());
//				pieSeries.dataFields.value = "y3";
//				pieSeries.dataFields.category = "name3";
//				pieSeries.slices.template.stroke = am4core.color("#fff");
//				pieSeries.slices.template.strokeOpacity = 1;
//
//				// This creates initial animation
//				pieSeries.hiddenState.properties.opacity = 1;
//				pieSeries.hiddenState.properties.endAngle = -90;
//				pieSeries.hiddenState.properties.startAngle = -90;
//
//				chart.hiddenState.properties.radius = am4core.percent(0);
//
//				// Themes end
//				// 3D Donut Chart
//				// Create chart instance
//				am4core.useTheme(am4themes_dark);
//				am4core.useTheme(am4themes_animated);
//				// Themes end
//
//				var chart = am4core.create("chartdiv3", am4charts.PieChart3D);
//				chart.hiddenState.properties.opacity = 0; // this creates
//				// initial fade-in
//
//				// chart.legend = new am4charts.Legend();
//
//				chart.data = threat_ipdada;
//
//				chart.innerRadius = 55;
//
//				var series = chart.series.push(new am4charts.PieSeries3D());
//				series.dataFields.value = "y3";
//				series.dataFields.category = "name3";
//
//				var colorSet = new am4core.ColorSet();
//				colorSet.list = [ "#388E3C", "#FBC02D", "#0288d1", "#F44336",
//						"#8E24AA" ].map(function(color) {
//					return new am4core.color(color);
//				});
//				series.colors = colorSet;
//				series.slices.template.events.on("hit", function(ev) {
//					// console.log(ev.target.dataItem)
//					console.log(ev.target.dataItem.value)
//					onclickInfo("threat", ev.target.dataItem.value);
//				});
//				//
//
//				am4core.useTheme(am4themes_dark);
//				am4core.useTheme(am4themes_animated);
//				// Themes end
//
//				// Create chart instance
//				var chart = am4core.create("chartdiv4", am4charts.PieChart);
//
//				// Add and configure Series
//				var pieSeries = chart.series.push(new am4charts.PieSeries());
//				pieSeries.dataFields.value = "y3";
//				pieSeries.dataFields.category = "name3";
//
//				// Let's cut a hole in our Pie chart the size of 30% the radius
//				chart.innerRadius = am4core.percent(30);
//
//				// Put a thick white border around each Slice
//				pieSeries.slices.template.stroke = am4core.color("#fff");
//				pieSeries.slices.template.strokeWidth = 2;
//				pieSeries.slices.template.strokeOpacity = 1;
//				pieSeries.slices.template
//				// change the cursor on hover to make it apparent the object can
//				// be interacted with
//				.cursorOverStyle = [ {
//					"property" : "cursor",
//					"value" : "pointer"
//				} ];
//
//				pieSeries.alignLabels = false;
//				pieSeries.labels.template.bent = true;
//				pieSeries.labels.template.radius = 3;
//				pieSeries.labels.template.padding(0, 0, 0, 0);
//
//				pieSeries.ticks.template.disabled = true;
//
//				// Create a base filter effect (as if it's not there) for the
//				// hover to return to
//				var shadow = pieSeries.slices.template.filters
//						.push(new am4core.DropShadowFilter);
//				shadow.opacity = 0;
//
//				// Create hover state
//				var hoverState = pieSeries.slices.template.states
//						.getKey("hover"); // normally we have to create the
//				// hover state, in this case it
//				// already exists
//
//				// Slightly shift the shadow and make it more prominent on hover
//				var hoverShadow = hoverState.filters
//						.push(new am4core.DropShadowFilter);
//				hoverShadow.opacity = 0.7;
//				hoverShadow.blur = 5;
//
//				// Add a legend
//				// chart.legend = new am4charts.Legend();
//
//				chart.data = threat_ipdada;
//
//				// 
//				am4core.useTheme(am4themes_dark);
//				am4core.useTheme(am4themes_animated);
//				// Themes end
//
//				// Create chart instance
//				var chart = am4core.create("chartdiv5", am4charts.PieChart);
//
//				// Add data
//				chart.data = threat_ipdada;
//
//				// Add and configure Series
//				var pieSeries = chart.series.push(new am4charts.PieSeries());
//				pieSeries.dataFields.value = "y3";
//				pieSeries.dataFields.category = "name3";
//				pieSeries.innerRadius = am4core.percent(60);
//				pieSeries.ticks.template.disabled = true;
//				pieSeries.labels.template.disabled = true;
//
//				var rgm = new am4core.RadialGradientModifier();
//				rgm.brightnesses.push(-0.8, -0.8, -0.5, 0, -0.5);
//				pieSeries.slices.template.fillModifier = rgm;
//				pieSeries.slices.template.strokeModifier = rgm;
//				pieSeries.slices.template.strokeOpacity = 0.4;
//				pieSeries.slices.template.strokeWidth = 0;
//
//				// chart.legend = new am4charts.Legend();
//				// chart.legend.position = "right";
//
//				// chart.legend = new am4charts.Legend();
//				// chart.legend.position = "right";
//
//				// Variable Radius Pie Chart
//
//				var chart = am4core.create("chartdiv6", am4charts.PieChart);
//				chart.hiddenState.properties.opacity = 0; // this creates
//				// initial fade-in
//
//				chart.data = threat_ipdada;
//
//				var colorSet = new am4core.ColorSet();
//				colorSet.list = [ "#1BA68D", "#E7DA4F", "#E77624", "#DF3520",
//						"#64297B", "#232555" ].map(function(color) {
//					return new am4core.color(color);
//				});
//				pieSeries.colors = colorSet;
//
//				var series = chart.series.push(new am4charts.PieSeries());
//				series.dataFields.value = "y3";
//				series.dataFields.radiusValue = "y3";
//				series.dataFields.category = "name3";
//				series.slices.template.cornerRadius = 6;
//				series.colors.step = 3;
//
//				series.hiddenState.properties.endAngle = -90;
//
//				// chart.legend = new am4charts.Legend();
//
//				// Variable-height 3D Pie Chart
//				am4core.useTheme(am4themes_dark);
//				am4core.useTheme(am4themes_animated);
//				// Themes end
//
//				var chart = am4core.create("chartdiv7", am4charts.PieChart3D);
//				chart.hiddenState.properties.opacity = 0; // this creates
//				// initial fade-in
//
//				chart.data = threat_ipdada;
//
//				chart.innerRadius = am4core.percent(40);
//				chart.depth = 20;
//
//				// chart.legend = new am4charts.Legend();
//
//				var series = chart.series.push(new am4charts.PieSeries3D());
//				series.dataFields.value = "y3";
//				series.dataFields.depthValue = "y3";
//				series.dataFields.category = "name3";
//				series.slices.template.cornerRadius = 5;
//				series.colors.step = 3;
//				var colorSet = new am4core.ColorSet();
//				colorSet.list = [ "#845EC2", "#D65DB1", "#FF6F91", "#FF9671",
//						"#FFC75F", "#F9F871" ].map(function(color) {
//					return new am4core.color(color);
//				});
//				series.colors = colorSet;
//
//				// Donut chart
//				am4core.useTheme(am4themes_dark);
//				am4core.useTheme(am4themes_animated);
//				// Themes end
//
//				// Create chart instance
//				var chart = am4core.create("chartdiv8", am4charts.PieChart);
//
//				// Add data
//				chart.data = threat_ipdada;
//
//				// Set inner radius
//				chart.innerRadius = am4core.percent(50);
//
//				// Add and configure Series
//				var pieSeries = chart.series.push(new am4charts.PieSeries());
//				pieSeries.dataFields.value = "y3";
//				pieSeries.dataFields.category = "name3";
//				pieSeries.slices.template.stroke = am4core.color("#fff");
//				pieSeries.slices.template.strokeWidth = 2;
//				pieSeries.slices.template.strokeOpacity = 1;
//
//				// This creates initial animation
//				pieSeries.hiddenState.properties.opacity = 1;
//				pieSeries.hiddenState.properties.endAngle = -90;
//				pieSeries.hiddenState.properties.startAngle = -90;
//
//				// chart.legend = new am4charts.Legend();
//
//			}); // end am4core.ready()
//
//});

function downloadImage(value) {
	//alert('ok='+value)
	onclickInfo(value,'all');

}
function viewRule(rule_name) {
	// alert(rule_name);

	var temp = new Array()
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/viewvalusDetails";
	// var serviceUrl = "viewRuleDetails";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "values=" + rule_name
	}).done(function(data) {
		// alert(data)
		temp = data.toString().split("#,");
		// alert(temp[0])

		document.getElementById('id').innerHTML = $.trim(temp[0]);
		document.getElementById('name').innerHTML = $.trim(temp[1]);
		document.getElementById('datasource').innerHTML = $.trim(temp[2]);
		document.getElementById('platform').innerHTML = $.trim(temp[3]);
		document.getElementById('detection').innerHTML = $.trim(temp[4]);
		document.getElementById('description').innerHTML = $.trim(temp[5]);
		document.getElementById('tatic').innerHTML = $.trim(temp[6]);
		document.getElementById('defension').innerHTML = $.trim(temp[7]);

	});

	$('#modal-viewRule1').modal({
		show : true
	});

}
function viewsourceip(source_ip) {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/dashboard/sourcelisting_ip/"
			+ source_ip;
}
function eventDetails11(rule_name) {
	   //alert(rule_name);


	       document.getElementById('port').innerHTML = $.trim(rule_name);

	  
	  
	$('#modal-viewRule').modal({
	        show: true
	    });

	 
	}


function ConvertToTableEvent(jData) {
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "name5") {
			index = "Ip Address";
		} else if (index === "y5") {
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
//	console.log($table);
	$('#legendhost').append($table);
}

function ConvertToTableEvent1(jData) {
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "name4") {
			index = "User";
		} else if (index === "y4") {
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
//	console.log($table);
	$('#legenduser').append($table);
}

function ConvertToTableEvent2(jData) {
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "name1") {
			index = "Count";
		} else if (index === "y1") {
			index = "Ip Address";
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
	//console.log($table);
	$('#legendsrpip').append($table);
}

function ConvertToTableEvent3(jData) {
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "name2") {
			index = "Count";
		} else if (index === "y2") {
			index = "Ip Address";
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
	//console.log($table);
	$('#legenddesip').append($table);
}

function ConvertToTableEvent4(jData) {
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "name") {
			index = "Rule Name";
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
	//console.log($table);
	$('#legenddesport').append($table);
}

function ConvertToTableEvent5(jData) {
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "name3") {
			index = "Threat";
		} else if (index === "y3") {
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
//	console.log($table);
	$('#legendthreat').append($table);
}