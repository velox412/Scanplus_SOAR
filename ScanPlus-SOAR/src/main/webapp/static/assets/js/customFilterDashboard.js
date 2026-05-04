var range = 0;
var range1 = 1000;
var checkdata1;
var finalfilter = "";
var finalfilter1 = "";

$(function() {

	$('#addGroupModel').hide();
	$("#addFilterMainModel").hide();
	$("#first_select_id").hide();
	$("#second_select_id").hide();
	$("#ShowDetailsMainModel").hide();

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/jsTreeData";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
	}).done(function(data) {
		$('#ttstafftree').jstree({
			plugins : [ "types", "contextmenu" ],
			'core' : {
				// "check_callback" : true,
				'data' : data
			},

			"contextmenu" : {
				items : customMenu
			}
		// {
		// items: function ($node) {
		// return {
		// "addGroup": {
		// "label": "Add Group",
		// "action": function (obj) {
		// console.log($node.text)
		// $("#addGroupModel").modal("show");
		// },
		// "_class": "addGroup"
		// },
		// "addFilter": {
		// "label": "Add Filter",
		// "action": function (obj) {
		// $("#addFilterMainModel").modal("show");
		// },
		// "_class": "addFilter"
		// }
		// }
		// },
		// },

		}).bind("loaded.jstree", function(event, data) {
			$(this).jstree("open_all");
		});
	});

	function customMenu(node) {
		// console.log("node.original.text: " + node.original.text)

		var groupID = node.original.id;
		var check = node.original.text;
		var check2 = node.original.parent;
		var name = node.original.text;

		// var items = {
		// addGroup : {
		// label: "Add Group",
		// action: function(obj) {
		// $("#addGroupModel").modal("show");
		// }
		// }
		// }

		// console.log("check :: " + check + " check 2 ::" + check2);
		if (check === 'Master') {
			var items = {
				addGroup : {
					label : "Add Group",
					action : function(obj) {
						$("#addGroupModel").show();
						$("#addFilterMainModel").hide();
						$("#ShowDetailsMainModel").hide();
					}
				}
			}
		} else if (check2 == 'master') {
			var items = {
				addFilter : {
					label : "Add Filter",
					action : function(obj) {
						$("#groupID").val(groupID);
						$("#addFilterMainModel").show();
						$('#addGroupModel').hide();
						$("#ShowDetailsMainModel").hide();
					}
				}
			}
		} else {

			var items = {
				showEvent : {
					label : "Show Event",
					action : function(obj) {

						$("#ShowDetailsMainModel").show();
						$("#addFilterMainModel").hide();
						$('#addGroupModel').hide();
						table_data(name);

					}
				}
			}

		}

		/*
		 * if (group.includes('child')) { var items = { showEvent : { label :
		 * "Show Event", action : function(obj) {
		 * 
		 * $("#ShowDetailsMainModel").show(); $("#addFilterMainModel").hide();
		 * $('#addGroupModel').hide(); table_data(); } } } }
		 */

		return items;
	}
});

$("#addGroup").click(
		function() {
			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/"
					+ l.pathname.split('/')[1];
			var serviceUrl = base_url
					+ "/admin/addGroupInCustomEventFilterGroup";
			$.ajax({
				type : 'POST',
				url : serviceUrl,
				data : "groupName=" + $("#groupName").val(),
			}).done(
					function(data) {
						if (data === "success") {
							swal({
								background : '#191c24',
								title : "Successful!",
								text : "Group added successfully!",
								type : "success",
								width : 300,
								buttons : false,
								allowOutsideClick : false,
								preConfirm : function() {
									var l = window.location;
									var base_url = l.protocol + "//" + l.host
											+ "/" + l.pathname.split('/')[1];
									window.location.href = base_url
											+ "/admin/customFilterDashboard";
								}
							});
							$("#addGroupModel").hide();
						} else {
							swal({
								background : '#191c24',
								title : "Failed!",
								text : "Fail to add Group!",
								type : "error",
								width : 300,
								buttons : false,
								allowOutsideClick : false,
							});
						}
					});
		});

$("#addFilterBtn").click(function() {
	if (searchVal.length === 0) {

		$("#SelectType_Div").hide();
		$("#first_select_id").show();
		$("#addfilter_one_div").hide();

	} else {
		var type_select = $("#type_select").val();
		$("#type_select2").val(type_select);

		$("#second_select_id").show();
		$("#addfilter_one_div").hide();
	}

});
var myObject = null;
var searchVal = [];
var data = "";
$("#addFields")
		.click(
				function() {
					var indicator = $("#indicator").val();
					var operator = $("#operator").val();
					var value = $("#value").val();
					var condition = $("#condition").val();
					//alert("condition :::" + condition);//NA
					var html;

					if (operator == "=") {
						var operator_main = "is equal to";
					} else {
						var operator_main = "is not equal to";
					}

					myObject = new Object();
					myObject.indicator = indicator;
					myObject.operator = operator;
					myObject.value = value;
					myObject.condition = condition;
					searchVal.push(myObject);

					if (condition === "NA") {
						var query = indicator + " " + operator_main + " "
								+ value + " ";

						html1 = '<i class="fa fa-arrow-right" aria-hidden="true"></i>&nbsp;';
						html1 += '<span class="badge rounded-pill bg-light text-dark" ><lable style="color: black;">'
								+ indicator + '</lable></span>&nbsp;';
						html1 += '<lable style="">' + operator_main
								+ '</lable>&nbsp;';
						html1 += '<span class="badge rounded-pill bg-light text-dark" ><lable style="color: black;">'
								+ value + '</lable></span>&nbsp;';

						finalfilter1 += html1;
						document.getElementById("Condition_Data_Div").innerHTML = finalfilter1;

						html = '<lable>' + indicator + '</lable>&nbsp;';
						html += '<lable class="what green">' + operator
								+ '</lable>&nbsp;';

						html += '<lable>' + value + '</lable>&nbsp;';

						/*
						 * document.getElementById("add_filter_data").innerHTML =
						 * html;
						 */

					} else {
						var query = condition + " " + indicator + " "
								+ operator_main + " " + value + " ";

						html1 = '<i class="fa fa-arrow-right" aria-hidden="true"></i>&nbsp;';
						html1 += '<span class="badge rounded-pill bg-light text-dark" ><lable style="color: black;">'
								+ indicator + '</lable></span>&nbsp;';
						html1 += '<lable style="">' + operator_main
								+ '</lable>&nbsp;';
						html1 += '<span class="badge rounded-pill bg-light text-dark" ><lable style="color: black;">'
								+ value + '</lable></span>&nbsp;';

						finalfilter1 += html1;
						document.getElementById("Condition_Data_Div").innerHTML = finalfilter1;

						html = '<lable>' + indicator + '</lable>&nbsp;';
						html += '<lable class="what green">' + operator
								+ '</lable>&nbsp;';

						html += '<lable>' + value + '</lable>&nbsp;';

						/*
						 * document.getElementById("add_filter_data").innerHTML =
						 * html;
						 */

					}

					data += query;

					$("#conditionData").text("");
					$("#conditionData").text(data);
					$("#first_select_id").hide();
					$("#addfilter_one_div").show();
					$("#addFilterModel").modal("hide");
					// console.log(searchVal)

				})

$("#generateListing").click(
		function() {
			var myString = JSON.stringify(searchVal);
			//alert(myString);
			// var s=document.getElementById("filter25").value;
			// alert(s);
			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/"
					+ l.pathname.split('/')[1];
			var serviceUrl = base_url + "/admin/generateListing";
			$.ajax(
					{
						type : 'POST',
						url : serviceUrl,
						// data : 'value=' + myString + "&filter="
						// + $("#filter").val() + "&groupID="
						// + $("#groupID").val(),
						data : 'filter=' + $("#filter25").val() + "&groupID="
								+ $("#groupID").val() + "&value=" + myString,
					}).done(
					function(data) {
						if (data === "success") {
							swal({
								background : '#191c24',
								title : "Successful!",
								text : "Filter added successfully!",
								type : "success",
								width : 300,
								buttons : false,
								allowOutsideClick : false,
								preConfirm : function() {
									var l = window.location;
									var base_url = l.protocol + "//" + l.host
											+ "/" + l.pathname.split('/')[1];
									window.location.href = base_url
											+ "/admin/customFilterDashboard";
								}
							});
							$("#addGroupModel").hide();
						} else {
							swal({
								background : '#191c24',
								title : "Failed!",
								text : "Fail to add filter!",
								type : "error",
								width : 300,
								buttons : false,
								allowOutsideClick : false,
							});
						}
					});
		});

function type_select() {

	value = $("#type_select").val();

	if (value == "event") {

		$('#SelectType_Div').show();

	} else {

		$('#SelectType_Div').hide();
	}
}
var data;
$("#addFields2")
		.click(
				function() {

					var indicator = $("#indicator2").val();
					var operator = $("#operator2").val();
					var value = $("#value2").val();
					var condition = $("#condition").val();
					var html;

					var html1;

					if (operator == "=") {
						var operator_main = "is equal to";
					} else {
						var operator_main = "is not equal to";
					}

					myObject = new Object();
					myObject.indicator = indicator;
					myObject.operator = operator;
					myObject.value = value;
					myObject.condition = condition;
					searchVal.push(myObject);

					if (condition === "NA") {
						var query = indicator + " " + operator_main + " "
								+ value + " ";

						html1 = '<br>';
						html1 += '<i class="fa fa-arrow-right" aria-hidden="true"></i>&nbsp;';
						html1 += '<span class="badge rounded-pill bg-light text-dark" style="margin-top: 3%;" ><lable style="color: black;">'
								+ indicator + '</lable></span>&nbsp;';
						html1 += '<lable style="">' + operator_main
								+ '</lable>&nbsp;';
						html1 += '<span class="badge rounded-pill bg-light text-dark" style="margin-top: 3%;" ><lable style="color: black;">'
								+ value + '</lable></span>&nbsp;';

						finalfilter1 += html1;
						document.getElementById("Condition_Data_Div").innerHTML = finalfilter1;

						html = '<br>';
						html += '<i class="fa fa-arrow-right" aria-hidden="true"></i>';
						html += '<lable>' + indicator + '</lable>&nbsp;';
						html += '<lable class="what green">' + operator
								+ '</lable>&nbsp;';

						html += '<lable>' + value + '</lable>&nbsp;';
						html += '<br>';

						finalfilter += html;

						/*
						 * document.getElementById("add_filter_data2").innerHTML =
						 * finalfilter;
						 */

					} else {
						var query = condition + " " + indicator + " "
								+ operator_main + " " + value + " ";

						html1 = '<br>';
						html1 += '<i class="fa fa-arrow-right" aria-hidden="true"></i>&nbsp;';
						html1 += '<lable style="">' + condition
								+ '</lable>&nbsp;';
						html1 += '<span class="badge rounded-pill bg-light text-dark" style="margin-top: 3%;"><lable style="color: black;">'
								+ indicator + '</lable></span>&nbsp;';
						html1 += '<lable style="">' + operator_main
								+ '</lable>&nbsp;';
						html1 += '<span class="badge rounded-pill bg-light text-dark" style="margin-top: 3%;"><lable style="color: black;">'
								+ value + '</lable></span>&nbsp;';

						finalfilter1 += html1;
						document.getElementById("Condition_Data_Div").innerHTML = finalfilter1;

						html = '<br>';
						html += '<i class="fa fa-arrow-right" aria-hidden="true"></i>';
						html += '<lable class="what red">' + condition
								+ '</lable>&nbsp;';
						html += '<lable>' + indicator + '</lable>&nbsp;';
						html += '<lable class="what green">' + operator
								+ '</lable>&nbsp;';

						html += '<lable>' + value + '</lable>&nbsp;';
						html += '<br>';

						finalfilter += html;
					}

					data += query;

					$("#conditionData").val("");
					// alert(data)
					$("#conditionData").val(data);
					$("#second_select_id").hide();
					$("#addfilter_one_div").show();

				})

function table_data(name) {
	var checkdata = name;
	var html = "Events of \""
			+ checkdata
			+ "\" &nbsp;&nbsp;<span><i class='fa fa-spinner fa-spin' id='headerspinner' style='display: none; font-size: 24px'></i></span>";
	document.getElementById("tableTital").innerHTML = html;

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/getEventSummaryDetailQuerry";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		data : "checkdata=" + checkdata,
	}).done(function(data) {
		var html2 = data;
		document.getElementById("eventDetails").innerHTML = html2;
	});
	getidQuerry(checkdata);
}

function getidQuerry(checkdata) {
	checkdata1=checkdata;
	$('#headerspinner').show();
	var table = $('#windowsAllDetails1').DataTable();
	table.clear();
	table.destroy();
	var tableId = "#windowsAllDetails1";
	$(tableId + "").empty();

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/getidQuerry";
	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
				data : "checkdata=" + checkdata + "&range=" + range
				+ "&range1=" + range1,
			})
			.done(
					function(data) {
						//alert(data)
						$('#headerspinner').hide();
						function format(data) {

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

						var a = $("#windowsAllDetails1")
						.on('page.dt', function(e, o) {

							var info = a.page.info();
							// console.log( 'Showing page: '+info.page+'
							// of '+info.pages );

							if (info.page == (info.pages - 1)) {

								// console.log( 'Showing button:
								// '+info.page+' of '+info.pages );

								$('#loadmore').show();
							} else {

								$('#loadmore').hide();

							}

						})
								.DataTable(

										{
											columns : [
													{
														className : 'details-control',
														defaultContent : '',
														data : null,
														orderable : false
													},
//													{
//														data : 'action',
//														title : "Action"
//													},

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
															var per = data
																	+ "%";
															if (data > 71) {

																return type === 'display' ? '<div class="progress">'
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
																// console.log(data)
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
													},
													{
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
														"targets" : [ 12, 13,
																14 ],
														"visible" : false,
														"searchable" : false,
													},
													{
														"targets" : [ 0, 1, 2,
																3, 4, 5, 6, 7,
																8, 11 ],
														"visible" : true,
														render : function(data,
																type, row) {

															return (data == 'NA' || data == 'na') ? '-'
																	: data
														},

													},
													{

														"targets" : [ 9, 10 ],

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
											language : {

												search : 'Search:',

											},
											scrollX : true,
											//dom : 'frtip',
										dom : 'Blfrtip',
										buttons : [ {
											extend : 'copy',
											title : 'Events Of :'+$("#eventDetails").text()+'',
											filename :  'Events Of :'+$("#eventDetails").text()+'',
											exportOptions : {
												// columns :[
												// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
												columns : ':visible',
												search : 'applied',
												order : 'applied'
											}
										}, {
											extend : 'print',
											title : 'Events Of :'+$("#eventDetails").text()+'',
											filename :  'Events Of :'+$("#eventDetails").text()+'',
											exportOptions : {
												// columns :[
												// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
												columns : ':visible',
												search : 'applied',
												order : 'applied'
											}
										},
										/*
										 * { extend: 'pdf', title : 'SysLog Report', filename : 'SysLog
										 * Report', pageSize : 'A0', orientation : 'landscape',
										 * exportOptions : { columns :[
										 * 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15], //columns : ':visible',
										 * //columns : ':visible', search : 'applied', order : 'applied' } },
										 */{
											extend : 'excel',
											// title:
											// 'Customized EXCEL
											// Title',
											title : 'Events Of :'+$("#eventDetails").text()+'',
											filename :  'Events Of :'+$("#eventDetails").text()+'',
											exportOptions : {
												// columns :[
												// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
												columns : ':visible',
												search : 'applied',
												order : 'applied'
											}
										}, {
											extend : 'csv',
											title : 'Events Of :'+$("#eventDetails").text()+'',
											filename :  'Events Of :'+$("#eventDetails").text()+'',
											exportOptions : {
												// columns :[
												// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
												columns : ':visible',
												order : 'applied'
											}
										
										}, 
										{
											extend : 'pdfHtml5',
											orientation: 'portrait', //portrait  ,  landscape
										    pageSize: 'A1', //A3 , A4 , A5 , A6 , legal , letter
											exportOptions : {
											
										          columns : ':visible',
											},
											
										
										
								
										//	customize : function(doc) {doc.pageMargins = [95, 60,50,60 ]; },
//											customize: function(doc) {
//												  doc.content[1].margin = [ 100, 0, 100, 0 ] //left, top, right, bottom
//												}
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
										
											extend : 'colvis'
											
										} ],

									select : true

										// buttons : [
										// {
										// extend : 'excelHtml5',
										// title : 'Event Summary For All
										// Devices Report',
										// className : 'btn btn-primary m-t-10',
										// exportOptions : {
										//
										// columns : [ 0, 2,
										// 3, 4, 5, 6,
										// 7, 8, 11,
										// 12, 13, 14,
										// 15 ]
										// },
										//
										// },
										// /*
										// * { extend : 'pdfHtml5',
										// * title : 'Event Summary
										// * For All Devices Report',
										// * pageSize : 'A0',
										// * className : 'btn
										// * btn-primary m-t-10', //
										// * orientation : //
										// * 'landscape',
										// * exportOptions : { columns : [
										// * 0, 2, 3, 4, 5, 6, 7, 8,
										// * 11, 12, 13, 14, 15 ], } },
										// */
										// {
										// extend : 'copyHtml5',
										// title : 'Event Summary For All
										// Devices Report',
										// className : 'btn btn-primary m-t-10',
										// exportOptions : {
										// columns : [ 0, 2,
										// 3, 4, 5, 6,
										// 7, 8, 11,
										// 12, 13, 14,
										// 15 ]
										// // columns : [ 12, 13,
										// // 14,
										// // 2, 3, 4, 5, 7,
										// // 8, 9, 10, 11,
										// // 15 ],
										// },
										//
										// },
										// {
										// extend : 'csvHtml5',
										// title : 'Event Summary For All
										// Devices Report',
										// className : 'btn btn-primary m-t-10',
										// exportOptions : {
										// columns : [ 0, 2,
										// 3, 4, 5, 6,
										// 7, 8, 11,
										// 12, 13, 14,
										// 15 ]
										//
										// // columns : [ 12, 13,
										// // 14,
										// // 2, 3, 4, 5, 7,
										// // 8, 9, 10, 11,
										// // 15 ],
										//
										// },
										//
										// },
										//
										// /*
										// * { extend : 'csvHtml5', title :
										// * 'Event Summary For All Devices
										// * Report', text : 'Download Log',
										// * className : 'btn btn-primary
										// * m-t-10', exportOptions : {
										// * columns : [ 16 ] } }
										// */
										//
										// ],
										// select : true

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

					});
}

function gettableData(sqlQuery) {
	// var timePeriod=datatext;

	// alert("timePeriod "+timePeriod)

	var event = sqlQuery;
	// var event1 = qString;
	// console.log("event " + event)
	// console.log("event1 " + event1)
	var jsonaArray = [];
	var jsonObject = new Object();
	var event1 = event;
	var myArray = event1;
	// console.log("event1 " + event);
	if (event1.includes(" ")) {
		myArray = event1.split(" ");
	}
	// document.getElementById("branch").innerHTML = myArray[1];
	// console.log("myArray " + myArray)

	var counterOfSplit = 0;

	var columns = [ 'IPAddress', 'DataSource', 'DestinationIP',
			'DestinationPort', 'Facility', 'Level', 'Message', 'Parameter',
			'Protocol', 'SourceIP', 'SourcePort', 'Threat', 'Type', 'Value' ];

	var operators = [ 'equal', 'not_equal', 'contains', 'not_contains', 'in',
			'not_in', 'begins_with', 'not_begins_with' ];

	var joints = [ 'and', 'or' ];

	var errorcount = 0;

	var isVarFound = false;
	var isOperatorFound = false;
	var jointFound = false;
	var valueFound = false;
	var isValueContinue = false;
	var completeValue = false;
	for (let i = 0; i < myArray.length; i++) {
		counterOfSplit++;
		var text = myArray[i];
		if (text.trim().length == 0) {
			// console.log("Blank Value found at index "+i );
		} else {

			if (columns.includes(text)) {

				if (isOperatorFound && valueFound && isVarFound) {
					// console.log(errorcount+" columns ERROR
					// QUERY");
					errorcount++;
				} else {
					jsonObject.id = text;
					// console.log(errorcount+" columns GOOD
					// QUERY");
				}
				isVarFound = true;
				isOperatorFound = false;
				jointFound = false;
				valueFound = false;

			} else if (operators.includes(text)) {

				if (isVarFound && !isOperatorFound && !jointFound) {
					jsonObject.operator = text;
					// console.log(errorcount+" operators GOOD
					// QUERY");
				} else {
					// console.log(errorcount+" operators ERROR
					// QUERY");
					errorcount++;

				}

				isOperatorFound = true;
				jointFound = false;
				isVarFound = false;
				valueFound = false;

			} else if (joints.includes(text)) {

				if (!isVarFound && !isOperatorFound && !jointFound
						&& valueFound) {
					// console.log(errorcount+" joints GOOD
					// QUERY");

					jsonaArray.pop();

					jsonObject.condition = text;
					jsonaArray.push(jsonObject);
					jsonObject = new Object();

				} else {

					// console.log(errorcount+" joints ERROR
					// QUERY");
					// console.log(isVarFound);
					// console.log(isOperatorFound);
					// console.log(jointFound);
					// console.log(valueFound);
					errorcount++;
				}

				jointFound = true;
				isVarFound = false;
				isOperatorFound = false;
				valueFound = false;

			} else {

				// console.log("this should be value \n validate
				// the same ");

				if (!isVarFound && isOperatorFound && !jointFound
						&& !valueFound) {
					// console.log(errorcount+ " joints GOOD
					// QUERY");

					if (text.includes("\"") && isValueContinue) {
						completeValue += " " + text;

						if (text.slice(-1) === "\"") {

							jsonObject.value = completeValue;
							jsonaArray.push(jsonObject);
							jointFound = false;
							isVarFound = false;
							isOperatorFound = false;
							isValueContinue = false;
							valueFound = true;
						}
					} else if (text.includes("\"") && !isValueContinue) {

						var countOfCharacters = (text.match(/\"/g) || []).length
						// console.log(" count of qoutes
						// "+countOfCharacters);
						if (countOfCharacters == 2) {
							jsonObject.value = text;
							jsonaArray.push(jsonObject);
							jointFound = false;
							isVarFound = false;
							isOperatorFound = false;
							valueFound = true;

						} else {
							completeValue = text;
							isValueContinue = true;
						}

					} else {
						completeValue += " " + text;
						errorcount++;
					}

				} else {
					// console.log(isVarFound);
					// console.log(isOperatorFound);
					// console.log(jointFound);
					// console.log(valueFound);
					// console.log(errorcount+" joints ERROR
					// QUERY");
					errorcount++;

				}

			}
		}
	}

	// console.log(isVarFound);
	// console.log(isOperatorFound);
	// console.log(jointFound);
	// console.log(valueFound);
	// console.log(errorcount + " total ERROR QUERY");

	if (errorcount == 0) {

		if (!isVarFound && !isOperatorFound && !jointFound && valueFound) {
			// console.log("GOOD QUERY if");
			// console.log(jsonaArray);
			// console.log(jsonObject);

			document.getElementById('Event').style.borderColor = "green";

		} else {

			// console.log("ERROR QUERY else");

			document.getElementById('Event').style.borderColor = "red";
			$('[data-toggle="tooltip"]').tooltip()
			/*
			 * var tool = $("#tooltip"); var tooltip = new
			 * bootstrap.Tooltip(tool, { boundary: $("body"), });
			 */

			/*
			 * $('#Event').on({ "click": function() { $(this).tooltip({ items:
			 * "#Event", content: "Displaying on click"});
			 * $(this).tooltip("open"); }, "mouseout": function() {
			 * $(this).tooltip("disable"); } });
			 */

			// Show tooltip
			// document.getElementById(""+tooltipId+"").style.visibility =
			// 'visible';
			// QueryCheck();
			// $('input').tooltip();
			/*
			 * swal({ background : '#191c24', text : "Please Enter Valid Event
			 * !!!", width : 300, confirmButtonClass : "btn btn-danger",
			 * cancelButtonClass : "btn btn-danger m-l-10", confirmButtonText :
			 * "OK", preConfirm : function() { location.reload(); } })
			 */
		}
	} else {
		// console.log("ERROR QUERY");
	}
	$('#submitspinner').show();
	var jsonString = JSON.stringify(jsonaArray);
	// console.log("search ::::: " + jsonString);
	// console.log("araarayyy ::::: " + jsonaArray);

	/*
	 * var value123 = jsonString[id]; console.log("id valuueee :::::
	 * "+value123);
	 */

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/listBySelectId";
	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
				data : {
					sqlQuery : sqlQuery,

				}

			})
			.done(
					function(data) {
						// alert(JSON.stringify(data));

						$('#submitspinner').hide();
						/*
						 * var l = window.location; var base_url = l.protocol +
						 * "//"+ l.host + "/"+ l.pathname.split('/')[1]; var
						 * serviceUrl = base_url +
						 * "/dashboard/dashboardunreadevent"; $.ajax({ url :
						 * serviceUrl, type : 'post', dataType : 'json', data :
						 * "ip=" + "all", }).done(function(data) { if (type ===
						 * "all") { document.getElementById("hrs").innerHTML = " "+
						 * data[2]+ " - "+ data[1]; } else if (type === "Hr") {
						 * document.getElementById("hrs").innerHTML = value; }
						 * else { var lable = value.split('#'); // alert(lable)
						 * document.getElementById("hrs").innerHTML = lable[0]; // + "
						 * events for " + lable[1]; } });
						 */

						function format(data) {
							// alert(JSON.stringify(data))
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
						// console.log(data);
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

															var per = data
																	+ "%";
															if (data > 71) {

																return type === 'display' ? '<div class="progress">'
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
																// console.log(data)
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
													},
													{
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
														"targets" : [ 12, 13,
																14, 15 ],
														"visible" : false,
														"searchable" : false,
													},
													{
														"targets" : [ 0, 1, 2,
																3, 4, 5, 6, 7,
																8, 11 ],
														"visible" : true,
														render : function(data,
																type, row) {

															return (data == 'NA' || data == 'na') ? '-'
																	: data
														},

													},
													{

														"targets" : [ 9, 10 ],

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

															   columns : ':visible',

														},

													},

													{
														extend : 'copyHtml5',
														title : 'Event Summary For All Devices Report',
														className : 'btn btn-primary m-t-10',
														exportOptions : {
															   columns : ':visible',
														},

													},
													{
														extend : 'csvHtml5',
														title : 'Event Summary For All Devices Report',
														className : 'btn btn-primary m-t-10',
														exportOptions : {
															   columns : ':visible',

														},

													}, ],
											select : true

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
function load_more_(){

	
	$("#tohideonloadid").addClass("disable-div22");
	$('#loaderrrr').show();

	range = range + range1;
	range1 = 200;

	$('#loadmore').hide();

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/getidQuerry";
	$
			.ajax({
				url : serviceUrl,
				type : 'post',
				data : "checkdata=" + checkdata1 + "&range=" + range
				+ "&range1=" + range1,
				dataType : 'json',
				success : function(data) {
				
					if(!data.length) {
					//   alert("no data available");
					   swal({
							background : '#191c24',
							title : "No data Available",
							type : "warning",
							width : 350,
							height : 200,
							confirmButtonClass : "btn btn-success",
							confirmButtonText : "OK",
							inputAttributes : {
								autocapitalize : 'off'
							},
							preConfirm : function() {
								location.reload();
							}
						})
						$('#loaderrrr').hide();
						$("#tohideonloadid").removeClass(
								"disable-div22");
					}
					else{
						
					
//						var l = window.location;
//						var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//						var serviceUrl = base_url + "/dashboard/dashboardlistingaction";
//						// serviceUrl = "getEventData11";
						$
								.ajax(
										{
											type : 'POST',
											url : serviceUrl,
											// processData: false,
											async : true,
											dataType : 'json',
											data : "checkdata=" + checkdata1 + "&range=" + range
											+ "&range1=" + range1,
										})
								.done(
										function(data) {
										

											//$('#headerspinner1').hide();
											$('#loaderrrr').hide();
											$("#tohideonloadid").removeClass(
													"disable-div22");
											

											function format(data) {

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
											
												

										

										})

						var t25 = $('#windowsAllDetails1').DataTable();

						for (let i = 0; i < data.length; i++) {

							t25.row.add(data[i]).draw(false);

						}
										
						}
										
								
										
					}

			
			});



		}


