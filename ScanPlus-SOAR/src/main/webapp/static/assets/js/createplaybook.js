$('#submitplaybook').click(function() {
	// if (!checkuserform()) {
	// event.preventDefault();
	// }else if (checkuserform()) {
	// submitplaybook();
	if (reportCheck()) {
		submitplaybook();
	}
	// }
}).show();



function submitplaybook() {
	// alert("success")
	var legendDestination;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/saveplaybook1";

	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				data : "playbookName=" + $('#playbookname').val()
						+ "&playbookDis=" + $('#description').val()
						+ "&playbookAction=" + $('#action').val()
						+ "&playbookProcedure=" + $('#Procedure').val()
						+ "&playbookOther=" + $('#other').val() + "&type="
						+ $('#type').val(),
			}).done(

			function(data) {
				// alert(data)
//				alert(JSON.stringify(data))
				swal({
					background : '#191c24',
					title : "Successfully!",
					text : "Playbook Data Inserted!",
					type : "success",
					width : 300,
					showCancelButton : false,
					confirmButtonClass : "btn btn-success",
					cancelButtonClass : "btn btn-danger m-l-10",

					preConfirm : function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
								+ l.pathname.split('/')[1];
						window.location.href = base_url
								+ "/Playbook/soarplaybooks"

					}

				})

			});
}
// validation start

function reportCheck() {
	// alert("reportCheck()....")
	indexError = 0;

	var fname = $("#playbookname").val();
	if ($('#playbookname').val().trim() === '') {
		callToolTipAddUser('playbookname', 'show');
		if (indexError == 0) {
		}
		indexError = indexError + 1;
	}
	if ($('#description').val().trim() === '') {
		callToolTipAddUser('description', 'show');
		if (indexError == 0) {
		}
		indexError = indexError + 1;
	}

	if ($('#action').val().trim() === '') {
		callToolTipAddUser('action', 'show');
		if (indexError == 0) {
		}
		indexError = indexError + 1;
	}

	if ($('#Procedure').val().trim() === '') {
		callToolTipAddUser('Procedure', 'show');
		if (indexError == 0) {
		}
		indexError = indexError + 1;
	}

	if ($('#other').val().trim() === '') {
		callToolTipAddUser('other', 'show');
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

// ------call tool tip------------------------

var callToolTipAddUser = function(fieldName, status) {
	if (fieldName == "playbookname") {
		var errorMessage = "<span>Please Enter Playbook Name</span>";
	}
	if (fieldName == "description") {
		var errorMessage = "<span>Please Enter Description</span>";
	}
	if (fieldName == "action") {
		var errorMessage = "<span>Please Enter Action</span>";
	}
	if (fieldName == "Procedure") {
		var errorMessage = "<span>Please Enter Procedure</span>";
	}
	if (fieldName == "other") {
		var errorMessage = "<span>Please Enter Other action</span>";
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

$('#playbookname').on('focusout', function() {
	if ($('#playbookname').val().trim() == "") {
		callToolTipAddUser('playbookname', 'show');
	} else {
		callToolTipAddUser('playbookname', 'hide');
	}
});

$('#description').on('focusout', function() {
	if ($('#description').val().trim() == "") {
		callToolTipAddUser('description', 'show');
	} else {
		callToolTipAddUser('description', 'hide');
	}
});

$('#action').on('focusout', function() {
	if ($('#action').val().trim() == "") {
		callToolTipAddUser('action', 'show');
	} else {
		callToolTipAddUser('action', 'hide');
	}
});

$('#Procedure').on('focusout', function() {
	if ($('#Procedure').val().trim() == "") {
		callToolTipAddUser('Procedure', 'show');
	} else {
		callToolTipAddUser('Procedure', 'hide');
	}
});

$('#URL').on('focusout', function() {
	if ($('#URL').val().trim() == "") {
		callToolTipAddUser('URL', 'show');
	} else {
		callToolTipAddUser('URL', 'hide');
	}
});

// ------call tool tip------------------------

var callToolTipAddUser = function(fieldName, status) {
	if (fieldName == "playbookname") {
		var errorMessage = "<span>Please Enter Playbook Name</span>";
	}
	if (fieldName == "description") {
		var errorMessage = "<span>Please Enter Description</span>";
	}
	if (fieldName == "action") {
		var errorMessage = "<span>Please Enter Action</span>";
	}
	if (fieldName == "Procedure") {
		var errorMessage = "<span>Please Enter Procedure</span>";
	}
	if (fieldName == "other") {
		var errorMessage = "<span>Please Enter Other action</span>";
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

$('#playbookname').on('focusout', function() {
	if ($('#playbookname').val().trim() == "") {
		callToolTipAddUser('playbookname', 'show');
	} else {
		callToolTipAddUser('playbookname', 'hide');
	}
});

$('#description').on('focusout', function() {
	if ($('#description').val().trim() == "") {
		callToolTipAddUser('description', 'show');
	} else {
		callToolTipAddUser('description', 'hide');
	}
});

$('#action').on('focusout', function() {
	if ($('#action').val().trim() == "") {
		callToolTipAddUser('action', 'show');
	} else {
		callToolTipAddUser('action', 'hide');
	}
});

$('#Procedure').on('focusout', function() {
	if ($('#Procedure').val().trim() == "") {
		callToolTipAddUser('Procedure', 'show');
	} else {
		callToolTipAddUser('Procedure', 'hide');
	}
});

$('#other').on('focusout', function() {
	if ($('#other').val().trim() == "") {
		callToolTipAddUser('other', 'show');
	} else {
		callToolTipAddUser('other', 'hide');
	}
});

$('#playbookname').on('focus', function() {
	callToolTipAddUser('playbookname', 'destroy');
});

$('#description').on('focus', function() {
	callToolTipAddUser('description', 'destroy');
});
$('#action').on('focus', function() {
	callToolTipAddUser('action', 'destroy');
});
$('#Action').on('focus', function() {
	callToolTipAddUser('branch', 'destroy');
});

$('#Procedure').on('focus', function() {
	callToolTipAddUser('Procedure', 'destroy');
});
$('#other').on('focus', function() {
	callToolTipAddUser('other', 'destroy');
});

$('#resetplaybook').click(function() {

	callToolTipAddUser('playbookname', 'hide');
	callToolTipAddUser('description', 'destroy');
	callToolTipAddUser('action', 'destroy');
	callToolTipAddUser('Procedure', 'hide');
	callToolTipAddUser('other', 'destroy');

	$('#playbookname').val("");
	$('#description').val("");
	$('#action').val("");
	$('#Procedure').val("");
	$('#other').val("");

});
