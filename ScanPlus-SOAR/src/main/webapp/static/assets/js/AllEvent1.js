var input4;
var finalfilter1 = "";
window.onload = function() {
	// console.log("in onload");
	// alert("in onload");

	$('#exmpl').hide();
	$("#modal-Select").modal("hide");
	$('#exmpl2').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#fromdatetodate').hide();
	$('#input2').hide();
	$('#l_msg1').hide();
	$('#val2').hide();
	$('#FromDate3').hide();
	$('#timediv').hide();
	$('#ip').hide();
	$('#FromDate').datetimepicker({
		autoclose : true,
		format : 'yyyy-mm-dd hh:ii:ss',
		todayHighlight : !0
	}).on('change', function() {
		callToolTipCreateUser1('FromDate', 'hide');
	});
	$('#ToDate').datetimepicker({
		autoclose : true,
		format : 'yyyy-mm-dd hh:ii:ss',
		todayHighlight : !0
	}).on('change', function() {
		callToolTipCreateUser1('ToDate', 'hide');
	});

	$('#FromDate0').datetimepicker({
		autoclose : true,
		format : 'yyyy-mm-dd hh:ii:ss',
		todayHighlight : !0
	}).on('change', function() {
		callToolTipCreateUser1('FromDate', 'hide');
	});
	$('#ToDate0').datetimepicker({
		autoclose : true,
		format : 'yyyy-mm-dd hh:ii:ss',
		todayHighlight : !0
	}).on('change', function() {
		callToolTipCreateUser1('ToDate', 'hide');
	});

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

	$("#device_ip").multiselect({
		buttonWidth : '97%',
		includeSelectAllOption : true,
		enableFiltering : true,
	});
	var l = window.location;

	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/report/getBranch";
	$
			.ajax({
				url : serviceUrl,
				type : 'POST',
				dataType : 'json'
			})
			.done(
					function(data) {
						// alert(JSON.stringify(data));
						var d = data;
						// alert(d);
						var length = d.length;
						var html = ' <select class="form-control" style="color: white;background-color: #2A3038;" id="branch_name" name="branch_name" multiple="multiple" onchange="JavaScript:showDeviceName5()" data-toggle="tooltip">';
						for (var i = 0; i < length; i++) {
							html += '<option value="' + d[i] + '">' + d[i]
									+ '</option>';
						}
						document.getElementById("branch_nameDiv").innerHTML = html;
						multi2();

					});

	function multi2() {

		$("#branch_name")
				.multiselect(
						{
							buttonWidth : '97%',
							includeSelectAllOption : true,
							enableFiltering : true,
							// includeFilterClearBtn:false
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

	/*----*/
	/*
	 * var l = window.location; var base_url = l.protocol + "//" + l.host + "/" +
	 * l.pathname.split('/')[1]; var serviceUrl = base_url + "/Events/alias"; $
	 * .ajax({ type : 'POST', url : serviceUrl, dataType : 'JSON', // data :
	 * "data=" + data,
	 * 
	 * }).done(function(data) { //alert(data); var d = data; var html1=""; var
	 * finalfilterr = "";
	 * 
	 * let length = d.length;
	 * 
	 * for (let i = 0; i < length; i++) {
	 * 
	 * html1 +='<tr class="odd" style="color: white;"><td class="sorting_1" onclick="alias_name(\'' + d[i] + '\')" >' +
	 * d[i]+'</td></tr>'; } finalfilterr = html1;
	 * document.getElementById("tbodyy").innerHTML = finalfilterr;
	 * 
	 * 
	 * });
	 */
	/*------*/

	/*-------*/
}

function alias_name(alias) {

	$('#severityreport').hide();
	$('#logloading').show();
	// console.log("data"+data);
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Events/savedCustomReport";
	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
				data : "alias1=" + alias,

			})
			.done(
					function(data) {
						$("#table-container").append("");
						$('#loading').hide();
						// console.log(JSON.stringify(data))
						// $('#Listing').DataTable().destroy();
						var a = $("#Listing")
								.DataTable(
										{
											'rowCallback' : function(row, data,
													index) {
												$(row).css('color', 'white')
											},

											columnDefs : [

													{
														"targets" : [ 0, 1, 2,
																3, 4, 5, 6, 7,
																8, 9, 10, 11,
																12, 13, 14, 15,
																16, 17, 18, 19 ],
														"visible" : true,
														render : function(data,
																type, row) {

															return (data == 'NA'
																	|| data == 'na' || data == undefined) ? '-'
																	: data
														},

													},

													{
														"targets" : [ 7, 10 ],

														"render" : function(
																data, type,
																full, meta) {
															if (data == 'NA'
																	|| data == 'na') {
																return '-';
															} else {
																return "<div class='text-wrap width-500'>"
																		+ data
																		+ "</div>";
															}
														},

													} ],
											lengthChange : !1,
											pageLength : 10,
											lengthChange : false,
											lengthMenu : [ [ 10, 50, 100, -1 ],
													[ 10, 50, 100, "All" ] ],
											retrieve : true,
											// dom : 'Blfrtip',
											scrollX : true,
											data : data,
											buttons : [ {
												extend : 'copy',
												title : 'SysLog Report',
												filename : 'SysLog Report',
												exportOptions : {

													columns : ':visible',
													search : 'applied',
													order : 'applied'
												}
											}, {
												extend : 'print',
												title : 'SysLog Report',
												filename : 'SysLog Report',
												exportOptions : {

													columns : ':visible',
													search : 'applied',
													order : 'applied'
												}
											}, {
												extend : 'excel',
												// title: 'Customized EXCEL
												// Title',
												title : 'SysLog Report',
												filename : 'SysLog Report',
												exportOptions : {

													columns : ':visible',
													search : 'applied',
													order : 'applied'
												}
											}, {
												extend : 'csv',
												title : 'SysLog Report',
												filename : 'SysLog Report',
												exportOptions : {

													columns : ':visible',
													order : 'applied'
												}
											}, {
												extend : 'colvis'
											} ],

											"oLanguage" : {
												"sSearch" : "Search:"
											}
										}).buttons().container().appendTo(
										'#Listing_wrapper .col-md-6:eq(0)');

					});

}
function Date1() {

	// console.log("in Date1");
	// alert("in Date1");

	var html = '<a onclick="Date1()"><span class="nirvana-summary-value" style="color: #fff;font-size: 18px;margin-left: -3%;">Custom Range</span></a>';
	document.getElementById("buttonselect").innerHTML = html;
	$('#fromdatetodate').show();
}

function Select() {
	
	
	$("#modal-Select").modal("show");
	$("#branch_name option:selected").prop("selected", false);
	$("#branch_name").multiselect('refresh');
	$('#branch_name').val(-100).trigger('change');


	
}
function Range() {
	$("#modal-Range").modal("show");

}

function l_level() {

	// console.log("in l_level");
	// alert("in Date1");
	$('#exmpl2').hide();
	$('#input2').show();
	$('#exmpl').show();
	$('#l_msg1').hide();
	$('#val2').hide();
	$('#FromDate3').hide();
	$('#timediv').hide();
	$('#fromdatetodate').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#ip').hide();
	input4 = "l_level";

}
function ip_address() {

	$('#exmpl').hide();
	$('#exmpl2').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#fromdatetodate').hide();
	$('#input2').hide();
	$('#l_msg1').hide();
	$('#val2').hide();
	$('#FromDate3').hide();
	$('#timediv').hide();
	$('#ip').show();
	input4 = "ip_address";
}
function l_msg() {

	// console.log("in l_msg");
	// alert("in Date1");

	$('#exmpl2').hide();
	$('#l_msg1').show();
	$('#val2').show();
	$('#input2').hide();
	$('#FromDate3').hide();
	$('#timediv').hide();
	$('#fromdatetodate').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#exmpl').hide();
	$('#ip').hide();
	input4 = "l_msg";

}
function l_rawmsg() {

	// console.log("in l_rawmsg");
	// alert("in Date1");
	$('#exmpl2').hide();
	$('#l_msg1').show();
	$('#val2').show();
	$('#input2').hide();
	$('#FromDate3').hide();
	$('#timediv').hide();
	$('#fromdatetodate').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#exmpl').hide();
	$('#ip').hide();
	input4 = "l_rawmsg";

}
function l_severity() {

	// console.log("in l_severity");
	// alert("in Date1");
	$('#exmpl2').hide();
	$('#l_msg1').show();
	$('#val2').show();
	$('#input2').hide();
	$('#FromDate3').hide();
	$('#timediv').hide();
	$('#fromdatetodate').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#exmpl').hide();
	$('#ip').hide();
	input4 = "l_severity";

}
function l_threat() {

	// console.log("in l_threat");
	// alert("in Date1");
	$('#exmpl2').hide();
	$('#l_msg1').show();
	$('#val2').show();
	$('#input2').hide();
	$('#FromDate3').hide();
	$('#timediv').hide();
	$('#fromdatetodate').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#exmpl').hide();
	$('#ip').hide();
	input4 = "l_threat";

}
function l_value() {

	// console.log("in l_value");
	// alert("in Date1");
	$('#l_msg1').show();
	$('#exmpl2').hide();
	$('#val2').show();
	$('#input2').hide();
	$('#FromDate3').hide();
	$('#timediv').hide();
	$('#fromdatetodate').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#exmpl').hide();
	$('#ip').hide();
	input4 = "l_value";
}
function l_source_port() {

	// console.log("in l_value");
	// alert("in Date1");
	$('#input2').show();
	$('#fromdatetodate').hide();
	$('#l_msg1').hide();
	$('#val2').hide();
	$('#FromDate3').hide();
	$('#timediv').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#exmpl').hide();
	$('#exmpl2').show();
	$('#ip').hide();
	input4 = "l_source_port";
}
function l_destination_port() {

	// console.log("in l_value");
	// alert("in Date1");
	$('#input2').show();
	$('#fromdatetodate').hide();
	$('#l_msg1').hide();
	$('#val2').hide();
	$('#FromDate3').hide();
	$('#timediv').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#exmpl').hide();
	$('#exmpl2').show();
	$('#ip').hide();

	input4 = "l_destination_port";
}
function l_param() {

	// console.log("in l_param");
	$('#fromdatetodate').hide();
	$('#exmpl2').hide();
	$('#l_msg1').show();
	$('#val2').show();
	$('#input2').hide();
	$('#FromDate3').hide();
	$('#timediv').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#exmpl').hide();
	$('#ip').hide();
	input4 = "l_param";

}
function l_date() {
	//
	// console.log("in l_param");
	// $('#exmpl2').hide();
	// $('#Fromto').show();
	// $('#fromdatetodate').hide();
	// $('#input2').hide();
	// $('#l_msg1').hide();
	// $('#val2').hide();
	// $('#timediv').hide();
	// $('#FromDate0').show();
	// $('#ToDate0').show();
	// $('#label4').show();
	// $('#label5').show();
	// $('#exmpl').hide();
	// $('#ip').hide();
	// input4 = "l_date";
}

function l_time() {

	// console.log("in l_value");

	$('#exmpl2').hide();
	$('#timediv').show();
	$('#fromdatetodate').hide();
	$('#input2').hide();
	$('#l_msg1').hide();
	$('#val2').hide();
	$('#FromDate3').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#exmpl').hide();
	$('#ip').hide();
	input4 = "l_time";

}
function r_time() {

	// console.log("in r_time");
	$('#exmpl2').hide();
	$('#timediv').show();
	$('#fromdatetodate').hide();
	$('#input2').hide();
	$('#l_msg1').hide();
	$('#val2').hide();
	$('#FromDate3').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#exmpl').hide();
	$('#ip').hide();
	input4 = "r_time";

}

function Date2() {

	// console.log("in Date");
	// alert("in Date1");

	$('#fromdatetodate').hide();

	var html = '<a onclick="Date2()"><span class="nirvana-summary-value" style="color: #fff;font-size: 18px;margin-left: -3%;">Last 1 Year</span></a>';
	document.getElementById("buttonselect").innerHTML = html;
}
function Date3() {

	// console.log("in Date");
	// alert("in Date1");

	$('#fromdatetodate').hide();

	var html = '<a onclick="Date3()"><span class="nirvana-summary-value" style="color: #fff;font-size: 18px;margin-left: -3%;">Last 30 Days</span></a>';
	document.getElementById("buttonselect").innerHTML = html;
}
function Date4() {

	// console.log("in Date");
	// alert("in Date1");

	$('#fromdatetodate').hide();

	var html = '<a onclick="Date4()"><span class="nirvana-summary-value" style="color: #fff;font-size: 18px;margin-left: -3%;">Last 7 Days</span></a>';
	document.getElementById("buttonselect").innerHTML = html;
}
function Date5() {

	// console.log("in Date");
	// alert("in Date1");

	$('#fromdatetodate').hide();

	var html = '<a onclick="Date5()"><span class="nirvana-summary-value" style="color: #fff;font-size: 18px;margin-left: -3%;">Last 24 Hours</span></a>';
	document.getElementById("buttonselect").innerHTML = html;
}
function Date6() {

	// console.log("in Date");
	// alert("in Date1");

	$('#fromdatetodate').hide();

	var html = '<a onclick="Date6()"><span class="nirvana-summary-value" style="color: #fff;font-size: 18px;margin-left: -3%;">Last 30 Minutes</span></a>';
	document.getElementById("buttonselect").innerHTML = html;
}
function filter() {
	$("#modalfilter").modal("show");
	
	var p = "";
	$('#input2').val(p);
	$('#esc_mail').val(p);
	$('#valuett').val(p);
	$('#Ip1').val(p);
	$('#Ip2').val(p);
	$('#Ip3').val(p);
	$('#Ip4').val(p);
	$('#Ip5').val(p);
	$('#Ip6').val(p);
	$('#Ip7').val(p);
	$('#Ip8').val(p);
	$('#operator').val(p);
	$('#value').val(p);
	$('#timepickerfrom1').val(p);
	$('#timepickerto1').val(p);

	/*--*/
	$('#exmpl').hide();
	$('#exmpl2').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	// $('#fromdatetodate').hide();
	$('#input2').hide();
	$('#l_msg1').hide();
	$('#val2').hide();
	$('#FromDate3').hide();
	$('#timediv').hide();
	$('#ip').hide();

}
function l_facility() {

	$('#timediv').hide();
	$('#exmpl2').hide();
	$('#fromdatetodate').hide();
	$('#input2').hide();
	$('#l_msg1').show();
	$('#val2').show();
	$('#FromDate3').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#exmpl').hide();
	$('#ip').hide();
	input4 = "l_facility";

}

function l_protocol() {

	$('#timediv').hide();
	$('#exmpl2').hide();
	$('#fromdatetodate').hide();
	$('#input2').hide();
	$('#l_msg1').show();
	$('#val2').show();
	$('#FromDate3').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#exmpl').hide();
	$('#ip').hide();
	input4 = "l_protocol";
}
function l_subtype() {

	$('#timediv').hide();
	$('#exmpl2').hide();
	$('#fromdatetodate').hide();
	$('#input2').hide();
	$('#l_msg1').show();
	$('#val2').show();
	$('#FromDate3').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#exmpl').hide();
	$('#ip').hide();
	input4 = "l_subtype";
}
function l_type() {

	$('#timediv').hide();
	$('#exmpl2').hide();
	$('#fromdatetodate').hide();
	$('#input2').hide();
	$('#l_msg1').show();
	$('#val2').show();
	$('#FromDate3').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#exmpl').hide();
	$('#ip').hide();
	input4 = "l_type";
}
function l_datasource() {

	$('#exmpl').hide();
	$('#exmpl2').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#fromdatetodate').hide();
	$('#input2').hide();
	$('#l_msg1').hide();
	$('#val2').hide();
	$('#FromDate3').hide();
	$('#timediv').hide();
	$('#ip').show();
	input4 = "l_datasource";
}
function l_source_ip() {

	$('#exmpl').hide();
	$('#exmpl2').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#fromdatetodate').hide();
	$('#input2').hide();
	$('#l_msg1').hide();
	$('#val2').hide();
	$('#FromDate3').hide();
	$('#timediv').hide();
	$('#ip').show();
	input4 = "l_source_ip";
}
function l_destination_ip() {

	$('#exmpl').hide();
	$('#exmpl2').hide();
	$('#label4').hide();
	$('#label5').hide();
	$('#FromDate0').hide();
	$('#ToDate0').hide();
	$('#fromdatetodate').hide();
	$('#input2').hide();
	$('#l_msg1').hide();
	$('#val2').hide();
	$('#FromDate3').hide();
	$('#timediv').hide();
	$('#ip').show();
	input4 = "l_destination_ip";
}

var data;
var myObject = null;
var filterCounter = 0;

var searchVal = [];
$("#submit-filter")
		.click(
				function() {
					

					// /alert("inside submit");
					if (!checkuserform()) {
						// alert("inside if");
						// console.log("inside if")
						event.preventDefault();
					} else if (checkuserform()) {
						// console.log("inside else")
						// alert("inside addNewUser");
						customlog();
						//callToolTipCreateUser('FromDate', 'hide');
						//callToolTipCreateUser('ToDate', 'hide');
						callToolTipCreateUser('l_level', 'hide');
						//callToolTipCreateUser('device_ipDiv', 'hide');
						// callToolTipCreateUser2('policynameDiv', 'hide');

					}

				}).show();

function customlog(){

	$("#modalfilter").modal("hide");
	
	//$('#fromdatetodate').show();
	var indicator = input4;

	// alert(indicator);
	var operator = $("#operator").val();
	var value = $("#value").val();
	var value2 = $("#input2").val();
	var valuett = $("#valuett").val();

	var html1;
	if (operator == "==") {
		var operator_main = "is equal to";
	} else if (operator == "=") {
		var operator_main = "contains";
	} else {
		var operator_main = "not contains";
	}

	if (indicator == "l_level"
			|| indicator == "l_destination_port"
			|| indicator == "l_source_port") {

		myObject = new Object();
		myObject.indicator = indicator;
		myObject.operator = "payal";

		myObject.value = value2;
		// myObject.condition = "AND";
		searchVal.push(myObject);

		// alert("in if()");
		// alert(indicator);
		filterCounter+=1;
		html1 ='<div>';
		html1 += '<br>';
		html1 += '<div id="filter'+filterCounter+'"><i class="fa fa-arrow-right" aria-hidden="true"></i>&nbsp;';
		html1 += '<span class="badge rounded-pill bg-light text-dark" style="margin-top: 3%;" ><lable style="color: black;">'
				+ indicator + '</lable></span>&nbsp;';
		html1 += '<lable style="">' + '</lable>&nbsp;';
		html1 += '<span class="badge rounded-pill bg-light text-dark" style="margin-top: 3%;" ><lable style="color: black;">'
				+ value2 + '</lable></span>&nbsp;';
        html1 +='<i class="fa fa-minus-circle fa-lg" aria-hidden="true" onclick="rst07('+filterCounter+')"></i></div></div>';
        
		finalfilter1 += html1;
		
		document.getElementById("Condition_Data_Div").innerHTML = $('#Condition_Data_Div').html()+html1;

	} else if (indicator == "ip_address"
			|| indicator == "l_datasource"
			|| indicator == "l_source_ip"
			|| indicator == "l_destination_ip") {

		myObject = new Object();
		myObject.indicator = indicator;
		myObject.operator = "payal";

		myObject.value = JSON.stringify(valuett);

		searchVal.push(myObject);
		filterCounter+=1;
		html1 ='<div id="filter1'+filterCounter+'">';
		html1 += '<br>';
		html1 += '<div><i class="fa fa-arrow-right" aria-hidden="true"></i>&nbsp;';
		html1 += '<span class="badge rounded-pill bg-light text-dark" style="margin-top: 3%;" ><lable style="color: black;">'
				+ indicator + '</lable></span>&nbsp;';
		html1 += '<lable style="">' + '</lable>&nbsp;';
		html1 += '<span class="badge rounded-pill bg-light text-dark" style="margin-top: 3%;" ><lable style="color: black;">'
				+ "Custom_IP" + '</lable></span>&nbsp;';
	    html1 +='<i class="fa fa-minus-circle fa-lg" aria-hidden="true" onclick="rst08('+filterCounter+')"></i></div></div>';
		finalfilter1 += html1;
		document.getElementById("Condition_Data_Div").innerHTML = $('#Condition_Data_Div').html()+html1;

	}

	else {

		myObject = new Object();
		myObject.indicator = indicator;
		myObject.operator = operator;
		myObject.value = value;

		// myObject.condition = "AND";
		searchVal.push(myObject);
		filterCounter+=1;
		html1 ='<div id="filter2'+filterCounter+'">';
		html1 += '<br>';
		html1 += '<div><i class="fa fa-arrow-right" aria-hidden="true"></i>&nbsp;';
		html1 += '<span class="badge rounded-pill bg-light text-dark" style="margin-top: 3%;"><lable style="color: black;">'
				+ indicator + '</lable></span>&nbsp;';
		html1 += '<lable style="">' + operator_main
				+ '</lable>&nbsp;';
		html1 += '<span class="bg-light textsizeweight5 texttonewline" style="margin-top: 3%;border-radius: 15px;padding-left: 2%;padding-right: 2%;padding-top: 1%;padding-bottom: 1%;">'
				+ value + '</span>&nbsp;';
	    html1 +='<i class="fa fa-minus-circle fa-lg" aria-hidden="true" onclick="rst09('+filterCounter+')"></i></div></div>';
		finalfilter1 += html1;
		document.getElementById("Condition_Data_Div").innerHTML = $('#Condition_Data_Div').html()+html1;
	}
}
var datatext;
$("#submit2")
		.click(
				function() {

					var myString = JSON.stringify(searchVal);

					$('#severityreport').hide();
					$('#logloading').show();
					$('#loading').show();
					// alert(myString);

					var l = window.location;
					var base_url = l.protocol + "//" + l.host + "/"
							+ l.pathname.split('/')[1];
					var serviceUrl = base_url + "/Events/Filter";

					$
							.ajax(
									{
										type : 'POST',
										url : serviceUrl,
										dataType : 'json',
										data : "value=" + myString
												+ "&FromDate="
												+ $('#FromDate').val()
												+ "&ToDate="
												+ $('#ToDate').val()
												+ "&Timeperiod=" + datatext,

									})
							.done(
									function(data) {
										$('#loading').hide();
										/*
										 * alert(data); listingoquerry(data);
										 */
										// alert(data);
										$("#table-container").append("");

										/* console.log(JSON.stringify(data)) */
										// $('#Listing').DataTable().destroy();
										var a = $("#Listing")
												.DataTable(
														{
															'rowCallback' : function(
																	row, data,
																	index) {
																$(row)
																		.css(
																				'color',
																				'white')
															},

															columnDefs : [

																	{
																		"targets" : [
																				0,
																				1,
																				2,
																				3,
																				4,
																				5,
																				6,
																				7,
																				8,
																				9,
																				10,
																				11,
																				12,
																				13,
																				14,
																				15,
																				16,
																				17,
																				18,
																				19 ],
																		"visible" : true,
																		render : function(
																				data,
																				type,
																				row) {

																			return (data == 'NA'
																					|| data == 'na' || data == undefined) ? '-'
																					: data
																		},

																	},

																	{
																		"targets" : [
																				7,
																				10 ],

																		"render" : function(
																				data,
																				type,
																				full,
																				meta) {
																			if (data == 'NA'
																					|| data == 'na') {
																				return '-';
																			} else {
																				return "<div class='text-wrap width-500'>"
																						+ data
																						+ "</div>";
																			}
																		},

																	} ],
															lengthChange : !1,
															pageLength : 10,
															lengthChange : false,
															lengthMenu : [
																	[
																			10,
																			50,
																			100,
																			-1 ],
																	[
																			10,
																			50,
																			100,
																			"All" ] ],
															retrieve : true,
															// dom : 'Blfrtip',
															scrollX : true,
															data : data,
															buttons : [
																	{
																		extend : 'copy',
																		title : 'SysLog Report',
																		filename : 'SysLog Report',
																		exportOptions : {

																			columns : ':visible',
																			search : 'applied',
																			order : 'applied'
																		}
																	},
																	{
																		extend : 'print',
																		title : 'SysLog Report',
																		filename : 'SysLog Report',
																		exportOptions : {

																			columns : ':visible',
																			search : 'applied',
																			order : 'applied'
																		}
																	},
																	{
																		extend : 'excel',
																		// title:
																		// 'Customized
																		// EXCEL
																		// Title',
																		title : 'SysLog Report',
																		filename : 'SysLog Report',
																		exportOptions : {

																			columns : ':visible',
																			search : 'applied',
																			order : 'applied'
																		}
																	},
																	{
																		extend : 'csv',
																		title : 'SysLog Report',
																		filename : 'SysLog Report',
																		exportOptions : {

																			columns : ':visible',
																			order : 'applied'
																		}
																	},
																	{
																		extend : 'colvis'
																	} ],

															"oLanguage" : {
																"sSearch" : "Search:"
															}
														})
												.buttons()
												.container()
												.appendTo(
														'#Listing_wrapper .col-md-6:eq(0)');
										
									});
					
				})
				
				

/*
 * function listingoquerry(data) {
 * 
 * $('#severityreport').hide(); $('#logloading').show(); //
 * console.log("data"+data); alert(data); var l = window.location; var base_url =
 * l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1]; var serviceUrl =
 * base_url + "/Events/logreportlisting"; $ .ajax({ type : 'POST', url :
 * serviceUrl, dataType : 'json', data : "data=" + data, }) .done(
 * function(data) { $("#table-container").append(""); $('#loading').hide();
 * console.log(JSON.stringify(data)) // $('#Listing').DataTable().destroy(); var
 * a = $("#Listing") .DataTable( { 'rowCallback' : function(row, data, index) {
 * $(row).css('color', 'white') },
 * 
 * columnDefs : [ { "targets" : [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13,
 * 14, 15, 16, 17, 18, 19 ], "visible" : true, render : function(data, type,
 * row) {
 * 
 * return (data == 'NA' || data == 'na' || data == undefined) ? '-' : data }, }, {
 * "targets" : [ 7, 10 ],
 * 
 * "render" : function( data, type, full, meta) { if (data == 'NA' || data ==
 * 'na') { return '-'; } else { return "<div class='text-wrap width-500'>" +
 * data + "</div>"; } }, } ], lengthChange : !1, pageLength : 10, lengthChange :
 * false, lengthMenu : [ [ 10, 50, 100, -1 ], [ 10, 50, 100, "All" ] ], retrieve :
 * true, // dom : 'Blfrtip', scrollX : true, data : data, buttons : [ { extend :
 * 'copy', title : 'SysLog Report', filename : 'SysLog Report', exportOptions : {
 * 
 * columns : ':visible', search : 'applied', order : 'applied' } }, { extend :
 * 'print', title : 'SysLog Report', filename : 'SysLog Report', exportOptions : {
 * 
 * columns : ':visible', search : 'applied', order : 'applied' } }, { extend :
 * 'excel', // title: 'Customized EXCEL // Title', title : 'SysLog Report',
 * filename : 'SysLog Report', exportOptions : {
 * 
 * columns : ':visible', search : 'applied', order : 'applied' } }, { extend :
 * 'csv', title : 'SysLog Report', filename : 'SysLog Report', exportOptions : {
 * 
 * columns : ':visible', order : 'applied' } }, { extend : 'colvis' } ],
 * 
 * "oLanguage" : { "sSearch" : "Search:" } }).buttons().container().appendTo(
 * '#Listing_wrapper .col-md-6:eq(0)');
 * 
 * }); }
 */

$(".btn-group li a").click(function() {
	var selText = $(this).text();
	//alert(selText)
	datatext = selText;
	//alert(datatext);
	$(this).parents('.btn-group').find('.dropdown-toggle').html(selText);

});

function showDeviceName5() {
	var branchname = $('#branch_name').val();
	var abc = $("#branch_name").val();
	$("#branchhidden").val(abc);
	$('#branchhidden').attr('value', abc);
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/report/getDevicePCName";
	$
			.ajax({
				url : serviceUrl,
				type : 'POST',
				dataType : 'json',
				data : 'branchname=' + branchname
			})
			.done(
					function(data) {
						// alert(data)
						var d = data;
						var length = d.length;
						var html = ' <select class="form-control" id="device_ip" name="device_ip" multiple="multiple" data-toggle="tooltip"  onchange="JavaScript:sethidden()">';
						for (var i = 0; i < length; i++) {
							html += '<option value="' + d[i] + '">' + d[i]
									+ '</option>';
						}
						document.getElementById("device_ipDiv").innerHTML = html;
						multi3();
					});
}
function multi3() {

	$("#device_ip")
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
}
function sethidden() {
	var abc = $("#device_ip").val();
	$("#iphidden").val(abc);
	$('#iphidden').attr('value', abc);
}

let digitValidate = function(ele) {
	// console.log(ele.value);
	ele.value = ele.value.replace(/[^0-9]/g, "");
};

let tabChange = function(val) {
	let ele = document.querySelectorAll("input");
	if (ele[val - 1].value != "") {
		ele[val].focus();
	} else if (ele[val - 1].value == "") {
		ele[val - 2].focus();
	}
};

function submit_customrange() {

	var texttt = $("#valuett").val();
	var abc = $("#device_ip").val();
	// alert(abc);

	var finalinputtext = "";

	if (texttt == "") {

		finalinputtext = abc;

	} else {
		finalinputtext = texttt + "," + abc;

	}

	// document.getElementById("valuett").innerHTML = finalinputtext;
	$('#valuett').val(finalinputtext);

	$("#modal-Select").modal("hide");

}

function custom7() {

	var texttt = $("#valuett").val();
	// console.log("text area values :::==>>>" + texttt);

	var texttt2 = $("#esc_mail").val();

	var finalinputtext = "";
	// console.log('current text box value : ' + texttt);
	if (texttt == "") {
		finalinputtext = texttt2;

	} else {
		finalinputtext = texttt + "," + texttt2;

	}

	// console.log("finalinputtext :::==>>> " + finalinputtext);

	// document.getElementById("valuett").innerHTML = finalinputtext;
	$('#valuett').val(finalinputtext);
	$("#modal-Select").modal("hide");

}
function Range5() {

	// alert("in function range")
	var texttt = $("#valuett").val();
	var texttt2 = $("#Ip1").val();
	var texttt3 = $("#Ip2").val();
	var texttt4 = $("#Ip3").val();
	var texttt5 = $("#Ip4").val();
	// console.log("-------------------------------------------------------------");
	var texttt6 = $("#Ip5").val();
	var texttt7 = $("#Ip6").val();
	var texttt8 = $("#Ip7").val();
	var texttt9 = $("#Ip8").val();

	var finalinputtext = "";

	if (texttt == "") {
		/*
		 * finalinputtext = texttt2 + "." + texttt3 + "." + texttt4 + "." +
		 * texttt5;
		 */

		finalinputtext = texttt2 + "." + texttt3 + "." + texttt4 + "."
				+ texttt5 + "," + texttt6 + "." + texttt7 + "." + texttt8 + "."
				+ texttt9;
	} else {
		finalinputtext = texttt + "," + texttt2 + "." + texttt3 + "." + texttt4
				+ "." + texttt5 + "," + texttt6 + "." + texttt7 + "." + texttt8
				+ "." + texttt9;

	}

	// document.getElementById("valuett").innerHTML = finalinputtex;
	$('#valuett').val(finalinputtext);
	$("#modal-Range").modal("hide");
}
$("#SAVE").click(function() {

	$("#modalsave20").modal("show");
	// alert("in save");
	var p = "";
	$('#iinputt').val(p);

})
$("#submit_save10").click(
		function() {

			$("#modalsave20").modal("hide");

			var myString = JSON.stringify(searchVal);
			// alert(myString);

			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/"
					+ l.pathname.split('/')[1];
			var serviceUrl = base_url + "/Events/SAVE";

			$.ajax(
					{
						type : 'POST',
						url : serviceUrl,
						data : "value=" + myString + "&iinputt="
								+ $('#iinputt').val() + "&FromDate="
								+ $('#FromDate').val() + "&ToDate="
								+ $('#ToDate').val(),

					}).done(function(data) {

				// listingoquerry(data);
				$('#spinnertest').hide();
				// alert(data === "success")
				if (data === "success") {
					// alert("inside success")
					swal({
						background : '#191c24',
						// title: "Success!",
						text : "Successfully saved!",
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

			});
		})

$("#resetbtn").click(function() {

	$('#input2').val("");
	$('#esc_mail').val("");
	// $("#branch_name option:selected").prop("selected", false);
	// $("#branch_name").multiselect('refresh');
	// $('#branch_name').val(-100).trigger('change');

	$("#valuett").val('');
	$("#value").val('');
	$("#operator").val('');

	// $("#policyname").val('');

}).show();

function ipmodalhide(){
	$("#modal-Select").modal("hide");
}
function rangemodalhide(){
	$("#modal-Range").modal("hide");
}

$("#rst45").click(function() {
	$('#FromDate').val("");
	$('#ToDate').val("");
	
	
	var f="";
	document.getElementById("Condition_Data_Div").innerHTML = f;
/*	html1="";
	finalfilter1="";*/
	searchVal = [];
})
function rst07(counter){
	$("#filter"+counter).remove();
	searchVal.splice(counter-1,1);
	var myString5 = JSON.stringify(searchVal);
	//alert(myString5)
	//console.log(myString5)	
}
function rst08(counter){
	$("#filter1"+counter).remove();
	searchVal.splice(counter-1,1);
	var myString5 = JSON.stringify(searchVal);
	//alert(myString5)
	//console.log(myString5)	
}
function rst09(counter){
	$("#filter2"+counter).remove();
	searchVal.splice(counter-1,1);
	var myString5 = JSON.stringify(searchVal);
	//alert(myString5)
	//console.log(myString5)	
}
