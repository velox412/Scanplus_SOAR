window.onload = function() {

	var html = '<font style="font-size: 13px"> Report Panel</font>';
	document.getElementById("b1").innerHTML = html;


	$('#FromDate').datetimepicker({
		autoclose : true,
		format : 'yyyy-mm-dd hh:ii:ss',
		todayHighlight : !0
	}).on('change', function() {
		ToolTip('FromDate', 'hide');
	});

	


	$("#device_ip").multiselect({
		buttonWidth : '97%',
		includeSelectAllOption : true,
		enableFiltering : true,
	});
	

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
						var html = ' <select class="form-control" style="color: white;background-color: #2A3038;" id="policyname" name="policyname" multiple="multiple" onchange="JavaScript:sethiddenpolicy()" data-toggle="tooltip">';
						for (var i = 0; i < length; i++) {
							html += '<option value="' + d[i] + '">' + d[i]
									+ '</option>';
						}
						document.getElementById("policynameDiv").innerHTML = html;
						multi23();

					});

	
	$('#ToDate').datetimepicker({
		autoclose : true,
		format : 'yyyy-mm-dd hh:ii:ss',
		todayHighlight : !0
	}).on('change', function() {
		ToolTip('ToDate', 'hide');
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

		$("#branch_name").multiselect({
			buttonWidth : '97%',
			includeSelectAllOption : true,
			enableFiltering : true, 
			//includeFilterClearBtn:false
			 enableHTML: true,
		        templates: {
		          //  filter: '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><div class="input-group-prepend"><span class="input-group-text"><i class="fa fa-search"></i></span></div><input class="form-control multiselect-search" type="text" /></div></li>',
		            filter: '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',
			          
		            filterClearBtn: '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

		        }
		});
	}

	


	
	$('#submit-btnmis').click(function() {
	//alert("inside submit");
		if (!checkuserform11()) {
			//alert("inside if");
			// console.log("inside if")
			event.preventDefault();
		} else if (checkuserform11()) {
			// console.log("inside else")
			// alert("inside addNewUser");
			reportmis();
			callToolTipCreateUser1('FromDate', 'hide');
			callToolTipCreateUser1('ToDate', 'hide');
			callToolTipCreateUser1('branch_nameDiv', 'hide');
			callToolTipCreateUser1('device_ipDiv', 'hide');
			
		}
	}).show();
	
	function reportmis() {

		$('#misreport').hide();
		$('#misloading').show();
		// alert("inside submit");
		var FromDate = $('#FromDate').val();
		// alert(FromDate);
		// Listing
		$("#FromDate1").val(FromDate);

		
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/report/MISReportList";
		$
				.ajax(
						{
							type : 'POST',
							url : serviceUrl,
							dataType : 'json',
							data : "FromDate=" + $('#FromDate').val()
									+ "&ToDate=" + $('#ToDate').val()
									+ "&BranchName=" + $('#branchhidden').val()
									+ "&DeviceIP=" + $('#iphidden').val()
									

						})
				.done(
						function(data) {
							$('#loading').hide();
							// alert(data)
							$('#Listingmis').DataTable().destroy();
							var a = $("#Listingmis")
									.DataTable(
											{
												serverSide: true,
												deferLoading: 57,
												ajax: {
												  url:"files/data.json",
												  },
											data : data,
												// colReorder: true,
//												columns : [
//
//														{
//															data : 'r_time',
//															title : 'DATE & TIME'
//														},
//														{
//															data : 'ip_address',
//															title : 'LOG SOURCE'
//														},
//														{
//															data : 'l_severity',
//															title : 'SEVERITY'
//														},
//														{
//															data : 'l_facility',
//															title : 'FACILITY'
//														},
//
//														{
//															data : 'l_type',
//															title : 'TYPE'
//														},
//														{
//															data : 'l_source_ip',
//															title : 'SOURCE IP'
//														},
//														{
//															data : 'l_source_port',
//															title : 'SOURCE PORT'
//														},
//														{
//															data : 'l_destination_ip',
//															title : 'DESTINATION IP'
//														},
//														{
//															data : 'l_destination_port',
//															title : 'DESTINATION PORT'
//														},
//
//														{
//															data : 'l_protocol',
//															title : 'PROTOCOL'
//														},
//
//														{
//															data : 'l_datasource',
//															title : 'DATA SOURCE'
//														},
//														{
//															data : 'l_param',
//															title : 'PARAMETER'
//														},
//														{
//															data : 'l_value',
//															title : 'VALUE'
//														},
//														{
//															data : 'l_msg',
//															title : 'MESSAGE'
//														},
//
//														{
//															data : 'l_threat',
//															title : 'Rule'
//														},
//
//												],
												columnDefs : [
														
														{
															"targets" : [
																	0,
																	1,
																	5,
																	6,
																	7],
															"visible" : true,
															render : function(
																	data,
																	type,
																	row) {
																// alert(data)
																return (data == 'NA'
																		|| data == 'na' || data == undefined) ? '-'
																		: data
															},

														},

														{
															"targets" : [
																	
																	2,3,4,8 ],

															"render" : function(
																	data,
																	type,
																	full,
																	meta) {
																if (data == 'NA'
																		|| data == 'na') {
																	return '-';
																} else {
																	return "<div class='text-wrap width-100'>"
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
												
												dom : 'Blfrtip',
												buttons : [
														{
															extend : 'excelHtml5',
															title : 'Event Summary For All Devices Report',
															className : 'btn btn-primary m-t-10',
															exportOptions : {
																columns : [
																	0,1,
																	2,
																	3,
																	4,
																	5,
																	7,
																	8,
																	9],
															}

														},
														{
															extend : 'pdfHtml5',
															title : 'Event Summary For All Devices Report',
															pageSize : 'A0',
															className : 'btn btn-primary m-t-10',
															// orientation
															// :
															// 'landscape',
															exportOptions : {
																columns : [
																	0,1,
																	2,
																	3,
																	4,
																	5,
																	7,
																	8,
																	9],
															}

														},
														{
															extend : 'copyHtml5',
															title : 'Event Summary For All Devices Report',
															className : 'btn btn-primary m-t-10',
															exportOptions : {
																columns : [
																		0,1,
																		2,
																		3,
																		4,
																		5,
																		7,
																		8,
																		9 ],
															}

														},
														{
															extend : 'csvHtml5',
															title : 'Event Summary For All Devices Report',
															className : 'btn btn-primary m-t-10',
															exportOptions : {
																columns : [
																		12,
																		13,
																		14,
																		2,
																		3,
																		4,
																		5,
																		7,
																		8,
																		9],
															}

														},

												],

												"oLanguage" : {// the
																// caption
													// next to the
													// search box
													"sSearch" : "Search:"
												}
											});
							  a.colReorder.order( [ 9,0,5,6,1,2,4,8,7,3 ], true );
//											{
//												'rowCallback' : function(row,
//														data, index) {
//													$(row)
//															.css('color',
//																	'white')
//												},
//												columnDefs : [ 
//													{
//														"targets" : [ 16,17 ],
//														"visible" : false,
//														"searchable" : false,
//													},
//													{
//														"targets" : [ 0, 1, 2,
//																3, 4, 5, 6, 7,8,9,10,
//																11,14,15],
//														"visible" : true,
//														render : function(data,
//																type, row) {
//
//															return (data == 'NA' || data == 'na') ? '-'
//																	: data
//														},
//
//													},
//
//													{
//														"targets" : [ 12, 13 ],
//
//														"render" : function(
//																data, type,
//																full, meta) {
//															if (data == 'NA'
//																	|| data == 'na') {
//																return '-';
//															} else {
//																return "<div class='text-wrap width-500'>"
//																		+ data
//																		+ "</div>";
//															}
//														},
//
//													}],
////												columnDefs : [ {
////													targets : '_all',
////													render : function(data,
////															type, row) {
////														return (data == 'NA' || data == 'na') ? '-'
////																: data
////													}
////												} ],
//												lengthChange : !1,
//												pageLength : 10,
//												lengthChange : false,
//												lengthMenu : [
//														[ 10, 50, 100, -1 ],
//														[ 10, 50, 100, "All" ] ],
//												retrieve : true,
////												dom : 'Blfrtip',
//												scrollX:true,
//												data : data,
//
//												buttons: [{
//											    	extend : 'copy',
//											    	title : 'MIS Report',
//													filename : 'MIS Report',
//													exportOptions : {
//													//	columns :[ 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
//														columns : ':visible',
//														search : 'applied',
//														order : 'applied'
//													}
//											    },
//													{
//													extend : 'print',
//													title : 'MIS Report',
//													filename : 'MIS Report',
//													
//													exportOptions : {
//														columns :[ 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],
//														//columns : ':visible',
//														search : 'applied',
//														order : 'applied'
//													}
//													},
//													{
//											      extend: 'pdf',
//											      title : 'MIS Report',
//													filename : 'MIS Report',
//													 pageSize : 'A0',
//														orientation : 'landscape',
//													exportOptions : {
//														columns :[ 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],
//														//columns : ':visible',
//															search : 'applied',
//															order : 'applied'
//														}
//											    }, {
//											      extend: 'excel',
//											     // title: 'Customized EXCEL Title',
//											      title : 'MIS Report',
//													filename : 'MIS Report',
//													exportOptions : {
//													//	columns :[ 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
//														columns : ':visible',
//														search : 'applied',
//														order : 'applied'
//													}
//											    }, {
//											      extend: 'csv',
//											      title : 'MIS Report',
//													filename : 'MIS Report',
//													exportOptions : {
//														//columns :[ 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
//														columns : ':visible',
//														order : 'applied'
//													}
//											    },{extend : 'colvis'}],
//												"oLanguage" : {// the caption
//													// next to the
//													// search box
//													"sSearch" : "Search:"
//												}
//											}).buttons().container().appendTo('#Listingseverity_wrapper .col-md-6:eq(0)');

						});

	}
	;
	
}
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

	$("#device_ip").multiselect({
		buttonWidth : '97%',
		includeSelectAllOption : true,
		enableFiltering : true,
		 enableHTML: true,
	        templates: {
	          //  filter: '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><div class="input-group-prepend"><span class="input-group-text"><i class="fa fa-search"></i></span></div><input class="form-control multiselect-search" type="text" /></div></li>',
	            filter: '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',
		          
	            filterClearBtn: '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

	        }
	});
}

function sethidden() {
	var abc = $("#device_ip").val();
	$("#iphidden").val(abc);
	$('#iphidden').attr('value', abc);
}




var callToolTipCreateUser1 = function(fieldName, status) {

	if (fieldName == "FromDate") {
		var errorMessage = "<span>Please select From Date<span>";
	} else if (fieldName == "ToDate") {
		var errorMessage = "<span>Please Select To Date<span>";
	} else if (fieldName == "branch_nameDiv") {
		var errorMessage = "<span>Please Select Branch name<span>";
	} else if (fieldName == "device_ipDiv") {
		// $("#email").tooltip('destroy');
		var errorMessage = "<span>Please Select Device IP<span>";
	} else if (fieldName == "severity_nameDiv") {
		// $("#email").tooltip('destroy');
		var errorMessage = "<span>Please Select Severity Name<span>";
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
var checkuserform11 = function() {
	// alert("inside checkuserform:");
	// console.log("AddFooterChecvhg ")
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
				width : 400
			})
			return false;
		}
	}
	// if (!$('#ToDate').val().match(alphaExp)) {
	// callToolTipCreateUser('ToDate', 'show');
	// if (indexError == 0) {
	//
	// }
	// indexError = indexError + 1;
	// }
	if ($('#ToDate').val().trim() === '') {
		callToolTipCreateUser1('ToDate', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	// alert($('#branchhidden').val())
	if ($('#branchhidden').val().trim() === '') {
		callToolTipCreateUser1('branch_nameDiv', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#iphidden').val().trim() === '') {
		callToolTipCreateUser1('device_ipDiv', 'show');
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
	$("#branch_name option:selected").prop("selected", false);
	$("#branch_name").multiselect('refresh');
	$('#branch_name').val(-100).trigger('change');

	$("#device_ipDiv").val('');
	
	

	callToolTipCreateUser1('FromDate', 'hide');
	callToolTipCreateUser1('ToDate', 'hide');

	callToolTipCreateUser1('device_ipDiv', 'hide');
	callToolTipCreateUser1('branch_nameDiv', 'hide');
	

}).show();
