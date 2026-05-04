window.onload = function() {
	
	

	$("#Backup_Type").multiselect({
		buttonWidth : '100%',
		includeSelectAllOption : true,
		enableFiltering : false,
		enableHTML : true,

	});

}

function retentionperiodOnchange() {

	var dataRetP = $('#dataRetP').val();

	if (dataRetP == "") {

		$('#ingressrate').text(1);
		$('#storagecapacity').text(1 * 30);
		$('#ingressrate2').text("M events perday");

	} else if (parseInt(dataRetP) > 276) {

		$('#ingressrate').text("exceeded 276 days limit");
		$('#ingressrate2').text(" ");
		$('#storagecapacity').text(" ");

	} else {

		$('#ingressrate').text(dataRetP);
		$('#storagecapacity').text(dataRetP * 30);
		$('#ingressrate2').text("M events perday");

	}

}