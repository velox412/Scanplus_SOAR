$(function() {
	var doughnutChartCanvas = $("#doughnutChart").get(0).getContext("2d");
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/rcaSourceIpList";
	// alert('okj')
	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json'
			})
			.done(
					function(data) {

						// alert(JSON.stringify(data))
						var src_ipdada = data[0]['srcip'];

						var myJSON = JSON.stringify(src_ipdada);
						// alert( myJSON)
						var i;
						var text1;
						var all1 = new Array();
						var name1 = new Array();
						for (i = 0; i < src_ipdada.length; i++) {
							// text1 = dest_portdata[i]['y'] ;

							all1[i] = src_ipdada[i]['y'];
							name1[i] = src_ipdada[i]['name']

						}

						var doughnutPieDatadevicetype = {
							datasets : [ {
								data : all1,
								backgroundColor : [ 'rgba(255, 99, 132, 0.5)',
										'rgba(75, 192, 192, 0.5)',
										'rgba(54, 162, 235, 0.5)',
										'rgba(255, 206, 86, 0.5)',
										'rgba(153, 102, 255, 0.5)',
										'rgba(255, 159, 64, 0.5)',
										'rgba(55, 157, 60, 0.5)',
										'rgba(252, 195, 45, 0.5)',
										'rgba(205, 217, 44, 0.5)',
										'rgba(155, 160, 34, 0.5)',
										'rgba(135, 130, 32, 0.5)' ],
								borderColor : [ 'rgba(255, 99, 132, 0.5)',
										'rgba(75, 192, 192, 0.5)',
										'rgba(54, 162, 235, 0.5)',
										'rgba(255, 206, 86, 0.5)',
										'rgba(153, 102, 255, 0.5)',
										'rgba(255, 159, 64, 0.5)',
										'rgba(55, 157, 60, 0.5)',
										'rgba(252, 195, 45, 0.5)',
										'rgba(205, 217, 44, 0.5)',
										'rgba(155, 160, 34, 0.5)',
										'rgba(135, 130, 32, 0.5)' ],
							} ],

							// These labels appear in the legend and in the
							// tooltips when hovering different arcs
							labels : name1
						};
						var doughnutChart = new Chart(
								doughnutChartCanvas,
								{
									type : 'doughnut',
									data : doughnutPieDatadevicetype,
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
												fontSize : 12,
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
												var res = s.substring(0, s2);
												// alert(s)
												onclickInfo(s);
											},
										},
										title : {
											display : true,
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
											$("#doughnutChart").css(
													"cursor",
													elements[0] ? "pointer"
															: "default");
										},
										onClick : function(e) {
											var activePoints = doughnutChart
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
												//console.log(url);
												// alert(label);
												onclickInfo(label);
											}
										}

									},
								});

					});
	
	$(function() {
		// alert('ok')
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/rcaeventdatailslist";
		// serviceUrl = "getEventData11";
		// alert(serviceUrl)
		$.ajax({
			type : 'POST',
			url : serviceUrl,
			dataType : 'json',
		// data : "ip=" + "all"
		}).done(function(data) {
			// alert(data)
			var a = $("#EventAllDetails").DataTable({

				"paging" : false,
				"ordering" : false,
				"info" : false,
				"searching" : false,
				"scrollX" : false,
				"scrollY" : false,
				
//				"scrollCollapse" : true,
				data : data,

			});
			// a.buttons().container().appendTo("#dataTable1_wrapper
			// .col-md-6:eq(0)")
		});
	});
});
function eventDetails11(user) {

//	 alert(user)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/dashboard/eventlisting_ruleRca/" + user;

}
function onclickInfo(name) {
	//alert(name)
	// alert(data1)
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/rcaSourceIPView";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "sip=" + name
	// + "&data=" + data1
	}).done(function(data) {
			//alert("rcaSourceIPView "+data)
//		var html = 'Source IP Summary';
//		document.getElementById("detailsHead").innerHTML = html;

		$('#onClickDataTableDiv').show();
		$('#onLoadDataTableDiv').hide();
		$('#onClickDataTable1').hide();
		document.getElementById("onClickDataTable").scrollIntoView();
		$('#onClickDataTable').DataTable().destroy();
		
		var a = $("#onClickDataTable").DataTable(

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
								title : "Action"
							},

							{
								data : 'date',
								title : "Date and Time"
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
								title : "Magnitude",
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

									var per = data + "%";
									if (data > 71) {

										return type === 'display' ?
										// '<progress
										// class="progress-bar-danger"
										// style="width:
										// 100%;height:
										// 20px;color:red"
										// value="' +90+'"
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
										//console.log(data)
										return type === 'display' ? '<div class="progress">'
												+ '<div class="progress-bar bg-warning" role="progressbar" style="width:'
												+ per
												+ '" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'
												+ '</div>'

												: data;
									}
								}
							},

							{
								data : 'sourceport',
								title : "Source Port"
							}, {
								data : 'destionport',
								title : "Destination Port"
							}, {
								data : 'param',
								title : "Param"
							}, {
								data : 'value',
								title : "Value"
							}, {
								data : 'count',
								title : "Count"
							}, {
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
							},

					],
					"order" : [ [ 1, "desc" ] ],
					lengthChange : !1,
					pageLength : 10,
					lengthChange : false,
					lengthMenu : [ [ 10, 50, 100, -1 ],
							[ 10, 50, 100, "All" ] ],
					retrieve : true,

					data : data,
					fixedColumns : true,
					columnDefs : [
							{
								"width" : 20,
								"targets" : 0
							},
							{
								"targets" : [ 12, 13, 14,
										15 ],
								"visible" : false,
								"searchable" : false,
							},
							{
								"targets" : [ 0, 1, 2, 3,
										4, 5, 6, 7, 8, 11 ],
								"visible" : true,
								render : function(data,
										type, row) {

									return (data == 'NA' || data == 'na') ? '-'
											: data
								},

							},
							{

								"targets" : [ 9, 10 ],

								"render" : function(data,
										type, full, meta) {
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
					language : {

						search : 'Search:',

					},
					scrollX : true,
					dom : 'Blfrtip',
					buttons : [
							{
								extend : 'excelHtml5',
								title : 'Event Summary For All Devices Report',
								className : 'btn btn-primary m-t-10',
								exportOptions : {
									columns : [ 12, 13, 14,
											2, 3, 4, 5, 7,
											8, 9, 10, 11,
											15 ],
								}

							},
							{
								extend : 'pdfHtml5',
								title : 'Event Summary For All Devices Report',
								pageSize : 'A0',
								className : 'btn btn-primary m-t-10',
								// orientation :
								// 'landscape',
								exportOptions : {
									columns : [ 12, 13, 14,
											2, 3, 4, 5, 7,
											8, 9, 10, 11,
											15 ],
								}

							},
							{
								extend : 'copyHtml5',
								title : 'Event Summary For All Devices Report',
								className : 'btn btn-primary m-t-10',
								exportOptions : {
									columns : [ 12, 13, 14,
											2, 3, 4, 5, 7,
											8, 9, 10, 11,
											15 ],
								}

							},
							{
								extend : 'csvHtml5',
								title : 'Event Summary For All Devices Report',
								className : 'btn btn-primary m-t-10',
								exportOptions : {
									columns : [ 12, 13, 14,
											2, 3, 4, 5, 7,
											8, 9, 10, 11,
											15 ],
								}

							},

					],

				});

	});

}
$(document)
.ready(
		function(){
			//alert("inside onload")
			getAllEventListing("all", "all");
			
			// var serviceUrl = "addNewUser";
			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/"
					+ l.pathname.split('/')[1];
			var serviceUrl = base_url
					+ "/dashboard/getSourceIp";
			// var getType = 'getType';

			$
					.ajax({
						url : serviceUrl,
						type : 'POST',
						dataType : 'json'

					})
					.done(
							function(data) {
							 //alert("IP Address: " + data);
								var d = data;
								// alert(d);
								var length = d.length;
								var html = '<select id="type"  class="form-control"  style="height:36px; border: 1px  solid  #6c757d;"data-toogle="tooltip" name="type" onchange="getSubType()">';
								html += '<option value="-1">Select Type</option>';
								for (var i = 0; i < length; i++) {

									// alert("select"+d[i])
									html += '<option value="' + d[i]
											+ '">' + d[i] + '</option>';
								}
								html += "</select>";
								document.getElementById("typeDiv").innerHTML = html;

							});

		});
		
function getAllEventListing(value, type) {
//alert('value ' + value + " ## " + type);
//alert('value1'+value)
$('#headerspinner').show();
// var service_url = "getAllEventListing";
var l = window.location;
var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
var serviceUrl = base_url + "/dashboard/getSuspiciousListing";
$
		.ajax({
			url : serviceUrl,
			type : 'post',
			data : "value=" + value + "&ip=" + "all",
			dataType : 'json',
			success : function(data) {
				// alert(JSON.stringify(data));
				// alert(data.length)

				$('#headerspinner').hide();
				var l = window.location;
				var base_url = l.protocol + "//" + l.host + "/"
						+ l.pathname.split('/')[1];
				var serviceUrl = base_url
						+ "/dashboard/dashboardTitle";
				$
						.ajax({
							url : serviceUrl,
							type : 'post',
							dataType : 'json',
							data : "ip=" + "all",
						})
						.done(
								function(data) {
									if (type === "all") {
										document.getElementById("hrs").innerHTML = " "
												+ data[2] + " - " + data[1];

									} else if (type === "Hr") {
										document.getElementById("hrs").innerHTML = value;

									} else {
										var lable = value.split('#');
										document.getElementById("hrs").innerHTML = lable[0];
									}
								});
				

				function format(data) {
					//alert(data)

					if (data.ioc !== 'NA') {
						return '<div class="details-container">'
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
					} else {
						return '<div class="details-container">'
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
								+ '<td class="title" style="border-right:none">Insertion Time:</td>'
								+ '<td class="text-wrap width-100" style="border-right:none">'
								+ data.insertionTime
								+ '</td>'
								+ '</tr>'
								+ '<tr>'
								+ '<td class="title" style="border-right:none">Rule Detection Time:</td>'
								+ '<td class="text-wrap width-100" style="border-right:none">'
								+ data.ruleDetectionTime
								+ '</td>'
								+ '</tr>'
								+ '<tr>'
								+ '<td class="title" style="border-right:none">Rule Match:</td>'
								+ '<td class="text-wrap width-100" style="border-right:none">'
								+ data.rulematch
								+ '</td>'
								+ '</tr>'
								+ '<tr>'
								+ '<td class="title" style="border-right:none">Reputation Score:</td>'
								+ '<td class="text-wrap width-100" style="border-right:none">'
								+ data.scoreReputation
								+ '</td>'
								+ '</tr>'
								+ '<tr>'
								+ '<td class="title" style="border-right:none">Severity Level:</td>'
								+ '<td class="text-wrap width-100" style="border-right:none">'
								+ data.severityLevel
								+ '</td>'
								+ '</tr>'
								+ '<tr>'
								+ '<td class="title" style="border-right:none">Threat Level:</td>'
								+ '<td class="text-wrap width-100" style="border-right:none">'
								+ data.threatLevel
								+ '</td>'
								+ '</tr>'
								+ '<tr>'
								+ '<td class="title" style="border-right:none">Protocol Type:</td>'
								+ '<td class="text-wrap width-100" style="border-right:none">'
								+ data.protocolType
								+ '</td>'
								+ '</tr>'
								+ '<tr>'
								+ '<td class="title" style="border-right:none">Action Taken:</td>'
								+ '<td class="text-wrap width-100" style="border-right:none">'
								+ data.actionTaken
								+ '</td>'
								+ '</tr>'
								+ '</table>' + '</div>';
					}
				}
				;

			
				var table = $('#windowsAllDetails1').DataTable();
				// table.clear().destroy();
				if (table != null) {
					table.clear();
					table.destroy();
					var tableId = "#windowsAllDetails1";
					$(tableId + "").empty();
					// $(tableId + " thead").empty();
				}

			
				//console.log(data);
				table = $("#windowsAllDetails1")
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
												title : "Action"
											},

											{
												data : 'date',
												title : "Date and Time"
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
												title : "Magnitude",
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

													var per = data + "%";
													if (data > 71) {

														return type === 'display' ?
														// '<progress
														// class="progress-bar-danger"
														// style="width:
														// 100%;height:
														// 20px;color:red"
														// value="' +90+'"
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
														//console.log(data)
														return type === 'display' ? '<div class="progress">'
																+ '<div class="progress-bar bg-warning" role="progressbar" style="width:'
																+ per
																+ '" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'
																+ '</div>'

																: data;
													}
												}
											},

											{
												data : 'sourceport',
												title : "Source Port"
											}, {
												data : 'destionport',
												title : "Destination Port"
											}, {
												data : 'param',
												title : "Param"
											}, {
												data : 'value',
												title : "Value"
											}, {
												data : 'count',
												title : "Count"
											}, {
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
											}
											/*, {
												data : 'rawmessage',
												title : 'Raw Message'
											},*/

									],
									"order" : [ [ 1, "desc" ] ],
									lengthChange : !1,
									pageLength : 10,
									lengthChange : false,
									lengthMenu : [ [ 10, 50, 100, -1 ],
											[ 10, 50, 100, "All" ] ],
									retrieve : true,

									data : data,
									fixedColumns : true,
									columnDefs : [
											{
												"width" : 20,
												"targets" : 0
											},
											{
												"targets" : [ 12, 13, 14,
														15 ],
												"visible" : false,
												"searchable" : false,
											},
											{
												"targets" : [ 0, 1, 2, 3,
														4, 5, 6, 7, 8, 11 ],
												"visible" : true,
												render : function(data,
														type, row) {

													return (data == 'NA' || data == 'na') ? '-'
															: data
												},

											},
											{

												"targets" : [ 9, 10 ],

												"render" : function(data,
														type, full, meta) {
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
									language : {

										search : 'Search:',

									},
									scrollX : true,
									dom : 'Bfrtip',
									buttons : [
											{
												extend : 'excelHtml5',
												title : 'Event Summary For All Devices Report',
												className : 'btn btn-primary m-t-10',
												exportOptions : {

													columns : [ 0, 2, 3,
															4, 5, 6, 7, 8,
															11, 12, 13, 14,
															15 ]
												// columns : [ 16 ]
												// columns : [ 12, 13, 14,
												// 2, 3, 4, 5, 7,
												// 8, 9, 10, 11,
												// 15 ,16],

												},

											},
											
											  { extend : 'pdfHtml5', 
												title :  'Event Summary For All  Devices Report', 
												pageSize : 'A0', 
												className : 'btn btn-primary m-t-10', 
												// orientation : // 'landscape',
											  exportOptions : {
												  columns : [ 0, 2, 3,
														4, 5, 6, 7, 8,
														11, 12, 13, 14,
														15 ], } },
											 
											{
												extend : 'copyHtml5',
												title : 'Event Summary For All Devices Report',
												className : 'btn btn-primary m-t-10',
												exportOptions : {
													columns : [ 0, 2, 3,
															4, 5, 6, 7, 8,
															11, 12, 13, 14,
															15 ]
												// columns : [ 12, 13, 14,
												// 2, 3, 4, 5, 7,
												// 8, 9, 10, 11,
												// 15 ],
												},

											},
											{
												extend : 'csvHtml5',
												title : 'Event Summary For All Devices Report',
												className : 'btn btn-primary m-t-10',
												exportOptions : {
													columns : [ 0, 2, 3,
															4, 5, 6, 7, 8,
															11, 12, 13, 14,
															15 ]

												// columns : [ 12, 13,
												// 14,
												// 2, 3, 4, 5, 7,
												// 8, 9, 10, 11,
												// 15 ],

												},

											},

											/*{
												extend : 'csvHtml5',
												title : 'Event Summary For All Devices Report',
												text : 'Download Log',
												className : 'btn btn-primary m-t-10',
												exportOptions : {
													columns : [ 16 ]
												}
											}*/

									],
									select : true

								});
				$('#windowsAllDetails1 tbody').on('click',
						'td.details-control', function() {
							// alert('ok')
						//	console.log(JSON.stringify(this));
							var tr = $(this).closest('tr');
						//	console.log(JSON.stringify(tr));
							// alert(JSON.stringify(tr))
							var row = table.row(tr);
							// alert(row)
						//	console.log(row.child);
							if (row.child.isShown()) {
								tr.next('tr').removeClass('details-row');
								row.child.hide();
								tr.removeClass('shown');
							} else {
								// alert('data')
								row.child(format(row.data())).show();
								tr.next('tr').addClass('details-row');
								tr.addClass('shown');
							}
						});

			}

		});
/*$(function() {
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
				data : "ip=" + "all",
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
												console.log(e._index)
												var x_value = this.data.labels[e._index];
												var y_value = this.data.datasets[0].data[e._index];
												console.log(x_value);
												console.log(y_value);
												// alert(x_value)
												// alert(y_value)
												getAllEventListing(x_value,
														"Hr");
											}
										},
									});
						}

					});
});*/

}
/*function viewsourceip(source_ip) {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/dashboard/sourcelisting_ip/"
			+ source_ip;
}*/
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
function subtypemulti() {
	$("#subType")
			.multiselect(
					{
						buttonWidth : '100%',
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