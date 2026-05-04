//var refreshParam = 6000000;
//setInterval(function () {
//
//    getAllEventListing("all", "all");
//  //  Hourlygraph();
//
//
//}, refreshParam);
$(function() {

	tablechildparentdataput();

	var html = '<font style="font-size: 13px">All Event Dashboard</font>';
	document.getElementById("b1").innerHTML = html;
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

	getthreats();
	zoomablechart();
	countttt = 0;

	var finalhtml10 = "";

	for (let d = 0; d < 24; d++) {

		var html10 = '<option value="0' + d + '">0' + d + '</option>';

		finalhtml10 += html10;

	}

	document.getElementById("buisnessfromhours").innerHTML = finalhtml10;
	document.getElementById("buisnesstohours").innerHTML = finalhtml10;

	$("#buisnessdays").multiselect({
		buttonWidth : '100%',
		includeSelectAllOption : true,
		enableFiltering : false,
		enableHTML : true,

	});

	TopUserBarChart();

});

$(document)
		.ready(
				function() {
					getAllEventListing("all", "all");
					// var serviceUrl = "addNewUser";
					var l = window.location;
					var base_url = l.protocol + "//" + l.host + "/"
							+ l.pathname.split('/')[1];
					var serviceUrl = base_url
							+ "/geographicaldashboard/getType";
					// var getType = 'getType';

					$
							.ajax({
								url : serviceUrl,
								type : 'POST',
								dataType : 'json'

							})
							.done(
									function(data) {
										// alert("Type Names: " + data);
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
function getSubType() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/geographicaldashboard/getSubType";
	// var getSubType = 'getSubType';
	var type = $('#type').val();
	// alert("Type val:"+type)
	$
			.ajax({
				url : serviceUrl,
				type : 'POST',
				data : "type=" + type,
				dataType : 'json'

			})
			.done(
					function(data) {
						// alert("Sub Type Names: " + data);
						var d = data;
						// alert(d);
						// onchange="getAllEventListing()
						var length = d.length;
						var html = '<select id="subType"  style="color: white;height:36px;border: 1px  solid  #6c757d;"  data-toogle="tooltip" name="subType" multiple="multiple" >';

						for (var i = 0; i < length; i++) {
							html += '<option value="' + d[i] + '">' + d[i]
									+ '</option>';
						}
						html += '</select>';
						document.getElementById("subTypeDiv").innerHTML = html;
						// alert('subtype div change');
						subtypemulti();
					});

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

var callToolTip3 = function(fieldName, status) {
	if (fieldName === "type") {
		var errorMessage = "<span> Select Type  <span>";
	} else if (fieldName === "subType") {
		var errorMessage = "<span> Select Sub Type <span>";
	}
	$("#" + fieldName).tooltip({
		trigger : 'manual',
		placement : 'top',
		title : errorMessage,
		animation : true,
		delay : 1000,
		html : true
	});

	if (status === "show") {

		$("#" + fieldName).tooltip('show');

	} else {
		$("#" + fieldName).tooltip('hide');
	}
};

function filterCheck() {
	indexError = 0;

	if ($('#subType').find(":selected").text() === ""
			|| $('#subType').val().trim() === '-1'
			|| $('#subType').val().trim() === '') {

		callToolTip3('subType', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} else {
		callToolTip3('subType', 'hide');
	}

	if ($('#type').val().trim() === '' || $('#type').val().trim() === '-1') {
		callToolTip3('type', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	} else {
		callToolTip3('type', 'hide');
	}

}

$("#applyfilter").click(
		function() {
			// $('#loading').show();
			// alert('ok')
			var type = $("#type").val();
			var subType = $("#subType").val();

			if (type.length < 1 || type === '-1' || subType.length < 1
					|| subType === '-1') {
				// alert("empty");
				getAllEventListing('all', "all");
			} else {
				// var type = $("#type").val();
				// var subType = $("#subType").val();
				var type_subType = type + "#" + subType;
				getAllEventListing(type_subType, type_subType);
			}
			$("#type").val("-1");
			$("#subType option:selected").prop("selected", false);
			$("#subType").multiselect('refresh');
			$("#subType").val("-1");
		});

function actionTakenDetails(ip) {
	// alert("ip == "+ip)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/getactiondetails";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "action_id=" + ip
	}).done(
			function(data) {

				document.getElementById('Date1').innerHTML = $
						.trim(data[0]['Date1']);
				document.getElementById('ip_address1').innerHTML = $
						.trim(data[0]['ip1']);
				document.getElementById('event_param').innerHTML = $
						.trim(data[0]['param1']);
				document.getElementById('event_srip').innerHTML = $
						.trim(data[0]['source_ip1']);
				document.getElementById('event_srport').innerHTML = $
						.trim(data[0]['source_port1']);
				document.getElementById('event_threat').innerHTML = $
						.trim(data[0]['threat1']);
				document.getElementById('event_value').innerHTML = $
						.trim(data[0]['value1']);
				document.getElementById('event_msg').innerHTML = $
						.trim(data[0]['msg1']);
				document.getElementById('takenaction').innerHTML = $
						.trim(data[0]['action1']);
				if (data[0]['action1'] === 'Block Source IP') {
					// alert('if')
					$('#srport1').hide();
					$('#srip1').show();
				} else if (data[0]['action1'] === 'Block Source Port') {
					// alert('else')
					$('#srip1').hide();
					$('#srport1').show();
				} else if (data[0]['action1'] === 'Block User'
						|| data[0]['action1'] === 'Delete User'
						|| data[0]['action1'] === 'Block USB'
						|| data[0]['action1'] === 'Allow USB') {
					$('#srip1').hide();
					$('#srport1').hide();
					// $('#srport1').show();
				} else if (data[0]['action1'] === 'Block Process') {
					$('#srip1').hide();
					$('#srport1').hide();
					// $('#srport1').show();
				}
			});

	$("#actionTakenModel").modal("show");
}
function getAllEventListing(value, type) {

	// alert('value ' + value + " ## " + type);
	// alert('value1'+value)
	$('#headerspinner').show();
	// var service_url = "getAllEventListing";
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/geographicaldashboard/getAllEventListing";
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
							+ "/dashboard/dashboardunreadevent";
					$
							.ajax({
								url : serviceUrl,
								type : 'post',
								dataType : 'json',
								data : "ip=" + "all",
							})
							.done(
									function(data) {

									//	console.log("show data for table for examine ::::>  " + data);
										if (type === "all") {
											document.getElementById("hrs").innerHTML = " "
													+ data[2] + " - " + data[1];

										} else if (type === "Hr") {
											document.getElementById("hrs").innerHTML = value;

										} else {
											var lable = value.split('#');
											// alert(lable)
											document.getElementById("hrs").innerHTML = lable[0];
											// + " events for " + lable[1];
										}
									});
					// $('#allevent').hide();
					// $('#allevent1').show();

					// $('#windowsAllDetails').hide();
					// $('#windowsAllDetails1').show();
					// $('#windowsAllDetails').DataTable().destroy();

					function format(data) {
						//console.log("second table dattttatatata :::::===>" + JSON.stringify(data));
						// alert(JSON.stringify(data))
						if (data.ioc !== 'NA') {
							return '<div class="details-container">'
									+ '<table cellpadding="5" cellspacing="0" border="0" class="details-table">'
									// + '<tr>'
									// + '<td class="title"
									// style="border-right:none">Domain
									// IP:</td>'
									// + '<td style="border-right:none">'
									// + data.domain_ip
									// + '</td>'
									// + '</tr>'
									// + '<tr>'
									// + '<td class="title"
									// style="border-right:none">Domain
									// Name:</td>'
									// + '<td style="border-right:none">'
									// + data.domain_isp
									// + '</td>'
									// +
									//
									// '</tr>'
									// + '<tr>'
									// + '<td class="title"
									// style="border-right:none">Domain
									// Org:</td>'
									// + '<td style="border-right:none">'
									// + data.domain_org
									// + '</td>'
									// + '</tr>'
									// + '<tr>'
									// + '<td class="title"
									// style="border-right:none"> Domain
									// Country:</td>'
									// + '<td style="border-right:none">'
									// + data.domain_country
									// + '</td>'
									// + '</tr>'
									// + '<tr>'
									// + '<td class="title"
									// style="border-right:none">Domain
									// City:</td>'
									// + '<td style="border-right:none">'
									// + data.domain_city
									// + '</td>'
									// + '</tr>'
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
							var l = window.location;
							var base_url = l.protocol + "//" + l.host + "/"
									+ l.pathname.split('/')[1];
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
									+ data.rule
									+ '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a href="'
									+ base_url
									+ '/admin/CustomParser?name='
									+ data.Raw_message
									+ '">Configure</a>'
									+ '</td>'

									+ '</tr>'
									+ '<tr>'
									+ '<td class="title" style="border-right:none">Reputation Score:</td>'

									+ '<td class="text-wrap width-100" style="border-right:none">'
									+ '<ul style="list-style-type: none;">'
									+ '<li><a href="#">Virus Total : 0</a></li>'
									+ '<li><a href="#">Alienvault : 0</a></li>'
									+ '<li><a href="#">Velox TIP : 0</a></li>'
									+ '<ul>'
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

					// $('#windowsAllDetails1').DataTable().destroy();
					// $('#windowsAllDetails1').show();
					var table = $('#windowsAllDetails1').DataTable();
					// table.clear().destroy();
					if (table != null) {
						table.clear();
						table.destroy();
						var tableId = "#windowsAllDetails1";
						$(tableId + "").empty();
						// $(tableId + " thead").empty();
					}

					// var table = $('#windowsAllDetails1').DataTable();
					// $('#windowsAllDetails1').DataTable().destroy();
				//	console.log("show data for examinnnneee :::>> " + JSON.stringify(data));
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
														//	console.log(data)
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
										dom : 'Bfrtip',
										buttons : [
												{
													extend : 'excelHtml5',
													title : 'Event Summary For All Devices Report',
													className : 'btn btn-primary m-t-10',
													exportOptions : {

														columns : [ 0, 2, 3, 4,
																5, 6, 7, 8, 11,
																12, 13, 14, 15 ]
													// columns : [ 16 ]
													// columns : [ 12, 13, 14,
													// 2, 3, 4, 5, 7,
													// 8, 9, 10, 11,
													// 15 ,16],

													},

												},
												/*
												 * { extend : 'pdfHtml5', title :
												 * 'Event Summary For All
												 * Devices Report', pageSize :
												 * 'A0', className : 'btn
												 * btn-primary m-t-10', //
												 * orientation : // 'landscape',
												 * exportOptions : { columns : [
												 * 0, 2, 3, 4, 5, 6, 7, 8, 11,
												 * 12, 13, 14, 15 ], } },
												 */
												{
													extend : 'copyHtml5',
													title : 'Event Summary For All Devices Report',
													className : 'btn btn-primary m-t-10',
													exportOptions : {
														columns : [ 0, 2, 3, 4,
																5, 6, 7, 8, 11,
																12, 13, 14, 15 ]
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
														columns : [ 0, 2, 3, 4,
																5, 6, 7, 8, 11,
																12, 13, 14, 15 ]

													// columns : [ 12, 13,
													// 14,
													// 2, 3, 4, 5, 7,
													// 8, 9, 10, 11,
													// 15 ],

													},

												},

												{
													extend : 'pdfHtml5',
													title : 'Event Summary For All Devices Report',
													className : 'btn btn-primary m-t-10',
													exportOptions : {

														columns : [ 0, 2, 3, 4,
																5, 6, 7, 8, 11,
																12, 13, 14, 15 ]
													// columns : [ 16 ]
													// columns : [ 12, 13, 14,
													// 2, 3, 4, 5, 7,
													// 8, 9, 10, 11,
													// 15 ,16],

													},

												},
												{
													text : 'JSON',
													className : 'btn btn-primary m-t-10',
													action : function(e, dt,
															button, config) {
														var data = dt.buttons
																.exportData();

														$.fn.dataTable
																.fileSave(
																		new Blob(
																				[ JSON
																						.stringify(data) ]),
																		'Event Summary For All Devices Report.json');
													}
												},
												{
													text : 'RAW',
													className : 'btn btn-primary m-t-10',
													action : function(e, dt,
															button, config) {
														var data = dt.buttons
																.exportData();

														$.fn.dataTable
																.fileSave(
																		new Blob(
																				[ JSON
																						.stringify(data) ]),
																		'Event Summary For All Devices Report.txt');
													}
												},
												{
													text : 'HTML',
													className : 'btn btn-primary m-t-10',
													action : function(e, dt,
															button, config) {
														downloadHtmlReport();

													}
												},

										/*
										 * { extend : 'csvHtml5', title : 'Event
										 * Summary For All Devices Report', text :
										 * 'Download Log', className : 'btn
										 * btn-primary m-t-10', exportOptions : {
										 * columns : [ 16 ] } }
										 */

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
								//console.log(row.child);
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
					data : "ip=" + "all",
				})
				.done(
						function(data) {

							/*
							 * alert("charrrttttttt jsonnn :::> " +
							 * JSON.stringify(data));
							 */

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
												//	console.log(e._index)
													var x_value = this.data.labels[e._index];
													var y_value = this.data.datasets[0].data[e._index];
												//	console.log(x_value);
												//	console.log(y_value);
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
	// alert(document.getElementById('event_threat').innerHTML =
	// $.trim(threat11))
	$("#ip_addresshidden").val(ip11);

	$("#sriphidden").val(srip11);
	$('#protocolhidden').val(protocol11);
	// alert(JSON.stringify($('#event_threathidden').val(threat11)))
	$('#event_threathidden').val(threat11);
	// alert($('#event_threathidden').val())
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
$("#add-btn").click(
		function() {

			// var s = $('#eventName').val();
			// alert($('#eventName').val())

			// var s1 =
			// $('#eventName').val().toString().split(",").join("<br
			// />");

			// document.getElementById("s1").innerHTML = s1;
			// alert(document.getElementById("s1").innerHTML = s1)

			// alert($('#event_threathidden').val())

			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/"
					+ l.pathname.split('/')[1];
			var serviceUrl = base_url + "/dashboard/downloadlog";
			$.ajax(
					{
						url : serviceUrl,
						type : 'POST',
						dataType : 'json',
						data : "event_threat=" + $('#event_threathidden').val()
								+ "&event_name=" + $('#eventName').val()
								+ "&ip=" + $('#ip_addresshidden').val()

					}).done(function(data) {
				// alert(data)
				var s = data;
				// alert(s)
				var s1 = s.toString().split(",").join("<br/>");

				document.getElementById("s1").innerHTML = s1;
			});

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
//	alert(source_ip)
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

function downloadHtmlReport() {
	var d = document.getElementById("windowsAllDetails1");
	var currentdate = new Date();
	var datetime = currentdate.getDate() + "-" + (currentdate.getMonth() + 1)
			+ "-" + currentdate.getFullYear() + "-" + currentdate.getHours()
			+ "-" + currentdate.getMinutes() + "-" + currentdate.getSeconds();

	var l = window.location;

	var reportName = "Event Summary For All Devices";
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/downloadHTML";

	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				data : "htmlString=" + encodeURIComponent(d.outerHTML)
						+ "&name=" + 'eventsummaryforalldevices' + datetime
						+ ".html" + "&reportName=" + reportName

			}).done(function(data) {

		if (data != "fail") {
		}
	});

}

function addmodule() {

	$('#frontpageid').hide();
	$('#Secondpageid').show();
	$('#createdjobdiv').hide();

}

function backmodule() {

	$('#frontpageid').show();
	$('#Secondpageid').hide();
	$('#createdjobdiv').hide();

}

var arraythreatglobal = "";

function getthreats() {

	var finalhtml7 = "";

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboardML/Showallthreats";

	$.ajax({
		type : 'GET',
		url : serviceUrl,
		dataType : 'JSON',
	}).done(
			function(data) {

				let length = data.length;

				var arraythreat = [];
				for (let i = 0; i < length; i++) {

					var threat = data[i][0].threat;

					arraythreat.push(threat);
					//console.log("   ::::::>>  " + arraythreat);

					var html6 = '<option value="' + threat + '">' + threat
							+ '</option>';

					finalhtml7 += html6;

				}

				document.getElementById("threats").innerHTML = finalhtml7;
				arraythreatglobal = arraythreat;

			});

}

var finalhtml1 = "";
let countttt = 0;

function addoverallmodule() {

	var finalhtml7 = "";
	countttt = countttt + 1;

	var threatss = $("#threats").val();

	var html1 = '<tr>';
	html1 += '<td>' + threatss + '</td>';

	html1 += '<td>'

	html1 += '<input type="text" id="Weight' + countttt
			+ '" style="width: 20%" name="mysql_host" class="form-control">';

	html1 += '</td>'

	html1 += '<td>'

	html1 += '<input type="text" id="decay' + countttt
			+ '" style="width: 20%" name="mysql_host" class="form-control">';

	html1 += '</td>'

	html1 += '</tr>';

	finalhtml1 += html1;
	document.getElementById("overallthreatstable_main").innerHTML = finalhtml1;

	var arraythreatglobalindex = arraythreatglobal.indexOf(threatss);
	arraythreatglobal.splice(arraythreatglobalindex, 1);

	for (let i = 0; i < arraythreatglobal.length; i++) {

		var threat = arraythreatglobal[i];

		var html6 = '<option value="' + threat + '">' + threat + '</option>';

		finalhtml7 += html6;

	}

	document.getElementById("threats").innerHTML = finalhtml7;

}

$(function() {
	$('tr.parent').css("cursor", "pointer").attr("title",
			"Click to expand/collapse").click(function() {
		$(this).siblings('.child-' + this.id).toggle(50);
	});
	// $('tr[class^=child-]').hide().children('td');
});

function riskcostm() {

	$('#riskcostDiv').show();
	$('#BusinesshoursDiv').hide();

}

function Businesshours() {

	$('#BusinesshoursDiv').show();
	$('#riskcostDiv').hide();

}

function onclickdisplayofdata(data) {

	function format(data) {
		//console.log("second table dattttatatata :::::===>" + JSON.stringify(data));
		// alert(JSON.stringify(data))
		if (data.ioc !== 'NA') {
			return '<div class="details-container">'
					+ '<table cellpadding="5" cellspacing="0" border="0" class="details-table">'
					// + '<tr>'
					// + '<td class="title"
					// style="border-right:none">Domain
					// IP:</td>'
					// + '<td style="border-right:none">'
					// + data.domain_ip
					// + '</td>'
					// + '</tr>'
					// + '<tr>'
					// + '<td class="title"
					// style="border-right:none">Domain
					// Name:</td>'
					// + '<td style="border-right:none">'
					// + data.domain_isp
					// + '</td>'
					// +
					//
					// '</tr>'
					// + '<tr>'
					// + '<td class="title"
					// style="border-right:none">Domain
					// Org:</td>'
					// + '<td style="border-right:none">'
					// + data.domain_org
					// + '</td>'
					// + '</tr>'
					// + '<tr>'
					// + '<td class="title"
					// style="border-right:none"> Domain
					// Country:</td>'
					// + '<td style="border-right:none">'
					// + data.domain_country
					// + '</td>'
					// + '</tr>'
					// + '<tr>'
					// + '<td class="title"
					// style="border-right:none">Domain
					// City:</td>'
					// + '<td style="border-right:none">'
					// + data.domain_city
					// + '</td>'
					// + '</tr>'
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
			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/"
					+ l.pathname.split('/')[1];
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
					+ data.rule
					+ '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a href="'
					+ base_url
					+ '/admin/CustomParser?name='
					+ data.Raw_message
					+ '">Configure</a>'
					+ '</td>'

					+ '</tr>'
					+ '<tr>'
					+ '<td class="title" style="border-right:none">Reputation Score:</td>'

					+ '<td class="text-wrap width-100" style="border-right:none">'
					+ '<ul style="list-style-type: none;">'
					+ '<li><a href="#">Virus Total : 0</a></li>'
					+ '<li><a href="#">Alienvault : 0</a></li>'
					+ '<li><a href="#">Velox TIP : 0</a></li>'
					+ '<ul>'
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
					+ '</table>'
					+ '</div>';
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

	// var table = $('#windowsAllDetails1').DataTable();
	// $('#windowsAllDetails1').DataTable().destroy();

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
									render : function(data, type, row, meta) {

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

										} else if (data > 56 && data < 71) {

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
									"targets" : [ 12, 13, 14, 15 ],
									"visible" : false,
									"searchable" : false,
								},
								{
									"targets" : [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 11 ],
									"visible" : true,
									render : function(data, type, row) {

										return (data == 'NA' || data == 'na') ? '-'
												: data
									},

								},
								{

									"targets" : [ 9, 10 ],

									"render" : function(data, type, full, meta) {
										// alert(data)
										if (data == 'NA' || data == 'na') {
											return '-';
										} else {
											return "<div class='text-wrap width-100'>"
													+ data + "</div>";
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

										columns : [ 0, 2, 3, 4, 5, 6, 7, 8, 11,
												12, 13, 14, 15 ]
									// columns : [ 16 ]
									// columns : [ 12, 13, 14,
									// 2, 3, 4, 5, 7,
									// 8, 9, 10, 11,
									// 15 ,16],

									},

								},
								/*
								 * { extend : 'pdfHtml5', title : 'Event Summary
								 * For All Devices Report', pageSize : 'A0',
								 * className : 'btn btn-primary m-t-10', //
								 * orientation : // 'landscape', exportOptions : {
								 * columns : [ 0, 2, 3, 4, 5, 6, 7, 8, 11, 12,
								 * 13, 14, 15 ], } },
								 */
								{
									extend : 'copyHtml5',
									title : 'Event Summary For All Devices Report',
									className : 'btn btn-primary m-t-10',
									exportOptions : {
										columns : [ 0, 2, 3, 4, 5, 6, 7, 8, 11,
												12, 13, 14, 15 ]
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
										columns : [ 0, 2, 3, 4, 5, 6, 7, 8, 11,
												12, 13, 14, 15 ]

									// columns : [ 12, 13,
									// 14,
									// 2, 3, 4, 5, 7,
									// 8, 9, 10, 11,
									// 15 ],

									},

								},

								{
									extend : 'pdfHtml5',
									title : 'Event Summary For All Devices Report',
									className : 'btn btn-primary m-t-10',
									exportOptions : {

										columns : [ 0, 2, 3, 4, 5, 6, 7, 8, 11,
												12, 13, 14, 15 ]
									// columns : [ 16 ]
									// columns : [ 12, 13, 14,
									// 2, 3, 4, 5, 7,
									// 8, 9, 10, 11,
									// 15 ,16],

									},

								},
								{
									text : 'JSON',
									className : 'btn btn-primary m-t-10',
									action : function(e, dt, button, config) {
										var data = dt.buttons.exportData();

										$.fn.dataTable
												.fileSave(new Blob([ JSON
														.stringify(data) ]),
														'Event Summary For All Devices Report.json');
									}
								},
								{
									text : 'RAW',
									className : 'btn btn-primary m-t-10',
									action : function(e, dt, button, config) {
										var data = dt.buttons.exportData();

										$.fn.dataTable
												.fileSave(new Blob([ JSON
														.stringify(data) ]),
														'Event Summary For All Devices Report.txt');
									}
								}, {
									text : 'HTML',
									className : 'btn btn-primary m-t-10',
									action : function(e, dt, button, config) {
										downloadHtmlReport();

									}
								},

						/*
						 * { extend : 'csvHtml5', title : 'Event Summary For All
						 * Devices Report', text : 'Download Log', className :
						 * 'btn btn-primary m-t-10', exportOptions : { columns : [
						 * 16 ] } }
						 */

						],
						select : true

					});

	$('#windowsAllDetails1 tbody').on('click', 'td.details-control',
			function() {
				// alert('ok')
			//	console.log(JSON.stringify(this));
				var tr = $(this).closest('tr');
				//console.log(JSON.stringify(tr));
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

function onclickdisplayofdatainbargraph(data) {

	var date_1 = data[0].Date1;
	var date_2 = data[1].Date1;
	var date_3 = data[2].Date1;
	var date_4 = data[3].Date1;
	var date_5 = data[4].Date1;
	var date_6 = data[5].Date1;
	var date_7 = data[6].Date1;
	var date_8 = data[18].Date1;
	var date_9 = data[7].Date1;
	var date_10 = data[8].Date1;
	var date_11 = data[9].Date1;
	var date_12 = data[10].Date1;
	var date_13 = data[11].Date1;
	var date_14 = data[12].Date1;
	var date_15 = data[13].Date1;
	var date_16 = data[14].Date1;
	var date_17 = data[15].Date1;
	var date_18 = data[16].Date1;
	var date_19 = data[17].Date1;

	var eventcount1 = data[0].Count;
	var eventcount2 = data[1].Count;
	var eventcount3 = data[2].Count;
	var eventcount4 = data[3].Count;
	var eventcount5 = data[4].Count;
	var eventcount6 = data[5].Count;
	var eventcount7 = data[6].Count;
	var eventcount8 = data[18].Count;
	var eventcount9 = data[7].Count;
	var eventcount10 = data[8].Count;
	var eventcount11 = data[9].Count;
	var eventcount12 = data[10].Count;
	var eventcount13 = data[11].Count;
	var eventcount14 = data[12].Count;
	var eventcount15 = data[13].Count;
	var eventcount16 = data[14].Count;
	var eventcount17 = data[15].Count;
	var eventcount18 = data[16].Count;
	var eventcount19 = data[17].Count;

	var impacthostdata = [ {
		"name" : date_1,
		"y" : eventcount1
	}, {
		"name" : date_2,
		"y" : eventcount2
	}, {
		"name" : date_3,
		"y" : eventcount3
	}, {
		"name" : date_4,
		"y" : eventcount4
	}, {
		"name" : date_5,
		"y" : eventcount5
	}, {
		"name" : date_6,
		"y" : eventcount6
	}, {
		"name" : date_7,
		"y" : eventcount7
	}, {
		"name" : date_8,
		"y" : eventcount8
	}, {
		"name" : date_9,
		"y" : eventcount9
	}, {
		"name" : date_10,
		"y" : eventcount10
	}, {
		"name" : date_11,
		"y" : eventcount11
	}, {
		"name" : date_12,
		"y" : eventcount12
	}, {
		"name" : date_13,
		"y" : eventcount13
	}, {
		"name" : date_14,
		"y" : eventcount14
	}, {
		"name" : date_15,
		"y" : eventcount15
	}, {
		"name" : date_16,
		"y" : eventcount16
	}, {
		"name" : date_17,
		"y" : eventcount17
	}, {
		"name" : date_18,
		"y" : eventcount18
	}, {
		"name" : date_19,
		"y" : eventcount19
	} ]

	var option1 = {
		type : 'line',
		data : {
			labels : [ date_1, date_2, date_3, date_4, date_5, date_6, date_7,
					date_8, date_9, date_10, date_11, date_12, date_13,
					date_14, date_15, date_16, date_17, date_18, date_19 ],
			datasets : [ {
				label : '# of Event',
				data : [ eventcount1, eventcount2, eventcount3, eventcount4,
						eventcount5, eventcount6, eventcount7, eventcount8,
						eventcount9, eventcount10, eventcount11, eventcount12,
						eventcount13, eventcount14, eventcount15, eventcount16,
						eventcount17, eventcount18, eventcount19 ],
				borderWidth : 2,
				backgroundColor : 'rgba(20,163,127,0.2)',
				borderColor : 'rgba(20,163,127,0.4)',
				fill : true
			} ]
		},
		options : {

			areaOpacity : 0.4,
			scales : {
				yAxes : [ {
					ticks : {
						reverse : false
					}
				} ]
			}
		}
	};

	var bardata = {

		labels : [ date_1, date_2, date_3, date_4, date_5, date_6, date_7,
				date_8, date_9, date_10, date_11, date_12, date_13, date_14,
				date_15, date_16, date_17, date_18, date_19 ],
		datasets : [ {
			label : 'Total Events',
			data : [ eventcount1, eventcount2, eventcount3, eventcount4,
					eventcount5, eventcount6, eventcount7, eventcount8,
					eventcount9, eventcount10, eventcount11, eventcount12,
					eventcount13, eventcount14, eventcount15, eventcount16,
					eventcount17, eventcount18, eventcount19 ],
			backgroundColor : [ 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)'
			// 'rgba(255, 99, 132, 0.2)'

			],
			borderColor : [ 'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)',
					'rgba(20,163,127,0.4)', 'rgba(20,163,127,0.4)' ],
			borderWidth : 1,
			fill : false
		} ]
	};

	if ($("#datehourChart").length) {
		var ctx = document.getElementById("datehourChart");
		// ctx.height = 150;
		let chartStatus = Chart.getChart("datehourChart"); // <canvas> id
		if (chartStatus != undefined) {
			chartStatus.destroy();
		}

		var barChartCanvas = $("#datehourChart").get(0).getContext("2d");

		// This will get the first returned node in the
		// jQuery
		// collection.
		var barChart = new Chart(barChartCanvas, {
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
				onHover : function(event, elements) {
					$("#datehourChart").css("cursor",
							elements[0] ? "pointer" : "default");
				},
				onClick : function(c, i) {
					e = i[0];
					// console.log(e._index)
					var x_value = this.data.labels[e._index];
					var y_value = this.data.datasets[0].data[e._index];
				//	console.log(x_value);
				//	console.log(y_value);
					// alert(x_value)
					// alert(y_value)
					getAllEventListing(x_value, "Hr");
				}
			},
		});
	}

	let chartStatus1 = Chart.getChart("chartJSContainer"); // <canvas> id
	if (chartStatus1 != undefined) {
		chartStatus1.destroy();
	}

	var lineCanvas = document.getElementById("chartJSContainer");

	var ctx = lineCanvas.getContext('2d');
	var lineChart = new Chart(ctx, option1);

	if ($("#pieCharthost").length) {
		var pieCharthostCanvas6 = $("#pieCharthost").get(0).getContext("2d");

		let chartStatus2 = Chart.getChart("pieCharthost"); // <canvas> id
		if (chartStatus2 != undefined) {
			chartStatus2.destroy();
		}

		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		for (i = 0; i < impacthostdata.length; i++) {

			all[i] = impacthostdata[i]['y'];
			name[i] = impacthostdata[i]['name'] + ' (' + impacthostdata[i]['y']
					+ ')'
		}

		var doughnutPiehostData7 = {
			datasets : [ {

				data : all,
				backgroundColor : [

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
						cutout : '40%',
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
								$("#pieCharthost").css("cursor",
										elements[0] ? "pointer" : "default");
							},
							onClick : function(e) {
								var activePoints = pieCharthost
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

		ConvertToTable(impacthostdata);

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

}

function onclickDatadeletion() {

	var data = [];

	for (var i = 0; i < 20; i++) {

		var randomdate = (new generateRandomDate()).toLocaleDateString('en-US');

		data.push({
			Count : Math.floor(Math.random() * 46000),
			Date1 : randomdate
		});
	}

	/*
	 * var data = [ { "Count" : 358382, "Date1" : "10-11Hr" }, { "Count" :
	 * 110618, "Date1" : "11-12Hr" }, { "Count" : 358779, "Date1" : "12-13Hr" }, {
	 * "Count" : 418382, "Date1" : "13-14Hr" }, { "Count" : 7893, "Date1" :
	 * "14-15Hr" } ];
	 */

	var data1 = [
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "Delete",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "Delete",
				"branch" : "NA",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.56.1\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"16\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.56.1",
				"level" : 85,
				"ip" : "192.168.56.1",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "NA"
			},
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "Delete",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "Delete",
				"branch" : "Delete",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.0.201\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"17\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.0.201",
				"level" : 85,
				"ip" : "192.168.0.201",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "fortigate"
			} ];

	onclickdisplayofdata(data1);
	onclickdisplayofdatainbargraph(data);

}

function onclickLogonSuccess() {

	var data = [];

	for (var i = 0; i < 20; i++) {

		var randomdate = (new generateRandomDate()).toLocaleDateString('en-US');

		data.push({
			Count : Math.floor(Math.random() * 46000),
			Date1 : randomdate
		});
	}

	var data1 = [
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "Delete",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "LogonSuccess",
				"branch" : "NA",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.56.1\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"16\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.56.1",
				"level" : 85,
				"ip" : "192.168.56.1",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "NA"
			},
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "LogonSuccess",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "LogonSuccess",
				"branch" : "Delete",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.0.201\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"17\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.0.201",
				"level" : 85,
				"ip" : "192.168.0.201",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "fortigate"
			} ];

	onclickdisplayofdata(data1);
	onclickdisplayofdatainbargraph(data);

}

function onclickInsiderthreats() {

	var data = [];

	for (var i = 0; i < 20; i++) {

		var randomdate = (new generateRandomDate()).toLocaleDateString('en-US');

		data.push({
			Count : Math.floor(Math.random() * 46000),
			Date1 : randomdate
		});
	}

	var data1 = [
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "Delete",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "Insiderthreats",
				"branch" : "NA",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.56.1\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"16\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.56.1",
				"level" : 85,
				"ip" : "192.168.56.1",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "NA"
			},
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "LogonSuccess",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "Insiderthreats",
				"branch" : "Delete",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.0.201\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"17\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.0.201",
				"level" : 85,
				"ip" : "192.168.0.201",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "fortigate"
			} ];

	onclickdisplayofdata(data1);
	onclickdisplayofdatainbargraph(data);

}

function onclickExfiltrationBuildUp() {

	var data = [];

	for (var i = 0; i < 20; i++) {

		var randomdate = (new generateRandomDate()).toLocaleDateString('en-US');

		data.push({
			Count : Math.floor(Math.random() * 46000),
			Date1 : randomdate
		});
	}

	var data1 = [
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "Delete",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "ExfiltrationBuildUp",
				"branch" : "NA",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.56.1\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"16\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.56.1",
				"level" : 85,
				"ip" : "192.168.56.1",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "NA"
			},
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "LogonSuccess",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "ExfiltrationBuildUp",
				"branch" : "Delete",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.0.201\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"17\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.0.201",
				"level" : 85,
				"ip" : "192.168.0.201",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "fortigate"
			} ];

	onclickdisplayofdata(data1);
	onclickdisplayofdatainbargraph(data);

}

function onclickDataHoarding() {

	var data = [];

	for (var i = 0; i < 20; i++) {

		var randomdate = (new generateRandomDate()).toLocaleDateString('en-US');

		data.push({
			Count : Math.floor(Math.random() * 46000),
			Date1 : randomdate
		});
	}

	var data1 = [
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "Delete",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "DataHoarding",
				"branch" : "NA",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.56.1\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"16\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.56.1",
				"level" : 85,
				"ip" : "192.168.56.1",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "NA"
			},
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "LogonSuccess",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "DataHoarding",
				"branch" : "Delete",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.0.201\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"17\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.0.201",
				"level" : 85,
				"ip" : "192.168.0.201",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "fortigate"
			} ];

	onclickdisplayofdata(data1);
	onclickdisplayofdatainbargraph(data);

}

function onclickDataUploadAnomalies() {

	var data = [];

	for (var i = 0; i < 20; i++) {

		var randomdate = (new generateRandomDate()).toLocaleDateString('en-US');

		data.push({
			Count : Math.floor(Math.random() * 46000),
			Date1 : randomdate
		});
	}

	var data1 = [
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "Delete",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "DataUploadAnomalies",
				"branch" : "NA",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.56.1\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"16\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.56.1",
				"level" : 85,
				"ip" : "192.168.56.1",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "NA"
			},
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "LogonSuccess",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "DataUploadAnomalies",
				"branch" : "Delete",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.0.201\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"17\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.0.201",
				"level" : 85,
				"ip" : "192.168.0.201",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "fortigate"
			} ];

	onclickdisplayofdata(data1);
	onclickdisplayofdatainbargraph(data);

}

function onclickLogonFailure() {

	var data = [];

	for (var i = 0; i < 20; i++) {

		var randomdate = (new generateRandomDate()).toLocaleDateString('en-US');

		data.push({
			Count : Math.floor(Math.random() * 46000),
			Date1 : randomdate
		});
	}

	var data1 = [
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "Delete",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "LogonFailure",
				"branch" : "NA",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.56.1\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"16\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.56.1",
				"level" : 85,
				"ip" : "192.168.56.1",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "NA"
			},
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "LogonSuccess",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "LogonFailure",
				"branch" : "Delete",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.0.201\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"17\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.0.201",
				"level" : 85,
				"ip" : "192.168.0.201",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "fortigate"
			} ];

	onclickdisplayofdata(data1);
	onclickdisplayofdatainbargraph(data);

}

function onclickMaliciousSoftwareInstallation() {

	var data = [];

	for (var i = 0; i < 20; i++) {

		var randomdate = (new generateRandomDate()).toLocaleDateString('en-US');

		data.push({
			Count : Math.floor(Math.random() * 46000),
			Date1 : randomdate
		});
	}

	var data1 = [
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "Delete",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "MaliciousSoftwareInstallation",
				"branch" : "NA",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.56.1\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"16\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.56.1",
				"level" : 85,
				"ip" : "192.168.56.1",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "NA"
			},
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "LogonSuccess",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "MaliciousSoftwareInstallation",
				"branch" : "Delete",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.0.201\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"17\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.0.201",
				"level" : 85,
				"ip" : "192.168.0.201",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "fortigate"
			} ];

	onclickdisplayofdata(data1);
	onclickdisplayofdatainbargraph(data);

}

function onclickOtherAccountCompromise() {

	var data = [];

	for (var i = 0; i < 20; i++) {

		var randomdate = (new generateRandomDate()).toLocaleDateString('en-US');

		data.push({
			Count : Math.floor(Math.random() * 46000),
			Date1 : randomdate
		});
	}

	var data1 = [
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "Delete",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "OtherAccountCompromise",
				"branch" : "NA",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.56.1\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"16\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.56.1",
				"level" : 85,
				"ip" : "192.168.56.1",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "NA"
			},
			{
				"date" : "2022-02-18 16:19:28.0",
				"msg" : "LogonSuccess",
				"rulematch" : "NA",
				"insertionTime" : "2022-02-18 16:19:28.0",
				"rule" : "OtherAccountCompromise",
				"branch" : "Delete",
				"Raw_message" : "Delete",
				"severityLevel" : "Alert",
				"sourceport" : "NA",
				"sourceip" : "NA",
				"param" : "IPCHANGED",
				"scoreReputation" : "NA",
				"destionport" : "NA",
				"action" : "<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"192.168.0.201\",\"NA\", \"Configchange\",\"NA\",\"NA\",\"NA\",\"NA\",\"IPCHANGED\",\"17\")'>+</a>",
				"value" : "Delete",
				"threatLevel" : "6",
				"destionip" : "192.168.0.201",
				"level" : 85,
				"ip" : "192.168.0.201",
				"count" : "1",
				"protocolType" : "UDP",
				"actionTaken" : "NA",
				"ruleDetectionTime" : "2022-02-18 16:19:28.0",
				"ioc" : "NA",
				"device" : "fortigate"
			} ];

	onclickdisplayofdata(data1);
	onclickdisplayofdatainbargraph(data);

}

function showbarchart() {

	$('#datehourChartdiv').show();
	$('#chartJSContainerdiv').hide();
	$('#pieCharthostdiv').hide();

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa fa-bar-chart fa-2x" aria-hidden="true"></i></span></a>';

	document.getElementById("buttonchart").innerHTML = html;
}

function showlinechart() {

	$('#datehourChartdiv').hide();
	$('#chartJSContainerdiv').show();
	$('#pieCharthostdiv').hide();

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa fa-line-chart fa-2x" aria-hidden="true"></i></span></a>';
	document.getElementById("buttonchart").innerHTML = html;
}
function showpiechart() {

	$('#datehourChartdiv').hide();
	$('#chartJSContainerdiv').hide();
	$('#pieCharthostdiv').show();

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa fa-pie-chart fa-2x" aria-hidden="true"></i></span></a>';
	document.getElementById("buttonchart").innerHTML = html;
}

function tablechildparentdataput() {

	var Data_Deletion = [ "MSSql DML DDL Operations",
			"Abnormal Directory Deletion On Source IP Address",
			"Abnormal Directory Deletion On Source Port",
			"Abnormal File Deletes Event",
			"Abnormal File Deletion On Source IP Address",
			"Abnormal File Deletion On Source Port",
			"Multiple Directories Deleted", "Multiple File Deletes By User",
			"Multiple File Deletes On Host", "Multiple Files Deleted",
			"Unusual Directory Deletion", "Unusual File Deletes By User",
			"Unusual File Deletes On Host", "Unusual File Deletion" ];

	var Logon_Success_Anomalies = [ "Abnormal AWS Successful Logins",
			"Abnormal Host Log On Event", "Abnormal Host Logon Time",
			"Abnormal Host Logon Type", "Abnormal Host Shut Down Event",
			"Abnormal Host Shut Down Event", "Abnormal Host Start Up",
			"Abnormal Host Start Up", "Abnormal Host Start Up By User",
			"Abnormal Host Start Up Event",
			"Abnormal IIS FTP Server Login On Source IP Address",
			"Abnormal IIS FTP Server Login On Source Port",
			"Abnormal Logon Time", "Abnormal Remote IP Used For Logon",
			"Abnormal SQL Server Logon", "Abnormal SQL Server Logon By User",
			"Abnormal User Login Count (IIS FTP Server)", "Abnormal User Name",
			"Abnormal Windows Logon", "Abnormal Windows Logon By User",
			"Multiple AWS Successful Logins", "Multiple Host Log On Events",
			"Multiple Host Shut Down By User",
			"Multiple Login Events On The Same Host",
			"Multiple Shut Down Events On The Same Host",
			"Multiple Successful Login Attempts By User",
			"Multiple Successful Login Attempts On the Same Host",
			"Unusual AWS Successful Logins", "Unusual Host Shut Down",
			"Unusual Host Shut Down By User", "Unusual Host Start Up",
			"Unusual Host Start Up By User", "Unusual Logon Activity by User",
			"Unusual Logon Activity on Host",
			"Unusual User Login Time (IIS FTP server)"

	];

	var Other_Insider_Threat_Anomalies = [
			"Abnormal File Permission Changes Event",
			"Multiple File Permission Changes By User",
			"Multiple File Permission Changes On Host",
			"Unusual File Permission Changes By User",
			"Unusual File Permission Changes On Host",
			"Unusual User Management Activity",
			"Unusual User Management Activity",
			"Unusual Volume of User Management Activity" ];

	var Data_Exfiltration_Build_Up = [ "Logon Failure Anomalies",
			"Logon Success Anomalies", "Malicious Software Installation",
			"Windows Application Whitelisting Anomalies" ];

	var Data_Hoarding = [ "MSSql DML DDL executes",
			"Abnormal File Downloaded On Source IP Address",
			"Abnormal File Downloaded on Source Port",
			"Abnormal File Downloads", "Abnormal File Reads Event",
			"Abnormal File Type Downloaded",
			"Abnormal Network Share Object Created",
			"Abnormal Network Share Object Modified",
			"Abnormal Network Share Object Permission Added",
			"Abnormal Network Share Object Permission Modified",
			"Abnormal Network Share Object Read",
			"Multiple File Reads By User", "Multiple File Reads On Host",
			"Multiple Network Share Objects Created By User",
			"Multiple Network Share Objects Created On Host",
			"Multiple Network Share Objects Modified By User",
			"Multiple Network Share Objects Modified On Host",
			"Multiple Network Share Objects Permission Added By User",
			"Multiple Network Share Objects Permission Added On Host",
			"Multiple Network Share Objects Permission Modified By User",
			"Multiple Network Share Objects Permission Modified On Host",
			"Multiple Network Share Objects Read By User",
			"Multiple Network Share Objects Read On Host",
			"Unusual File Download", "Unusual File Reads By User",
			"Unusual File Reads On Host",
			"Unusual Network Share Object Created By User",
			"Unusual Network Share Object Created On Host",
			"Unusual Network Share Object Modified By User",
			"Unusual Network Share Object Modified On Host",
			"Unusual Network Share Object Permission Added By User",
			"Unusual Network Share Object Permission Added On Host",
			"Unusual Network Share Object Permission Modified By User",
			"Unusual Network Share Object Permission Modified On Host",
			"Unusual Network Share Object Read By User",
			"Unusual Network Share Object Read On Host" ];

	var Data_Upload_Anomalies = [
			"Abnormal Creates On Removable Disk Based On Event ID",
			"Abnormal Creates On Removable Disk In Domain",
			"Abnormal Modifications On Removable Disk Based On Event ID",
			"Abnormal Modifications On Removable Disk In Domain",
			"Multiple Removable Disk Creates By User",
			"Multiple Removable Disk Creates On Host",
			"Multiple Removable Disk Modifications By User",
			"Multiple Removable Disk Modifications On Host",
			"Unusual Removable Disk Creates By User",
			"Unusual Removable Disk Creates On Host",
			"Unusual Removable Disk Modifications By User",
			"Unusual Removable Disk Modifications On Host" ];

	var Other_Data_Exfiltration_Anomalies = [ "Abnormal File Creates Event",
			"Multiple File Creates By User", "Multiple File Creates On Host",
			"Unusual File Creates By User", "Unusual File Creates On Host" ];

	/*
	 * var Logon_Failure_Anomalies = [ "Abnormal AWS Authorization Failures",
	 * "Abnormal AWS Error Events", "Abnormal AWS Failed Logins", "Abnormal SQL
	 * Server Logon Failure For User", "Abnormal Windows Logon Failure For
	 * User", "Multiple AWS Authorization Failures", "Multiple AWS Error
	 * Events", "Multiple AWS Failed Logins", "Numerous Logon Failure (IIS FTP
	 * Server)", "Numerous Logon Failures for User", "Numerous Logon Failures on
	 * Host", "Numerous Logon Failures On SQL Server", "Numerous Logon Failures
	 * On Windows", "Numerous SQL Server Logon Failures For User", "Numerous
	 * Windows Logon Failures For User", "Unusual AWS Authorization Failures",
	 * "Unusual AWS Error Events", "Unusual AWS Failed Logins", "Unusual Host
	 * Log On Failure", "Unusual Log On Failure On Host", "Unusual Logon Failure
	 * (IIS FTP Server)" ];
	 */
	var Malicious_Software_Installation = [ "Windows Registry Anomalies",
			"Abnormal Service Installed", "Abnormal Service Installed By User",
			"Abnormal Service Installed On Host",
			"Abnormal Software Installed",
			"Abnormal Software Installed By User",
			"Abnormal Software Installed On Host",
			"Abnormal Software Uninstalled",
			"Abnormal Software Uninstalled By User",
			"Abnormal Software Uninstalled On Host",
			"Multiple Services Installed By User",
			"Multiple Services Installed On Host",
			"Multiple Software Installed By User",
			"Multiple Software Installed On Host",
			"Multiple Software Uninstalled By User",
			"Multiple Software Uninstalled On Host", "Unusual Process Creation" ];

	var Other_Account_Compromise_Anomalies = [ "Abnormal File Modified Event",
			"Abnormal System File Changes Event", "Event Logs Cleared By User",
			"Multiple Files Modified By User",
			"Multiple Files Modified On Host",
			"Multiple System File Changes By User",
			"Multiple System File Changes On Host",
			"Security Logs Cleared By User", "Unusual File Modified By User",
			"Unusual File Modified On Host",
			"Unusual System File Changes By User",
			"Unusual System File Changes On Host", "User Account Locked Out" ];

	var Logon_Failure_Anomalies = [ "Abnormal AWS Authorization Failures",
			"Abnormal AWS Error Events", "Abnormal AWS Failed Logins",
			"Abnormal SQL Server Logon Failure For User",
			"Abnormal Windows Logon Failure For User",
			"Multiple AWS Authorization Failures", "Multiple AWS Error Events",
			"Multiple AWS Failed Logins",
			"Numerous Logon Failure (IIS FTP Server)",
			"Numerous Logon Failures for User",
			"Numerous Logon Failures on Host",
			"Numerous Logon Failures On SQL Server",
			"Numerous Logon Failures On Windows",
			"Numerous SQL Server Logon Failures For User",
			"Numerous Windows Logon Failures For User",
			"Unusual AWS Authorization Failures", "Unusual AWS Error Events",
			"Unusual AWS Failed Logins", "Unusual Host Log On Failure",
			"Unusual Log On Failure On Host",
			"Unusual Logon Failure (IIS FTP Server)" ];

	/*
	 * var Logon_Success_Anomalies = [ "Abnormal AWS Successful Logins",
	 * "Abnormal Host Log On Event", "Abnormal Host Logon Time", "Abnormal Host
	 * Logon Type", "Abnormal Host Shut Down Event", "Abnormal Host Shut Down
	 * Event", "Abnormal Host Start Up", "Abnormal Host Start Up", "Abnormal
	 * Host Start Up By User", "Abnormal Host Start Up Event", "Abnormal IIS FTP
	 * Server Login On Source IP Address", "Abnormal IIS FTP Server Login On
	 * Source Port", "Abnormal Logon Time", "Abnormal Remote IP Used For Logon",
	 * "Abnormal SQL Server Logon", "Abnormal SQL Server Logon By User",
	 * "Abnormal User Login Count (IIS FTP Server)", "Abnormal User Name",
	 * "Abnormal Windows Logon", "Abnormal Windows Logon By User", "Multiple AWS
	 * Successful Logins", "Multiple Host Log On Events", "Multiple Host Shut
	 * Down By User", "Multiple Host Shut Down By User", "Multiple Login Events
	 * On The Same Host", "Multiple Shut Down Events On The Same Host",
	 * "Multiple Shut Down Events On The Same Host", "Multiple Successful Login
	 * Attempts By User", "Multiple Successful Login Attempts On the Same Host",
	 * "Unusual AWS Successful Logins", "Unusual Host Shut Down", "Unusual Host
	 * Shut Down", "Unusual Host Shut Down By User", "Unusual Host Shut Down By
	 * User", "Unusual Host Start Up", "Unusual Host Start Up", "Unusual Host
	 * Start Up By User", "Unusual Logon Activity by User", "Unusual Logon
	 * Activity on Host", "Unusual User Login Time (IIS FTP server)" ];
	 */

	var html1 = '<tr class="parent" id="row123"><td style="color: #ffffffa1;">Data Deletion</td><td></td><td></td></tr>';
	for (let i = 0; i < Data_Deletion.length; i++) {

		html1 += '<tr class="child-row123" style="display: none"><td>'
				+ Data_Deletion[i]
				+ '</td><td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td>';

		html1 += '<td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td></tr>';
	}
	html1 += '<tr class="parent" id="row124"><td style="color: #ffffffa1;">Logon</td><td></td><td></td></tr>';
	for (let a = 0; a < Logon_Success_Anomalies.length; a++) {

		html1 += '<tr class="child-row124" style="display: none"><td>'
				+ Logon_Success_Anomalies[a]
				+ '</td><td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td>';

		html1 += '<td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td></tr>';
	}

	html1 += '<tr class="parent" id="row125"><td style="color: #ffffffa1;">other insider threats</td><td></td><td></td></tr>';
	for (let b = 0; b < Other_Insider_Threat_Anomalies.length; b++) {

		html1 += '<tr class="child-row125" style="display: none"><td>'
				+ Other_Insider_Threat_Anomalies[b]
				+ '</td><td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td>';

		html1 += '<td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td></tr>';
	}

	document.getElementById("childtabledata").innerHTML = html1;

	var html2 = '<tr class="parent" id="row123"><td style="color: #ffffffa1;">Data Exfiltration</td><td></td><td></td></tr>';
	for (let c = 0; c < Data_Exfiltration_Build_Up.length; c++) {

		html2 += '<tr class="child-row123" style="display: none"><td>'
				+ Data_Exfiltration_Build_Up[c]
				+ '</td><td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td>';

		html2 += '<td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td></tr>';
	}
	html2 += '<tr class="parent" id="row124"><td style="color: #ffffffa1;">Data Hoarding</td><td></td><td></td></tr>';
	for (let d = 0; d < Data_Hoarding.length; d++) {

		html2 += '<tr class="child-row124" style="display: none"><td>'
				+ Data_Hoarding[d]
				+ '</td><td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td>';

		html2 += '<td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td></tr>';
	}

	html2 += '<tr class="parent" id="row125"><td style="color: #ffffffa1;">Data Upload</td><td></td><td></td></tr>';
	for (let e = 0; e < Data_Upload_Anomalies.length; e++) {

		html2 += '<tr class="child-row125" style="display: none"><td>'
				+ Data_Upload_Anomalies[e]
				+ '</td><td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td>';

		html2 += '<td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td></tr>';
	}

	html2 += '<tr class="parent" id="row126"><td style="color: #ffffffa1;">Other Data Exfiltration</td><td></td><td></td></tr>';
	for (let e = 0; e < Other_Data_Exfiltration_Anomalies.length; e++) {

		html2 += '<tr class="child-row126" style="display: none"><td>'
				+ Other_Data_Exfiltration_Anomalies[e]
				+ '</td><td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td>';

		html2 += '<td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td></tr>';
	}

	document.getElementById("childtabledata2").innerHTML = html2;

	var html3 = '<tr class="parent" id="row123"><td style="color: #ffffffa1;">Logon Failure</td><td></td><td></td></tr>';
	for (let f = 0; f < Logon_Failure_Anomalies.length; f++) {

		html3 += '<tr class="child-row123" style="display: none"><td>'
				+ Logon_Failure_Anomalies[f]
				+ '</td><td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td>';

		html3 += '<td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td></tr>';
	}
	html3 += '<tr class="parent" id="row124"><td style="color: #ffffffa1;">Malicious Software Installation</td><td></td><td></td></tr>';
	for (let g = 0; g < Malicious_Software_Installation.length; g++) {

		html3 += '<tr class="child-row124" style="display: none"><td>'
				+ Malicious_Software_Installation[g]
				+ '</td><td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td>';

		html3 += '<td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td></tr>';
	}

	html3 += '<tr class="parent" id="row125"><td style="color: #ffffffa1;">Other Account Compromise</td><td></td><td></td></tr>';
	for (let h = 0; h < Other_Account_Compromise_Anomalies.length; h++) {

		html3 += '<tr class="child-row125" style="display: none"><td>'
				+ Other_Account_Compromise_Anomalies[h]
				+ '</td><td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td>';

		html3 += '<td><input type="text" id="Weight" style="width: 20%" name="mysql_host" class="form-control"></td></tr>';
	}

	document.getElementById("childtabledata3").innerHTML = html3;

}

function ConvertToTable(jData) {

	document.getElementById("legendTablehost").innerHTML = "";
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for ( var index in arrJSON[0]) {
		if (index === "name") {
			index = "Time";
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

	$('#legendTablehost').append($table);
}

function generateRandomDate() {
	return new Date(+(new Date()) - Math.floor(Math.random() * 10000000000));
}

$(document).ready(
		function() {
			$("#menu").menu(
					{

						select : function(e, ui) {

							// Remove the highlight class from any existing
							// items.
							$(this).find("a.ui-state-highlight").removeClass(
									"ui-state-highlight");
							$("#menu2").find("a.ui-state-highlight")
									.removeClass("ui-state-highlight");

							$("#menu3").find("a.ui-state-highlight")
									.removeClass("ui-state-highlight");

							// Adds the "ui-state-highlight" class to the
							// selected item.
							ui.item.find("> a").addClass(
									"ui-state-highlight ui-corner-all");

						}

					});

		});

$(document).ready(
		function() {
			$("#menu2").menu(
					{

						select : function(e, ui) {

							// Remove the highlight class from any existing
							// items.
							$(this).find("a.ui-state-highlight").removeClass(
									"ui-state-highlight");

							$("#menu").find("a.ui-state-highlight")
									.removeClass("ui-state-highlight");

							$("#menu3").find("a.ui-state-highlight")
									.removeClass("ui-state-highlight");

							// Adds the "ui-state-highlight" class to the
							// selected item.
							ui.item.find("> a").addClass(
									"ui-state-highlight ui-corner-all");

						}

					});

		});

$(document).ready(
		function() {
			$("#menu3").menu(
					{

						select : function(e, ui) {

							// Remove the highlight class from any existing
							// items.
							$(this).find("a.ui-state-highlight").removeClass(
									"ui-state-highlight");
							$("#menu").find("a.ui-state-highlight")
									.removeClass("ui-state-highlight");

							$("#menu2").find("a.ui-state-highlight")
									.removeClass("ui-state-highlight");

							// Adds the "ui-state-highlight" class to the
							// selected item.
							ui.item.find("> a").addClass(
									"ui-state-highlight ui-corner-all");

						}

					});

		});

function format(d) {
	// `d` is the original data object for the row
	return '<table cellpadding="5" cellspacing="0" border="0" style="padding-left:50px;">'
			+ '<tr>' + '<td>Job_ID :</td>' + '<td>'
			+ d.ID
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>job_type :</td>'
			+ '<td>'
			+ d.job_type
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>job_version :</td>'
			+ '<td>'
			+ d.job_version
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>create_time :</td>'
			+ '<td>'
			+ d.Timestamp
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>model_snapshot_id :</td>'
			+ '<td>'
			+ d.model_snapshot_id
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>description :</td>'
			+ '<td>'
			+ d.Description
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>model_snapshot_retention_days :</td>'
			+ '<td>'
			+ d.model_snapshot_retention_days
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>daily_model_snapshot_retention_after_days :</td>'
			+ '<td>'
			+ d.daily_model_snapshot_retention_after_days
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>results_index_name :</td>'
			+ '<td>'
			+ d.job_type
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>state :</td>'
			+ '<td>'
			+ d.JobS
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>open_time :</td>'
			+ '<td>'
			+ d.open_time
			+ '</td>'
			+ '</tr>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>created_by :</td>'
			+ '<td>'
			+ d.created_by
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>managed :</td>'
			+ '<td>'
			+ d.managed
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>node name :</td>'
			+ '<td>'
			+ d.name_name + '</td>' + '</tr>'

			+ '</table>';
}

$(document)
		.ready(
				function() {
					var table = $('#example')
							.DataTable(
									{

										"data" : [
												{
													"id1" : "1",
													"ID" : "apm-elastic_stack-b57d-apm_tx_metrics  ",
													"Description" : "Detects anomalies in transaction latency, throughput and error percentage for metric data.  ",
													"Memory" : "OK",
													"start_date" : "2011\/04\/25",
													"Processed" : "39,531",
													"extn" : "5421",
													"JobS" : "opened",
													"Datafeed" : "started",
													"Timestamp" : "2022-09-12 15:04:00",
													"job_type" : "anomaly_detector",
													"job_version" : "8.4.0",
													"model_snapshot_id" : "1662979616",
													"model_snapshot_retention_days" : "10",
													"daily_model_snapshot_retention_after_days" : "1",
													"open_time" : "596810s",
													"created_by" : "ml-module-apm-transaction",
													"managed" : "true",
													"name_name" : "instance-0000000004",
													"Action" : "<a onclick='chartt(1)'><i class='fa fa-bar-chart' aria-hidden='true'></i></a>"
												},
												{
													"id1" : "2",
													"ID" : "apm-ecommerce-8504-apm_tx_metrics",
													"Description" : "Detects anomalies in transaction latency, throughput and error percentage for metric data. ",
													"Memory" : "OK",
													"start_date" : "2011\/07\/25",
													"Processed" : "135,430",
													"extn" : "8422",
													"JobS" : "opened",
													"Datafeed" : "started",
													"Timestamp" : "2022-09-12 15:04:00",
													"job_type" : "anomaly_detector",
													"job_version" : "8.4.2",
													"model_snapshot_id" : "165286445",
													"model_snapshot_retention_days" : "12",
													"daily_model_snapshot_retention_after_days" : "2",
													"open_time" : "596810s",
													"created_by" : "ml-module-apm-transaction",
													"managed" : "true",
													"name_name" : "instance-0000000064",
													"Action" : "<a onclick='chartt(2)'><i class='fa fa-bar-chart' aria-hidden='true'></i></a>"
												},

										],
										'columns' : [ {
											'className' : 'details-control',
											'orderable' : false,
											'data' : null,
											'defaultContent' : '',
												'width': '22px'
										}, {
											'data' : 'ID'
										}, {
											'data' : 'Description'
										}, {
											'data' : 'Processed'
										}, {
											'data' : 'Memory'
										}, {
											'data' : 'JobS'
										}, {
											'data' : 'Datafeed'
										}, {
											'data' : 'Timestamp'
										}, {
											'data' : 'Action'
										} ],
										'order' : [ [ 1, 'asc' ] ]
									});

					// Add event listener for opening and closing details
					$('#example tbody').on('click', 'td.details-control',
							function() {
								var tr = $(this).closest('tr');
								var row = table.row(tr);

								if (row.child.isShown()) {
									// This row is already open - close it
									row.child.hide();
									tr.removeClass('shown');
								} else {
									// Open this row
									row.child(format(row.data())).show();
									tr.addClass('shown');
								}
							});

					// Handle click on "Expand All" button
					$('#btn-show-all-children').on('click', function() {
						// Enumerate all rows
						table.rows().every(function() {
							// If row has details collapsed
							if (!this.child.isShown()) {
								// Open this row
								this.child(format(this.data())).show();
								$(this.node()).addClass('shown');
							}
						});
					});

					// Handle click on "Collapse All" button
					$('#btn-hide-all-children').on('click', function() {
						// Enumerate all rows
						table.rows().every(function() {
							// If row has details expanded
							if (this.child.isShown()) {
								// Collapse row details
								this.child.hide();
								$(this.node()).removeClass('shown');
							}
						});
					});
				});

function zoomablechart() {
	
	
	let chartConfig = {
			
			  type: 'mixed',
			  backgroundColor: '#13152a',
			  title: {
			    text: 'Detection of anomalies',
			    align: 'center',
			  },
			  plot: {
			    tooltip: {
			      visible: false,
			    },
			    aspect: 'spline',
			    marker: {
			      visible: false,
			    },
			  },
			 
			  plotarea: {},
			  scaleX: {
			    values: [
			      '1/31/19',
			      '2/10/19',
			      '2/11/19',
			      '2/12/19',
			      '2/13/19',
			      '2/19/19',
			      '2/18/19',
			      '2/19/19',
			      '2/20/19',
			      '2/21/19',
			      '2/24/19',
			      '2/25/19',
			      '2/26/19',
			      '2/27/19',
			      '2/28/19',
			      '2/3/19',
			      '2/4/19',
			      '2/5/19',
			      '2/6/19',
			      '2/7/19',
			      '3/10/19',
			      '3/11/19',
			      '3/12/19',
			      '3/13/19',
			      '3/14/19',
			      '3/17/19',
			      '3/18/19',
			      '3/19/19',
			      '3/20/19',
			      '3/21/19',
			      '3/24/19',
			      '3/25/19',
			      '3/26/19',
			      '3/27/19',
			      '3/28/19',
			      '3/3/19',
			      '3/31/19',
			      '3/4/19',
			      '3/5/19',
			      '3/6/19',
			      '3/7/19',
			      '4/1/19',
			      '4/10/19',
			      '4/11/19',
			      '4/14/19',
			      '4/15/19',
			      '4/16/19',
			      '4/17/19',
			      '4/2/19',
			      '4/21/19',
			      '4/22/19',
			      '4/23/19',
			      '4/24/19',
			      '4/25/19',
			      '4/28/19',
			      '4/29/19',
			      '4/3/19',
			      '4/30/19',
			      '4/4/19',
			      '4/7/19',
			      '4/8/19',
			      '4/9/19',
			      '5/1/19',
			      '5/12/19',
			      '5/13/19',
			      '5/14/19',
			      '5/15/19',
			      '5/16/19',
			      '5/19/19',
			      '5/20/19',
			      '5/21/19',
			      '5/22/19',
			      '5/23/19',
			      '5/27/19',
			      '5/28/19',
			      '5/29/19',
			      '5/30/19',
			      '5/5/19',
			      '5/6/19',
			      '5/7/19',
			      '5/8/19',
			      '5/9/19',
			      '6/10/19',
			      '6/11/19',
			      '6/12/19',
			      '6/13/19',
			      '6/16/19',
			      '6/17/19',
			    ],
			    itemsOverlap: true,
			    lineWidth: '0px',
			    tick: {
			      alpha: 1,
			      lineColor: '#2196F3',
			      lineWidth: '2px',
			    },
			    zooming: true,
			    zoomTo: [0, 30],
			  },
			  scaleY: {
			    values: '0:20000:1000',
			    guide: {
			      visible: false,
			    },
			  },
			  scaleY2: {},
			  crosshairX: {
			    lineColor: '#2196F3',
			    lineStyle: 'dashed',
			    lineWidth: '2px',
			    marker: {
			      type: 'triangle',
			      size: '5px',
			      visible: true,
			    },
			    plotLabel: {
			      visible: false,
			    },
			  },
			  preview: {
			    live: true,
			  },
			  series: [
			    {
			      type: 'bar',
			      values: [
			        4000, 10000, 5000, 2000, 6000, 10000, 15000, 8000, 3000, 7000, 13000,
			        4000, 10000, 5000, 2000, 6000, 10000, 15000, 8000, 3000, 7000, 13000,
			        4000, 10000, 5000, 2000, 6000, 10000, 15000, 8000, 3000, 7000, 13000,
			        4000, 10000, 5000, 2000, 6000, 10000, 15000, 8000, 3000, 7000, 13000,
			        4000, 10000, 5000, 2000, 6000, 10000, 15000, 8000, 3000, 7000, 13000,
			        4000, 10000, 5000, 2000, 6000, 10000, 15000, 8000, 3000, 7000, 13000,
			        4000, 10000, 5000, 2000, 6000, 10000, 15000, 8000, 3000, 7000, 13000,
			        4000, 10000, 5000, 2000, 6000, 10000, 15000, 8000, 3000, 7000, 13000,
			        8000, 0, 5000,
			      ],
			      backgroundColor: '#134e4c',
			      scales: 'scale-x, scale-y-2',
			    },
			    {
			    	type: "area",  
					fill:true,
		      backgroundColor: '#2196F3',
			      values: [
			        6000, 7000, 3000, 4000, 10000, 13000, 5000, 0, 9000, 16000, 9000, 6000,
			        7000, 3000, 4000, 10000, 13000, 5000, 0, 9000, 16000, 9000, 6000, 7000,
			        3000, 4000, 10000, 13000, 5000, 0, 9000, 16000, 9000, 6000, 7000, 3000,
			        4000, 10000, 13000, 5000, 0, 9000, 16000, 9000, 6000, 7000, 3000, 4000,
			        10000, 13000, 5000, 0, 9000, 16000, 9000, 6000, 7000, 3000, 4000, 10000,
			        13000, 5000, 0, 9000, 16000, 9000, 6000, 7000, 3000, 4000, 10000, 13000,
			        5000, 0, 9000, 16000, 9000, 6000, 7000, 3000, 4000, 10000, 13000, 5000,
			        0, 9000, 16000, 9000, 6000, 7000, 15000,
			      ],
			      lineColor: '#2196f33b',
			     
			     
			      scales: 'scale-x, scale-y-2',
			    },
			  ],
			};

			zingchart.render({
			  id: 'myChart',
			  data: chartConfig,
			  width: '100%',
			 
			
			});

			/**
			 * As we are moving the guide, we want to update the items outside
			 * of the chart. We could do this inside the chart, but since JS is
			 * single threaded we don't want to block UI with a chart update. A
			 * chart update is more expensive than a node update. You may see no
			 * performance gains on a dataset this size, but with some increase
			 * its possible to see a discrepancy for the user. This is why I
			 * chose to contstruct the items outside of the graph.
			 */
			zingchart.guide_mousemove = (e) => {
			  if (e['scale-label']) {
			    document.getElementById('day').innerHTML =
			      'Day: ' + e['scale-label']['scale-x'];
			  }
			};

			/** ********* Functions ********** */

			/**
			 * ZingChart defined event listener. Will capture ZoomEvent and
			 * related Zooming Information.
			 */
			zingchart.zoom = (e) => {
			  displayZoomValues(e.kmin, e.kmax);
			};

			/**
			 * Apply dates to display current zoomed dates
			 */
			let displayZoomValues = (sFrom, sTo) => {
			  let dateFrom = document.getElementById('date-from');
			  let dateTo = document.getElementById('date-to');

			  // If viewall is clicked show the default dates
			  if (!sFrom) {
			    sFrom = '1/31/19';
			  }
			  if (!sTo) {
			    sTo = '6/17/19';
			  }

			  dateFrom.innerHTML = sFrom;
			  dateTo.innerHTML = sTo;
			};

			/**
			 * Apply zoom to graph.
			 */
			let zoomToIndex = (max) => {
			  // ZingChart api automated zoom. Have to be careful
			  // not to zoom past the end of the graph
			  zingchart.exec('myChart', 'zoomto', {
			    xmax: max,
			    xmin: 0,
			  });
			};

			/**
			 * Capture the spans clicks with data-period attribute.
			 */
			document
			  .getElementById('date-picker-container')
			  .addEventListener('click', (e) => {
			    let target = e.target;

			    // Only capture spans with data-period attribute
			    if (target.dataset['period']) {
			      // Toggle classes
			      removeActiveClass();
			      e.target.classList.toggle('active');

			      switch (target.dataset['period']) {
			        case '1':
			          zoomToIndex(30);
			          break;
			        case '2':
			          zoomToIndex(60);
			          break;
			        default:
			          zingchart.exec('myChart', 'viewall');
			          break;
			      }
			    }
			  });

			let removeActiveClass = () => {
			  let activeElement = document.querySelector('[data-period].active');
			  activeElement.classList.toggle('active');
			};

}





function format1(d) {
	// `d` is the original data object for the row
	return '<table cellpadding="5" cellspacing="0" border="0" style="padding-left:50px;">'
			+ '<tr>' + '<td>Description :</td>' + '<td>'
			+ d.Description
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>Time :</td>'
			+ '<td>'
			+ d.Timestamp
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>Function :</td>'
			+ '<td>'
			+ d.Function
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>Field name :</td>'
			+ '<td>'
			+ d.Fieldname
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>Actual :</td>'
			+ '<td>'
			+ d.Actual
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>Typical :</td>'
			+ '<td>'
			+ d.Typical
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>Job ID :</td>'
			+ '<td>'
			+ d.jonID
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>Record Score :</td>'
			+ '<td>'
			+ d.recordscore
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>Initial record score :</td>'
			+ '<td>'
			+ d.initialrecord
			+ '</td>'
			+ '</tr>'
			+ '<tr>'
			+ '<td>Probability :</td>'
			+ '<td>'
			+ d.probability
			+ '</td>'
			+ '</tr>'
			

			+ '</table>';
}

$(document)
		.ready(
				function() {
					var table = $('#example1')
							.DataTable(
									{

										"data" : [
												{
													
													"Timestamp" : "September 11th 2022",
													"Severity" : "<i class='fa fa-circle' aria-hidden='true' style='color: red;'></i>&nbsp;97",
													"Detector" : "high latency by transaction type for an APM service",
													"influenced" : "1662979616",
													"Actual" : "24955",
													"Typical" : "12489",
													"Descriptionlevel" : "<span style='color:red'>2x higher</span>",
													"Description" : "critical anomaly in high latency by transaction type for an APM service found for transaction.type output detected in service.name heartbeat",
													"Function" : "high_mean",
													"Fieldname" : "transaction_latency",
													"jonID" : "apm-stack-b57d-apm_tx_metrics",
													"recordscore" : "97.175",
													"initialrecord" : "97.175",
													"probability" : "2.59e-12"
													
												},
												{
													"Timestamp" : "September 8th 2022",
													"Severity" : "<i class='fa fa-circle' aria-hidden='true' style='color: yellow;'></i>&nbsp;25",
													"Detector" : "high latency by transaction type for an APM service",
													"influenced" : "service.name: heartbeat transaction.type: output",
													"Actual" : "19457",
													"Typical" : "12350",
													"Descriptionlevel" : "<span style='color:red'>2x higher</span>",
													"Description" : "minor anomaly in high latency by transaction type for an APM service found for transaction.type output detected in service.name heartbeat",
													"Function" : "high_mean",
													"Fieldname" : "transaction_latency",
													"jonID" : "apm-b57d-apm_tx_metrics",
													"recordscore" : "25.008",
													"initialrecord" : "84.949",
													"probability" : "0.0000342"
												},

										],
										'columns' : [ {
											'className' : 'details-control',
											'orderable' : false,
											'data' : null,
											'defaultContent' : ''
										}, {
											'data' : 'Timestamp'
										}, {
											'data' : 'Severity'
										}, {
											'data' : 'Detector'
										}, {
											'data' : 'Actual'
										}, {
											'data' : 'Typical'
										}, {
											'data' : 'Descriptionlevel'
										} ],
										'order' : [ [ 1, 'asc' ] ]
									});

					// Add event listener for opening and closing details
					$('#example1 tbody').on('click', 'td.details-control',
							function() {
								var tr = $(this).closest('tr');
								var row = table.row(tr);

								if (row.child.isShown()) {
									// This row is already open - close it
									row.child.hide();
									tr.removeClass('shown');
								} else {
									// Open this row
									row.child(format1(row.data())).show();
									tr.addClass('shown');
								}
							});

					// Handle click on "Expand All" button
					$('#btn-show-all-children').on('click', function() {
						// Enumerate all rows
						table.rows().every(function() {
							// If row has details collapsed
							if (!this.child.isShown()) {
								// Open this row
								this.child(format1(this.data())).show();
								$(this.node()).addClass('shown');
							}
						});
					});

					// Handle click on "Collapse All" button
					$('#btn-hide-all-children').on('click', function() {
						// Enumerate all rows
						table.rows().every(function() {
							// If row has details expanded
							if (this.child.isShown()) {
								// Collapse row details
								this.child.hide();
								$(this.node()).removeClass('shown');
							}
						});
					});
				});

function createsjobs(){
	
	$('#createdjobdiv').show();
	
	$('#frontpageid').hide();
	$('#Secondpageid').hide();
$('#selectedjobdiv').hide();
	
	$('#firstjobdiv').show();
	
}

function chartt(i){
	
$('#selectedjobdiv').show();
	
	$('#firstjobdiv').hide();
	
	
	
}