$(function() {

	$('#listmodel').show();
	$('#loading1').hide();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/AddFilterListing";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',

	}).done(
			function(data) {

				$('#loading').hide();
				// alert(data)
				$('#ListingIp').DataTable().destroy();
				var a = $("#ListingIp").DataTable({
					'rowCallback' : function(row, data, index) {
						$(row).css('color', 'white')
					},
					columnDefs : [

					{
						"targets" : [ 0, 1, 2, 3 ],
						"visible" : true,
						render : function(data, type, row) {

							return (data == 'NA' || data == 'na') ? '-' : data
						},

					}

					],

					lengthChange : !1,
					pageLength : 10,
					lengthChange : false,
					lengthMenu : [ [ 10, 25, 50, -1 ], [ 10, 25, 50, "All" ] ],
					retrieve : true,
					// dom : 'Blfrtip',
					scrollX : true,
					data : data,
					buttons : [],
					"oLanguage" : {
						// the caption
						// next to the
						// search box
						"sSearch" : "Search:"
					}
				}).buttons().container().appendTo(
						'#ListingIp_wrapper .col-md-6:eq(0)');

			});

});

$(function() {
	$('#treeDiv').hide();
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

	$("#setsevierity").multiselect({
		buttonWidth : '97%',
		includeSelectAllOption : true,
		enableFiltering : true,
	});
	// var getSource = 'getSourceValues1';
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/getDeviceIP";

	$
			.ajax({
				url : serviceUrl,
				type : 'POST',
				dataType : 'json'

			})
			.done(
					function(data) {
						// alert(data);
						var d = data;
						// alert(d);
						var length = d.length;
						var html = '<select id="setsource" tabindex="2" class="form-control"  data-toogle="tooltip" name="setsource" multiple="multiple" >';
						// html += '<option value="any"> Any</option>';
						for (var i = 0; i < length; i++) {
							html += '<option value="' + d[i] + '">' + d[i]
									+ '</option>';
						}

						document.getElementById("Setsourcetype").innerHTML = html;
						$("#setsource")
								.multiselect(
										{
											buttonWidth : '100%',
											includeSelectAllOption : true,
											enableFiltering : true,
											enableHTML : true,
											templates : {

												filter : '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

												filterClearBtn : '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

											}
										});
					});
});
var callToolTip3 = function(fieldName, status) {
	if (fieldName === "Setsourcetype") {
		var errorMessage = "<span>Please Select Event Source<span>";
	} else if (fieldName === "customsource_div") {
		var errorMessage = "<span>Please Enter Custom Source IP <span>";
	} else if (fieldName === "eventSrcEdit") {
		var errorMessage = "<span>Please Enter Event Source <span>";
	} else if (fieldName === "custIpEdit") {
		var errorMessage = "<span>Please Enter Custom Source IP <span>";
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

var addNodeCheck = function() {

	// console.log(emailExistCheck());
	indexError = 0;

	if ($('#setsource').find(":selected").text() === "") {

		callToolTip3('Setsourcetype', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#custom_source_ipval').val().trim() === '') {
		callToolTip3('customsource_div', 'show');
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

// Focus Out

$('#custom_source_ipval').on('focusout', function() {
	var usertype = $('#custom_source_ipval').val();

	if (usertype == "") {
		callToolTip3('customsource_div', 'show');
	} else {
		callToolTip3('customsource_div', 'hide');
	}
});

$('#eventSrcEdit').on('focusout', function() {
	var usertype = $('#eventSrcEdit').val();

	if (usertype == "") {
		callToolTip3('eventSrcEdit', 'show');
	} else {
		callToolTip3('eventSrcEdit', 'hide');
	}
});

$('#custIpEdit').on('focusout', function() {
	var usertype = $('#custIpEdit').val();

	if (usertype == "") {
		callToolTip3('custIpEdit', 'show');
	} else {
		callToolTip3('custIpEdit', 'hide');
	}
});

$('#Setsourcetype').on('focusout', function() {

	if ($('#setsource').find(":selected").text() === "") {
		callToolTip3('Setsourcetype', 'hide');
	} else if ($('#setsource').val() === "") {
		callToolTip3('Setsourcetype', 'show');
	}
});

// on focus

$('#rulename').on('focus', function() {
	callToolTip3('rulename', 'destroy');
});

$("#addfiltersubmit").click(function() {

	if (!addNodeCheck()) {
		event.preventDefault();

	} else if (addNodeCheck()) {
		// alert("inside else")
		addFilter();
	}

}).show();

function addFilter() {
//	console.log("inside submit" + $('#setsource').val()
//			+ $('#custom_source_ipval').val())
	$('#listmodel').show();
	$('#loading1').show();

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/addfilterupdate";

	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				data : "custome_source_ip=" + $('#custom_source_ipval').val()
						+ "&eventsource=" + $('#setsource').val()

			}).done(
			function(data) {

				// alert("data" + data);
				if (data === "success") {
					$('#modelUserforCreateRule').modal('hide');
					$('#loading1').hide();
					swal({
						background : '#191c24',
						title : "Success!",
						text : "Successfully Send!",
						type : "success",
						width : 300,
						height : 200,
						showCancelButton : false,
						confirmButtonClass : "btn btn-danger",
						cancelButtonClass : "btn btn-danger m-l-10",
						confirmButtonText : "OK"
					}).then(
							function(data) {
								var l = window.location;
								var base_url = l.protocol + "//" + l.host + "/"
										+ l.pathname.split('/')[1];
								window.location.href = base_url
										+ "/admin/adminaddfilter";
							});

				} else if (data === "clientfail") {

					swal({
						background : '#191c24',
						title : "Error!",
						text : "Unsuccessfull Send! ",
						type : "warning",
						width : 300,
						height : 200,
						showCancelButton : false,
						confirmButtonClass : "btn btn-danger",
						cancelButtonClass : "btn btn-danger m-l-10",
						confirmButtonText : "OK",
					}).then(
							function(data) {
								var l = window.location;
								var base_url = l.protocol + "//" + l.host + "/"
										+ l.pathname.split('/')[1];
								window.location.href = base_url
										+ "/admin/adminaddfilter";
							});

				}

			});

}

$('#addfilterreset').click(function() {

	callToolTip3('Setsourcetype', 'hide');
	callToolTip3('customsource_div', 'hide');

	$("#setsource option:selected").prop("selected", false);
	$("#setsource").multiselect('refresh');

	$('#custom_source_ipval').val('');

	$('#timepickerfrom').val('00:05');
	$('#timepickerto').val('00:05');

})

function editUserDetails(srno) {
	// alert(srno);
	$('#loading2').hide();
	var arr = srno.split("_");
	// alert(arr[0]);
	$("#srnoEdit").val(arr[0]);
	$("#eventSrcEdit").val(arr[1]);
	$("#custIpEdit").val(arr[2]);

	$("#editIP").modal("show");
}

$("#cancelupdate-btn").click(function() {
	// alert('ok')
	$("#editIP").modal("hide");

}).show();

$("#submitupdate-btn").click(function() {
	// alert('ok')
	// if (!validateUpdateUserupdate()) {
	//
	// updateEditIP();
	// }

	if (!validateUpdateUserupdate()) {
		event.preventDefault();

	} else if (validateUpdateUserupdate()) {
		// alert("inside else")
		updateEditIP();
	}
}).show();

var validateUpdateUserupdate = function() {

	indexError = 0;

	if ($('#eventSrcEdit').val().trim() === '') {
		callToolTip3('eventSrcEdit', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#custIpEdit').val().trim() === '') {
		callToolTip3('custIpEdit', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}

	if (indexError > 0) {
		return false;

	} else {

		return true;
	}

}
function updateEditIP() {
	// alert("updateEditIP")
	$('#loading2').show();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/updateEditFilterIP";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		data : "srnoEdit=" + $('#srnoEdit').val() + "&eventSrcEdit="
				+ $('#eventSrcEdit').val() + "&custIpEdit="
				+ $('#custIpEdit').val(),
		success : function(data) {
			$('#loading2').hide();
			// alert("fhgkdsf" + data)
			if (data === "success") {
				swal({
					background : '#191c24',
					title : "Successful!",
					text : "Record Updated Successfully",
					type : "success",
					width : 300,
					// height : 200,
					// showCancelButton: false,
					// confirmButtonClass: "btn btn-danger",
					// cancelButtonClass: "btn btn-danger m-l-10",
					// confirmButtonText: "OK",
					buttons : false,
					allowOutsideClick : false,
					preConfirm : function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
								+ l.pathname.split('/')[1];
						window.location.href = base_url
								+ "/admin/adminaddfilter";
					}
				})
			}

			else {

				swal({
					background : '#191c24',
					title : "Unsuccessful!",
					text : "Record not updated",
					type : "error",
					width : 300,
					height : 200,
					// showCancelButton: false,
					// confirmButtonClass: "btn btn-danger",
					// cancelButtonClass: "btn btn-danger m-l-10",
					// confirmButtonText: "OK",
					buttons : false,
					allowOutsideClick : false,
					preConfirm : function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
								+ l.pathname.split('/')[1];
						window.location.href = base_url
								+ "/admin/adminaddfilter";
					}
				})
			}

		}
	})
}

function deleteUser(Sr_no) {

	swal({
		background : '#191c24',
		title : "Are you sure?",
		text : "Record Delete",
		type : "warning",
		width : 300,
		height : 200,
		showCancelButton : false,
		confirmButtonClass : "btn btn-success",
		cancelButtonClass : "btn btn-danger m-l-10",
		confirmButtonText : "Yes"
	})
			.then(
					function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
								+ l.pathname.split('/')[1];
						var serviceUrl = base_url + "/admin/deleteUser";
						$
								.ajax({
									type : 'POST',
									url : serviceUrl,
									data : "Sr_no=" + Sr_no,
								})
								.done(
										function(data) {

											if (data === "SUCCESS") {

												swal({
													background : '#191c24',
													title : "Success!",
													text : "Record Delete",
													type : "success",
													width : 300,
													height : 200,
													showCancelButton : false,
													confirmButtonClass : "btn btn-danger",
													cancelButtonClass : "btn btn-danger m-l-10",
													confirmButtonText : "OK",
													preConfirm : function() {
														var l = window.location;
														var base_url = l.protocol
																+ "//"
																+ l.host
																+ "/"
																+ l.pathname
																		.split('/')[1];
														window.location.href = base_url
																+ "/admin/adminaddfilter";
													}
												})

											} else {

												swal({
													title : "Error!",
													text : "Somthing Went Wrong",
													type : "fail",
													width : 300,
													height : 200,

													buttons : false,
													allowOutsideClick : false,
													preConfirm : function() {
														var l = window.location;
														var base_url = l.protocol
																+ "//"
																+ l.host
																+ "/"
																+ l.pathname
																		.split('/')[1];
														window.location.href = base_url
																+ "/admin/adminaddfilter";
													}
												})
											}

										})
					})
}
