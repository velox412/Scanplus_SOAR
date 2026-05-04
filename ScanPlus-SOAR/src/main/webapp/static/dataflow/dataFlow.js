$(function() {
	// var a = "abc";

	// alert("data :: "+$("#ID").val())

	$("#type").val($("#ID").val())
	var data = [

			/*
			 * [ "Calculate IOC Risk Score", "<div
			 * style='color:#45b145;'>APPROVED</div>", "Detect", "vspl-dev-01",
			 * "01-08-2023 13:40:29.800", "<button class='btn-info'
			 * onclick='getFlowChart(\"Calculate IOC Risk Score.bpmn\")'>view</button>" ], [
			 * "CVE Patch Testing", "<div style='color:#cddb58;'>IN REVIEW</div>",
			 * "Identify", "vspl-dev-017", "02-08-2023 11:30:10.900", "<button
			 * class='btn-info' onclick='getFlowChart(\"CVE Patch
			 * Testing.bpmn\")'>view</button>" ], [ "Create Submitter Behavior
			 * Profile", "<div style='color:#cddb58;'>IN REVIEW</div>",
			 * "Protect", "vspl-dev-218",r "02-08-2023 20:45:29.983", "<button
			 * class='btn-info' onclick='getFlowChart(\"Create Submitter
			 * Behavior Profile.bpmn\")'>view</button>" ], [ "Blocked File
			 * Digest Review", "<div style='color:#cddb58;'>IN REVIEW</div>",
			 * "Recover", "vspl-dev-013", "03-08-2023 17:45:29.983", "<button
			 * class='btn-info' onclick='getFlowChart(\"Blocked File Digest
			 * Review.bpmn\")'>view</button>" ], [ "Rebuild Server", "<div
			 * style='color:#45b145;'>APPROVED</div>", "Respond",
			 * "vspl-dev-018", "03-08-2023 07:45:29.983", "<button
			 * class='btn-info' onclick='getFlowChart(\"Rebuild
			 * Server.bpmn\")'>view</button>" ], [ "ICS Asset Mitigation", "<div
			 * style='color:#45b145;'>APPROVED</div>", "Respond",
			 * "vspl-dev-098", "04-08-2023 17:45:29.983", "<button
			 * class='btn-info' onclick='getFlowChart(\"ICS Asset
			 * Mitigation.bpmn\")'>view</button>" ], [ "Process ICS alert", "<div
			 * style='color:#45b145;'>APPROVED</div>", "Detect",
			 * "vspl-dev-098", "05-08-2023 17:45:29.983", "<button
			 * class='btn-info' onclick='getFlowChart(\"Process ICS
			 * alert.bpmn\")'>view</button>" ], [ "Submit IOC Sighting", "<div
			 * style='color:#45b145;'>APPROVED</div>", "Identify",
			 * "vspl-dev-028", "05-08-2023 11:45:29.983", "<button
			 * class='btn-info' onclick='getFlowChart(\"Submit IOC
			 * Sighting.bpmn\")'>view</button>" ], [ "Verify CVE Patch
			 * Testing", "<div style='color:#45b145;'>APPROVED</div>",
			 * "Protect", "vspl-dev-098", "06-08-2023 18:45:29.983", "<button
			 * class='btn-info' onclick='getFlowChart(\"Verify CVE Patch
			 * Testing.bpmn\")'>view</button>" ], [ "Monitor Threat Feed
			 * Ingest", "<div style='color:#45b145;'>APPROVED</div>",
			 * "Recover", "vspl-dev-098", "06-08-2023 10:45:29.983", "<button
			 * class='btn-info' onclick='getFlowChart(\"Monitor Threat Feed
			 * Ingest.bpmn\")'>view</button>" ], [ "ICS Asset Mitigation", "<div
			 * style='color:#45b145;'>APPROVED</div>", "Respond",
			 * "vspl-dev-098",
			 * 
			 * "06-08-2023 10:45:29.983", "<button class='btn-info'
			 * onclick='getFlowChart(\"ICS Asset Mitigation.bpmn\")'>view</button>" ], [
			 * "Domain_Regret_Workflow", "<div style='color:#45b145;'>APPROVED</div>",
			 * "Use Case", "vspl-dev-098", "07-08-2023 17:45:29.983", "<button
			 * class='btn-info'
			 * onclick='getFlowChart(\"Domain_Regret_Workflow.bpmn\")'>view</button>" ], [
			 * "IOCs from Email", "<div style='color:#45b145;'>APPROVED</div>",
			 * "Use Case", "vspl-dev-098", "07-08-2023 19:45:29.983", "<button
			 * class='btn-info' onclick='getFlowChart(\"ParseEmail.bpmn\")'>view</button>" ],
			 */

			[
					"Suspicious Login Fail",
					"<div style='color:#45b145;'>APPROVED</div>",
					"Suspicious",
					"poc",
					"03-10-2023 15:45:15",
					"<button class='btn-info' onclick='getFlowChart(\"Login Failed.bpmn\")'>view</button>",
			// "<button class='btn-warning'
			// onclick='myaction()'>Action</button>"
			],
			//					
			// [
			// "Block Suspicious URLs",
			// "<div style='color:#45b145;'>APPROVED</div>",
			// "Suspicious",
			// "poc",
			// "26-08-2023 19:45:29.983",
			// "<button class='btn-info' onclick='getFlowChart(\"Block
			// Suspicious URLs.bpmn\")'>view</button>",
			// "<button class='btn-warning'
			// onclick='myaction()'>Action</button>"
			// ],

			[
					"Block User Account ",
					"<div style='color:#45b145;'>APPROVED</div>",
					"Suspicious",
					"poc",
					"03-10-2023 16:03:30",
					"<button class='btn-info' onclick='getFlowChart(\"User Account Block.bpmn\")'>view</button>",
			// "<button class='btn-warning'
			// onclick='myaction()'>Action</button>"
			],

			[
					"Block Exe File ",
					"<div style='color:#45b145;'>APPROVED</div>",
					"Suspicious",
					"poc",
					"03-09-2023 16:30:05",
					"<button class='btn-info' onclick='getFlowChart(\"Exe File Block.bpmn\")'>view</button>",
			// "<button class='btn-warning'
			// onclick='myaction()'>Action</button>"
			]

	];

	$("#viewUserList").DataTable({
		lengthChange : !1,
		pageLength : 10,
		lengthChange : false,
		lengthMenu : [ [ 10, 50, 100, -1 ], [ 10, 50, 100, "All" ] ],
		retrieve : true,
		scrollX : false,
		"bFilter" : true,
		data : data,
	});

	var options = [ 'IN REVIEW', 'APPROVED', 'REJECTED', ]

	var html = "";
	for (var i = 0; i < options.length; i++) {
		html += '<option value="' + options[i] + '">' + options[i]
				+ '</option>';
	}
	document.getElementById("method").innerHTML = html;

	$("#method").multiselect({
		buttonWidth : '97%',
		includeSelectAllOption : false,
		enableFiltering : false,
		maxHeight : 200
	});
});

function getFlowChart(data) {
	// alert(data)
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location = base_url + "/login/getFlowChartData/" + data;
	// window.location = base_url + "/login/UpdateOtherAssetDetails/" + tag;
}
// ////////////////////////////
function myaction() {
	$("#ActionableModal11").modal("show");

	getTypeAction();
	ActionableSubmit();
}

function ActionableSubmit() {
	$('#submit-action')
			.click(
					function() {
						// $("#headerspinner").show();
						var values;
						var Action = $('#Action').val();
						if (Action === "Block Account") {
							values = $("#username1").val();
						}
						if (Action === "Unblock Account") {
							values = $("#username1").val();
						}
						if (Action === "Block Email") {
							values = $("#Email").val();
						}
						if (Action === "Block File") {
							values = $("#BFile").val();
						}
						if (Action === "Block IP") {
							values = $("#BlockIp").val();
						}
						if (Action === "Unblock IP") {
							values = $("#UnblockIP").val();
						}
						if (Action === "Block URL") {
							values = $("#URL").val();
						}
						if (Action === "Detonate File") {
							values = $("#dfle").val();
						}
						if (Action === "Detonate URL") {
							values = $("#Durl").val();
						}
						if (Action === "Email Address Enrichment") {
							values = $("#Addemail").val();
						}
						if (Action === "Extract Indicators From File") {
							values = $("#efle").val();
						}
						if (Action === "Application Blacklist") {
							values = $("#APPPATH").val();
						}
						if (Action === "Application Whitelist") {
							values = $("#WLAPPPATH").val();
						}
						if (submitCheck()) {
							var l = window.location;
							var base_url = l.protocol + "//" + l.host + "/"
									+ l.pathname.split('/')[1];
							var serviceUrl = base_url + "/Soar/saveaction";
							$('#headerspinner').show();
							// alert("action :"+$('#Action').val() +"
							// type:"+$('#type').val() + " dip:"+values +"
							// $('#clientip').val()"+$('#clientip').val() );
							$
									.ajax(
											{
												type : 'POST',
												url : serviceUrl,
												data : "Action="
														+ $('#Action').val()
														+ "&type="
														+ $('#type').val()
														// + "&alertData="+
														// $('#alertData').val()
														+ "&suspicious="
														+ values,
											})
									.done(
											function(data) {
												console.log("data:::" + data)
												$('#headerspinner').hide();
												// alert(data)
												if (data === "success") {
													// alert(data)
													swal({
														background : '#191c24',
														title : "Successfully!",
														text : "Action Taken.",
														type : "success",
														width : 300,
														showCancelButton : false,
														confirmButtonClass : "btn btn-success",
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
																	+ "/dashboard/Alerts"

														}
													})
												} else if (data === "clientfail") {
													// alert(data)
													swal({
														background : '#191c24',
														title : "Fail!",
														text : "Client Not Communicating",
														type : "error",
														width : 300,
														showCancelButton : false,
														confirmButtonClass : "btn btn-success",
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
																	+ "/dashboard/Alerts"

														}

													})

												}
											});

						}
					});
}

function getTypeAction() {
	var Action = $("#Action").val();

	// switch (Action) {
	// case "Block Account":
	// $("#username").show();
	// break;
	// case "Block Email":
	// $("#email").show();
	// $("#username").hide();
	//
	// break;
	// case "Block File":
	// $("#email").hide();
	// $("#username").hide();
	// $("#fle").show();
	// break;
	//			
	// case "Block File":
	// $("#email").hide();
	// $("#username").hide();
	// $("#fle").show();
	// break;
	//
	//
	// default:
	// // code block
	// }

	if (Action === "Block File") {
		$("#username").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#ubip").hide();
		$("#email").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#bfile").show();
	}

	if (Action === "Block Account") {
		$("#username").show();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
	}

	if (Action === "Unblock Account") {
		$("#username").show();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
	}

	if (Action === "Block Email") {
		$("#email").show();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#dip").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
	}

	// if (Action==="Block File"){
	// $("#email").hide();
	// $("#blapppath").hide();
	// $("#wlapppath").hide();
	// $("#username").hide();
	// $("#fle").show();
	// $("#bip").hide();
	// $("#ulr").hide();
	// $("#dip").hide();
	// $("#Ademail").hide();
	// $("#dfile").hide();
	// $("#durl").hide();
	// $("#hfile").hide();
	// $("#efile").hide();
	// $("#ubip").hide();
	// }
	if (Action === "Block IP") {
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").show();
		$("#dip").show();
		$("#ulr").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
	}

	if (Action === "Unblock IP") {
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#dip").show();
		$("#ubip").show();
		$("#ulr").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
	}

	if (Action === "Block URL") {
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#ulr").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
	}

	if (Action === "Convert file hash to corresponding hashes") {
		$("#hfile").show();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#ulr").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#efile").hide();
		$("#ubip").hide();
	}

	if (Action === "Block URL") {
		$("#ulr").show();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
	}

	if (Action === "Application Blacklist") {
		$("#blapppath").show();
		$("#wlapppath").hide();
		$("#ulr").hide();
		$("#email").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
	}
	if (Action === "Application Whitelist") {
		$("#wlapppath").show();
		$("#blapppath").hide();
		$("#ulr").hide();
		$("#email").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
	}

	if (Action === "Detonate File") {
		$("#ulr").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#dip").hide();
		$("#bip").hide();
		$("#dfile").show();
		$("#Ademail").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
	}

	if (Action === "Detonate URL") {
		$("#ulr").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#dip").hide();
		$("#durl").show();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
	}

	if (Action === "Email Address Enrichment") {
		$("#ulr").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#Ademail").show();
		$("#dip").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
	}

	if (Action === "Extract Indicators From File") {
		$("#ulr").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#dip").hide();
		$("#bip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").show();
		$("#ubip").hide();
	}
}

function showdate_time() {
	$("#modal-Procedure").modal("show");
}
function onclickdropdwn(selText) {

	// alert(selText);
	var datatext;
	datatext = selText;
	$('#FromDate').val(datatext); // Set the value of the input field with the
	// content of datatext
}

// validation for submit

function submitCheck() {
	// alert("reportCheck()....")
	indexError = 0;

	var fname = $("#type").val();
	if ($('#type').val().trim() === '') {
		validations('type', 'show');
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
// function showAlert() {

// alert("rule:::" + rule);
//

// var alertData = rule;
//

// document.getElementById("type").value = alertData;
//	  
// $('#alertData').val(alertData);
// }

