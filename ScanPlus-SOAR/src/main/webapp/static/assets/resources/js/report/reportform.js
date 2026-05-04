//show date wise latency

$('#datewiselatency-page').click(function() {

	var serviceUrl = getBaseURL() + "/report/show-datewiselatency";
	window.location.href = serviceUrl;

});

var callToolTip = function(fieldName, status) {
	if (fieldName == "datepicker") {
		var errorMessage = "<span>Please Pick From Date<span>";
	} else if (fieldName == "datepicker1") {
		var errorMessage = "<span>Please Pick To Date<span>";
	} else if (fieldName == "ip") {
		var errorMessage = "<span>Please Enter IP Address<span>";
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

/* On FocusOut */

$('#datepicker').on('focusout', function() {
	if ($('#datepicker').val().trim() == "") {
		callToolTip('datepicker11', 'show');

	} else {
		callToolTip('datepicker11', 'hide');
	}
});

$('#datepicker11').on('focusout', function() {
	if ($('#datepicker11').val().trim() == "") {
		callToolTip('datepicker11', 'show');
	} else {
		callToolTip('datepicker11', 'hide');
	}
});

$('#ip').on('focusout', function() {

	if ($('#ip').val().trim() == "") {
		callToolTip('ip', 'show');
	} else {
		callToolTip('ip', 'hide');
	}
});

/* On FOCUS */

$('#datepicker').on('focus', function() {
	callToolTip('datepicker11', 'destroy');
});

$('#datepicker1').on('focus', function() {
	callToolTip('datepicker11', 'destroy');
});
$('#ip').on('focus', function() {
	callToolTip('ip', 'destroy');
});

var registrationCheck = function() {

	// console.log(emailExistCheck());
	// indexError = 0;
	// if ($('#datepicker11').val().trim() === '') {
	// callToolTip('datepicker11', 'show');
	// if (indexError == 0) {
	//
	// }
	// indexError = indexError + 1;
	// } else {
	//
	// indexError = 0;
	// }
	//
	// if ($('#datepicker11').val().trim() === '') {
	// callToolTip('datepicker11', 'show');
	// if (indexError == 0) {
	// // $('#lastName').focus();
	// }
	// indexError = indexError + 1;
	// } else {
	//
	// indexError = 0;
	// }

	if ($('#ip').val().trim() === '') {
		callToolTip('ip', 'show');
		if (indexError == 0) {
			// $('#lastName').focus();
		}
		indexError = indexError + 1;
	} else {

		indexError = 0;
	}

	if (indexError > 0) {
		return false;

	} else {
		return true;
	}

}

var registrationSave = function() {
	var serviceUrl = getBaseURL() + "report/date-wise-report";
	console.log(JSON.stringify($('#date-wise-form').serializeArray()));
	console.log($('#datepicker').val());
	$
			.ajax(
					{
						type : 'POST',
						url : serviceUrl,
						dataType : 'json',
						data : "from_date=" + $('#datepicker').val()
								+ "&to_date=" + $('#datepicker').val()
								+ "&ip_address=" + $('#ip').val()
					})
			.done(
					function(data) {
						var jsonData = JSON.stringify(data);
						console.log("@@@@@@@@@@@@@@" + jsonData);
						var myBooks = data;

						$(".loader-wrapper").show();

						// Design initial table header
						var tableDate = '<table class="table table-bordered table-striped"><thead><tr>  <th>Sr No</th><th>IP Address</th><th>Packet Loss</th><th>Min Response</th><th>Max Response</th> <th>Avg Response</th> <th>Date</th><th>Time</th></tr></thead><tbody>';
						console.log("@@@@@@@myBooks.length@@@@@@@"
								+ myBooks.length);
						for (var i = 0; i < myBooks.length; i++) {

							tableDate += "<tr>"
							tableDate += "<td>" + myBooks[i].id + "</td>"
							tableDate += "<td>" + myBooks[i].ip + "</td>"
							tableDate += "<td>" + myBooks[i].packet + "</td>"
							tableDate += "<td>" + myBooks[i].min + "</td>"
							tableDate += "<td>" + myBooks[i].max + "</td>"
							tableDate += "<td>" + myBooks[i].avg + "</td>"
							tableDate += "<td>" + myBooks[i].date + "</td>"
							tableDate += "<td>" + myBooks[i].time + "</td>"
							tableDate += "</tr>"

						}

						tableDate += "</tbody>"
						tableDate += "</table>"
						$('.box-title').hide();
						$('#datepicker').val("")
						$('#datepicker1').val("")
						$('#ip').val("")
						$("#eeee").html(tableDate);

						console.log(tableDate);

						setTimeout(function() {
							$('.loader-wrapper').fadeOut()
						}, 3000);

					});
}

$("#submit-button").click(function() {

	if (registrationCheck()) {
		registrationSave();
		console.log("after registrationSave()");
	}
}).show();

$(document).ready(function() {
	// Sample Json data
	var jsondata = [ {
		"id" : "1",
		"ip" : "192.168.0.1",
		"ploss" : "100",
		"minres" : "0.0",
		"maxres" : "0.0",
		"avgres" : "0.0",
		"date" : "2018-01-2018",
		"time" : "12:23:56"
	}, {
		"id" : "2",
		"ip" : "192.168.0.1",
		"ploss" : "100",
		"minres" : "0.0",
		"maxres" : "0.0",
		"avgres" : "0.0",
		"date" : "2018-01-2018",
		"time" : "12:23:56"
	}, {
		"id" : "3",
		"ip" : "192.168.0.1",
		"ploss" : "100",
		"minres" : "0.0",
		"maxres" : "0.0",
		"avgres" : "0.0",
		"date" : "2018-01-2018",
		"time" : "12:23:56"
	}, {
		"id" : "4",
		"ip" : "192.168.0.1",
		"ploss" : "100",
		"minres" : "0.0",
		"maxres" : "0.0",
		"avgres" : "0.0",
		"date" : "2018-01-2018",
		"time" : "12:23:56"
	} ];

	$('.table').bootstrapTable({
		// Assigning data to table
		
		"processing": true,
		data : jsondata
	});
});
