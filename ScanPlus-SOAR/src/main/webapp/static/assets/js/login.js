window.onload = function() {

	//alert("inside js")
	$('#username').focus();
}

var callToolTip = function(fieldName, status) {

	if (fieldName == "name") {
		var errorMessage = "<span>Please Enter Username<span>";
	} else if (fieldName == "password") {
		var errorMessage = "<span>Please Enter Password<span>";
	}


	$("#" + fieldName).tooltip({
		trigger: 'manual',
		placement: 'top',
		title: errorMessage,
		animation: true,
		delay: 1000,
		html: true
	});

	if (status == "show") {

		$("#" + fieldName).tooltip('show');

	} else {
		$("#" + fieldName).tooltip('hide');
	}
}

$('#name').on('focusout', function() {
	var username = $('#name').val();

	if (username.trim() == "") {
		callToolTip('name', 'show');
	}
	else {
		callToolTip('name', 'hide');
	}
});

$('#password').on('focusout', function() {
	if ($('#password').val().trim() == "") {
		callToolTip('password', 'show');
	} else {
		callToolTip('password', 'hide');
	}
});

$('#name').on('focus', function() {
	callToolTip('name', 'destroy');
});

$('#password').on('focus', function() {
	callToolTip('password', 'destroy');
});

var loginCheck = function() {

	//console.log(emailExistCheck());
	var indexError = 0;

	if ($('#name').val() === '') {
		callToolTip('name', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}


	if ($('#password').val() === '') {
		callToolTip('password', 'show');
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
//$("#resetbtn").click(function() {
//	alert('ok')
//});

$("#login-button").click(function() {
	/*  
	  if(!loginCheck())
	 {
		  event.preventDefault();
	  }
	 else
	  {*/
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/login/loginNew";
	$.ajax({
		url: serviceUrl,
		type: 'POST',
		data: "username=" + $('#name').val()
			+ "&password=" + $('#password').val()


	}).done(function(data) {
		alert(data)
		if ((data == "error")) {

			swal({
				title: 'Unsuccessful!',
				html: 'Username & Password does not Match',
				type: 'error',
				width: 300,
				confirmButtonText: 'Ok',

			});
		}
		else if (data == "invaliduser") {
			swal({
				title: 'Unsuccessful!',
				html: 'Username does not Exist',
				type: 'error',
				width: 300,
				confirmButtonText: 'Ok',
				preConfirm: function() {
					var l = window.location;
					var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
					window.location.href = base_url + "/login/LOGOUT";
				}
			});


		}

		else if (data == "user") {
			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
			window.location.href = base_url + "/login/UserHome";

		}


	});
	//    }
}).show();


$('.forgot-password').click(function() {
	var serviceUrl = getBaseURL() + "forgot/forgotPassword";
	window.location.href = serviceUrl;
});

$('.register-member').click(function() {
	var serviceUrl = getBaseURL() + "register/show";
	window.location.href = serviceUrl;
});


function setPassw() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/login/setnewPassword";
}

// Get the input field
var input1 = document.getElementById("enterbtn");
// Execute a function when the user releases a key on the keyboard
input1.addEventListener("keyup", function(event) {

	// Number 13 is the "Enter" key on the keyboard
	if (event.keyCode === 13) {
		// Cancel the default action, if needed
		event.preventDefault();
		// Trigger the button element with a click
		document.getElementById("login-button").click();
	}
});
function submitfocus() {
	//    alert("changed");
	$('#login-button').focus();
}