
function getTypeAction(){ 
var Action =$("#Action").val();  
 
//	switch (Action) {
//		case "Block Account":
//			$("#username").show();
//			break;
//		case "Block Email":
//			$("#email").show();
//			$("#username").hide();
//
//			break;
//		case "Block File":
//			$("#email").hide();
//			$("#username").hide();
//			$("#fle").show();
//			break;
//			
//		case "Block File":
//			$("#email").hide();
//			$("#username").hide();
//			$("#fle").show();
//			break;
//
//
//		default:
//    // code block
//}


if (Action==="Account Enrichment"){
	$("#username").hide();
	$("#email").hide();
	$("#bip").hide();
	$("#url").hide();
	$("#Ademail").hide();
	$("#dfile").hide();
	$("#durl").hide();
	 $("#fle").hide();
	 $("#hfile").hide();
	 $("#efile").hide();
	 $("#acntenc").show();

}



if (Action==="Block Account"){
	$("#username").show();
	$("#email").hide();
	$("#bip").hide();
	$("#url").hide();
	$("#Ademail").hide();
	$("#dfile").hide();
	$("#durl").hide();
	 $("#fle").hide();
	 $("#hfile").hide();
	 $("#efile").hide();

}

if (Action==="Block Email"){
	$("#email").show();
	$("#username").hide();
	$("#bip").hide();
	$("#url").hide();
	$("#Ademail").hide();
	 $("#dfile").hide();
	 $("#durl").hide();
	 $("#fle").hide();
	 $("#hfile").hide();
	 $("#efile").hide();
}

if (Action==="Block File"){
	$("#email").hide();
	$("#username").hide();
	$("#fle").show();
	$("#bip").hide();
	$("#ulr").hide();
	$("#Ademail").hide();
	$("#dfile").hide();
	$("#durl").hide();
	$("#hfile").hide();
	$("#efile").hide();
} 
if (Action==="Block IP"){
	$("#email").hide();
	$("#username").hide();
	$("#fle").hide();
	$("#bip").show();
	$("#ulr").hide();
	$("#Ademail").hide();
	$("#dfile").hide();
	$("#durl").hide();
	$("#hfile").hide();
	$("#efile").hide();
}

if (Action==="Block URL"){
	$("#email").hide();
	$("#username").hide();
	$("#fle").hide();
	$("#bip").hide();
	$("#ulr").hide();
	$("#Ademail").hide();
	$("#dfile").hide();
	$("#durl").hide();
	$("#hfile").hide();
	$("#efile").hide();
} 
 
if (Action==="Convert file hash to corresponding hashes"){
	$("#hfile").show();
	$("#email").hide();
	$("#username").hide();
	$("#fle").hide();
	$("#bip").hide();
	$("#ulr").hide();
	$("#Ademail").hide();
	$("#dfile").hide();
	$("#durl").hide();
	$("#efile").hide();
}

if (Action==="Block URL"){
	$("#ulr").show();
	$("#email").hide();
	$("#username").hide();
	$("#fle").hide();
	$("#bip").hide();
	$("#Ademail").hide();
	$("#dfile").hide();
	$("#durl").hide();
	$("#hfile").hide();
	$("#efile").hide();
}


if (Action==="Detonate File"){
	$("#ulr").hide();
	$("#email").hide();
	$("#username").hide();
	$("#fle").hide();
	$("#bip").hide();
    $("#dfile").show();
    $("#Ademail").hide();
    $("#hfile").hide();
   $("#efile").hide();
	
}



if (Action==="Detonate URL"){
	$("#ulr").hide();
	$("#email").hide();
	$("#username").hide();
	$("#fle").hide();
	$("#bip").hide();
	$("#durl").show();
	$("#Ademail").hide();
	$("#dfile").hide();
	$("#hfile").hide();
	$("#efile").hide();
}


if (Action==="Email Address Enrichment"){
	$("#ulr").hide();
	$("#email").hide();
	$("#username").hide();
	$("#fle").hide();
	$("#bip").hide();
	$("#Ademail").show();
	$("#dfile").hide();
	$("#durl").hide();
	$("#hfile").hide();
	$("#efile").hide();
}


if (Action==="Extract Indicators From File"){
	$("#ulr").hide();
	$("#email").hide();
	$("#username").hide();
	$("#fle").hide();
	$("#bip").hide();
	$("#Ademail").hide();
	$("#dfile").hide();
	$("#durl").hide();
	$("#hfile").hide();
	$("#efile").show();
   }
}


$('#submit-action').click(function() {	
	var values ;
	var Action = $('#Action').val();
	if (Action==="Block Account"){
	
		values = $("#username1").val();
	}
	
	if (Action==="Block Email"){
	
		values = $("#Email").val();
	}
	
	if (Action==="Block File"){
	
		values = $("#file").val();
	}
		
	if (Action==="Block IP"){
	
		values = $("#BlockIp").val();
	}
		
	if (Action==="Block URL"){
	
		values = $("#URL").val();
	}
		
	if (Action==="Detonate File"){
	
		values = $("#dfle").val();
	}
	
	if (Action==="Detonate URL"){
	
		values = $("#Durl").val();
	}
		
	if (Action==="Email Address Enrichment"){
	
		values = $("#Addemail").val();
	}
		
  if (Action==="Extract Indicators From File"){
	
		values = $("#efle").val();
	}
						
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/saveaction";
	
	alert("1st :"+$('#Action').val() +$('#type').val() + values  );
	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				data : "Action=" + $('#Action').val() 
				       + "&type="+ $('#type').val()
					   + "&value="+values ,
			}).done(
			function(data) {
				$('#headerspinner').hide();
				// alert(data)
				if (data === "success") {
					swal({
						background : '#191c24',
						title : "Insert!",
						text : "Record Inserted",
						type : "success",
						width : 300,
						 height: 200,
						 showCancelButton: !0,
						 confirmButtonClass: "btn btn-danger",
						 cancelButtonClass: "btn btn-danger m-l-10",
						confirmButtonClass : "btn btn-success",
					 confirmButtonText: "OK",
					}).then(
							function(data) {
								var l = window.location;
								var base_url = l.protocol + "//" + l.host + "/"
										+ l.pathname.split('/')[1];
								window.location.href = base_url
										+ "/dashboard/Actionable";
						});
				} 
			});			
			});
			
