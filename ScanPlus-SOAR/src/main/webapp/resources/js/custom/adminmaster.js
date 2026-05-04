var callToolTip = function(fieldName, status) {
	if (fieldName == "companyname") {
		var errorMessage = "<span>Please enter company name<span>";
	}else if (fieldName == "bankname") {
		var errorMessage = "<span>Please enter bank name<span>";
	}else if (fieldName == "banksname") {
		var errorMessage = "<span>Please enter bank short name<span>";
	}else if (fieldName == "projectname") {
		var errorMessage = "<span>Please enter project name<span>";
	}else if (fieldName == "sprovider") {
		var errorMessage = "<span>Enter service provider name<span>";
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

$('#bankname').on('focusout', function() {
	if ($('#bankname').val().trim() == "") {
		callToolTip('bankname', 'show');

	} else {
		callToolTip('bankname', 'hide');
	}
});

$('#banksname').on('focusout', function() {
	if ($('#banksname').val().trim() == "") {
		callToolTip('banksname', 'show');

	} else {
		callToolTip('banksname', 'hide');
	}
});

$('#companyname').on('focusout', function() {
	if ($('#companyname').val().trim() == "") {
		callToolTip('companyname', 'show');

	} else {
		callToolTip('companyname', 'hide');
	}
});


$('#projectname').on('focusout', function() {
	if ($('#projectname').val().trim() == "") {
		callToolTip('projectname', 'show');

	} else {
		callToolTip('projectname', 'hide');
	}
});

$('#sprovider').on('focusout', function() {
	if ($('#sprovider').val().trim() == "") {
		callToolTip('sprovider', 'show');

	} else {
		callToolTip('sprovider', 'hide');
	}
});

//sprovider
/* On FOCUS */

$('#companyname').on('focus', function() {
	callToolTip('companyname', 'destroy');
});

$('#bankname').on('focus', function() {
	callToolTip('bankname', 'destroy');
});

$('#banksname').on('focus', function() {
	callToolTip('banksname', 'destroy');
});

$('#projectname').on('focus', function() {
	callToolTip('projectname', 'destroy');
});

$('#sprovider').on('focus', function() {
	callToolTip('sprovider', 'destroy');
});

var companyCheck = function() {

	indexError = 0;
	if ($('#companyname').val().trim() === '') {
		callToolTip('companyname', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} else {
		
		indexError = 0;
	}
	
	if ($('#bankname').val().trim() === '') {
		callToolTip('bankname', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} else {
		
		indexError = 0;
	}
	
	if ($('#banksname').val().trim() === '') {
		callToolTip('banksname', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} else {
		
		indexError = 0;
	}
	
	if ($('#projectname').val().trim() === '') {
		callToolTip('projectname', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} else {
		
		indexError = 0;
	}
	
	if ($('#sprovider').val().trim() === '') {
		callToolTip('sprovider', 'show');
		if (indexError == 0) {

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



var companySave=function() {
	
	var serviceUrl = getBaseURL() + "admin/save-company";
	console.log(JSON.stringify($('#company-form').serializeArray()));
	$.ajax({
		headers : {
			'Accept' : 'application/json',
			'Content-Type' : 'application/json'
		},
		cache : false,
		type : 'POST',
		url : serviceUrl,
		data : JSON.stringify($('#company-form').serializeArray())
	}).done(function(data) {
		if (data.status === 'success') {
			alert("registration successfully done...!!!");
			window.location.href = getBaseURL() + "admin/show/admin-master";
		} else {
			alert("Please Contact admin");
			//window.location.href = getBaseURL() + "register/show";
		}
	});
}


//bank save

var bankSave=function() {
	
	var serviceUrl = getBaseURL() + "admin/save-company";
	console.log(JSON.stringify($('#company-form').serializeArray()));
	$.ajax({
		headers : {
			'Accept' : 'application/json',
			'Content-Type' : 'application/json'
		},
		cache : false,
		type : 'POST',
		url : serviceUrl,
		data : JSON.stringify($('#company-form').serializeArray())
	}).done(function(data) {
		if (data.status === 'success') {
			alert("registration successfully done...!!!");
			window.location.href = getBaseURL() + "admin/show/admin-master";
		} else {
			alert("Please Contact admin");
			//window.location.href = getBaseURL() + "register/show";
		}
	});
}

//project save

var projectSave=function() {
	
	var serviceUrl = getBaseURL() + "admin/save-company";
	console.log(JSON.stringify($('#company-form').serializeArray()));
	$.ajax({
		headers : {
			'Accept' : 'application/json',
			'Content-Type' : 'application/json'
		},
		cache : false,
		type : 'POST',
		url : serviceUrl,
		data : JSON.stringify($('#company-form').serializeArray())
	}).done(function(data) {
		if (data.status === 'success') {
			alert("registration successfully done...!!!");
			window.location.href = getBaseURL() + "admin/show/admin-master";
		} else {
			alert("Please Contact admin");
			//window.location.href = getBaseURL() + "register/show";
		}
	});
}


//service provider save

var serviceProviderSave=function() {
	
	var serviceUrl = getBaseURL() + "admin/save-company";
	console.log(JSON.stringify($('#company-form').serializeArray()));
	$.ajax({
		headers : {
			'Accept' : 'application/json',
			'Content-Type' : 'application/json'
		},
		cache : false,
		type : 'POST',
		url : serviceUrl,
		data : JSON.stringify($('#company-form').serializeArray())
	}).done(function(data) {
		if (data.status === 'success') {
			alert("registration successfully done...!!!");
			window.location.href = getBaseURL() + "admin/show/admin-master";
		} else {
			alert("Please Contact admin");
			//window.location.href = getBaseURL() + "register/show";
		}
	});
}

//save company
$("#company-button").click(function() {
	
	if (companyCheck()) {
		companySave();
		//console.log("after registrationSave()");
	}
}).show();

//save bank
$("#company-button1").click(function() {
	
	if (companyCheck()) {
		companySave();
		//console.log("after registrationSave()");
	}
}).show();


//save project
$("#company-button2").click(function() {
	
	if (companyCheck()) {
		companySave();
		//console.log("after registrationSave()");
	}
}).show();


//save service
$("#company-button1").click(function() {
	
	if (companyCheck()) {
		companySave();
		//console.log("after registrationSave()");
	}
}).show();




