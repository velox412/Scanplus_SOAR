let count = 0;
var finalfilter1 = "";

window.onload = function() {

	count = 0;

}

var array=[];
function APIselect() {

	var selectval = $('#Forwarder').val();

	if (selectval === "Syslog") {

		$('#hideshow_forward_div').show();

	} else {

		$('#hideshow_forward_div').hide();
	}

}

function funcForProduct(type)
{
	if(type==='TIP')	
	{
			$('#apiProduct').val("Fortinet");
	}
	if(type==='Web APIs')	
	{
			$('#apiProduct').val("MuleSoft");
	}
	if(type==='Service APIs')	
	{
			$('#apiProduct').val("Anypoint");
	}
	if(type==='Database APIs')	
	{
			$('#apiProduct').val("Apigee");
	}

}


$("#addFields2")
		.click(
				function() {

					count = count + 1;

					var html1;

					html1 = '<div class="row">';
					html1 += '<div class="col-md-6">';
					html1 += '<div>';
					html1 += '<input type="text" id="key' + count
							+ '" name="key' + count
							+ '" class="form-control" placeholder="Enter Key">';
					html1 += '</div>';
					html1 += '</div>';
					html1 += '<div class="col-md-6">';
//					html1 += '<label for="key_data">Value</label>'
				    html1 += '<input type="text" id="key_Value" name="key_data" class="form-control" placeholder="Enter Value">'
				    html1 +='<br><br>';
//				    <br><br>';
					html1 += '</div></div>';

					finalfilter1 += html1;
					document.getElementById("addfields_div").innerHTML = finalfilter1;
				})

//$("#apisubmit").click(function() {
//
//	var output = [];
//	var tmp;
//
//	var key = $('#key_data').val();
//	var value = $('#value_data').val();
//	//console.log("key Data :::  " + key);
//	//console.log("value Data :::  " + value);
//	tmp = {
//		"key" : key,
//		"value" : value
//	};
//	output.push(tmp);
//
//	for (let i = 1; i <= count; i++) {
//
//		var key = $('#key' + i).val();
//		var value = $('#value' + i).val();
//
//		tmp = {
//			"key" : key,
//			"value" : value
//		};
//		output.push(tmp);
//
//	//	console.log("key Data :::  " + key);
//	//	console.log("value Data :::  " + value);
//
//	}
//
//	//console.log("jssoooonnnn  :::  " + output);
//	
//	
//	
//	var cou;
//	var l = window.location;
//	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//	var serviceUrl = base_url + "/API/insert";
//
//	$.ajax({
//		type : 'POST',
//		url : serviceUrl,
//		data : "Name=" + $('#actionName').val() + "&url="
//		+ $('#remoteurl').val() + "&type="
//		+ $('#remotemethod1').val() + "&description="
//		+ $('#description').val()+"&valkeyJsson="+output+"&count="+count,
//	}).done(
//			function(data) {
//				//alert(data);
//				
//				if (data=="success"){
//				DAtA_entry();
//				}
//			})
//	
//
//})

function DAtA_entry(){
	var output = [];
	var tmp;

	var key = $('#key_data').val();
	var value = $('#value_data').val();
	tmp = {
		"key" : key,
		"value" : value
	};
	output.push(tmp);

	for (let i = 1; i <= count; i++) {

		var key = $('#key' + i).val();
		var value = $('#value' + i).val();

		tmp = {
			"key" : key,
			"value" : value
		};
		output.push(tmp);

		//console.log("key Data :::  " + key);
		//console.log("value Data :::  " + value);

	}
	
    var myJSON = JSON.stringify(output);
	//console.log("jssoooonnnn  :::  " + myJSON);
	
	var cou;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/API/insertdata2";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		data : "Name=" + $('#actionName').val() + "&url="
		+ $('#remoteurl').val() + "&type="
		+ $('#remotemethod1').val() + "&description="
		+ $('#description').val()+"&valkeyJsson="+myJSON+"&count="+count,
	})
	
}

$("#apisubmit").click(
		function() {
			alert("dghggggggggggg")
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/reqAddApiIntegretion";	
	
	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				data : "activityname=" + $('#activityname').val()
				        + "&URL="+ $('#URL').val() 
						+ "&urltype="+ $('#urltype').val() ,
//			dataTyp,
			success:function(data) {
				 alert(data)	
				 $("#detailssss").html(data)
				$('#headerspinner').hide();
				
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
								window.location.href = base_url + "/admin/adminapiinteg";
				  });
				}  
			}

			})
			
			});
			
			
//
//var array = [];
//$("#apisubmit")
//	.click(
//		function() {
//			
//				array.push([$("#apiType").val(),$("#apiProduct").val(),$("#actionname").val(),$("#remoteurl").val(),$("#userkey").val(),$("#userpas").val(), $("#key_data").val(), $("#value_data").val(),$("#description").val()]);
//					$('#devicedetails_table').DataTable().destroy();
//			var a = $("#devicedetails_table").DataTable(
//				{
//					retrieve : true,
//							 dom: 'Blfrtip',
//							scrollX : true,
//							data : array,
//							columnDefs: [ { "defaultContent": "dff", "targets": "_all" } ]
//				}
//					
//				
//				)
//
//					
//
//		})
//
//
//