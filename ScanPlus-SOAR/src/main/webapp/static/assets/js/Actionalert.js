var time2 = "Today";
var status = "open";
var page = 1;

window.onload = function() {

	const date = new Date();
	let day = date.getDate();
	let month = date.getMonth() + 1;
	let year = date.getFullYear();
	let hour = date.getHours();
	let Minute = date.getMinutes();

	// This arrangement can be altered based on how we want the date's format to
	// appear.
	let currentDate = `${day}-${month}-${year}`;

	if (Minute < 10) {
		Minute = '0' + Minute;
	}

	if (hour >= 12) {
		$('#datetime').html(
			currentDate + ' 00:00 am to ' + hour + ':' + Minute + ' pm');

	}

	if (hour < 12) {
		$('#datetime').html(
			currentDate + ' 00:00 am to ' + hour + ':' + Minute + ' am');

	}

	// Rulelisting(status, time2)
	var rulename = $('#rule_add').val();
	// alert(rulename);
	// $('#Action').val(rulename);
	// alert("hiiiii");

	var html = '<font style="font-size: 13px"> Device Type Dashboard</font>';
	document.getElementById("b1").innerHTML = html;


	loadData();

	// Change page inline function
	window.changePage = function(direction) {
		if (direction === -1 && page > 1) page--;
		else if (direction === 1) page++;
		loadData();
	}

	// Change status inline function
	window.changeStatus = function(newStatus) {
		status = newStatus;
		page = 1; // reset to first page when status changes
		loadData();
	}


	function loadData() {
		$('#loaderrrrlist').show();
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/Rulelistingon1";

		$.ajax({
			type: 'POST',
			url: serviceUrl,
			dataType: 'json',
			data: 'time=' + time2 + '&page=' + page
		})
			.done(function(data) {

				//				alert("JSONNNN" + JSON.stringify(data));
				$('#loaderrrrlist').hide();
				console.log("Full Rules Data:", data);

				// Clear previous table/cards
				$("#rulesContainer").empty();

				$.each(data, function(i, row) {
					// Print row to check which fields exist
					console.log("Row " + i + " data:", row);

					var card = `
            <div class="rule-card">
                <h4>Rule : ${row.rulename || '-'}</h4>
                <p><b>Severity:</b> ${row.severity || 'Low'}</p>
                  <p><b>Risk Score:</b> ${row.Risk || '-'}</p>
            <p><b>Timestamp:</b> ${row.DateTime || '-'}</p>
                <p><b>Assign Playbook:</b> ${row.Action || '-'}</p>
            </div>
            `;
					$("#rulesContainer").append(card);
				});
			});
	}


}

function fieldAction(fieldName, fieldValue, documentId, loggerIp, hostName, hostIp, macAddress, osInfo, osVersion, statusInfo, severity, reason) {

	console.log("=== FIELD ACTION CALLED ===");
	console.log("Field Name:", fieldName);
	console.log("Field Value:", fieldValue);
	console.log("Document ID:", documentId);
	console.log("Logger IP:", loggerIp);
	console.log("Host Name:", hostName);
	console.log("Host IP:", hostIp);
	console.log("MAC Address:", macAddress);
	console.log("OS Info:", osInfo);
	console.log("OS Version:", osVersion);
	console.log("Status:", statusInfo);
	console.log("Severity:", severity);
	console.log("Reason:", reason);

	function safeSetContent(elementId, value) {
		const element = document.getElementById(elementId);
		if (element) {
			if (!value || value === 'undefined' || value === 'null' || value === 'NA') {
				element.textContent = 'N/A';
			} else {
				element.textContent = value;
			}
		}
	}

	// Update all fields in the offcanvas
	safeSetContent('fieldName', fieldName);
	safeSetContent('fieldValue', fieldValue);
	safeSetContent('documentId', documentId);
	safeSetContent('loggerIp', loggerIp);
	safeSetContent('hostName', hostName);
	safeSetContent('hostIp', hostIp);
	safeSetContent('macAddress', macAddress);
	safeSetContent('osInfo', osInfo);
	safeSetContent('osVersion', osVersion);
	safeSetContent('statusInfo', statusInfo);
	safeSetContent('severity', severity);
	safeSetContent('reason', reason);

	// Show the offcanvas
	try {
		const offcanvasElement = document.getElementById('fieldDetailsOffcanvas');
		if (offcanvasElement) {
			const offcanvas = new bootstrap.Offcanvas(offcanvasElement);
			offcanvas.show();
		}
	} catch (error) {
		console.error('Error showing offcanvas:', error);
	}
}

// Debug helper: verify if all required elements exist
function checkFieldElements() {
	const elements = [
		'fieldName', 'fieldValue', 'documentId',
		'loggerIp', 'hostName', 'hostIp', 'macAddress',
		'osInfo', 'osVersion', 'statusInfo', 'fieldDetailsOffcanvas'
	];

	elements.forEach(id => {
		const element = document.getElementById(id);
		console.log(`Element ${id}:`, element ? 'FOUND' : 'NOT FOUND');
	});
}

document.addEventListener('DOMContentLoaded', function() {
	console.log('Checking field elements...');
	checkFieldElements();
});

// Function to close the offcanvas
function closeFieldOffcanvas() {
	var fieldOffcanvas = bootstrap.Offcanvas.getInstance(document.getElementById('fieldDetailsOffcanvas'));
	if (fieldOffcanvas) {
		fieldOffcanvas.hide();
	}
}

function addToCaseFromOffcanvas() {
	// Get the rule name directly from the field value
	const ruleName = document.getElementById('fieldValue').textContent.trim();

	console.log('Add to Case clicked — Rule Name (from fieldValue):', ruleName);

	// Validate and use only the fieldValue
	if (ruleName && ruleName !== 'N/A' && ruleName !== 'undefined' && ruleName !== 'null') {
		// Call your existing AssignPlaybook function with the rule name
		console.log('Calling AssignPlaybook with Rule Name:', ruleName);
		AssignPlaybook(ruleName);
	} else {
		alert('Rule Name is not valid. Please select a valid rule to add to case.');
	}
}


function takeActionFromOffcanvas() {

	var ruleName = document.getElementById("fieldValue").textContent.trim();
	var severity = document.getElementById("statusInfo").textContent.trim();
	var riskScore = "N/A";
	var id = document.getElementById("documentId").textContent.trim();
	var reason = "N/A";
	var workflowStatus = "N/A";

	var Sourceip = document.getElementById("loggerIp").textContent.trim();
	var name = document.getElementById("hostName").textContent.trim();
	var ipHost = document.getElementById("hostIp").textContent.trim();
	var targetUserName = document.getElementById("fieldValue").textContent.trim();

	myaction(null, id, ruleName, Sourceip, name, ipHost, targetUserName, severity);

	RuleDescription1(ruleName, severity, riskScore, id, reason, workflowStatus);
}

// Existing function (unchanged)
function AssignPlaybook(name) {
	alert("onclickplaybook: " + name);
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/Playbook/casenameData/" + name;
}



function onclickrule(severity) {
	alert('severity' + severity)
	Rulelisting(severity, time2)
}

function Rulelisting(severity, time2) {
	//	alert("hiii" + severity)
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/RulelistingAlerts1";
	var d = [];
	$
		.ajax({
			type: 'POST',
			url: serviceUrl,
			dataType: 'json',
			data: 'severity=' + severity + "&time=" + time2,
		})
		.done(
			function(data) {

				alert("JSONNNN" + JSON.stringify(data));

				$('#loaderrrrlist').hide();
				console.log("Full Rules Data:", data);

				// Clear previous table/cards
				$("#rulesContainer").empty();

				$.each(data, function(i, row) {
					// Print row to check which fields exist
					console.log("Row " + i + " data:", row);

					var card = `
            <div class="rule-card">
                <h4>Rule Name: ${row.rulename || '-'}</h4>
                <p><b>Severity:</b> ${row.severity || 'Low'}</p>
                  <p><b>Risk Score:</b> ${row.Risk || '-'}</p>
            <p><b>Timestamp:</b> ${row.DateTime || '-'}</p>
                <p><b>Assign Playbook:</b> ${row.Action || '-'}</p>
            </div>
            `;
					$("#rulesContainer").append(card);
				});
			});
}

function showdate_time() {

	$('#modal-Procedure').modal('show');
}
$('#closedate').on('click', function() {

	$('#modal-Procedure').modal('hide');
})

function getRndInteger(min, max) {
	return Math.floor(Math.random() * (max - min)) + min;
}

function onclickdropdwn(time) {
	alert("time " + time)
	$('#modal-Procedure').modal('hide');

	// clearInterval(firstInterval);
	// clearInterval(myInterval);

	if (time == '1w') {
		$('#selected_time').html("(This week)");
		const lastweek = new Date();
		lastweek.setDate(lastweek.getDate() - 7);
		let lastweekhours = lastweek.getHours();
		let lastweekMinutes = lastweek.getMinutes();
		let lastweekdate = lastweek.getDate();

		let lastweekmonth = lastweek.getMonth() + 1;
		let lastweekyear = lastweek.getFullYear();

		let lastweekfulldate = `${lastweekdate}-${lastweekmonth}-${lastweekyear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let Minute = date.getMinutes();

		let currentDate = `${day}-${month}-${year}`;

		if (Minute < 10) {
			Minute = '0' + Minute;
		}

		if (hour >= 12) {

			$('#datetime').html(
				lastweekfulldate + ' ' + hour + ':' + Minute + ' pm to '
				+ currentDate + ' ' + hour + ':' + Minute + ' pm');
		}
		if (hour < 12) {

			$('#datetime').html(
				lastweekfulldate + ' ' + hour + ':' + Minute + ' am to '
				+ currentDate + ' ' + hour + ':' + Minute + ' am');
		}

	} else if (time == '1y') {
		$('#selected_time').html("(Last 1 year)");
		const lastYear = new Date();

		// Subtract 1 year from the current date and time
		lastYear.setFullYear(lastYear.getFullYear() - 1);

		let lastYearHours = lastYear.getHours();
		let lastYearMinutes = lastYear.getMinutes();
		let lastYearDate = lastYear.getDate();

		let lastYearMonth = lastYear.getMonth() + 1;
		let lastYearYear = lastYear.getFullYear();

		let lastYearFullDate = `${lastYearDate}-${lastYearMonth}-${lastYearYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;
		if (lastYearHours >= 12) {
			$('#datetime').html(
				lastYearFullDate + ' ' + lastYearHours + ':'
				+ lastYearMinutes + ' pm to  ' + currentDate + ' '
				+ hour + ':' + minute + 'pm'

			);
		}

		if (lastYearHours < 12) {
			$('#datetime').html(
				lastYearFullDate + ' ' + lastYearHours + ':'
				+ lastYearMinutes + ' am to  ' + currentDate + ' '
				+ hour + ':' + minute + ' am'

			);
		}

	} else if (time == '15m') {
		$('#selected_time').html("(Last 15 minutes)");
		const last15Minutes = new Date();

		// Subtract 15 minutes from the current date and time
		last15Minutes.setMinutes(last15Minutes.getMinutes() - 15);

		let last15MinutesHours = last15Minutes.getHours();
		let last15MinutesMinutes = last15Minutes.getMinutes();
		let last15MinutesDate = last15Minutes.getDate();

		let last15MinutesMonth = last15Minutes.getMonth() + 1;
		let last15MinutesYear = last15Minutes.getFullYear();

		let last15MinutesFullDate = `${last15MinutesDate}-${last15MinutesMonth}-${last15MinutesYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;

		if (last15MinutesHours >= 12) {
			$('#datetime').html(
				last15MinutesFullDate + ' ' + last15MinutesHours + ':'
				+ last15MinutesMinutes + ' pm  to ' + currentDate
				+ ' ' + hour + ':' + minute + ' pm');
		}

		if (last15MinutesHours < 12) {
			$('#datetime').html(
				last15MinutesFullDate + ' ' + last15MinutesHours + ':'
				+ last15MinutesMinutes + ' am  to ' + currentDate
				+ ' ' + hour + ':' + minute + ' am');
		}

	} else if (time == '30m') {
		$('#selected_time').html("(Last 30 minutes)");
		const last30Minutes = new Date();

		// Subtract 30 minutes from the current date and time
		last30Minutes.setMinutes(last30Minutes.getMinutes() - 30);

		let last30MinutesHours = last30Minutes.getHours();
		let last30MinutesMinutes = last30Minutes.getMinutes();
		let last30MinutesDate = last30Minutes.getDate();

		let last30MinutesMonth = last30Minutes.getMonth() + 1;
		let last30MinutesYear = last30Minutes.getFullYear();

		let last30MinutesFullDate = `${last30MinutesDate}-${last30MinutesMonth}-${last30MinutesYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;

		if (hour >= 12) {
			$('#datetime').html(
				last30MinutesFullDate + ' ' + last30MinutesHours + ':'
				+ last30MinutesMinutes + ' pm to ' + currentDate
				+ ' ' + hour + ':' + minute + ' pm'

			);

		}

		if (hour < 12) {
			$('#datetime').html(
				last30MinutesFullDate + ' ' + last30MinutesHours + ':'
				+ last30MinutesMinutes + ' am to ' + currentDate
				+ ' ' + hour + ':' + minute + ' am'

			);

		}
	}

	else if (time == '1h') {

		$('#selected_time').html("(Last 1 hour)");
		const last1Hour = new Date();

		// Subtract 1 hour from the current date and time
		last1Hour.setHours(last1Hour.getHours() - 1);

		let last1HourHours = last1Hour.getHours();
		let last1HourMinutes = last1Hour.getMinutes();
		let last1HourDate = last1Hour.getDate();

		let last1HourMonth = last1Hour.getMonth() + 1;
		let last1HourYear = last1Hour.getFullYear();

		let last1HourFullDate = `${last1HourDate}-${last1HourMonth}-${last1HourYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;

		if (hour >= 12) {

			$('#datetime').html(
				last1HourFullDate + ' ' + last1HourHours + ':'
				+ last1HourMinutes + ' pm to ' + currentDate + ' '
				+ hour + ':' + minute + ' pm');

		}

		if (hour < 12) {
			$('#datetime').html(
				last1HourFullDate + ' ' + last1HourHours + ':'
				+ last1HourMinutes + ' am to ' + currentDate + ' '
				+ hour + ':' + minute + ' am');
		}

	}

	else if (time == '24h') {
		$('#selected_time').html("(Last 24 hours)");
		const last24Hours = new Date();

		// Subtract 24 hours (1 day) from the current date and time
		last24Hours.setDate(last24Hours.getDate() - 1);

		let last24HoursHours = last24Hours.getHours();
		let last24HoursMinutes = last24Hours.getMinutes();
		let last24HoursDate = last24Hours.getDate();

		let last24HoursMonth = last24Hours.getMonth() + 1;
		let last24HoursYear = last24Hours.getFullYear();

		let last24HoursFullDate = `${last24HoursDate}-${last24HoursMonth}-${last24HoursYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;

		if (hour >= 12) {

			$('#datetime').html(
				last24HoursFullDate + ' ' + last24HoursHours + ':'
				+ last24HoursMinutes + ' pm to ' + currentDate
				+ ' ' + hour + ':' + minute + ' pm');
		}
		if (hour < 12) {
			$('#datetime').html(
				last24HoursFullDate + ' ' + last24HoursHours + ':'
				+ last24HoursMinutes + ' am to ' + currentDate
				+ ' ' + hour + ':' + minute + ' am');
		}
	}

	else if (time == '24d') {

		const last24Days = new Date();

		// Subtract 24 days from the current date and time
		last24Days.setDate(last24Days.getDate() - 24);

		let last24DaysHours = last24Days.getHours();
		let last24DaysMinutes = last24Days.getMinutes();
		let last24DaysDate = last24Days.getDate();

		let last24DaysMonth = last24Days.getMonth() + 1;
		let last24DaysYear = last24Days.getFullYear();

		let last24DaysFullDate = `${last24DaysDate}-${last24DaysMonth}-${last24DaysYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;

		if (hour >= 12) {

			$('#datetime').html(
				last24DaysFullDate + ' ' + last24DaysHours + ':'
				+ last24DaysMinutes + ' pm to ' + currentDate + ' '
				+ hour + ':' + minute + ' pm');

		}

		if (hour < 12) {

			$('#datetime').html(
				last24DaysFullDate + ' ' + last24DaysHours + ':'
				+ last24DaysMinutes + ' am to ' + currentDate + ' '
				+ hour + ':' + minute + ' am');

		}

	}

	else if (time == '7d') {

		$('#selected_time').html("(Last 7 days)");
		const last7Days = new Date();

		// Subtract 7 days from the current date and time
		last7Days.setDate(last7Days.getDate() - 7);

		let last7DaysHours = last7Days.getHours();
		let last7DaysMinutes = last7Days.getMinutes();
		let last7DaysDate = last7Days.getDate();

		let last7DaysMonth = last7Days.getMonth() + 1;
		let last7DaysYear = last7Days.getFullYear();

		let last7DaysFullDate = `${last7DaysDate}-${last7DaysMonth}-${last7DaysYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;
		if (hour >= 12) {

			$('#datetime').html(
				last7DaysFullDate + ' ' + last7DaysHours + ':'
				+ last7DaysMinutes + ' pm to ' + currentDate + ' '
				+ hour + ':' + minute + 'pm');
		}
		if (hour < 12) {

			$('#datetime').html(
				last7DaysFullDate + ' ' + last7DaysHours + ':'
				+ last7DaysMinutes + ' am to ' + currentDate + ' '
				+ hour + ':' + minute + 'am');
		}

	}

	else if (time == '30d') {
		$('#selected_time').html("(Last 30 days)");

		const last30Days = new Date();

		// Subtract 30 days from the current date and time
		last30Days.setDate(last30Days.getDate() - 30);

		let last30DaysHours = last30Days.getHours();
		let last30DaysMinutes = last30Days.getMinutes();
		let last30DaysDate = last30Days.getDate();

		let last30DaysMonth = last30Days.getMonth() + 1;
		let last30DaysYear = last30Days.getFullYear();

		let last30DaysFullDate = `${last30DaysDate}-${last30DaysMonth}-${last30DaysYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;
		if (hour >= 12) {
			$('#datetime').html(
				last30DaysFullDate + ' ' + last30DaysHours + ':'
				+ last30DaysMinutes + ' pm to ' + currentDate + ' '
				+ hour + ':' + minute + ' pm');
		}

		if (hour < 12) {
			$('#datetime').html(
				last30DaysFullDate + ' ' + last30DaysHours + ':'
				+ last30DaysMinutes + ' am to ' + currentDate + ' '
				+ hour + ':' + minute + ' am');
		}

	}

	else if (time == '90d') {
		$('#selected_time').html("(Last 90 days)");
		const last90Days = new Date();

		// Subtract 90 days from the current date and time
		last90Days.setDate(last90Days.getDate() - 90);

		let last90DaysHours = last90Days.getHours();
		let last90DaysMinutes = last90Days.getMinutes();
		let last90DaysDate = last90Days.getDate();

		let last90DaysMonth = last90Days.getMonth() + 1;
		let last90DaysYear = last90Days.getFullYear();

		let last90DaysFullDate = `${last90DaysDate}-${last90DaysMonth}-${last90DaysYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;

		if (hour >= 12) {
			$('#datetime').html(
				last90DaysFullDate + ' ' + last90DaysHours + ':'
				+ last90DaysMinutes + ' pm to ' + currentDate + ' '
				+ hour + ':' + minute + ' pm');

		}

		if (hour < 12) {
			$('#datetime').html(
				last90DaysFullDate + ' ' + last90DaysHours + ':'
				+ last90DaysMinutes + ' am to ' + currentDate + ' '
				+ hour + ':' + minute + ' am');

		}

	} else {
		$('#selected_time').html("(Today)");
		const date = new Date();

		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let Minute = date.getMinutes();

		let currentDate = `${day}-${month}-${year}`;

		if (Minute < 10) {
			Minute = '0' + Minute;
		}

		if (hour >= 12) {
			$('#datetime').html(
				currentDate + ' 00:00 pm to  ' + hour + ':' + Minute
				+ ' pm');

		}

	}

	time2 = time;
	Rulelisting('open', time2);
	$('#loaderrrrlist').show();

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/Rulelistingon1";
	var d = [];
	$
		.ajax({
			type: 'POST',
			url: serviceUrl,
			dataType: 'json',
			data: '&time=' + time2
		})
		.done(
			function(data) {

				alert("JSONNNN" + JSON.stringify(data));
				$('#loaderrrrlist').hide();
				console.log("Full Rules Data:", data);

				// Clear previous table/cards
				$("#rulesContainer").empty();

				$.each(data, function(i, row) {
					// Print row to check which fields exist
					console.log("Row " + i + " data:", row);

					var card = `
            <div class="rule-card">
                <h4>Rule Name: ${row.rulename || '-'}</h4>
                <p><b>Severity:</b> ${row.severity || 'Low'}</p>
                  <p><b>Risk Score:</b> ${row.Risk || '-'}</p>
            <p><b>Timestamp:</b> ${row.DateTime || '-'}</p>
                <p><b>Assign Playbook:</b> ${row.Action || '-'}</p>
            </div>
            `;
					$("#rulesContainer").append(card);
				});
			});

}


$(document).ready(function() {

	var modal = document.getElementById('modal-viewAssign');
	var searchButton = document.getElementById('searchbtn');
	var currentOccurrences = [];
	var currentOccurrenceIndex = 0;

	searchButton.onclick = function() {
		var searchText = document.getElementById('searching').value.trim();
		clearPreviousHighlight(); // Clear previous highlighting before applying a
		// new search

		// Perform the search and collect occurrences
		currentOccurrences = findOccurrences(modal, searchText);

		// Highlight and scroll through occurrences
		highlightAndScroll();
		// highlightAndScrollBackward();
		document.getElementById('searching').focus();
	};

	function findOccurrences(container, searchText) {
		var regex = new RegExp(escapeRegExp(searchText), 'gi');
		var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
		var occurrences = [];

		// Collect all occurrences
		while (walker.nextNode()) {
			var node = walker.currentNode;
			var matches = node.nodeValue.match(regex);

			if (matches) {
				occurrences.push({ node: node, matches: matches[0] });
			}
		}

		return occurrences;
	}

	function escapeRegExp(text) {
		return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
	}

	function highlightAndScroll() {
		if (currentOccurrenceIndex < currentOccurrences.length) {
			var occurrence = currentOccurrences[currentOccurrenceIndex];
			var range = document.createRange();
			range.setStart(occurrence.node, occurrence.node.nodeValue.indexOf(occurrence.matches));
			range.setEnd(
				occurrence.node,
				occurrence.node.nodeValue.indexOf(occurrence.matches) + occurrence.matches.length
			);

			var span = document.createElement('span');
			span.className = 'highlight';
			range.surroundContents(span);

			// Scroll to the highlighted element
			span.scrollIntoView({ behavior: 'smooth', block: 'center' });

			// Move to the next occurrence for the next search
			currentOccurrenceIndex++;
		} else {
			// Reset the index for the next search


			currentOccurrenceIndex = currentOccurrences.length - 1;
			highlightAndScrollBackward();

			// highlightAndScrollBackward();
		}
	}




	function highlightAndScrollBackward() {

		while (currentOccurrenceIndex >= 0 && currentOccurrenceIndex < currentOccurrences.length) {
			clearPreviousHighlight();

			var occurrence = currentOccurrences[currentOccurrenceIndex];
			var range = document.createRange();
			range.setStart(occurrence.node, occurrence.node.nodeValue.indexOf(occurrence.matches));
			range.setEnd(
				occurrence.node,
				occurrence.node.nodeValue.indexOf(occurrence.matches) + occurrence.matches.length
			);

			var span = document.createElement('span');
			span.className = 'highlight';
			range.surroundContents(span);

			// Scroll to the highlighted element
			span.scrollIntoView({ behavior: 'smooth', block: 'center' });

			// Move to the previous occurrence for the backward search
			currentOccurrenceIndex--;

			// Exit the loop if at the beginning
			if (currentOccurrenceIndex < 0) {
				break;
			}
		}

		// Reset the index if the search is completed or at the beginning
		if (currentOccurrenceIndex < 0) {
			currentOccurrenceIndex = 0;
		}
	}



	function clearPreviousHighlight() {
		var highlightedElements = modal.querySelectorAll('.highlight');
		highlightedElements.forEach(function(element) {
			var parent = element.parentNode;
			while (element.firstChild) {
				parent.insertBefore(element.firstChild, element);
			}
			parent.removeChild(element);
		});
	}
});



function RuleDescription1(ruleName, severity, riskScore, id, reason, workflowStatus) {
	alert("ruleNamemmmmm  " + ruleName);

	// Set the rule name in the Type field
	$("#type").val(ruleName);

	var offcanvasElement = document.getElementById('ActionableOffcanvas');
	var offcanvas = new bootstrap.Offcanvas(offcanvasElement);
	offcanvas.show();

	console.log("RuleDescription1 function called with parameters:", ruleName, severity, riskScore, id, reason, workflowStatus);
}



function myaction(button, id, path, Sourceip, name, ipHost, targetUserName, severity) {
	console.log("targetUserName:", targetUserName);
	alert("ipHost" + ipHost);

	var select = document.getElementById("username1");
	var options = [];
	options.push(targetUserName);
	options.push(name);

	// Clear existing options in the dropdown
	select.innerHTML = '';

	for (var i = 0; i < options.length; i++) {
		var opt = options[i];

		// Check if the option already exists in the dropdown
		if (!optionExists(select, opt)) {
			var el = document.createElement("option");
			el.textContent = opt;
			el.value = opt;
			if (i === 0) {
				el.setAttribute("selected", "selected");
			}
			select.appendChild(el);
		}
	}

	// Function to check if an option already exists in the dropdown
	function optionExists(select, value) {
		var options = select.options;
		for (var i = 0; i < options.length; i++) {
			if (options[i].value === value) {
				return true; // Option already exists
			}
		}
		return false; // Option does not exist
	}


	$(document).ready(function() {
		$('#ruleAction').change(function() {
			var selectedAction = $(this).val();
			if (selectedAction === 'allow' || selectedAction === 'block' || selectedAction === 'notify') {
				$('#inputField').show();
			} else {
				$('#inputField').hide();
			}
		});
	});


	$("#APPPATH").val(path)
	$("#WLAPPPATH").val(path)
	$("#REFILE").val(path)
	$("#BlockIp").val(Sourceip)

	// $("#UnblockIP").val(Sourceip)
	// $("#username1").val(name)

	$("#usernameAC").val(name)

	// $("#inputValue").val(Action)

	$("#passuser").val()
	$("#targetuser").val(targetUserName)
	$("#EnableHostIp").val(ipHost)

	// $("#DisableHostIp").val(ipHost)

	$("#DisableNetwork").val(Sourceip)

	var conditionMet = true;
	var dropdown = document.getElementById("Action");
	dropdown.selectedIndex = 0;

	// $("#Action").val();
	// $("#Action").prepend("<option value=''>Please Select</option>");

	// REPLACED: $("#ActionableModal11").modal("show");
	// WITH: Show offcanvas instead of modal
	var offcanvasElement = document.getElementById('ActionableOffcanvas');
	var offcanvas = new bootstrap.Offcanvas(offcanvasElement);
	offcanvas.show();

	var action = $(button).closest('tr').find('td:eq(4)').text();

	// var clientip = $(button).closest('tr').find('td:eq(10)').text();
	var action = $(button).closest('tr').find('td:eq(4)').text();
	$("#type").val(action)

	var actionDropdown = $("#Action");
	actionDropdown.empty();
	if (action === "Enumeration of Administrator Accounts") {
		// $("#Action").val("Unblock Account");
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');

		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');

		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');

	}


	else if (action === "Unusual Parent-Child Relationship") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Block IP">Block IP</option>');
		actionDropdown
			.append('<option value="Unblock IP">Unblock IP</option>');


	}

	else if (action === "Windows Network Enumeration") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');

		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');

		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');


	}

	else if (action === "Suspicious MS Office Child Process") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Start Service">Start Service</option>');
		actionDropdown
			.append('<option value="Stop Service">Stop Service</option>');
		actionDropdown
			.append('<option value="Start Process">Start Process</option>');
		actionDropdown
			.append('<option value="Stop Process">Stop Process</option>');
		actionDropdown
			.append('<option value="Delete File">Delete File</option>');
		actionDropdown
			.append('<option value="Reset Password">Reset Password</option>');
		actionDropdown
			.append('<option value="Service enable">Service enable</option>');
		actionDropdown
			.append('<option value="Service disable">Service disable</option>');
		actionDropdown
			.append('<option value="Block File">Block File</option>');
		actionDropdown
			.append('<option value="Unblock File">Unblock File</option>');

	}

	//	else if (action === "Whoami Process Activity") {
	//		$("#Action").val("Unblock Account");
	//	}

	else if (action === "Svchost spawning Cmd") {
		$("#Action").val("Unblock Account");
	}

	//	else if (action.trim() === "Whoami Process Activity") {
	//		$("#Action").val("Unblock Account");
	//	}

	else if (action === "Whoami Process Activity") {
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
	}


	else if (action === "Credential Acquisition via Registry Hive Dumping") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');

		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');

		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');

	}


	else if (action === "Multiple Alerts in Different ATT&CK Tactics on a Single Host") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Network">Disable Network</option>');

	}

	else if (action === "Mounting Hidden or WebDav Remote Shares") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Block IP">Block IP</option>');
		actionDropdown
			.append('<option value="Unblock IP">Unblock IP</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');


	}

	else if (action === "Suspicious CertUtil Commands") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');

	}

	else if (action === "Unusual Network Activity from a Windows System Binary") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Network">Disable Network</option>');

	}

	else if (action === "Disable Windows Firewall Rules via Netsh") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');


	}


	else if (action === "Failed logins Followed By Successful Login and a Password Change") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Block IP">Block IP</option>');
		actionDropdown
			.append('<option value="Unblock IP">Unblock IP</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');


	}

	else if (action === "Multiple Failed logins Followed By Successful Login") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Block IP">Block IP</option>');
		actionDropdown
			.append('<option value="Unblock IP">Unblock IP</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Reset Password">Reset Password</option>');


	}

	else if (action === "Multiple Failed logins") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Block IP">Block IP</option>');
		actionDropdown
			.append('<option value="Unblock IP">Unblock IP</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Reset Password">Reset Password</option>');

	}

	else if (action === "Windows Firewall State : OFF") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');

		//		actionDropdown
		//                .append('<option value="Get Hash">Get Hash</option>');
		actionDropdown
			.append('<option value="Block Port">Block Port</option>');
		actionDropdown
			.append('<option value="Allow Port">Allow Port</option>');
		actionDropdown
			.append('<option value="Start Service">Start Service</option>');
		actionDropdown
			.append('<option value="Stop Service">Stop Service</option>');
		actionDropdown
			.append('<option value="Stop Process">Stop Process</option>');
		actionDropdown
			.append('<option value="Delete File">Delete File</option>');
		actionDropdown
			.append('<option value="Reset Password">Reset Password</option>');
		actionDropdown
			.append('<option value="Service enable">Service enable</option>');
		actionDropdown
			.append('<option value="Service disable">Service disable</option>');
		actionDropdown
			.append('<option value="Block File">Block File</option>');
		actionDropdown
			.append('<option value="Unblock File">Unblock File</option>');
		//        actionDropdown
		//               .append('<option value="Install package">Install package</option>'); 
		//        actionDropdown
		//               .append('<option value="Uninstall package">Uninstall package</option>'); 
		//        actionDropdown
		//               .append('<option value="Rename File">Rename File</option>'); 
		//        actionDropdown
		//               .append('<option value="Registry recovery">Registry recovery</option>'); 

	}

	else if (action === "Disable Windows Firewall Rules via Netsh") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
	}


	else if (action === "Windows Service Installed via an Unusual Client") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
	}


	else if (action === "Service Command Lateral Movement") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');

	}


	else if (action === "Multiple Alerts Involving a User") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');

	}

	else if (action === "File Creation Time Changed") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Block Port">Block Port</option>');
		actionDropdown
			.append('<option value="Allow Port">Allow Port</option>');
		actionDropdown
			.append('<option value="Start Service">Start Service</option>');
		actionDropdown
			.append('<option value="Stop Service">Stop Service</option>');
		actionDropdown
			.append('<option value="Stop Process">Stop Process</option>');
		actionDropdown
			.append('<option value="Delete File">Delete File</option>');

		actionDropdown
			.append('<option value="Service enable">Service enable</option>');
		actionDropdown
			.append('<option value="Service disable">Service disable</option>');
		actionDropdown
			.append('<option value="Block File">Block File</option>');
		actionDropdown
			.append('<option value="Unblock File">Unblock File</option>');

	}

	else if (action === "Clearing Windows Event Logs") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Block Port">Block Port</option>');
		actionDropdown
			.append('<option value="Allow Port">Allow Port</option>');
		actionDropdown
			.append('<option value="Start Service">Start Service</option>');
		actionDropdown
			.append('<option value="Stop Service">Stop Service</option>');
		actionDropdown
			.append('<option value="Stop Process">Stop Process</option>');
		actionDropdown
			.append('<option value="Delete File">Delete File</option>');

		actionDropdown
			.append('<option value="Service enable">Service enable</option>');
		actionDropdown
			.append('<option value="Service disable">Service disable</option>');
		actionDropdown
			.append('<option value="Block File">Block File</option>');
		actionDropdown
			.append('<option value="Unblock File">Unblock File</option>');

	}

	else if (action === "Mshta Making Network Connections") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');

	}


	else {
		// Add different options when the condition is not met
		actionDropdown
			.append('<option value="Please Select">Please Select </option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Unblock IP">Unblock IP</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Block IP">Block IP</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		//		actionDropdown
		//                .append('<option value="Get Hash">Get Hash</option>');
		actionDropdown
			.append('<option value="Block Port">Block Port</option>');
		actionDropdown
			.append('<option value="Allow Port">Allow Port</option>');
		actionDropdown
			.append('<option value="Start Service">Start Service</option>');
		actionDropdown
			.append('<option value="Stop Service">Stop Service</option>');
		actionDropdown
			.append('<option value="Stop Process">Stop Process</option>');
		actionDropdown
			.append('<option value="Delete File">Delete File</option>');
		actionDropdown
			.append('<option value="Reset Password">Reset Password</option>');
		actionDropdown
			.append('<option value="Service enable">Service enable</option>');
		actionDropdown
			.append('<option value="Service disable">Service disable</option>');
		actionDropdown
			.append('<option value="Block File">Block File</option>');
		actionDropdown
			.append('<option value="Unblock File">Unblock File</option>');

		// actionDropdown
		// .append('<option value="Disable Network">Disable Network</option>');

	}

	getTypeAction();
	ActionableSubmit(id, ipHost, severity);
	// $("#Action").val();
}


function addtocase(button, id) {
	//alert("id"+id)
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/Playbook/caseplaybookdata/" + id;
}


$('#Submit_case').click(function() {

	if (!checkuserform()) {
		event.preventDefault();
	} else if (checkuserform()) {
		Submitcase777();
	}
}).show();


function Submitcase777() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/SaveCases";

	$.ajax(
		{
			type: 'POST',
			url: serviceUrl,
			data: "case_Name=" + $('#case_Name').val() + "&case_priority="
				+ $('#case_priority').val() + "&case_Name_duetime="
				+ $('#case_Name_duetime').val() + "&case_summery="
				+ $('#case_summery').val() + "&Sub_Case_Name="
				+ $('#sub_case_name').val(),
		}).done(
			function(data) {

				swal({
					background: '#191c24',
					title: "Successfull!",
					text: "Success!",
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
							+ "/admin/all_eventDashboard1"
					}
				})
				// procedure();
			});
}

var callToolTipCreateUser = function(fieldName, status) {

	if (fieldName == "case_Name_duetime") {
		var errorMessage = "<span>Please Enter Due Date<span>";
	} else if (fieldName == "case_summery") {
		var errorMessage = "<span>Please Enter Summary<span>";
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
var checkuserform = function() {

	indexError = 0;

	if ($('#case_Name_duetime').val().trim() === '') {
		callToolTipCreateUser('case_Name_duetime', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#case_summery').val().trim() === '') {
		callToolTipCreateUser('case_summery', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}

	if (indexError > 0) {

		return false;

	} else {
		return true;

	}

};

// focus out
$('#case_Name_duetime').on('focusout', function() {
	var usertype = $('#case_Name_duetime').val();

	if (usertype == "") {
		callToolTipCreateUser('case_Name_duetime', 'show');
	} else {
		callToolTipCreateUser('case_Name_duetime', 'hide');
	}
});

$('#case_summery').on('focusout', function() {
	var usertype = $('#case_summery').val();

	if (usertype == "") {
		callToolTipCreateUser('case_summery', 'show');
	} else {
		callToolTipCreateUser('case_summery', 'hide');
	}
});



function ActionableSubmit(id, ipHost, severity) {

	//	alert("click");
	// console.log("TargetUser:::"+selectedValue)
	//	alert("severity::: " + severity + "Iddddd " + id + "ipHosttttttt " + ipHost);

	$('#submit-action')
		.click(
			function() {

				// alert("iphost " + ipHost);

				var Action = $('#Action').val();
				var values;

				//var values1;
				if (Action === "Block Account") {

					values = $("#usernameAC").val();
				}

				if (Action === "Unblock Account") {

					values = $("#usernameAC").val();
				}

				if (Action === "Start Service") {

					values = $("#startser").val();
				}

				if (Action === "Stop Service") {

					values = $("#stopser").val();
				}

				if (Action === "Start Process") {

					values = $("#startpro").val();
				}

				if (Action === "Stop Process") {

					values = $("#stoppro").val();
				}

				if (Action === "Delete File") {

					values = $("#delfil").val();
				}

				if (Action === "Reset Password") {

					//values = $("#passuser").val();
					values = $("#Repass").val();
					// alert("Reset Password"+values)
				}

				if (Action === "Rename File") {

					// values = $("#REFILE").val();
					values = $("#RENAMEFILE").val();
				}

				if (Action === "Registry recovery") {

					values = $("#REGRECOVERY").val();
				}

				if (Action === "Get Hash") {

					values = $("#HASHPPATH").val();
				}

				if (Action === "Block File") {

					values = $("#BLOCKFILE").val();
				}

				if (Action === "Unblock File") {

					values = $("#UNBLOCKFILE").val();
				}

				if (Action === "Service enable") {

					values = $("#Serenb").val();
				}

				if (Action === "Service disable") {

					values = $("#Serdis").val();
				}

				if (Action === "Block Port") {

					values = $("#PortB").val();
				}

				if (Action === "Allow Port") {

					values = $("#PORTALLOW").val();
				}

				if (Action === "Install package") {

					values = $("#INSTALLPKG").val();
				}

				if (Action === "Uninstall package") {

					values = $("#UNINSTALLPKG").val();
				}

				if (Action === "Block Email") {

					values = $("#Email").val();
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

				if (Action === "Enable Firewall") {

					values = $("#EnableHostIp").val();
				}

				if (Action === "Disable Firewall") {

					values = $("#DisableHostIp").val();
				}

				if (Action === "Disable Network") {

					values = $("#DisableNetwork").val();
				}

				var myObject = {};

				console.log("data:::::MMMMMM")

				var searchVal = [];
				myObject.requestType = "SOARAGENT";
				myObject.ipaddress = ipHost;
				myObject.action = Action;
				myObject.typerules = $("#type").val();
				myObject.id = id;
				myObject.actionType = "Manual";

				if ($("#passuser").val() != values && $("#passuser").val() !== "") {
					myObject.suspicious = $("#passuser").val();
				} else {
					myObject.suspicious = values;
				}

				myObject.password = $("#Repass").val();

				const date = new Date();
				const formattedDate = `${date.getDate().toString().padStart(2, '0')}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getFullYear()} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`;

				console.log(formattedDate);
				console.log("formattedDateformattedDateformattedDate" + formattedDate);

				myObject.timestamp = formattedDate;
				//console.log(myObject);
				myObject.severity = severity;

				searchVal.push(myObject);

				var myString = JSON.stringify(searchVal);

				console.log("myString: " + myString)

				var l = window.location;
				var base_url = l.protocol + "//" + l.host + "/"
					+ l.pathname.split('/')[1];
				var serviceUrl = base_url + "/Soar/RequestInsertForApproval1";
				$('#headerspinner').show();

				$
					.ajax({
						type: 'GET',
						url: serviceUrl,
						//						data: "jsonString=" + myString,
						data: "jsonString=" + encodeURIComponent(myString), // ✅ Encoding added
					})
					.done(
						function(data) {
							//  alert("Raw server response:" + JSON.stringify(data));
							console.log("Raw server response:", JSON.stringify(data));

							// Make sure data is a string and check case-insensitively for 'SUCCESS'
							if (String(data).toUpperCase().includes('SUCCESS')) {
								var requerString = data.substring(data.indexOf('~') + 1).trim();
								console.log("Parsed requerString:", requerString);

								var l = window.location;
								var base_url12 = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
								var serviceUrl2 = base_url12 + "/Soar/sendRequestofServer1";

								$.ajax({
									url: serviceUrl2,
									type: 'GET',
									data: { requerString: requerString },
									timeout: 10000, // 10 seconds timeout added
									success: function(data12) {
										//										 alert("Secondary server response (data12):" + data12)
										console.log("Secondary server response (data12):", data12);
										$('#headerspinner').hide();

										if (data12 === "success") {
											swal({
												background: '#191c24',
												title: "Successfully!",
												text: "Action Taken!",
												icon: "success",
												type: "success",
												width: 300,
												showCancelButton: false,
												confirmButtonClass: "btn btn-success",
												cancelButtonClass: "btn btn-danger m-l-10",
												preConfirm: function() {
													var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
													window.location.href = base_url + "/admin/all_eventDashboard1";
												}
											});
										} else if (data12 === "clientfail") {
											swal({
												background: '#191c24',
												title: "Fail!",
												text: "Server Not Reachable",
												icon: "error",
												type: "error",
												width: 300,
												showCancelButton: false,
												confirmButtonClass: "btn btn-success",
												cancelButtonClass: "btn btn-danger m-l-10",
												preConfirm: function() {
													var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
													window.location.href = base_url + "/admin/all_eventDashboard1";
												}
											});
										}
									},
									error: function(jqXHR, textStatus, errorThrown) {
										$('#headerspinner').hide();

										var l = window.location;
										if (textStatus === 'timeout') {
											swal({
												background: '#191c24',
												title: "Timeout!",
												text: "Connection to server timed out.",
												type: "error",
												icon: "error",
												width: 300,
												showCancelButton: false,
												confirmButtonClass: "btn btn-success",
												cancelButtonClass: "btn btn-danger m-l-10",
												preConfirm: function() {
													var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
													window.location.href = base_url + "/admin/all_eventDashboard1";
												}
											});
										} else {
											swal({
												background: '#191c24',
												title: "Error!",
												type: "error",
												text: "Could not contact secondary server",
												icon: "error",
												width: 300,
												showCancelButton: false,
												confirmButtonClass: "btn btn-success",
												cancelButtonClass: "btn btn-danger m-l-10",
												preConfirm: function() {
													var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
													window.location.href = base_url + "/admin/all_eventDashboard1";
												}
											});
										}
									}

								});

							} else {
								$('#headerspinner').hide();
								swal({
									background: '#191c24',
									title: "Failed!",
									text: "Fail to Insert Data",
									icon: "error",
									type: "error",
									width: 300,
									showCancelButton: false,
									confirmButtonClass: "btn btn-success",
									cancelButtonClass: "btn btn-danger m-l-10",
									preConfirm: function() {
										var l = window.location;
										var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
										window.location.href = base_url + "/admin/all_eventDashboard1";
									}
								});
							}
						}
					);
			});


	$('#backbutton').click(function() {
		resetForm(); // Reset the form fields

		$('#headerspinner').hide();

		window.history.back();
	});


	function resetForm() {
		$('#Action').val('');

	}
}

function getTypeAction() {
	$("#actionmodal").show();
	var Action = $("#Action").val();
	if (Action === "Account Enrichment") {
		$("#username").hide();
		$("#username1").hide();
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
		$("#acntenc").show();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();

	}

	if (Action === "Block Account") {
		$("#userSelect").hide();
		$("#username1").hide();
		$("#UBA").show();
		$("#username").hide();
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
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}

	if (Action === "Unblock Account") {
		$("#UBA").hide();
		$("#username1").hide();
		$("#userSelect").hide();
		$("#UBA").show()
		$("#username").hide();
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
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}


	if (Action === "Block Email") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}


	if (Action === "Block IP") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();

	}

	if (Action === "Unblock IP") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}

	if (Action === "Block URL") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();

	}

	if (Action === "Convert file hash to corresponding hashes") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();

	}

	if (Action === "Block URL") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();

	}

	if (Action === "Application Blacklist") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}
	if (Action === "Application Whitelist") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}

	if (Action === "Detonate File") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}

	if (Action === "Detonate URL") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}

	if (Action === "Email Address Enrichment") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();

	}

	if (Action === "Extract Indicators From File") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();

	}

	if (Action === "Enable Firewall") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#eip").show();
		$("#hdip").hide();
		$("#blapppath").hide();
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
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}

	if (Action === "Disable Firewall") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#eip").hide();
		$("#hdip").show();
		$("#blapppath").hide();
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
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}

	if (Action === "Disable Network") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#blapppath").hide();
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
		$("#dnip").show();
		$("#tuser").hide();
		$("#ubl").hide();

		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}

	if (Action === "Start Service") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#username").hide();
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
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();

		$("#startprocess").hide();
		$("#stoprocess").hide();
		$("#deletefil").hide();
		$("#stopservice").hide();
		$("#startservice").show();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}


	if (Action === "Stop Service") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#username").hide();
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
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();

		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#deletefil").hide();
		$("#startservice").hide();
		$("#stopservice").show();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}


	if (Action === "Start Process") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#username").hide();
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
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();

		$("#deletefil").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#stoprocess").hide();
		$("#startprocess").show();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}


	if (Action === "Stop Process") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#username").hide();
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
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();

		$("#deletefil").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#startprocess").hide();
		$("#stoprocess").show();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}

	if (Action === "Delete File") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#username").hide();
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
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();

		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").show();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}

	if (Action === "Reset Password") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#username").hide();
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
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();

		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").show();
		$("#serenable").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").show();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}

	if (Action === "Service enable") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#username").hide();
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
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();

		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serenable").show();
		$("#serdisable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();

	}

	if (Action === "Service disable") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#username").hide();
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
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();

		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#serdisable").show();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();

	}

	if (Action === "Get Hash") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#email").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").show();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();

	}

	if (Action === "Block File") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#blockfile").show();
		$("#hashppath").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}

	if (Action === "Unblock File") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#blockfile").hide();
		$("#hashppath").hide();
		$("#Unblockfile").show();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();

	}

	if (Action === "Block Port") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#blockfile").hide();
		$("#hashppath").hide();
		$("#Unblockfile").hide();
		$("#portblock").show();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}

	if (Action === "Allow Port") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#blockfile").hide();
		$("#hashppath").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").show();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();

	}
	if (Action === "Install package") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#blockfile").hide();
		$("#hashppath").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").show();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();

	}
	if (Action === "Uninstall package") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#blockfile").hide();
		$("#hashppath").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").show();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();

	}

	if (Action === "Rename File") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#blockfile").hide();
		$("#hashppath").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#refile").show();
		$("#renameFile").show();
		$("#regrecovery").hide();

	}

	if (Action === "Registry recovery") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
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
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#blockfile").hide();
		$("#hashppath").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").show();

	}



	// $('#backButton').click(function() {
	// // Hide the spinner
	// $('#headerspinner').hide();
	// // Perform any other actions needed when the back button is clicked
	// // For example, you might want to navigate back in history
	// window.history.back();
	// });

}

// function showdate_time() {
// $("#modal-Procedure").modal("show");
// }
// function onclickdropdwn(selText) {
//
// // alert(selText);
// var datatext;
// datatext = selText;
// $('#FromDate').val(datatext); // Set the value of the input field with the
// // content of datatext
// }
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

// ------call tool tip------------------------

var validations = function(fieldName, status) {
	if (fieldName == "type") {
		var errorMessage = "<span>Please Enter type</span>";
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

$('#type').on('focusout', function() {
	if ($('#type').val().trim() == "") {
		callToolTipAddUser('type', 'show');
	} else {
		validations('type', 'hide');
	}
});



function myFunction(id) {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url
		+ "/dashboard/getAllEventListingparticularidalert";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		data: 'id=' + id
	}).done(function(data) {
		console.log("Data:" + data)

		var jsonObj = JSON.parse(data);
		var jsonPretty = JSON.stringify(jsonObj, null, '\t');

		$("#json").JSONView(jsonObj);
		$("#json-collapsed").JSONView(jsonObj, { collapsed: true, nl2br: true, recursive_collapser: true });


		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/getAllEventListingdistinctrulename";

		// var serviceUrl = base_url +
		// "/geographicaldashboard/getAllEventListingdistinctrule";


		$.ajax({
			type: 'POST',
			url: serviceUrl,
			dataType: 'json',
			// data: 'id=' + msg
		}).done(function(rulename) {
			// console.log("RuleName Data:" + data);
			const filterStrings = rulename;
			// console.log("RuleName filterStrings:" + filterStrings);

			var filterKeyMappings = {
				'firewall off': ['alert.rule.name', 'host.hostname', 'host.mac', 'host.ip', 'alert.rule.risk_score', '@timestamp', 'logger_ip', 'message', 'event.code'],

				'Kernel Object data5': ['alert.rule.name', 'host.hostname', 'host.mac', 'host.ip', 'alert.rule.risk_score', '@timestamp', 'logger_ip', 'message'],
				'Kernel Object data': ['alert.rule.name', 'host.hostname', 'host.mac', 'host.ip', 'alert.rule.risk_score', '@timestamp', 'logger_ip', 'message'],
				'Kernel Object data4': ['alert.rule.name', 'host.hostname', 'host.mac', 'host.ip', 'alert.rule.risk_score', '@timestamp', 'logger_ip', 'message'],
				'Alerting': ['alert.rule.name', 'alert.rule.severity', 'host.hostname', 'host.mac', 'host.ip', 'alert.rule.risk_score', '@timestamp', 'log.level', 'logger_ip', 'message'],
				'Indicator Match': ['host.hostname', 'alert.rule.tags', 'host.mac', 'event.code', 'host.ip', 'host.id', 'alert.rule.risk_score', '@timestamp', 'log.level', 'logger_ip', 'alert.workflow_status', 'message'],
				'The access history in hive': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'log.level', 'logger_ip', 'message'],
				'RDP Inbound Traffic': ['host.hostname', 'host.mac', 'source.ip', 'source.port', 'destination.port', 'host.ip', 'log.level', 'logger_ip', 'rule.name'],
				'Linux User Account Creation': ['host.mac', 'host.ip', '@timestamp', 'message'],
				'Windows Firewall State : OFF': ['host.hostname', 'host.mac', 'event.code', 'host.ip', 'log.level', 'logger_ip', 'message'],
				'Multiple Failed logins': ['host.hostname', 'log.level', '@timestamp', 'alert.rule.risk_score', 'alert.reason'],
				'Account Added to Administrators Group and Removed': ['host.hostname', '@timestamp', 'log.level', 'alert.rule.risk_score', 'alert.rule.name'],
				'Failed logins Followed By Successful Login and a Password Change': ['host.hostname', '@timestamp', 'alert.rule.name', 'log.level',],
				'Multiple Failed logins Followed By Successful Login': ['host.hostname', 'source.ip', 'alert.rule.name', 'log.level'],
				'Python script execution ': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip'],
				'SeDebugPrivilege Enabled by a Suspicious Process': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'alert.rule.name', 'log.level', 'logger_ip', 'message'],
				'Process Execution from an Unusual Directory': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', 'event.code', '@timestamp', 'logger_ip'],
				'Unusual Network Activity from a Windows System Binary': ['host.hostname', 'alert.rule.risk_score', 'log.level'],
				'User Account Creation': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'log.level', 'logger_ip', 'message'],
				'Enumeration of Administrator Accounts': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip', 'alert.reason'],
				'File Creation Time Changed': ['host.hostname', 'host.mac', '@timestamp', 'log.level', 'logger_ip', 'message'],
				'Enumeration of Privileged Local Groups Membership': ['host.hostname', 'host.mac', 'host.ip', 'alert.rule.risk_score', '@timestamp', 'log.level', 'logger_ip', 'message'],
				'Windows Event Logs Cleared': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'alert.rule.name', 'log.level', 'logger_ip', 'alert.reason', 'message'],


				'Service Command Lateral Movement': ['host.hostname', '@timestamp', 'log.level', 'alert.reason'],
				'Suspicious MS Office Child Process': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip', 'alert.reason'],
				'Multiple Failed  logins Followed By Successful Login': ['host.hostname', 'source.ip', '@timestamp', 'log.level'],
				'Linux Group Creation': ['host.mac', 'host.ip', 'alert.rule.risk_score', '@timestamp', 'host.os.platform', 'alert.rule.name'],
				'Unusual Process Network Connection': ['host.hostname', 'log.level'],
				'Multiple Alerts in Different ATT&CK Tactics on a Single Host': ['alert.rule.name', 'alert.reason', 'alert.rule.risk_score', '@timestamp'],
				'Windows Network Enumeration': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', 'alert.rule.risk_score', '@timestamp', 'alert.rule.name', 'logger_ip'],
				'Application Installed': ['host.hostname', 'host.mac', 'host.ip', 'alert.rule.risk_score', '@timestamp', 'log.level', 'logger_ip', 'message'],

				'Unusual Discovery Signal Alert with Unusual Process Command Line': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', 'alert.rule.risk_score', '@timestamp', 'logger_ip'],
				'MS Office child process data': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'log.level', 'logger_ip', 'message'],
				'Microsoft Build Engine Started an Unusual Process': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip'],
				'Multiple Alerts Involving a User': ['@timestamp', 'alert.rule.name', 'alert.reason', 'alert.rule.risk_score'],
				'Application Uninstalled': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'log.level', 'logger_ip', 'message'],
				'My First Rule': ['alert.reason', 'alert.rule.risk_score', '@timestamp', 'host.name'],
				'User Delete': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'log.level', 'logger_ip', 'message'],
				'Whoami Process Activity': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip'],

				'firewall': ['host.hostname', 'host.mac', 'log.level', 'logger_ip', 'message'],
				'Clearing Windows Event Logs': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', 'timestamp', 'logger_ip'],
				'Enumeration Command Spawned via WMIPrvSE': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', 'alert.rule.risk_score'],
				'Potential PowerShell HackTool Script by Function Names': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'log.level', 'logger_ip'],
				'Suspicious CertUtil Commands': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip'],
				'Credential Acquisition via Registry Hive Dumping': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip'],
				'Microsoft Build Engine Using an Alternate Name': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', 'alert.rule.risk_score', '@timestamp', 'logger_ip'],
				'Mounting Hidden or WebDav Remote Shares': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip'],
				'Suspicious Account Removal': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip'],
				'Account Discovery Command via SYSTEM Account': ['host.hostname', 'host.mac', 'host.ip', 'log.level', '@timestamp', 'logger_ip'],
				'default': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'logger_ip', 'message', 'log.level', 'alert.rule.name', 'alert.rule.risk_score']
			};





			iterateObjectWithFilterAndKeys(jsonObj, filterStrings, filterKeyMappings, function(jsondata1) {
				// console.log("jsondata1:" + JSON.stringify(jsondata1));
				var jsonObj1 = JSON.parse(JSON.stringify(jsondata1));


				// Check if jsonObj1 is not empty before displaying it
				if (!$.isEmptyObject(jsonObj1)) {
					// alert("hi");
					var jsonPretty1 = JSON.stringify(jsonObj1, null, '\t');

					// Function to recursively remove empty objects from the JSON
					function removeEmptyObjects(obj) {
						for (var key in obj) {
							if (obj[key] !== null && typeof obj[key] === 'object') {
								obj[key] = removeEmptyObjects(obj[key]);
								if ($.isEmptyObject(obj[key])) {
									delete obj[key];
								}
							}
						}
						return obj;
					}

					// Remove empty objects before displaying
					var jsonObjWithoutEmpty = removeEmptyObjects(jsonObj1);

					$("#json1").JSONView(jsonObjWithoutEmpty);
					$("#json1-collapsed").JSONView(jsonObjWithoutEmpty, { collapsed: true, nl2br: true, recursive_collapser: true });
					$('#line').show();
				} else {
					// alert("bye");
					// Clear the content inside #json1
					$("#json1").empty();
					// Optional: If jsonObj1 is empty, you can hide the line
					$('#line').hide();
				}



				// console.log("jsonObj v:"+JSON.stringify(jsonObj));
				var score = jsonObj.score;
				var index = jsonObj.index;

				// var hostname = jsonObj.fields.agent.hostname;
				// var eventId = jsonObj.fields.winlog.event_id;
				// var processName = jsonObj.fields.winlog.event_data.ProcessName;


				$("#modal-viewAssign").modal("show");
			});
		});
	});
}

function iterateObjectWithFilterAndKeys(obj, filterStrings, filterKeyMappings, callback) {
	var jsondata1 = {};

	function iterate(obj) {
		for (var key in obj) {
			if (obj.hasOwnProperty(key)) {
				// Replace the condition for 'alert' and 'rule' with
				// 'alert.rule.name'
				if (key === 'alert.rule.name') {
					var alertRuleName = obj[key];
					console.log('alertRuleName: ' + alertRuleName);
					if (filterStrings.includes(alertRuleName) && filterKeyMappings && filterKeyMappings.hasOwnProperty(alertRuleName)) {
						var mapping = filterKeyMappings[alertRuleName];
						for (var i = 0; i < mapping.length; i++) {
							var mappedKey = mapping[i];
							var value = obj;
							mappedKey.split('.').forEach(function(k) {
								value = value && value[k]; // Check for
								// existence
								// before
								// accessing
							});
							assignValueToObject(jsondata1, mappedKey.split('.'), value);
							console.log(`"${mappedKey}" : ${JSON.stringify(value, null, 2)},`);
						}
					} else {
						// Default mappings if alert.rule.name is not in
						// filterStrings or not in filterKeyMappings
						var defaultMapping = filterKeyMappings['default'];
						for (var i = 0; i < defaultMapping.length; i++) {
							var mappedKey = defaultMapping[i];
							var value = obj;
							mappedKey.split('.').forEach(function(k) {
								value = value && value[k]; // Check for
								// existence
								// before
								// accessing
							});
							assignValueToObject(jsondata1, mappedKey.split('.'), value);
							console.log(`"${mappedKey}" : ${JSON.stringify(value, null, 2)},`);
						}
					}
				}

				if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
					iterate(obj[key]);
				}
			}
		}

		if (callback) {
			callback(jsondata1);
		}
	}
	iterate(obj);
}



function assignValueToObject(obj, keys, value) {
	var lastKey = keys.pop();
	keys.reduce(function(nestedObj, key) {
		return nestedObj[key] = nestedObj[key] || {};
	}, obj)[lastKey] = value;
}



function performSearch(jsonData) {
	const searchInput = document.getElementById("searching").value;
	const resultsContainer = document.getElementById("json");

	// Perform search and get the highlighted result
	const result = search(jsonData, searchInput);
	console.log("result:" + result)
	// var highlightedHtml = highlightMatch(originalText, query);
	// $('#json').html(result);
	// Use JSONView to render the result with highlighting
	console.log(JSON.stringify(result))
	// var highlightedJsonObject = JSON.parse(result);
	// alert(highlightedJsonObject)
	// Use JSONView to render the result
	// $("#json").JSONView(result);
	const resultObject = JSON.parse(result);

	// Use JSONView to render the result in the #json element
	$("#json").JSONView(resultObject);
	// $("#json").JSONView(result);
	$("#json-collapsed").JSONView(resultObject, {
		collapsed: true,
		nl2br: true,
		recursive_collapser: true,
	});
}

function search(data, query) {
	return searchInObject(data, query);
}
function highlightMatch(text, query) {
	return text.toString().replace(new RegExp(query, 'gi'), match => `<span style="background-color: yellow;">${match}</span>`);
}

function searchInObject(obj, query) {
	const result = {};

	for (const key in obj) {
		if (obj.hasOwnProperty(key)) {
			const value = obj[key];
			const isKeyMatch = key.toString().toLowerCase().includes(query.toLowerCase());
			const isValueMatch = (typeof value === 'number' || typeof value === 'string') && value.toString().toLowerCase().includes(query.toLowerCase());

			if (isKeyMatch) {
				result[highlightMatch(key, query)] = value;
			} else if (isValueMatch) {
				result[key] = highlightMatch(value, query);
			} else if (typeof value === 'object') {
				result[key] = searchInObject(value, query);
			} else {
				result[key] = value;
			}
		}
	}

	return result;
}

var index = 0;
function searchAndHighlight(obj, query) {
	// var $modalContent = $('.modal-content');
	var results = [];
	// alert('hiii')
	function searchInObject(obj, query) {
		for (const key in obj) {
			if (obj.hasOwnProperty(key)) {
				const value = obj[key];

				if (
					key == query ||
					(typeof value === 'number' && value == query) ||
					(typeof value === 'string' && value.includes(query)) ||
					(Array.isArray(value) && value.includes(query)) ||
					(typeof value === 'object' && searchInObject(value, query))
				) {
					results.push({ key, value });
					// alert("result:" + JSON.stringify(results));
				}
			}
		}
	}

	searchInObject(obj, query);
	// alert("result1:" + JSON.stringify(results));
	searchAndHighlight1(results)
}

$(document).ready(function() {

	var modal = document.getElementById('modal-viewAssign');
	var searchButton = document.getElementById('searchbtn');
	var currentOccurrences = [];
	var currentOccurrenceIndex = 0;

	searchButton.onclick = function() {
		var searchText = document.getElementById('searching').value.trim();
		clearPreviousHighlight(); // Clear previous highlighting before
		// applying a
		// new search

		// Perform the search and collect occurrences
		currentOccurrences = findOccurrences(modal, searchText);

		// Highlight and scroll through occurrences
		highlightAndScroll();
		// highlightAndScrollBackward();
		document.getElementById('searching').focus();
	};

	function findOccurrences(container, searchText) {
		var regex = new RegExp(escapeRegExp(searchText), 'gi');
		var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
		var occurrences = [];

		// Collect all occurrences
		while (walker.nextNode()) {
			var node = walker.currentNode;
			var matches = node.nodeValue.match(regex);

			if (matches) {
				occurrences.push({ node: node, matches: matches[0] });
			}
		}
		return occurrences;
	}
	function escapeRegExp(text) {
		return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
	}

	function highlightAndScroll() {
		if (currentOccurrenceIndex < currentOccurrences.length) {
			var occurrence = currentOccurrences[currentOccurrenceIndex];
			var range = document.createRange();
			range.setStart(occurrence.node, occurrence.node.nodeValue.indexOf(occurrence.matches));
			range.setEnd(
				occurrence.node,
				occurrence.node.nodeValue.indexOf(occurrence.matches) + occurrence.matches.length
			);

			var span = document.createElement('span');
			span.className = 'highlight';
			range.surroundContents(span);

			// Scroll to the highlighted element
			span.scrollIntoView({ behavior: 'smooth', block: 'center' });

			// Move to the next occurrence for the next search
			currentOccurrenceIndex++;
		} else {
			// Reset the index for the next search

			currentOccurrenceIndex = currentOccurrences.length - 1;
			highlightAndScrollBackward();

			// highlightAndScrollBackward();
		}
	}




	function highlightAndScrollBackward() {

		while (currentOccurrenceIndex >= 0 && currentOccurrenceIndex < currentOccurrences.length) {
			clearPreviousHighlight();

			var occurrence = currentOccurrences[currentOccurrenceIndex];
			var range = document.createRange();
			range.setStart(occurrence.node, occurrence.node.nodeValue.indexOf(occurrence.matches));
			range.setEnd(
				occurrence.node,
				occurrence.node.nodeValue.indexOf(occurrence.matches) + occurrence.matches.length
			);

			var span = document.createElement('span');
			span.className = 'highlight';
			range.surroundContents(span);

			// Scroll to the highlighted element
			span.scrollIntoView({ behavior: 'smooth', block: 'center' });

			// Move to the previous occurrence for the backward search
			currentOccurrenceIndex--;

			// Exit the loop if at the beginning
			if (currentOccurrenceIndex < 0) {
				break;
			}
		}

		// Reset the index if the search is completed or at the
		// beginning
		if (currentOccurrenceIndex < 0) {
			currentOccurrenceIndex = 0;
		}
	}



	function clearPreviousHighlight() {
		var highlightedElements = modal.querySelectorAll('.highlight');
		highlightedElements.forEach(function(element) {
			var parent = element.parentNode;
			while (element.firstChild) {
				parent.insertBefore(element.firstChild, element);
			}
			parent.removeChild(element);
		});
	}
});



function searchAndHighlight1(results) {
	// alert("result2:" + JSON.stringify(results));
	var $modalContent = $('.modal-content');

	$modalContent.find('.hilite').contents().unwrap();

	if (index >= results.length) {
		index = 0;
	}

	// alert("Index: " + index);
	const resultToHighlight = results[index];
	// alert("Results[index]: " + JSON.stringify(resultToHighlight));

	if (resultToHighlight) {
		const keyToFind = resultToHighlight.key;
		const valueToFind = resultToHighlight.value;
		// alert("keyToFind:" + keyToFind);
		// alert("valueToFind:" + valueToFind);
		const $occurrence = $modalContent.find('*').filter(function() {
			return $(this).children().length === 0 && $(this).text().indexOf(valueToFind) !== -1;
		});

		// alert('$occurrence:', $occurrence);

		if ($occurrence.length > 0 && $occurrence[0]) {
			highlightOccurrence($occurrence, valueToFind);

			$occurrence[0].scrollIntoView({
				behavior: 'smooth',
				block: 'center',
				inline: 'center'
			});
		} else {
			console.error('Element not found or invalid:', $occurrence);
		}
	} else {
		console.error('Invalid resultToHighlight:', resultToHighlight);
	}
}



// Helper function to check if the element contains the value
function contains(elementText, valueToFind) {
	// Convert both to lower case for case-insensitive comparison
	return String(elementText).toLowerCase().includes(String(valueToFind).toLowerCase());
}



function escapeRegExp(text) {
	return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
}

function highlightOccurrence($element, findText) {
	// var content = $element.html();
	var content = findText;
	content = '"' + content + '"';
	// alert(content)
	// alert('"' + findText + '"')
	var regex = new RegExp('"' + findText + '"', 'gi');
	// alert(regex)
	var highlightedContent = content.replace(regex, '<span class="hilite">$&</span>');
	$element.html(highlightedContent);
}


function collapseJSON(json) {
	// jsonevent=json;
	jsonevent = json;

	$("#json").JSONView(json);
	$("#json-collapsed").JSONView(json, {
		collapsed: true,
		nl2br: true,
		recursive_collapser: true
	});

}

$('#collapse-btn').on('click', function() {
	$('#json').JSONView('collapse');
});
$('#expand-btn').on('click', function() {
	$('#json').JSONView('expand');
});
$('#toggle-btn').on('click', function() {
	$('#json').JSONView('toggle');
});
$('#toggle-level1-btn').on('click', function() {
	$('#json').JSONView('toggle', 1);
});
$('#toggle-level2-btn').on('click', function() {
	$('#json').JSONView('toggle', 2);
});

$('#closebtn1111').on('click', function() {
	// alert('seetinf');
	// $('#para').show();
	$('#modal-viewAssign').modal('hide');

});

function toggleIp(spanId, fullIp) {
	let el = document.getElementById(spanId);
	if (!el) return;

	try {
		// Show full IP
		el.innerText = fullIp;

		// After 3 seconds, hide/encrypt again
		setTimeout(() => {
			let encrypted = btoa(fullIp); // encrypt/mask again
			el.innerText = encrypted;
		}, 3000); // 3 seconds
	} catch (e) {
		console.error("Error toggling IP:", e);
		el.innerText = fullIp; // fallback
	}
}


let currentPage = 1;
function changePage(direction) { // <-- accept direction
	alert("inside" + direction); // this will now trigger
	if (direction === -1 && currentPage > 1) {
		currentPage--;
		fetchtabledata(currentPage);
	} else if (direction === 1) {
		currentPage++;
		fetchtabledata(currentPage);
	}

	document.getElementById('current-page').innerText = "Page " + currentPage;
}


