window.onload = function() {

	$('#hideshow_forward_div').hide();

}
///////////////////////
var array=[];
function forwarderselect() {

	var selectval = $('#Forwarder').val();

	if (selectval === "Syslog") {

		$('#hideshow_forward_div').show();

	}
	else if(selectval === "Api"){
		
		$('#hideshow_forward_div').show();
		
	}
	else if(selectval === "FTP"){
		
		$('#hideshow_forward_div').show();
		
	}
	 else {

		$('#hideshow_forward_div').hide();
	}

}
////////////////////////////////////
$("#submit-user")
	.click(
		function() {
			
				array.push([$("#Forwarder").val(),$("#server_ip").val(),$("#Protocol").val(),$("#Port").val()]);
					$('#devicedetails_table').DataTable().destroy();
			var a = $("#devicedetails_table").DataTable(
				{
					retrieve : true,
							 dom: 'Blfrtip',
							scrollX : true,
							data : array,
				})



		})

