window.onload = function() {
	var rule = $('#rule').val();
	var ip = $('#ip_add').val();
	// alert($('#rule').val())
	var rule = $('#rule').val();
	var ip = $('#ip_add').val();

	if (ip === "all") {
		// alert('if')
		var html2 = '<Center>All Events </Center>';
	} else {
		// alert('els')

		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/ipchartdashboardhrs";
		// var serviceUrl = "BarChartsWindowEventLog";
		$.ajax({
			type : 'POST',
			url : serviceUrl,
			dataType : 'json',
			data : "ip=" + ip + "&rule=" + rule,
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
					var multiAreaData = {
						labels : [ date_1, date_2, date_3, date_4, date_5,
								date_6, date_7, date_8, date_9, date_10,
								date_11, date_12, date_13, date_14, date_15,
								date_16, date_17, date_18, date_19, date_20,
								date_21, date_22, date_23, date_24 ],
						datasets : [ {
							label : 'Total Events',
							data : [ eventcount1, eventcount2, eventcount3,
									eventcount4, eventcount5, eventcount6,
									eventcount7, eventcount8, eventcount9,
									eventcount10, eventcount11, eventcount12,
									eventcount13, eventcount14, eventcount15,
									eventcount16, eventcount17, eventcount18,
									eventcount19, eventcount20, eventcount21,
									eventcount22, eventcount23, eventcount24 ],
							backgroundColor : [ 'rgba(20,163,127,0.4)',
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
							// 'rgba(255, 99, 132, 0.2)'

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

					var multiAreaOptions = {
						legend : {
							// legendTemplate: "<ul
							// class=\"<%=name.toLowerCase()%>-legend\"><% for
							// (var
							// i=0; i<segments.length; i++){%><li><span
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
						plugins : {
							filler : {
								propagate : true
							}
						},
						scales : {
							yAxes : [ {
								gridLines : {
									color : "rgba(204, 204, 204,0.1)"
								}
							} ],
							xAxes : [ {
								gridLines : {
									color : "rgba(204, 204, 204,0.1)"
								}
							} ]
						}
					// legend: {
					// // legendTemplate: "<ul
					// class=\"<%=name.toLowerCase()%>-legend\"><% for (var i=0;
					// i<segments.length; i++){%><li><span
					// style=\"background-color:<%=segments[i].fillColor%>\"></span><%if(segments[i].label){%><%=segments[i].label%><%}%></li><%}%></ul>",
					//									      
					// display: true,
					// position: "right",
					// labels: {
					// fontColor: "white",
					// fontSize: 8,
					// usePointStyle:true,
					// boxWidth: 7,
					//
					// },
					// },
					// plugins: {
					// filler: {
					// propagate: true
					// }
					// },
					// elements: {
					// point: {
					// radius: 0
					// }
					// },
					// scales: {
					// xAxes: [{
					// gridLines: {
					//							        	
					// color : "rgba(204, 204, 204,0.1)"
					// }
					// }],
					// yAxes: [{
					// gridLines: {
					// color : "rgba(204, 204, 204,0.1)"
					// }
					// }]
					// }

					}
					if ($("#lineChartsourceiphrs").length) {
						var multiAreaCanvas = $("#lineChartsourceiphrs").get(0)
								.getContext("2d");
						var multiAreaChart = new Chart(multiAreaCanvas, {
							type : 'bar',
							data : multiAreaData,
							options : multiAreaOptions
						});
					}
				});

		var l = window.location;

		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/dashboardipdetails";
		// var getSource = 'getUsernameForReport';

		$.ajax({
			url : serviceUrl,
			type : 'POST',
			dataType : 'json',
			data : "ip=" + ip

		}).done(function(data) {
			// alert("User NAme: " + JSON.stringify(data))
			// alert(data[0].domain_ip)
			// document.getElementById("domain_ip").innerHTML =
			// data[0].domain_ip;
			document.getElementById("ipaddress").innerHTML = data[0].ip;
			document.getElementById("device_type").innerHTML = data[0].device;
			document.getElementById("branch_name").innerHTML = data[0].branch;
			document.getElementById("city").innerHTML = data[0].city;
			document.getElementById("region").innerHTML = data[0].region;
			document.getElementById("cust").innerHTML = data[0].cust;
			document.getElementById("subcust").innerHTML = data[0].subcust;

		});

		// alert(ip==="")
		// alert(rule)
		if (ip === "") {
			var html2 = '<Center>Events Of ' + rule + '</Center>';
			$('#ipwisedata').hide();

		} else {

			var html = '<Center>Details of Hosts </Center>';
			var html2 = '<Center>Event of Hosts- ' + ip + '</Center>';
			var html1 = '<Center>24 Hrs Event Summary- ' + ip + '</Center>';
			// document.getElementById("details").innerHTML = html;
			document.getElementById("detailschartHead2").innerHTML = html;
			document.getElementById("detailschartHead1").innerHTML = html1;
			document.getElementById("detailsHead").innerHTML = html2;
			$('#ipwisedata').show();

		}
	}
	var l = window.location;

	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/getDeviceIP";
	// var getSource = 'getUsernameForReport';

	$.ajax({
		url : serviceUrl,
		type : 'POST',
		dataType : 'json'

	}).done(function(data) {
		// alert("User NAme: " + data)
		var d = data;
		$("#ip_addresshidden1").val(d);

	});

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
	var serviceUrl = base_url + "/dashboard/dashboardlistingactionRca";
	// serviceUrl = "getEventData11";
	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				// processData: false,
				async : true,
				dataType : 'json',
				data : "ip=" + ip + "&rule=" + rule
			})
			.done(
					function(data) {

						// document.getElementById("ipaddress").innerHTML =
						// data[0]['ip'];
						// document.getElementById("device_type").innerHTML =
						// data[0]['device'];
						// document.getElementById("branch_name").innerHTML =
						// data[0]['branch'];

						// alert(JSON.stringify(data[0]['ip']));

						function format(data) {

							if (data.ioc !== 'NA') {
								return '<div class="details-container" >'
										+ '<table cellpadding="5" cellspacing="0" border="0" class="details-table">'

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

										+ '<tr>'
										+ '<td class="title" style="border-right:none">IOC:</td>'
										+ '<td class="text-wrap width-100" style="border-right:none">'
										+ data.ioc + '</td>' + '</tr>'

										+ '</table>' + '</div>';
							}
							// // alert(data)
							//							
							else {
								return '<div class="details-container" >'
										+ '<table cellpadding="5" cellspacing="0" border="0" class="details-table">'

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
										+ data.msg + '</td>' + '</tr>'

										+ '</table>' + '</div>';
							}
						}
						;
						var a = $("#windowsAllDetails1")
								.DataTable(
										{

											columns : [
													{
														className : 'details-control',
														defaultContent : '',
														data : null,
														orderable : false
													},
													{
														data : 'action',
														title : 'Action'
													},
													{
														data : 'date',
														title : 'Date & Time'
													},
													{
														data : 'rule',
														title : 'Rule'
													},
													{
														data : 'sourceip',
														title : 'Source IP'
													},
													{
														data : 'destionip',
														title : 'Destination'
													},
													{
														data : 'level',
														render : function(data,
																type, row, meta) {

															// var num = "100%";
															// var
															// result="style='width:
															// 100%' ";
															//					                 
															//					                   
															// var
															// color="class='progress-bar
															// progress-bar-danger'";
															// alert(data)

															var per = data
																	+ "%";
															if (data > 71) {

																return type === 'display' ?
																// '<progress
																// class="progress-bar-danger"
																// style="width:
																// 100%;height:
																// 20px;color:red"
																// value="'
																// +90+'"
																// max="100"></progress>'
																// "<div
																// class='progress
																// progress-small'>"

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
														data : 'param',
														title : 'Param'
													}, {
														data : 'value',
														title : 'Value'
													}, {
														data : 'count',
														title : 'Count'
													},

													{
														data : 'ip',
														title : 'Log Source'
													}, {
														data : 'device',
														title : 'Device Type'
													}, {
														data : 'branch',
														title : 'Branch Name'
													}, {
														data : 'msg',
														title : 'Message'
													}, ],
											"order" : [ [ 1, "desc" ] ],
											lengthChange : !1,
											pageLength : 10,
											lengthChange : false,
											lengthMenu : [ [ 10, 50, 100, -1 ],
													[ 10, 50, 100, "All" ] ],
											retrieve : true,
											dom : 'Blfrtip',
											scrollX : true,
											data : data,
											fixedColumns : true,
											columnDefs : [
													{
														"width" : 30,
														"targets" : 0
													},
													{
														"targets" : [ 10, 11,
																12, 13 ],
														"visible" : false,
														"searchable" : false,
													},
													{
														"targets" : [ 0, 1, 2,
																3, 4, 5, 6 ],
														"visible" : true,
														render : function(data,
																type, row) {

															return (data == 'NA' || data == 'na') ? '-'
																	: data
														},

													},

													{

														"targets" : [ 7, 8 ],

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
											buttons : [
													{
														extend : 'excelHtml5',
														title : 'Event Summary Report',
														className : 'btn btn-primary m-t-10',
														exportOptions : {
															columns : [ 10, 11,
																	12, 2, 3,
																	4, 5, 7, 8,
																	9, 13 ],
														}

													},
													{
														extend : 'pdfHtml5',
														title : 'Event Summary Report',
														pageSize : 'A0',
														className : 'btn btn-primary m-t-10',
														// orientation :
														// 'landscape',
														exportOptions : {
															columns : [ 10, 11,
																	12, 2, 3,
																	4, 5, 7, 8,
																	9, 13 ],
														}

													},
													{
														extend : 'copyHtml5',
														title : 'Event Summary Report',
														className : 'btn btn-primary m-t-10',
														exportOptions : {
															columns : [ 10, 11,
																	12, 2, 3,
																	4, 5, 7, 8,
																	9, 13 ],
														}

													},
													{
														extend : 'csvHtml5',
														title : 'Event Summary Report',
														className : 'btn btn-primary m-t-10',
														exportOptions : {
															columns : [ 10, 11,
																	12, 2, 3,
																	4, 5, 7, 8,
																	9, 13 ],
														}

													},

											],
											select : true,
											language : {

												search : 'Search:',

											},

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
}
function suggestiopnDetails(ip11, srip11, threat11, protocol11, srport11,
		destip11, destport11, param11, sr11) {

	// alert('C:\\program files\\run')
	// alert(ip11)
	// alert(srip11)
	// alert(threat11)
	// alert(protocol11)
	// alert(srport11)
	// alert(destip11)
	// alert(destport11)
	// alert(escape(param11))
	// alert(sr11)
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
	// alert($('#event_threathidden').val())
	var l = window.location;

	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboardgetactionname";
	// var getSource = 'getUsernameForReport';

	$
			.ajax(
					{
						url : serviceUrl,
						type : 'POST',
						dataType : 'json',
						data : "event_threat=" + $('#event_threathidden').val()
								+ "&param=" + $('#paramhidden').val()

					})
			.done(
					function(data) {
						// alert("User NAme: " + data)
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
												// filter: '<li
												// class="multiselect-item
												// multiselect-filter"><div
												// class="input-group
												// mb-3"><div
												// class="input-group-prepend"><span
												// class="input-group-text"><i
												// class="fa
												// fa-search"></i></span></div><input
												// class="form-control
												// multiselect-search"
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
			// alert($('#ip_addresshidden').val())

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
