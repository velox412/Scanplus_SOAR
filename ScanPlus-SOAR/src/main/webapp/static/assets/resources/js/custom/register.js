function validateEmail(email) {

	var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
	console.log(re.test(email));

	return re.test(email);
}

var callToolTip = function(fieldName, status) {
	if (fieldName == "firstName") {
		var errorMessage = "<span>Please enter first name<span>";
	} else if (fieldName == "lastName") {
		var errorMessage = "<span>Please enter last name<span>";
	} else if (fieldName == "email") {
		//$("#email").tooltip('destroy');
		var errorMessage = "<span>Please enter your email<span>";
	} else if (fieldName == "password") {
		var errorMessage = "<span>Please enter password<span>";
	} else if (fieldName == "womenCheck") {
		var errorMessage = "<span>Please confirm<span>";
	} else if (fieldName == "termsCheck") {
		var errorMessage = "<span>Accept tnc<span>";
	} else if (fieldName == "emailerror") {
		$("#email").tooltip('destroy');
		fieldName = "email";
		var errorMessage = "<span>Invalid email<span>";
	} else if (fieldName == "emailexisterror") {
		$("#email").tooltip('destroy');
		fieldName = "email";
		var errorMessage = "<span>Email already exist<span>";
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

$('#firstName').on('focusout', function() {
	if ($('#firstName').val().trim() == "") {
		callToolTip('firstName', 'show');

	} else {
		callToolTip('firstName', 'hide');
	}
});

$('#lastName').on('focusout', function() {
	if ($('#lastName').val().trim() == "") {
		callToolTip('lastName', 'show');
	} else {
		callToolTip('lastName', 'hide');
	}
});

$('#email').on('focusout', function() {
	var email = $('#email').val();

	if (email.trim() == "") {
		callToolTip('email', 'show');
	} else if (!validateEmail(email)) {
		callToolTip('emailerror', 'show');
	} else {
		emailExistCheck();
	}
});

$('#password').on('focusout', function() {
	if ($('#password').val().trim() == "") {
		callToolTip('password', 'show');
	} else {
		callToolTip('password', 'hide');
	}
});

$('#womenCheck').on('click', function() {

	if (!($("#womenCheck").is(':checked'))) {
		callToolTip('womenCheck', 'show');
	} else {
		callToolTip('womenCheck', 'hide');
	}
});

$('#termsCheck').on('click', function() {
	console.log("From out of function");
	if (!($("#termsCheck").is(':checked'))) {
		callToolTip('termsCheck', 'show');
	} else {
		callToolTip('termsCheck', 'hide');
	}
});

var registrationCheck = function() {

	//console.log(emailExistCheck());
	indexError = 0;
	if ($('#firstName').val().trim() === '') {
		callToolTip('firstName', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} else {

		indexError = 0;
	}

	if ($('#lastName').val().trim() === '') {
		callToolTip('lastName', 'show');
		if (indexError == 0) {
			//$('#lastName').focus();
		}
		indexError = indexError + 1;
	} else {

		indexError = 0;
	}

	if ($('#email').val().trim() === '') {
		callToolTip('email', 'show');
		if (indexError == 0) {
			
		}
		indexError = indexError + 1;
	} else if (!validateEmail(email)) {
		console.log("inside email exist show");
		callToolTip('emailerror', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} else {
		emailExistCheck();
	}

	if ($('#password').val().trim() === '') {
		callToolTip('password', 'show');
		if (indexError == 0) {
			$('#password').focus();
		}
		indexError = indexError + 1;
	} else {

		indexError = 0;
	}

	if (!($("#womenCheck").is(':checked'))) {

		callToolTip('womenCheck', 'show');

		indexError = indexError + 1;

	} else {

		indexError = 0;

	}

	if (!($("#termsCheck").is(':checked'))) {
		console.log("From validateFunction");
		callToolTip('termsCheck', 'show');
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

/* On FOCUS */

$('#firstName').on('focus', function() {
	callToolTip('firstName', 'destroy');
});

$('#lastName').on('focus', function() {
	callToolTip('lastName', 'destroy');
});

$('#email').on('focus', function() {
	callToolTip('email', 'destroy');
});

$('#password').on('focus', function() {
	callToolTip('password', 'destroy');
});

var registrationSave = function() {
	var serviceUrl = getBaseURL() + "register/do";
	console.log(JSON.stringify($('#register-form').serializeArray()));
	$.ajax({
		headers : {
			'Accept' : 'application/json',
			'Content-Type' : 'application/json'
		},
		cache : false,
		type : 'POST',
		url : serviceUrl,
		data : JSON.stringify($('#register-form').serializeArray())
	}).done(function(data) {
		if (data.status === 'success') {
			window.location.href = getBaseURL() + "register/success";
		} else {
			alert("Please Contact admin");
			window.location.href = getBaseURL() + "register/show";
		}
	});
}

function emailExistCheck() {
	var email = $("#email").val();
	console.log("inside emailExist check function");
	var serviceUrl = getBaseURL() + "register/userCheck";
	var email = $("#email").val();
	console.log(email);
	var emailRequest = {
		"email" : email
	}
	console.log(JSON.stringify(emailRequest));
	$.ajax({
		headers : {
			'Accept' : 'application/json',
			'Content-Type' : 'application/json'
		},
		cache : false,
		type : 'POST',
		url : serviceUrl,
		data : JSON.stringify(emailRequest)
	}).done(function(data) {
		if (data.status === 'userNotExist') {
			console.log("inside userNotExist");
			callToolTip('emailexisterror', 'destroy');
		} else if (data.status === 'userexist') {
			callToolTip('emailexisterror', 'show');
			console.log("inside userexist");
		}

	});

}

$("#submit-button").click(function() {
	if (registrationCheck()) {
		registrationSave();
		console.log("after registrationSave()");
	}
}).show();