window.onload = function() {

	$("#Ad_Port").val("389");

	adIntegrationReport();

}

$("#reset_btn").click(function() {
	callToolTip122('Ad_username', 'destroy');
	callToolTip122('Ad_Password', 'destroy');
	callToolTip122('Ad_Hostname', 'destroy');
	callToolTip122('Ad_Port', 'destroy');
	callToolTip122('Ad_DomainName', 'destroy');

	$('#Ad_username').val("");
	$('#Ad_Password').val("");
	$('#Ad_Hostname').val("");
	$('#Ad_Port').val("389");
	$('#Ad_DomainName').val("");
}).show();

$("#Submit_Authenticator").click(function() {
	if (!Branch2()) {
		event.preventDefault();
	} else {
		adintegration();
	}
}).show();

var adintegration = function() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	serviceUrl = base_url + "/adintergartion/adddetails";
	$('#spinner').show();
	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				data : "username=" + $('#Ad_username').val() + "&password="
						+ $('#Ad_Password').val() + "&hostname="
						+ $('#Ad_Hostname').val() + "&portno="
						+ $('#Ad_Port').val() + "&domainname="
						+ $('#Ad_DomainName').val()

			}).done(
			function(data) {
				$('#spinner').hide();
				if (data == "success") {
					swal({
						title : "Successfully!",
						text : "Authenticator added",
						type : "success",
						width : 300,
						height : 200,
						showCancelButton : !0,
						confirmButtonClass : "btn btn-success",
						cancelButtonClass : "btn btn-danger m-l-10",
						confirmButtonText : "OK",
						preConfirm : function() {
							var l = window.location;
							var base_url = l.protocol + "//" + l.host + "/"
									+ l.pathname.split('/')[1];
							window.location.href = base_url
									+ "/adintergartion/ADIntergartion";
						}
					})
				} else {
					swal({
						title : "Fail!",
						text : "Fail to authenticate",
						type : "error",
						width : 300,
						height : 200,
						showCancelButton : !0,
						confirmButtonClass : "btn btn-success",
						cancelButtonClass : "btn btn-danger m-l-10",
						confirmButtonText : "OK",
					})
				}
			});
}

var callToolTip122 = function(fieldName, status) {
	if (fieldName == "Ad_username") {
		var errorMessage = "<span>Please Enter Username<span>";
	} else if (fieldName == "Ad_Password") {
		var errorMessage = "<span>Please Enter Password<span>";
	} else if (fieldName == "Ad_Hostname") {
		var errorMessage = "<span>Please Enter AD(Host or Ip)<span>";
	} else if (fieldName == "Ad_Port") {
		var errorMessage = "<span>Please Enter Port Number<span>";
	} else if (fieldName == "Ad_DomainName") {
		var errorMessage = "<span>Please Enter Domain Name<span>";
	} else if (fieldName == "searchQuery") {
		var errorMessage = "<span>Please Enter Search Query<span>";
	}
	$("#" + fieldName).tooltip({
		trigger : 'manual',
		placement : 'top',
		title : errorMessage,
		animation : true,
		delay : 1000,
		html : true
	});

	if (status == "show") {
		$("#" + fieldName).tooltip('show');
	} else {
		$("#" + fieldName).tooltip('hide');
	}
}

var Branch2 = function() {

	indexError = 0;

	if ($('#Ad_username').val().trim() === '') {
		callToolTip122('Ad_username', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#Ad_Password').val().trim() === '') {
		callToolTip122('Ad_Password', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#Ad_Hostname').val().trim() === '') {
		callToolTip122('Ad_Hostname', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#Ad_Port').val().trim() === '') {
		callToolTip122('Ad_Port', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#Ad_DomainName').val().trim() === '') {
		callToolTip122('Ad_DomainName', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	// if ($('#searchQuery').val().trim() === '') {
	// callToolTip122('searchQuery', 'show');
	// if (indexError == 0) {
	//
	// }
	// indexError = indexError + 1;
	// }

	if (indexError > 0) {
		//console.log("return false");
		return false;

	} else {
		//console.log("return true");
		return true;
	}
}

$('#Ad_username').on('focusout', function() {
	callToolTip122('Ad_username', 'destroy');
	var usertype = $('#Ad_username').val();

	if (usertype == "") {
		callToolTip122('Ad_username', 'show');
	} else {
		callToolTip122('Ad_username', 'hide');
	}

});
$('#Ad_Password').on('focusout', function() {
	callToolTip122('Ad_Password', 'destroy');
	var usertype = $('#Ad_Password').val();

	if (usertype == "") {
		callToolTip122('Ad_Password', 'show');
	} else {
		callToolTip122('Ad_Password', 'hide');
	}

});
$('#Ad_Hostname').on('focusout', function() {
	callToolTip122('Ad_Hostname', 'destroy');
	var usertype = $('#Ad_Hostname').val();

	if (usertype == "") {
		callToolTip122('Ad_Hostname', 'show');
	} else {
		callToolTip122('Ad_Hostname', 'hide');
	}

});
$('#Ad_Port').on('focusout', function() {
	callToolTip122('Ad_Port', 'destroy');
	var usertype = $('#Ad_Port').val();

	if (usertype == "") {
		callToolTip122('Ad_Port', 'show');
	} else {
		callToolTip122('Ad_Port', 'hide');
	}

});
$('#Ad_DomainName').on('focusout', function() {
	callToolTip122('Ad_DomainName', 'destroy');
	var usertype = $('#Ad_DomainName').val();

	if (usertype == "") {
		callToolTip122('Ad_DomainName', 'show');
	} else {
		callToolTip122('Ad_DomainName', 'hide');
	}

});

$('#Ad_username').on('focus', function() {
	callToolTip122('Ad_username', 'destroy');
});
$('#Ad_Password').on('focus', function() {
	callToolTip122('Ad_Password', 'destroy');
});
$('#Ad_Hostname').on('focus', function() {
	callToolTip122('Ad_Hostname', 'destroy');
});
$('#Ad_Port').on('focus', function() {
	callToolTip122('Ad_Port', 'destroy');
});
$('#Ad_DomainName').on('focus', function() {
	callToolTip122('Ad_DomainName', 'destroy');
});

$("#Ad_test").click(function() {
	if (!Branch2()) {
		event.preventDefault();
	} else if (Branch2()) {

		adtest();
	}

})

function adtest() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/adintergartion/adintegtest";
	$('#spinnertest').show();

	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				data : "username=" + $('#Ad_username').val() + "&password="
						+ $('#Ad_Password').val() + "&hostname="
						+ $('#Ad_Hostname').val()
						// + "&port=" + $('#port').val()
						+ "&domainname=" + $('#Ad_DomainName').val()

			}).done(function(data) {
		$('#spinnertest').hide();
		// //alert(data)
		if (data == "success") {
			swal({
				title : "Successful!",
				text : "Authentication tested successfully",
				type : "success",
				width : 300,
				height : 200,
				showCancelButton : !0,
				confirmButtonClass : "btn btn-success",
				cancelButtonClass : "btn btn-danger m-l-10",
				confirmButtonText : "OK",
			})

		} else if (data == "error") {
			swal({
				title : "Error!",
				text : "Failed to test auth with provided configuration",
				type : "warning",
				width : 300,
				height : 200,
				showCancelButton : !0,
				confirmButtonClass : "btn btn-danger",
				cancelButtonClass : "btn btn-danger m-l-10",
				confirmButtonText : "OK",
			})

		}

	})
}

function adIntegrationReport() {
	// //alert("inside nonActiveAgentReport");
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/adintergartion/ADIntegrationReport";

	$.ajax({

		url : serviceUrl,
		type : 'POST',
		dataType : 'JSON'

	}).done(function(data) {

		$('#Listing_Copy').bootstrapTable("destroy");
		$("#Listing_Copy").bootstrapTable({
			data : data,
			

		});

	});
}

function deleteAD(id) {
	// //alert(id)

	swal({
		title : "Are you sure?",
		text : "You want to delete?",
		type : "warning",
		width : 350,
		height : 200,
		showCancelButton : !0,
		confirmButtonClass : "btn btn-success",
		cancelButtonClass : "btn btn-danger m-l-10",
		confirmButtonText : "Yes, Delete it!"
	})
			.then(
					function() {

						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
								+ l.pathname.split('/')[1];
						var serviceUrl = base_url + "/adintergartion/deleteAD";

						$
								.ajax({
									type : 'POST',
									url : serviceUrl,
									data : 'id=' + id

								})
								.done(
										function(data) {

											if (data === "success") {
												swal({
													title : "Delete!",
													text : "Record Deleted",
													type : "success",
													width : 300,
													height : 200,
													showCancelButton : !0,
													confirmButtonClass : "btn btn-danger",
													cancelButtonClass : "btn btn-danger m-l-10",
													preConfirm : function() {
														var l = window.location;
														var base_url = l.protocol
																+ "//"
																+ l.host
																+ "/"
																+ l.pathname
																		.split('/')[1];
														window.location.href = base_url
																+ "/adintergartion/ADIntergartion";
													}
												})
											} else if (data === "fail") {
												swal({
													title : "fail!",
													text : "Failed to Delete File",
													type : "error",
													width : 300,
													height : 200,
													showCancelButton : !0,
													confirmButtonClass : "btn btn-danger",
													cancelButtonClass : "btn btn-danger m-l-10",
													preConfirm : function() {
														var l = window.location;
														var base_url = l.protocol
																+ "//"
																+ l.host
																+ "/"
																+ l.pathname
																		.split('/')[1];
														window.location.href = base_url
																+ "/adintergartion/ADIntergartion";
													}

												})

											}
										});
					})
}

// $("#sync_ad").click(function() {
// if (!Branch2()) {
// event.preventDefault();
// } else if (Branch2()) {
//
// syncAdUser();
// }
//
// })

var validation = function() {

	indexError = 0;

	if ($('#searchQuery').val().trim() === '') {
		callToolTip01('searchQuery', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}

	if (indexError > 0) {
		//console.log("return false");
		return false;

	} else {
		//console.log("return true");
		return true;
	}
}

var callToolTip01 = function(fieldName, status) {
	if (fieldName == "searchQuery") {
		var errorMessage = "<span>Please Enter Search Query<span>";
	}
	$("#" + fieldName).tooltip({
		trigger : 'manual',
		placement : 'top',
		title : errorMessage,
		animation : true,
		delay : 1000,
		html : true
	});

	if (status == "show") {
		$("#" + fieldName).tooltip('show');
	} else {
		$("#" + fieldName).tooltip('hide');
	}
}

$('#searchQuery').on('focus', function() {
	callToolTip01('searchQuery', 'destroy');
});

$('#searchQuery').on('focusout', function() {
	callToolTip01('searchQuery', 'destroy');
	var usertype = $('#searchQuery').val();

	if (usertype == "") {
		callToolTip01('searchQuery', 'show');
	} else {
		callToolTip01('searchQuery', 'hide');
	}

});

function syncAdUser(host, port, domainName, username, password, counter) {
	$("#" + counter).show();

	$("#hiddenhost").val(host);
	$("#hiddenport").val(port);
	$("#hiddendomainName").val(domainName);
	$("#hiddenusername").val(username);
	$("#hiddenpassword").val(password);

	$("#searchQueryModel").modal('show');
	$("#" + counter).hide();
}

$("#submit_btn_Search").click(function() {
	if (!validation()) {
		event.preventDefault();
	} else if (validation()) {
		syncAdUserFinal();
	}
})

function syncAdUserFinal() {
	$("#spinnerSearch").show();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/adintergartion/syncADUsers";
	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				dataType : 'JSON',
				data : "username=" + $('#hiddenusername').val() + "&password="
						+ $('#hiddenpassword').val() + "&hostname="
						+ $('#hiddenhost').val() + "&port="
						+ $('#hiddenport').val() + "&domainname="
						+ $('#hiddendomainName').val() + "&searchQuery="
						+ $("#searchQuery").val(),

			}).done(
			function(data) {
				$("#spinnerSearch").hide();
				if (data[0] === 'ADFAIL') {
					swal({
						title : "Fail!",
						text : data[1],
						type : "error",
						width : 300,
						height : 200,
						showCancelButton : !0,
						confirmButtonClass : "btn btn-danger",
						cancelButtonClass : "btn btn-danger m-l-10",
						preConfirm : function() {
							var l = window.location;
							var base_url = l.protocol + "//" + l.host + "/"
									+ l.pathname.split('/')[1];
							window.location.href = base_url
									+ "/adintergartion/ADIntergartion";
						}

					})
				} else {
					$('#modal-ADUSer').modal('show');
					$('#Listing_Copy_Users').bootstrapTable("destroy");
					$("#Listing_Copy_Users").bootstrapTable({
						data : data
					});
				}
			});
}

$("#submit-sync").click(
		function() {
			var myObject = null;
			var searchVal = [];
			var count = 0;
			$('#Listing_Copy_Users').find('[type="checkbox"]:checked').map(
					function() {

						var ip = $(this).closest('tr').find('td:nth-child(2)')
								.text();
						if (ip === null || ip === "" || ip.length === 0) {

						} else {
							count++;
							myObject = new Object();

							var username = $(this).closest('tr').find(
									'td:nth-child(3)').text();
							var sr_no = $(this).closest('tr').find(
									'td:nth-child(10)').text();
							userprofile = $("#" + sr_no).val();
//							//alert(userprofile)
							var email = $(this).closest('tr').find(
									'td:nth-child(4)').text();

							var contact = $(this).closest('tr').find(
									'td:nth-child(5)').text();

							var employeeid = $(this).closest('tr').find(
									'td:nth-child(6)').text();

							var ou = $(this).closest('tr').find(
									'td:nth-child(7)').text();

							var accountcontroll = $(this).closest('tr').find(
									'td:nth-child(8)').text();

							var memberOf = $(this).closest('tr').find(
									'td:nth-child(9)').text();

							myObject.userprofile = userprofile;
							myObject.username = username;
							myObject.email = email;
							myObject.contact = contact;
							myObject.employeeid = employeeid;
							myObject.ou = ou;
							myObject.accountcontroll = accountcontroll;
							myObject.memberOf = memberOf;
							searchVal.push(myObject);
						}

					})

			var userString = JSON.stringify(searchVal);
			// //alert(userString);
			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/"
					+ l.pathname.split('/')[1];
			var serviceUrl = base_url + "/adintergartion/saveADUsers";
			$.ajax(
					{
						type : 'POST',
						url : serviceUrl,
						data : "username=" + $('#Ad_username').val()
								+ "&password=" + $('#Ad_Password').val()
								+ "&hostname=" + $('#Ad_Hostname').val()
								+ "&port=" + $('#Ad_Port').val()
								+ "&domainname=" + $('#Ad_DomainName').val()
								+ "&aduserString=" + userString

					}).done(
					function(data) {
						var total = data.substring(0, data.indexOf('#'));
						var totalsuccess = data.substring(
								data.indexOf('#') + 1, data.indexOf('~'));
						var totalduplicate = data.substring(
								data.indexOf('~') + 1, data.indexOf('@'));
						var totalfail = data.substring(data.indexOf('@') + 1);

						swal({
							title : "Success!",
							text : "Total= " + total + " Success= "
									+ totalsuccess + " Duplicate= "
									+ totalduplicate + " Fail= " + totalfail,
							type : "success",
							width : 300,
							height : 200,
							showCancelButton : !0,
							confirmButtonClass : "btn btn-danger",
							cancelButtonClass : "btn btn-danger m-l-10",
							preConfirm : function() {
								var l = window.location;
								var base_url = l.protocol + "//" + l.host + "/"
										+ l.pathname.split('/')[1];
								window.location.href = base_url
										+ "/adintergartion/ADIntergartion";
							}
						})

					});

		});
