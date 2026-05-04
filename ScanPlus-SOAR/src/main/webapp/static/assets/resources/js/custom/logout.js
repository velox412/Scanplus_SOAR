$('#logout_button').click(function() {
	var serviceUrl = getBaseURL()+"/logoutProcess";
	 window.location.href = serviceUrl;
});

$('#home_button').click(function() {
	var serviceUrl = getBaseURL()+"/success-login";
	 window.location.href = serviceUrl;
});