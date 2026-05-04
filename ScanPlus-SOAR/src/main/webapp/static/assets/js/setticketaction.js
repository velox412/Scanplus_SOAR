//-------------------Branch Details------------------------
$(document).ready(function() {

	// alert('ok')
	$("#dataTable1").DataTable();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/ticketaticonDetails";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json'

	}).done(function(data) {
		// console.log("SHITAL="+data);
		var a = $("#dataTable1").DataTable({
			'rowCallback' : function(row, data, index) {
				$(row).css('color', 'white')
			},
			columnDefs : [ {
				targets : '_all',
				render : function(data, type, row) {
					return (data == 'NA' || data == 'na') ? '-' : data
				}
			} ],
			lengthChange : !1,
			"processing" : true,
			// "dom": 'rt',
			"pageLength" : 10,
			data : data,
			
			"searching" : false,

			"oLanguage" : { // the caption next to the search box
				"sSearch" : "Search:"
			},
			
		});

	});
	$('#dataTable1').dataTable().fnDestroy();
});
function sethidden() {
	var abc = $("#ticketaction").val();
	$("#policynamehidden").val(abc);
	$('#policynamehidden').attr('value', abc);
}
function sethiddenedit() {
	var abc = $("#ticketactionupdate").val();
	// alert("dataaa:"+$("#policynameedithidden").val(abc))
	$("#ticketactionedithidden").val(abc);
	$('#ticketactionedithidden').attr('value', abc);
}
function showseveritytype() {

	var action = $('#ticketaction').val();
	// alert(action)
	var abc = $("#ticketaction").val();
	$("#branchhidden").val(abc);
	$('#branchhidden').attr('value', abc);
	multi3();
}
//function multi3() {
//
//	$("#ticketaction").multiselect({
//		buttonWidth : '97%',
//		includeSelectAllOption : true,
//		enableFiltering : true
//	});
//}
//function multi31() {
//
//	$("#ticketactionupdate").multiselect({
//		buttonWidth : '97%',
//		includeSelectAllOption : true,
//		enableFiltering : true
//	});
//}
var callToolTip3 = function(fieldName, status) {

	if (fieldName == "ticketaction") {
		var errorMessage = "<span>Please Select Action<span>";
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

// focus out

;

var addnotificationCheck = function() {

	// console.log(emailExistCheck());
	indexError = 0;

	if ($('#ticketaction').val().trim() === '') {
		callToolTip3('ticketaction', 'show');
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

var addnotificationCheck1 = function() {

	// console.log(emailExistCheck());
	// alert($('#actionEdit').val())
	indexError = 0;
	if ($('#ticketactionupdate').val().trim() === '') {
		callToolTip3('ticketactionupdate', 'show');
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

var callToolTip4 = function(fieldName, status) {

	if (fieldName == "ticketactionupdate") {
		var errorMessage = "<span>Please Select Ticket Action<span>";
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

var addnotificationSave = function() {
	// alert("add company")
	// var serviceUrl ="addBranch";
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/addticketaction";
	// alert(serviceUrl)
	$.ajax({

		type : 'POST',
		url : serviceUrl,
		data : "&action=" + $('#ticketaction').val()

	}).done(
			function(data) {

				// alert("data)")
				if (data == "insert") {
					swal({
						background : '#191c24',
						title : "Successfully!",
						text : "Record Insert successfully!",
						type : "success",
						width : 300,
						showCancelButton : false,
						confirmButtonClass : "btn btn-success",
						// cancelButtonClass:"btn btn-danger m-l-10"
						// }).then(function (data) {
						preConfirm : function() {
							var l = window.location;
							var base_url = l.protocol + "//" + l.host + "/"
									+ l.pathname.split('/')[1];
							window.location.href = base_url
									+ "/admin/adminsetTicket";
						}
					});
				} else {

					swal({
						background : '#191c24',
						title : "Update!",
						text : "Record Update successfully!",
						type : "success",
						width : 300,
						// showCancelButton:!0,
						confirmButtonClass : "btn btn-danger",
						// cancelButtonClass:"btn btn-danger m-l-10"
						preConfirm : function() {
							// }).then(function (data) {
							var l = window.location;
							var base_url = l.protocol + "//" + l.host + "/"
									+ l.pathname.split('/')[1];
							window.location.href = base_url
									+ "/admin/adminsetTicket";
						}
					});
				}
			});
}

$("#submit-btn").click(function() {
	// alert('ok')
	if (!addnotificationCheck()) {
		event.preventDefault();

	} else if (addnotificationCheck()) {
		// /alert('addd notification')
		addnotificationSave();
	}

}).show();
$("#submitupdate-btn").click(function() {
	// alert('ok')
	if (!addnotificationCheck1()) {
		event.preventDefault();

	} else if (addnotificationCheck1()) {
		// alert('addd notification')
		updatenotificationSave();
	}

}).show();

$("#resetbtn").click(function() {
	$('#ticketaction').val('');
	// $('#severity_type').val('');

	callToolTip3('ticketaction', 'destroy');

}).show();
function editUserDetails(username) {

	$("#ticketactionsredithidden").val(username);
	// var action1=$("#actionEdit").val(arr[1]);

	 //alert(username)

	var html = ' <select class="form-control" id="ticketactionupdate" style="width: 100%; height: 36px;color: white;background-color: #2A3038;" name="ticketactionupdate"  data-toggle="tooltip"  onchange="JavaScript:sethiddenedit()">';
	html += '<option value="Enable">Enable</option>';
	html += '<option value="Disable">Disable</option>';

	document.getElementById("ticketactionDiv").innerHTML = html;
	multi31();

	$("#modelview").modal("show");
}
function updatenotificationSave() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/updatesetactionticket";
$.ajax({
		type : 'POST',
		url : serviceUrl,
		data : "&actionEdit=" + $('#ticketactionupdate').val() + "&sr_noedit="
				+ $('#ticketactionsredithidden').val(),

		success : function(data) {
			//alert("fhgkdsf" + data)
			if (data === "success") {
				swal({
					background : '#191c24',
					title : "Successful!",
					text : "Record Updated Successfully",
					type : "success",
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
								+ "/admin/adminsetTicket";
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
								+ "/admin/adminsetTicket";
					}
				})
			}

		}
	})
}
