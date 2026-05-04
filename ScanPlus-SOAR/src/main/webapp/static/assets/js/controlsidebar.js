
$(function() {
	
	//alert('ok')

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/"
			+ l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/footerlist";
	$
	.ajax({
		url : serviceUrl,
		type : 'POST',
		dataType : 'json'

	})
	.done(
			function(data) {
				//alert("User NAme: " + data)
				var obj=JSON.stringify(data);

// Accessing individual value from JS object
//alert(obj); // Outputs: Peter
var VERSION_NAME1 = data[0].VERSION_NAME;
var COMPANY1 = data[0].COMPANY;
var VERSION1 = data[0].VERSION;
var WEBSITE1 = data[0].WEBSITE;
var YEAR1 = data[0].YEAR;

				document.getElementById("yr").innerHTML = YEAR1;
				document.getElementById("cmpny").innerHTML = COMPANY1;
				document.getElementById("vername").innerHTML = VERSION_NAME1;
				document.getElementById("ver").innerHTML = VERSION1;
				//document.getElementById("web").innerHTML = WEBSITE1;
				document.getElementById("web").href=WEBSITE1;
				
			});
	var html = '<font style="font-size: 16px"> Threat Summary</font>';
	 document.getElementById("b11").innerHTML = html;
	 });