
window.onload = function() { 
	let admn=1;
	let analyst1=0;
	let user1=0;
	
	//console.log("in onload");
	/*alert("in onload");*/
	$('#admin2').val(admn);
	$('#analyst').val(analyst1);
	$('#user').val(user1);
	$('#Maxeps1').hide();
	$('#Dailystrge1').hide();
}
function Licensetype() {
	
	//console.log("in Licensetype");
/*	alert("in Licensetype");*/
	
	var c = $('#type').val();

	if(c=="eps"){
		$('#Maxeps1').show();
		$('#Dailystrge1').hide();
	}
	else{
		$('#Dailystrge1').show();
		$('#Maxeps1').hide();
	}

}

$("#submit-user").click(function() {

	var cou;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Tenant/insert";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		data : "Name=" + $('#name').val() + "&ID="
		+ $('#id').val() + "&Amin="
		+ $('#admin2').val() + "&Analyst="
		+ $('#analyst').val()+"&User="+ $('#user').val()+"&License_Type="+ $('#type').val()+ "&Max_EPS="
		+ $('#Maxeps').val()+ "&Daily_Storage="+ $('#Dailystrge').val(),
	}).done(
			function(rdta) {
				/*alert(rdta);*/
			//	console.log("Data Inserted:" + rdta);
				if (rdta === 'success') {
					swal({
						title : "Success!",
						text : "Inserted Successfully !",
						type : "success",
						width : 300,
						showCancelButton : !0,
						confirmButtonClass : "btn btn-danger",
						cancelButtonClass : "btn btn-danger m-l-10",
						confirmButtonText : "OK",
						preConfirm : function() {
							var l = window.location;
							var base_url = l.protocol + "//" + l.host + "/"
									+ l.pathname.split('/')[1];
							window.location.href = base_url
									+ "/Tenant/CreateTenant1";
						}

					})
				} else {
					swal({
						title : "Fail!",
						text : "Insert Fail !",
						type : "error",
						width : 300,
						showCancelButton : !0,
						confirmButtonClass : "btn btn-danger",
						cancelButtonClass : "btn btn-danger m-l-10",
						confirmButtonText : "OK",

					})
				}

			});

	

})


	
	
	
	

