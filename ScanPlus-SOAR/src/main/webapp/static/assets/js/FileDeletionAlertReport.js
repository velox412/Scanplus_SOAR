window.onload = function() {

	var html = '<font style="font-size: 13px"> Report Panel</font>';
	document.getElementById("b1").innerHTML = html;

	// //alert('ok')
	// $('#admin').hide();
	// $('#report').show();
	$('#FromDate').datetimepicker({
		autoclose : true,
		format : 'dd-mm-yyyy HH:mm:ss',
		todayHighlight : !0
	}).on('change', function() {
		callToolTipCreateUser('FromDate', 'hide');
	});

	$("#device_ip").multiselect({
		buttonWidth : '97%',
		includeSelectAllOption : true,
		enableFiltering : true,
	});

	// from Date picker

	// $('#FromDate').datepicker({
	// autoclose: true,
	// format: 'dd-mm-yyyy',
	// todayHighlight: !0
	// }).on('change', function() {
	// ToolTip('FromDate', 'hide');
	// });
	//     
	//     
	//     
	//

	$('#ToDate').datetimepicker({
		autoclose : true,
		format : 'dd-mm-yyyy HH:mm:ss',
		todayHighlight : !0
	}).on('change', function() {
		callToolTipCreateUser('ToDate', 'hide');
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
		if (!checkuserform()) {
			// alert("inside if");
			// console.log("inside if")
			event.preventDefault();
		} else if (checkuserform()) {
			// console.log("inside else")
			// alert("inside addNewUser");
			reportlog();
			callToolTipCreateUser('FromDate', 'hide');
			callToolTipCreateUser('ToDate', 'hide');
			callToolTipCreateUser('branch_nameDiv', 'hide');
			callToolTipCreateUser('device_ipDiv', 'hide');
			// callToolTipCreateUser2('policynameDiv', 'hide');

		}
	}).show();

	function reportlog() {

		$('#logreport').hide();
		$('#logloading').show();
		// alert("inside submit");
		var FromDate1 = $('#FromDate').val();
		var ToDate1 = $('#ToDate').val();
		var branchname1 = $('#branchhidden').val();
		var deviceip1 = $('#iphidden').val();
		// alert(FromDate);
		// Listing
		$("#from_date").text(FromDate1);
		$("#to_date").text(ToDate1);
		$("#branch_name1").text(branchname1);
		$("#device_ip1").text(deviceip1);

		// alert("All Rules");
		// var serviceUrl = "viewUserList";
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/report/FileDeletionListing";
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
							$("#table-container")
									.append(
											" <h3> File Deletion Alerts Summary &nbsp;&nbsp;<font style='font-size: 13px;'><label id='fromDate'>"
													+ $('#FromDate').val()
													+ " </label>&nbsp;&nbsp;&nbsp; <b> - </b>&nbsp;&nbsp;&nbsp; <label id='toDate'>"
													+ $('#ToDate').val()
													+ "&nbsp;&nbsp;&nbsp;</font> <a href='"
													+ base_url
													+ "/report/filedeletionalert'><i class='pull-right fa fa-arrow-left' style='color: white' aria-hidden='true'/></a></label></h3></div></div></div></div></div>"

									
									);
							$('#loading').hide();
						//	console.log("Report Data :: " + JSON.stringify(data))
							// $('#Listing').DataTable().destroy();
							var a = $("#Listing")
									.DataTable(
											{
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
															title : 'File Deletion Alerts',
															filename : 'File Deletion Alerts',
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
															title : 'File Deletion Alerts',
															filename : 'File Deletion Alerts',
															exportOptions : {
																// columns :[
																// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
																columns : ':visible',
																search : 'applied',
																order : 'applied'
															}
														},
														/*
														 * { extend: 'pdf',
														 * title : 'SysLog
														 * Report', filename :
														 * 'SysLog Report',
														 * pageSize : 'A0',
														 * orientation :
														 * 'landscape',
														 * exportOptions : {
														 * columns :[
														 * 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],
														 * //columns :
														 * ':visible', //columns :
														 * ':visible', search :
														 * 'applied', order :
														 * 'applied' } },
														 */{
															extend : 'excel',
															// title:
															// 'Customized EXCEL
															// Title',
															title : 'File Deletion Alerts',
															filename : 'File Deletion Alerts',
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
															title : 'File Deletion Alerts',
															filename : 'File Deletion Alerts',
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
											}).buttons().container().appendTo(
											'#Listing_wrapper .col-md-6:eq(0)');
						});
	}

}
$('#branch_nameDiv').on('focusout', function() {

	if ($('#branch_name').find(":selected").text() === "") {
		callToolTipCreateUser('branch_nameDiv', 'hide');
	} else if ($('#branch_name').val() === "") {
		callToolTipCreateUser('branch_nameDiv', 'show');
	}
});
$('#device_ipDiv').on('focusout', function() {

	if ($('#device_ip').find(":selected").text() === "") {
		callToolTipCreateUser('device_ipDiv', 'hide');
	} else if ($('#device_ip').val() === "") {
		callToolTipCreateUser('device_ipDiv', 'show');
	}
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

var callToolTipCreateUser = function(fieldName, status) {

	if (fieldName == "FromDate") {
		var errorMessage = "<span>Please Select From Date<span>";
	} else if (fieldName == "ToDate") {
		var errorMessage = "<span>Please Select To Date<span>";
	} else if (fieldName == "branch_nameDiv") {
		var errorMessage = "<span>Please Select Branch name<span>";
	} else if (fieldName == "device_ipDiv") {
		// $("#email").tooltip('destroy');
		var errorMessage = "<span>Please Select Device IP<span>";
	}
	// else if (fieldName == "severity_name") {
	// // $("#email").tooltip('destroy');
	// var errorMessage = "<span>Please Select Severity Name<span>";
	// }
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
	// alert("inside checkuserform:");
	// console.log("AddFooterChecvhg ")
	indexError = 0;
	var alphaExp = /^[a-zA-Z]+$/;
	if ($('#FromDate').val().trim() === '') {
		callToolTipCreateUser('FromDate', 'show');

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
	// if (!$('#ToDate').val().match(alphaExp)) {
	// callToolTipCreateUser('ToDate', 'show');
	// if (indexError == 0) {
	//
	// }
	// indexError = indexError + 1;
	// }
	if ($('#ToDate').val().trim() === '') {
		callToolTipCreateUser('ToDate', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	// alert($('#branchhidden').val())
	if ($('#branchhidden').val().trim() === '') {
		callToolTipCreateUser('branch_nameDiv', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#iphidden').val().trim() === '') {
		callToolTipCreateUser('device_ipDiv', 'show');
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

	// $("#policyname").val('');

	callToolTipCreateUser('FromDate', 'hide');
	callToolTipCreateUser('ToDate', 'hide');

	callToolTipCreateUser('device_ipDiv', 'hide');
	callToolTipCreateUser('branch_nameDiv', 'hide');

}).show();
