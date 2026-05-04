var dlistpollingHost = "";

/*
 * $(document) .ready( function() { var l = window.location; var base_url =
 * l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1]; var serviceUrl =
 * base_url + "/dashboard/dashboardmapping"; $ .ajax({ type : 'POST', url :
 * serviceUrl, dataType : 'json', data : "ip=" + "all" }) .done( function(data) { //
 * alert(JSON.stringify(data)) var animatedIcon = '<svg width="40" height="40"
 * viewbox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><circle cx="20"
 * cy="20" fill="none" r="4" stroke="currentColor" stroke-width="3"><animate
 * attributeName="stroke-width" from="3" to="0" dur="1.5s" begin="0s"
 * repeatCount="indefinite"/> <animate attributeName="r" from="8" to="20"
 * dur="1.5s" begin="0s" repeatCount="indefinite"/><animate
 * attributeName="opacity" from="1" to="0" dur="1.5s" begin="0s"
 * repeatCount="indefinite"/></circle></svg>', values = [ "0" ], // locations =
 * [{latLng: [35.45582, // 139.68187], name: 'Diamond // Princess'}]; locations =
 * data;
 * 
 * function addAniMarkers(map, locations, values) { var svg =
 * $(animatedIcon)[0], circle = svg.firstChild, mapObj = $(
 * map).vectorMap('get', 'mapObject'), svgRoot = mapObj.canvas.node, g =
 * document .createElementNS( 'http://www.w3.org/2000/svg', 'g');
 * mapObj.aniMarkers = []; for (var i = 0, l = locations.length; i < l; i++) {
 * var marker = locations[i], clone = circle .cloneNode(true);
 * mapObj.addMarker(i, marker, []); mapObj.aniMarkers.push(clone);
 * g.appendChild(clone); } svgRoot.appendChild(g); mapObj.series.markers[0]
 * .setValues(values);
 * 
 * $(mapObj.container).trigger( "viewportChange"); }
 * 
 * function repositionAniMarkers(map) { var mapObj = $(map).vectorMap( 'get',
 * 'mapObject'), markers = mapObj.markers, aniMarkers = mapObj.aniMarkers; for (
 * var i in markers) { var point = mapObj .getMarkerPosition(markers[i].config),
 * el = markers[i].element, cx = el.shape.node .getAttribute("cx"), cy =
 * el.shape.node .getAttribute("cy"), clone = aniMarkers[i];
 * clone.setAttribute("cx", cx); clone.setAttribute("cy", cy); } }
 * 
 * $("#audience-map") .vectorMap( { map : "world_mill_en", backgroundColor :
 * "transparent", zoomOnScroll : true, regionStyle : { initial : { fill :
 * "lightgrey" } }, // markerStyle: // {initial: {fill: // '#F8E23B', // stroke: //
 * '#383f47'}}, markerStyle : { initial : { fill : '#FF0000' }, selected : {
 * fill : '#CA0020' } }, markers : [], labels : { markers : { render : function(
 * index) { return data[index].name; }, } }, series : { markers : [ { attribute :
 * 'fill', scale : { '0' : '#ff0000' }, values : [], } ] },
 * 
 * markerLabelStyle : { initial : { // Add CSS // properties // here fill :
 * '#e45826', 'font-family' : 'Verdana', 'font-size' : '10', 'font-weight' :
 * 'bold', cursor : 'default', } }, onViewportChange : function( event,
 * scaleFactor) { repositionAniMarkers("#audience-map"); } });
 * 
 * addAniMarkers("#audience-map", locations, values);
 * ConvertToTableDestinationIP69(data); })
 * 
 * });
 */

window.onload = function() {

	// spanvalue();
	// getloginuser();
	severityalertcount();
	load_more_click();
	// perhalfpi2();

	//	
	// newspanvalue();
	// newspanvalue();

	spanvalfinal();
	spanvalueagain();

	// setInterval(function() {
	// newspanvalue();
	// }, 8000);

	var rule = $('#rule').val();
	var ip = $('#ip_add').val();
	// alert($('#rule').val())
	var rule = $('#rule').val();
	var ip = $('#ip_add').val();

	if (ip === "all") {
		// alert('if')
		var html2 = '<Center>Top 20 Error messages </Center>';
	} /*
		 * else { // alert('els')
		 * 
		 * var l = window.location; var base_url = l.protocol + "//" + l.host +
		 * "/" + l.pathname.split('/')[1]; var serviceUrl = base_url +
		 * "/dashboard/ipchartdashboardhrs"; // var serviceUrl =
		 * "BarChartsWindowEventLog"; $.ajax({ type : 'POST', url : serviceUrl,
		 * dataType : 'json', data : "ip=" + ip + "&rule=" + rule, }).done(
		 * function(data) {
		 * 
		 * var date_1 = data[0].Date1; var date_2 = data[1].Date1; var date_3 =
		 * data[2].Date1; var date_4 = data[3].Date1; var date_5 =
		 * data[4].Date1; var date_6 = data[5].Date1; var date_7 =
		 * data[6].Date1; var date_8 = data[7].Date1; var date_9 =
		 * data[8].Date1; var date_10 = data[9].Date1; var date_11 =
		 * data[10].Date1; var date_12 = data[11].Date1; var date_13 =
		 * data[12].Date1; var date_14 = data[13].Date1; var date_15 =
		 * data[14].Date1; var date_16 = data[15].Date1; var date_17 =
		 * data[16].Date1; var date_18 = data[17].Date1; var date_19 =
		 * data[18].Date1; var date_20 = data[19].Date1; var date_21 =
		 * data[20].Date1; var date_22 = data[21].Date1; var date_23 =
		 * data[22].Date1; var date_24 = data[23].Date1;
		 * 
		 * var eventcount1 = data[0].Count; var eventcount2 = data[1].Count; var
		 * eventcount3 = data[2].Count; var eventcount4 = data[3].Count; var
		 * eventcount5 = data[4].Count; var eventcount6 = data[5].Count; var
		 * eventcount7 = data[6].Count; var eventcount8 = data[7].Count; var
		 * eventcount9 = data[8].Count; var eventcount10 = data[9].Count; var
		 * eventcount11 = data[10].Count; var eventcount12 = data[11].Count; var
		 * eventcount13 = data[12].Count; var eventcount14 = data[13].Count; var
		 * eventcount15 = data[14].Count; var eventcount16 = data[15].Count; var
		 * eventcount17 = data[16].Count; var eventcount18 = data[17].Count; var
		 * eventcount19 = data[18].Count; var eventcount20 = data[19].Count; var
		 * eventcount21 = data[20].Count; var eventcount22 = data[21].Count; var
		 * eventcount23 = data[22].Count; var eventcount24 = data[23].Count; //
		 * alert(eventcount1); var multiAreaData = { labels : [ date_1, date_2,
		 * date_3, date_4, date_5, date_6, date_7, date_8, date_9, date_10,
		 * date_11, date_12, date_13, date_14, date_15, date_16, date_17,
		 * date_18, date_19, date_20, date_21, date_22, date_23, date_24 ],
		 * datasets : [ { label : 'Total Events', data : [ eventcount1,
		 * eventcount2, eventcount3, eventcount4, eventcount5, eventcount6,
		 * eventcount7, eventcount8, eventcount9, eventcount10, eventcount11,
		 * eventcount12, eventcount13, eventcount14, eventcount15, eventcount16,
		 * eventcount17, eventcount18, eventcount19, eventcount20, eventcount21,
		 * eventcount22, eventcount23, eventcount24 ], backgroundColor : [
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)' // 'rgba(255, 99, 132,
		 * 0.2)' ], borderColor : [ 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
		 * 'rgba(20,163,127,0.4)' ], borderWidth : 1, fill : false } ] };
		 * 
		 * var multiAreaOptions = { legend : { // legendTemplate: "<ul //
		 * class=\"<%=name.toLowerCase()%>-legend\"><% for // (var // i=0; i<segments.length;
		 * i++){%><li><span // style=\"background-color:<%=segments[i].fillColor%>\"></span><%if(segments[i].label){%><%=segments[i].label%><%}%></li><%}%></ul>",
		 * 
		 * display : true, position : "right", labels : { fontColor : "white",
		 * fontSize : 12, usePointStyle : true, boxWidth : 6, }, }, plugins : {
		 * filler : { propagate : true } }, scales : { yAxes : [ { gridLines : {
		 * color : "rgba(204, 204, 204,0.1)" } } ], xAxes : [ { gridLines : {
		 * color : "rgba(204, 204, 204,0.1)" } } ] } // legend: { // //
		 * legendTemplate: "<ul // class=\"<%=name.toLowerCase()%>-legend\"><%
		 * for (var i=0; // i<segments.length; i++){%><li><span //
		 * style=\"background-color:<%=segments[i].fillColor%>\"></span><%if(segments[i].label){%><%=segments[i].label%><%}%></li><%}%></ul>", // //
		 * display: true, // position: "right", // labels: { // fontColor:
		 * "white", // fontSize: 8, // usePointStyle:true, // boxWidth: 7, // // }, // }, //
		 * plugins: { // filler: { // propagate: true // } // }, // elements: { //
		 * point: { // radius: 0 // } // }, // scales: { // xAxes: [{ //
		 * gridLines: { // // color : "rgba(204, 204, 204,0.1)" // } // }], //
		 * yAxes: [{ // gridLines: { // color : "rgba(204, 204, 204,0.1)" // } // }] // } }
		 * if ($("#lineChartsourceiphrs").length) { var multiAreaCanvas =
		 * $("#lineChartsourceiphrs").get(0) .getContext("2d"); var
		 * multiAreaChart = new Chart(multiAreaCanvas, { type : 'bar', data :
		 * multiAreaData, options : multiAreaOptions }); } });
		 * 
		 * var l = window.location;
		 * 
		 * var base_url = l.protocol + "//" + l.host + "/" +
		 * l.pathname.split('/')[1]; var serviceUrl = base_url +
		 * "/dashboard/dashboardipdetails"; // var getSource =
		 * 'getUsernameForReport';
		 * 
		 * $.ajax({ url : serviceUrl, type : 'POST', dataType : 'json', data :
		 * "ip=" + ip
		 * 
		 * }).done(function(data) { // alert("User NAme: " +
		 * JSON.stringify(data)) // alert(data[0].domain_ip) //
		 * document.getElementById("domain_ip").innerHTML = //
		 * data[0].domain_ip; document.getElementById("ipaddress").innerHTML =
		 * data[0].ip; document.getElementById("device_type").innerHTML =
		 * data[0].device; document.getElementById("branch_name").innerHTML =
		 * data[0].branch; document.getElementById("city").innerHTML =
		 * data[0].city; document.getElementById("region").innerHTML =
		 * data[0].region; document.getElementById("cust").innerHTML =
		 * data[0].cust; document.getElementById("subcust").innerHTML =
		 * data[0].subcust;
		 * 
		 * }); // alert(ip==="") // alert(rule) if (ip === "") { var html2 = '<Center>Events
		 * Of ' + rule + '</Center>'; $('#ipwisedata').hide(); } else {
		 * 
		 * var html = '<Center>Details of Hosts </Center>'; var html2 = '<Center>Event
		 * of Hosts- ' + ip + '</Center>'; var html1 = '<Center>24 Hrs Event
		 * Summary- ' + ip + '</Center>'; //
		 * document.getElementById("details").innerHTML = html;
		 * document.getElementById("detailschartHead2").innerHTML = html;
		 * document.getElementById("detailschartHead1").innerHTML = html1;
		 * document.getElementById("detailsHead").innerHTML = html2;
		 * $('#ipwisedata').show(); } }
		 */

	/*
	 * var l = window.location;
	 * 
	 * var base_url = l.protocol + "//" + l.host + "/" +
	 * l.pathname.split('/')[1]; var serviceUrl = base_url +
	 * "/admin/getDeviceIP"; // var getSource = 'getUsernameForReport';
	 * 
	 * $.ajax({ url : serviceUrl, type : 'POST', dataType : 'json'
	 * 
	 * }).done(function(data) { // alert("User NAme: " + data) var d = data;
	 * $("#ip_addresshidden1").val(d);
	 * 
	 * });
	 */

	// var html = '<font style="font-size: 13px"> All Device Event
	// Dashboard</font>';
	// document.getElementById("b1").innerHTML = html;
	// var rule = $('#rule').val();
	// var ip = $('#ip_add').val();
	// alert(rule)
	// alert(ip)
	document.getElementById("detailsHead").innerHTML = html2;

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboarderrormsglisting";

	// serviceUrl = "getEventData11";
	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				// processData: false,
				async : true,
				dataType : 'json',
				data : "ip=" + ip,
			})
			.done(
					function(data) {

						$('#headerspinner').hide();

						// document.getElementById("ipaddress").innerHTML =
						// data[0]['ip'];
						// document.getElementById("device_type").innerHTML
						// =
						// data[0]['device'];
						// document.getElementById("branch_name").innerHTML
						// =
						// data[0]['branch'];

						// alert(JSON.stringify(data[0]['ip']));
						/* alert_data(data); */

						// let sortedInput = data.slice().sort((a, b) => b.count
						// - a.count);
						// /*
						// * console.log("sortedddd input :::===>
						// * "+JSON.stringify(sortedInput));
						// */
						//						
						// var a=[];
						// let chartdatalenght = 0;
						// if (data.length < 20) {
						//
						// chartdatalenght = data.length;
						//
						// } else {
						//
						// chartdatalenght = 20;
						//
						// }
						//
						// for (let i = 0; i < chartdatalenght; i++) {
						//							
						// a.push(sortedInput[i]);
						//							 
						// }
						/*
						 * console.log("sortedddd input top 20 :::===>
						 * "+JSON.stringify(a));
						 */

						var a = $("#windowsAllDetails1")
								.DataTable(
										{

											columns : [
													{
														data : 'msg',
														title : 'Message'
													},
													{
														data : 'ip_address',
														title : 'Log Source'
													},
													{
														data : 'level',
														render : function(data,
																type, row, meta) {

															var per = data
																	+ "%";
															if (data > 71) {

																return type === 'display' ?

																'<div class="progress">'
																		+ '<div class="progress-bar bg-danger" role="progressbar" style="width: '
																		+ per
																		+ '" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'
																		+ '</div>'

																		: data;

															} else if (data > 56
																	&& data < 71) {

																return type === 'display' ? '<div class="progress">'
																		+ '<div class="progress-bar bg-info" role="progressbar" style="width:'
																		+ per
																		+ '" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'
																		+ '</div>'

																		: data;
															} else {
																// alert(false)
																return type === 'display' ? '<div class="progress">'
																		+ '<div class="progress-bar bg-warning" role="progressbar" style="width:'
																		+ per
																		+ '" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'
																		+ '</div>'

																		: data;
															}
														},
														title : 'Magnitude'
													},
													
													{
														data : 'count',
														title : 'Count'
													},

											],

											dom : 't',
											pageLength : 20,
											scrollX : true,
											data : data,
											autoWidth : false,
											lengthMenu : [ [ 10, 50, 100, -1 ],
													[ 10, 50, 100, "All" ] ],

											fixedHeader : {
												"header" : false,
												"footer" : false
											},

											columnDefs : [
													{
														"width" : 50,
														"targets" : 0
													},
													{

														"targets" : [ 0 ],

														"render" : function(
																data, type,
																full, meta) {
															// alert(data)
															if (data == 'NA'
																	|| data == 'na') {
																return '-';
															} else {
																return "<div class='text-wrap width-100'>"
																		+ data
																		+ "</div>";
															}
														},

													}, ],
											fixedColumns : true,

										});

						$('#windowsAllDetails1 tbody').on(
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

					})

	$('.timepicker12').timepicker({
		use24hours : true,
		showMeridian : false,
		timeFormat : "HH:mm",
		language : 'en',
		weekStart : 1,
		todayBtn : 0,
		autoclose : 1,
		todayHighlight : 1,
		startView : 1,
		minView : 0,
		maxView : 1,
		forceParse : 0
	});

}
/*
 * function suggestiopnDetails(ip11, srip11, threat11, protocol11, srport11,
 * destip11, destport11, param11, sr11) { // alert('C:\\program files\\run') //
 * alert(ip11) // alert(srip11) // alert(threat11) // alert(protocol11) //
 * alert(srport11) // alert(destip11) // alert(destport11) //
 * alert(escape(param11)) // alert(sr11)
 * document.getElementById('ip_address').innerHTML = $.trim(ip11);
 * document.getElementById('srcip').innerHTML = $.trim(srip11);
 * document.getElementById('event_threat').innerHTML = $.trim(threat11);
 * $("#ip_addresshidden").val(ip11);
 * 
 * $("#sriphidden").val(srip11); $('#protocolhidden').val(protocol11);
 * 
 * $('#event_threathidden').val(threat11); $('#porthidden').val(srport11);
 * $('#srhidden').val(sr11); $('#paramhidden').val(param11);
 * $('#destiphidden').val(destip11); $('#destporthidden').val(destport11);
 * $('#srporthidden').val(srport11); // alert($('#event_threathidden').val())
 * var l = window.location;
 * 
 * var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
 * var serviceUrl = base_url + "/dashboard/dashboardgetactionname"; // var
 * getSource = 'getUsernameForReport'; $ .ajax( { url : serviceUrl, type :
 * 'POST', dataType : 'json', data : "event_threat=" +
 * $('#event_threathidden').val() + "&param=" + $('#paramhidden').val() })
 * .done( function(data) { // alert("User NAme: " + data) var d = data; //
 * $("#ip_addresshidden1").val(d);
 * 
 * var d = data; // alert(d); var length = d.length;
 * 
 * var html = '<select id="eventName" tabindex="2" class="form-control"
 * class="form-group" onchange="JavaScript:sethidden()" style="width:80%;height:
 * 35px;color: white;background-color: #2A3038;border: solid transparent;"
 * data-toogle="tooltip" multiple="multiple" name="eventName" >';
 * 
 * for (var i = 0; i < length; i++) { html += '<option value="' + d[i] + '">' +
 * d[i] + '</option>'; } document.getElementById("eventNameDiv").innerHTML =
 * html; // multi2(); $("#eventName") .multiselect( { buttonWidth : '97%',
 * includeSelectAllOption : true, enableFiltering : true, enableHTML : true,
 * templates : { // filter: '<li // class="multiselect-item //
 * multiselect-filter"><div // class="input-group // mb-3"><div //
 * class="input-group-prepend"><span // class="input-group-text"><i //
 * class="fa // fa-search"></i></span></div><input // class="form-control //
 * multiselect-search" // type="text" /></div></li>', filter : '<li class="multiselect-item multiselect-filter"><div
 * class="input-group mb-3"><input class="form-control multiselect-search"
 * type="text" /></div></li>',
 * 
 * filterClearBtn : '<span class="input-group-btn"><button class="btn
 * btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>' }
 * });
 * 
 * });
 * 
 * var html = '<select id="eventipaddress" tabindex="2" class="form-control"
 * class="form-group" onchange="JavaScript:sethidden()"
 * style="width:120%;height: 35px;color: white;background-color: #2A3038;border:
 * solid transparent;" data-toogle="tooltip" multiple="multiple"
 * name="eventipaddress" >'; // +'</option>'; html += '<option value="local">' +
 * $("#ip_addresshidden").val() + '</option>'; // html += '<option value="' +
 * $("#ip_addresshidden1").val() + '">All // IPAddress</option>'; // +'</option>';
 * html += '<option value="all">All IPAddress</option>'; +'</option>'; html += '<option
 * value="grp_1">Group1</option>'; +'</option>'; html += '<option
 * value="grp_2">Group2</option>'; +'</option>'; html += '<option
 * value="grp_3">Group3</option>'; +'</option>';
 * 
 * document.getElementById("event_ipaddressDiv").innerHTML = html; // var
 * s=arr[3];
 * 
 * $("#eventipaddress") .multiselect( { buttonWidth : '97%',
 * includeSelectAllOption : true, enableFiltering : true, enableHTML : true,
 * templates : { // filter: '<li class="multiselect-item //
 * multiselect-filter"><div class="input-group // mb-3"><div
 * class="input-group-prepend"><span // class="input-group-text"><i class="fa //
 * fa-search"></i></span></div><input // class="form-control
 * multiselect-search" // type="text" /></div></li>', filter : '<li class="multiselect-item multiselect-filter"><div
 * class="input-group mb-3"><input class="form-control multiselect-search"
 * type="text" /></div></li>',
 * 
 * filterClearBtn : '<span class="input-group-btn"><button class="btn
 * btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>' }
 * });
 * 
 * $("#eventName") .multiselect( { buttonWidth : '97%', includeSelectAllOption :
 * true, enableFiltering : true, enableHTML : true, templates : { // filter: '<li
 * class="multiselect-item // multiselect-filter"><div class="input-group //
 * mb-3"><div class="input-group-prepend"><span // class="input-group-text"><i
 * class="fa // fa-search"></i></span></div><input // class="form-control
 * multiselect-search" // type="text" /></div></li>', filter : '<li class="multiselect-item multiselect-filter"><div
 * class="input-group mb-3"><input class="form-control multiselect-search"
 * type="text" /></div></li>',
 * 
 * filterClearBtn : '<span class="input-group-btn"><button class="btn
 * btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>' }
 * });
 * 
 * $("#modelview").modal("show"); }
 */
/*
 * $("#add-btn").click(function() {
 * 
 * var s = $('#eventName').val();
 * 
 * var s1 = $('#eventName').val().toString().split(",").join("<br />");
 * 
 * document.getElementById("s1").innerHTML = s1;
 * 
 * }).show();
 */

/*
 * $("#submitupdate-btn").click( function() { $('#spinnertest').show(); //
 * alert($('#ip_addresshidden').val())
 * 
 * var l = window.location; var base_url = l.protocol + "//" + l.host + "/" +
 * l.pathname.split('/')[1]; var serviceUrl = base_url +
 * "/dashboard/actionsuggestion"; // alert(serviceUrl) $.ajax( { type : 'POST',
 * url : serviceUrl, data : "event_threat=" + $('#event_threathidden').val() +
 * "&event_action=" + $('#eventName').val() + "&ip=" +
 * $('#ip_addresshidden').val() + "&deviceip1=" + $('#iphidden').val() +
 * "&source_ip=" + $('#sriphidden').val() + "&source_port=" +
 * $('#porthidden').val() + "&sr=" + $('#srhidden').val() // + "&event_param=" +
 * $('#paramhidden').val() // + "&event_value=" + $('#valuehidden').val() //
 * +"&msg="+$('#event_msghidden').val()
 * 
 * }).done(function(data) { $('#spinnertest').hide(); // alert(data ===
 * "success") if (data === "success") { // alert("inside success") swal({
 * background : '#191c24', // title: "Success!", text : "Successfully Send!",
 * type : "success", width : 300, // height: 200, // showCancelButton: !0,
 * confirmButtonClass : "btn btn-danger", cancelButtonClass : "btn btn-danger
 * m-l-10", confirmButtonText : "OK", preConfirm : function() {
 * location.reload(); } }) }
 * 
 * else { // alert("inside error")
 * 
 * swal({ // title: "Unsuccessfull Send!",
 * 
 * background : '#191c24', text : "Unsuccessfull Send!", type : "error", width :
 * 300, // showCancelButton: !0, confirmButtonClass : "btn btn-danger",
 * cancelButtonClass : "btn btn-danger m-l-10", confirmButtonText : "OK",
 * preConfirm : function() { location.reload(); } }) // swal({ // background :
 * '#191c24', // title : "Error!", // text : "Client Not Communicating", // type :
 * "fail", // width : 300, // height : 200, // // showCancelButton: !0, //
 * confirmButtonClass : "btn btn-danger", // cancelButtonClass : "btn btn-danger
 * m-l-10", // confirmButtonText : "OK", // }).then(function(data) { //
 * location.reload(); // // var l = window.location; // // var base_url =
 * l.protocol + "//" + l.host + "/" + // // l.pathname.split('/')[1]; // //
 * window.location.href = base_url + // // "/dashboard/eventlisting_rule"; //
 * }); }
 * 
 * });
 * 
 * }).show();
 */

/*
 * function viewsourceip(source_ip) { var l = window.location; var base_url =
 * l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
 * window.location.href = base_url + "/dashboard/sourcelisting_ip/" + source_ip; }
 */

/*
 * function viewRule(rule_name) { // alert(rule_name);
 * 
 * var temp = new Array() var l = window.location; var base_url = l.protocol +
 * "//" + l.host + "/" + l.pathname.split('/')[1]; var serviceUrl = base_url +
 * "/dashboard/viewvalusDetails"; // var serviceUrl = "viewRuleDetails";
 * $.ajax({ type : 'POST', url : serviceUrl, dataType : 'json', data : "values=" +
 * rule_name }).done(function(data) { // alert(data) temp =
 * data.toString().split("#,"); // alert(temp[0])
 * 
 * document.getElementById('id').innerHTML = $.trim(temp[0]);
 * document.getElementById('name').innerHTML = $.trim(temp[1]);
 * document.getElementById('datasource').innerHTML = $.trim(temp[2]);
 * document.getElementById('platform').innerHTML = $.trim(temp[3]);
 * document.getElementById('detection').innerHTML = $.trim(temp[4]);
 * document.getElementById('description').innerHTML = $.trim(temp[5]);
 * document.getElementById('tatic').innerHTML = $.trim(temp[6]);
 * document.getElementById('defension').innerHTML = $.trim(temp[7]);
 * 
 * });
 * 
 * $('#modal-viewRule').modal({ show : true }); }
 */

/*
 * function showactionName5() { var eventName = $('#eventName').val(); //
 * alert(eventName) $("#eventNamehidden").val(eventName);
 * $('#eventNamehidden').attr('value', abc); }
 * 
 * function sethidden() { var abc = $("#eventipaddress").val();
 * $("#iphidden").val(abc); $('#iphidden').attr('value', abc); }
 */

// function getsourceport(value) {
// // alert(value)
// if (value === "custom") {
// $('#custom_source_portval').val('');
// document.getElementById('custom_source_portval').removeAttribute(
// 'disabled');
// } else if (value === "any") {
// $('#custom_source_portval').val('');
// // $('#custom_source_portval').val($('#porthidden').val())
// document.getElementById("custom_source_portval").setAttribute(
// "disabled", false);
// } else {
// $('#custom_source_portval').val('');
// $('#custom_source_portval').val($('#porthidden').val())
// document.getElementById("custom_source_portval").setAttribute(
// "disabled", false);
// }
// }
// function getsourceipp(value) {
// // alert(value)
// if (value === "custom") {
// $('#custom_source_ipval').val('');
// document.getElementById('custom_source_ipval').removeAttribute(
// 'disabled');
// } else if (value === "any") {
// $('#custom_source_ipval').val('');
// document.getElementById("custom_source_ipval").setAttribute("disabled",
// false);
// } else {
// // $('#custom_source_ipval').val('');
// $('#custom_source_ipval').val($('#sriphidden').val())
// document.getElementById("custom_source_ipval").setAttribute("disabled",
// false);
// }
// }
let perticular_count = 20;
let start_count = 0;
let length = 0;

function alert_data(data) {

	length = data.length;
	// alert(length)//18
	let math;
	let math1;
	let j;
	let L;
	let nummm = 0;
	let CRITICALCOUNT = 0;
	let highCOUNT = 0;
	let midiumCOUNT = 0;
	let lowCOUNT = 0;
	let magnitude;
	var html;
	var finalhtml = "";
	let count_mag = 0;

	for (let k = 0; k < length; k++) {

		math1 = data[k].level;
		L = math1 / 100 * 8;
		magnitude = Math.round(L);

		// alert(magnitude)

		if (magnitude == "0" || magnitude == "1" || magnitude == "2") {

			nummm = nummm + 1;

		}

		if (magnitude == "0" || magnitude == "1" || magnitude == "3") {

			lowCOUNT = lowCOUNT + 1;
			// alert(JSON.stringify(lowCOUNT))//16

		}
		if (magnitude == "2") {

			midiumCOUNT = midiumCOUNT + 1;

		}

		if (magnitude == "4" || magnitude == "5" || magnitude == "6") {

			highCOUNT = highCOUNT + 1;

		}
		if (magnitude == "7" || magnitude == "8") {

			CRITICALCOUNT = CRITICALCOUNT + 1;

		}

	}

	if (perticular_count > length) {

		perticular_count = length;

	}

	for (let i = start_count; i < perticular_count; i++) {

		var param = data[i].param;
		var count = data[i].count;
		var date = data[i].date;
		var rule = data[i].rule;
		var sourceip = data[i].sourceip;
		var destionip = data[i].destionip;
		var action = data[i].action;
		var sr_no = data[i].Sr_no;

		math = data[i].level;
		j = math / 100 * 8;
		magnitude = Math.round(j);

		if (magnitude == "0") {

			perticular_count = perticular_count + 1;
			count_mag = count_mag + 1;

		}
		if (magnitude == "1" || magnitude == "2") {

			perticular_count = perticular_count + 1;
			count_mag = count_mag + 1;

		}

		if (magnitude == "5" || magnitude == "6" || magnitude == "4"
				|| magnitude == "3") {

			html = '<div class="col-md-3"  id="' + sr_no + '">';
			html += '<div class="card" style="width: 106%; ">';
			html += '<div class="card-header" style="height: 41px; background: linear-gradient(90deg,#f5700c,#fb9600);">';
			html += '<span class="pull-right clickable" data-effect="fadeOut"><a onclick="closethiscard('
					+ sr_no
					+ ')"><i class="fa fa-times"></i></a></span>';

			html += '<center>';
			html += '</center>';
			html += '</div>';
			html += '<div class="card-body" style="padding: 8%; color: white;">';
			html += '<div class="row">';
			html += '<div class="col-md-3">'
			html += '<h1>' + magnitude
					+ '</h1 style="font-size: 14px;">Level</div>';
			html += '<div class="col-8">';
			html += '<span style="font-size: 20px;font-weight: bold;color: #ff9617;">Rule :  </span><span style="font-size: 18px;color: darkorange;">'
					+ rule + '</span><br>';
			html += '<span style="font-size: 12px;font-weight: bold;">Source ip = </span><span style="font-size: 12px;">'
					+ sourceip + '</span>';
			html += '<br><span style="font-size: 12px;font-weight: bold;">Destination Ip = </span><span style="font-size: 12px;">'
					+ destionip
					+ '</span><br><span style="font-size: 12px;font-weight: bold;">Parameter = </span><span style="font-size: 12px;">'
					+ param + '</span>';
			html += '</div>';
			html += '</div>';
			html += '</div>';
			html += '<div class="card-footer" style="height: 47px;padding: 10px;">';
			/*
			 * html += '<a href="#" class="btn btn-primary"
			 * style="background-color: #54c062b5; border: none;"
			 * onclick="addtocase(\'' + rule + '\')">Add to instance</a>&nbsp;<a
			 * href="#" style="font-size: 13px;" onclick="SmartAction(\'' + rule +
			 * '\',\'' + sr_no + '\')">Smart Action</a>';
			 */
			html += '<a href="#" class="btn btn-primary" style="background-color: #54c062b5; border: none;" onclick="addtocase(\''
					+ rule
					+ '\')">Add to instance</a>&nbsp;<a href="#" style="font-size: 13px;" onclick="SmartAction(\''
					+ rule + '\',\'' + sr_no + '\')"></a>';
			html += '</div>';

			html += '</div>';
			html += '</div>';

			finalhtml += html;
		}

		if (magnitude == "7" || magnitude == "8") {

			html = '<div class="col-md-3"  id="' + sr_no + '">';
			html += '<div class="card" style="width: 106%; ">';
			html += '<div class="card-header" style="height: 41px; background: linear-gradient(90deg,#d22824,#da3a36);">';

			html += '<span class="pull-right clickable" data-effect="fadeOut"><a onclick="closethiscard('
					+ sr_no
					+ ')"><i class="fa fa-times"></i></a></span>';

			html += '<center>';
			html += '</center>';
			html += '</div>';
			html += '<div class="card-body" style="padding: 8%; color: white;">';
			html += '<div class="row">';
			html += '<div class="col-md-3">';
			html += '<h1>' + magnitude
					+ '</h1 style="font-size: 14px;">Level</div>';
			html += '<div class="col-8">';
			html += '<span style="font-size: 20px;font-weight: bold;color: #f75037de;">Rule :  </span><span style="font-size: 18px;color: #ff4529;">'
					+ rule + '</span><br>';
			html += '<span style="font-size: 12px;font-weight: bold;">Source ip = </span><span style="font-size: 12px;">'
					+ sourceip + '</span>';
			html += '<br><span style="font-size: 12px;font-weight: bold;">Destination Ip = </span><span style="font-size: 12px;">'
					+ destionip
					+ '</span><br><span style="font-size: 12px;font-weight: bold;">Parameter = </span><span style="font-size: 12px;">'
					+ param + '</span>';
			html += '</div>';
			html += '</div>';
			html += '</div>';
			html += '<div class="card-footer" style="height: 47px;padding: 10px;">';
			html += '<a href="#" class="btn btn-primary" style="background-color: #54c062b5; border: none;" onclick="addtocase(\''
					+ rule
					+ '\')">Add to instance</a>&nbsp;<a href="#" style="font-size: 13px;" onclick="SmartAction(\''
					+ rule + '\',\'' + sr_no + '\')"></a>';
			/*
			 * html += '<a href="#" class="btn btn-primary"
			 * style="background-color: #54c062b5; border: none;"
			 * onclick="addtocase(\'' + rule + '\')">Add to instance</a>&nbsp;<a
			 * href="#" style="font-size: 13px;" onclick="SmartAction(\'' + rule +
			 * '\',\'' + sr_no + '\')">Smart Action</a>';
			 */
			html += '</div>';

			html += '</div>';
			html += '</div>';

			finalhtml += html;
		}

	}
	perticular_count = perticular_count - count_mag;

	document.getElementById("alert_data_div").innerHTML = finalhtml;
	$('#headerspinnerrrrrrr').hide();
	length = length - nummm;
	$("#alert_count_data").html(length);
	$('#headerspinner9').hide();
}

function load_more_click() {
	
	

	/* start_count=perticular_count; */
	perticular_count = perticular_count + 20;
	if (perticular_count >= length) {
		perticular_count = length;

	}

	var ip = $('#ip_add').val();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	// var serviceUrl = base_url + "/dashboard/dashboardlisting2";
	var serviceUrl = base_url + "/dashboard/dashboardlisting2";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		// processData: false,
		async : true,
		dataType : 'json',
		data : "ip=" + ip,
	}).done(function(data) {
		// alert(JSON.stringify(data))

		alert_data(data);
		//$('#headerspinner9').hide();
	
	});

}

var data_playbook_json_final = [];
/*
 * function viewplaybook(rule) {
 * 
 * var rule = rule; var l = window.location; var base_url = l.protocol + "//" +
 * l.host + "/" + l.pathname.split('/')[1]; var serviceUrl = base_url +
 * "/dashboard/GetPlaybook"; $ .ajax({ type : 'GET', url : serviceUrl, dataType :
 * 'JSON', data : "rule=" + rule, }) .done( function(data) {
 * 
 * if (data[0] === "error") {
 * 
 * $("#addplaybookvalue").modal("show");
 * 
 * var html1 = '<input type="submit" class="btn btn-primary"
 * onclick="Add_playbook(\'' + rule + '\')" name="Add_playbook" value="Add this
 * playbook">';
 * 
 * document.getElementById("addplaybookvalue_div").innerHTML = html1; } else {
 * 
 * data_playbook_json_final = [];
 * 
 * var length3 = dlistpollingHost.length; console.log("dlistpollingHost ::" +
 * dlistpollingHost);
 * 
 * $("#showplaybook").modal("show"); var finalhtml1 = "";
 * 
 * let length = data[1].length; let length1 = data[0].length; let lenghthofdrop =
 * dlistpollingHost.length; for (let j = 0; j < length1; j++) {
 * 
 * var Playbook_name = data[0][j].Playbook_name; var Playbook_Description =
 * data[0][j].Playbook_Description; var Update_time = data[0][j].Update_time;
 * 
 * $('#Playbook_name').html(Playbook_name); $('#Playbook_Description').html(
 * Playbook_Description); }
 * 
 * console.log("array lenghth :: " + length); for (let i = 0; i < length; i++) {
 * 
 * var Procedure_name = data[1][i].Procedure_name; var Procedure_Number =
 * data[1][i].Procedure_Number; var Procedure_detail =
 * data[1][i].Procedure_detail; var Procedure_Time = data[1][i].Procedure_Time;
 * 
 * var data_playbook_json = [];
 * 
 * data_playbook_json.push(data[0][0]); data_playbook_json.push(data[1][i]);
 * 
 * data_playbook_json_final .push(data_playbook_json);
 * 
 * console.log("data playbook json :::: " + JSON.stringify(data_playbook_json));
 * 
 * console.log("name : " + Procedure_name + " number :" + Procedure_Number + "
 * detail : " + Procedure_detail + " time : " + Procedure_Time);
 * 
 * var html = '<div class="row">'; html += '<span style="font-size:
 * 15px;">Step' + Procedure_Number + ':</span><span style="font-size: 13px;">' +
 * Procedure_name + '</span>&nbsp;&nbsp;'; html += '<input type="submit"
 * value="Assign this task" class="btn btn-primary m-t-10"data-toggle="collapse"
 * data-target="#playbook_all_data_div' + i + '" aria-expanded="false"
 * aria-controls="playbook_all_data_div' + i + '">'; html += '</div>'; html += '<div
 * class="row">'; html += '<span style="font-size: 13px;margin-left: 7%;">' +
 * Procedure_detail + '</span>';
 * 
 * html += '</div>'; html += '<div class="row">'; html += '<span
 * style="font-size: 15px;margin-left: 7%;">Time Required :</span><span
 * style="font-size: 13px;">' + Procedure_Time + '</span>'; html += '</div>';
 * html += '<div class="row">'; html += '<div class="collapse"
 * id="playbook_all_data_div' + i + '">'; html += '<label class="p1"
 * for="Publisher">assign Step ' + Procedure_Number + ' to</label>'; html += "
 * <select class='form-control' id='assign_task_to" + i + "'
 * name='assign_task_to" + i + "'>"; html += '<option selected
 * value="-1">Select</option>'; for (let x = 0; x < lenghthofdrop; x++) { html += '<option
 * value="' + dlistpollingHost[x] + '">' + dlistpollingHost[x] + '</option>'; }
 * 
 * html += '</select>';
 * 
 * html += '<input type="submit" class="btn btn-primary m-t-10"
 * id="assign_task" onclick="assign_task(' + i + ');" name="submitupdate-btn"
 * value="Assign Task">'; html += '</div>'; html += '</div>'; html += '<br>';
 * html += '<br>';
 * 
 * finalhtml1 += html; }
 * 
 * document.getElementById("playbook_steps").innerHTML = finalhtml1; }
 * 
 * }); }
 */

function Add_playbook(rule) {

	window.location.href = "/SecureIT-SIEM/Playbook/create?name=" + rule + "";

}

function Show_all_playbook() {

	var finalhtml4 = "";
	var finalhtml7 = "";

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/ShowallPlaybooks";

	$
			.ajax({
				type : 'GET',
				url : serviceUrl,
				dataType : 'JSON',
			})
			.done(
					function(data) {

						let length = data.length;

						for (let i = 0; i < length; i++) {

							let length1 = data[i].length;

							var Playbook_name = data[i][0].Playbook_name;
							var Playbook_Description = data[i][0].Playbook_Description;
							var Update_time = data[i][0].Update_time;

							var html = '<div class="nirvana-card-color card" style="width: 100%;overflow-x: auto; overflow-y: auto;" >';
							html += '<div class="nirvana-card-color card-header">';
							html += '<div class="row">';
							html += '<div class="col-md-5">';

							html += '<h4 class="nirvana-summary-title" style="color: #e97531;">'
									+ Playbook_name + '</h4>';
							html += '</div>';
							html += '<div class="col-md-2">';
							html += '<a style="margin-left: 403%;" data-toggle="collapse" data-target="#playbook_all_data_table_div'
									+ i
									+ '" aria-expanded="false" aria-controls="playbook_all_data_table_div'
									+ i
									+ '"><i class="fa fa-plus-square" aria-hidden="true"></i></a>';
							html += '</div>';
							html += '</div></div>';

							html += '<div class="collapse" id="playbook_all_data_table_div'
									+ i + '">';
							html += '<div class="card-body">';
							html += '<div>';
							html += '<table class="table table-bordered table-striped" id="Listing" style="width: 97%;">';
							html += '<thead><tr>';
							html += '<th>Step Number</th>';
							html += '<th>Procedure name</th>';
							html += '<th>Detail</th>';
							html += '<th>Time Needed</th></tr>';

							for (let j = 1; j < length1; j++) {

								var Procedure_name = data[i][j].Procedure_name;
								var Procedure_Number = data[i][j].Procedure_Number;
								var Procedure_detail = data[i][j].Procedure_detail;
								var Procedure_Time = data[i][j].Procedure_Time;

								html += '<tr>'
								html += '<td >' + Procedure_Number + '</td>';
								html += '<td >' + Procedure_name + '</td>';
								html += '<td >' + Procedure_detail + '</td>';
								html += '<td >' + Procedure_Time + '</td></tr>';

							}

							html += '</thead></table></div></div>';
							html += '</div>';
							html += '</div>';

							finalhtml4 += html;

						}

						document.getElementById("playbook_all_show_div").innerHTML = finalhtml4;

					});

	$("#All_playbooks").modal("show");
}

function myFunction() {
	var input, filter, cards, cardContainer, h4, title, i;
	input = document.getElementById("myFilter");
	filter = input.value.toUpperCase();
	cardContainer = document.getElementById("playbook_all_show_div");
	cards = cardContainer.getElementsByClassName("card");
	for (i = 0; i < cards.length; i++) {
		title = cards[i].querySelector(".card-header h4.nirvana-summary-title");
		if (title.innerText.toUpperCase().indexOf(filter) > -1) {
			cards[i].style.display = "";
		} else {
			cards[i].style.display = "none";
		}
	}
}

function assign_task(i) {

	var assigntaskto = $('#assign_task_to' + i + '').val();

	var final_playbook_task = JSON.stringify(data_playbook_json_final[i]);

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/playbook_task_assign";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		data : "final_playbook_task=" + final_playbook_task + "&assigntaskto="
				+ assigntaskto,

	})

}

function getloginuser() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getloginuser";
	$.ajax({
		type : 'GET',
		url : serviceUrl,
		dataType : 'JSON',

	}).done(function(data) {

		var pollingHost = data;

		dlistpollingHost = pollingHost.toString().split(",");

	});
}

function addtocase(rule) {

	$('#case_Name').val(rule);

	$("#Addcase").modal("show");

}

$('#Submit_case').click(function() {

	if (!checkuserform()) {
		event.preventDefault();
	} else if (checkuserform()) {
		Submitcase777();
	}
}).show();

function Submitcase777() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/SaveCases";

	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				data : "case_Name=" + $('#case_Name').val() + "&case_priority="
						+ $('#case_priority').val() + "&case_Name_duetime="
						+ $('#case_Name_duetime').val() + "&case_summery="
						+ $('#case_summery').val(),
			}).done(

			function(data) {

				swal({
					background : '#191c24',
					title : "Successfull!",
					text : "Success!",
					type : "success",
					width : 300,
					showCancelButton : false,
					confirmButtonClass : "btn btn-success",
					cancelButtonClass : "btn btn-danger m-l-10",

					preConfirm : function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
								+ l.pathname.split('/')[1];
						window.location.href = base_url
								+ "/dashboard/SecurityDashboard"
					}

				})
			});

}

function Show_all_cases() {
	window.location.href = "/SecureIT-SIEM/Playbook/ShowAllCases";
}

var SmartActiondata = "";

function SmartAction(rule, sr_no) {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/SmartAction";

	$
			.ajax({
				type : 'GET',
				url : serviceUrl,
				dataType : 'JSON',
				data : "rule1=" + rule + "&sr_no=" + sr_no,
			})
			.done(
					function(data) {

						/*
						 * Threat4 = data[0][0].Threat; SmartAction4 =
						 * data[0][0].SmartAction;
						 */

						/*
						 * alert(Threat4); alert(SmartAction4);
						 */
						SmartActiondata = data;

						if (data[0] == "error") {

							var finalhtml5 = "";
							document.getElementById("card121").innerHTML = finalhtml5;
							// alert(data[0]);
							// alert(finalhtml5);
							$("#SmartAction").modal("show");

						} else {
							var finalhtml5 = "";

							let length = data.length;

							for (let i = 0; i < length; i++) {
								// alert(length);

								var Threat1 = data[i][0].Threat;
								var SmartAction2 = data[i][0].SmartAction;
								var Approved = data[i][0].Approved;
								// alert(Approved);

								var html = '<div class="card">';
								html += '<div class="card-body">';
								html += '<h4 class="card-title" style="margin-left: -28%;">'
										+ SmartAction2 + '</h4>';
								html += '<div class="box-body">';

								html += '<hr>';

								/* html += '<h3>Add Item To List</h3>'; */
								html += '<br><span style="font-size: 12px;font-weight: bold;">Threat = </span><span style="font-size: 12px;">'
										+ Threat1
										+ '</span><br><span style="font-size: 12px;font-weight: bold;">SmartAction = </span><span style="font-size: 12px;">'
										+ SmartAction2 + '</span>';

								html += '<hr>';
								html += '<span style="font-size: 15px;font-weight: bold;color: #f75037de;">Execution Target :  </span><span>EM</span><br>';
								html += '<span style="font-size: 15px;font-weight: bold;color: #f75037de;">Execution Time(ms) :  </span><span>574</span><br>';
								html += '<span style="font-size: 15px;font-weight: bold;color: #f75037de;">Standard Out :  </span><br>';

								html += '<span style="font-size: 15px;font-weight: bold;color: #f75037de;">Standard Error:  </span><br><br>';

								// If Approved true
								// Approved Button
								if (Approved == true) {
									html += '<button class="btn btn-success m-t-10" id="submitdevice"  name="submitdevice">Approved</button>&nbsp;&nbsp;';
									// alert("in true");
								}
								// Else
								// Approve Task
								else {
									html += '<button class="btn btn-primary m-t-10 pushme-with-color" id="submitdevice"  name="submitdevice" onclick="insertapprove('
											+ i
											+ ','
											+ sr_no
											+ ')">Approve Task</button>&nbsp;&nbsp;';
								}

								html += '<input type="button" class="btn btn-primary m-t-10" id="resetid"  name="resetid" value="Deny">';
								html += '</div>';
								html += '</div>';
								html += '</div>';
								html += '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp'
								finalhtml5 += html;

							}

							document.getElementById("card121").innerHTML = finalhtml5;

							$(".pushme-with-color").click(function() {
								$(this).text("Approved");
								$(this).addClass("btn-success");
								$(this).removeClass("btn-primary");

								$('#submitdevice').attr('disabled', true);
							});
						}
					});

	$("#SmartAction").modal("show");
}
function insertapprove(i, sr_no) {

	var Threat4 = SmartActiondata[i][0].Threat;
	var SmartAction4 = SmartActiondata[i][0].SmartAction;

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/InsertApprove";

	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				data : "threatt=" + Threat4 + "&smartactionn=" + SmartAction4
						+ "&sr_no=" + sr_no,
			}).done(function(data) {

		if (data === "success") {

			/*
			 * swal({ background : '#191c24', title: "Success!", text :
			 * "Successfully Inserted!", type : "success", width : 300, //
			 * height: 200, // showCancelButton: !0, confirmButtonClass : "btn
			 * btn-danger", cancelButtonClass : "btn btn-danger m-l-10",
			 * confirmButtonText : "OK", preConfirm : function() {
			 * location.reload(); } })
			 */

		}

		else {
			// alert("inside error")

			swal({
				// title: "Unsuccessfull Send!",

				background : '#191c24',
				text : "Not inserted!",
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

		}

	});
}

function spanvalue() {
	//
	// var sourceCountSpan = "15";
	// var levelsourceCountspan = '<i class="fa fa-level-up fa-2x"
	// aria-hidden="true" style="color: red;"></i>';
	// var levelsourcecountspan1 = "+10";
	//
	// $('#sourceCountSpan').text(sourceCountSpan);
	//
	// document.getElementById("levelsourceCountspan").innerHTML =
	// levelsourceCountspan;
	// $('#levelsourcecountspan1').text(levelsourcecountspan1);
	//
	// var objectcountspan = "48";
	// var objectcountlevelspan = '<i class="fa fa-level-up fa-2x"
	// aria-hidden="true" style="color: red;"></i>';
	// var objectcountlevelspan1 = "+22";
	//
	// $('#objectcountspan').text(objectcountspan);
	// //document.getElementById("objectcountlevelspan").innerHTML =
	// objectcountlevelspan;
	// //$('#objectcountlevelspan1').text(objectcountlevelspan1);
	//
	// var midiumspan = "Minimal";
	// var midiumcountspan = "80";
	// var midiumlevelspan = '<i class="fa fa-level-down fa-2x"
	// aria-hidden="true" style="color: green;"></i>';
	// var midiumlevelspan1 = "Decreasing minimally";
	//
	// $('#midiumspan').text(midiumspan);
	// $('#midiumcountspan').text(midiumcountspan);
	// document.getElementById("midiumlevelspan").innerHTML = midiumlevelspan;
	// $('#midiumlevelspan1').text(midiumlevelspan1);
	//
	// var totaluserspan = "Extreme";
	// var totalusercountspan = "21K";
	// var totaluserlevelspan = '<i class="fa fa-level-up fa-2x"
	// aria-hidden="true" style="color: red;"></i>';
	// var totaluserlevelspan1 = "increasing extremely";
	//
	// $('#totaluserspan').text(totaluserspan);
	// $('#totalusercountspan').text(totalusercountspan);
	// document.getElementById("totaluserlevelspan").innerHTML =
	// totaluserlevelspan;
	// $('#totaluserlevelspan1').text(totaluserlevelspan1);
	//
	// var totalotherriskspan = "0";
	// $('#totalotherriskspan').text(totalotherriskspan);
	//
	//	
}

function onclickthreattab() {

	load_more_click();

}

function perhalfpi2() {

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
				height : 180,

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
					center : [ '30%', '50%' ]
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
var a;
function closethiscard(srno) {

	swal({
		background : '#191c24',
		title : "Are you sure?",
		text : "Do you want to Start Process ?",
		type : "warning",
		width : 350,
		height : 200,
		showCancelButton : !0,
		confirmButtonClass : "btn btn-success",
		cancelButtonClass : "btn btn-danger m-l-10",
		confirmButtonText : "Yes",
		input : 'text',
		inputAttributes : {
			autocapitalize : 'off'
		},
	}).then(
			function() {
				var msg = $('.swal2-input').val();

				var a = srno;

				$('#' + srno + '').toggleClass('visuallyhidden');

				setTimeout(function() {

					$('#' + srno + '').removeClass('visuallyhidden').addClass(
							'hidden')
					length = length - 1;
					$("#alert_count_data").html(length);

				}, 1000);

				var l = window.location;
				var base_url = l.protocol + "//" + l.host + "/"
						+ l.pathname.split('/')[1];
				var serviceUrl = base_url + "/dashboard/SAVE";
				$.ajax({
					type : 'POST',
					url : serviceUrl,
					data : "srno=" + a + "&msg=" + msg,

				}).done(function(data) {
					$('#spinnertest').hide();
					// alert(data === "success")
					if (data === "success") {
						// alert("inside success")
					}

				});

			});

}

// function newspanvalue() {
//
// var l = window.location;
// var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
// var serviceUrl = base_url + "/dashboard/NewSpanValue55";
// $.ajax({
// type : 'POST',
// url : serviceUrl,
// dataType : 'json',
// data : "ip=" + "all"
//
// }).done(function(data) {
// // alert(data)
//
//		
//
// });
//
// }

function spanvalfinal() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboardevent";
	$.ajax({
		url : serviceUrl,
		type : 'post',
		dataType : 'json',
		data : "ip=" + "all",
	}).done(
			function(data) {

				var x = 1234567890223;
				data = data[0].toString();

				var lastThree = data.substring(data.length - 3);
				var otherNumbers = data.substring(0, data.length - 3);
				if (otherNumbers != '')
					lastThree = ',' + lastThree;
				var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",")
						+ lastThree;

				if (res === "") {
					$('#ThreatCountSpan').text("0");
				} else {
					$('#ThreatCountSpan').text(res);
				}
				$('#headerspinner').hide();

			});
	// var preval1 = $('#ThreatCountSpan').text();

	// alert(data[0][0])//41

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

	// document.getElementById("levelthreatCountspan").innerHTML =
	// levelthreatCountspan;
	// document.getElementById("levelthreatcountspan1").innerHTML =
	// levelthreatcountspan1;
	// $('#levelthreatCountspan').show();
	// $('#levelthreatcountspan1').show();
	// ////////////////////////////////////////////////////////////////////
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/distinctsourceipdestip";
	$.ajax({
		url : serviceUrl,
		type : 'post',
		dataType : 'json',
	// data : "ip=" + "all",
	}).done(function(distinctsourceipdestip1) {

		// console.log("distinctsourceipdestip ::
		// "+JSON.stringify(distinctsourceipdestip1));

		var sourceCountSpan = distinctsourceipdestip1[0][0];
		var objectcountspan = distinctsourceipdestip1[1][0];
		$('#sourceCountSpan').text(sourceCountSpan);
		$('#TargetCountSpan').text(objectcountspan);
		$('#headerspinner1').hide();

		$('#headerspinner6').hide();
	});
	// var preval2 = $('#sourceCountSpan').text();

	// var objectcountsourcelevelspan1 = sourceCountSpan - preval2;

	// if (objectcountsourcelevelspan1 > 0) {
	//
	// var levelsourceCountspan = '<i class="fa fa-level-up fa-2x"
	// aria-hidden="true" style="color: red;"></i>';
	// var levelsourcecountspan1 = '<span style="color: red;">+'
	// + objectcountsourcelevelspan1 + '</span>';
	//
	// } else if (objectcountsourcelevelspan1 < 0) {
	// var levelsourceCountspan = '<i class="fa fa-level-down fa-2x"
	// aria-hidden="true" style="color: green;"></i>';
	// var levelsourcecountspan1 = '<span style="color: green;">-'
	// + objectcountsourcelevelspan1 + '</span>';
	//
	// } else if (objectcountsourcelevelspan1 == 0) {
	// var levelsourceCountspan = '<i class="fa fa-level-down fa-2x"
	// aria-hidden="true" style="color: green;"></i>';
	// var levelsourcecountspan1 = '<span style="color: green;">'
	// + objectcountsourcelevelspan1 + '</span>';
	//
	// }

	// document.getElementById("levelsourceCountspan").innerHTML =
	// levelsourceCountspan;
	// document.getElementById("levelsourcecountspan1").innerHTML =
	// levelsourcecountspan1;
	// $('#levelsourceCountspan').show();
	// $('#levelsourcecountspan1').show();
	//	

	// ////////////////////////////////////////////////////////////////////

	// var preval3 = $('#TargetCountSpan').text();
	// var objectcountspan = data[0][2];
	//
	// var objectcounttargetlevelspan1 = objectcountspan - preval3;
	//
	// if (objectcounttargetlevelspan1 > 0) {
	//
	// var objectcountlevelspan = '<i class="fa fa-level-up fa-2x"
	// aria-hidden="true" style="color: red;"></i>';
	// var objectcountlevelspan1 = '<span style="color: red;">+'
	// + objectcounttargetlevelspan1 + '</span>';
	//
	// } else if (objectcounttargetlevelspan1 < 0) {
	// var objectcountlevelspan = '<i class="fa fa-level-down fa-2x"
	// aria-hidden="true" style="color: green;"></i>';
	// var objectcountlevelspan1 = '<span style="color: green;">-'
	// + objectcounttargetlevelspan1 + '</span>';
	//
	// } else if (objectcounttargetlevelspan1 == 0) {
	// var objectcountlevelspan = '<i class="fa fa-level-down fa-2x"
	// aria-hidden="true" style="color: green;"></i>';
	// var objectcountlevelspan1 = '<span style="color: green;">'
	// + objectcounttargetlevelspan1 + '</span>';
	//
	// }

	// document.getElementById("levelTargetCountspan").innerHTML =
	// objectcountlevelspan;
	// document.getElementById("levelTargetcountspan1").innerHTML =
	// objectcountlevelspan1;

	// $('#levelTargetCountspan').show();
	// $('#levelTargetcountspan1').show();
}

function spanvalueagain() {

	// alert("in spanvalue")

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/eventcount4";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json'
	}).done(function(eventcount1) {

		var b = eventcount1;

		spanvaluenewput(b);

	});

}

function spanvaluenewput(b) {

	// var preval1 = $('#objectcountspan').text();
	var objectcountspan = b;

	// var objectcountlevelspan1 = objectcountspan - preval1;
	//
	// if (objectcountlevelspan1 > 0) {
	//
	// var objectcountlevelspan = '<i class="fa fa-level-up fa-2x"
	// aria-hidden="true" style="color: red;"></i>';
	// var objectcountlevelspan1 = '<span style="color: red;">+'
	// + objectcountlevelspan1 + '</span>';
	//
	// } else if (objectcountlevelspan1 < 0) {
	// var objectcountlevelspan = '<i class="fa fa-level-down fa-2x"
	// aria-hidden="true" style="color: green;"></i>';
	// var objectcountlevelspan1 = '<span style="color: green;">-'
	// + objectcountlevelspan1 + '</span>';
	//
	// } else if (objectcountlevelspan1 == 0) {
	// var objectcountlevelspan = '<i class="fa fa-level-down fa-2x"
	// aria-hidden="true" style="color: green;"></i>';
	// var objectcountlevelspan1 = '<span style="color: green;">'
	// + objectcountlevelspan1 + '</span>';
	//
	// }

	$('#objectcountspan').text(objectcountspan);
	// document.getElementById("objectcountlevelspan").innerHTML =
	// objectcountlevelspan;
	// document.getElementById("objectcountlevelspan1").innerHTML =
	// objectcountlevelspan1;
	$('#headerspinner2').hide();
	// $('#objectcountlevelspan').show();
	// $('#objectcountlevelspan1').show();

}
function severityalertcount() {

	var ip = $('#ip_add').val();// all

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	// var serviceUrl = base_url + "/dashboard/dashboardlisting2";
	var serviceUrl = base_url + "/dashboard/dashboardlisting3";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		// processData: false,
		async : true,
		dataType : 'json',
		data : "ip=" + ip,
	}).done(function(data) {
		//console.log("dsds  " + JSON.stringify(data))

		var lowCOUNT = data[0][0][0];
		var midiumCOUNT = data[0][1];
		var highCOUNT = data[0][2];
		var CRITICALCOUNT = data[0][3];
//
//		console.log(lowCOUNT);
//		console.log(CRITICALCOUNT);

		if (CRITICALCOUNT === "" || CRITICALCOUNT === " ") {

			CRITICALCOUNT = 0;
		}
		if (highCOUNT === "" || highCOUNT === " " || highCOUNT === null) {

			highCOUNT = 0;
		}
		if (midiumCOUNT === "" || midiumCOUNT === " " || midiumCOUNT === null) {

			midiumCOUNT = 0;
		}
		if (lowCOUNT === "" || lowCOUNT === " " || lowCOUNT === null) {

			lowCOUNT = 0;
		}

		$('#CriticalAlertCount').text(CRITICALCOUNT);
		$('#headerspinner3').hide();
		$('#HighAlertCount').text(highCOUNT);
		$('#headerspinner4').hide();
		$('#MediumAlertCount').text(midiumCOUNT);
		$('#headerspinner5').hide();
		$('#LowAlertCount').text(lowCOUNT);
		$('#headerspinner7').hide();

	});

}
var callToolTipCreateUser = function(fieldName, status) {

	if (fieldName == "case_Name_duetime") {
		var errorMessage = "<span>Please Enter Due Date<span>";
	} else if (fieldName == "case_summery") {
		var errorMessage = "<span>Please Enter Summary<span>";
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

	if ($('#case_Name_duetime').val().trim() === '') {
		callToolTipCreateUser('case_Name_duetime', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#case_summery').val().trim() === '') {
		callToolTipCreateUser('case_summery', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}

	if (indexError > 0) {

		return false;

	} else {
		return true;

	}

};

// focus out
$('#case_Name_duetime').on('focusout', function() {
	var usertype = $('#case_Name_duetime').val();

	if (usertype == "") {
		callToolTipCreateUser('case_Name_duetime', 'show');
	} else {
		callToolTipCreateUser('case_Name_duetime', 'hide');
	}
});
$('#case_summery').on('focusout', function() {
	var usertype = $('#case_summery').val();

	if (usertype == "") {
		callToolTipCreateUser('case_summery', 'show');
	} else {
		callToolTipCreateUser('case_summery', 'hide');
	}
});
