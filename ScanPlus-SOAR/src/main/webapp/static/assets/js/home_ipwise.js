function getThreatData() {

	var ip = $('#ip_add').val();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/dashboard/ThreatDetails/" + ip;

}

var doughnutPieOptions1 = {
	responsive : true,

	animation : {
		animateScale : true,
		animateRotate : true,

	},

	legend : {
		// legendTemplate: "<ul class=\"<%=name.toLowerCase()%>-legend\"><%
		// for (var i=0; i<segments.length; i++){%><li><span
		// style=\"background-color:<%=segments[i].fillColor%>\"></span><%if(segments[i].label){%><%=segments[i].label%><%}%></li><%}%></ul>",

		display : true,
		position : "right",
		labels : {
			fontColor : "white",
			fontSize : 12,
			usePointStyle : true,
			boxWidth : 6,

		},
	},
	// 'onClick' : function(e) {
	// alert(e)
	// this.getPieList3(e);
	// },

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
		$("#pieChart").css("cursor", elements[0] ? "pointer" : "default");
	}

};

var options = {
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
	}
};

window.onload = function() {
	var html = '<font style="font-size: 16px"> All Device Event Dashboard</font>';
	 document.getElementById("b1").innerHTML = html;
	var ip = $('#ip_add').val();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboardevent";
	$.ajax({
		url : serviceUrl,
		type : 'post',
		dataType : 'json',
		data : "ip=" + ip,
	}).done(
			function(data) {
				var a = Math.round(data[1]);
				var res1="("+a+" /sec) ";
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
//				var x = 1234567890223;
//				data = data.toString();
//				var lastThree = data
//						.substring(data.length - 3);
//				var otherNumbers = data.substring(0,
//						data.length - 3);
//				if (otherNumbers != '')
//					lastThree = ',' + lastThree;
//				var res = otherNumbers.replace(
//						/\B(?=(\d{2})+(?!\d))/g, ",")
//						+ lastThree;
//				 if(res===""){
//					 $('#currentsummary').text("0");
//				 }else {
//					 $('#currentsummary').text(res);
//				 }
			});

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboardthreate";
	$.ajax({
		url : serviceUrl,
		type : 'post',
		dataType : 'json',
		data : "ip=" + ip,
	}).done(
			function(data) {
				// alert(data)
				var upcount1 = data[0];
				upcount1 = upcount1.toString();
				var lastThree = upcount1.substring(upcount1.length - 3);
				var otherNumbers = upcount1.substring(0, upcount1.length - 3);
				if (otherNumbers != '')
					lastThree = ',' + lastThree;
				var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",")
						+ lastThree;
				// alert(res)
				$('#threateventcount').text(res);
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
				data :"ip="+ip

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
						 //alert(all)
						
						 //alert(name)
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
					
						if(doughnutChart.data.datasets[0].data[0]===undefined|| (emergancy==='0' && alerts==='0' && critical==='0' && error==='0' && warning==='0' && notice==='0'  && information==='0' && debug==='0'))
						{
						new Chart(document.getElementById('doughnutChart'), {
						    type: 'pie',
					    data: {
					        
						        datasets: [{
					            backgroundColor: [
						                'rgba(255,255,255,0)',  // #4765a0.
						                
						            ],
						            borderColor : [ 'rgba(255,255,255,255)',
										 ],
						            
						           
						            data: [1]
						      }]
					    },
						    options: {
						        title: {
						          display: false,
						          text: 'NO Data Available',
						        	  fontSize : 18,
										fontColor : "white",
										
						        }
						    }
						});
						}

					});

		}
	
//	var l = window.location;
//
//	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//	var serviceUrl = base_url + "/dashboard/dashboardgetactionname";
//	// var getSource = 'getUsernameForReport';
//
//	$
//			.ajax({
//				url : serviceUrl,
//				type : 'POST',
//				dataType : 'json'
//
//			})
//			.done(
//					function(data) {
//						//alert("User NAme: " + data)
//						var d = data;
//						// $("#ip_addresshidden1").val(d);
//
//						var d = data;
//						// alert(d);
//						var length = d.length;
//						// var html = ' <select class="form-control"
//						// style="color: white;background-color: #2A3038;"
//						// id="eventName" name="eventName" multiple="multiple"
//						// onchange="JavaScript:showactionName5()"
//						// data-toggle="tooltip">';
//
//						var html = '<select id="eventName" tabindex="2"  class="form-control" class="form-group" onchange="JavaScript:sethidden()" style="width:80%;height: 35px;color: white;border: solid transparent;" data-toogle="tooltip" multiple="multiple"  name="eventName"  >';
//						// var html = ' <select class="form-control"
//						// style="color: white;background-color: #2A3038;"
//						// id="eventName" name="eventName" multiple="multiple"
//						// onchange="JavaScript:showDeviceName5()"
//						// data-toggle="tooltip">';
//						for (var i = 0; i < length; i++) {
//							html += '<option value="' + d[i] + '">' + d[i]
//									+ '</option>';
//						}
//						document.getElementById("eventNameDiv").innerHTML = html;
//						// multi2();
//
//					});

//		if ($("#doughnutChart").length) {
	//
//			var doughnutChartCanvas = $("#doughnutChart").get(0).getContext("2d");
//			var l = window.location;
//			var base_url = l.protocol + "//" + l.host + "/"
//					+ l.pathname.split('/')[1];
//			var serviceUrl = base_url + "/dashboard/dashboarddevice112";
//			$.ajax({
//				type : 'POST',
//				url : serviceUrl,
//				dataType : 'json',
//				data : "ip=" + "all"
	//
//			}).done(
//					function(data) {
//						// alert(data)
//						// $('#chartloading').hide();
//						// var total_IpAddress = data[0]['total_IpAddress'];
//						var emergancy = data[0]['emergancy'];
//						var name0 = data[0]['name'];
	//
//						var color0 = data[0]['color'];
//						var alerts = data[1]['alerts'];
//						var name1 = data[1]['name1'];
//						// alert(name1)
//						var color1 = data[1]['color1'];
//						var critical = data[2]['critical'];
//						// alert(critical)
//						var name2 = data[2]['name2'];
//						// alert(name2)
//						var color2 = data[2]['color2'];
//						var error = data[3]['error'];
//						// alert(error)
//						var name3 = data[3]['name3'];
//						// alert(name1)
//						var color3 = data[3]['color3'];
//						var warning = data[4]['warning'];
//						// alert(warning)
//						var name4 = data[4]['name4'];
//						// alert(name1)
//						var color4 = data[4]['color4'];
//						var notice = data[5]['notice'];
//						// alert(notice)
//						var name5 = data[5]['name5'];
//						// alert(name1)
//						var color5 = data[5]['color5'];
//						var information = data[6]['information'];
//						// alert(information)
//						var name6 = data[6]['name6'];
//						// alert(name1)
//						var color6 = data[6]['color6'];
//						var debug = data[7]['debug'];
//						// alert(debug)
//						var name7 = data[7]['name7'];
//						// alert(name7)
//						var color7 = data[7]['color7'];
//						var text1;
//						var all = new Array();
//						var name = new Array();
//						var color = new Array();
	//
//						all = [ emergancy, alerts, critical, error, warning,
//								notice, information, debug ];
//						name = [ name0, name1, name2, name3, name4, name5, name6,
//								name7 ];
//						name1 = [ name0 + '(' + emergancy + ')',
//								name1 + '(' + alerts + ')',
//								name2 + '(' + critical + ')',
//								name3 + '(' + error + ')',
//								name4 + '(' + warning + ')',
//								name5 + '(' + notice + ')',
//								name6 + '(' + information + ')',
//								name7 + '(' + debug + ')' ];
	//
//						color = [ color0, color1, color2, color3, color4, color5,
//								color6, color7 ];
//						// alert(all)
//						// alert(name)
//						var doughnutPieData = {
//							datasets : [ {
//								data : all,
//								backgroundColor : color,
//								borderColor : color,
//							} ],
	//
//							// These labels appear in the legend and in the tooltips
//							// when hovering different arcs
//							labels : name1,
//						// legendText:name1
//						};
//						var doughnutChart = new Chart(doughnutChartCanvas, {
//							type : 'doughnut',
//							data : doughnutPieData,
//							options : doughnutPieOptions1
//						});
//						//alert(doughnutChart.data.datasets[0].data[0]===undefined)
//						if (doughnutChart.data.datasets[0].data[0] === undefined ) {
//							new Chart(document.getElementById('doughnutChart'), {
//								type : 'pie',
//								data : {
	//
//									datasets : [ {
//										backgroundColor : [ 'rgba(255,255,255,0)', // #4765a0.
	//
//										],
//										borderColor : [ 'rgba(255,255,255,255)', ],
	//
//										data : [ 1 ]
//									} ]
//								},
//								options : {
//									plugins: {
//										  labels: false
//										},
//									title : {
//										display : false,
//										text : 'NO Data Available',
//										fontSize : 18,
//										fontColor : "white",
	//
//									}
//								}
//							});
//						}
	//
//					});
//			
	//
//		}
		var doughnutPieOptions1 = {
			responsive : true,
//			plugins : {
//				labels : {
//					render : 'percentage',
//					fontColor : 'white',
//					precision : 0,
//					fontSize : 14,
//					fontStyle : 'bold',
//				}
//			},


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
				$("#doughnutChart").css("cursor", elements[0] ? "pointer" : "default");
			}

		};

	
//	if ($("#doughnutChart").length) {
//
//		var doughnutChartCanvas = $("#doughnutChart").get(0).getContext("2d");
//		var l = window.location;
//		var base_url = l.protocol + "//" + l.host + "/"
//				+ l.pathname.split('/')[1];
//		var serviceUrl = base_url + "/dashboard/dashboarddevice112";
//		$.ajax({
//			type : 'POST',
//			url : serviceUrl,
//			dataType : 'json',
//			data : "ip=" + ip,
//
//		}).done(
//				function(data) {
//					var emergancy = data[0]['emergancy'];
//					var name0 = data[0]['name'];
//
//					var color0 = data[0]['color'];
//					var alerts = data[1]['alerts'];
//					var name1 = data[1]['name1'];
//					// alert(name1)
//					var color1 = data[1]['color1'];
//					var critical = data[2]['critical'];
//					// alert(critical)
//					var name2 = data[2]['name2'];
//					// alert(name2)
//					var color2 = data[2]['color2'];
//					var error = data[3]['error'];
//					// alert(error)
//					var name3 = data[3]['name3'];
//					// alert(name1)
//					var color3 = data[3]['color3'];
//					var warning = data[4]['warning'];
//					// alert(warning)
//					var name4 = data[4]['name4'];
//					// alert(name1)
//					var color4 = data[4]['color4'];
//					var notice = data[5]['notice'];
//					// alert(notice)
//					var name5 = data[5]['name5'];
//					// alert(name1)
//					var color5 = data[5]['color5'];
//					var information = data[6]['information'];
//					// alert(information)
//					var name6 = data[6]['name6'];
//					// alert(name1)
//					var color6 = data[6]['color6'];
//					var debug = data[7]['debug'];
//					// alert(debug)
//					var name7 = data[7]['name7'];
//					// alert(name7)
//					var color7 = data[7]['color7'];
//					var text1;
//					var all = new Array();
//					var name = new Array();
//					var color = new Array();
//
//					all = [ emergancy, alerts, critical, error, warning,
//							notice, information, debug ];
//					name = [ name0, name1, name2, name3, name4, name5, name6,
//							name7 ];
//					name1 = [ name0 + '(' + emergancy + ')',
//							name1 + '(' + alerts + ')',
//							name2 + '(' + critical + ')',
//							name3 + '(' + error + ')',
//							name4 + '(' + warning + ')',
//							name5 + '(' + notice + ')',
//							name6 + '(' + information + ')',
//							name7 + '(' + debug + ')' ];
//
//					color = [ color0, color1, color2, color3, color4, color5,
//							color6, color7 ];
//					// alert(all)
//					// alert(name)
//					var doughnutPieData = {
//						datasets : [ {
//							data : all,
//							backgroundColor : color,
//							borderColor : color,
//						} ],
//
//						// These labels appear in the legend and in the tooltips
//						// when hovering different arcs
//						labels : name1,
//					// legendText:name1
//					};
//					var doughnutChart = new Chart(doughnutChartCanvas, {
//						type : 'doughnut',
//						data : doughnutPieData,
//						options : doughnutPieOptions1
//					});
//					// alert(doughnutChart.data.datasets[0].data[0]===undefined)
//					if (doughnutChart.data.datasets[0].data[0] === undefined) {
//						new Chart(document.getElementById('doughnutChart'), {
//							type : 'pie',
//							data : {
//
//								datasets : [ {
//									backgroundColor : [ 'rgba(255,255,255,0)', // #4765a0.
//
//									],
//									borderColor : [ 'rgba(255,255,255,255)', ],
//
//									data : [ 1 ]
//								} ]
//							},
//							options : {
//								title : {
//									display : false,
//									text : 'NO Data Available',
//									fontSize : 18,
//									fontColor : "white",
//
//								}
//							}
//						});
//					}
//
//				});
//
//	}
		$(function() {
			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/"
					+ l.pathname.split('/')[1];

			var serviceUrl = base_url
					+ "/geographicaldashboard/geographicaldashboardbarchart";

			$
					.ajax({
						type : 'POST',
						url : serviceUrl,
						dataType : 'json',
						data : "ip=" + ip,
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

									labels : [ date_1, date_2, date_3, date_4,
											date_5, date_6, date_7, date_8, date_9,
											date_10, date_11, date_12, date_13,
											date_14, date_15, date_16, date_17,
											date_18, date_19, date_20, date_21,
											date_22, date_23, date_24 ],
									datasets : [ {
										label : 'Total Events',
										data : [ eventcount1, eventcount2,
												eventcount3, eventcount4,
												eventcount5, eventcount6,
												eventcount7, eventcount8,
												eventcount9, eventcount10,
												eventcount11, eventcount12,
												eventcount13, eventcount14,
												eventcount15, eventcount16,
												eventcount17, eventcount18,
												eventcount19, eventcount20,
												eventcount21, eventcount22,
												eventcount23, eventcount24 ],
										backgroundColor : [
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
												'rgba(20,163,127,0.4)',
												'rgba(20,163,127,0.4)'
												//'rgba(255, 99, 132, 0.2)'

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
									var ctx = document
											.getElementById("datehourChart");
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
													onHover : function(event,
															elements) {
														$("#datehourChart")
																.css(
																		"cursor",
																		elements[0] ? "pointer"
																				: "default");
													},
													onClick : function(c, i) {
														e = i[0];
														//console.log(e._index)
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
			data : "ip=" + ip,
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
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboardbarchart";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "ip=" + ip,
	}).done(
			function(data) {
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

				var d1 = new Date(date_1);
				var datestring_1 = d1.getDate() + "/" + (d1.getMonth() + 1)
						+ "/" + d1.getFullYear().toString().substr(-2);

				var d2 = new Date(date_2);
				var datestring_2 = d2.getDate() + "/" + (d2.getMonth() + 1)
						+ "/" + d2.getFullYear().toString().substr(-2);

				var d3 = new Date(date_3);
				var datestring_3 = d3.getDate() + "/" + (d3.getMonth() + 1)
						+ "/" + d3.getFullYear().toString().substr(-2);

				var d4 = new Date(date_4);
				var datestring_4 = d4.getDate() + "/" + (d4.getMonth() + 1)
						+ "/" + d4.getFullYear().toString().substr(-2);

				var d5 = new Date(date_5);
				var datestring_5 = d5.getDate() + "/" + (d5.getMonth() + 1)
						+ "/" + d5.getFullYear().toString().substr(-2);

				var d6 = new Date(date_6);
				var datestring_6 = d6.getDate() + "/" + (d6.getMonth() + 1)
						+ "/" + d6.getFullYear().toString().substr(-2);

				var d7 = new Date(date_7);
				var datestring_7 = d7.getDate() + "/" + (d7.getMonth() + 1)
						+ "/" + d7.getFullYear().toString().substr(-2);

				var d8 = new Date(date_8);
				var datestring_8 = d8.getDate() + "/" + (d8.getMonth() + 1)
						+ "/" + d8.getFullYear().toString().substr(-2);

				var d9 = new Date(date_9);
				var datestring_9 = d9.getDate() + "/" + (d9.getMonth() + 1)
						+ "/" + d9.getFullYear().toString().substr(-2);

				var d10 = new Date(date_10);
				var datestring_10 = d10.getDate() + "/" + (d10.getMonth() + 1)
						+ "/" + d10.getFullYear().toString().substr(-2);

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

				// alert(eventcount1);

				var bardata = {

					labels : [ datestring_1, datestring_2, datestring_3,
							datestring_4, datestring_5, datestring_6,
							datestring_7, datestring_8, datestring_9,
							datestring_10 ],
					datasets : [ {
						label : 'Total Events',
						data : [ eventcount1, eventcount2, eventcount3,
								eventcount4, eventcount5, eventcount6,
								eventcount7, eventcount8, eventcount9,
								eventcount10 ],
						backgroundColor : [ 'rgba(75, 192, 192, 0.2)',
								'rgba(75, 192, 192, 0.2)',
								'rgba(75, 192, 192, 0.2)',
								'rgba(75, 192, 192, 0.2)',
								'rgba(75, 192, 192, 0.2)',
								'rgba(75, 192, 192, 0.2)',
								'rgba(75, 192, 192, 0.2)',
								'rgba(75, 192, 192, 0.2)',
								'rgba(75, 192, 192, 0.2)',
								'rgba(75, 192, 192, 0.2)' ],
						borderColor : [ 'rgba(75, 192, 192, 1)',
								'rgba(75, 192, 192, 1)',
								'rgba(75, 192, 192, 1)',
								'rgba(75, 192, 192, 1)',
								'rgba(75, 192, 192, 1)',
								'rgba(75, 192, 192, 1)',
								'rgba(75, 192, 192, 1)',
								'rgba(75, 192, 192, 1)',
								'rgba(75, 192, 192, 1)',
								'rgba(75, 192, 192, 1)' ],
						borderWidth : 1,
						fill : false
					} ]
				};

				var options = {
						plugins : {
							labels : false
						},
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
					}
				};

				if ($("#dateChart").length) {
					var barChartCanvas = $("#dateChart").get(0)
							.getContext("2d");
					// This will get the first returned node in the jQuery
					// collection.
					var barChart = new Chart(barChartCanvas, {
						type : 'bar',
						data : bardata,
						options : options
					});
				}

			});

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboardlisting";
	// serviceUrl = "getEventData11";
	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
				data : "ip=" + ip
			})
			.done(
					function(data) {

					//	alert(JSON.stringify(data));
						function format(data) {
							
							// alert(data)
//							 if(data.value==='mitre'){
//									// alert(data.ID)
//									return '<div class="details-container" style="width:40%" >'
//									+ '<table cellpadding="5" cellspacing="0" border="0" class="details-table ">'
//									+ '<tr>'
//									+ '<td class="title"> ID:</td>'
//									+ '<td class="text-wrap width-100">'
//									+ data.ID
//									+ '</td >'
////									+ '<p>This IP Address is Private </p>'
//									+'</td>'
//									+ '</tr>' 
//									+ '<tr>'
//									+ '<td class="title">Name:</td>'
//									+ '<td class="text-wrap width-100">'
//									+ data.Name
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<td class="title">Data_Source:</td>'
//									+ '<td class="text-wrap width-100">'
//									+ data.Data_Source
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<td class="title">Platforms</td>'
//									+ '<td class="text-wrap width-100">'
//									+ data.Platforms
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<td class="title">Detection:</td>'
//									+ '<td class="text-wrap width-100">'
//									+ data.Detection
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<tr>'
//									+ '<td class="title">Description:</td>'
//									+ '<td class="text-wrap width-100">'
//									+ data.Description
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<td class="title">Tactic:</td>'
//									+ '<td class="text-wrap width-100">'
//									+ data.Tactic
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<td class="title">Defense_Bypassed:</td>'
//									+ '<td class="text-wrap width-100">'
//									+ data.Defense_Bypassed
//									+ '</td>'
//									+ '</tr>'
//									+ '</table>'
//									+ '</div>';
//								}
//							 if(data.domain_ip===undefined){
//								return '<div class="details-container" style="width:40%" >'
//								+ '<table cellpadding="5" cellspacing="0" border="0" class="details-table ">'
//								+ '<tr>'
//								+ '<td class="title"style="border-right:none"> Message:</td>'
//								+ '<td class="text-wrap width-100"style="border-right:none">'
//								+ data.msg
//								+ '</td >'
////								+ '<p>This IP Address is Private </p>'
//								+'</td>'
//								+ '</tr>' + '</table>'
//								+ '</div>';
//							}
//							else{
							return '<div class="details-container" >'
							+ '<table cellpadding="5" cellspacing="0" border="0" class="details-table">'
//							+ '<tr>'
//							+ '<td class="title"  style="border-right:none">Domain IP:</td>'
//							+ '<td  style="border-right:none">'
//							+ data.domain_ip
//							+ '</td>'
//							+ '</tr>'
//							+ '<tr>'
//							+ '<td class="title"  style="border-right:none">Domain Name:</td>'
//							+ '<td style="border-right:none">'
//							+ data.domain_isp
//							+ '</td>'
//							+
//
//							'</tr>'
//							+ '<tr>'
//							+ '<td class="title" style="border-right:none">Domain Org:</td>'
//							+ '<td style="border-right:none">'
//							+ data.domain_org
//							+ '</td>'
//							+ '</tr>'
//							+ '<tr>'
//							+ '<td class="title" style="border-right:none"> Domain Country:</td>'
//							+ '<td style="border-right:none">'
//							+ data.domain_country
//							+ '</td>'
//							+ '</tr>'
//							+ '<tr>'
//							+ '<td class="title" style="border-right:none">Domain City:</td>'
//							+ '<td style="border-right:none">'
//							+ data.domain_city
//							+ '</td>'
//							+ '</tr>'
							+ '<tr>'
							+ '<td class="title" style="border-right:none">Log Source:</td>'
							+ '<td style="border-right:none">'
							+ data.ip
							+ '</td>'
							+ '</tr>'
							+ '<tr>'
							+ '<tr>'
							+ '<td class="title" style="border-right:none">Device Type:</td>'
							+ '<td style="border-right:none">'
							+ data.device
							+ '</td>'
							+ '</tr>'
							+ '<tr>'
							+ '<td class="title"style="border-right:none">Branch Name:</td>'
							+ '<td style="border-right:none">'
							+ data.branch
							+ '</td>'
							+ '</tr>'
							+ '<tr>'
							+ '<td class="title" style="border-right:none">Message:</td>'
							+ '<td class="text-wrap width-100" style="border-right:none">'
							+ data.msg
							+ '</td>'
							+ '</tr>'
							+ '</table>' + '</div>';
							//}
						}
						;
						var a = $("#windowsAllDetails").DataTable({
							// "processing": true,
							// "serverSide": true,
							// "ajax": "scripts/ids-objects.php",
							// "columns": [
							// {
							// "class": "details-control",
							// "orderable": false,
							// "data": null,
							// "defaultContent": ""
							// },
							// { "data": "first_name" },
							// { "data": "last_name" },
							// { "data": "email" },
							//									          
							// ],
							columns : [ {
								className : 'details-control',
								defaultContent : '',
								data : null,
								orderable : false
							}, 
							
							{
								data : 'action',
								title:'Action'
							},
							{
								data : 'date',
								title:'Date & Time'
							}, 
							 {
								data : 'sourceip',
								title:'Source IP'
							},
							{
								data : 'rule',
								title:'Rule'
							},
						
							{data : 'level',
								title:'Magnitude',
								 render: function(data, type, row, meta) {
									 
//					                    var num = "100%";
//					                    var result="style='width: 100%' ";
//					                 
//					                   
//					                     var   color="class='progress-bar progress-bar-danger'";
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
					                } 
							 },
							
//							{
//								data : 'device'
//							}, {
//								data : 'branch'
//							},
							
							{
								data : 'destionip',
								title:'Destination'
							},  {
								data : 'param',
								title:'Param'
							}, {
								data : 'value',
								title:'Value'
							}, {
								data : 'count',
								title:'Count'
							}, 
//							{
//								data : 'msg'
//							}, 
							
							

							],
							"order" : [ [ 2, "desc" ] ],
							retrieve : true,
							scrollX:true,
							data : data,
							
							//											    
							// pagingType : 'full_numbers',
							// lengthChange : !1,
							// pageLength : 10,
							// lengthChange : false,
							// lengthMenu : [ [ 10, 50, 100, -1 ],
							// [ 10, 50, 100, "All" ] ],
							// retrieve : true,
							// dom : 'Blfrtip',
							// Localization
//							 'rowCallback' : function(row, data,
//							 index) {
//									//alert(JSON.stringify(data.level));
//							 if (data.level == 'true') {
//							 $(row).css('color', 'red')
//							 } else {
//							 $(row)
//							 .css('color',
//							 'white')
//							 }
//							 },
							 columnDefs : [
								 { "width": 20, "targets":0,
										
								 },
//								 {
//								 "targets" : [12],
//								 "visible" : false,
//								 "searchable" : false,
//								 },
								 {
								 "targets" : [ 0, 1, 2,
								 3, 4, 5, 9 
								 ],
								 "visible" : true,
								 render : function(data,
								 type, row) {
								
								 return (data == 'NA' || data == 'na') ? '-'
								 : data
								 },
								
								 },
								
								 {
								
								 "targets" : [7,8],
							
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
								
								 }, ],
							language : {

								search : 'Search:',
					
							}
						});

						$('#windowsAllDetails tbody').on(
								'click',
								'td.details-control',
								function() {
									// alert('ok')

									var tr = $(this).closest('tr');

									// alert(JSON.stringify(tr))
									var row = a.row(tr);
									// alert(row)
									if (row.child.isShown()) {
										tr.next('tr')
												.removeClass('details-row');
										row.child.hide();
										tr.removeClass('shown');
									} else {
										// alert('data')
										row.child(format(row.data())).show();
										tr.next('tr').addClass('details-row');
										tr.addClass('shown');
									}
								});
					
					});
}
function suggestiopnDetails(ip11, srip11, threat11, protocol11, srport11, destip11,destport11,param11,sr11) {

	// alert('C:\\program files\\run')
//	 alert(ip11)
//	 alert(srip11)
// alert(threat11)
//	  alert(protocol11)
//	   alert(srport11)
// alert(destip11)
// alert(destport11)
//  alert(escape(param11))
//    alert(sr11)
	document.getElementById('ip_address').innerHTML = $.trim(ip11);
	document.getElementById('srcip').innerHTML = $.trim(srip11);
	document.getElementById('event_threat').innerHTML = $.trim(threat11);
	$("#ip_addresshidden").val(ip11);

	$("#sriphidden").val(srip11);
	$('#protocolhidden').val(protocol11);
	
	$('#event_threathidden').val(threat11);
	$('#porthidden').val(srport11);
	$('#srhidden').val(sr11);
	$('#paramhidden').val(param11);
	$('#destiphidden').val(destip11);
	$('#destporthidden').val(destport11);
	$('#srporthidden').val(srport11);
	//alert($('#event_threathidden').val())
	var l = window.location;

	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboardgetactionname";
	// var getSource = 'getUsernameForReport';

	$
			.ajax({
				url : serviceUrl,
				type : 'POST',
				dataType : 'json',
				data : "event_threat=" + $('#event_threathidden').val()
				+ "&param=" + $('#paramhidden').val()
				

			})
			.done(
					function(data) {
						 //alert("User NAme: " + data)
						var d = data;
						// $("#ip_addresshidden1").val(d);

						var d = data;
						// alert(d);
						var length = d.length;

						var html = '<select id="eventName" tabindex="2"  class="form-control" class="form-group" onchange="JavaScript:sethidden()" style="width:80%;height: 35px;color: white;background-color: #2A3038;border: solid transparent;" data-toogle="tooltip" multiple="multiple"  name="eventName"  >';

						for (var i = 0; i < length; i++) {
							html += '<option value="' + d[i] + '">' + d[i]
									+ '</option>';
						}
						document.getElementById("eventNameDiv").innerHTML = html;
						// multi2();
						$("#eventName")
						.multiselect(
								{
									buttonWidth : '97%',
									includeSelectAllOption : true,
									enableFiltering : true,
									enableHTML : true,
									templates : {
										// filter: '<li class="multiselect-item
										// multiselect-filter"><div class="input-group
										// mb-3"><div class="input-group-prepend"><span
										// class="input-group-text"><i class="fa
										// fa-search"></i></span></div><input
										// class="form-control multiselect-search"
										// type="text" /></div></li>',
										filter : '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

										filterClearBtn : '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

									}
								});


					});

	var html = '<select id="eventipaddress" tabindex="2"  class="form-control" class="form-group" onchange="JavaScript:sethidden()" style="width:120%;height: 35px;color: white;background-color: #2A3038;border: solid transparent;" data-toogle="tooltip" multiple="multiple"  name="eventipaddress"  >';

	// +'</option>';
	html += '<option value="local">' + $("#ip_addresshidden").val()
			+ '</option>';
	// html += '<option value="' + $("#ip_addresshidden1").val() + '">All
	// IPAddress</option>';
	// +'</option>';
	html += '<option value="all">All IPAddress</option>';
	+'</option>';
	html += '<option value="grp_1">Group1</option>';
	+'</option>';
	html += '<option value="grp_2">Group2</option>';
	+'</option>';
	html += '<option value="grp_3">Group3</option>';
	+'</option>';

	document.getElementById("event_ipaddressDiv").innerHTML = html;
	// var s=arr[3];

	$("#eventipaddress")
			.multiselect(
					{
						buttonWidth : '97%',
						includeSelectAllOption : true,
						enableFiltering : true,
						enableHTML : true,
						templates : {
							// filter: '<li class="multiselect-item
							// multiselect-filter"><div class="input-group
							// mb-3"><div class="input-group-prepend"><span
							// class="input-group-text"><i class="fa
							// fa-search"></i></span></div><input
							// class="form-control multiselect-search"
							// type="text" /></div></li>',
							filter : '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

							filterClearBtn : '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

						}
					});

	$("#eventName")
			.multiselect(
					{
						buttonWidth : '97%',
						includeSelectAllOption : true,
						enableFiltering : true,
						enableHTML : true,
						templates : {
							// filter: '<li class="multiselect-item
							// multiselect-filter"><div class="input-group
							// mb-3"><div class="input-group-prepend"><span
							// class="input-group-text"><i class="fa
							// fa-search"></i></span></div><input
							// class="form-control multiselect-search"
							// type="text" /></div></li>',
							filter : '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

							filterClearBtn : '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

						}
					});

	$("#modelview").modal("show");

}
$("#add-btn").click(function() {

	var s = $('#eventName').val();

	var s1 = $('#eventName').val().toString().split(",").join("<br />");

	document.getElementById("s1").innerHTML = s1;

}).show();


$("#submitupdate-btn").click(
		function() {
			$('#spinnertest').show();
			// alert( $('#srhidden').val())

			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/"
					+ l.pathname.split('/')[1];
			var serviceUrl = base_url + "/dashboard/actionsuggestion";
			// alert(serviceUrl)
			$.ajax(
					{
						type : 'POST',
						url : serviceUrl,
						data : "event_threat=" + $('#event_threathidden').val()
								+ "&event_action=" + $('#eventName').val()
								+ "&ip=" + $('#ip_addresshidden').val()
								+ "&deviceip1=" + $('#iphidden').val()
								+ "&source_ip=" + $('#sriphidden').val()
								+ "&source_port=" + $('#porthidden').val()
								+ "&sr=" + $('#srhidden').val()
					// + "&event_param=" + $('#paramhidden').val()
					// + "&event_value=" + $('#valuehidden').val()
					// +"&msg="+$('#event_msghidden').val()

					}).done(function(data) {
				$('#spinnertest').hide();
				// alert(data === "success")
				if (data === "success") {
					// alert("inside success")
					swal({
						background : '#191c24',
						// title: "Success!",
						text : "Successfully Send!",
						type : "success",
						width : 300,
						// height: 200,
						// showCancelButton: !0,
						confirmButtonClass : "btn btn-danger",
						cancelButtonClass : "btn btn-danger m-l-10",
						confirmButtonText : "OK",
						preConfirm : function() {
							location.reload();
						}
					})

				}

				else {
					// alert("inside error")

					swal({
						// title: "Unsuccessfull Send!",

						background : '#191c24',
						text : "Unsuccessfull Send!",
						type : "error",
						width : 300,

						// showCancelButton: !0,
						confirmButtonClass : "btn btn-danger",
						cancelButtonClass : "btn btn-danger m-l-10",
						confirmButtonText : "OK",
						preConfirm : function() {
							location.reload();

						}
					})

					// swal({
					// background : '#191c24',
					// title : "Error!",
					// text : "Client Not Communicating",
					// type : "fail",
					// width : 300,
					// height : 200,
					// // showCancelButton: !0,
					// confirmButtonClass : "btn btn-danger",
					// cancelButtonClass : "btn btn-danger m-l-10",
					// confirmButtonText : "OK",
					// }).then(function(data) {
					// location.reload();
					// // var l = window.location;
					// // var base_url = l.protocol + "//" + l.host + "/" +
					// // l.pathname.split('/')[1];
					// // window.location.href = base_url +
					// // "/dashboard/eventlisting_rule";
					// });

				}

			});

		}).show();
function viewsourceip(source_ip) {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/dashboard/sourcelisting_ip/"
			+ source_ip;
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

	$('#modal-viewRule').modal({
		show : true
	});

}

function showactionName5() {
	var eventName = $('#eventName').val();
	// alert(eventName)
	$("#eventNamehidden").val(eventName);
	$('#eventNamehidden').attr('value', abc);

}

function sethidden() {
	var abc = $("#eventipaddress").val();
	$("#iphidden").val(abc);
	$('#iphidden').attr('value', abc);
}



//function getsourceport(value) {
//	// alert(value)
//	if (value === "custom") {
//		$('#custom_source_portval').val('');
//		document.getElementById('custom_source_portval').removeAttribute(
//				'disabled');
//	} else if (value === "any") {
//		$('#custom_source_portval').val('');
//		// $('#custom_source_portval').val($('#porthidden').val())
//		document.getElementById("custom_source_portval").setAttribute(
//				"disabled", false);
//	} else {
//		$('#custom_source_portval').val('');
//		$('#custom_source_portval').val($('#porthidden').val())
//		document.getElementById("custom_source_portval").setAttribute(
//				"disabled", false);
//	}
//}

//function getsourceipp(value) {
//	// alert(value)
//	if (value === "custom") {
//		$('#custom_source_ipval').val('');
//		document.getElementById('custom_source_ipval').removeAttribute(
//				'disabled');
//	} else if (value === "any") {
//		$('#custom_source_ipval').val('');
//		document.getElementById("custom_source_ipval").setAttribute("disabled",
//				false);
//	} else {
//		// $('#custom_source_ipval').val('');
//		$('#custom_source_ipval').val($('#sriphidden').val())
//		document.getElementById("custom_source_ipval").setAttribute("disabled",
//				false);
//	}
//}
