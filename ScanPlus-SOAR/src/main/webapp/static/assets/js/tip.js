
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
	
	//console.log("in Tip");
	/*alert("in Tip");*/
	
	var c = $('#type').val();

	if(c=="virustotal"){
		$('#UserName1').show();
		$('#Password1').show();
		$('#APIKey').show();
		$('#UserName2').hide();
		$('#Password2').hide();
		$('#AuthKey').hide();
	}
	else{
		$('#UserName1').hide();
		$('#Password1').hide();
		$('#APIKey').hide();
		$('#UserName2').show();
		$('#Password2').show();
		$('#AuthKey').show();
		
	}

}

	  $(check1).click(function() {
	    if ($('#check1').is(':checked')) {
	    	$('#TIPServer').show();
	    	
	    }
	    else{
	    	$('#TIPServer').hide();
		}
	  });
	

	
	
	
	

