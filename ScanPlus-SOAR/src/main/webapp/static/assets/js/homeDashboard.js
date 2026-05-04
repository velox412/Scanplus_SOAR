

window.onload = function() {
	
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboardsiem/dashboardsiemdevice";
	$.ajax({
		url : serviceUrl,
		type : 'post',
		dataType : 'json',
		data : "ip=" + "all",
	}).done(
			function(data) {
				
				
				alert('data'+data);
			})

	// set endpoint and your access key

	// spanvalue();

//	$('#levelsourceCountspan').hide();
//	$('#levelsourcecountspan1').hide();
//
//	$('#levelthreatCountspan').hide();
//	$('#levelthreatcountspan1').hide();
//
//	$('#objectcountlevelspan').hide();
//	$('#objectcountlevelspan1').hide();
	spanvalue4();
	spanvalue2();
	// spanvalue2();
	averagecount();
	// averagecount();
	// averagecount();

	/*
	 * setInterval(function() { spanvalue2(); }, 18000); setInterval(function() {
	 * averagecount(); }, 18000);
	 */
	TopUserBarChart();
	functionforspanval();
	dashboardparameter();

	// var html = '<font style="font-size: 13px"> All Device Event Dashboard
	// </font>';
	// document.getElementById("b1").innerHTML = html;

	/*
	 * $(function() { var l = window.location; var base_url = l.protocol + "//" +
	 * l.host + "/" + l.pathname.split('/')[1]; var serviceUrl = base_url +
	 * "/dashboardsiem/dashboardsiemthreate"; $.ajax({ url : serviceUrl, type : 'post',
	 * dataType : 'json', data : "ip=" + "all", }).done( function(data) { //
	 * alert(data) var total = 0; for ( var i in data) { total +=
	 * Number(data[i]); } // alert(total) var upcount1 = data[0]; // var
	 * upcount1=total; upcount1 = upcount1.toString(); var lastThree =
	 * upcount1.substring(upcount1.length - 3); var otherNumbers =
	 * upcount1.substring(0, upcount1.length - 3); if (otherNumbers != '')
	 * lastThree = ',' + lastThree; var res = otherNumbers
	 * .replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree; // alert(res)
	 * $('#threateventcount').text(res); });
	 * 
	 * });
	 */

	/*
	 * $(function() { var l = window.location; var base_url = l.protocol + "//" +
	 * l.host + "/" + l.pathname.split('/')[1]; var serviceUrl = base_url +
	 * "/dashboardsiem/dashboardsiemactiontaken"; $.ajax({ url : serviceUrl, type :
	 * 'post', dataType : 'json', data : "ip=" + "all", }) .done( function(data) {
	 * 
	 * var upcount = data[0]; upcount = upcount.toString(); var lastThree =
	 * upcount .substring(upcount.length - 3); var otherNumbers =
	 * upcount.substring(0, upcount.length - 3); if (otherNumbers != '')
	 * lastThree = ',' + lastThree; var res = otherNumbers.replace(
	 * /\B(?=(\d{2})+(?!\d))/g, ",") + lastThree; // alert(res)
	 * $('#currentactiontaken').text(res); });
	 * 
	 * });
	 */
	/*
	 * $(function() { // alert('ok') var l = window.location; var base_url =
	 * l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1]; var
	 * serviceUrl = base_url + "/dashboardsiem/eventdatailslist"; // serviceUrl =
	 * "getEventData11"; // alert(serviceUrl) $.ajax({ type : 'POST', url :
	 * serviceUrl, dataType : 'json', // data : "ip=" + "all"
	 * }).done(function(data) {
	 * 
	 * var a = $("#EventAllDetails").DataTable({
	 * 
	 * "paging" : false, "ordering" : false, "info" : false, "searching" :
	 * false, data : data,
	 * 
	 * }); // a.buttons().container().appendTo("#dataTable1_wrapper //
	 * .col-md-6:eq(0)") }); });
	 */
	/*
	 * $(function() { // alert('ok') var l = window.location; var base_url =
	 * l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1]; var
	 * serviceUrl = base_url + "/dashboardsiem/eventdatailslist1"; // serviceUrl =
	 * "getEventData11"; // alert(serviceUrl) $.ajax({ type : 'POST', url :
	 * serviceUrl, dataType : 'json', // data : "ip=" + "all"
	 * }).done(function(data) { // alert(data) var a =
	 * $("#EventAllDetails1").DataTable({
	 * 
	 * "paging" : false, "ordering" : false, "info" : false, "searching" :
	 * false, data : data,
	 * 
	 * }); // a.buttons().container().appendTo("#dataTable1_wrapper //
	 * .col-md-6:eq(0)") }); });
	 */
	/*
	 * $(function() { // alert('ok') var l = window.location; var base_url =
	 * l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1]; var
	 * serviceUrl = base_url + "/dashboardsiem/eventdatailslistsource"; //
	 * serviceUrl = "getEventData11"; // alert(serviceUrl) $ .ajax({ type :
	 * 'POST', url : serviceUrl, dataType : 'json', // data : "ip=" + "all" })
	 * .done( function(data) { // alert(JSON.stringify(data)) var a =
	 * $("#EventAllDetailssource") .DataTable( { columns : [ { className :
	 * 'f32', // used // by // world-flags-sprite // library data : 'country',
	 * render : function( data, type) { // alert(data) if (type === 'display') { //
	 * alert(data.toLowerCase()) var country = data .toLowerCase(); //
	 * alert(data)
	 * 
	 * if (data !== 'NA') { return '<span class="flag ' + data + '"></span> '; }
	 * else { return '<span class=""></span> '; } }
	 * 
	 * return data; } }, { data : 'ip' }, { data : 'threat' }, { data : 'count' }, ],
	 * "paging" : false, "ordering" : false, "info" : false, "searching" :
	 * false, data : data,
	 * 
	 * }); // a.buttons().container().appendTo("#dataTable1_wrapper //
	 * .col-md-6:eq(0)") }); });
	 */
	/*
	 * if ($("#doughnutChart").length) {
	 * 
	 * var doughnutChartCanvas = $("#doughnutChart").get(0).getContext("2d");
	 * var l = window.location; var base_url = l.protocol + "//" + l.host + "/" +
	 * l.pathname.split('/')[1]; var serviceUrl = base_url +
	 * "/dashboardsiem/dashboardsiemdevice112"; $.ajax({ type : 'POST', url :
	 * serviceUrl, dataType : 'json', data : "ip=" + "all"
	 * 
	 * }).done( function(data) { // alert(data) // $('#chartloading').hide(); //
	 * var total_IpAddress = data[0]['total_IpAddress']; var emergancy =
	 * data[0]['emergancy']; var name0 = data[0]['name'];
	 * 
	 * var color0 = data[0]['color']; var alerts = data[1]['alerts']; var name1 =
	 * data[1]['name1']; // alert(name1) var color1 = data[1]['color1']; var
	 * critical = data[2]['critical']; // alert(critical) var name2 =
	 * data[2]['name2']; // alert(name2) var color2 = data[2]['color2']; var
	 * error = data[3]['error']; // alert(error) var name3 = data[3]['name3']; //
	 * alert(name1) var color3 = data[3]['color3']; var warning =
	 * data[4]['warning']; // alert(warning) var name4 = data[4]['name4']; //
	 * alert(name1) var color4 = data[4]['color4']; var notice =
	 * data[5]['notice']; // alert(notice) var name5 = data[5]['name5']; //
	 * alert(name1) var color5 = data[5]['color5']; var information =
	 * data[6]['information']; // alert(information) var name6 =
	 * data[6]['name6']; // alert(name1) var color6 = data[6]['color6']; var
	 * debug = data[7]['debug']; // alert(debug) var name7 = data[7]['name7']; //
	 * alert(name7) var color7 = data[7]['color7']; var text1; var all = new
	 * Array(); var name = new Array(); var color = new Array();
	 * 
	 * all = [ emergancy, alerts, critical, error, warning, notice, information,
	 * debug ]; name = [ name0, name1, name2, name3, name4, name5, name6, name7 ];
	 * name1 = [ name0 + '(' + emergancy + ')', name1 + '(' + alerts + ')',
	 * name2 + '(' + critical + ')', name3 + '(' + error + ')', name4 + '(' +
	 * warning + ')', name5 + '(' + notice + ')', name6 + '(' + information +
	 * ')', name7 + '(' + debug + ')' ];
	 * 
	 * color = [ color0, color1, color2, color3, color4, color5, color6, color7 ]; //
	 * alert(all) // alert(name) var doughnutPieData = { datasets : [ { data :
	 * all, backgroundColor : color, borderColor : color, } ], // These labels
	 * appear in the legend and in the tooltips // when hovering different arcs
	 * labels : name1, // legendText:name1 }; var doughnutChart = new
	 * Chart(doughnutChartCanvas, { type : 'doughnut', data : doughnutPieData,
	 * options : doughnutPieOptions1 });
	 * 
	 * if (doughnutChart.data.datasets[0].data[0] === undefined || (emergancy
	 * === '0' && alerts === '0' && critical === '0' && error === '0' && warning
	 * === '0' && notice === '0' && information === '0' && debug === '0')) { new
	 * Chart(document.getElementById('doughnutChart'), { type : 'pie', data : {
	 * 
	 * datasets : [ { backgroundColor : [ 'rgba(255,255,255,0)', // #4765a0. ],
	 * borderColor : [ 'rgba(255,255,255,255)', ],
	 * 
	 * data : [ 1 ] } ] }, options : { plugins : { labels : false }, title : {
	 * display : false, text : 'NO Data Available', fontSize : 18, fontColor :
	 * "white", }, } }); }
	 * 
	 * }); }
	 */

	// var doughnutPieOptions1 = {
	// responsive : true,
	//
	// plugins : {
	// labels : {
	// render : 'percentage',
	// fontColor : 'white',
	// precision : 0,
	// fontSize : 12,
	//
	// fontStyle : 'normal',
	// }
	// },
	//
	// legend : {
	//
	// display : true,
	// position : "bottom",
	// labels : {
	// fontColor : "white",
	// fontSize : 12,
	// usePointStyle : true,
	// boxWidth : 6,
	//
	// },
	// },
	//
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
	// // disable displaying the color box;
	// // tooltip.displayColors = false;
	// },
	//
	// },
	//
	// onHover : function(event, elements) {
	// $("#doughnutChart").css("cursor",
	// elements[0] ? "pointer" : "default");
	// }
	//
	// };
}

function functionforspanval() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboardsiem/dashboardsiemdevice";
	$.ajax({
		url : serviceUrl,
		type : 'post',
		dataType : 'json',
		data : "ip=" + "all",
	}).done(
			function(data) {

				var upcount = data[0];
				upcount = upcount.toString();
				var lastThree = upcount.substring(upcount.length - 3);
				var otherNumbers = upcount.substring(0, upcount.length - 3);
				if (otherNumbers != '')
					lastThree = ',' + lastThree;
				var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",")
						+ lastThree;
				// alert(res)
				$('#HostCountSpan').text(res);
				$('#headerspinner4').hide();
			});

}

function eventDetails11(user) { // alert(user)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/dashboardsiem/offensesSummary/" + user;
}

function eventDetails12(user) { // alert(user)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/dashboardsiem/eventlisting_ipdata/" + user;
}

function eventDetailssource(user) { // alert(user)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/dashboardsiem/sourcelisting_ip/" + user;
}

function destinationipiechart2(user) { // alert(user)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/dashboardsiem/destlisting_ip/" + user;
}

/*
 * $(function() { var l = window.location; var base_url = l.protocol + "//" +
 * l.host + "/" + l.pathname.split('/')[1]; var serviceUrl = base_url +
 * "/geographicaldashboard/geographicaldashboardbarchart"; $ .ajax({ type :
 * 'POST', url : serviceUrl, dataType : 'json', data : "ip=" + "all", }) .done(
 * function(data) { // alert(JSON.stringify(data)); var date_1 = data[0].Date1;
 * var date_2 = data[1].Date1; var date_3 = data[2].Date1; var date_4 =
 * data[3].Date1; var date_5 = data[4].Date1; var date_6 = data[5].Date1; var
 * date_7 = data[6].Date1; var date_8 = data[7].Date1; var date_9 =
 * data[8].Date1; var date_10 = data[9].Date1; var date_11 = data[10].Date1; var
 * date_12 = data[11].Date1; var date_13 = data[12].Date1; var date_14 =
 * data[13].Date1; var date_15 = data[14].Date1; var date_16 = data[15].Date1;
 * var date_17 = data[16].Date1; var date_18 = data[17].Date1; var date_19 =
 * data[18].Date1; var date_20 = data[19].Date1; var date_21 = data[20].Date1;
 * var date_22 = data[21].Date1; var date_23 = data[22].Date1; var date_24 =
 * data[23].Date1;
 * 
 * var eventcount1 = data[0].Count; var eventcount2 = data[1].Count; var
 * eventcount3 = data[2].Count; var eventcount4 = data[3].Count; var eventcount5 =
 * data[4].Count; var eventcount6 = data[5].Count; var eventcount7 =
 * data[6].Count; var eventcount8 = data[7].Count; var eventcount9 =
 * data[8].Count; var eventcount10 = data[9].Count; var eventcount11 =
 * data[10].Count; var eventcount12 = data[11].Count; var eventcount13 =
 * data[12].Count; var eventcount14 = data[13].Count; var eventcount15 =
 * data[14].Count; var eventcount16 = data[15].Count; var eventcount17 =
 * data[16].Count; var eventcount18 = data[17].Count; var eventcount19 =
 * data[18].Count; var eventcount20 = data[19].Count; var eventcount21 =
 * data[20].Count; var eventcount22 = data[21].Count; var eventcount23 =
 * data[22].Count; var eventcount24 = data[23].Count; // alert(eventcount1);
 * 
 * var bardata = {
 * 
 * labels : [ date_1, date_2, date_3, date_4, date_5, date_6, date_7, date_8,
 * date_9, date_10, date_11, date_12, date_13, date_14, date_15, date_16,
 * date_17, date_18, date_19, date_20, date_21, date_22, date_23, date_24 ],
 * datasets : [ { label : 'Total Events', data : [ eventcount1, eventcount2,
 * eventcount3, eventcount4, eventcount5, eventcount6, eventcount7, eventcount8,
 * eventcount9, eventcount10, eventcount11, eventcount12, eventcount13,
 * eventcount14, eventcount15, eventcount16, eventcount17, eventcount18,
 * eventcount19, eventcount20, eventcount21, eventcount22, eventcount23,
 * eventcount24 ], backgroundColor : [ // test 'rgba(214, 213, 168, 0.9)',
 * 
 * 'rgba(220, 38, 127, 255)', 'rgba( 112, 204, 220, 255)', 'rgba(149, 209,
 * 60,255)', 'rgba(60,109,240,255)', 'rgba(18, 163, 180, 255)', 'rgba(47, 75,
 * 124, 255)', 'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)', 'rgba(0,
 * 65, 68, 255)', 'rgba(249, 93, 106, 255)', ], borderColor : [ 'rgba(220, 38,
 * 127, 0.5)', 'rgba( 112, 204, 220, 0.5)',
 * 
 * 'rgba(149, 209, 60,0.5)', 'rgba(60,109,240,0.5)', 'rgba(18, 163, 180, 0.5)',
 * 'rgba(47, 75, 124, 0.5)', 'rgba(137, 162, 246, 0.5)', 'rgba(55, 157, 60,
 * 0.5)', 'rgba(0, 65, 68, 0.5)', 'rgba(249, 93, 106, 0.5)', ], borderWidth : 1,
 * fill : false } ] };
 * 
 * if ($("#datehourChart").length) { var ctx =
 * document.getElementById("datehourChart"); // ctx.height = 150; var
 * barChartCanvas = $("#datehourChart").get(0) .getContext("2d"); // This will
 * get the first returned node in the // jQuery // collection. var barChart =
 * new Chart( barChartCanvas, { type : 'bar', data : bardata,
 * 
 * options : { indexAxis : 'y', plugins : { labels : false }, // responsive:
 * true, // maintainAspectRatio: false, scales : { yAxes : [ { ticks : {
 * beginAtZero : true }, gridLines : { color : "rgba(204, 204, 204,0.1)" } } ],
 * xAxes : [ { gridLines : { color : "rgba(204, 204, 204,0.1)" } } ] }, legend : {
 * display : false }, elements : { point : { radius : 0 } }, onHover :
 * function(event, elements) { $("#datehourChart").css( "cursor", elements[0] ?
 * "pointer" : "default"); }, onClick : function(c, i) { e = i[0]; //
 * console.log(e._index) var x_value = this.data.labels[e._index]; var y_value =
 * this.data.datasets[0].data[e._index]; // console.log(x_value); //
 * console.log(y_value); // alert(x_value) // alert(y_value)
 * getAllEventListing(x_value, "Hr"); } }, }); }
 * 
 * }); }); /* $(function() { if ($("#pieChartdevicetype").length) { var
 * pieChartdevicetypeCanvas = $("#pieChartdevicetype").get(0) .getContext("2d");
 * var l = window.location; var base_url = l.protocol + "//" + l.host + "/" +
 * l.pathname.split('/')[1]; var serviceUrl = base_url +
 * "/devicetypedashboard/devicetypechartdashboard"; // alert('okj') $ .ajax({
 * type : 'POST', url : serviceUrl, dataType : 'json', data : 'ip=' }) .done(
 * function(data) { // alert(data) var src_ipdada = data[0]['srcip'];
 * 
 * var myJSON = JSON.stringify(src_ipdada); // alert( myJSON) var i; var text1;
 * var all1 = new Array(); var name1 = new Array(); for (i = 0; i <
 * src_ipdada.length; i++) { // text1 = dest_portdata[i]['y'] ;
 * 
 * all1[i] = src_ipdada[i]['y']; name1[i] = src_ipdada[i]['name'] + '(' +
 * src_ipdada[i]['y'] + ')' }
 * 
 * var doughnutPieDatadevicetype = { datasets : [ { data : all1, backgroundColor : [
 * 'rgba(255, 99, 132, 0.5)', 'rgba(75, 192, 192, 0.5)', 'rgba(54, 162, 235,
 * 0.5)', 'rgba(255, 206, 86, 0.5)', 'rgba(153, 102, 255, 0.5)', 'rgba(255, 159,
 * 64, 0.5)', 'rgba(55, 157, 60, 0.5)', 'rgba(252, 195, 45, 0.5)', 'rgba(205,
 * 217, 44, 0.5)', 'rgba(155, 160, 34, 0.5)', 'rgba(135, 130, 32, 0.5)' ],
 * borderColor : [ 'rgba(255, 99, 132, 0.5)', 'rgba(75, 192, 192, 0.5)',
 * 'rgba(54, 162, 235, 0.5)', 'rgba(255, 206, 86, 0.5)', 'rgba(153, 102, 255,
 * 0.5)', 'rgba(255, 159, 64, 0.5)', 'rgba(55, 157, 60, 0.5)', 'rgba(252, 195,
 * 45, 0.5)', 'rgba(205, 217, 44, 0.5)', 'rgba(155, 160, 34, 0.5)', 'rgba(135,
 * 130, 32, 0.5)' ], } ], // These labels appear in the legend and in the //
 * tooltips when hovering different arcs labels : name1 }; var
 * pieChartdevicetype = new Chart( pieChartdevicetypeCanvas, { type :
 * 'doughnut', data : doughnutPieDatadevicetype, options : { cutout : '80%',
 * radius : '90%', aspectRatio : 2, responsive : false, maintainAspectRatio :
 * false, animation : { animateScale : true, animateRotate : true, },
 * 
 * legend : { display : true, position : "right", labels : { fontColor :
 * "white", fontSize : 12, usePointStyle : true, boxWidth : 6, }, onClick :
 * function(event, legendItem) { // alert('ok') // alert(e)
 * 
 * var myJSON = JSON .stringify(legendItem); // alert(myJSON) var s =
 * legendItem['text']; var s2 = s.indexOf("("); var res = s .substring(0, s2); //
 * alert(res) onclickInfo("typecount", s); }, }, title : { display : false,
 * position : "top", // text: "Top Destination Port", fontSize : 23, fontColor :
 * "white" }, tooltips : { custom : function(tooltip) { if (!tooltip) return; }, },
 * 
 * onHover : function(event, elements) { $("#pieChartdevicetypeevent") .css(
 * "cursor", elements[0] ? "pointer" : "default"); }, onClick : function(e) {
 * var activePoints = pieChartdevicetype .getElementsAtEvent(e); if
 * (activePoints[0]) { var chartData = activePoints[0]['_chart'].config.data;
 * var idx = activePoints[0]['_index'];
 * 
 * var label = chartData.labels[idx]; var value =
 * chartData.datasets[0].data[idx];
 * 
 * var url = "http://example.com/?label=" + label + "&value=" + value; //
 * console.log(url); // alert(url); onclickInfo("typecount", label); } } }, });
 * 
 * }); } });
 */

function ConvertToTable(jData) {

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

	$('#legendTablehost').append($table);
	legendTablehostunique(jData);

}

function legendTablehostunique(jData) {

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

	$('#legendTablehostunique').append($table);
}

$(function() {
	var legendData;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboardsiem/HostPieChart";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json'
	}).done(function(impacthostdata) {
		if (JSON.stringify(impacthostdata) == "[]") {

			$('#toptargetscardbody').hide();
			$('#topthreatscardbody01').show();
			var pieChartevent01 = 'No Data Available Yet';
			$('#pieChartevent01').text(pieChartevent01);
			$('#headerspinner7').hide();
		} else {
			logsource(impacthostdata);

		}
	});
});

function ConvertToTableEvent(jData) {
	// alert(JSON.stringify(jData));

	/*
	 * var jData1 = { "data" : [ { "onclick" : "<a
	 * onclick='eventDetails11(\"Application\");' style=\"\r\n cursor:
	 * pointer;\r\n\">Web JSP Request via URL</a>", "name" : "Web JSP Request
	 * via URL", "y" : 18600 }, { "onclick" : "<a
	 * onclick='eventDetails11(\"System\");' style=\"\r\n cursor:
	 * pointer;\r\n\">AWS CreateLoginProfile</a>", "name" : "AWS
	 * CreateLoginProfile", "y" : 15800 }, { "onclick" : "<a
	 * onclick='eventDetails11(\"Authentication\");' style=\"\r\n cursor:
	 * pointer;\r\n\">Clop Common Exec Parameter</a>", "name" : "Clop Common
	 * Exec Parameter", "y" : 15752 }, { "onclick" : "<a
	 * onclick='eventDetails11(\"Audit\");' style=\"\r\n cursor:
	 * pointer;\r\n\">Common Ransomware Extensions</a>", "name" : "Common
	 * Ransomware Extensions", "y" : 14756 }, { "onclick" : "<a
	 * onclick='eventDetails11(\"Denial of Service(Dos)\");' style=\"\r\n
	 * cursor: pointer;\r\n\">Common Ransomware Notes</a>", "name" : "Common
	 * Ransomware Notes", "y" : 14156 }, { "onclick" : "<a
	 * onclick='eventDetails11(\"Access\");' style=\"\r\n cursor:
	 * pointer;\r\n\">Icacls Deny Command</a>", "name" : "Icacls Deny Command",
	 * "y" : 13158 }, { "onclick" : "<a onclick='eventDetails11(\"Data
	 * Theft\");' style=\"\r\n cursor: pointer;\r\n\">Living Off The Land</a>",
	 * "name" : "Living Off The Land", "y" : 12567 }, { "onclick" : "<a
	 * onclick='eventDetails11(\"Hunt:PSEXEC usage\");' style=\"\r\n cursor:
	 * pointer;\r\n\">Mailsniper Invoke functions</a>", "name" : "Mailsniper
	 * Invoke functions", "y" : 10568 }, { "onclick" : "<a
	 * onclick='eventDetails11(\"Improper Usage\");' style=\"\r\n cursor:
	 * pointer;\r\n\">Ntdsutil Export NTDS</a>", "name" : "Ntdsutil Export
	 * NTDS", "y" : 6054 }, { "onclick" : "<a
	 * onclick='eventDetails11(\"Improper Usage\");' style=\"\r\n cursor:
	 * pointer;\r\n\">Short Lived Scheduled Task</a>", "name" : "Short Lived
	 * Scheduled Task", "y" : 5632 } ] }
	 */
	// alert(JSON.stringify(jData1.data));
	// var arrJSON = typeof jData1.data != 'object' ? JSON.parse(jData1.data):
	// jData1.data;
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
	// alert(JSON.stringify(jData));

	/*
	 * var jData1 = { "data" : [ { "onclick" : "<a
	 * onclick='eventDetails11(\"Application\");' style=\"\r\n cursor:
	 * pointer;\r\n\">Web JSP Request via URL</a>", "name" : "Web JSP Request
	 * via URL", "y" : 186 }, { "onclick" : "<a
	 * onclick='eventDetails11(\"System\");' style=\"\r\n cursor:
	 * pointer;\r\n\">AWS CreateLoginProfile</a>", "name" : "AWS
	 * CreateLoginProfile", "y" : 158 }, { "onclick" : "<a
	 * onclick='eventDetails11(\"Authentication\");' style=\"\r\n cursor:
	 * pointer;\r\n\">Clop Common Exec Parameter</a>", "name" : "Clop Common
	 * Exec Parameter", "y" : 157 }, { "onclick" : "<a
	 * onclick='eventDetails11(\"Audit\");' style=\"\r\n cursor:
	 * pointer;\r\n\">Common Ransomware Extensions</a>", "name" : "Common
	 * Ransomware Extensions", "y" : 147 }, { "onclick" : "<a
	 * onclick='eventDetails11(\"Denial of Service(Dos)\");' style=\"\r\n
	 * cursor: pointer;\r\n\">Common Ransomware Notes</a>", "name" : "Common
	 * Ransomware Notes", "y" : 141 }, { "onclick" : "<a
	 * onclick='eventDetails11(\"Access\");' style=\"\r\n cursor:
	 * pointer;\r\n\">Icacls Deny Command</a>", "name" : "Icacls Deny Command",
	 * "y" : 131 }, { "onclick" : "<a onclick='eventDetails11(\"Data Theft\");'
	 * style=\"\r\n cursor: pointer;\r\n\">Living Off The Land</a>", "name" :
	 * "Living Off The Land", "y" : 125 }, { "onclick" : "<a
	 * onclick='eventDetails11(\"Hunt:PSEXEC usage\");' style=\"\r\n cursor:
	 * pointer;\r\n\">Mailsniper Invoke functions</a>", "name" : "Mailsniper
	 * Invoke functions", "y" : 105 }, { "onclick" : "<a
	 * onclick='eventDetails11(\"Improper Usage\");' style=\"\r\n cursor:
	 * pointer;\r\n\">Ntdsutil Export NTDS</a>", "name" : "Ntdsutil Export
	 * NTDS", "y" : 605 }, { "onclick" : "<a onclick='eventDetails11(\"Improper
	 * Usage\");' style=\"\r\n cursor: pointer;\r\n\">Short Lived Scheduled Task</a>",
	 * "name" : "Short Lived Scheduled Task", "y" : 563 } ] }
	 */
	// alert(JSON.stringify(jData1.data));
	// var arrJSON = typeof jData1.data != 'object' ? JSON.parse(jData1.data):
	// jData1.data;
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

$(function() {
	var legendData;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboardsiem/EventPieChart";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json'
	// data : 'ip='
	}).done(function(eventdata) {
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
	// console.log($table);

	$('#legendsourceTable').append($table);

	legendsourceTableunique(jData);
}
function legendsourceTableunique(jData) {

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
$(function() {
	var legendData;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboardsiem/SourceIpPieChart";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json'
	}).done(function(sourcedata) {

		if (JSON.stringify(sourcedata) == "[]") {

			$('#topSourcescardbody').hide();
			$('#topthreatscardbody02').show();
			var pieChartevent02 = 'No Data Available Yet';
			$('#pieChartevent02').text(pieChartevent02);
			$('#headerspinner8').hide();
		} else {
			pieChartsource(sourcedata);

		}

	});
});
$(function() {
	var legendDestination;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboardsiem/DestinationIpPieChart";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json'
	}).done(function(destinationdata) {

		if (JSON.stringify(destinationdata) == "[]") {

			$('#topDestinationbody').hide();
			$('#topDestinationbody04').show();
			var pieChartDestination04 = 'No Data Available Yet';
			$('#pieChartDestination04').text(pieChartDestination04);
			$('#headerspinner9').hide();
		} else {
			Top10DestinationIP(destinationdata);

		}

	});
});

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

function TopUserBarChart() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/report/reportareachart";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "ip=" + "all",
	}).done(
			function(data) {
				console.log("shahid"+data)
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

				if ($("#areaChart2").length) {
					var multiAreaCanvas = $("#areaChart2").get(0).getContext(
							"2d");
					var multiAreaChart = new Chart(multiAreaCanvas, {
						type : 'line',
						data : multiAreaData,
						options : multiAreaOptions
					});
				}
				$('#headerspinner5').hide();
			});

}
function spanvalue2() {
	// alert("in spanvalue")

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboardsiem/eventcount";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json'
	}).done(function(eventcount1) {

	
		

		// alert(eventcount1[0][0][0]);
		// alert(eventcount1[0][0][1]);

		// alert(eventcount1[1][0]);//20 =>d

		var a = eventcount1[0][0][0];// 51
		var b = eventcount1[0][0][1];// 19
		var c = eventcount1[0][0][2];// 613

		var d = eventcount1[1][0]; // 123

		/*
		 * alert(a); alert(b); alert(c);
		 */
		// alert(d);
		// spanvalue(a, b, c, d);
	});
	/*
	 * function spanid() {
	 * 
	 * $('#cases').text(cases2); }
	 */
 totaltargetspanval();
}
//function spanvalue4() {
//	// alert("in spanvalue")
//
//	var l = window.location;
//	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//	var serviceUrl = base_url + "/dashboardsiem/eventcount4";
//
//	$.ajax({
//		type : 'POST',
//		url : serviceUrl,
//		dataType : 'json'
//	}).done(function(eventcount1) {
//
//		//alert(JSON.stringify(eventcount1))
//		// console.log(JSON.stringify(eventcount1))
//
//		// alert(eventcount1[0][0][0]);
//		// alert(eventcount1[0][0][1]);
//
//		// alert(eventcount1[1][0]);//20 =>d
//
////		var a = eventcount1[0][0][0];// 51
////		var b = eventcount1[0][0][1];// 19
////		var c = eventcount1[0][0][2];// 613
//
//		var d = eventcount1[0][0]; // 123
//
//		/*
//		 * alert(a); alert(b); alert(c);
//		 */
//
//		// alert(d);
//		spanvalue(d);
//
//	});
//	/*
//	 * function spanid() {
//	 * 
//	 * $('#cases').text(cases2); }
//	 */
//	totaltargetspanval();
//}



	
	function spanvalue4() {
	// alert("in spanvalue")

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboardsiem/eventcount4";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json'
	}).done(function(eventcount1) {
		// console.log("eventcount4 ::"+(JSON.stringify(eventcount1)));
		// var d = eventcount1[0][0]; // 123
		var d = eventcount1[0].data;
		// console.log("d::"+d);
		spanvalue(d);

	});

	totaltargetspanval();
}
let nirvana = 0;
let totalaverage01, totalaverage02, totalaverage03, totalaverage04, totalaverage05, totalaverage06, totalaverage07, totalaverage08, totalaverage09, totalaverage10 = 0;
function spanvalue(d) {

	// deemovalueshow();

	var legendData;

	nirvana = nirvana + 1;

	//var preval1 = $('#objectcountspan').text();
	var objectcountspan = d;

	//var objectcountlevelspan1 = objectcountspan - preval1;

//	if (objectcountlevelspan1 > 0) {
//
//		var objectcountlevelspan = '<i class="fa fa-level-up fa-2x" aria-hidden="true" style="color: red;"></i>';
//		var objectcountlevelspan1 = '<span style="color: red;">'
//				+ objectcountlevelspan1 + '</span>';
//
//	} else if (objectcountlevelspan1 <= 0) {
//		var objectcountlevelspan = '<i class="fa fa-level-down fa-2x" aria-hidden="true" style="color: green;"></i>';
//		var objectcountlevelspan1 = '<span style="color: green;">'
//				+ objectcountlevelspan1 + '</span>';
//
//	}

	$('#objectcountspan').text(objectcountspan);
	$('#headerspinner3').hide();

	// document.getElementById("objectcountlevelspan").innerHTML =
	// objectcountlevelspan;
	// document.getElementById("objectcountlevelspan1").innerHTML =
	// objectcountlevelspan1;
//	$('#objectcountlevelspan').show();
//	$('#objectcountlevelspan1').show();

	// $('#levelthreatCountspan').show();
	// $('#levelthreatcountspan1').show();

}
/*
 * function geograPHICAL() { var l = window.location; var base_url = l.protocol +
 * "//" + l.host + "/" + l.pathname.split('/')[1]; var serviceUrl = base_url +
 * "/dashboardsiem/dashboardsiemmapping"; $ .ajax({ type : 'POST', url : serviceUrl,
 * dataType : 'json', data : "ip=" + "all" }) .done( function(data) {
 * legendDestination = data; // alert(JSON.stringify(data)) var animatedIcon = '<svg
 * width="40" height="40" viewbox="0 0 40 40"
 * xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" fill="none" r="4"
 * stroke="currentColor" stroke-width="3"><animate attributeName="stroke-width"
 * from="3" to="0" dur="1.5s" begin="0s" repeatCount="indefinite"/> <animate
 * attributeName="r" from="8" to="20" dur="1.5s" begin="0s"
 * repeatCount="indefinite"/><animate attributeName="opacity" from="1" to="0"
 * dur="1.5s" begin="0s" repeatCount="indefinite"/></circle></svg>', values = [
 * "0" ], // locations = [{latLng: [35.45582, 139.68187], name: // 'Diamond
 * Princess'}]; locations = data;
 * 
 * function addAniMarkers(map, locations, values) { var svg =
 * $(animatedIcon)[0], circle = svg.firstChild, mapObj = $(
 * map).vectorMap('get', 'mapObject'), svgRoot = mapObj.canvas.node, g =
 * document .createElementNS( 'http://www.w3.org/2000/svg', 'g');
 * mapObj.aniMarkers = []; for (var i = 0, l = locations.length; i < l; i++) {
 * var marker = locations[i], clone = circle .cloneNode(true);
 * mapObj.addMarker(i, marker, []); mapObj.aniMarkers.push(clone);
 * g.appendChild(clone); } svgRoot.appendChild(g);
 * mapObj.series.markers[0].setValues(values);
 * 
 * $(mapObj.container).trigger("viewportChange"); }
 * 
 * function repositionAniMarkers(map) { var mapObj = $(map).vectorMap('get',
 * 'mapObject'), markers = mapObj.markers, aniMarkers = mapObj.aniMarkers; for (
 * var i in markers) { var point = mapObj .getMarkerPosition(markers[i].config),
 * el = markers[i].element, cx = el.shape.node .getAttribute("cx"), cy =
 * el.shape.node .getAttribute("cy"), clone = aniMarkers[i];
 * clone.setAttribute("cx", cx); clone.setAttribute("cy", cy); } }
 * 
 * $("#audience-map").vectorMap({ map : "world_mill_en", backgroundColor :
 * "transparent", zoomOnScroll : true, regionStyle : { initial : { fill :
 * "lightgrey" } }, // markerStyle: {initial: {fill: '#F8E23B', stroke: //
 * '#383f47'}}, markerStyle : { initial : { fill : '#FF0000' }, selected : {
 * fill : '#CA0020' } }, markers : [], labels : { markers : { render :
 * function(index) { return data[index].name; }, } }, series : { markers : [ {
 * attribute : 'fill', scale : { '0' : '#ff0000' }, values : [], } ] },
 * 
 * markerLabelStyle : { initial : { // Add CSS properties here fill : '#e45826',
 * 'font-family' : 'Verdana', 'font-size' : '10', 'font-weight' : 'bold', cursor :
 * 'default', } }, onViewportChange : function(event, scaleFactor) {
 * repositionAniMarkers("#audience-map"); } });
 * 
 * addAniMarkers("#audience-map", locations, values);
 * ConvertToTableDestinationIP69(legendDestination); }) }
 */
/*---*/

function ConvertToTableDestinationIP69(jData) {
	// alert(JSON.stringify(jData));
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "name1") {
			index = "Regions";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "Count") {
			index = "Count";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "latLng") {
		}
		if (index === "name") {
		}

	}
	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {

		var $tableTr = $('<tr class="customeTable"/>');
		for ( var index in arrJSON[i]) {

			if (index === "latLng" || index === "name") {
			} else {
				$tableTr.append($('<td class="customeTable"/>').html(
						arrJSON[i][index]));
			}

		}
		$table.append($tableTr);

	}

	$('#map').append($table);
}
/*---*/

function showpiechart() {

	$('#toptargetscardbody').show();
	$('#toptargetscardbody2').hide();
	$('#toptargetscardfooter').show();

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa fa-pie-chart" aria-hidden="true"></i></span></a>';

	document.getElementById("buttonchart").innerHTML = html;
}

function showtableinfo() {

	$('#toptargetscardbody').hide();
	$('#toptargetscardbody2').show();
	$('#toptargetscardfooter').hide();

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa  fa-table" aria-hidden="true"></i></span></a>';

	document.getElementById("buttonchart").innerHTML = html;
}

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
function randomIntFromInterval(min, max) {
	return Math.floor(Math.random() * (max - min + 1) + min)
}
/*
 * function linegraph() { var l = window.location; var base_url = l.protocol +
 * "//" + l.host + "/" + l.pathname.split('/')[1]; window.location.href =
 * base_url + "/geographicaldashboard/geographicaldashboardhome"; }
 */
var prevalfordashboardevent = 0;
function averagecount() {

	$(function() {
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboardsiem/dashboardsiemevent";
		$.ajax({
			url : serviceUrl,
			type : 'post',
			dataType : 'json',
			data : "ip=" + "all",
		}).done(
				function(data) {
					
					
					
					
					// /*
		//alert("datattata for average count :: " +JSON.stringify(data));
					// */
					// // alert(data[0])
					// // alert(data[1])
					// var a = data[0];
					// var prevalaverage = 0;
					//
					// if (a > prevalfordashboardevent) {
					//
					// prevalfordashboardevent = a - prevalfordashboardevent;
					//
					// prevalfordashboardevent = Math
					// .round(prevalfordashboardevent);
					//
					// if (prevalfordashboardevent > 9
					// || prevalfordashboardevent == 0) {
					//
					// prevalaverage = Math
					// .round(prevalfordashboardevent / 18);
					//
					// } else {
					// prevalaverage = 1;
					// }
					//
					// } else {
					//
					// prevalfordashboardevent = prevalfordashboardevent - a;
					// prevalfordashboardevent = Math
					// .round(prevalfordashboardevent);
					//
					// prevalaverage = Math
					// .round(prevalfordashboardevent / 18);
					// if (prevalfordashboardevent > 9
					// || prevalfordashboardevent == 0) {
					//
					// prevalaverage = Math
					// .round(prevalfordashboardevent / 18);
					//
					// } else {
					// prevalaverage = 1;
					// }
					//
					// }
					//
					// spanaverage(prevalaverage, a);
					//
					var a = Math.round(data[1]);
					var a1 = Math.abs(a);  //convert to +ve
					
					var res1 = a1 + "/sec";
					// alert(a)
					// alert(res1)
					var d = data[0];
					// $("#ip_addresshidden1").val(d);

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

					if (res1 === "") {
						$('#sourceCountSpan').text("0");
					} else {
					
						$('#sourceCountSpan').text(res1);
					}
					$('#headerspinner').hide();
					if (res === "") {
						$('#ThreatCountSpan').text("0/sec");
					} else {
						
						$('#ThreatCountSpan').text(res);
					}
					$('#headerspinner2').hide();
				});

	});

}

var prevalspanaverage = 0;

function spanaverage(a, b) {

	var res1 = a + "/sec";

	var preval = $('#sourceCountSpan').text();

	var levelsourcecountspan1 = a - prevalspanaverage;

	if (levelsourcecountspan1 > 0) {

		var levelsourceCountspan = '<i class="fa fa-level-up fa-2x" aria-hidden="true" style="color: red;"></i>';
		var levelsourcecountspan1 = '<span style="color: red;">'
				+ levelsourcecountspan1 + '</span>';

		prevalspanaverage = a;
		prevalfordashboardevent = b;

	} else if (levelsourcecountspan1 <= 0) {
		var levelsourceCountspan = '<i class="fa fa-level-down fa-2x" aria-hidden="true" style="color: green;"></i>';
		var levelsourcecountspan1 = '<span style="color: green;">'
				+ levelsourcecountspan1 + '</span>';

		prevalspanaverage = a;
		prevalfordashboardevent = b;

	}

	let x = randomIntFromInterval(850, 1001);
	let z = Math.round(x);

	var res2 = z + "/sec";

	$('#sourceCountSpan').text(res1);

	// document.getElementById("levelsourceCountspan").innerHTML =
	// levelsourceCountspan;

	// document.getElementById("levelsourcecountspan1").innerHTML =
	// levelsourcecountspan1;
	// $('#levelsourceCountspan').show();
	// $('#levelsourcecountspan1').show();
	

}

function dashboardparameter() {

	$('#dashboardparamdiv').show();
	$('#helptosetdashboarddiv').hide();

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboardsiem/getdashboardparameter";
	$
			.ajax({
				url : serviceUrl,
				type : 'post',
				dataType : 'json',
			})
			.done(
					function(data) {

						var html = "";

						if (data[0].hours == "0" && data[0].month == "0"
								&& data[0].days == "0") {

							$('#dashboardparamdiv').hide();
							$('#helptosetdashboarddiv').show();
						} else {

							$('#dashboardparamdiv').show();
							$('#helptosetdashboarddiv').hide();

							var days = "";
							var hours = "";
							var months = "";

							html += "&nbsp;";

							if (data[0].hours != "0") {
								
								if(data[0].hours == "1"){
									hours = data[0].hours + " hour ";
								}
								else{
									hours = data[0].hours + " hours ";
								}
								
							}
							if (data[0].month != "0") {
								
								if(data[0].month == "1"){
									months = data[0].month + " month ";
								}
								else{
									months = data[0].month + " months ";
								}

							}
							if (data[0].days != "0") {
								if(data[0].days == "1"){
									days = data[0].days + " day ";
								}
								else{

								days = data[0].days + " days ";
							}
							}
							if (months != "") {

								html += months;
							}

							if (days != "") {

								html += days;
							}
							if (hours != "") {

								html += hours;
							}

							// html += " ago";

							document
									.getElementById("dashboardparametersvalues").innerHTML = html;
						}
					})
}

function adminsetdashboardonclick() {

	window.location.href = "/SecureIT-SIEM/admin/adminsetdashboard";
}

function deemovalueshow() {

	var midiumspan = "<span style='font-weight: bold; font-size: 37px;'>Minimal</span>";
	var midiumcountspan = 135;
	var midiumlevelspan = '<i class="fa fa-level-down fa-2x" aria-hidden="true" style="color: green;"></i>';
	var midiumlevelspan1 = "Decreasing minimally";

	document.getElementById("midiumspan").innerHTML = midiumspan;
	$('#midiumcountspan').text(midiumcountspan);
	document.getElementById("midiumlevelspan").innerHTML = midiumlevelspan;
	$('#midiumlevelspan1').text(midiumlevelspan1);

	var totaluserspan = "Extreme";

	var totalusercountspan = 256;

	var totaluserlevelspan1 = "increasing extremely";

	var totaluserspan = "Extreme";

	var totaluserlevelspan = '<i class="fa fa-level-up fa-2x" aria-hidden="true" style="color: red;"></i>';

	$('#totaluserspan').text(totaluserspan);
	$('#totalusercountspan').text(totalusercountspan);
	document.getElementById("totaluserlevelspan").innerHTML = totaluserlevelspan;
	$('#totaluserlevelspan1').text(totaluserlevelspan1);

}

function totaltargetspanval() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboardsiem/NewSpanValue55";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "ip=" + "all"

	}).done(function(data) {

	
		//spanvalfinaltotaldata(data);

	});

}

function spanvalfinaltotaldata(data) {

	// var preval1 = $('#ThreatCountSpan').text();
	// var ThreatCountSpan = data[0][0];

	// var objectcountthreatlevelspan1 = ThreatCountSpan - preval1;

	// if (objectcountthreatlevelspan1 > 0) {
	//
	// var levelthreatCountspan = '<i class="fa fa-level-up fa-2x"
	// aria-hidden="true" style="color: red;"></i>';
	// var levelthreatcountspan1 = '<span style="color: red;">+'
	// + objectcountthreatlevelspan1 + '</span>';
	//
	// } else if (objectcountthreatlevelspan1 < 0) {
	// var levelthreatCountspan = '<i class="fa fa-level-down fa-2x"
	// aria-hidden="true" style="color: green;"></i>';
	// var levelthreatcountspan1 = '<span style="color: green;">-'
	// + objectcountthreatlevelspan1 + '</span>';
	//
	// } else if (objectcountthreatlevelspan1 == 0) {
	// var levelthreatCountspan = '<i class="fa fa-level-down fa-2x"
	// aria-hidden="true" style="color: green;"></i>';
	// var levelthreatcountspan1 = '<span style="color: green;">'
	// + objectcountthreatlevelspan1 + '</span>';
	//
	// }

	// $('#ThreatCountSpan').text(ThreatCountSpan);
	// $('#headerspinner2').hide();
	// $('#levelthreatCountspan').show();
	// $('#levelthreatcountspan1').show();
	// document.getElementById("levelthreatCountspan").innerHTML =
	// levelthreatCountspan;
	// document.getElementById("levelthreatcountspan1").innerHTML =
	// levelthreatcountspan1;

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
			// text1 = dest_portdata[i]['y'] ;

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
								$("#pieChartevent").css("cursor",
										elements[0] ? "pointer" : "default");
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
											+ label + "&value=" + value;
									// console.log(url);
									// alert(url);
									onclickInfo("impact_host", label);
								}
							}

						}
					},

				});

		ConvertToTableEvent(legendData);

		// var myLegendContainerhost = document
		// .getElementById("legendevent");
		//
		// myLegendContainerhost.innerHTML =
		// pieChartevent
		// .generateLegend();
		// const data = pieChartevent.data;
		//
		// var legendItems = myLegendContainerhost
		// .getElementsByTagName('li');
		//
		// for (var i = 0; i < legendItems.length; i +=
		// 1) {
		// legendItems[i].addEventListener("click",
		// legendClickCallback, false);
		//
		// }
		//
		// function legendClickCallback(event) {
		// event = event || window.event;
		//
		// var target = event.target
		// || event.srcElement;
		//
		// while (target.nodeName !== 'LI') {
		// target = target.parentElement;
		// }
		//
		// var parent = target.parentElement;
		//
		// var chartId = parseInt(parent.classList[0]
		// .split("-")[0], 10);
		//
		// var chart = Chart.instances[chartId];
		//
		// var index = Array.prototype.slice.call(
		// parent.children).indexOf(target);
		//
		//								
		//
		// var meta = pieChartevent.getDatasetMeta(0);
		// // console.log(meta);
		// var item = meta.data[index];
		// console.log(data.labels[index])
		// var label = data.labels[index];
		// onclickInfo("impact_host", label);
		//
		// pieChartevent.update();
		// }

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
function logsource(impacthostdata) {
	var legendData;

	// alert(JSON.stringify(impacthostdata))
	legendData = impacthostdata;
	if ($("#pieCharthost").length) {
		var pieCharthostCanvas6 = $("#pieCharthost").get(0).getContext("2d");
		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		for (i = 0; i < impacthostdata.length; i++) {
			// text1 = dest_portdata[i]['y'] ;

			// all[i] = 10;
			all[i] = impacthostdata[i]['y'];
			name[i] = impacthostdata[i]['name'] + ' (' + impacthostdata[i]['y']
					+ ')'
		}

		// for (i = 0; i < 10; i++) {
		// // text1 = dest_portdata[i]['y'] ;
		//
		// // all[i] = impacthostdata[i]['y'];
		// if(i==0) all[i]= 100;
		// else {
		// all[i]= 1;
		// }
		//								
		// // all[i]= 100;
		//								
		// name[i] = "Vi" ;
		// }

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
		var pieCharthost = new Chart(
				pieCharthostCanvas6,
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
								$("#pieCharthost").css("cursor",
										elements[0] ? "pointer" : "default");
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
											+ label + "&value=" + value;
									// console.log(url);
									// alert(url);
									onclickInfo("impact_host", label);
								}
							}

						}
					},

				});

		ConvertToTable(legendData);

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
		}
	}
	$('#headerspinner7').hide();
}
function pieChartsource(sourcedata) {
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
		// var myLegendContainerhost = document
		// .getElementById("legendsource");
		//
		// myLegendContainerhost.innerHTML = pieChartsource
		// .generateLegend();
		// const data = pieChartsource.data;
		//
		// var legendItems = myLegendContainerhost
		// .getElementsByTagName('li');
		//
		// for (var i = 0; i < legendItems.length; i += 1) {
		// legendItems[i].addEventListener("click",
		// legendClickCallback, false);
		//
		// }
		//
		// function legendClickCallback(event) {
		// event = event || window.event;
		//
		// var target = event.target
		// || event.srcElement;
		//
		// while (target.nodeName !== 'LI') {
		// target = target.parentElement;
		// }
		//
		// var parent = target.parentElement;
		//
		// var chartId = parseInt(parent.classList[0]
		// .split("-")[0], 10);
		//
		// var chart = Chart.instances[chartId];
		//
		// var index = Array.prototype.slice.call(
		// parent.children).indexOf(target);
		//
		//								
		//
		// var meta = pieChartsource.getDatasetMeta(0);
		// // console.log(meta);
		// var item = meta.data[index];
		// console.log(data.labels[index])
		// var label = data.labels[index];
		// onclickInfo("impact_host", label);
		//
		// pieChartsource.update();
		// }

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
	$('#headerspinner8').hide();
}
function Top10DestinationIP(destinationdata) {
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
	$('#headerspinner9').hide();
}
