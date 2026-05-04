
var countActive = $('#count').val();

$('#submitplybookworkflow').click(function() {

	if (reportCheck()) {
		submitplaybookWorkflow();
	}

}).show();


window.onload = function() {

	fetchTotalRulesCount(); // Call it when the page loads

	$('#createplaybookmodal').on('hidden.bs.modal', function() {
		$(this).find('input[type="text"], input[type="date"], select').val('');
	});

	//	alert("load")
	const params = new URLSearchParams(window.location.search);
	const count = params.get('count');
	//
	if (count === countActive) {
		//
		document.getElementById('divid2').style.display = 'block'; // Show the div
		//
		document.getElementById('divid1').style.display = 'none'; // Hide the other div
		//
		dataPass(countActive);
	} else {
		// If count does not match, hide 'divid2' and show 'divid1'
		document.getElementById('divid2').style.display = 'none'; // Hide the div
		document.getElementById('divid1').style.display = 'block'; // Show the other div

		// Call the getPlaybookWorkFlow function
		getPlaybookWorkFlow("all");
	}
	playbookRunningResponseCount();
};




function CheckSlider(checkbox, playbookId, username) {
	//	alert("playbookId" + playbookId + "checkbox" + checkbox + "username " + username)
	var status;
	var icon = document.getElementById('statusIcon');
	if (checkbox.checked) {
		status = "enable";
		icon.className = 'fas fa-check';
		icon.style.float = 'left';
		icon.style.marginLeft = '9px';
		icon.style.marginTop = '11px';
		swal({
			background: '#191c24',
			title: "Successfully Enabled Playbook",
			//			text: "Playbook Enabled",
			type: "success",
			width: 250,
			showCancelButton: false,
			confirmButtonClass: "btn btn-success",
			cancelButtonClass: "btn btn-danger m-l-10",

			preConfirm: function() {
				var l = window.location;
				var base_url = l.protocol + "//" + l.host + "/"
					+ l.pathname.split('/')[1];
				window.location.href = base_url + "/Playbook/CreatePlaybookWorkFlow"
			}
		})
	} else {
		status = "disable";
		icon.className = 'fas fa-times';
		icon.style.float = 'right';
		icon.style.marginRight = '9px';
		icon.style.marginTop = '11px';
		swal({
			background: '#191c24',
			title: "Successfully Disabled Playbook",
			//			text: "Playbook Disabled",
			type: "success",
			width: 300,
			showCancelButton: false,
			confirmButtonClass: "btn btn-success",
			cancelButtonClass: "btn btn-danger m-l-10",

			preConfirm: function() {
				var l = window.location;
				var base_url = l.protocol + "//" + l.host + "/"
					+ l.pathname.split('/')[1];
				window.location.href = base_url
					+ "/Playbook/CreatePlaybookWorkFlow"
			}
		})
	}

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getPlaybookAutomationStatusChaange";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		data: 'status=' + status + '&playbookId=' + playbookId + '&userName=' + username

	}).done(function(data) {
		//		alert("getPlaybookAutomationStatusChaange" + data)
		// window.location.reload();
	});

}


function dataPass(countActive) {
	// alert("countActive"+countActive)
	// alert("sucess")
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/dataPass";

	$.ajax({
		type: 'POST',
		url: serviceUrl,

		dataType: 'json',
		data: { countActive: countActive } // Fix: Properly send data as an object
	})
		.done(
			function(data) {

				//				alert("dataPass" + JSON.stringify(data))

				$('#headerspinner7').hide();

				var table = $('#viewUserList1')
					.DataTable({
						lengthChange: false,
						pageLength: 10,
						data: data,
						searching: true,
						scrollCollapse: true,
						scrollX: true, // Enable horizontal scrolling
						dom: 'Blfrtip',
						columns: [
							{ "data": "Name", "title": "PLAYBOOK NAME" },
							{ "data": "Description", "title": "DESCRIPTION" },
							{ "data": "Type", "title": "TYPE" },
							{ "data": "Date", "title": "DATE" },
							{ "data": "Action", "title": "ACTION" },
							{ "data": "PlaybookUser", "title": "CREATED BY" },
							{ "data": "Status", "title": "STATUS" }
						],
						orderable: false,
						order: [[0, "asc"]],
						fixedColumns: true,
						buttons: [
							{ extend: 'copy', title: 'Playbook Report', exportOptions: { columns: ':visible', search: 'applied', order: 'applied' } },
							{ extend: 'print', title: 'Playbook Report', exportOptions: { columns: ':visible', search: 'applied', order: 'applied' } },
							{ extend: 'excel', title: 'Playbook Report', exportOptions: { columns: ':visible', search: 'applied', order: 'applied' } },
							{ extend: 'csv', title: 'Playbook Report', exportOptions: { columns: ':visible', order: 'applied' } },
							{
								text: 'JSON',
								className: 'btn btn-primary m-t-10',
								action: function(e, dt, button, config) {
									var data = dt.buttons.exportData();
									$.fn.dataTable.fileSave(new Blob([JSON.stringify(data)]), 'Playbook Report.json');
								}
							},
							{
								text: 'RAW',
								className: 'btn btn-primary m-t-10',
								action: function(e, dt, button, config) {
									var data = dt.buttons.exportData();
									$.fn.dataTable.fileSave(new Blob([JSON.stringify(data)]), 'Playbook Report.txt');
								}
							},
							{
								extend: 'pdfHtml5',
								className: 'btn btn-primary m-t-10',
								filename: 'Playbook Report',
								orientation: 'landscape',
								pageSize: 'A4',
								customize: function(doc) {
									var objLayout = {};
									objLayout['hLineWidth'] = function(i) { return 0.5; };
									objLayout['vLineWidth'] = function(i) { return 0.5; };
									objLayout['hLineColor'] = function(i) { return '#aaa'; };
									objLayout['vLineColor'] = function(i) { return '#aaa'; };
									objLayout['paddingLeft'] = function(i) { return 4; };
									objLayout['paddingRight'] = function(i) { return 4; };
									doc.content[0].layout = objLayout;
								},
								exportOptions: {
									search: 'applied',
									order: 'applied'
								}
							},
							{ extend: 'colvis' }
						],
						select: true
					});

				table.buttons().container().appendTo('#viewUserList_wrapper .col-sm-6:eq(0)');
			});
}




function getPlaybookWorkFlow(counts) {
	//	alert("get")
	//	var counts ="all";	
	// alert("sucess")
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/viewPlaybookWorkflowList";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		// processData: false,
		// async : true,
		dataType: 'json',
		data: 'count=' + counts
	})
		.done(
			function(data) {
				//				alert("viewPlaybookWorkflowList" + JSON.stringify(data))
				$('#headerspinner6').hide();

				//			var table1 = $('#viewUserList').DataTable();
				//			table1.destroy();
				if ($.fn.DataTable.isDataTable('#viewUserList')) {
					$('#viewUserList').DataTable().clear().destroy();
				}

				var table = $('#viewUserList')
					.DataTable({
						lengthChange: false,
						pageLength: 10,
						data: data,
						searching: true,
						scrollCollapse: true,
						scrollX: true, // Enable horizontal scrolling
						dom: 'Blfrtip',
						columns: [
							{ "data": "Name", "title": "PLAYBOOK NAME" },
							{ "data": "Description", "title": "DESCRIPTION" },
							{ "data": "Type", "title": "TYPE" },
							{ "data": "Date", "title": "DATE" },
							{ "data": "Action", "title": "ACTION" },
							{ "data": "PlaybookUser", "title": "CREATED BY" },
							{ "data": "Status", "title": "STATUS" }
						],
						orderable: false,
						order: [[0, "asc"]],
						fixedColumns: true,
						buttons: [
							{ extend: 'copy', title: 'Playbook Report', exportOptions: { columns: ':visible', search: 'applied', order: 'applied' } },
							{ extend: 'print', title: 'Playbook Report', exportOptions: { columns: ':visible', search: 'applied', order: 'applied' } },
							{ extend: 'excel', title: 'Playbook Report', exportOptions: { columns: ':visible', search: 'applied', order: 'applied' } },
							{ extend: 'csv', title: 'Playbook Report', exportOptions: { columns: ':visible', order: 'applied' } },
							{
								text: 'JSON',
								className: 'btn btn-primary m-t-10',
								action: function(e, dt, button, config) {
									var data = dt.buttons.exportData();
									$.fn.dataTable.fileSave(new Blob([JSON.stringify(data)]), 'Playbook Report.json');
								}
							},
							{
								text: 'RAW',
								className: 'btn btn-primary m-t-10',
								action: function(e, dt, button, config) {
									var data = dt.buttons.exportData();
									$.fn.dataTable.fileSave(new Blob([JSON.stringify(data)]), 'Playbook Report.txt');
								}
							},
							{
								extend: 'pdfHtml5',
								className: 'btn btn-primary m-t-10',
								filename: 'Playbook Report',
								orientation: 'landscape',
								pageSize: 'A4',
								customize: function(doc) {
									var objLayout = {};
									objLayout['hLineWidth'] = function(i) { return 0.5; };
									objLayout['vLineWidth'] = function(i) { return 0.5; };
									objLayout['hLineColor'] = function(i) { return '#aaa'; };
									objLayout['vLineColor'] = function(i) { return '#aaa'; };
									objLayout['paddingLeft'] = function(i) { return 4; };
									objLayout['paddingRight'] = function(i) { return 4; };
									doc.content[0].layout = objLayout;
								},
								exportOptions: {
									search: 'applied',
									order: 'applied'
								}
							},
							{ extend: 'colvis' }
						],
						select: true
					});

				table.buttons().container().appendTo('#viewUserList_wrapper .col-sm-6:eq(0)');
			});
}

function CreatePlaybook() {
	$('#createplaybookmodal').modal('show');
	// getPlaybookUser();
}

function submitplaybookWorkflow() {
	//	alert("success")
	var legendDestination;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/savePlaybookWorkflow";

	$
		.ajax({
			type: 'POST',
			url: serviceUrl,
			data: "playbookName=" + $('#name').val() + "&description="
				+ $('#description').val() + "&type="
				+ $('#typePlaybook').val() + "&tag="
				+ $('#tags').val() + "&playbookStatus="
				+ "disable" + "&playbookUser="
				+ $('#User').val()
		}).done(
			function(data) {
				//		alert("CREATE_new_data_inserted" + data)
				swal({
					background: '#191c24',
					title: "Successfully!",
					text: "Successfully Playbook Created!",
					type: "success",
					width: 300,
					showCancelButton: false,
					confirmButtonClass: "btn btn-success",
					cancelButtonClass: "btn btn-danger m-l-10",

					preConfirm: function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
							+ l.pathname.split('/')[1];
						window.location.href = base_url
							+ "/Playbook/CreatePlaybookWorkFlow"

					}


				})

			});
}


function DeletePlaybookWorkFlow(id) {
	// alert(id);
	swal({
		background: '#191c24',
		title: "Are you sure?",
		text: "You want to Delete this Task?",
		type: "warning",
		width: 350,
		height: 200,
		showCancelButton: !0,
		confirmButtonClass: "sweet-warning",
		cancelButtonClass: "sweet-cancel",
		confirmButtonText: "Yes",

		// className:'sweet-warning'
	}).then(
		function(result) {
			// alert(result)
			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
			var serviceUrl = base_url + "/Playbook/deletePlaybookWorkFlow";
			// var serviceUrl = "deleteAppUser";
			$.ajax({
				type: 'POST',
				url: serviceUrl,
				data: "id=" + id
			}).done(
				function(data) {
					// alert(data);
					if (data === "SUCCESS") {

						swal({
							background: '#191c24',
							title: "Successfully!",
							text: "Record Delete",
							type: "success",
							width: 300,
							height: 200,
							// showCancelButton: false,
							// confirmButtonClass: "btn btn-danger",
							// cancelButtonClass: "btn btn-danger
							// m-l-10",
							// confirmButtonText: "OK",
							buttons: false,
							allowOutsideClick: false,
							preConfirm: function() {

								var l = window.location;
								var base_url = l.protocol + "//"
									+ l.host + "/"
									+ l.pathname.split('/')[1];
								window.location.href = base_url
									+ "/Playbook/CreatePlaybookWorkFlow";
							}
						});
					} else {

						swal({
							background: '#191c24',
							title: "Error!",
							text: "Somthing Went Wrong",
							type: "FAIL",
							width: 300,
							height: 200,
							// closeOnCancel: false,
							// showCancelButton: false,
							// confirmButtonClass: "btn btn-danger",
							// cancelButtonClass: "btn btn-danger
							// m-l-10",
							// confirmButtonText: "OK",
							buttons: false,
							allowOutsideClick: false,
							// }).then(
							// function(data) {
							preConfirm: function() {
								var l = window.location;
								var base_url = l.protocol + "//"
									+ l.host + "/"
									+ l.pathname.split('/')[1];
								window.location.href = base_url
									+ "/Playbook/CreatePlaybookWorkFlow";
							}
						});
					}
				});
		}, function(dismiss) {
			// dismiss can be "cancel" | "close" | "outside"
			location.reload();
		});
}

$(document).ready(function() {
	$('#datepicker').datepicker({
		format: 'dd-mm-yyyy',
		autoclose: true
	});
});

function reportCheck() {
	// alert("reportCheck()....")
	indexError = 0;

	var fname = $("#name").val();
	if ($('#name').val().trim() === '') {
		callToolTipAddUser('name', 'show');
		if (indexError == 0) {
		}
		indexError = indexError + 1;
	}
	if ($('#typePlaybook').val().trim() === '') {
		callToolTipAddUser('typePlaybook', 'show');
		if (indexError == 0) {
		}
		indexError = indexError + 1;
	}

	if ($('#description').val().trim() === '') {
		callToolTipAddUser('description', 'show');
		if (indexError == 0) {
		}
		indexError = indexError + 1;
	}

	if ($('#tags').val().trim() === '') {
		callToolTipAddUser('tags', 'show');
		if (indexError == 0) {
		}
		indexError = indexError + 1;
	}

	if (indexError > 0) {
		return false;

	} else {
		return true;
	}
}

// ------call tool tip------------------------

var callToolTipAddUser = function(fieldName, status) {
	if (fieldName == "name") {
		var errorMessage = "<span>Please Enter Playbook Name</span>";
	}
	if (fieldName == "typePlaybook") {
		var errorMessage = "<span>Please Select Playbook Type</span>";
	}
	if (fieldName == "description") {
		var errorMessage = "<span>Please Enter Description</span>";
	}
	if (fieldName == "tags") {
		var errorMessage = "<span>Please Enter Tags</span>";
	}

	$("#" + fieldName).tooltip({
		trigger: 'manual',
		placement: 'top',
		title: errorMessage,
		animation: true,
		delay: 1000,
		html: true
	});

	if (status == "show") {

		$("#" + fieldName).tooltip('show');

	} else {
		$("#" + fieldName).tooltip('hide');
	}
}

$('#name').on('focusout', function() {
	if ($('#name').val().trim() == "") {
		callToolTipAddUser('name', 'show');
	} else {
		callToolTipAddUser('name', 'hide');
	}
});

$('#typePlaybook').on('focusout', function() {
	if ($('#typePlaybook').val().trim() == "") {
		callToolTipAddUser('typePlaybook', 'show');
	} else {
		callToolTipAddUser('typePlaybook', 'hide');
	}
});

$('#description').on('focusout', function() {
	if ($('#description').val().trim() == "") {
		callToolTipAddUser('description', 'show');
	} else {
		callToolTipAddUser('description', 'hide');
	}
});

$('#tags').on('focusout', function() {
	if ($('#tags').val().trim() == "") {
		callToolTipAddUser('tags', 'show');
	} else {
		callToolTipAddUser('tags', 'hide');
	}
});

function playbookRunningResponseCount() {
	// alert("getPlaybookRunning")
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceurl = base_url + '/Playbook/getPlaybookResponseCount';

	$
		.ajax({
			type: 'GET',
			url: serviceurl,
			dataType: 'json',
			success: function(list) {
				//				alert("enableCountSpan" + JSON.stringify(list));
				document.getElementById('enableCountSpan').textContent = list[0].enable;
				// document
				// .getElementById('StatusCountSpan').textContent = list[0].Status;
				document.getElementById('disableCountSpan').textContent = list[0].disable;

				document.getElementById('playbookCountSpan').textContent = list[0].playbook;

			}
		})
}

function fetchTotalRulesCount() {
	//	alert("fetchTotalRulesCount")
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceurl = base_url + '/Playbook/fetchTotalRulesCount';

	$
		.ajax({
			type: 'GET',
			url: serviceurl,
			dataType: 'json',
			success: function(response) {

				//				alert("resssssssssss " + response)
				if (response && response.total_rules !== undefined) {
					$('#total_rules').text(response.total_rules);
				}
			}, error: function(err) {
				console.error("Error fetching total rule count:", err);
			}
		});
}

function PlaybookActiveCount(value) {

	//	alert("value:::" + value)

	window.location.href = '/ScanPlus-SOAR/Playbook/CreatePlaybookWorkFlow?count=' + value;

}

function PlaybookAllCount(value) {

	//	alert("PlaybookAllCountvalue:::" + value)

	window.location.href = '/ScanPlus-SOAR/Playbook/CreatePlaybookWorkFlow?count=' + value;

}


// function getPlaybookUser() {
//
// // alert("hiii")
// let l = window.location;
// let base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
// let serviceUrl = base_url + "/Playbook/getPlaybookUsers";
// $
// .ajax({
// type : 'POST',
// url : serviceUrl,
// success : function(data1) {
// // alert(data1);
// data = data1;
// var html = "Please Select";
// html = " <select class='form-control' id='playbookName' name='playbookName'
// multiple='multiple'>";
// html += data + "</select>"
//
// $('#User').html(html);
//
// }
// });
//
// }









