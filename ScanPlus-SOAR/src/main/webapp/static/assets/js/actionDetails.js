$(function() {
	// //alert('ok')
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/eventactiondatailslist";
	// serviceUrl = "getEventData11";
	// //alert(serviceUrl)
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
	// data : "ip=" + "all"
	}).done(function(data) {
		// //alert(data)
		var a = $("#EventAllActionDetails").DataTable({

			"paging" : false,
			"ordering" : false,
			"info" : false,
			"searching" : false,
			data : data,

		});
		// a.buttons().container().appendTo("#dataTable1_wrapper
		// .col-md-6:eq(0)")
	});
});
function eventactionDetails12(username) {

	$("#acidhidden").val(username);
	// //alert($("#acidhidden").val(username))
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/getactiondetails";
	// serviceUrl = "getEventData11";
	// //alert(serviceUrl)
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "action_id=" + $('#acidhidden').val()
	}).done(
			function(data) {
				// //alert(data)
				// var Date11 = data[0]['Date1'];
				// var ip11 = data[0]['ip1'];
				// //alert(ip11)
				document.getElementById('Date1').innerHTML = $
						.trim(data[0]['Date1']);
				document.getElementById('ip_address1').innerHTML = $
						.trim(data[0]['ip1']);
				document.getElementById('event_param').innerHTML = $
						.trim(data[0]['param1']);
				document.getElementById('event_srip').innerHTML = $
						.trim(data[0]['source_ip1']);
				document.getElementById('event_srport').innerHTML = $
						.trim(data[0]['source_port1']);
				document.getElementById('event_threat').innerHTML = $
						.trim(data[0]['threat1']);
				document.getElementById('event_value').innerHTML = $
						.trim(data[0]['value1']);
				document.getElementById('event_msg').innerHTML = $
						.trim(data[0]['msg1']);
				document.getElementById('takenaction').innerHTML = $
						.trim(data[0]['action1']);
				if (data[0]['action1'] === 'Block Source IP') {
					// //alert('if')
					$('#srport1').hide();
					$('#srip1').show();
				} else if (data[0]['action1'] === 'Block Source Port') {
					// //alert('else')
					$('#srip1').hide();
					$('#srport1').show();
				} else if (data[0]['action1'] === 'Block User'
						|| data[0]['action1'] === 'Delete User'
						|| data[0]['action1'] === 'Block USB'
						|| data[0]['action1'] === 'Allow USB') {
					$('#srip1').hide();
					$('#srport1').hide();
					// $('#srport1').show();
				} else if (data[0]['action1'] === 'Block Process') {
					$('#srip1').hide();
					$('#srport1').hide();
					// $('#srport1').show();
				}
			});

	$("#modelview").modal("show");

}

function DiscardAction(actionID, ipAddress, count) {
	$("#" + count).show();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/discardAction";
	// serviceUrl = "getEventData11";
	// //alert(serviceUrl)
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		data : "action_id=" + actionID + "&ip=" + ipAddress
	}).done(
			function(data) {
				$("#" + count).hide();
				if (data === "clientfail") {
					swal({
						title : "Fail!",
						text : "Something Went Wrong !",
						type : "error",
						width : 300,
						showCancelButton : false,
						confirmButtonClass : "btn btn-danger",
						cancelButtonClass : "btn btn-danger m-l-10",
						confirmButtonText : "OK",
						// buttons : false,
						allowOutsideClick : false,
						preConfirm : function() {
							location.reload();
						}
					});
					// swal({
					// title : "Fail!",
					// text : "Client is not communicating",
					// type : "warning",
					// width : 300,
					// showCancelButton : !0,
					// confirmButtonClass : "btn btn-success",
					// cancelButtonClass : "btn btn-danger m-l-10",
					// preConfirm : function() {
					// var l = window.location;
					// var base_url = l.protocol + "//" + l.host + "/"
					// + l.pathname.split('/')[1];
					// window.location.href = base_url
					// + "/dashboard/newdashboard"
					// }
					// })
				} else if (data === "success") {
					swal({
						title : "Success!",
						text : "Policy Applied",
						type : "success",
						width : 300,
						showCancelButton : !0,
						confirmButtonClass : "btn btn-success",
						cancelButtonClass : "btn btn-danger m-l-10",
						preConfirm : function() {
							var l = window.location;
							var base_url = l.protocol + "//" + l.host + "/"
									+ l.pathname.split('/')[1];
							window.location.href = base_url
									+ "/dashboard/newdashboard"

						}
					})
				}

			});
}