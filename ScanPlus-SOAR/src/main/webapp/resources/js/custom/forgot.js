
var forgetFunction=function(){
	var email = $('#email').val();
var emailRequest ={
		
    "username":email

}
var serviceUrl = getBaseURL() + "forgot/forgotPasswordProcess";
	console.log(JSON.stringify(emailRequest))
	$.ajax({
		headers : {
			'Accept' : 'application/json',
			'Content-Type' : 'application/json'
		},
		cache : false,
		type : 'POST',
		url : serviceUrl,
		data : JSON.stringify(emailRequest)
		
	}).done(function(data) 
			{
		console.log(data)
		if (data.status === 'success') {
			window.location.href = getBaseURL();
		} else if(data.status === 'usernotexit'){
			
			window.location.href = getBaseURL() + "forgot/forgotPassword";
		}
	});
}
//$(document).ready(function(){
//    $("button").click(function(){
//        $("div").empty();
//    });
//});


$("#forgot-button").click(function() {
	console.log("inside save")
	forgetFunction();
	
		
}).show();