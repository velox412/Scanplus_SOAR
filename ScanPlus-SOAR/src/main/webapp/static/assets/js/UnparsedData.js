

window.onload = function() {
	
	ShowUnparserList();
	
}

$(function() {
	
	
});





function ShowUnparserList(){
	
	
	
	$('#headerspinner').show();
	$('#headerspinner1').show();
	

	// alert('ok')
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/"
			+ l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/ShowUnparserList";
	
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
	
	}).done(function(data) {
		
		
		let length = data.length;
		$('#Unparsedmessgespan').text(length);
		$('#headerspinner1').hide();
		
		var a = $("#UnparserDetails").DataTable({
			
			"order" : [ [ 1, "desc" ] ],
			lengthChange : !1,
			pageLength : 25,
			lengthChange : false,
			lengthMenu : [ [ 10, 50, 100, -1 ],
					[ 10, 50, 100, "All" ] ],
			retrieve : true,
			data : data,
			language : {

				search : 'Search:',

			},
			scrollX : true,
			
			dom : 'Bfrtip',
			

		});
		
		$('#headerspinner').hide();
		
	});

	
	
	
}





function create_parser(i){
	
	

	
	
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/"
			+ l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/ShowEditUnparserinfo";
	
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "i=" + i,
	
	}).done(function(data) {
		
		
		var Insertion_time = data[0].Insertion_time;
		var Message = data[0].Message;
		var Log_Source_Ip = data[0].Log_Source_Ip;
		
	
	
		
		window.location.href = "/SecureIT-SIEM/admin/CustomParser?name="+ Message +"";
		
	
	});
	
	

	

	
	
	
	
	
}