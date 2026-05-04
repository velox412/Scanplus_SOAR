
//alert("inside js ");
var ip;
var formDataArray = [];
var storedNodeName;
var save;
var lenghtofact = 0;
var clear = 0;
var global_sr_no;

var idValue = $('#id1').val();
//alert("idValue " + idValue);


$('#createAction').click(function() {

	createPlayboolNode();

}).show();


$("#btn btn-nodeupadte").click(function() {

	updateNodeData();

}).show();


$('#submitactionActivity').click(function() {

	//	alert("inside submit ")

	if (reportActionActivity()) {
		actionActivitySubmit();
	}


}).show();

var drawflowid = 1;

window.onload = function() {
	getfeilds();

	getActionList();

	//	$('#ActionActivity').select2({
	//		placeholder: 'Select or type action...',
	//		tags: true,
	//		allowClear: true,
	//		selectOnClose: true
	//	});



	$(document).ready(function() {
		$('#dropdownHeader').click(function() {
			$('.dropdown-content').toggle();
		});

		$('.dropdown-content div').click(function() {
			let selectedValue = $(this).data('value');
			$('#dropdownHeader').text(selectedValue);
			$('#ActionActivity').val(selectedValue); // Store the value here
			$('.dropdown-content').hide();
		});

		$('#customActionInput').on('input', function() {
			let customValue = $(this).val();
			$('#dropdownHeader').text(customValue);
			$('#ActionActivity').val(customValue); // Store custom input here
		});

		$(document).click(function(e) {
			if (!$(e.target).closest('.custom-dropdown').length) {
				$('.dropdown-content').hide();
			}
		});

		$('#customActionInput').click(function(e) {
			e.stopPropagation();
		});
	});


	//	$('#ActionActivity').select2({
	//		//		theme: 'bootstrap4', // Remove or change if not using Bootstrap 4
	//		tags: true,
	//		placeholder: "Select an ActionActivity or Enter New",
	//		allowClear: true
	//	});





	// displayPlaybookComponent(drawflowid);
	// displayPlaybookDatabase(drawflowid)
	// getAlertListing();
	// showActionModalContent();
	// getPlaybookNodeSRNO();
	// testplatbookmodal(idValue);


	initializeDrawflow();
	getDataPlaybook(idValue);
	const savedState = localStorage.getItem('drawflowState');
	if (savedState) {
		const restoredState = JSON.parse(savedState);
		editor.import(restoredState);
	}

}


$('.dropdown-toggle').on('click', function(e) {
	var $dropdownMenu = $(this).next('.dropdown-menu');
	if ($dropdownMenu.hasClass('show')) {
		$dropdownMenu.removeClass('show');
	} else {
		$('.dropdown-menu').removeClass('show'); // Hide any open dropdowns
		$dropdownMenu.addClass('show');
	}
});


function openModal123() {

	// alert("Model1 " + $("#id1").val());
	$('#updatenode').modal("show");

	var selectedId = $("#id1").val();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getPlayBookId";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		data: { selectedId: selectedId },
		success: function(data) {
			alert("Data: Playbook ID " + data);

			var html = "<option value=''>-- Please Select --</option>";
			for (var i = 0; i < data.length; i++) {
				var value = data[i];
				html += '<option value="' + value + '">' + value + '</option>';
			}

			$("#Updateplaybookid").html(html); // Update the select element
			// $("#Updateplaybookid").val(selectedValue); // Set the selected value
		},
		error: function(xhr, status, error) {
			console.error("AJAX request failed: ", status, error);
		}
	});



	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getIntegrationplaybook";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',

		success: function(data) {

			var html = "<option value=''>-- Please Select --</option>";
			for (var i = 0; i < data[1].length; i++) {
				var value = data[1][i];
				html += '<option value="' + value + '">' + value + '</option>';
			}
			$("#UpdateTypeData").html(html);
		},
	});
}


function deleteNodeFromDatabase() {
	//	alert("Model1 " + $("#id1").val());
	$('#deletenode').modal("show");
	var selectedId = $("#id1").val();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getPlayBookId";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		data: { selectedId: selectedId },
		success: function(data) {

			// alert("Data: Playbook ID " + data);

			var html = "<option value=''>-- Please Select --</option>";
			for (var i = 0; i < data.length; i++) {
				var value = data[i];
				html += '<option value="' + value + '">' + value + '</option>';
			}

			$("#deleteid").html(html); // Update the select element
			// $("#Updateplaybookid").val(selectedValue); // Set the
			// selected value
		},
		error: function(xhr, status, error) {
			console.error("AJAX request failed: ", status, error);
		}
	});
}

// onclick delete node
function deletenodeData() {
	// alert("Main "+$("#id1").val());
	// alert($("#deleteid").val());

	var deleteid = $("#deleteid").val(); // Get the deleteid value here
	Swal.fire({
		background: '#ffffff',
		title: "Are you sure?",
		text: "You want to Delete this Node?",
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
			var serviceUrl = base_url + "/Playbook/deletenode";
			// var serviceUrl = "deleteAppUser";
			$.ajax({
				type: 'POST',
				url: serviceUrl,
				data: "deleteid=" + deleteid
			}).done(
				function(data) {
					// alert(data);
					if (data === "SUCCESS") {
						Swal.fire({
							background: '#ffffff',
							title: "Success!",
							text: "Node Delete",
							type: "success",
							width: 300,
							height: 200,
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
						Swal.fire({
							background: '#ffffff',
							title: "Error!",
							text: "Somthing Went Wrong",
							type: "fail",
							width: 300,
							height: 200,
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
					}

				});
		}, function(dismiss) {
			// dismiss can be "cancel" | "close" | "outside"
			location.reload();
		});

}


function deletenodename(playBId) {
	// var playBId = $("#id1").val();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getPlayBookDataByID";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		data: { playBid: playBId },
		success: function(data) {
			// alert("Data: Playbook ID " + data);
			$("#deleteodeName").val(data[0][0]);
			nodename = data[0][0];
			// alert("nodename123 " + nodename)
		},
		error: function(xhr, status, error) {
			console.error("AJAX request failed: ", status, error);
		}
	});
}


function setnode() {
	if ($("#deleteid").val().trim() != "-1") {
		$("#nodediv").show();

	} else {
		$("#nodediv").hide();
	}
}

function getActionDataByType(actionName) {
	//	alert("IN getActionDataByType " + actionName)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getActionDataByType";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		data: { actionName: actionName },
		success: function(data) {
			//			alert("data:pppppp"  + data);
			var html = "<option value=''>-- Please Select --</option>";
			for (var i = 0; i < data.length; i++) {
				var value = data[i];
				html += '<option value="' + value + '">' + value + '</option>';
			}
			$("#UpdateActionData").html(html);
		}
	});
}


function UpdateGetFieldData() {

	$("#updateactionDropdownContainer").hide();
	$("#updatemanualInputField").hide();
	$("#updatealertInputField").hide();
	$("#updateactionDropdownContainer").show();

	var html = "<option value=''>--Choose Fields--</option>";
	html += '<option value="Manual">Manual</option><option value="Automation">Automation</option>  ';
	$("#UpdatefieldDropdown").html(html); // Update the select element

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getManualInputField";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		data: { values: values },
		success: function(data) {

			var html = "<option value=''>--Choose Fields--</option>";
			for (var i = 0; i < data.length; i++) {
				var value = data[i];
				html += '<option value="' + value + '">' + value + '</option>';
			}

			$("#updatemanual").html(html); // Update the select element
		}

	});


	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getAutomationInputField";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		data: { values: values },
		success: function(data) {

			var html = "<option value=''>--Choose Fields--</option>";
			for (var i = 0; i < data.length; i++) {
				var value = data[i];
				html += '<option value="' + value + '">' + value + '</option>';
			}
			$("#updateautomated").html(html); // Update the select element
		}
	});
}


function getPlayBookData(playBId) {
	var actionName = "";
	var actiondata = "";

	// var playBId = $("#id1").val();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getPlayBookDataByID";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		data: { playBid: playBId },
		success: function(data) {
			// alert("Data: Playbook ID " + data);

			$("#UpdateNodeName").val(data[0][0]);
			$("#UpdateNodeIntegration").val(data[0][1]);
			$("#UpdateTypeData").val(data[0][2]);
			$("#UpdateActionData").val(data[0][3]);

			actionName = data[0][2];
			actiondata = data[0][3];

			// alert("actionName " + actionName)

			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
			var serviceUrl = base_url + "/Playbook/getActionsByType";

			$.ajax({
				type: 'POST',
				url: serviceUrl,
				dataType: 'json',
				data: { actionName: actionName },
				success: function(actions) {
					var html = "<option value=''>--Choose Fields--</option>";
					for (var i = 0; i < actions.length; i++) {
						var value = actions[i];
						html += '<option value="' + value + '">' + value + '</option>';
					}

					$("#UpdateActionData").html(html); // Update the select
					// element

					// Set the selected value
					$("#UpdateActionData").val(actiondata);
				},
				error: function(xhr, status, error) {
					console.error("AJAX request to get actions failed: ", status, error);
				}
			});
		},
		error: function(xhr, status, error) {
			console.error("AJAX request failed: ", status, error);
		}
	});
}

function updateNodeData() {// Get values from the form fields
	const playbookId = document.getElementById("Updateplaybookid").value;
	const nodeName = document.getElementById("UpdateNodeName").value.trim();
	const nodeIntegration = document.getElementById("UpdateNodeIntegration").value;
	const typeData = document.getElementById("UpdateTypeData").value;
	const actionData = document.getElementById("UpdateActionData").value;
	const fieldDropdown = document.getElementById("UpdatefieldDropdown").value;
	const manualField = document.getElementById("updatemanual").value.trim();
	const automationField = document.getElementById("updateautomated").value;

	// Validation flags
	let isValid = true;
	let errorMessage = '';

	// Validate Playbook ID (must be selected)
	if (playbookId === "Select...") {
		isValid = false;
		errorMessage += 'Please select a valid Playbook ID.\n';
		document.getElementById("Updateplaybookid").classList.add('error');
	} else {
		document.getElementById("Updateplaybookid").classList.remove('error');
	}



	const alphaPattern = /^[A-Za-z\s]+$/;
	if (nodeName === "") {
		isValid = false;
		errorMessage += 'Node Name cannot be empty.\n';
		document.getElementById("UpdateNodeName").classList.add('error');
	} else if (!alphaPattern.test(nodeName)) {
		isValid = false;
		errorMessage += 'Node Name must contain only alphabetic characters.\n';
		document.getElementById("UpdateNodeName").classList.add('error');
	} else {
		document.getElementById("UpdateNodeName").classList.remove('error');
	}


	// Validate Integration (must be selected)
	if (nodeIntegration === "Select..") {
		isValid = false;
		errorMessage += 'Please select a valid Integration.\n';
		document.getElementById("UpdateNodeIntegration").classList.add('error');
	} else {
		document.getElementById("UpdateNodeIntegration").classList.remove('error');
	}

	// Validate Type (must be selected)
	if (typeData === "Select...") {
		isValid = false;
		errorMessage += 'Please select a valid Type.\n';
		document.getElementById("UpdateTypeData").classList.add('error');
	} else {
		document.getElementById("UpdateTypeData").classList.remove('error');
	}

	// Validate Action (must be selected)
	if (actionData === "") {
		isValid = false;
		errorMessage += 'Please select an Action.\n';
		document.getElementById("UpdateActionData").classList.add('error');
	} else {
		document.getElementById("UpdateActionData").classList.remove('error');
	}

	// Validate Fields based on the selection of fieldDropdown
	if (fieldDropdown === "Manual" && manualField === "") {
		isValid = false;
		errorMessage += 'Manual Field cannot be empty when selected.\n';
		document.getElementById("updatemanual").classList.add('error');
	} else {
		document.getElementById("updatemanual").classList.remove('error');
	}

	if (fieldDropdown === "Automation" && automationField === "") {
		isValid = false;
		errorMessage += 'Automation Field must be selected when chosen.\n';
		document.getElementById("updateautomated").classList.add('error');
	} else {
		document.getElementById("updateautomated").classList.remove('error');
	}

	// If validation fails, show an error alert
	if (!isValid) {
		Swal.fire({
			background: '#191c24',
			title: "Error!",
			text: errorMessage,
			icon: "error",
			width: 300
		});
		return; // Stop the form submission
	}

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/updatePlaybookNode";

	$.ajax({
		type: "POST",
		url: serviceUrl,
		data: {
			sr_no: playbookId,
			nodeName: nodeName,
			integration: nodeIntegration,
			type: typeData,
			action: actionData,
			actionType: fieldDropdown,
			fieldManual: manualField,
			fieldAutomation: automationField
		},
		success: function(data) {
			if (data === "success") {
				Swal.fire({
					background: '#191c24',
					title: "Successful!",
					text: "Node Updated Successfully",
					icon: "success",
					width: 300,
					preConfirm: function() {
						window.location.href = base_url + "/dashboard/drawflow?id=" + idValue;
					}
				});
			} else {
				Swal.fire({
					background: '#191c24',
					title: "Unsuccessful!",
					text: "Record not updated. " + data,
					icon: "error",
					width: 300,
					preConfirm: function() {
						window.location.href = base_url + "/dashboard/drawflow?id=" + idValue;
					}
				});
			}
		},
		error: function(xhr, status, error) {
			console.error("AJAX Error: " + error);
		}
	});
}

function UpdatetoggleInputField(values) {

	// alert("ggggg"+values)

	if (values === 'Manual') {
		$('#updatemanualInputField').show();
		$('#updatealertInputField').hide();

		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceUrl = base_url + "/Playbook/getManualInputField";

		$.ajax({
			type: 'POST',
			url: serviceUrl,
			dataType: 'json',
			data: { values: values },
			success: function(data) {
				// alert("Data: Playbook ID " + data);

				var html = "<option value=''>-- Please Select --</option>";
				for (var i = 0; i < data.length; i++) {
					var value = data[i];
					html += '<option value="' + value + '">' + value + '</option>';
				}

				$("#updatemanual").html(html); // Update the select element
			}

		});




	} else if (values === 'Automation') {
		$('#updatemanualInputField').hide();
		$('#updatealertInputField').show();


		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceUrl = base_url + "/Playbook/getAutomationInputField";

		$.ajax({
			type: 'POST',
			url: serviceUrl,
			dataType: 'json',
			data: { values: values },
			success: function(data) {
				// alert("Data: Playbook ID " + data);

				var html = "<option value=''>-- Please Select --</option>";
				for (var i = 0; i < data.length; i++) {
					var value = data[i];
					html += '<option value="' + value + '">' + value + '</option>';
				}

				$("#updateautomated").html(html); // Update the select
				// element
			}

		});


	}
}

function getDataPlaybook(idValue) {
	// alert("idValue:::" + idValue);
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getPlaybookDataList";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		data: 'id=' + idValue,
	})
		.done(function(data) {
			//			alert(JSON.stringify(data));

			if ($.isArray(data) && data.length > 0) {
				var parsedState = $.parseJSON(data[0].PlaybookData);

				console.log("parsedState" + parsedState)
				editor.import(parsedState);

				var playbookName = data[0].PlaybookName;

				// Update playbook name in the UI
				$("#playbookname").text(playbookName);
			} else {
				console.error("Invalid data format or empty array.");
			}
		})
		.fail(function(error) {
			console.error('Error retrieving playbook data:', error);
		});
}



function getPlaybookNodeSRNO() {
	// alert("idValue:::" + idValue);
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getPlaybookNodeSRNO";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		// data: 'id=' + idValue,
	})
		.done(function(data) {
			// alert(JSON.stringify(data));

		})
}







$('#executeButton').on('click', function() {
	// alert("hiii");
	getExecutePlaybook();
});


function getExecutePlaybook() {
	// alert("idValue:::" + $('#id1').val());
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getPlaybookDataList";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		data: 'id=' + $('#id1').val(),
	})
		.done(function(data) {
			// alert(JSON.stringify(data));

			let length = data.length;
			console.log("length :::" + length);



			for (let i = 0; i < length; i++) {

				// alert("iiii"+i)

				var id = data[i].id;
				var PlaybookName = data[i].PlaybookName;
				var status = data[i].PlaybookStatus;

				console.log("id::::::" + id)
				console.log("PlaybookName::::::" + PlaybookName)
				console.log("PlaybookStatus::::::" + status)



				// Assuming you want to do something with html here
				if (status === "disable") {
					checkedFunction(PlaybookName, status);
					// html += 'checked';
				}
			}

		})

}



function checkedFunction(rulename, status) {
	console.log("ststud::::::" + status)
	console.log("rulename::::::" + rulename)
	// console.log("chkid::::::"+chkid)

	if (status === "disable") {
		status = "enable";
		// Perform actions when the checkbox is checked
	} else {
		status = "disable";
		// Perform actions when the checkbox is unchecked
	}

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getPlaybookAutomationStatus";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		data: 'status=' + status + '&rulename=' + rulename
		// processData: false,
		// async : true,
		// dataType: 'json',
	})
		.done(
			function(data) {

				// alert(data)

			});

}








function openModal(action, sr_no) {
	if (action === 'edit') {
		console.log('Open pen modal');

		// alert("Edit mode for sr_no: " + sr_no);

		openModalEdit(sr_no);
		// 
	}

	else if (action === 'plus') {
		console.log('Open plus modal');
		openModalPlus();

	}
}


var id = document.getElementById("drawflow");
// alert("iddddd::"+JSON.stringify(id))
const editor = new Drawflow(id);
// alert("hiiiii" + JSON.stringify(id));
editor.reroute = true;
editor.reroute_fix_curvature = true;
editor.force_first_input = false;


editor.start();
editor.import();

editor.on('zoom', function(zoom) {
	console.log('Zoom level ' + zoom);
})

editor.on('translate', function(position) {
	console.log('Translate x:' + position.x + ' y:' + position.y);
})



var elements = document.getElementsByClassName('drag-drawflow');
// alert("Elements::"+ JSON.stringify(elements))
for (var i = 0; i < elements.length; i++) {
	elements[i].addEventListener('touchend', drop, false);
	elements[i].addEventListener('touchmove', positionMobile, false);
	elements[i].addEventListener('touchstart', drag, false);
}

var mobile_item_selec = '';
var mobile_last_move = null;
function positionMobile(ev) {
	mobile_last_move = ev;
}

function allowDrop(ev) {
	// alert("drop")
	ev.preventDefault();
}

function drag(ev) {
	// alert("Hiii"+ev)
	if (ev.type === "touchstart") {
		mobile_item_selec = ev.target.closest(".drag-drawflow").getAttribute('data-node');
	} else {
		ev.dataTransfer.setData("node", ev.target.getAttribute('data-node'));
	}
}



function drop(ev) {
	//	alert("hiii")
	if (ev.type === "touchend") {
		var parentdrawflow = document.elementFromPoint(mobile_last_move.touches[0].clientX, mobile_last_move.touches[0].clientY).closest("#drawflow");
		if (parentdrawflow != null) {
			addNodeToDrawFlow(mobile_item_selec, mobile_last_move.touches[0].clientX, mobile_last_move.touches[0].clientY);
		}
		mobile_item_selec = '';
	} else {
		ev.preventDefault();
		var data = ev.dataTransfer.getData("node");
		addNodeToDrawFlow(data, ev.clientX, ev.clientY);
	}

}




// function addNodeToDrawFlow1(data) {
// console.log("playbookData:::" + JSON.stringify(data));
//
// const drawflowData = data.drawflow.Home.data;
//
// // Assuming editor is the Drawflow instance
// for (const nodeId in drawflowData) {
// if (drawflowData.hasOwnProperty(nodeId)) {
// const node = drawflowData[nodeId];
//
// console.log("node:::" + JSON.stringify(node));
//
// const name = node.name;
// let pos_x = node.pos_x;
// let pos_y = node.pos_y;
// const nodeName = node.name;
// const nodeClass = node.class;
// const inputs = node.inputs || {};
// const outputs = node.outputs || {};
//
// console.log("Name: " + name);
// console.log("Position X: " + pos_x);
// console.log("Position Y: " + pos_y);
//
// // Adjust position based on editor zoom and viewport
// if (editor.editor_mode === 'fixed') {
// return false;
// }
// pos_x = pos_x * (editor.precanvas.clientWidth / (editor.precanvas.clientWidth
// * editor.zoom)) -
// (editor.precanvas.getBoundingClientRect().x * (editor.precanvas.clientWidth /
// (editor.precanvas.clientWidth * editor.zoom)));
// pos_y = pos_y * (editor.precanvas.clientHeight /
// (editor.precanvas.clientHeight * editor.zoom)) -
// (editor.precanvas.getBoundingClientRect().y * (editor.precanvas.clientHeight
// / (editor.precanvas.clientHeight * editor.zoom)));
//
// let htmlContent = '';
//
// switch (name) {
// case 'action':
// htmlContent = `
// <div class="choices-wrapper" id="actionContainer">
// <div class="action-node choose" onclick="showActionModalContent()">
// <div id="headerAction" class="header">${nodeClass}</div>
// <div class="body">
// <div id="titleAction" class="titleAction">${nodeName}</div>
// <div class="integration" style="display: none;"></div>
// <div class="custom-action" style="display: none;"></div>
// <div class="start">
// <p>
// <span onclick="openModal('edit', ${nodeId})">&#9999;</span>
// <span onclick="openModal('plus')">+</span>
// </p>
// </div>
// </div>
// <div class="footer"></div>
// </div>
// </div>
// `;
// // Add the node to Drawflow
// const addedNode = editor.addNode('action', 1, 1, pos_x, pos_y, 'action', {},
// htmlContent);
//
// // Connect to the next node if it exists
// const nextNodeId = findNextNodeId(drawflowData, nodeId);
// if (nextNodeId) {
// editor.connect(addedNode.id, 'output_1', nextNodeId, 'input_1');
// }
// break;
//
// case 'start':
// htmlContent = `
// <div class="start">
// <p>
// <span onclick="openModal('edit')">&#9999;</span>
// <span onclick="openModal('plus')">+</span>
// START
// </p>
// </div>
// `;
// // Add the node to Drawflow
// editor.addNode('start', 0, 1, pos_x, pos_y, 'start', {}, htmlContent);
// break;
//
// case 'stop':
// htmlContent = `
// <div class="stop">
// <p>
// <span onclick="openModal('edit')">&#9999;</span>
// <span onclick="openModal('plus')">+</span>
// END
// </p>
// </div>
// `;
// // Add the node to Drawflow
// editor.addNode('stop', 1, 0, pos_x, pos_y, 'stop', {}, htmlContent);
// break;
//
// default:
// }
// }
// }
// }
//
// // Function to find the next node ID for connecting nodes sequentially
// function findNextNodeId(drawflowData, currentNodeId) {
// const nodeIds = Object.keys(drawflowData);
// const currentIndex = nodeIds.indexOf(currentNodeId.toString());
// if (currentIndex !== -1 && currentIndex < nodeIds.length - 1) {
// return nodeIds[currentIndex + 1];
// }
// return null; // No next node found
// }

















function addNodeToDrawFlow(name, pos_x, pos_y) {

	//	alert("after action : " + name + " " + pos_x + " " + pos_y);
	//	alert("name" + name)

	editor.contextmenuDel();
	if (editor.editor_mode === 'fixed') {
		return false;
	}
	pos_x = pos_x * (editor.precanvas.clientWidth / (editor.precanvas.clientWidth * editor.zoom)) - (editor.precanvas.getBoundingClientRect().x * (editor.precanvas.clientWidth / (editor.precanvas.clientWidth * editor.zoom)));
	pos_y = pos_y * (editor.precanvas.clientHeight / (editor.precanvas.clientHeight * editor.zoom)) - (editor.precanvas.getBoundingClientRect().y * (editor.precanvas.clientHeight / (editor.precanvas.clientHeight * editor.zoom)));





	switch (name) {
		case 'action':

			formDataArray && formDataArray.length >= 7 && formDataArray[0] && typeof formDataArray[1] === 'object'

			var nodePropertyName = Object.keys(formDataArray[0])[0];
			var nodePropertyValue = formDataArray[0][nodePropertyName];
			var integrationPropertyName = Object.keys(formDataArray[1])[0];
			var integrationPropertyValue = formDataArray[1][integrationPropertyName];
			var typePropertyName, typePropertyValue;
			var actionPropertyName, actionPropertyValue;
			var actionTypePropertyName, actionTypePropertyValue;
			var manualFieldsPropertyName, manualFieldsPropertyValue;
			var automationFieldsPropertyName, automationFieldsPropertyValue;

			if (formDataArray.length > 2 && typeof formDataArray[2] === 'object') {
				typePropertyName = Object.keys(formDataArray[2])[0];
				typePropertyValue = formDataArray[2][typePropertyName];
			}
			// Check if action data is available
			if (formDataArray.length > 3 && typeof formDataArray[3] === 'object') {
				actionPropertyName = Object.keys(formDataArray[3])[0];
				actionPropertyValue = formDataArray[3][actionPropertyName];
			}
			// Check if actionType data is available
			if (formDataArray.length > 4 && typeof formDataArray[4] === 'object') {
				actionTypePropertyName = Object.keys(formDataArray[4])[0];
				actionTypePropertyValue = formDataArray[4][actionTypePropertyName];
			}
			// Check if manualFields data is available
			if (formDataArray.length > 5 && typeof formDataArray[5] === 'object') {
				manualFieldsPropertyName = Object.keys(formDataArray[5])[0];
				manualFieldsPropertyValue = formDataArray[5][manualFieldsPropertyName];
			}

			else if (formDataArray.length > 6 && typeof formDataArray[6] === 'object') {
				automationFieldsPropertyName = Object.keys(formDataArray[6])[0];
				automationFieldsPropertyValue = formDataArray[6][automationFieldsPropertyName];
			}


			var dataObject = {
				nodeName: `${nodePropertyValue}`,
				type: `${typePropertyValue}`,
				integration: `${integrationPropertyValue}`,
				Action: `${actionPropertyValue}`,
				Fields: `${actionTypePropertyValue}`,
				ManualFields: `${manualFieldsPropertyValue}`,
				AutomationFields: `${automationFieldsPropertyValue}`

			};

			var nodeName = `<div contenteditable="false" id="node1">
       		      
       		         ${nodePropertyValue}
       		        
       		    </div>`;

			var type = `<div contenteditable="false" id="type1">
      		       		    
    		         ${typePropertyValue}
    		    </div>`;

			var integration = `<div contenteditable="false" id="integration1">
        		         		     
    		         ${integrationPropertyName}: ${integrationPropertyValue}
    		    </div>`;

			var Action = `<div contenteditable="false" id="Action">
    		         		     
    	         ${actionPropertyName}: ${actionPropertyValue}
    	    </div>`;

			var Fields = `<div contenteditable="false" id="Fields">
   		      		   
    	         ${actionTypePropertyName}: ${actionTypePropertyValue}
    	    </div>`;

			var ManualFields = `<div contenteditable="false" id="fieldManual">
     		      
   		       
   	         ${manualFieldsPropertyName}: ${manualFieldsPropertyValue}
   	       </div>`;

			var AutomationFields = `<div contenteditable="false" id="fieldAutomation">
   		         		   
      	         ${automationFieldsPropertyName}: ${automationFieldsPropertyValue}
      	       </div>`;

			console.log("nodeName:::" + nodeName)
			console.log("type:::" + type)
			console.log("type:::" + integration)
			console.log("type:::" + Action)

			var action = `
              <div class="choices-wrapper" id="actionContainer">
              
    									<div class="action-node choose" onclick="showActionModalContent()">
    										<div id="headerAction"  class="header">${type}</div>
    										<div class="body">
    											<div id="titleAction" class="titleAction">${nodeName}</div>
    											<div class="integration" style="display: none;">${integration}</div>
                                                 <div class="custom-action" style="display: none;">${Action}</div>
                                                 <div class="custom-fields" style="display: none;">${Fields}</div>
                                                 <div class="custom-fieldsManual" style="display: none;">${ManualFields}</div>
                                                 <div class="custom-fieldsAutomation" style="display: none;">${AutomationFields}</div>
    											
    											 <div class="start">
                                                 <p>

                                                 <span onclick="openModal('plus')">+</span>
                                                                                       
                                                 </p>
                      
                                                 </div>
                                                 
                                                  <div class="delete-node" onclick="deleteNodeFromDatabase('${nodePropertyValue}')">
                                                  <i style='color: #250a0a; margin-top: -16%; cursor: pointer;' class='fa fa-trash' title='Delete Playbook'></i>
                                                  </div>
    											
    										</div>
    										<div class="footer"></div>
    									</div>
    								</div>`;
			editor.addNode('action', 1, 1, pos_x, pos_y, 'action', {}, action);

			// } else {
			// console.log("formDataArray is empty or undefined");
			// }

			break;

		//		case 'user_choice':
		//			var userChoiceNode = `
		//                  <div class="user-choice-node">
		//                      <p>User Choice</p>
		//                      <div class="start">
		//                          <p>
		//                              <span onclick="openModal('plus')">+</span>
		//                          </p>
		//                      </div>
		//                      <div class="delete-node" onclick="deleteNodeFromDatabase('${name}')">
		//                          <i style='color: red; cursor: pointer;' class='fa fa-trash' title='Delete Playbook'></i>
		//                      </div>
		//                  </div>`;
		//			editor.addNode('user_choice', 1, 1, pos_x, pos_y, 'user_choice', {}, userChoiceNode);
		//			break;


		case 'user_choice':
			if (formDataArray && formDataArray.length >= 1 && typeof formDataArray[0] === 'object') {
				var userChoicePropertyName = Object.keys(formDataArray[0])[0];
				var userChoicePropertyValue = formDataArray[0][userChoicePropertyName];

				var userChoiceHTML = `
                    <div class="user-choice-node">
                        <span class="titleuser">${userChoicePropertyValue}</span>
                    </div>`;

				console.log("User Choice Node: " + userChoiceHTML);

				editor.addNode('user_choice', 1, 1, pos_x, pos_y, 'user_choice', {}, userChoiceHTML);
			} else {
				console.log("formDataArray is empty or undefined for user_choice.");
			}
			break;

		case 'start':

			var start = `
        	      
                     <div class="start">
                   <p>
                   
                     <span onclick="openModal('plus')">+</span>
                          START
                   </p>
                   
                     </div>
          	         
          	        
        	      `;
			editor.addNode('start', 0, 1, pos_x, pos_y, 'start', {}, start);

			break;

		case 'stop':


			var stop = `
         	      
         	      <div>
                     <p>            
                        <span onclick="openModal('plus')">+</span>
                              END
                      </p>                                                        
                     </div>
         	       
         	      `;
			editor.addNode('stop', 1, 0, pos_x, pos_y, 'stop', {}, stop);


			break;

		case 'task':

			if (formDataArray && formDataArray.length >= 4 && formDataArray[0] && typeof formDataArray[1] === 'object') {

				var titelPropertyName = Object.keys(formDataArray[0])[0];
				var titlePropertyValue = formDataArray[0][titelPropertyName];

				var descriptionPropertyName = Object.keys(formDataArray[2])[0];
				var descriptionPropertyValue = formDataArray[2][descriptionPropertyName];

				var authorizerPropertyName = Object.keys(formDataArray[1])[0];
				var authorizerPropertyValue = formDataArray[1][authorizerPropertyName];

				var ownerPropertyName = Object.keys(formDataArray[3])[0];
				var ownerPropertyValue = formDataArray[3][ownerPropertyName];

				var dataObject = {
					title: `${titlePropertyValue}`,
					description: `${descriptionPropertyValue}`,
					authorizer: `${authorizerPropertyValue}`,
					owner: `${ownerPropertyValue}`
				};


				var title = `<div contenteditable="false" id="title">
            		      
            		        ${titelPropertyName}: ${titlePropertyValue}
            		        
            		    </div>`;


				var description = `<div contenteditable="false" id="description">
           		      
         		       
         		         ${descriptionPropertyName}: ${descriptionPropertyValue}
         		         </div>`;

				var authorizer = `<div contenteditable="false" id="authorizer">
             		      
          		       
         		         ${authorizerPropertyName}: ${authorizerPropertyValue}
         		       </div>`;

				var owner = `<div contenteditable="false" id="owner">
         		      
         		       
         	         ${ownerPropertyName}: ${ownerPropertyValue}
         	         </div>`;

				console.log("title:::" + title)
				//				alert("title:::" + title)

				console.log("description:::" + description)
				//				alert("description:::" + description)

				console.log("authorizer:::" + authorizer)
				//				alert("authorizer:::" + authorizer)

				console.log("owner:::" + owner)
				//				alert("owner:::" + owner)

				var task = `
          	        <div class="choices-wrappertask">
    									<div class="task-node choose" onclick="showActionModalContent('task')">
    										<div class="header-task">${title}</div>
    										<div class="body">
    											<div class="titleTask">${authorizer}</div>
    											<div class="integration" style="display: none;">${description}</div>
                                                 <div class="custom-action" style="display: none;">${owner}</div>
    											
    											 <div class="start">
                                                 <p>                                              
                                                 <span onclick="openModal('plus')">+</span>                                                                                       
                                                 </p>                     
                                                 </div>
                                                  <div class="delete-node" onclick="deleteNodeFromDatabase('${nodePropertyValue}')">
                                                  <i style='color: red; cursor: pointer;' class='fa fa-trash' title='Delete Playbook'></i>
                                                  </div>
    										</div>
    										<div class="footer"></div>
    									</div>
    								</div>
          	      `;
				editor.addNode('task', 1, 1, pos_x, pos_y, 'task', {}, task);
			} else {
				console.log("formDataArray is empty or undefined");
			}

			break;


		case 'condition':

			console.log('Data is present:', formDataArray);

			if (formDataArray && Object.keys(formDataArray).length >= 1 && typeof formDataArray[0] === 'object') {
				console.log('Data is present:', Object.keys(formDataArray).length);

				var equalityPropertyName = Object.keys(formDataArray[0])[0];
				var equalityPropertyValue = formDataArray[0][equalityPropertyName];

				console.log('equalityPropertyName:', equalityPropertyName);
				console.log('equalityPropertyValue:', equalityPropertyValue);






				var Equality = `<div contenteditable="false" id="Equality">
             		      
             		       ${equalityPropertyValue}
             		        
             		    </div>`;




				console.log("Equality:::" + Equality)


				var condition = `
           	        <div class="choices-wrappercondition" >
    									<div class="condition-node choose" onclick="showConditionModalContent('condition')">
    										<span class="titlecondition"></span>
    										<div class="integration" >${Equality}</div>                                        
    										<div class="start">
                                                 <p>
                                                
                                                 <span onclick="openModal('plus')">+</span>
                                                                                       
                                                 </p>                    
                                                 </div>
    									</div>
    								</div>
           	      `;

				editor.addNode('condition', 1, 1, pos_x, pos_y, 'condition', {}, condition);
			} else {
				console.log("formDataArray is empty or undefined");
			}

			break;
		default:
	}

}




var transform = '';
function showpopup(e) {
	e.target.closest(".drawflow-node").style.zIndex = "9999";
	e.target.children[0].style.display = "block";
	// document.getElementById("modalfix").style.display = "block";

	// e.target.children[0].style.transform = 'translate('+translate.x+'px,
	// '+translate.y+'px)';
	transform = editor.precanvas.style.transform;
	editor.precanvas.style.transform = '';
	editor.precanvas.style.left = editor.canvas_x + 'px';
	editor.precanvas.style.top = editor.canvas_y + 'px';
	console.log(transform);

	// e.target.children[0].style.top = -editor.canvas_y -
	// editor.container.offsetTop +'px';
	// e.target.children[0].style.left = -editor.canvas_x -
	// editor.container.offsetLeft +'px';
	editor.editor_mode = "fixed";

}

function closemodal(e) {
	e.target.closest(".drawflow-node").style.zIndex = "2";
	e.target.parentElement.parentElement.style.display = "none";
	// document.getElementById("modalfix").style.display = "none";
	editor.precanvas.style.transform = transform;
	editor.precanvas.style.left = '0px';
	editor.precanvas.style.top = '0px';
	editor.editor_mode = "edit";
}

function changeModule(event) {
	var all = document.querySelectorAll(".menu ul li");
	for (var i = 0; i < all.length; i++) {
		all[i].classList.remove('selected');
	}
	event.target.classList.add('selected');
}

function changeMode(option) {
	//	alert(option)
	// console.log(lock.id);
	if (option == 'lock') {
		lock.style.display = 'none';
		unlock.style.display = 'block';
	} else {
		lock.style.display = 'block';
		unlock.style.display = 'none';
	}

}





function getPlaybookComponent(callback) {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getPlaybookComponent";

	$.ajax({
		type: 'GET',
		url: serviceUrl,
		dataType: 'JSON',
	}).done(function(serverData) {
		if (serverData !== null) {
			console.log(serverData);
			callback(serverData);
		} else {
			// Handle null data, you can log a message or take
			// appropriate action
			console.log("Received null data from the server");
			// Optionally, you can pass a default value or an empty
			// object to the callback
			// callback(defaultValue);
		}
	});
}







function removeHtmlTags(str) {
	return str.replace(/<\/?[^>]+(>|$)/g, "").replace(/[\n\t]/g, "");
}

function transformHtmlToObject(htmlString) {
	const keyValuePairs = htmlString.split(/\s{2,}/) // Split by two or
		// more consecutive
		// whitespaces
		.filter(Boolean)
		.map(pair => pair.trim().split(':').map(entry => entry.trim()));

	const htmlObject = Object.fromEntries(keyValuePairs);
	return htmlObject;
}

function processObject(data) {
	for (const entryKey in data) {
		const entry = data[entryKey];

		if (typeof entry === 'object') {
			// Check if the entry has 'html' property
			if (entry.html && typeof entry.html === 'string') {
				entry.html = transformHtmlToObject(removeHtmlTags(entry.html));
			}

			// Recursively process nested objects
			processObject(entry);

		} else if (Array.isArray(entry)) {
			// If it's an array, iterate over array elements
			entry.forEach(element => processObject(element));
		}
	}
}

function exportWithSwal() {
	//	alert("inside");
	var data1 = editor.export();
//	alert(JSON.stringify(data1));

	processObject(data1.drawflow.Home.data);

	Swal.fire({
		title: 'Export Data',
		html: '<pre><code>' + JSON.stringify(data1, null, 2) + '</code></pre>',
		confirmButtonText: 'Save Data',
		customClass: {
			popup: 'swal-wide',
			heightAuto: false
		},
		heightAuto: false,
		width: '600px',
		height: '400px'
	}).then((result) => {
		if (result.isConfirmed) {
			saveData(JSON.stringify(data1, null, 2));
			// updatePlaybookWorkflow(idValue,JSON.stringify(data1, null,
			// 2));


		}
	});
}




function saveData(dataString) {
	// alert("Saving data:"+ dataString);
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/saveDrawFlowDatanew";
	$.ajax({
		url: serviceUrl,
		type: 'POST',
		// dataType: 'JSON',
		data: "NodeName=" + JSON.stringify(dataString),
	}).done(function(data) {

		updatePlaybookWorkflowDatabase(idValue, dataString)


		// alert("response::::"+data)

	})

}




function saveWorkflowToFile() {
	// Use html-to-image
	htmlToImage.toBlob(document.getElementById('drawflow'))
		.then(function(blob) {
			if (window.saveAs) {
				window.saveAs(blob, 'workflow.png');
			} else {
				// Assuming FileSaver is included
				FileSaver.saveAs(blob, 'workflow.png');
			}
		})
		.catch(function(error) {
			// Handle errors
			console.error('Error generating image:', error);
		});
}






function openModalPlus() {



	$('#addnode').modal('show');
	getTypeAction();
}


function openModalEdit(sr_no) {
	//	alert("nodeName:::" + NodeNameValues)
	global_sr_no = sr_no;

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getPlaybookNode";
	$.ajax({
		url: serviceUrl,
		type: 'POST',
		// dataType: 'JSON',
		data: "sr_no=" + sr_no,
	}).done(function(data) {

		//		alert("getPlaybookNode" + data)

		var cleanData = data.replace(/<\/?[^>]+(>|$)/g, "");

		// alert("cleanData"+cleanData)
		var arr = cleanData.split("_");

		// alert("arr::"+arr)

		$("#UpdateNodeName").val(arr[0]);
		$("#UpdateNodeIntegration").val(arr[1]);
		$("#UpdateTypeData").val(arr[2]);
		$("#UpdateActionData").val(arr[3]);
		$("#UpdatefieldDropdown").val(arr[4]);

		// $("#ipInput").val(arr[5]);


	});


	$("#UpdateTypeData").on("change", function() {
		var selectedType = $(this).val();
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceUrl = base_url + "/Playbook/UpdateGetTypeAction";

		$.ajax({
			type: 'POST',
			url: serviceUrl,
			// dataType: 'json',
			data: "actionofdata=" + selectedType + "&sr_no=" + sr_no,
			success: function(data) {
				//				alert("data:pppppp" + data);
				var html = "-- Please Select -- ";
				html += " <select class='form-control select2' tabindex='1' id='UpdateActionData' name='UpdateActionData' onchange='getActionData()'>";
				html += data + "</select>";

				document.getElementById("UpdateActionData").innerHTML = html;



			}

		});

	});


	$("#UpdateActionData").on("change", function() {
		var selectedAction = $(this).val();
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceUrl = base_url + "/Playbook/UpdateGetTypeActionFileds";

		$.ajax({
			type: 'POST',
			url: serviceUrl,
			// dataType: 'json',
			data: "updatefieldofdata=" + selectedAction + "&sr_no=" + sr_no,
			success: function(data) {
				//				alert("data::action" + data);
				var html = "-- Please Select -- ";
				html += " <select class='form-control select2' tabindex='1' id='fieldDropdown' name='fieldDropdown' onchange='getActionData()'>";
				html += data + "</select>";

				document.getElementById("fieldDropdown").innerHTML = html;

			}

		});



		var actionDropdown = document.getElementById('updateactionDropdownContainer');

		// alert("actionDropdown"+actionDropdownContainer.value)


		if (actionDropdown.value === 'Automation') {
			// alert("actionDropdown.value"+actionDropdown.value)
			$('#updateactionDropdownContainer').hide();

		} else {

			$('#updateactionDropdownContainer').show();

		}




	});


	$("#UpdatefieldDropdown").on("change", function() {
		var selectedField = $(this).val();
		// alert("selectedField"+selectedField)
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceUrl = base_url + "/Playbook/UpdateTypeActionFields";

		$.ajax({
			type: 'POST',
			url: serviceUrl,
			// dataType: 'json',
			data: "updatefieldAction=" + selectedField + "&sr_no=" + sr_no,
			success: function(data) {
				// alert("data:pppppp----------"+data);



				console.log("Manual data received:", data);

				var valueMatch = data.match(/<option value=([^>]+)>/);
				var value = valueMatch ? valueMatch[1] : null;

				// html +="<input type='text'
				// class='form-control' id='updatemanual'
				// name='updatemanual' placeholder='Enter
				// value'>";
				$("#updatemanual").val(value);




			}

		});



	});




	$("#UpdatefieldDropdown").on("change", function() {
		var selectedField = $(this).val();
		// alert("selectedField"+selectedField)
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceUrl = base_url + "/Playbook/UpdateTypeActionFieldsAutomation";

		$.ajax({
			type: 'POST',
			url: serviceUrl,
			// dataType: 'json',
			data: "updatefieldAction=" + selectedField + "&sr_no=" + sr_no,
			success: function(data) {
				// alert("data:pppppp----------"+data);


				var html = "-- Please Select -- ";



				html += " <select class='form-control select2' tabindex='1' id='updateautomated' name='updateautomated'>";
				html += data + "</select>";

				$("#updateautomated").html(html);




			}

		});



	});




	$('#updatenode').modal('show');

}



function initializeDrawflow() {
	//	alert("Hiiiiillll")

	var defaultPosX = 143;
	var defaultPosY = 202.4062;

	var defaultStopPosX = 700.406;
	var defaultStopPosY = 211;


	addNodeToDrawFlow('start', defaultPosX, defaultPosY);
	addNodeToDrawFlow('stop', defaultStopPosX, defaultStopPosY);
	// addNodeToDrawFlow('action', defaultStopPosX, defaultStopPosY);


}


function showActionModalContent(name) {

	//	alert("Choise showActionModalContent")

	$('#chooseNodeTypeSection').show();
	$('#createTaskNodeSection').hide();
	$('#createUserChoiceNodeSection').hide();
	$('#createTaskNodeSection').hide();
	$('#createConditionNodeSection').hide();
	$('#createActionNodeSection').hide();
	$('#hiddenId').val(name);


}

function showActionModalContent1(name) {

	//	alert("Hiiis Choise Node")

	$('#chooseNodeTypeSection').hide();
	$('#createTaskNodeSection').hide();
	$('#createUserChoiceNodeSection').hide();
	$('#createTaskNodeSection').hide();
	$('#createConditionNodeSection').hide();
	$('#createActionNodeSection').show();
	$('#hiddenId').val(name);

}

function showActionModalContent2(name) {

	//	alert("Hiiis Choise Node")

	$('#chooseNodeTypeSection').hide();
	$('#createTaskNodeSection').hide();
	$('#createUserChoiceNodeSection').hide();
	$('#createTaskNodeSection').hide();
	$('#createConditionNodeSection').hide();
	$('#createActionNodeSection').show();
	$('#hiddenId').val(name);

}


function showChooseNodeTypeSection() {

	//	alert("JJJ Forms Action")

	$('#chooseNodeTypeSection').show();
	$('#createUserChoiceNodeSection').hide();
	$('#createActionNodeSection').hide();
	//	$('#createUserChoiceNodeSection').hide();
	$('#createTaskNodeSection').hide();
	$('#createConditionNodeSection').hide();

}

function createNode() {

	//	alert("Node created!");

	$('#addnode').modal('hide');
	var idhidden = $('#hiddenId').val();
	addNodeToDrawFlow(idhidden, 400, 250)


}


function createNodeTask() {

	//	alert("Node created!");

	$('#addnode').modal('hide');



	var idtask = $('#hiddenTask').val();
	addNodeToDrawFlow(idtask, 400, 260)
	// localStorage.clear();

}

function createNodeCondition() {

	//	alert("Node created!");

	$('#addnode').modal('hide');
	var idcondition = $('#hiddenCondition').val();
	addNodeToDrawFlow(idcondition, 400, 260)


}


function createNodeUserChoice() {

	//	alert("Node created! createNodeUserChoice");

	$('#addnode').modal('hide');
	var iduserchoice = $('#hiddenUser').val();
	//	alert("iduserchoice " + iduserchoice)
	addNodeToDrawFlow(iduserchoice, 400, 260)


}




// open modal task
function showTaskModalContent(name) {

	//	alert("showTaskModalContent")

	$('#chooseNodeTypeSection').hide();
	$('#createActionNodeSection').hide();
	$('#createUserChoiceNodeSection').hide();
	$('#createTaskNodeSection').show();
	$('#hiddenTask').val(name);


}

function showChooseNodeTaskSection() {

	$('#chooseNodeTypeSection').show();
	$('#createTaskNodeSection').hide();
	$('#createUserChoiceNodeSection').hide();
	$('#createActionNodeSection').hide();
	$('#createConditionNodeSection').hide();
}

// open modal condition

function showConditionModalContent(name) {
	//	alert("showConditionModalContent" + name)
	$('#chooseNodeTypeSection').hide();
	$('#createActionNodeSection').hide();
	$('#createConditionNodeSection').show();
	$('#createUserChoiceNodeSection').hide();
	$('#hiddenCondition').val(name);


}

function showChooseNodeConditionSection() {

	$('#chooseNodeTypeSection').show();
	$('#createTaskNodeSection').hide();
	$('#createConditionNodeSection').hide();
	$('#createUserChoiceNodeSection').hide();
}

// open modal Userchoice createUserChoiceNodeSection

function showUserChoiceModalContent(name) {
	//	alert(name)
	$('#chooseNodeTypeSection').hide();
	$('#createActionNodeSection').hide();
	$('#createConditionNodeSection').hide();
	$('#createUserChoiceNodeSection').show();
	$('#hiddenUser').val(name);


}

function showChooseNodeUserChoiceSection() {
	//	alert("inside showChooseNodeUserChoiceSection")

	$('#chooseNodeTypeSection').show();
	$('#createTaskNodeSection').hide();
	$('#createConditionNodeSection').hide();
	$('#createUserChoiceNodeSection').hide();
}


function showIntegration() {
	var Integration = $("#nodeIntegration").val();
	// alert("Integration"+ Integration)

}

function showType() {
	var Type = $("#typeDropdown").val();
	// alert("Type"+Type)
}

function showAction() {
	var Action = $("#actionDropdown").val();

	// alert("Action"+Action)
}

function showAuthorizer() {
	var Authorizer = $("#authorizer").val();

}

function showOwner() {
	var Authorizer = $("#owner").val();

}

function showAnswers() {
	var Answers = $("#answers").val();

}

function showaAthorizerUser() {
	var AuthorizerUser = $("#authorizerUser").val();

}

function showTimes() {
	var timeDrop = $("#timeDrop").val();

}








// function storeData(key, value) {
// var formDataEntry = {};
// formDataEntry[key] = value;
// formDataArray.push(formDataEntry);
// }
//
// function displayJSONData(formDataArray, callback) {
// // Assuming you have a function to display JSON data in your UI
// // Replace the following line with your actual logic to display the data
// console.log("Displaying JSON Data in UI:", formDataArray);
//
// // Call the provided callback function with the JSON data
// if (callback && typeof callback === 'function') {
// callback(formDataArray);
// }
// }
//
// function handleSubmitUser() {
// console.log("Form Data Array:", formDataArray);
//
// // Convert formDataArray to JSON format
// var jsonDataArray = JSON.stringify(formDataArray, null, 2);
// console.log("Form Data Array in JSON:", jsonDataArray);
//
//       
// formDataArray = [];
// }




function storeData(key, value) {
	//	alert("onclick condition" + key + value)
	// Check if the key already exists in formDataArray
	var existingEntryIndex = formDataArray.findIndex(entry => Object.keys(entry)[0] === key);

	if (existingEntryIndex !== -1) {
		// If key exists, update the value
		formDataArray[existingEntryIndex][key] = value;
	} else {
		// If key doesn't exist, create a new entry
		var formDataEntry = {};
		formDataEntry[key] = value;
		formDataArray.push(formDataEntry);
	}

	// Display the updated data in the UI
	displayJSONData(formDataArray);
}

function displayJSONData(data) {
	//	alert("condition data  " + JSON.stringify(data));

	// Assuming you have a function to display JSON data in your UI
	// Replace the following line with your actual logic to display the data
	console.log("Displaying JSON Data in UI:", data);
}

function handleSubmitUser() {

	//	alert("handleSubmitUser" + JSON.stringify(formDataArray));
	console.log("Form Data Array:", formDataArray);

	// Convert formDataArray to JSON format
	var jsonDataArray = JSON.stringify(formDataArray, null, 2);
	console.log("Form Data Array in JSON:", jsonDataArray);

	// Clear formDataArray after displaying JSON data
	formDataArray = [];

	// Optionally, you can clear or update the UI here as well
	// displayJSONData([]);
}



function manageDiagramState() {
	// Save the diagram state
	var diagramState = editor.export();
	var save = JSON.stringify(diagramState);
	localStorage.setItem('drawflowState', save);

	// Retrieve the diagram state
	console.log('Checking for saved state in localStorage');
	var savedState = localStorage.getItem('drawflowState');

	if (savedState) {
		// Parse the JSON string to get the object
		var diagramData = savedState;
		// Call the updatePlaybookWorkflow function with the retrieved
		// diagram state
		updatePlaybookWorkflow(idValue, diagramData);

		// saveData(diagramData);

		console.log('Saved state found in localStorage:', JSON.stringify(diagramData));
		//		alert('Saved state found in localStorage:', JSON.stringify(diagramData));

		Swal.fire({
			icon: 'success',
			title: 'Success!',
			text: 'Data Saved successfully!',
			background: '#101f37', // Black background
			color: '#ffffff', // White text
			width: 290, // Adjust width
			heightAuto: false, // Allow height adjustment
			padding: '20px', // Add padding
			customClass: {
				popup: 'custom-swal' // Custom class for extra styling
			}
		});
		localStorage.clear();
		return diagramData;

	} else {
		console.log('No saved state found in localStorage');
		Swal.fire({
			icon: 'error',
			title: 'Error',
			text: 'No Saved Data',
			background: '#101f37', // Black background
			color: '#ffffff', // White text
			width: 290, // Adjust width
			heightAuto: false, // Allow height adjustment
			padding: '20px', // Add padding
			customClass: {
				popup: 'custom-swal' // Custom class for extra styling
			}
		});
		return null;
	}
}


function ClearPage() {
	// alert("hiii")
	localStorage.removeItem('drawflowState');
	location.reload();
}


// input fields
function checkbox() {
	// alert("hiiii")
	var checkbox = document.getElementById('checkbox');
	var inputFields = document.getElementById('expire');

	checkbox.addEventListener('change', function() {
		if (checkbox.checked) {
			$('#expire').show();
		} else {
			$('#expire').hide();
		}
	});
}


function updatePlaybookWorkflow(idValue, diagramData) {
	// alert("idValue:::"+idValue)
	// alert("save::::"+ diagramData);

	console.log('diagramData before parsing:', diagramData);

	var requestData = {
		id: idValue,
		playbookData: diagramData
	};

	console.log('requestData:', requestData);

	var l = window.location;
	// alert("hi")
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/updatePlayBooWorkFlowSave";
	$.ajax({
		url: serviceUrl,
		type: 'POST',
		dataType: 'JSON',
		data: requestData
	}).done(function(data) {
		// alert("datasucces:::"+data)
		if (data === "success") {
			Swal.fire({
				background: '#191c24',
				title: "Successful!",
				text: "Properties Updated Successfully!",
				type: "success",
				width: 300,
				// showCancelButton: false,
				// confirmButtonClass: "btn btn-danger",
				// cancelButtonClass: "btn btn-danger m-l-10",
				// confirmButtonText: "OK",
				// buttons: false,
				allowOutsideClick: false,
				preConfirm: function() {
					location.reload();
				}
			});

		} else {
			Swal.fire({
				background: '#191c24',
				title: "Fail!",
				text: "Something Went Wrong !",
				// type: "error",
				width: 300,

				// buttons: false,
				allowOutsideClick: false,
				preConfirm: function() {
					location.reload();
				}
			});
		}
	})

}



function updatePlaybookWorkflowDatabase(idValue, diagramData) {
	// alert("idValue:::"+idValue)
	// alert("save::::"+ diagramData);

	console.log('diagramData before parsing:', diagramData);

	var requestData = {
		id: idValue,
		playbookData: diagramData
	};

	console.log('requestData:', requestData);

	var l = window.location;
	// alert("hi")
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/updatePlayBookWorkFlowSaveDatabase";
	$.ajax({
		url: serviceUrl,
		type: 'POST',
		dataType: 'JSON',
		data: requestData
	}).done(function(data) {
		// alert("datasucces:::"+data)
		if (data === "success") {
			Swal.fire({
				background: '#191c24',
				title: "Successful!",
				text: "Properties Updated Successfully!",
				type: "success",
				width: 300,
				// showCancelButton: false,
				// confirmButtonClass: "btn btn-danger",
				// cancelButtonClass: "btn btn-danger m-l-10",
				// confirmButtonText: "OK",
				// buttons: false,
				allowOutsideClick: false,
				preConfirm: function() {
					location.reload();
				}
			});

		} else {
			Swal.fire({
				background: '#191c24',
				title: "Fail!",
				text: "Something Went Wrong !",
				// type: "error",
				width: 300,

				// buttons: false,
				allowOutsideClick: false,
				preConfirm: function() {
					location.reload();
				}
			});
		}
	})

}



function getTypeAction() {
	//	alert("Hiii")
	var valueofdata = ""
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getTypeAction";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		// dataType: 'json',
		data: "valueofdata=" + valueofdata,
		success: function(data) {
			//			alert("value" + data)

			// var html = "-- Please Select -- ";
			// html += " <select class='form-control select2' tabindex='1' id='TypeData'
			// name='TypeData' onchange='getActionData(this.value)'>";
			// html += data + "</select>";
			//
			// document.getElementById("TypeData").innerHTML = html;

		},

	});
}


function getActionData(actionvalue) {
	//	alert("types" + actionvalue);
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getTypeAction";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		// dataType: 'json',
		data: "valueofdata=" + actionvalue,
		success: function(data) {
			// alert("data:::::;"+data);
			var html = "-- Please Select -- ";
			html += " <select class='form-control select2' tabindex='1' id='ActionData' name='ActionData' onchange='getFieldData()'>";
			html += data + "</select>";
			document.getElementById("ActionData").innerHTML = html;

		},

	});

}






function getFieldData(valueAction) {

	//	alert("getfeilddata" + valueAction)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getTypeAtumation";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		// dataType: 'json',
		data: "valueofAutomation=" + valueAction,
		success: function(data) {
			//			 alert("data:::::;"+data);
			var html = "-- Please Select -- ";
			html += " <select class='form-control select2' tabindex='1' id='automated' name='automated' onchange='getFieldData()'>";
			html += data + "</select>";

			document.getElementById("automated").innerHTML = html;

		},

	});

	var actionDropdownContainer = document.getElementById('actionDropdownContainer');

	var actionDropdown = document.getElementById('actionDropdownContainer');

	if (actionDropdown.value === '--Select Action--') {
		$('#actionDropdownContainer').hide();
		$('#fieldDropdown').val('');
	} else {
		$('#fieldDropdown').val('');
		$('#actionDropdownContainer').show();

	}


}




function getAlertFiled() {
	var automated = $("#automated").val();
	console.log("automated++++" + automated)
}




function toggleInputField(values) {

	if (values === 'Manual') {
		$('#manualInputField').show();
		$('#alertInputField').hide();
	} else if (values === 'Automation') {
		$('#manualInputField').hide();
		$('#alertInputField').show();
	}
}


// Create Node

function createPlayboolNode() {

	// alert("success")>
	var legendDestination;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/savePlaybookNode";
	var manualValue = $('#manual').val();
	var automatedValue = $('#automated').val();

	var fieldValue = manualValue ? manualValue : automatedValue;


	$
		.ajax({
			type: 'POST',
			url: serviceUrl,
			data: "nodeName=" + $('#nodeName').val() + "&integration="
				+ $('#nodeIntegration').val() + "&type="
				+ $('#TypeData').val() + "&action="
				+ $('#ActionData').val() + "&actionType="
				+ $('#fieldDropdown').val() + "&field="
				+ fieldValue,
			success: function(data) {
				// alert("fhgkdsf" + data)
				if (data === "success") {
					Swal.fire({
						title: "Successfully!",
						text: "Node Inserted!",
						type: "success",
						width: 300,

					});

				}

				else if (data == "exists") {
					// alert("jjjjj"+data)
					Swal.fire({

						title: "Duplicate!",
						text: "Record Already Exist",
						type: "exists",
						width: '300px',

					})
				}


				else {

					Swal.fire({

						title: "Unsuccessful!",
						text: "Record not updated",
						type: "error",
						icon: "error",
						width: 300,
						height: 200,

					})
				}

			}
		})

	clearModalData();
}







function clearModalData() {

	document.getElementById("nodeName").value = "";
	document.getElementById("nodeIntegration").selectedIndex = 0;
	document.getElementById("TypeData").selectedIndex = 0;
	document.getElementById("ActionData").innerHTML = "<option>Select Type First</option>";
	document.getElementById("actionDropdownContainer").style.display = "none";
	document.getElementById("manual").value = "";
	document.getElementById("automated").innerHTML = "";
	document.getElementById("manualInputField").style.display = "none";
	document.getElementById("alertInputField").style.display = "none";
}













function updategetAlertFiled() {
	var automated = $("#updateautomated").val();
	console.log("automated++++" + automated)
}


//  	function updateNodeData(){
//  		
//  			var l = window.location;
//  			var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//  			var serviceUrl = base_url + "/Playbook/updatePlaybookNode";
//  			$.ajax({
//  				type : 'POST',
//  				url : serviceUrl,
//  				data : "nodeName=" + $('#UpdateNodeName').val()
//  				       + "&sr_no=" + $("#Updateplaybookid").val()
//  						+ "&integration=" + $('#UpdateNodeIntegration').val()
//  						+ "&type=" + $('#UpdateTypeData').val()
//  						+ "&action=" + $('#UpdateActionData').val()
//                       + "&actionType="+ $('#UpdatefieldDropdown').val()
//                       + "&fieldManual="+$('#updatemanual').val()
//                       + "&fieldAutomation="+$('#updateautomated').val(),
//  				success : function(data) {
//  					
//  					if (data === "success") {
//  						Swal.fire({
//  							background : '#191c24',
//  							title : "Successful!",
//  							text : "Node Updated Successfully",
//  							type : "success",
//  							width : 300,	
//  							preConfirm: function() {
//  			                   window.location.href = base_url + "/dashboard/drawflow?id="+idValue+" ";
//  			               }
//  						})
//  					}
//
//  					else {
//
//  						Swal.fire({
//  							background : '#191c24',
//  							title : "Unsuccessful!",
//  							text : "Record not updated",
//  							type : "error",
//  							width : 300,
//  							height : 200,
//  							preConfirm: function() {
//  			                   window.location.href = base_url + "/dashboard/drawflow?id="+idValue+" ";
//  			               }
//  						})
//  					}
//  				}
//  			})
//  		}


function displayPlaybookComponent(drawflowid) {

	// alert("drawflowid::"+drawflowid)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getPlaybookComponentData";

	$
		.ajax({
			type: 'GET',
			url: serviceUrl,
			// dataType : 'JSON',
			data: "drawflowId=" + drawflowid,

		})
		.done(
			function(data) {

				console.log("dataaaaaaa:::" + data)

				var dataArray = JSON.parse(data);

				console.log("dataArray:::" + dataArray)
				addNodeToDrawFlow1(dataArray);


			})
}









function showInputeTestPlaybook() {
	var selectBox = document.getElementById("inputTest");
	var selectedValue = selectBox.value;

	if (selectedValue === "Custom") {
		$('#Id').parent().hide();
		$('#JSON').parent().show();
	} else if (selectedValue === "Insight") {
		$('#Id').parent().show();
		$('#JSON').parent().hide();
	}
}



function TestPlaybookRun() {
	// Redirect to your JSP page
	window.location.href = '/ScanPlus-SOAR/Playbook/TestPlaybook';
}



function displayPlaybookDatabase(drawflowid) {

	// alert("drawflowid::"+drawflowid)


	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/displayplaybookDatabase";

	$
		.ajax({
			type: 'GET',
			url: serviceUrl,
			// dataType : 'JSON',
			data: "drawflowId=" + drawflowid,

		})
		.done(
			function(data) {

				console.log("dataaaaaaa:::" + data)

				var dataArray = JSON.parse(data);

				console.log("dataArray:::" + dataArray)
				addNodeToDrawFlow1(dataArray);


			})
}


function actionActivitySubmit() {

	//	alert("INSIDE actionActivitySubmit")
	//	alert("fildsssss" + $('#customActionInput').val());
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/saveActionActivity";

	$
		.ajax({
			type: 'POST',
			url: serviceUrl,
			data: "action=" + $('#ActionActivity').val() + "&type="
				+ $('#actionActivityType').val() + "&fields="
				+ encodeURIComponent($('#actionActivityFields').val()) + "&command="
				+ $('#command').val()
		}).done(

			function(data) {
				//				alert("action activity " + data)
				if (data === "success") {
					Swal.fire({
						background: '#191c24',
						title: "Successful!",
						text: "Action Inserted !",
						type: "success",
						icon: "success",
						width: 300,
						showCancelButton: false,
						confirmButtonClass: "btn btn-success",
						cancelButtonClass: "btn btn-danger m-l-10",
						preConfirm: function() {
							window.location.href = base_url + "/dashboard/drawflow?id=" + idValue + " ";
						}
					})
				}
				else {
					Swal.fire({
						background: '#191c24',
						title: "Unsuccessful!",
						text: "Action not Inserted!",
						type: "error",
						icon: "error",
						width: 300,
						height: 200,
						preConfirm: function() {
							window.location.href = base_url + "/dashboard/drawflow?id=" + idValue + " ";
						}
					})
				}

			});

}



function reportActionActivity() {

	const actionActivityId = document.getElementById("ActionActivity").value.trim();
	const actionActivityType = document.getElementById("actionActivityType").value;
	const actionActivityFields = document.getElementById("actionActivityFields").value;
	const command = document.getElementById("command").value.trim();

	// Validation flags
	let isValid = true;
	let errorMessage = '';

	// Validate Action Activity ID (cannot be empty)
	if (actionActivityId === "") {
		isValid = false;
		errorMessage += 'Action Activity ID cannot be empty.\n';
		document.getElementById("ActionActivity").classList.add('error');
	} else {
		document.getElementById("ActionActivity").classList.remove('error');
	}

	// Validate Action Activity Type (must be selected)
	if (actionActivityType === "Select...") {
		isValid = false;
		errorMessage += 'Please select a valid Action Activity Type.\n';
		document.getElementById("actionActivityType").classList.add('error');
	} else {
		document.getElementById("actionActivityType").classList.remove('error');
	}

	// Validate Action Activity Fields (cannot be empty)
	if (actionActivityFields === "") {
		isValid = false;
		errorMessage += 'Action Activity Fields cannot be empty.\n';
		document.getElementById("actionActivityFields").classList.add('error');
	} else {
		document.getElementById("actionActivityFields").classList.remove('error');
	}

	// Validate Command (cannot be empty)
	if (command === "") {
		isValid = false;
		errorMessage += 'Command cannot be empty.\n';
		document.getElementById("command").classList.add('error');
	} else {
		document.getElementById("command").classList.remove('error');
	}

	// If validation fails, show an error alert
	if (!isValid) {
		Swal.fire({
			background: '#191c24',
			title: "Error!",
			text: errorMessage,
			icon: "error",
			width: 300
		});
		return false; // Stop the form submission
	}

	console.log("Form is valid. Proceeding with submission...");
	return true;

}







// function deleteNodeFromDatabase(nodeName) {
// //alert("Name:::"+nodeName+ "id"+id);
// var selectedId = $("#id1").val();
// swal({
// background : '#191c24',
// title : "Are you sure?",
// text : "You want to Delete this Playbook?",
// type : "warning",
// width : 350,
// height : 200,
// showCancelButton : !0,
// confirmButtonClass : "sweet-warning",
// cancelButtonClass : "sweet-cancel",
// confirmButtonText : "Yes",
//
// // className:'sweet-warning'
// }).then(
// function(result) {
// //alert(result)
// var l = window.location;
// var base_url = l.protocol + "//" + l.host + "/"
// + l.pathname.split('/')[1];
// var serviceUrl = base_url + "/Playbook/deletePlaybookNodeDatabase";
// // var serviceUrl = "deleteAppUser";
// $.ajax({
// type : 'POST',
// url : serviceUrl,
// data : "nodename=" + nodeName + "&id=" + selectedId
// }).done(
// function(data) {
// // alert(data);
// if (data === "SUCCESS") {zzzx
//
// swal({
// background : '#191c24',
// title : "Success !",
// text : "Record Delete",
// type : "SUCCESS",
// width : 300,
// height : 200,
// // showCancelButton: false,
// // confirmButtonClass: "btn btn-danger",
// // cancelButtonClass: "btn btn-danger
// // m-l-10",
// // confirmButtonText: "OK",
//
// buttons : false,
// allowOutsideClick : false,
// preConfirm : function() {
//
// var l = window.location;
// var base_url = l.protocol + "//"
// + l.host + "/"
// + l.pathname.split('/')[1];
// window.location.href = base_url
// + "/Playbook/CreatePlaybookWorkFlow";
// }
// });
// } else {
//
// swal({
// background : '#191c24',
// title : "Error!",
// text : "Somthing Went Wrong",
// type : "FAIL",
// width : 300,
// height : 200,
// // closeOnCancel: false,
// // showCancelButton: false,
// // confirmButtonClass: "btn btn-danger",
// // cancelButtonClass: "btn btn-danger
// // m-l-10",
// // confirmButtonText: "OK",
// buttons : false,
// allowOutsideClick : false,
// // }).then(
// // function(data) {
// preConfirm : function() {
// var l = window.location;
// var base_url = l.protocol + "//"
// + l.host + "/"
// + l.pathname.split('/')[1];
// window.location.href = base_url
// + "/Playbook/CreatePlaybookWorkFlow";
// }
// });
// }
//
// });
// }, function(dismiss) {
// // dismiss can be "cancel" | "close" | "outside"
// location.reload();
// });
// }


function openActionActivity() {
	//	alert("inside")
	$('#ActionActivity12').modal("show");

}


function PlaybookRunTest() {

	const drawflowDiv = document.getElementById("drawflow");
	const cliOutputDiv = document.getElementById("cli-output");
	const jsonData = document.getElementById('JSON').value; // Get JSON from textarea
	const spinner = document.getElementById("headerspinner10");

	// Parse JSON to validate it
	let requestBody;
	try {
		requestBody = JSON.parse(jsonData); // Parse JSON input
	} catch (error) {
		appendToCLI("Invalid JSON format: " + error.message + "\n");
		return;
	}

	// Show the spinner when the test starts
	spinner.style.display = "inline-block";

	// Adjust the size of drawflow
	drawflowDiv.classList.add("shrink-drawflow");

	// Show CLI output and the close button
	cliOutputDiv.style.display = "block";
	cliOutputDiv.classList.add("show-cli");

	// Clear previous output and set up the close button
	cliOutputDiv.innerHTML = `
        <button id="close-cli" onclick="closeCLI()">&#10006;</button>
        <pre id="cli-content"></pre>
    `;

	// Simulate CLI output
	appendToCLI("Initializing tests...\n");

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Soar/sendRequestofRunTestPlaybook";

	// Send the request using POST
	$.ajax({
		url: serviceUrl,
		type: 'POST',
		contentType: 'application/json',
		data: JSON.stringify(requestBody),
		success: function(data) {

			let parsedData;
			if (typeof data === 'string') {
				try {
					parsedData = JSON.parse(data); // Parse the string into an array of objects
				} catch (error) {
					console.error("Failed to parse data:", error);
					return; // Exit if parsing fails
				}
			} else {
				parsedData = data; // If it's already an object, use it directly
			}

			// Access the first item in the array and get playbookName
			if (Array.isArray(parsedData) && parsedData.length > 0) {
				let playbookName = parsedData[0].playbookName || "Unknown Playbook"; // Fallback if playbookName is missing

				// Append the playbook name to the CLI output
				appendToCLI(`<span class="response">${playbookName} - (RUN TEST)</span><br>`);
			}
			// Check the response and process data
			processServerResponse(data);

			// Hide the spinner
			spinner.style.display = "none";

			// Close the modal after receiving the response
			$('#testplaybook').modal('hide');
		},
		error: function(jqXHR, textStatus, errorThrown) {
			appendToCLI("Error: " + textStatus + " - " + errorThrown + "\n");

			// Hide the spinner on error
			spinner.style.display = "none";
		}
	});
}

function processServerResponse(data) {
	if (typeof data === 'string') {
		try {
			data = JSON.parse(data); // Parse the string into an object
		} catch (error) {
			return; // Exit if parsing fails
		}
	}
	if (typeof data === 'object' && data !== null) {
		if (Array.isArray(data) && data.length > 0) {
			data.forEach(item => {

				if (item.hasOwnProperty('hostip')) {
					appendToCLI(`<span class="response-code">Hostip:</span> ${item.hostip}<br><br>`);
				}

				appendToCLI(`<span class="action">Action:</span> ${item.Action}<br>`);
				appendToCLI(`<span class="status">Status:</span> ${item.Status}<br>`);
				appendToCLI(`<span class="response-code">Response Code:</span> ${item.ResponseCode}<br><br>`);
			});
		} else {
			appendToCLI(`<span class="action">Action:</span> ${item.Action}<br>`);
			appendToCLI(`<span class="status">Status:</span> ${item.Status}<br>`);
			appendToCLI(`<span class="response-code">Response Code:</span> ${item.ResponseCode}<br><br>`);
		}
	}
}

function appendToCLI(message) {
	const cliOutputDiv = document.getElementById("cli-content");
	cliOutputDiv.innerHTML += message;
	cliOutputDiv.scrollTop = cliOutputDiv.scrollHeight;
}


function closeCLI() {
	const drawflowDiv = document.getElementById("drawflow");
	const cliOutputDiv = document.getElementById("cli-output");

	drawflowDiv.classList.remove("shrink-drawflow");
	cliOutputDiv.style.display = "none";
	cliOutputDiv.classList.remove("show-cli");
}

function testplatbookmodal() {

	// alert("idValue:::"+id)

	$('#testplaybook').modal("show");
	//	var selectedId = $("#id1").val();
	//	// alert("selectedId:::::::::::"+selectedId)
	//    var l = window.location;
	//    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	//    var serviceUrl = base_url + "/Playbook/getPlaybookDataList";
	//
	//    $.ajax({
	//        type: 'POST',
	//        url: serviceUrl,
	//        dataType: 'json',
	//        data: 'id=' + selectedId,
	//    })
	//    .done(function (data) {
	//        // alert(JSON.stringify(data));
	//
	//        if ($.isArray(data) && data.length > 0) {
	//            var parsedState = $.parseJSON(data[0].PlaybookData);
	//
	//           console.log("parsedState"+parsedState)
	//            editor.import(parsedState);
	//
	//            var playbookName = data[0].PlaybookName;
	//
	//            // Update playbook name in the UI
	//            $("#JSON").text(playbookName);
	//            
	//        } else {
	//            console.error("Invalid data format or empty array.");
	//        }
	//    })
	//    .fail(function (error) {
	//        console.error('Error retrieving playbook data:', error);
	//    });
}


function TestPlaybookRun() {
	// Show the spinner
	document.getElementById("headerspinner10").style.display = "inline-block";

	var jsonValue = document.getElementById("JSON").value.trim();

	// Construct the base URL
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

	// Construct the final URL with JSON value as query parameter
	var finalUrl = base_url + "/Playbook/TestPlaybook?playbookName=" + jsonValue;

	// Redirect to the playbook test endpoint with the JSON value
	window.location.href = finalUrl;

	// Optionally, you can hide the spinner after a delay or when the page loads
	// For example, after 3 seconds (adjust as needed)
	setTimeout(function() {
		document.getElementById("headerspinner10").style.display = "none";
	}, 120000);
}

//function getfeilds() {
//
//	var l = window.location;
//	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//	var serviceUrl = base_url + "/dashboard/getfieldnames";
//
//	$.ajax({
//		type: 'POST',
//		url: serviceUrl,
//		dataType: 'json',
//	}).done(function(data) {
//		alert(JSON.stringify(data))
//		console.log("ststud:::::: " + JSON.stringify(data));
//
//		const allKeysSet = new Set();
//
//		for (let i = 0; i < data.length; i++) {
//			collectKeys(data[i], allKeysSet);
//		}
//
//		var allKeys1 = Array.from(allKeysSet);
//
//		// Loop through each dropdown with class "Criteriaselected"
//		$('.Criteriaselected').each(function() {
//			var selectElement = $(this);
//
//			// Clear existing options
//			selectElement.empty();
//
//			// Add default option
//			var defaultOption = $('<option>').val('-1').text('Select').prop('selected', true);
//			selectElement.append(defaultOption);
//
//			// Add options from the JSON data
//			allKeys1.forEach(function(event) {
//				var optionElement = $('<option>').val(event).text(event);
//				selectElement.append(optionElement);
//			});
//		});
//	});
//
//
//}



function getfeilds() {
	console.log("▶ Inside getfeilds()");

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/getfieldnames";

	console.log("📡 API URL:", serviceUrl);

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		contentType: "application/json",
		dataType: 'json',
	}).done(function(data) {
		console.log("✅ Data received:", data);

		const allKeysSet = new Set();
		for (let i = 0; i < data.length; i++) {
			collectKeys(data[i], allKeysSet);
		}

		var allKeys = Array.from(allKeysSet);

		var dropdown = $("#actionActivityFields");
		dropdown.empty(); // Clear existing options
		dropdown.append($('<option>', { value: -1, text: "Select Field..." }));

		allKeys.forEach(function(key) {
			dropdown.append($('<option>', { value: key, text: key }));
		});

		console.log("✅ Dropdown updated successfully");

	}).fail(function(jqXHR, textStatus, errorThrown) {
		console.error("❌ AJAX error:", textStatus, errorThrown);
	});
}

// Recursive function to collect unique keys
function collectKeys(obj, keySet) {
	for (let key in obj) {
		keySet.add(key);
		if (typeof obj[key] === 'object' && obj[key] !== null) {
			collectKeys(obj[key], keySet);
		}
	}
}


// Function to collect all unique keys from the JSON structure
//function collectKeys(obj, keysSet, prefix = '') {
//	// Traverse each key in the object
//	for (let key in obj) {
//		if (obj.hasOwnProperty(key)) {
//			if (typeof obj[key] === 'object' && obj[key] !== null) {
//				// For nested objects, add the parent key and continue flattening
//				collectKeys(obj[key], keysSet, prefix + key + ".");
//			} else {
//				// Add the key with its full path (e.g., winlog.process.thread.id)
//				// Check if prefix is added correctly without double prefixing (e.g., winlog.winlog)
//				if (prefix !== '' && !prefix.endsWith('.')) {
//					keysSet.add(prefix + '.' + key);
//				} else {
//					keysSet.add(prefix + key);
//				}
//			}
//		}
//	}
//}




function getActionList() {

	data = ["Firewall Enable", "IP Address Block", "User Account Block", "Block File", "Isolated Endpoint"];
	var html = "<option value=''>-- Please Select --</option>";
	for (var i = 0; i < data.length; i++) {
		var value = data[i];
		html += '<option value="' + value + '">' + value + '</option>';
	}

	$("#ActionActivity").html(html); // Update the select

	$('#ActionActivity').select2({
		placeholder: 'Select or type action...',
		tags: true,
		allowClear: true,
		selectOnClose: true,
		dropdownParent: $('#ActionActivity12') // important
	});
}