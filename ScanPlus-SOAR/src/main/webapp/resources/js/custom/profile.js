function validateMobile(mobile) {

	var re = /^[0-9]{10}$/;
	return re.test(mobile);
}


function validateAge(age) {

	var ge = /[0-9]{2}/;
	console.log(ge.test(age));
	return ge.test(age);
}




var callToolTip = function(fieldName, status) {
	if (fieldName == "fullName") {
		var errorMessage = "<span>Please enter your full name<span>";
	} else if (fieldName == "age") {
		var errorMessage = "<span>Please enter your age<span>";
	} else if (fieldName == "location") {
		var errorMessage = "<span>Please enter your location<span>";
	}else if (fieldName == "mobile") {
		var errorMessage = "<span>Please enter a valid mobile number<span>";
	}else if (fieldName == "ageerror") {
		fieldName = "age";
		var errorMessage = "<span>Please enter a valid age<span>";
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

	} else if(status == "hide"){
		$("#" + fieldName).tooltip('hide');
	}
	else
		{
			$("#" + fieldName).tooltip('destroy');
		}
}



$('#mobile').on('focusout', function() {
	if (!($('#mobile').val().trim() == "")) {
		if(!validateMobile($('#mobile').val()))
		{	
		callToolTip('mobile', 'show');
		}
		else
		{
		callToolTip('mobile', 'hide');
		}

	} else {
		callToolTip('mobile', 'hide');
	}
});








$('#age').on('focusout', function() {
	if ($('#age').val().trim() == "") {
		callToolTip('age', 'show');

	}else if(!validateAge($('#age').val()))
	{
		callToolTip('ageerror', 'show');
	}
	else {
		callToolTip('age', 'destroy');
	}
});

$('#location').on('focusout', function() {
	if ($('#location').val().trim() == "") {
		callToolTip('location', 'show');

	} else {
		callToolTip('location', 'hide');
	}
});



$('#age').on('focus', function() {
	callToolTip('age', 'destroy');
});

$('#location').on('focus', function() {
	callToolTip('location', 'hide');
});

$('#mobile').on('focus', function() {
	callToolTip('mobile', 'hide');
});








var profileCheck = function() {
	indexError = 0;
	
	if ($('#age').val().trim() === '') {
		callToolTip('age', 'show');
		indexError = indexError + 1;
		indexError = indexError + 1;
	}
	else if(!validateAge($('#age').val()))
	{
		callToolTip('ageerror', 'show');
		indexError = indexError + 1;
	}
	else
	{
		callToolTip('age', 'destroy');
		indexError = 0;
	}
	
	
	
if (!($('#mobile').val().trim() == "")) {
			if(!validateMobile($('#mobile').val()))
			{	
			callToolTip('mobile', 'show');
			indexError = indexError + 1;
			}
			else
			{
			callToolTip('mobile', 'hide');
			indexError = 0;
			}

		} else {
			callToolTip('mobile', 'hide');
			indexError = 0;
		}
	

	 

	if ($('#location').val().trim() === '') {
		callToolTip('location', 'show');
		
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


var profileSave = function() {
	var serviceUrl = getBaseURL() + "profile/save";
	var profileRequest ={
			
			"fullName": $("#fullName").val(),
			"age"	  : $("#age").val(),
			"location": $("#location").val(),
			"email"	  : $("#email").val(),
			"mobile"  : $("#mobile").val(),	
	}
	
	console.log(profileRequest);
	$.ajax({
		headers : {
			'Accept' : 'application/json',
			'Content-Type' : 'application/json'
		},
		cache : false,
		type : 'POST',
		url : serviceUrl,
		data : JSON.stringify(profileRequest)
	}).done(function(data) {
		if (data.status === 'success') {
			window.location.href = getBaseURL() + "profile/success";
		} else {
			window.location.href = getBaseURL() + "profile/fail";
		}
	});
}

$("#profile-save").click(function() {
	if (!profileCheck()) {
		event.preventDefault();
	}
}).show();