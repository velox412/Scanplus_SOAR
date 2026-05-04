/**
 * 
 */
$(document).ready(function() {
	
	

    // Init multiselect
/*    $('#scheduleDays').multiselect({
        includeSelectAllOption: true,
        nonSelectedText: 'Select Days',
        buttonWidth: '100%',
        maxHeight: 200
    });
*/
    // Report type change handler
   /* $("#reportType").on("change", function () {
        let type = $(this).val();

        if (type === "weekly") {
            $("#daysRow").slideDown();
        } else {
            $("#daysRow").slideUp();
            $("#scheduleDays").multiselect('deselectAll', false);
            $("#scheduleDays").multiselect('updateButtonText');
        }
    });*/
	
	$("#reportType").on("change", function () {
	    toggleScheduleDay($(this).val(), null);
	});

	$("#submitBtn").on("click", function (e) {
	    e.preventDefault();     // ⛔ STOP FORM SUBMIT
	    e.stopImmediatePropagation(); // ⭐ IMPORTANT
		
		let valid = true;

		if ($("#reportName").val() == null || $("#reportName").val() == "") {
			callToolTipPeriodic("reportName", "show");
			valid = false;
		}

		if ($("#reportType").val() == null || $("#reportType").val() == "") {
			callToolTipPeriodic("reportType", "show");
			valid = false;
		}
		
		// ✅ NEW: Days validation (ONLY for weekly/monthly)
		// ✅ Day validation (ONLY for weekly/monthly)
		if ($("#reportType").val() === "weekly" || $("#reportType").val() === "monthly") {
		    let day = $("#scheduleDays").val();
		    if (!day) {
		        callToolTipPeriodic("scheduleDays", "show");
		        valid = false;
		    }
		}

		
		if ($("#scheduleTime").val() == "") {
			callToolTipPeriodic("scheduleTime", "show");
			valid = false;
		}

		if ($("#recipientName").val().trim() == "") {
			callToolTipPeriodic("recipientName", "show");
			valid = false;
		}

		var email = $("#recipientEmail").val().trim();
		if (email == "" || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
			callToolTipPeriodic("recipientEmail", "show");
			valid = false;
		}

		if (!valid) return false; // stop submit

		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/saveOrUpdatePeriodicReport";
		//alert("save");
		$.ajax({
			type: "POST",
			url: serviceUrl,
			data: {
			    id: $("#submitBtn").attr("data-edit-id"),
			    reportName: $("#reportName").val(),
			    reportType: $("#reportType").val(),
			    scheduleTime: $("#scheduleTime").val(),
			    scheduleDays: $("#scheduleDays").val(),
			    recipientName: $("#recipientName").val(),
			    recipientEmail: $("#recipientEmail").val()
			}


		}).done(function(response) {
			 response = $.trim(response);
				if (response === "inserted") {
					swal({
						background: '#191c24',
						title: "Insert!",
						text: "Record Inserted",
						type: "success",
						width: 300,
						confirmButtonClass: "btn btn-success"
					}).then(
						function(data) {
							var l = window.location;
							var base_url = l.protocol + "//" + l.host + "/"
								+ l.pathname.split('/')[1];
							window.location.href = base_url
								+ "/dashboard/PeriodicReporting";
						});
				}
				else if (response === "updated") {
					swal({
						background: '#191c24',
						title: "Updated!",
						text: "User details have been successfully updated.",
						type: "success",
						width: 300,
						height: 200,
						showCancelButton: false, // Remove the cancel button
						confirmButtonClass: "btn btn-danger",
						confirmButtonText: "OK"
					}).then(
						function() {
							var l = window.location;
							var base_url = l.protocol + "//" + l.host + "/"
								+ l.pathname.split('/')[1];
							window.location.href = base_url
								+ "/dashboard/PeriodicReporting";
						});
				}
				else if (response === "email_exists") {

				    $("#emailAlert").slideDown();
				    $("#recipientEmail").focus();

				    setTimeout(function () {
				        $("#emailAlert").slideUp();
				    }, 4000);

				    return false;
				}


				else {
					swal({
						background: '#191c24',
						title: "Warning!",
						text: "Something went wrong!",
						type: "warning",// Replacing "type" with "icon"
						width: 300,
						height: 200,
						showCancelButton: false, // Remove the cancel button
						confirmButtonClass: "btn btn-danger",
						confirmButtonText: "OK"
					}).then(
						function() {
							var l = window.location;
							var base_url = l.protocol + "//" + l.host + "/"
								+ l.pathname.split('/')[1];
							window.location.href = base_url
								+ "/dashboard/PeriodicReporting";
						});
				}
			})
			.fail(function() {
				swal({
					background: '#191c24',
					title: "Error!",
					text: "Unable to process request",
					type: "error",
					confirmButtonText: "OK",
					confirmButtonColor: "#dc3545",
					closeOnConfirm: true
				});
			});
	});

	// ✅ Tooltip hide on focus
	$("#reportName, #reportType, #scheduleTime,#scheduleDays,#recipientName, #recipientEmail")
		.on('focusin', function() {
			var id = $(this).attr("id");
			callToolTipPeriodic(id, "hide");
		});

	// ✅ Tooltip show on focus-out if invalid
	$("#reportName").on('focusout', function() {
		if ($(this).val() == "") callToolTipPeriodic("reportName", "show");
	});

	$("#reportType").on('focusout', function() {
		if ($(this).val() == "") callToolTipPeriodic("reportType", "show");
	});

	$("#scheduleTime").on('focusout', function() {
		if ($(this).val() == "") callToolTipPeriodic("scheduleTime", "show");
	});

	$("#recipientName").on('focusout', function() {
		if ($(this).val().trim() == "") callToolTipPeriodic("recipientName", "show");
	});

	$("#recipientEmail").on('focusout', function() {
		let email = $(this).val().trim();
		if (email == "" || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
			callToolTipPeriodic("recipientEmail", "show");
		}
	});

	loadPeriodicReports();
});




function loadPeriodicReports() {
	//alert("hellooo");
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/getPeriodicReports";

	$.ajax({
		url: serviceUrl,
		type: "POST",
		dataType: "json"
	}).done(function(data) {
		//console.log("data", data);
		//alert(JSON.stringify(data));
		$('.nirvana-card-color.card').show();  // <-- show the table card
		// Destroy existing DataTable if it exists
		if ($.fn.DataTable.isDataTable('#reportTable')) {
			$('#reportTable').DataTable().destroy();
		}

		// Initialize DataTable
		var table = $("#reportTable").DataTable({
			 autoWidth: false,
			    scrollX: true,
			    scrollCollapse: true,
			    fixedHeader: true,
			    responsive: false,
			'rowCallback': function(row, data, index) {
				$(row).css('color', 'white');
			},
			columnDefs: [
				{
					targets: [0, 1, 2, 4], // All columns except Actions
					render: function(data, type, row) {
						return (data == 'NA' || data == 'na' || data == null || data === '-') ? 'NA' : data;
					}
				},
				{
					targets: 5, // Actions column
					orderable: false,
					searchable: false,
					data: null,
					render: function(data, type, row) {
						//var checked = (data.status === 'active') ? 'checked' : '';
						return `
                            
                            <button class='btn btn-sm btn-warning' title='Edit Report' onclick='editReport(${data.id})'>
                        	<i class='fa fa-edit'></i>
                        	</button>
                        	&nbsp;
                        	<button class='btn btn-sm btn-danger' title='Delete Report' onclick='deleteReport(${data.id})'>
                        	<i class='fa fa-trash'></i>
                        	</button>
                        	&nbsp;
                     
                            
                           `;
					}

				},
			    {
			        targets: 6, // ✅ STATUS column
			        orderable: false,
			        searchable: false,
			        width: "80px",
			        render: function (data, type, row) {
			            let checked = row.status === 'active' ? 'checked' : '';
			            return `
			                <label class="switch">
			                    <input type="checkbox" ${checked}
			                        onchange="toggleReportStatus(this, ${row.id})">
			                    <span class="slider round"></span>
			                </label>
			            `;
			        }
			    }
			],
			lengthChange: false,
			pageLength: 10,
			lengthMenu: [[10, 50, 100, -1], [10, 50, 100, "All"]],
			retrieve: true,
			scrollX: true,
			data: data,
			columns: [
				{ data: 'reportName' , width: "20%" },
				{ data: 'reportType' , width: "10%"},
				{ data: 'scheduleTime' , width: "10%"  },
				{
				    data: 'scheduleDays',
				    width: "10%",
				    render: function (data, type) {
				        if (type === 'display') {
				            return (data === null || data === undefined || data === '' || data === '-')
				                ? 'NA'
				                : data;
				        }
				        return data;
				    }
				},
				{
					data: null,
				    width: "25%",
					render: function(data, type, row) {
						return data.recipientName + " (" + data.recipientEmail + ")";
					}
				},
				{ data: null , width: "15%"},
			    { data: null , width: "10%" }  // STATUS
			],
			buttons: [
				{
					extend: 'copy',
					title: 'Scheduled Reports',
					filename: 'Scheduled_Reports',
					exportOptions: {
						columns: [0, 1, 2, 3, 4], // Exclude Actions column
						search: 'applied',
						order: 'applied'
					}
				},
				{
					extend: 'print',
					title: 'Scheduled Reports',
					filename: 'Scheduled_Reports',
					exportOptions: {
						columns: [0, 1, 2, 3, 4],
						search: 'applied',
						order: 'applied'
					}
				},
				{
					extend: 'pdf',
					title: 'Scheduled Reports',
					filename: 'Scheduled_Reports',
					exportOptions: {
						columns: [0, 1, 2, 3, 4],
						search: 'applied',
						order: 'applied'
					}
				},
				{
					extend: 'excel',
					title: 'Scheduled Reports',
					filename: 'Scheduled_Reports',
					exportOptions: {
						columns: [0, 1, 2, 3, 4],
						search: 'applied',
						order: 'applied'
					}
				},
				{
					extend: 'csv',
					title: 'Scheduled Reports',
					filename: 'Scheduled_Reports',
					exportOptions: {
						columns: [0, 1, 2, 3, 4],
						search: 'applied',
						order: 'applied'
					}
				}
			],
			"oLanguage": {
				"sSearch": "Search:"
			}
		});

		// Append buttons to DataTable wrapper
		// After table initialization
		table.buttons().container().appendTo('#reportTable_wrapper .col-md-6:eq(0)');

		// Force header color to remain white
		$('#reportTable thead th').css({
			'color': 'white !important',
			'font-weight': 'bold'
		});
	});
}



function deleteReport(reportId) {
	swal({
		background: '#191c24',
		title: "Are you sure?",
		text: "You want to Delete this Report?",
		type: "warning",
		width: 350,
		height: 200,
		showCancelButton: false,
		confirmButtonClass: "sweet-warning",
		cancelButtonClass: "sweet-cancel",
		confirmButtonText: "Yes",
		cancelButtonText: "Cancel"
	}).then(
		function(result) {
			if (result) {  // If confirmed
				var l = window.location;
				var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
				var serviceUrl = base_url + "/dashboard/deletePeriodicReport";

				$.post(serviceUrl, { id: reportId }, function(response) {
					if ($.trim(response) === "deleted") {
						swal({
							background: '#191c24',
							title: "Success!",
							text: "Report deleted successfully ✅",
							type: "success",
							width: 300,
							height: 200,
							buttons: false,
							showConfirmButton: true,
							timer: 1500,
							allowOutsideClick: false
						});
						setTimeout(function() {
							window.location.href = base_url + "/dashboard/PeriodicReporting";
						}, 1500);
					} else {
						swal({
							background: '#191c24',
							title: "Error!",
							text: "Unable to delete report ❌",
							type: "error",
							width: 300,
							height: 200
						});
					}
				}).fail(function() {
					swal({
						background: '#191c24',
						title: "Error!",
						text: "Server error ❌",
						type: "error",
						width: 300,
						height: 200
					});
				});
			}
		},
		function(dismiss) {
			// ✅ Redirect to PeriodicReporting after 500ms on cancel
			if (dismiss === 'cancel') {
				var l = window.location;
				var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
				setTimeout(function() {
					window.location.href = base_url + "/dashboard/PeriodicReporting";
				}, 500);
			}
		}
	);
}



function editReport(reportId) {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/getPeriodicReportById";

	$.ajax({
		type: "POST",
		url: serviceUrl,
		data: { id: reportId },
		dataType: "json"
	}).done(function(response) {

		// since backend returns JSONArray, pick the first object
		var report = response[0];

		// Debug alerts
		console.log("Report details:", report);
		// alert("Details: " + JSON.stringify(report));

		// ✅ Autofill form
		$("#reportName").val(report.reportName);
		$("#reportType").val(report.reportType);
		$("#scheduleTime").val(report.scheduleTime);
		$("#recipientName").val(report.recipientName);
		$("#recipientEmail").val(report.recipientEmail);

		// ✅ Make recipient email readonly only when editing bcz here email is unique(edit happens based on the email)
		//$("#recipientEmail").prop("readonly", true);
		

        // 🚨 IMPORTANT ORDER
        $("#reportType").val(report.reportType);

        // ✅ SINGLE SOURCE OF TRUTH
        toggleScheduleDay(report.reportType, report.scheduleDays);

		
		  // 🔥 WEEKLY ONLY → show day
      /*  if (report.reportType === "weekly") {
            $("#daysRow").slideDown();
            $("#scheduleDays").val(report.scheduleDays);
        } else {
            // daily + monthly → hide day
            $("#daysRow").slideUp();
            $("#scheduleDays").val("");
        }
*/
		// ✅ Hide all tooltips after autofill
		$("#reportName, #reportType, #scheduleTime, #scheduleDays, #recipientName, #recipientEmail")
			.tooltip('hide');

		// ✅ Store record id in hidden field or button data
		$("#submitBtn").attr("data-edit-id", reportId);
		$("#submitBtn").text("Update Report");

		// ✅ Scroll to form
		$("html, body").animate({
			scrollTop: $(".form-group").offset().top - 100
		}, 600);

	});
}


var callToolTipPeriodic = function(fieldName, status) {

	var errorMessage = "";

	if (fieldName == "reportName") {
		errorMessage = "<span>Please select Report Name</span>";
	}
	else if (fieldName == "reportType") {
		errorMessage = "<span>Please select Report Type</span>";
	}
	else if (fieldName == "scheduleTime") {
		errorMessage = "<span>Please select Schedule Time</span>";
	}
	else if (fieldName == "recipientName") {
		errorMessage = "<span>Please enter Recipient Name</span>";
	}
	else if (fieldName == "recipientEmail") {
		errorMessage = "<span>Please enter valid Recipient Email</span>";
	}
	else if (fieldName == "scheduleDays") {
	    errorMessage = "<span>Please select a day</span>";
	}


	$("#" + fieldName).tooltip({
		trigger: 'manual',
		placement: 'top',
		title: errorMessage,
		animation: true,
		delay: 500,
		html: true
	});

	if (status == "show") {
		$("#" + fieldName).tooltip('show');
	} else {
		$("#" + fieldName).tooltip('hide');
	}
};

function toggleReportStatus(checkbox, reportId) {
	var status = checkbox.checked ? "active" : "inactive";

	swal({
		background: '#191c24',
		title: status === "active" ? "Report Activated" : "Report Deactivated",
		type: "success",
		width: 300,
		confirmButtonClass: "btn btn-success",
		cancelButtonClass: "btn btn-danger m-l-10",
		preConfirm: function() {
			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
			window.location.href = base_url
				+ "/dashboard/PeriodicReporting"
		}
	});


	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/updateReportStatus";

	$.ajax({
		type: "POST",
		url: serviceUrl,
		data: { reportId: reportId, status: status },
		success: function(response) {
			if (response.trim() === "success") {
				console.log("Status updated successfully for report " + reportId);
			} else {
				console.error("Status update failed for report " + reportId);
			}
		},
		error: function() {
			swal({
				background: '#191c24',
				title: "Error!",
				text: "Unable to update status",
				type: "error",
				confirmButtonText: "OK",
				confirmButtonColor: "#dc3545",
				closeOnConfirm: true,

				preConfirm: function() {
					var l = window.location;
					var base_url = l.protocol + "//" + l.host + "/"
						+ l.pathname.split('/')[1];
					window.location.href = base_url
						+ "/dashboard/PeriodicReporting"
				}
			});
		}
	});
}


$("#resetbtn").click(function() {
	//alert('ok')
	$("#reportName").val("");
	$("#reportType").val("");
	$('#scheduleTime').val('');
	$('#scheduleDays').val('');
	$("#recipientName").val('');
	$("#recipientEmail").val('');

	//$("#hostname").val("");

}).show();
function toggleScheduleDay(reportType, dayValue) {

    if (reportType === "weekly") {
        $("#daysRow").css("display", "block");

        if (dayValue) {
            $("#scheduleDays").val(dayValue);
        }

    } else {
        $("#daysRow").css("display", "none");
        $("#scheduleDays").val("");
    }
}
function resetPeriodicForm() {
    $("#reportName").val("");
    $("#reportType").val("");
    $("#scheduleTime").val("");
    $("#scheduleDays").val("");
    $("#recipientName").val("");
    $("#recipientEmail").val("").prop("readonly", false);

    $("#submitBtn").removeAttr("data-edit-id").text("Submit / Update");
    $("#daysRow").hide();
}

