function submit12() {

	//alert("in submit");
	var p = "payal";

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/MDM/readfile";
	//alert(" " + serviceUrl);

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
	// data : "ip=" + "all"
	}).done(function(data) {
	//	alert(data)
		console.log("html raw data: " + data);
		 //document.getElementById('output').textContent = data;//contains tag
	    document.getElementById("output").innerHTML = data;
		// document.getElementById('output').innerHTML =
		// marked.parse(data[0]);
		
	/*	var converter = new showdown.Converter();
		var md = data;
		var html = converter.makeHtml(md);
		console.log("new convertor :"+html);*/

	});

}
function submit13(){
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/MDM/jsonmdm";
	//alert(" " + serviceUrl);

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
	// data : "ip=" + "all"
	})
}


