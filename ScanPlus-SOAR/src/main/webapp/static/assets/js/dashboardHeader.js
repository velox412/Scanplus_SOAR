var show_Assigned_task = [];

$(function() {

	// $('#onclick_change_div').hide();
	$('#onclick_change_div1').hide();

	var session_username = document.getElementById("session_name").innerHTML;
	checkfortask(session_username);

	var m = window.location;
	var base_urlm = m.pathname.split('/')[2] + "/" + m.pathname.split('/')[3];

	var a = document.getElementById("session_name").innerHTML;
	// console.log("usernammmeee ::: " + a);

	if (a == "null") {

		window.location.href = "/ScanPlus-SOAR/login";
	}

	if (base_urlm == "login/UserHome") {

		$('#onclick_change_div').show();

		var html = '<li class="nav-item"><a class="glow nav-link" style="font-size: 14px; color: #3eadf7; cursor:pointer;" onclick="Dashboard_fun();">Dashboard</a></li>';

		document.getElementById("dashboard_div").innerHTML = html;

	}

});

function checkfortask1(session_username) {

	// console.log("useeeeeeeeeeerrrrrrrrrr name :::: " + session_username);

	var rule = rule;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/checkfortask";

	$.ajax({
		type: 'GET',
		url: serviceUrl,
		dataType: 'JSON',
		data: "session_username=" + session_username,
	}).done(function(data) {

		if (data[0] === "error") {

			// alert("No tasks assigned!");

		} else {

			show_Assigned_task.push(data);

			// alert("data:::"+data)

			showtask();

		}

	});

}


function notificationCount(session_username) {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/notificationCount";

	$.ajax({
		type: 'GET',
		url: serviceUrl,
		dataType: 'JSON',
		data: { session_username: session_username }, // Send session_username as a parameter
		success: function(response) {
			// alert(JSON.stringify(response));
			console.log(response);  // Log response for debugging

			if (response.length > 0) {
				var notificationCount = response[0].Count;

				// Update the notification count in the span element
				var notificationElement = document.getElementById('notification');

				// Only display count if there are notifications
				if (notificationCount > 0) {
					notificationElement.innerHTML = notificationCount; // Set the count number
					notificationElement.style.display = 'inline-block'; // Ensure it's visible
				} else {
					notificationElement.style.display = 'none'; // Hide if there are no notifications
				}
			}
		},
		error: function(xhr, status, error) {
			console.error("Error fetching notification count:", error);
		}
	});
}


function showtask() {
	var finalhtml1 = "";
	let length = show_Assigned_task[0].length;

	for (let i = 0; i < length; i++) {
		let j = i + 1;
		var Assigned_to = show_Assigned_task[0][i].Assigned_to;
		var Task_Detail = show_Assigned_task[0][i].Task_Detail;
		var Task_name = show_Assigned_task[0][i].Task_name;
		var Problem_name = show_Assigned_task[0][i].Problem_name;
		var Assigned_by = show_Assigned_task[0][i].Assigned_by;
		var Time = show_Assigned_task[0][i].Time;
		var Assigned_to_Time = show_Assigned_task[0][i].Assigned_to_Time;
		var Status = show_Assigned_task[0][i].Status;
		var sr_no = show_Assigned_task[0][i].SR_NO;

		// Create card layout instead of table
		finalhtml1 += `<div class="card mb-3" style="background-color: #2a2e38; color: white; border: 1px solid #444;">
			<div class="card-header" style="background-color: #343a40;">
				<h5 class="card-title mb-0">Task ${j}</h5>
			</div>
			<div class="card-body">
				<div class="row">
					<div class="col-md-6">
						<p class="card-text"><strong>Playbook Name:</strong> ${Problem_name}</p>
						<p class="card-text"><strong>Task Detail:</strong> ${Task_name}</p>
						<p class="card-text"><strong>PlayBook Type:</strong> ${Task_Detail}</p>
					</div>
					<div class="col-md-6">
						<p class="card-text"><strong>Task Assigned By:</strong> ${Assigned_by}</p>
						<p class="card-text"><strong>Task Assigned On:</strong> ${Time}</p>
						<p class="card-text">
							<strong>Status :</strong>
							<select id="status_${sr_no}" class="form-select task-status" onchange="saveStatus(${sr_no})" style="width: auto; display: inline-block; margin-left: 10px;">
								<option value="">--Select--</option>
								<option value="Pending">Pending</option>
								<option value="Completed">Completed</option>
							</select>
						</p>
					</div>
				</div>
			</div>
		</div>`;
	}

	// Insert the generated HTML into the target div
	document.getElementById("taskassigned_div").innerHTML = finalhtml1;

	// Set the selected value for the status dropdowns after the HTML is added to the DOM
	for (let i = 0; i < length; i++) {
		var sr_no = show_Assigned_task[0][i].SR_NO;
		var Status = show_Assigned_task[0][i].Status;
		$("#status_" + sr_no).val(Status);
	}

	// Show the modal
	$("#taskassigned").modal("show");
}


//$(".panel-heading").parent('.panel').onclick(function() {
//	$(this).children('.collapse').collapse('show');
//}, function() {
//	$(this).children('.collapse').collapse('hide');
//});

$(document).on('click', '.panel-heading', function() {
	var collapseElement = $(this).parent('.panel').children('.collapse');
	if (collapseElement.hasClass('in')) {
		collapseElement.collapse('hide');
	} else {
		collapseElement.collapse('show');
	}
});


function saveStatus(SrNo) {
	// alert("jss" + SrNo)
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/taskStatus";

	$.ajax(
		{
			type: 'GET', // Changed 'POST' to 'GET' as 'type' was
			url: serviceUrl,
			// dataType : 'json',
			data: 'sr_no=' + SrNo + '&updateStatus='
				+ $("#status_" + SrNo + "").val()
		}).done(
			function(data) {
				// alert("return data"); // Just for debugging, remove in
				// production
				// alert("Data+++ " + data); // Just for debugging, remove in //
				// production

				if (data === "success") {
					swal({
						background: '#191c24',
						title: "Successful!",
						text: "Status Updated Successfully!",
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
								+ "/dashboard/Alerts";
						}

					})

				}
			});
}


// managescop
function checkfortask(session_username) {
	
	var rule = rule; // This line seems unnecessary, as `rule` is not defined
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/login/managescope";
	$.ajax({
		type: 'GET',
		url: serviceUrl,
		dataType: 'JSON',
		data: "session_username=" + session_username,
	}).done(
		function(data) {
//			alert("data  "+JSON.stringify(data))
			var scopedata = data[0]; // Assuming data is an array,
			// consider checking if it's not
			// empty
			// alert("data123 " + data);
			if (scopedata === "error") {
				// Handle error case if needed
			} else {
				if (scopedata.includes("CreateApplicationUser")
					|| scopedata.includes("ViewApplicationUser")) {
					$("#userDropdown").show();
					if (scopedata.includes("CreateApplicationUser")) {
						$("#ui-basic9 a[href*='adminuser']").show();
					} else {
						$("#ui-basic9 a[href*='adminuser']").hide();
					}
					if (scopedata.includes("ViewApplicationUser")) {
						$("#ui-basic9 a[href*='adminviewuser']").show();
					} else {
						$("#ui-basic9 a[href*='adminviewuser']").hide();
					}
				} else {
					$("#userDropdown").hide();
				}

				if (scopedata.includes("ActionReport")
					|| scopedata.includes("SLPReport")) {
					$("#reportDropdown").show();
					if (scopedata.includes("ActionReport")) {
						$("#ui-basic8 a[href*='ActionReport']").show();
					} else {
						$("#ui-basic8 a[href*='ActionReport']").hide();
					}
					if (scopedata.includes("SLPReport")) {
						$("#ui-basic8 a[href*='SLPReport']").show();
					} else {
						$("#ui-basic8 a[href*='SLPReport']").hide();
					}
				} else {
					$("#reportDropdown").hide();
				}

				if (scopedata.includes("CreatePlaybookWorkFlow")
					|| scopedata.includes("PlaybookPage")
					|| scopedata.includes("ShowAllCases")) {
					$("#workflowDropdown").show();

					if (scopedata.includes("CreatePlaybookWorkFlow")) {
						$("#ui-basic7 a[href*='CreatePlaybookWorkFlow']").show();
					} else {
						$("#ui-basic7 a[href*='CreatePlaybookWorkFlow']").hide();
					}

					if (scopedata.includes("PlaybookPage")) {
						$("#ui-basic7 a[href*='playbookResponse']").show();
					} else {
						$("#ui-basic7 a[href*='playbookResponse']").hide();
					}

					//						if (scopedata.includes("dataFlowList")) {
					//							$("#ui-basic7 a[href*='dataFlowList']").show();
					//						} else {
					//							$("#ui-basic7 a[href*='dataFlowList']").hide();
					//						}

					if (scopedata.includes("ShowAllCases")) {
						$("#ui-basic7 a[href*='ShowAllCases']").show();
					} else {
						$("#ui-basic7 a[href*='ShowAllCases']").hide();
					}
				} else {
					$("#workflowDropdown").hide();
				}

				if (scopedata.includes("Actionrule")
					|| scopedata.includes("taskListStatus")
					|| scopedata.includes("Vulnerabilitydashboard")) {
					$("#dashboardDropdown").show();
					if (scopedata.includes("Actionrule")) {
						$("#ui-basic6 a[href*='Actionrule']").show();
					} else {
						$("#ui-basic6 a[href*='Actionrule']").hide();
					}
					if (scopedata.includes("taskListStatus")) {
						$("#ui-basic6 a[href*='TaskStatus']").show();
					} else {
						$("#ui-basic6 a[href*='TaskStatus']").hide();
					}
					if (scopedata.includes("Vulnerabilitydashboard")) {
						$("#ui-basic6 a[href*='Vulnerability']").show();
					} else {
						$("#ui-basic6 a[href*='Vulnerability']").hide();
					}
				} else {
					$("#dashboardDropdown").hide();
				}

				if (scopedata.includes("RecentIncident")) {
					$("#correlationDropdown").show();
					if (scopedata.includes("RecentIncident")) {
						$("#ui-basic10 a[href*='RecentIncident']").show();
					} else {
						$("#ui-basic10 a[href*='RecentIncident']").hide();
					}
				} else {
					$("#correlationDropdown").hide();
				}
			}
		});
}
