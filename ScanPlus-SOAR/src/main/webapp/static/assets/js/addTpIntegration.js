
function Save() {


	if (!ValidateData()) {
		event.preventDefault();

	} else {

		//		swal({
		//			background: '#191c24',
		//			title: "Successful!",
		//			text: "Backup Configured Successfully!",
		//			type: "success",
		//			width: 300,
		//			// showCancelButton: false,
		//			// confirmButtonClass: "btn btn-danger",
		//			// cancelButtonClass: "btn btn-danger m-l-10",
		//			// confirmButtonText: "OK",
		//			buttons: false,
		//			allowOutsideClick: false,
		//			// }).then(function (data) {
		//			preConfirm: function() {
		//				var l = window.location;
		//				var base_url = l.protocol + "//" + l.host + "/"
		//					+ l.pathname.split('/')[1];
		//				window.location.href = base_url + "/admin/backupdata";
		//			}
		//		});

		addIntegration();
	}


}




var ValidateData = function() {

	indexError = 0;

	if ($('#applicationName').val() === '') {
		callToolTip5555('applicationName', 'show');
		if (indexError === 0) { }
		indexError = indexError + 1;
	}


	if ($('#APIurl').val() === '') {
		callToolTip5555('APIurl', 'show');
		if (indexError === 0) { }
		indexError = indexError + 1;
	}

	if ($('#APIkey').val() === '') {
		callToolTip5555('APIkey', 'show');
		if (indexError === 0) { }
		indexError = indexError + 1;
	}

	if ($('#usernameApp').val() === '') {
		callToolTip5555('usernameApp', 'show');
		if (indexError === 0) { }
		indexError = indexError + 1;
	}

	if ($('#passwordApp').val() === '') {
		callToolTip5555('passwordApp', 'show');
		if (indexError === 0) { }
		indexError = indexError + 1;
	}

	if ($('#scanning').val() === '') {
		callToolTip5555('scanning', 'show');
		if (indexError === 0) { }
		indexError = indexError + 1;
	}

	if (indexError > 0) {
		return false;
	} else {
		return true;
	}
};
var callToolTip5555 = function(fieldName, status) {

	if (fieldName === "applicationName") {
		var errorMessage = "<span>Please Enter Application Name<span>";
	} else if (fieldName === "APIurl") {
		var errorMessage = "<span>Please Enter API URL<span>";
	} else if (fieldName === "APIkey") {
		var errorMessage = "<span>Please Enter API Key<span>";
	} else if (fieldName === "usernameApp") {
		var errorMessage = "<span>Enter Username<span>";
	} else if (fieldName === "passwordApp") {
		var errorMessage = "<span>Please Enter Password<span>";
	} else if (fieldName === "scanning") {
		var errorMessage = "<span>Please Select Scanning<span>";
	}

	$("#" + fieldName).tooltip({
		trigger: 'manual',
		placement: 'top',
		title: errorMessage,
		animation: true,
		delay: 1000,
		html: true
	});


	if (status === "show") {
		$("#" + fieldName).tooltip('show');
	} else {
		$("#" + fieldName).tooltip('hide');
	}

};





function addIntegration() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	//	var serviceUrl = base_url + "/admin/saveTpConnector";
	var serviceUrl = base_url + "/admin/saveTpIntegration";

	$.ajax(
		{
			type: 'POST',
			url: serviceUrl,
			//	dataType : 'json',
			data: "applicationName=" + encodeURIComponent($('#applicationName').val())
				+ "&apiUrl=" + encodeURIComponent($('#APIurl').val())
				+ "&apiKey=" + encodeURIComponent($('#APIkey').val())
				+ "&usernameApp=" + $('#usernameApp').val()
				+ "&passwordApp=" + $('#passwordApp').val()
				+ "&scanning=" + $('#scanning').val()

		}).done(function(data) {

			//			$('#headerspinneradd').hide();

			console.log("success data" + data);
			if (data == 'success') {
				swal({
					background: '#191c24',
					title: "Successful!",
					text: "Record Inserted successfully!",
					type: "success",
					width: 300,
					// showCancelButton: false,
					// confirmButtonClass: "btn btn-danger",
					// cancelButtonClass: "btn btn-danger m-l-10",
					// confirmButtonText: "OK",
					buttons: false,
					allowOutsideClick: false,
					// }).then(function (data) {
					preConfirm: function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
							+ l.pathname.split('/')[1];
						window.location.href = base_url + "/admin/AddTpIntegration";
					}
				});
			}
			else if (data == 'Duplicate found') {
				swal({
					background: '#191c24',
					title: "Duplicate!",
					text: "Device Already Exists!",
					type: "warning",
					width: 300,

					buttons: false,
					allowOutsideClick: false,
					// }).then(function (data) {
					preConfirm: function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
							+ l.pathname.split('/')[1];
						window.location.href = base_url + "/admin/AddTpIntegration";
					}
				});
			}



			else {
				swal({
					background: '#191c24',
					title: "Error!",
					text: "Record not Inserted!",
					type: "error",
					width: 300,
					// showCancelButton: false,
					// confirmButtonClass: "btn btn-danger",
					// cancelButtonClass: "btn btn-danger m-l-10",
					// confirmButtonText: "OK",
					buttons: false,
					allowOutsideClick: false,
					// }).then(function (data) {
					preConfirm: function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
							+ l.pathname.split('/')[1];
						window.location.href = base_url + "/admin/AddTpIntegration";
					}
				});
			}

		})

	//
	//
	//		});
}



$('#applicationName').on('focus', function() {
	callToolTip5555('applicationName', 'hide');
});

$('#APIurl').on('focus', function() {
	callToolTip5555('APIurl', 'hide');
});

$('#APIkey').on('focus', function() {
	callToolTip5555('APIkey', 'hide');
});

$('#usernameApp').on('focus', function() {
	callToolTip5555('usernameApp', 'hide');
});

$('#passwordApp').on('focus', function() {
	callToolTip5555('passwordApp', 'hide');
});

$('#scanning').on('focus', function() {
	callToolTip5555('scanning', 'hide');
});



function addRow() {


	const tableBody = document.querySelector("#data-table tbody");
	const placeholders = ['Enter Parameter', 'Enter Value'];

	// Create a new row
	const newRow = tableBody.insertRow();

	for (let i = 0; i <= 1; i++) {

		const cell = newRow.insertCell();

		const input = document.createElement('input');
		input.classList.add('form-control');
		input.placeholder = placeholders[i];

		input.type = 'text';
		//	    input.oninput = function () {
		//		 this.value = this.value.replace(/[^0-9]/g, '');	       

		cell.appendChild(input);
		//	    }
	}

	// Add the delete button to the last cell
	const deleteCell = newRow.insertCell();
	const deleteButton = document.createElement('button');
	deleteButton.textContent = 'Delete';
	deleteButton.onclick = function() {
		deleteRow(deleteButton);
	};
	deleteButton.classList.add('btn', 'btn-danger');
	deleteButton.style.marginLeft = '12%';
	deleteCell.appendChild(deleteButton);

}




function deleteRow(button) {
	const row = button.closest('tr');
	row.remove();
}

