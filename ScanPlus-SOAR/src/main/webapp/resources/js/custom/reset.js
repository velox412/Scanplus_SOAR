

var ResetFunction=function(){
	console.log("inside reset function")
	var new_password = $('#password').val();
	var conf_password = $('#cpassword').val();
	
var resetRequest ={
		
		
		
    "new_username":new_password,
    "conf_password":conf_password

}
var serviceUrl = getBaseURL() + "forgot/resetPasswordUpdate";
	console.log(JSON.stringify(resetRequest))
	$.ajax({
		headers : {
			'Accept' : 'application/json',
			'Content-Type' : 'application/json'
		},
		cache : false,
		type : 'POST',
		url : serviceUrl,
		data : JSON.stringify(resetRequest)
		
	}).done(function(data) 
			{
		console.log(data)
		if (data.status === 'success') {
			window.location.href = getBaseURL();
		} else if(data.status === 'erorr'){
			
			window.location.href = getBaseURL() + "forgot/forgotPassword";
		}
	});
}


$("#reset-button").click(function() {
	
	
	ResetFunction();
   
		
}).show();
 