window.onload = function() {
	
	
	$(function() {
	var legendData;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/top10threats";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json'
	// data : 'ip='
	}).done(function(eventdata) {
		
		
		//alert(JSON.stringify(data));
		if (JSON.stringify(eventdata) == "[]") {

			$('#topthreatscardbody').hide();
			$('#topthreatscardbody66').show();
			var pieChartevent66 = 'No Data Available Yet';
			$('#pieChartevent66').text(pieChartevent66);
			$('#headerspinner6').hide();

		} else {
			trialpichartfun(eventdata)

		}
	});
});


}



function ConvertToTableEvent(jData) {
	
	 var bgcolor = [ 'rgba(112, 204, 220, 255)', 'rgba(220, 38, 127, 255)',
                        'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
                        'rgba(18, 163, 180, 255)', 'rgba(47, 75, 124, 255)',
                        'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)',
                        'rgba(0, 65, 68, 255)', 'rgba(249, 93, 106, 255)', ]

        let j = 0;



	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Rule Name";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Total";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "name") {

		}

	}

	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {
		
		 if (j >= bgcolor.length) {
                        j = 0;
                }

		var $tableTr = $('<tr class="customeTable"/>');
		for ( var index in arrJSON[i]) {
			if (index === "name") {

			} else {
				 if (index === "onclick") {
                                        $tableTr.append($('<td class="customeTable"/>').html(
                                                        "<i class='fas fa-square-full' style='color:"
                                                                        + bgcolor[j] + "''></i> &nbsp;"
                                                                        + arrJSON[i][index]));
                                } else {
                                        $tableTr.append($('<td class="customeTable"/>').html(
                                                        arrJSON[i][index]));
                                }

			}
		}
		$table.append($tableTr);
		j++;
	}

	$('#legendTableevent_threat').append($table);


	

}


$(function() {
	var legendData;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/EventPieChart";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json'
	// data : 'ip='
	}).done(function(eventdata) {
		
		
		//alert(JSON.stringify(data));
		if (JSON.stringify(eventdata) == "[]") {

			$('#topthreatscardbody').hide();
			$('#topthreatscardbody66').show();
			var pieChartevent66 = 'No Data Available Yet';
			$('#pieChartevent66').text(pieChartevent66);
			$('#headerspinner6').hide();

		} else {
			trialpichartfun(eventdata)

		}
	});
});











function trialpichartfun(eventdata) {
	var legendData;
//alert("insdie_piechart_fun "+eventdata)
	legendData = eventdata;
	if ($("#pieChartevent").length) {
		var pieCharteventCanvas6 = $("#pieChartevent").get(0).getContext("2d");
		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		for (i = 0; i < eventdata.length; i++) {
			//text1 = dest_portdata[i]['y'] ;

			all[i] = eventdata[i]['y'];
			name[i] = eventdata[i]['name'] + ' (' + eventdata[i]['y'] + ')'
		}
//		var doughnutPiehostData7 = {
//			indexLabel : "#percent%",
//			innerRadius : "10%",
//			indexLabelPlacement : "inside",
//			datasets : [ {
//				data : all,
//				backgroundColor : [
//
//				// test 'rgba(214, 213, 168, 0.9)',
//
//				'rgb(	112, 204, 220)', 'rgba(220, 38, 127, 255)',
//						'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
//						'rgba(18, 163, 180, 255)', 'rgba(47, 75, 124, 255)',
//						'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)',
//						'rgba(0, 65, 68, 255)', 'rgba(249, 93, 106, 255)',
//
//				],
//				borderColor : [
//
//				'rgba(	112, 204, 220, 0.5)', 'rgba(220, 38, 127, 0.5)',
//						'rgba(149, 209, 60,0.5)', 'rgba(60,109,240,0.5)',
//						'rgba(18, 163, 180, 0.5)', 'rgba(47, 75, 124, 0.5)',
//						'rgba(137, 162, 246, 0.5)', 'rgba(55, 157, 60, 0.5)',
//						'rgba(0, 65, 68, 0.5)', 'rgba(249, 93, 106, 0.5)',
//
//				],
//
//			} ],
//
//			labels : name
//		};
//		var pieChartevent = new Chart(
//				pieCharteventCanvas6,
//				{
//					type : 'doughnut',
//					data : doughnutPiehostData7,
//
//					options : {
//						cutout : '80%',
//						radius : '90%',
//						aspectRatio : 2,
//						responsive : false,
//						maintainAspectRatio : false,
//						animation : {
//							animateScale : true,
//							animateRotate : true,
//
//						},
//
//						plugins : {
//							legend : {
//								display : false,
//								position : "right",
//
//								labels : {
//									fontColor : "white",
//									fontSize : 12,
//									usePointStyle : true,
//									boxWidth : 6,
//
//								},
//								onClick : function(event, legendItem) {
//									//alert('ok')
//									// alert(e)
//
//									var myJSON = JSON.stringify(legendItem);
//									// alert(myJSON)
//									var s = legendItem['text'];
//									var s2 = s.indexOf("(");
//									var res = s.substring(0, s2);
//									// alert(res)
//									onclickInfo("impact_host", s);
//								},
//							},
//							title : {
//								display : false,
//								position : "top",
//								fontSize : 23,
//								fontColor : "white"
//							},
//							tooltips : {
//								custom : function(tooltip) {
//									if (!tooltip)
//										return;
//								},
//
//							},
//
//							onHover : function(event, elements) {
//								$("#pieChartevent").css("cursor",
//										elements[0] ? "pointer" : "default");
//							},
//							onClick : function(e) {
//								var activePoints = pieChartevent
//										.getElementsAtEvent(e);
//								// var myJSON =
//								 //JSON.stringify(pieChartdevicetypeevent.getElementsAtEvent(e));
//								// alert(activePoints[0])
//								if (activePoints[0]) {
//									var chartData = activePoints[0]['_chart'].config.data;
//									var idx = activePoints[0]['_index'];
//									// alert(idx)
//									var label = chartData.labels[idx];
//									var value = chartData.datasets[0].data[idx];
//
//									var url = "http://example.com/?label="
//											+ label + "&value=" + value;
//									// console.log(url);
//									// alert(url);
//									onclickInfo("impact_host", label);
//								}
//							}
//
//						}
//					},
//
//				});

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
	$('#headerspinner6').hide();
}












