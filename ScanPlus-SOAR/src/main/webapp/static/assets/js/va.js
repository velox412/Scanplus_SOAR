window.onload = function() {

	$('#UserName1').hide();
	$('#Password1').hide();
	$('#APIKey').hide();
	$('#UserName2').hide();
	$('#Password2').hide();
	$('#AuthKey').hide();
	$('#TIPServer').hide();
}

function Tip() {

	var c = $('#type').val();

	if (c == "Qualys") {

		$('#qualysdiv').show();
		$('#nessasdiv').hide();
		$('#rapid7').hide();
	} else if (c == "Rapid 7") {

		$('#rapid7').show();
		$('#nessasdiv').hide();
		$('#qualysdiv').hide();

	} else if (c == "-1") {
		$('#nessasdiv').hide();
		$('#qualysdiv').hide();
		$('#rapid7').hide();
	} else if (c == "Nessus") {
		$('#nessasdiv').show();
		$('#qualysdiv').hide();
		$('#rapid7').hide();
	}

}

$(check1).click(function() {
	if ($('#check1').is(':checked')) {
		$('#TIPServer').show();

	} else {
		$('#TIPServer').hide();
	}
});
