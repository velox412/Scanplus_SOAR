window.onload = function() {
	// set endpoint and your access key
	$('#lastloginmodel').hide();
	var html = '<font style="font-size: 13px"> All Device Event Dashboard </font>';
	document.getElementById("b1").innerHTML = html;
	if ($("#pieChartrequirement").length) {
		var pieChartCanvas = $("#pieChartrequirement").get(0).getContext("2d");
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/ADUserStatus";
		$
				.ajax({
					type : 'POST',
					url : serviceUrl,
					dataType : 'json',
				// data : "ip=" + "all"

				})
				.done(
						function(data) {
							// //alert(JSON.stringify(data))

							// var name = data[0]['name4'];
							// var all = data[0]['y4'];
							// //alert(all)
							// var i;
							// var text1;
							var all = new Array();
							var name = new Array();
							for (i = 0; i < data.length; i++) {
								all[i] = data[i]['y4'];
								name[i] = data[i]['name4'] + '('
										+ data[i]['y4'] + ')'
							}
							// //alert(all)
							var doughnutPieData4 = {
								datasets : [ {
									data : all,
									backgroundColor : [
											'rgba(255, 81, 49, 0.5)',
											'rgba(54, 162, 235, 0.5)',
											'rgba(255, 206, 86, 0.5)',
											'rgba(75, 192, 192, 0.5)',
											'rgba(153, 102, 255, 0.5)',
											'rgba(255, 159, 64, 0.5)',
											'rgba(55, 157, 60, 0.5)',
											'rgba(252, 195, 45, 0.5)',
											'rgba(205, 217, 44, 0.5)',
											'rgba(155, 160, 34, 0.5)',
											'rgba(135, 130, 32, 0.5)' ],
									borderColor : [ 'rgba(255, 81, 49, 0.5)',
											'rgba(54, 162, 235, 0.5)',
											'rgba(255, 206, 86, 0.5)',
											'rgba(75, 192, 192, 0.5)',
											'rgba(153, 102, 255, 0.5)',
											'rgba(255, 159, 64, 0.5)',
											'rgba(55, 157, 60, 0.5)',
											'rgba(252, 195, 45, 0.5)',
											'rgba(205, 217, 44, 0.5)',
											'rgba(155, 160, 34, 0.5)',
											'rgba(135, 130, 32, 0.5)' ],

									dataNme : name
								} ],

								// These labels appear in the legend and in the
								// tooltips
								// when hovering different arcs
								labels : name
							};
							var pieChart = new Chart(
									pieChartCanvas,
									{
										type : 'doughnut',
										data : doughnutPieData4,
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
											// onClick: function(event,
											// legendItem) {
											// ////alert('ok')
											// ////alert(e)
											//						
											// var myJSON =
											// JSON.stringify(legendItem);
											// ////alert(myJSON)
											// var s=legendItem['text'];
											// var s2=s.indexOf("(");
											// var res = s.substring(0,s2);
											// //alert(res)
											// onclickInfo1("ip_val", s);
											// },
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
												$("#pieChartrequirement").css(
														"cursor",
														elements[0] ? "pointer"
																: "default");
											},
											onClick : function(e) {
												var activePoints = pieChart
														.getElementsAtEvent(e);
												// var myJSON =
												// JSON.stringify(pieChartdevicetypeevent.getElementsAtEvent(e));
												// //alert(activePoints[0])
												if (activePoints[0]) {
													var chartData = activePoints[0]['_chart'].config.data;
													var idx = activePoints[0]['_index'];
													// //alert(idx)
													var label = chartData.labels[idx];
													var value = chartData.datasets[0].data[idx];

													var url = "http://example.com/?label="
															+ label
															+ "&value="
															+ value;
													//console.log(url);
													// //alert(url);
													var ips = label.substring(
															0,
															label.indexOf('('))
													// //alert("ips "+ips)
													complianceDetails14(ips);
												}
											}

										},
									});

						});
	}
	$(function() {
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/dashboardADuser";
		$.ajax({
			url : serviceUrl,
			type : 'post',
			dataType : 'json',
		// data : "type1=" + "active" +"&type2="+"inactive",
		}).done(
				function(data) {
					// //alert(data)
					var a = $("#EventAllDetails").DataTable({
						"paging" : false,
						"ordering" : false,
						"info" : false,
						"searching" : false,
						scrollY : false,
						data : data
					}).buttons().container().appendTo(
							'#EventAllDetails_wrapper .col-md-6:eq(0)');
				});

	});
	$(function() {
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/ADuserLock";
		$.ajax({
			url : serviceUrl,
			type : 'post',
			dataType : 'json',
		// data : "type1=" + "active" +"&type2="+"inactive",
		}).done(
				function(data) {
					// //alert(data)
					var a = $("#EventAllDetailsLock").DataTable({
						"paging" : false,
						"ordering" : false,
						"info" : false,
						"searching" : false,
						"scrollY" : "200px",
						"scrollCollapse" : true,
						data : data
					}).buttons().container().appendTo(
							'#EventAllDetailsLock_wrapper .col-md-6:eq(0)');
				});

	});

	$(function() {
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/ADuserUnLock";
		$.ajax({
			url : serviceUrl,
			type : 'post',
			dataType : 'json',
		// data : "type1=" + "active" +"&type2="+"inactive",
		}).done(
				function(data) {
					// //alert(data)
					var a = $("#EventAllDetailsUnlock").DataTable({
						"paging" : false,
						"ordering" : false,
						"info" : false,
						"searching" : false,
						"scrollY" : "200px",
						"scrollCollapse" : true,
						data : data
					}).buttons().container().appendTo(
							'#EventAllDetailsUnlock_wrapper .col-md-6:eq(0)');
				});

	});
	$(function() {
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/ADUserLogon";
		$.ajax({
			url : serviceUrl,
			type : 'post',
			dataType : 'json',
		// data : "type1=" + "active" +"&type2="+"inactive",
		}).done(
				function(data) {
					// //alert(data)
					var a = $("#EventAllDetailsLogon").DataTable({
						"paging" : false,
						"ordering" : false,
						"info" : false,
						"searching" : false,
						"scrollY" : "200px",
						"scrollCollapse" : true,
						data : data
					}).buttons().container().appendTo(
							'#EventAllDetailsLogon_wrapper .col-md-6:eq(0)');
				});

	});
	$(function() {
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/ADUserReset";
		$.ajax({
			url : serviceUrl,
			type : 'post',
			dataType : 'json',
		// data : "type1=" + "active" +"&type2="+"inactive",
		}).done(
				function(data) {
					// //alert(data)
					var a = $("#EventAllDetailsReset").DataTable({
						"paging" : false,
						"ordering" : false,
						"info" : false,
						"searching" : false,
						"scrollY" : "200px",
						"scrollCollapse" : true,
						data : data
					}).buttons().container().appendTo(
							'#EventAllDetailsReset_wrapper .col-md-6:eq(0)');
				});

	});

	$(function() {
		// //alert('ok')
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/eventdatailslistsource";
		// serviceUrl = "getEventData11";
		// //alert(serviceUrl)
		$
				.ajax({
					type : 'POST',
					url : serviceUrl,
					dataType : 'json',
				// data : "ip=" + "all"
				})
				.done(
						function(data) {
							// //alert(JSON.stringify(data))
							var a = $("#EventAllDetailssource")
									.DataTable(
											{
												columns : [
														{
															className : 'f32', // used
															// by
															// world-flags-sprite
															// library
															data : 'country',
															render : function(
																	data, type) {
																// //alert(data)
																if (type === 'display') {
																	// //alert(data.toLowerCase())
																	var country = data
																			.toLowerCase();
																	// //alert(data)

																	if (data !== 'NA') {
																		return '<span class="flag '
																				+ data
																				+ '"></span> ';
																	} else {
																		return '<span class=""></span> ';
																	}

																}

																return data;
															}
														},

														{
															data : 'ip'
														}, {
															data : 'threat'
														}, {
															data : 'count'
														},

												],
												"paging" : false,
												"ordering" : false,
												"info" : false,
												"searching" : false,
												data : data,

											});
							// a.buttons().container().appendTo("#dataTable1_wrapper
							// .col-md-6:eq(0)")
						});
	});

	if ($("#pieChartdevicetype").length) {
		var pieChartdevicetypeCanvas = $("#pieChartdevicetype").get(0)
				.getContext("2d");
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/devicetypedashboard/ADdevicetypePie";
		// //alert('okj')
		$
				.ajax({
					type : 'POST',
					url : serviceUrl,
					dataType : 'json',
					data : 'ip='
				})
				.done(
						function(data) {
							// //alert(data)
							var src_ipdada = data[0]['srcip'];

							var myJSON = JSON.stringify(src_ipdada);
							// //alert( myJSON)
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
									backgroundColor : [
											'rgba(255, 99, 132, 0.5)',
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
								labels : name1
							};
							var pieChartdevicetype = new Chart(
									pieChartdevicetypeCanvas,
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
													// //alert('ok')
													// //alert(e)

													var myJSON = JSON
															.stringify(legendItem);
													// //alert(myJSON)
													var s = legendItem['text'];
													var s2 = s.indexOf("(");
													var res = s
															.substring(0, s2);

													// //alert(res)
													onclickInfoAD(s);
												},
											},
											title : {
												display : false,
												position : "top",
												// text: "Top Destination Port",
												fontSize : 23,
												fontColor : "white",

											},
											tooltips : {
												custom : function(tooltip) {
													if (!tooltip)
														return;
												},

											},

											onHover : function(event, elements) {
												$("#pieChartdevicetypeevent")
														.css(
																"cursor",
																elements[0] ? "pointer"
																		: "default");
											},
											onClick : function(e) {
												var activePoints = pieChartdevicetype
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
													// //alert(url);
													onclickInfoAD(label);
												}
											}

										},
									});

						});

	}

}
function complianceDetails14(ips) {
	// //alert(ips)
	$("#addEventModel").modal("show");
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/ADuserStatusListing";
	$.ajax({
		url : serviceUrl,
		type : 'post',
		dataType : 'json',
		data : "status=" + ips,
	}).done(function(data) {

		// //alert (JSON.stringify(data))
		$("#companytitle").text(data[1].status);
		/*
		 * for (var i = 0; i < data.length; i++) { all[i]=data[i]['name']; }
		 */
		var a = $("#onclickStatusList").DataTable({

			"paging" : false,
			"ordering" : false,
			"info" : false,
			"searching" : false,
			// "scrollX" : true,
			"scrollY" : "300px",
			"scrollCollapse" : true,

			/*
			 * "scrollY" : true, "scrollX" : false,
			 */
			data : data,
			"order" : [ [ 1, "desc" ] ],
			lengthChange : !1,
			pageLength : 10,
			lengthChange : false,
			lengthMenu : [ [ 10, 50, 100, -1 ], [ 10, 50, 100, "All" ] ],
			retrieve : true,
			columns : [

			{
				data : 'name',
				title : "USERNAME"
			// "width" : "20",

			},

			{
				data : 'status',
				title : "STATUS"
			},

			],
			columnDefs : [ {
				"width" : 20,
				"targets" : 0
			},

			],

		}).destroy().appendTo('#onclickStatusList_wrapper .col-md-6:eq(0)');

	});
	a.columns.adjust().draw();

	$('#addEventModel').on('shown.bs.modal ', function(e) {
		$($.fn.dataTable.tables(true)).DataTable().columns.adjust();
	});

}

function onclickInfo(name) {
//	//alert("onclickInfo")
//	//alert(name)
	// //alert(data1)
	$('#onClickDataTableDivAD').hide();
	$('#onClickDataTableDivevent').hide();

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/lastloginlist";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "type=" + name
	// + "&data=" + data1
	}).done(function(data) {

		if (name === 'all_user') {
			// //alert("insiide all_user"+name)
			var html = 'Total User Summary';
			document.getElementById("detailsHead").innerHTML = html;

		} else if (name === 'last_user') {
			var html = 'Last (10 Min) Login User';
			document.getElementById("detailsHead").innerHTML = html;
		} else if (name === 'enable_user') {
			var html = 'Enable User Summary';
			document.getElementById("detailsHead").innerHTML = html;
		} else if (name === 'disable_user') {
			var html = 'Disable User Summary';
			document.getElementById("detailsHead").innerHTML = html;
		} else if (name === 'change_pass_user') {
			var html = 'Last (10 Min) User Password Change';
			document.getElementById("detailsHead").innerHTML = html;
		} else if (name === 'crea_ad_user') {
			var html = 'Create AD User Summary';
			document.getElementById("detailsHead").innerHTML = html;
		} else if (name === 'del_ad_user') {
			var html = 'Delete AD User Summary';
			document.getElementById("detailsHead").innerHTML = html;
		} else if (name === 'unlock_user') {
			var html = 'Unlocked User Summary';
			document.getElementById("detailsHead").innerHTML = html;
		} else if (name === 'lock_user') {
			var html = 'Locked User Summary';
			document.getElementById("detailsHead").innerHTML = html;
		}

		$('#onClickDataTableDiv').show();
		$('#onClickDataTable1').hide();
		document.getElementById("onClickDataTable").scrollIntoView();
		$('#onClickDataTable').DataTable().destroy();
		var a = $("#onClickDataTable").DataTable({
			lengthChange : !1,
			pageLength : 10,
			lengthChange : false,
			lengthMenu : [ [ 10, 50, 100, -1 ], [ 10, 50, 100, "All" ] ],
			retrieve : true,
			scrollX : true,
			ordering : false,
			data : data,
			dom : 'Blfrtip',
			buttons : [ {
				extend : 'excelHtml5',
				title : 'Summary Report',
				className : 'btn btn-primary m-t-10',
			}, {
				extend : 'pdfHtml5',
				title : 'Summary Report',
				className : 'btn btn-primary m-t-10',
				pageSize : 'A0',

			}, {
				extend : 'copyHtml5',
				title : 'Summary Report',
				className : 'btn btn-primary m-t-10',
			}, {
				extend : 'csvHtml5',
				title : 'Summary Report',
				className : 'btn btn-primary m-t-10',
			},

			],
			language : {

				search : 'Search:',

			},

		});

	});

}
function onclickInfoevent(name) {
	// //alert("onclickInfoevent")
	// //alert(name)
	// //alert(data1)
	$('#onClickDataTableDivAD').hide();
	$('#onClickDataTableDiv').hide();

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/lastloginlist";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "type=" + name
	// + "&data=" + data1
	}).done(function(data) {

		if (name === 'change_pass_user') {
			var html = 'Last (10 Min) User Password Change';
			document.getElementById("detailsHeadevent").innerHTML = html;
		} else if (name === 'crea_ad_user') {
			var html = 'Create AD User Summary';
			document.getElementById("detailsHeadevent").innerHTML = html;
		} else if (name === 'del_ad_user') {
			var html = 'Delete AD User Summary';
			document.getElementById("detailsHeadevent").innerHTML = html;
		} else if (name === 'unlock_user') {
			var html = 'Unlocked User Summary';
			document.getElementById("detailsHeadevent").innerHTML = html;
		} else if (name === 'lock_user') {
			var html = 'Locked User Summary';
			document.getElementById("detailsHeadevent").innerHTML = html;
		}

		$('#onClickDataTableDivevent').show();
		$('#onClickDataTable1').hide();
		document.getElementById("onClickDataTableevent").scrollIntoView();
		$('#onClickDataTableevent').DataTable().destroy();
		var a = $("#onClickDataTableevent").DataTable({
			lengthChange : !1,
			pageLength : 10,
			lengthChange : false,
			lengthMenu : [ [ 10, 50, 100, -1 ], [ 10, 50, 100, "All" ] ],
			retrieve : true,
			scrollX : true,
			ordering : false,
			data : data,
			dom : 'Blfrtip',
			buttons : [ {
				extend : 'excelHtml5',
				title : 'Summary Report',
				className : 'btn btn-primary m-t-10',
			}, {
				extend : 'pdfHtml5',
				title : 'Summary Report',
				className : 'btn btn-primary m-t-10',
				pageSize : 'A0',

			}, {
				extend : 'copyHtml5',
				title : 'Summary Report',
				className : 'btn btn-primary m-t-10',
			}, {
				extend : 'csvHtml5',
				title : 'Summary Report',
				className : 'btn btn-primary m-t-10',
			},

			],
			language : {

				search : 'Search:',

			},

		});

	});

}

function downloadImage(value) {
	// //alert('ok=' + value)
	onclickInfo(value);

}

function onclickInfoAD(name) {
//	 //alert("onclickInfoAD")
//	 //alert(name)
	// //alert(data1)
	$('#onClickDataTableDiv').hide();
	$('#onClickDataTableDivevent').hide();

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/lastloginlist";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "type=" + name
	// + "&data=" + data1
	}).done(function(data) {
		// //alert("data "+data)

		var html = 'IP Wise Summary';
		document.getElementById("detailsHeadAD").innerHTML = html;

		$('#onClickDataTableDivAD').show();
		$('#onClickDataTable1').hide();
		document.getElementById("onClickDataTableAD").scrollIntoView();
		$('#onClickDataTableAD').DataTable().destroy();
		var a = $("#onClickDataTableAD").DataTable({
			lengthChange : !1,
			pageLength : 10,
			lengthChange : false,
			lengthMenu : [ [ 10, 50, 100, -1 ], [ 10, 50, 100, "All" ] ],
			retrieve : true,
			scrollX : true,
			ordering : false,
			data : data,
			dom : 'Blfrtip',
			buttons : [ {
				extend : 'excelHtml5',
				title : 'Summary Report',
				className : 'btn btn-primary m-t-10',
			}, {
				extend : 'pdfHtml5',
				title : 'Summary Report',
				className : 'btn btn-primary m-t-10',
				pageSize : 'A0',

			}, {
				extend : 'copyHtml5',
				title : 'Summary Report',
				className : 'btn btn-primary m-t-10',
			}, {
				extend : 'csvHtml5',
				title : 'Summary Report',
				className : 'btn btn-primary m-t-10',
			},

			],
			language : {

				search : 'Search:',

			},

		});

	});

}