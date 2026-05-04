window.onload = function() {

	var html = '<font style="font-size: 13px"> Report Panel</font>';
	document.getElementById("b1").innerHTML = html;

	// //alert('ok')
	// $('#admin').hide();
	// $('#report').show();
	$('#FromDate').datetimepicker({
		autoclose : true,
		format : 'yyyy-mm-dd hh:ii:ss',
		todayHighlight : !0
	}).on('change', function() {
		callToolTipCreateUser1('FromDate', 'hide');
	});

	$("#device_ip").multiselect({
		buttonWidth : '97%',
		includeSelectAllOption : true,
		enableFiltering : true,
	});

	$('#ToDate').datetimepicker({
		autoclose : true,
		format : 'yyyy-mm-dd hh:ii:ss',
		todayHighlight : !0
	}).on('change', function() {
		callToolTipCreateUser1('ToDate', 'hide');
	});

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/report/getDNSip";
	$
			.ajax({
				url : serviceUrl,
				type : 'POST',
				dataType : 'json',
				
			})
			.done(
					function(data) {
						 //alert(data)
						var d = data;
						var length = d.length;
						var html = ' <select class="form-control" id="device_ip" name="device_ip" multiple="multiple" data-toggle="tooltip" onchange="JavaScript:sethidden()">';
						for (var i = 0; i < length; i++) {
							html += '<option value="' + d[i] + '">' + d[i]
									+ '</option>';
						}
						document.getElementById("device_ipDiv").innerHTML = html;
						multi3();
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

	$('#submit-btn').click(function() {
		// /alert("inside submit");
		if (!checkuserform1()) {
			// alert("inside if");
			// console.log("inside if")
			event.preventDefault();
		} else if (checkuserform1()) {
			// console.log("inside else")
			// alert("inside addNewUser");
			reportmitre();
			/*
			 * callToolTipCreateUser1('FromDate', 'hide');
			 * callToolTipCreateUser1('ToDate', 'hide');
			 * callToolTipCreateUser1('branch_nameDiv', 'hide');
			 * callToolTipCreateUser1('device_ipDiv', 'hide');
			 */
			/* callToolTipCreateUser1('severity_nameDiv', 'hide'); */
		}
	}).show();

	function reportmitre() {

		// alert($('#hardwareType123').val())
		$('#DNSreport').hide();
		$('#DNSloading').show();
		// alert("inside submit");
		var FromDate = $('#FromDate').val();
		// alert(FromDate);
		// Listing
		$("#FromDate1").val(FromDate);
		var subType = $('#subType123').val();
		$('#policynamehidden').val(subType);
		

		// alert("All Rules");
		// var serviceUrl = "PolicyLogReport";
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/report/DNSReportList";
		$
				.ajax(
						{
							type : 'POST',
							url : serviceUrl,
							dataType : 'json',
							data : "FromDate=" + $('#FromDate').val()
									+ "&ToDate=" + $('#ToDate').val()
									
									+ "&DeviceIP=" + $('#iphidden').val()
									+ "&SubtypeName=" + $('#policynamehidden').val()

						})
				.done(
						function(data) {
							$("#table-container")
							.append(
									" <h3> DNS Reports &nbsp;&nbsp;<font style='font-size: 13px;'><label id='fromDate'>"
											+ $('#FromDate').val()
											+ " </label>&nbsp;&nbsp;&nbsp; <b> - </b>&nbsp;&nbsp;&nbsp; <label id='toDate'>"
											+ $('#ToDate').val()
											+ "&nbsp;&nbsp;&nbsp;</font> <a href='"
											+ base_url
											+ "/report/dnsreportlog'><i class='pull-right fa fa-arrow-left' style='color: white' aria-hidden='true'/></a></label></h3></div></div></div></div></div>"

							
							);
							$('#loading').hide();
							// alert(data)
							$('#Listingdns').DataTable().destroy();
							var a = $("#Listingdns")
									.DataTable(
											{
												'rowCallback' : function(row,
														data, index) {
													$(row)
															.css('color',
																	'white')
												},
												columnDefs : [
														{
															"targets" : [ 16,
																	17 ],
															"visible" : false,
															"searchable" : false,
														},
														{
															"targets" : [ 0, 1,
																	2, 3, 4, 5,
																	6, 7, 8, 9,
																	10, 11, 14,
																	15 ],
															"visible" : true,
															render : function(
																	data, type,
																	row) {

																return (data == 'NA' || data == 'na') ? '-'
																		: data
															},

														},

														{
															"targets" : [ 12,
																	13 ],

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
												lengthMenu : [
														[ 10, 50, 100, -1 ],
														[ 10, 50, 100, "All" ] ],
												retrieve : true,
												// dom : 'Blfrtip',
												scrollX : true,
												data : data,
												buttons : [
														{
															extend : 'copy',
															title : 'DNS Report',
															filename : 'DNS Report',
															exportOptions : {
																// columns :[
																// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
																columns : ':visible',
																search : 'applied',
																order : 'applied'
															}
														},
														{
															extend : 'print',
															title : 'DNS Report',
															filename : 'DNS Report',

															exportOptions : {
																columns : [ 0,
																		1, 2,
																		3, 4,
																		5, 6,
																		7, 8,
																		9, 10,
																		11, 12,
																		13, 14,
																		15 ],
																// columns :
																// ':visible',
																search : 'applied',
																order : 'applied'
															}
														},
														/*
														 * { extend : 'pdf',
														 * title : 'Mitre
														 * Report', filename :
														 * 'Mitre Report',
														 * pageSize : 'A0',
														 * 
														 * orientation :
														 * 'landscape',
														 * 
														 * exportOptions : {
														 * 
														 * columns : [ 0, 1, 2,
														 * 3, 4, 5, 6, 7, 8, 9,
														 * 10, 11, 12, 13, 14,
														 * 15 ],
														 * 
														 * columns : ':visible',
														 * search : 'applied',
														 * order : 'applied' } },
														 */
														{
															extend : 'excel',
															// title:
															// 'Customized EXCEL
															// Title',
															title : 'DNS Report',
															filename : 'DNS Report',
															exportOptions : {
																// columns :[
																// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
																columns : ':visible',
																search : 'applied',
																order : 'applied'
															}
														},
														{
															extend : 'csv',
															title : 'DNS Report',
															filename : 'DNS Report',
															exportOptions : {
																// columns :[
																// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
																columns : ':visible',
																order : 'applied'
															}
														}, {
															extend : 'colvis'
														} ],
												"oLanguage" : {// the caption
													// next to the
													// search box
													"sSearch" : "Search:"
												}
											})
									.buttons()
									.container()
									.appendTo(
											'#Listingdns_wrapper .col-md-6:eq(0)');

						});

	}
	;
	getHardwareType();

}
/*function showDeviceName5() {
	var branchname = $('#branch_name').val();
	var abc = $("#branch_name").val();
	$("#branchhidden").val(abc);
	$('#branchhidden').attr('value', abc);
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/report/getDNSip";
	$
			.ajax({
				url : serviceUrl,
				type : 'POST',
				dataType : 'json'
			})
			.done(
					function(data) {
						 //alert(data)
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
}*/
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

function sethiddenpolicy1() {
	var abc = $("#subType123").val();
	$("#policynamehidden").val(abc);
	$('#policynamehidden').attr('value', abc);
}

var callToolTipCreateUser1 = function(fieldName, status) {

	if (fieldName == "FromDate") {
		var errorMessage = "<span>Please Select From Date<span>";
	} else if (fieldName == "ToDate") {
		var errorMessage = "<span>Please Select To Date<span>";
	} else if (fieldName == "branch_nameDiv") {
		var errorMessage = "<span>Please Select Branch name<span>";
	} else if (fieldName == "device_ipDiv") {
		var errorMessage = "<span>Please Select Device IP<span>";
	} else if (fieldName == "subTypeDiv") {
		var errorMessage = "<span>Please Select Threat Event<span>";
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
// branch_name branch_nameDiv
$('#branch_nameDiv').on('focusout', function() {

	if ($('#branch_name').find(":selected").text() === "") {
		callToolTipCreateUser1('branch_nameDiv', 'hide');
	} else if ($('#branch_name').val() === "") {
		callToolTipCreateUser1('branch_nameDiv', 'show');
	}
});
$('#device_ipDiv').on('focusout', function() {

	if ($('#device_ip').find(":selected").text() === "") {
		callToolTipCreateUser1('device_ipDiv', 'hide');
	} else if ($('#device_ip').val() === "") {
		callToolTipCreateUser1('device_ipDiv', 'show');
	}
});
$('#subTypeDiv').on('focusout', function() {

	if ($('#subType123').find(":selected").text() === "") {
		callToolTipCreateUser1('subTypeDiv', 'hide');
	} else if ($('#subType123').val() === "") {
		callToolTipCreateUser1('subTypeDiv', 'show');
	}
});
var checkuserform1 = function() {

	indexError = 0;

	if ($('#FromDate').val().trim() === '') {
		callToolTipCreateUser1('FromDate', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} else {

		var a = document.getElementById('FromDate').value;
		var b = document.getElementById('ToDate').value;

		if (Date.parse(a) > Date.parse(b)) {

			swal({
				background : '#191c24',
				text : "To Date should be Greater than From Date",
				width : 400,
				confirmButtonText : "OK",
				preConfirm : function() {
					location.reload();
				}
			})
			return false;
		}
	}

	if ($('#ToDate').val().trim() === '') {
		callToolTipCreateUser1('ToDate', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}

	/*if ($('#branchhidden').val().trim() === '') {
		callToolTipCreateUser1('branch_nameDiv', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}*/

	if ($('#iphidden').val().trim() === '') {
		callToolTipCreateUser1('device_ipDiv', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#policynamehidden').val().trim() === '') {
		
		
		callToolTipCreateUser1('subTypeDiv', 'show');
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

$("#resetbtn").click(function() {

	$('#FromDate').val("");
	$('#ToDate').val("");
	$("#device_ip option:selected").prop("selected", false);
	$("#device_ip").multiselect('refresh');
	$('#device_ip').val(-100).trigger('change');
	$("#subType123 option:selected").prop("selected", false);
	$("#subType123").multiselect('refresh');
	$('#subType123').val(-100).trigger('change');

	$("#device_ipDiv").val('');

	callToolTipCreateUser1('FromDate', 'hide');
	callToolTipCreateUser1('ToDate', 'hide');

	callToolTipCreateUser1('device_ipDiv', 'hide');
	callToolTipCreateUser1('branch_nameDiv', 'hide');
	callToolTipCreateUser1('subTypeDiv', 'hide');

}).show();

var getHardwareType = function() {
	var html = "<select class='form-control'"
			+ "id='subType123' name='subType123' multiple='multiple' "
			+ "style='color: white; background-color: #2A3038;' onchange='JavaScript:sethiddenpolicy1()'>";

	html += '<option value="DNS cache poisoning">DNS cache poisoning</option>';
	html += '<option value="DoS">Denial-of-service (DoS) attacks</option>';
	html += '<option value="DDos">Distributed denial-of-service (DDos) attacks</option>';
	html += '<option value="Domain hijacking">Domain hijacking</option>';
	html += '<option value="DRDoS">Distributed reflection denial-of-service (DRDoS) attacks</option>';
	html += '<option value="DNS flood">DNS flood attacks</option>';
	html += '<option value="DNS tunneling">DNS tunneling</option>';
	html += '<option value="DNS spoofing">DNS spoofing</option>';
	html += '<option value="Random subdomain">Random subdomain attacks</option>';
	html += '<option value="NXDOMAIN">NXDOMAIN attacks</option>';
	html += '<option value="Phantom domain">Phantom domain attacks</option>';
	
	document.getElementById("subTypeDiv").innerHTML = html;
	multi2356();
}

function multi2356() {

	$("#subType123")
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
