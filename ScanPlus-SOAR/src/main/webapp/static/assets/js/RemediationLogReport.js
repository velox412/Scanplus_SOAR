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

	$('#submit-btnremed').click(function() {
		// /alert("inside submit");
		if (!checkuserform1()) {
			// alert("inside if");
			// console.log("inside if")
			event.preventDefault();
		} else if (checkuserform1()) {
			// console.log("inside else")
			// alert("inside addNewUser");
			reportLog();
			/*
			 * callToolTipCreateUser1('FromDate', 'hide');
			 * callToolTipCreateUser1('ToDate', 'hide');
			 * callToolTipCreateUser1('branch_nameDiv', 'hide');
			 * callToolTipCreateUser1('device_ipDiv', 'hide');
			 */
			/* callToolTipCreateUser1('severity_nameDiv', 'hide'); */
		}
	}).show();

	function reportLog() {

		$('#remedreport').hide();
		$('#remedloading').show();
		// alert("inside submit");
		var FromDate = $('#FromDate').val();
		// alert(FromDate);
		// Listing
		$("#FromDate1").val(FromDate);

		// alert("All Rules");
		// var serviceUrl = "PolicyLogReport";
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/report/remediationList";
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
									+ "&SeverityName="
									+ $('#policynamehidden').val()

						})
				.done(
						function(data) {
							$('#loading').hide();
							// alert(data)
							$('#ListingRemed').DataTable().destroy();
							var a = $("#ListingRemed")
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
															"targets" : [ 16 ],
															"visible" : true,
															"render" : function(
																	data, type,
																	full, meta) {
															
																	return "<div class='text-wrap width-500'>"
																			+ data
																			+ "</div>";
																
															},
														},
														{
															"targets" : [ 17 ],
															"visible" : false,
															"searchable" : false,
														},
														{
															"targets" : [ 0, 1,
																	2, 3, 4, 5,
																	6, 7, 8, 9,
																	10, 11, 14,
																	15 ,16],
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
															title : 'Remediation Report',
															filename : 'Remediation Report',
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
															title : 'Remediation Report',
															filename : 'Remediation Report',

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
															title : 'Remediation Report',
															filename : 'Remediation Report',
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
															title : 'Remediation Report',
															filename : 'Remediation Report',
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
											'#ListingRemed_wrapper .col-md-6:eq(0)');

						});

	};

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
	var abc = $("#severity_name").val();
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
