window.onload = function() {
	showallcasess12()
	// showallcasess();
	get();
	// statuscheck();

};

function submitplaybook() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/soarplaybooks";
	window.location.href = serviceUrl;

}

function showallcasess12() {

	// var checkbox1 = document.getElementById("flexSwitchCheckChecked");
	// checkbox1.checked = true;

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/showallplaybook123";

	$
			.ajax({
				type : 'GET',
				url : serviceUrl,
				dataType : 'JSON',

			})
			.done(
					function(data) {
						// alert(JSON.stringify(data))
						// console.log(JSON.stringify(data))
						// alert(document.getElementById("flexSwitchCheckChecked").checked
						// = true)
						// = true)
						let length = data.length;
						// console.log("length :::"+length);
						var finalhtml = "";
						for (let i = 0; i < length; i++) {
							// let length1 = data[i].length;
							var srno = data[i].srno;
							var action = data[i].action;
							var description1 = data[i].description;
							var procedure = data[i].procedure;
							var other = data[i].other;
							var playbookname = data[i].playbookname;
							var status = data[i].status;

							var pattern = /(\d+\.[^\d]+)/g;
							// Create an array to store the matches for each
							// description
							var description = "";
							// Use the RegExp `exec` method to find all matches
							// in the description
							var match;
							while ((match = pattern.exec(description1)) !== null) {
								description += match[0] + "<br>";
							}

							var html = "";
							html += '<div class="swiper-slide" style="overflow-y: auto; height: 400px;">';
							html += '<div class="card-hover-shadow-2x  card" >';
							html += '<div class="card-header-tab card-header">';
							// html += '<div class="card-header-title
							// font-size-lg text-capitalize
							// font-weight-normal"><i class="fa
							// fa-tasks"></i>&nbsp;PlayBook&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<em
							// class="fa fa-pencil" onclick="updateplaybook(\''
							// + data[i].srno + '\')"></em></div>';
							html += '<div class="card-header-title font-size-lg text-capitalize font-weight-normal"> <div class="pull-left"> <i class="fa fa-tasks"></i>&nbsp;PlayBook&nbsp;&nbsp; </div> <div class="pull-right"><input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckChecked_'
									+ i + '" ';
							html += 'onclick="checkedFunction(\''
									+ data[i].playbookname
									+ '\', \'flexSwitchCheckChecked_' + i
									+ '\' )" ';
							if (status === "enable") {
								html += 'checked'; // If action is "enabled",
								// set the checkbox as
								// checked
							}

							html += '> &nbsp;&nbsp;<em class="fa fa-eye" style="cursor: pointer;" onclick="viewplaybook(\''
									+ data[i].srno
									+ '\')"></em>&nbsp;&nbsp;<em class="fa fa-pencil" style="cursor: pointer;" onclick="updateplaybook(\''
									+ data[i].srno
									+ '\')"></em>&nbsp;&nbsp;<em class="fas fa-trash-alt" style="cursor: pointer;" onclick="deleteplaybook(\''
									+ data[i].srno + '\')"></em></div></div>';

							html += '</div>';
							html += '<div class="scroll-area-sm">';
							html += '<perfect-scrollbar class="ps-show-limits">';
							html += '<div style="position: static;" class="ps ps--active-y">';
							html += '<div class="ps-content">';
							html += '<ul class=" list-group list-group-flush">';
							html += '<li class="list-group-item">';
							html += '<div class="todo-indicator bg-warning"></div>';
							html += '<div class="widget-content p-0">';
							html += '<div class="widget-content-wrapper">';
							html += '<div class="widget-content-left">';
							html += '<div class="widget-heading pull-left">Name : '
									+ playbookname + '';
							html += '</div>';
							html += '</div></div></div>	</div></li>';
							html += '<li class="list-group-item">';
							html += '<div class="todo-indicator bg-primary"></div>';
							html += '<div class="widget-content p-0">';
							html += '<div class="widget-content-wrapper">';
							html += '<div class="widget-content-left flex2">';
							html += '<div class="widget-heading" style="text-align: left;">Description : '
									+ '</div>';
							html += '<div class="widget-subheading">'
									+ description1 + '';

							// html += '<div class="widget-subheading">'+
							// description + '</div>';

							html += '</div></div></div></li>';
							html += '<li class="list-group-item">';
							html += '<div class="todo-indicator bg-info"></div>';
							html += '	<div class="widget-content p-0">';
							html += '<div class="widget-content-wrapper">';
							html += '<div class="widget-content-left">';
							html += '<div class="widget-heading pull-left">Action: '
									+ '</div><br>';
							html += '<div class="widget-subheading">' + action
									+ '</div></div></div></div></li>';
							html += '<li class="list-group-item">';
							html += '<div class="todo-indicator bg-success"></div>';
							html += '<div class="widget-content p-0">';
							html += '<div class="widget-content-wrapper"><div class="widget-content-left flex2">';
							html += '<div class="widget-heading pull-left">Procedure: '
									+ '</div><br>';
							html += '	<div class="widget-subheading">'
									+ procedure + '</div>';
							html += '</div>		</div></div></li>';
							html += '<li class="list-group-item">';
							html += '<div class="todo-indicator bg-success"></div>';
							html += '<div class="widget-content p-0">';
							html += '<div class="widget-content-wrapper">';

							html += '<div class="widget-content-left flex2">';
							html += '<div class="widget-heading pull-left">Others: '
									+ '</div><br>';
							html += '<div class="widget-subheading">' + other
									+ '</div>';
							html += '</div>';

							html += '</div></div></li></ul>	</div></div>';
							html += '</perfect-scrollbar>';
							html += '</div>';
							html += '<div class="d-block text-right card-footer">';

							html += '</div>';
							html += '</div>';
							finalhtml += html;
						}

						document.getElementById("allplaybook_data_div").innerHTML = finalhtml;
						var swiper = new Swiper(".mySwiper", {
							slidesPerView : 1,
							spaceBetween : 10,
							// loop: true,
							speed : 800,
							navigation : {
								nextEl : ".swiper-button-next",
								prevEl : ".swiper-button-prev",
							},

							pagination : {
								el : ".swiper-pagination",
								clickable : true,
							},

							breakpoints : {
								"@0.00" : {
									slidesPerView : 3.5,
									spaceBetween : 10,
								},

							},
						});
					});

	$('#headerspinner').hide();
}

function showallcasess(type) {
	// var checkbox1 = document.getElementById("flexSwitchCheckChecked");
	// checkbox1.checked = true;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/showallplaybook1";

	$
			.ajax({
				type : 'GET',
				url : serviceUrl,
				dataType : 'JSON',
				data : 'type=' + type
			})
			.done(
					function(data) {
						// alert(JSON.stringify(data))
						// console.log(JSON.stringify(data))
						// alert(document.getElementById("flexSwitchCheckChecked").checked
						// = true)
						let length = data.length;
						// console.log("length :::"+length);
						var finalhtml = "";
						for (let i = 0; i < length; i++) {
							// let length1 = data[i].length;
							var srno = data[i].srno;
							var action = data[i].action;
							var description1 = data[i].description;
							var procedure = data[i].procedure;
							var other = data[i].other;
							var playbookname = data[i].playbookname;
							var status = data[i].status;
							var pattern = /(\d+\.[^\d]+)/g;

							// Create an array to store the matches for each
							// description

							var description = "";
							// Use the RegExp `exec` method to find all matches
							// in the description
							var match;
							while ((match = pattern.exec(description1)) !== null) {
								// Match found, add it to the matches array
								// matches.push(match[0]);
								description += match[0] + "<br>";
							}

							// Print the matches for the current description
							// console.log("Matches for description " + i +
							// ":");

							var html = "";
							html += '<div class="swiper-slide" style="overflow-y: auto; height: 400px;">';
							html += '<div class="card-hover-shadow-2x  card" >';
							html += '<div class="card-header-tab card-header">';
							html += '<div class="card-header-title font-size-lg text-capitalize font-weight-normal"> <div class="pull-left"> <i class="fa fa-tasks"></i>&nbsp;PlayBook&nbsp;&nbsp; </div> <div class="pull-right"><input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckChecked_'
									+ i + '" ';
							html += 'onclick="checkedFunction(\''
									+ data[i].playbookname
									+ '\', \'flexSwitchCheckChecked_' + i
									+ '\')" ';
							if (status === "enable") {
								html += 'checked'; // If action is "enabled",

								// set the checkbox as
								// checked
							}

							html += '> &nbsp;&nbsp;<em class="fa fa-eye" style="cursor: pointer;" onclick="viewplaybook(\''
									+ data[i].srno
									+ '\')"></em>&nbsp;&nbsp;<em class="fa fa-pencil" style="cursor: pointer;" onclick="updateplaybook(\''
									+ data[i].srno
									+ '\')"></em>&nbsp;&nbsp;<em class="fas fa-trash-alt" style="cursor: pointer;" onclick="deleteplaybook(\''
									+ data[i].srno + '\')"></em></div></div>';

							html += '</div>';
							html += '<div class="scroll-area-sm">';
							html += '<perfect-scrollbar class="ps-show-limits">';
							html += '<div style="position: static;" class="ps ps--active-y">';
							html += '<div class="ps-content">';
							html += '<ul class=" list-group list-group-flush">';
							html += '<li class="list-group-item">';
							html += '<div class="todo-indicator bg-warning"></div>';
							html += '<div class="widget-content p-0">';
							html += '<div class="widget-content-wrapper">';
							html += '<div class="widget-content-left">';
							html += '<div class="widget-heading pull-left">Name : '
									+ playbookname + '';

							// html += '<div class="badge badge-danger
							// ml-2">Rejected</div>';

							html += '</div>';

							// html += '<div class="widget-subheading"><i> '
							// + description + '</i>';

							html += '</div></div></div>	</div></li>';
							html += '<li class="list-group-item">';
							html += '<div class="todo-indicator bg-primary"></div>';
							html += '<div class="widget-content p-0">';
							html += '<div class="widget-content-wrapper">';
							html += '<div class="widget-content-left flex2">';
							html += '<div class="widget-heading" style="text-align: left;">Description : '
									+ '</div>';
							html += '<div class="widget-subheading">'
									+ description1 + '';

							// html += '<div class="widget-subheading">'+
							// description + '</div>';

							html += '</div></div></div></li>';
							html += '<li class="list-group-item">';
							html += '<div class="todo-indicator bg-info"></div>';
							html += '	<div class="widget-content p-0">';
							html += '<div class="widget-content-wrapper">';
							html += '<div class="widget-content-left">';
							html += '<div class="widget-heading pull-left">Action: '
									+ '</div><br>';
							html += '<div class="widget-subheading">' + action
									+ '</div></div></div></div></li>';
							html += '<li class="list-group-item">';
							html += '<div class="todo-indicator bg-success"></div>';
							html += '<div class="widget-content p-0">';
							html += '<div class="widget-content-wrapper"><div class="widget-content-left flex2">';
							html += '<div class="widget-heading pull-left">Procedure: '
									+ '</div><br>';
							html += '	<div class="widget-subheading">'
									+ procedure + '</div>';
							html += '</div>		</div></div></li>';
							html += '<li class="list-group-item">';
							html += '<div class="todo-indicator bg-success"></div>';
							html += '<div class="widget-content p-0">';
							html += '<div class="widget-content-wrapper">';
							html += '<div class="widget-content-left flex2">';
							html += '<div class="widget-heading pull-left">Others: '
									+ '</div><br>';
							html += '<div class="widget-subheading">' + other
									+ '</div>';
							html += '</div>';
							html += '</div></div></li></ul>	</div></div>';
							html += '</perfect-scrollbar>';
							html += '</div>';
							html += '<div class="d-block text-right card-footer">';

							// html += ' <button class="mr-2 btn btn-link
							// btn-sm">Cancel</button>';
							// html += ' <button class="btn btn-primary">Add
							// Task</button>';

							html += '</div>';
							html += '</div>';
							finalhtml += html;
						}
						document.getElementById("allplaybook_data_div").innerHTML = finalhtml;

						// var selectedStatus = "enable";
						// var checkbox1 =
						// document.getElementById("flexSwitchCheckChecked");
						// //alert(checkbox1)
						// if (checkbox1) { // Check if the element exists
						// if (selectedStatus === "enable") {
						// checkbox1.checked = true;
						// //alert("Enabled");
						// } else {
						// //alert("Disabled");
						// }
						// } else {
						// // alert("Element not found");
						// }

						var swiper = new Swiper(".mySwiper", {
							slidesPerView : 1,
							spaceBetween : 10,
							// loop: true,
							speed : 800,

							// autoplay: {
							// delay: 800,
							// },

							navigation : {
								nextEl : ".swiper-button-next",
								prevEl : ".swiper-button-prev",
							},

							pagination : {
								el : ".swiper-pagination",
								clickable : true,
							},

							breakpoints : {
								"@0.00" : {
									slidesPerView : 3.5,
									spaceBetween : 10,
								},

							},
						});

					});

	$('#headerspinner').hide();
}

function onclickrule(type) {
	// alert('status' + type)
	showallcasess(type)
}

function viewplaybook(srno) {
	$("#srno").val(srno)
	var l = window.location;
	// alert("view")
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getEditPlaybook";
	$.ajax({
		url : serviceUrl,
		type : 'GET',
		data : "srno=" + srno,
	}).done(function(data) {
		// alert(data)
		// alert("view" + JSON.stringify(data));

		$("#PlaybookName1").text("");
		$("#Description1").text("");
		$("#Action1").text("");
		$("#Procedure1").text("");
		$("#Others1").text("");

		var b = JSON.parse(data);
		$("#PlaybookName1").text(b[0]['PlaybookName']);
		$("#Description1").text(b[0]['description']);
		$("#Action1").text(b[0]['action']);
		$("#Procedure1").text(b[0]['procedure']);
		$("#Others1").text(b[0]['other']);

		// var b = JSON.parse(data);
		// $("#PlaybookName").val(b[0]['PlaybookName']);
		// $("#Action").val(b[0]['description']);
		// $("#Description").val(b[0]['action']);
		// $("#Others").val(b[0]['procedure']);
		// $("#Procedure").val(b[0]['other']);

	})
	$("#playbookdetails").modal("show");
}

function updateplaybook(srno) {

	$("#srno").val(srno)
	var l = window.location;
	// alert("edit")
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getEditPlaybook";
	$.ajax({
		url : serviceUrl,
		type : 'GET',
		data : "srno=" + srno,
	}).done(function(data) {
		// alert(data)
		// alert("editdataa" + JSON.stringify(data));

		var b = JSON.parse(data);
		$("#PlaybookName").val(b[0]['PlaybookName']);
		$("#Action").val(b[0]['description']);
		$("#Description").val(b[0]['action']);
		$("#Others").val(b[0]['procedure']);
		$("#Procedure").val(b[0]['other']);
	});

	$("#editPlayBook").modal("show");
}

function deleteplaybook(srno) {

	swal({
		background : '#191c24',
		title : "Are you sure?",
		text : "You want to Delete the Playbook?",
		type : "warning",
		width : 350,
		height : 200,
		showCancelButton : !0,
		confirmButtonClass : "sweet-warning",
		cancelButtonClass : "sweet-cancel",
		confirmButtonText : "Yes",

	}).then(
			function(result) {
				var l = window.location;
				var base_url = l.protocol + "//" + l.host + "/"
						+ l.pathname.split('/')[1];
				var serviceUrl = base_url + "/Playbook/deleteplaybook";

				$.ajax({
					type : 'POST',
					url : serviceUrl,
					data : "srno=" + srno
				}).done(function(data) {
					// alert(data)

					if (data === "success") {
						swal({
							background : '#191c24',
							title : "Successful!",
							text : "Record Deleted Successfully!",
							type : "success",
							width : 300,
							// showCancelButton: false,
							// confirmButtonClass: "btn btn-danger",
							// cancelButtonClass: "btn btn-danger m-l-10",
							// confirmButtonText: "OK",
							buttons : false,
							allowOutsideClick : false,
							preConfirm : function() {
								location.reload();
							}
						});

						// $(".swal2-container.in").css('background-color',
						// 'rgba(43, 165, 137, 0.45)');//changes the color of
						// the overlay
					} else {
						swal({
							background : '#191c24',
							title : "Fail!",
							text : "Something Went Wrong !",
							type : "error",
							width : 300,
							// showCancelButton: false,
							// confirmButtonClass: "btn btn-danger",
							// cancelButtonClass: "btn btn-danger m-l-10",
							// confirmButtonText: "OK",
							buttons : false,
							allowOutsideClick : false,
							preConfirm : function() {
								location.reload();
							}
						});
					}
				});
			}, function(dismiss) {
				// dismiss can be "cancel" | "close" | "outside"
				location.reload();
			});

}

$('#submitupdate-btn').click(
		function() {
			var l = window.location;

			// alert("update")
			// alert( $('#PlaybookName').val())
			// alert( $('#Action').val())
			// alert( $('#Description').val())
			// alert( $('#Others').val())
			// alert( $('#Procedure').val())

			var base_url = l.protocol + "//" + l.host + "/"
					+ l.pathname.split('/')[1];
			var serviceUrl = base_url + "/Playbook/updatePlayBook";
			$.ajax(
					{
						url : serviceUrl,
						type : 'POST',

						// data : "srno=" + $("#srno").val() + "&action="
						// + $("#PlaybookName").val() + "&category="
						// + $("#Description").val() + "&Description="
						// + $("#Action").val() + "&filename="
						// + $("#Procedure").val() + "&filepath="
						// + $("#Others").val(),

						data : "srno=" + $("#srno").val() + "&playbookNames="
								+ $('#PlaybookName').val() + "&playbookDis="
								+ $('#Action').val() + "&playbookAction="
								+ $('#Description').val()
								+ "&playbookProcedure=" + $('#Others').val()
								+ "&playbookOther=" + $('#Procedure').val()
								+ "&type=" + $('#type').val(),

					}).done(function(data) {
				// alert("update"+data)
				if (data === "success") {
					swal({
						background : '#191c24',
						title : "Successful!",
						text : "Record Updated Successfully!",
						type : "success",
						width : 300,
						// showCancelButton: false,
						// confirmButtonClass: "btn btn-danger",
						// cancelButtonClass: "btn btn-danger m-l-10",
						// confirmButtonText: "OK",
						buttons : false,
						allowOutsideClick : false,
						preConfirm : function() {
							location.reload();
						}
					});

				} else {
					swal({
						background : '#191c24',
						title : "Fail!",
						text : "Something Went Wrong !",
						type : "error",
						width : 300,
						// showCancelButton: false,
						// confirmButtonClass: "btn btn-danger",
						// cancelButtonClass: "btn btn-danger m-l-10",
						// confirmButtonText: "OK",
						buttons : false,
						allowOutsideClick : false,
						preConfirm : function() {
							location.reload();
						}
					});
				}
			})

		})

function viewsourceip(name) {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/Playbook/casenameData/" + name;

}

function get() {
	// alert("hiiiiiiiiiiiiiiii");
	// alert("sucess")
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getPlaybookResponse";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		// processData: false,
		// async : true,
		dataType : 'json',
	}).done(function(data) {
		$('#playbookTable').DataTable({
			data : data,
			// scrollX: true,
			paging : false,
			lengthChange : false,

			info : false,
			paging : false,
			columns : [ {
				title : 'Playbook',
				data : 'Playbook'
			}, {
				title : 'Activation',
				data : 'Activation'
			}, {
				title : 'Start time',
				data : 'Start time'
			}, {
				title : 'Status',
				data : 'Status'
			}, {
				title : 'Type',
				data : 'Type'
			}, {
				title : 'Instance',
				data : 'Instance'
			}, ],

		});
		$('playbookTable').dataTable({
			dom : 'lrt'
		});
	})
};

function checkedFunction(rulename, chkid) {
	var checkbox = document.getElementById(chkid);
	alert("inside function"+ chkid)
	// var checkbox = document.getElementById("flexSwitchCheckChecked");
	var status;
	if (checkbox.checked) {
		status = "enable";
		// alert("inside if Checkbox is checked!"+rulename+status);
		// Perform actions when the checkbox is checked
	} else {
		status = "disable";
		// alert("Checkbox is unchecked!"+rulename+status);
		// Perform actions when the checkbox is unchecked
	}
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getPlaybookStatus";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		data : 'status=' + status + '&rulename=' + rulename
	// processData: false,
	// async : true,
	// dataType: 'json',
	}).done(function(data) {
		// document.getElementById("flexSwitchCheckChecked_0").checked = true
		// alert("getPlaybookStatus " + data)
	});
}

// $(document).ready(function() {
// // Select the checkbox element by its ID using jQuery
// var $checkbox = $("#flexSwitchCheckChecked");
//
// // Add an event listener for the "change" event
// $checkbox.change(function() {
// if ($(this).prop('checked')) {
// alert("Checkbox is checked.");
// // Perform actions when the checkbox is checked
// } else {
// alert("Checkbox is not checked.");
// // Perform actions when the checkbox is unchecked
// }
// });
// });
