function validateEmail(email) {

	var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
	console.log(re.test(email));

	return re.test(email);
}
var callToolTip = function(fieldName, status) {
	if (fieldName == "firstname") {
		var errorMessage = "<span>Please enter first name<span>";
	} else if (fieldName == "lastname") {
		var errorMessage = "<span>Please enter last name<span>";
	}else if (fieldName == "uname") {
		var errorMessage = "<span>Please enter username<span>";
	}else if (fieldName == "password") {
		var errorMessage = "<span>Please enter password<span>";
	} else if (fieldName == "cpassword") {
		var errorMessage = "<span>Please enter confirm password<span>";
	} else if (fieldName == "emailid") {
		//$("#email").tooltip('destroy');
		var errorMessage = "<span>Please enter your email<span>";
	} else if (fieldName == "phoneno") {
		var errorMessage = "<span>Please enter phone no<span>";
	}else if (fieldName == "womenCheck") {
		var errorMessage = "<span>Please confirm<span>";
	} else if (fieldName == "termsCheck") {
		var errorMessage = "<span>Accept tnc<span>";
	} else if (fieldName == "emailerror") {
		$("#emailid").tooltip('destroy');
		fieldName = "emailid";
		var errorMessage = "<span>Invalid email<span>";
	} else if (fieldName == "emailexisterror") {
		$("#emailid").tooltip('destroy');
		fieldName = "emailid";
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

$('#firstname').on('focusout', function() {
	if ($('#firstname').val().trim() == "") {
		callToolTip('firstname', 'show');

	} else {
		callToolTip('firstname', 'hide');
	}
});

$('#lastname').on('focusout', function() {
	if ($('#lastname').val().trim() == "") {
		callToolTip('lastname', 'show');
	} else {
		callToolTip('lastname', 'hide');
	}
});

$('#uname').on('focusout', function() {

	if ($('#uname').val().trim() == "") {
		callToolTip('uname', 'show');
	} else {
		callToolTip('uname', 'hide');
	}
});

$('#password').on('focusout', function() {
	if ($('#password').val().trim() == "") {
		callToolTip('password', 'show');
	} else {
		callToolTip('password', 'hide');
	}
});

$('#cpassword').on('focusout', function() {

	if ($('#cpassword').val().trim() == "") {
		callToolTip('cpassword', 'show');
	} else {
		callToolTip('cpassword', 'hide');
	}
});

$('#emailid').on('focusout', function() {
	var email = $('#emailid').val();

	if (email.trim() == "") {
		callToolTip('emailid', 'show');
	} else if (!validateEmail(email)) {
		callToolTip('emailerror', 'show');
	} else {
		emailExistCheck();
	}
});

$('#phoneno').on('focusout', function() {

	if ($('#phoneno').val().trim() == "") {
		callToolTip('phoneno', 'show');
	} else {
		callToolTip('phoneno', 'hide');
	}
});


/* On FOCUS */

$('#firstname').on('focus', function() {
	callToolTip('firstname', 'destroy');
});

$('#lastname').on('focus', function() {
	callToolTip('lastname', 'destroy');
});
$('#uname').on('focus', function() {
	callToolTip('uname', 'destroy');
});

$('#password').on('focus', function() {
	callToolTip('password', 'destroy');
});

$('#cpassword').on('focus', function() {
	callToolTip('cpassword', 'destroy');
});

$('#emailid').on('focus', function() {
	callToolTip('emailid', 'destroy');
});


$('#phoneno').on('focus', function() {
	callToolTip('phoneno', 'destroy');
});


function emailExistCheck() {
	var email = $("#emailid").val();
	console.log("inside emailExist check function");
	var serviceUrl = getBaseURL() + "register/userCheck";
	var email = $("#emailid").val();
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





var registrationCheck = function() {

	//console.log(emailExistCheck());
	indexError = 0;
	if ($('#firstname').val().trim() === '') {
		callToolTip('firstname', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} else {

		indexError = 0;
	}

	if ($('#lastname').val().trim() === '') {
		callToolTip('lastname', 'show');
		if (indexError == 0) {
			//$('#lastName').focus();
		}
		indexError = indexError + 1;
	} else {

		indexError = 0;
	}
	
	
	if ($('#uname').val().trim() === '') {
		callToolTip('uname', 'show');
		if (indexError == 0) {
			//$('#lastName').focus();
		}
		indexError = indexError + 1;
	} else {

		indexError = 0;
	}
	
	
	if ($('#password').val().trim() === '') {
		callToolTip('password', 'show');
		if (indexError == 0) {
			//$('#lastName').focus();
		}
		indexError = indexError + 1;
	} else {

		indexError = 0;
	}
	
	
	if ($('#cpassword').val().trim() === '') {
		callToolTip('cpassword', 'show');
		if (indexError == 0) {
			//$('#lastName').focus();
		}
		indexError = indexError + 1;
	} else {

		indexError = 0;
	}
	

	if ($('#emailid').val().trim() === '') {
		callToolTip('emailid', 'show');
		if (indexError == 0) {
			
		}
		indexError = indexError + 1;
	} else if (!validateEmail(email)) {
		
		callToolTip('emailerror', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} else {
		emailExistCheck();
	}

	if ($('#phoneno').val().trim() === '') {
		callToolTip('phoneno', 'show');
		if (indexError == 0) {
			$('#password').focus();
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
	var serviceUrl = getBaseURL() + "admin/save-user";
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
			alert("registration successfully done...!!!");
			window.location.href = getBaseURL() + "admin/show-add-user";
		} else {
			alert("Please Contact admin");
			//window.location.href = getBaseURL() + "register/show";
		}
	});
}



$("#submit-button").click(function() {
	
	if (registrationCheck()) {
		registrationSave();
		console.log("after registrationSave()");
	}
}).show();



$("#login-button").click(function() {
	
	window.location.href = getBaseURL() + "";
})



