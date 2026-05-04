var time2 = "Today";
var firstInterval;
var $table;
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


	// $('#headerspinner1').show();
	// $('#headerspinner2').show();
	spanvalue4(time2);

	spanvalue2();

	averagecount(time2);

	OpenClosePiechart(time2);

	getactionreportListing2(time2)

	checkElasticConnection();

	//gettopplaybook();

	getPlaybookActiveGraph();




	setInterval(function() {

		$('#sourceCountSpan').html(getRndInteger(20, 30) + ' /sec');
		spanvalue4(time2);
		spanvalue2();

		averagecount(time2);
		OpenClosePiechart(time2);
		getactionreportListing2(time2);
		//integrationData();

	}, 9000);

	//pieChartdevicetype();
	//	integrationData();

};



function integrationData() {
	//	alert("Hiiiiiiii integration");
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/getIntegrationStatusListing";

	$.ajax({
		url: serviceUrl,
		type: 'GET',
		dataType: 'JSON',
		success: function(data) {
			//			alert("new_json_data :: " + JSON.stringify(data));

			setTimeout(function() {
				$('#integrationdataTable').DataTable({
					lengthChange: false,
					pageLength: false,
					data: data,
					// 👇 ADD THIS:
					columns: [
						{ data: 'ID', title: 'ID' },
						{ data: 'IntegrationName', title: 'Integration Name' }
					],
					scrollCollapse: true,
					paging: false,
					searching: false,
					ordering: true,
					info: false,
					scrollX: true,
					scrollY: true,
					destroy: true
				});
			}, 500);

			$("#modalintegration").modal('show');
		},
		error: function(error) {
			console.error("Error:", error);
		}
	});
}



function integrationData12() {
	alert("Hiiiiiiii integration");

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/getIntegrationStatusListing";

	$.ajax({
		url: serviceUrl,
		type: 'GET',
		dataType: 'JSON',
		success: function(data) {
			alert("new_json_data :: " + JSON.stringify(data));

			if (data.length > 0) {
				// Dynamically generate columns from the first object
				var columns = Object.keys(data[0]).map(function(key) {
					return { data: key, title: key };
				});

				setTimeout(function() {
					$('#integrationdataTable').DataTable({
						lengthChange: false,
						pageLength: false,
						data: data,
						columns: columns, // 👈 dynamic columns here
						scrollCollapse: true,
						paging: false,
						searching: false,
						ordering: true,
						info: false,
						scrollX: true,
						scrollY: true,
						destroy: true
					});
				}, 500);

				$("#modalintegration").modal('show');
			} else {
				alert("No data received.");
			}
		},
		error: function(error) {
			console.error("Error:", error);
			alert("Error loading integration data.");
		}
	});
}


//function integrationData() {
//	 alert("Hiiiiiiii intigration")
//	var l = window.location;
//	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//	var serviceUrl = base_url + "/dashboard/getIntegrationStatusListing";
//
//	$.ajax({
//		url: serviceUrl,
//		type: 'GET',
//		dataType: 'JSON',
//		success: function(data) {
//			 alert("new_json_data :: " + JSON.stringify(data));
//			var jsonArray = data;
//
//			// Assuming you have only one object in the array
//			var jsonObject = jsonArray[0];
//			var key = Object.keys(jsonObject)[0];
//
//			// Set the data for your modal here
//			var modalContent = key;
//
//			// Show the modal with the data
//			integrationDataListing(modalContent);
//		},
//		error: function(error) {
//			console.error("Error:", error);
//		}
//	});
//}
//




function integrationDataListing(modalContent) {
	//	 alert("hii"+modalContent)
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/integrationdata";
	$.ajax({
		url: serviceUrl,
		type: 'GET',
		dataType: 'json',
		data: 'status=' + modalContent,
		success: function(data) {
//			alert(data)
			setTimeout(function() {
				$('#integrationdataTable').DataTable({
					lengthChange: false,
					pageLength: false,
					data: data,
					scrollCollapse: true,
					paging: false,
					searching: false,
					ordering: true,
					info: false,
					scrollX: true,
					scrollY: true,
					destroy: true
				});
			}, 500);
			$("#modalintegration").modal('show');
		}
	});
}


function PlaybookActiveCount(value) {

	//alert("value:::"+value)

	window.location.href = '/ScanPlus-SOAR/Playbook/CreatePlaybookWorkFlow?count=' + value;

}

function PlaybookActiveCountTotal() {

	window.location.href = '/ScanPlus-SOAR/Playbook/CreatePlaybookWorkFlow';
}




function getRndInteger(min, max) {
	return Math.floor(Math.random() * (max - min)) + min;
}




function eventDetails11(user) { // alert(user)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/homedashboards/offensesSummary/" + user;
}

function eventDetails12(user) { // alert(user)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/homedashboards/eventlisting_ipdata/"
		+ user;
}

function eventDetailssource(user) { // alert(user)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/homedashboards/sourcelisting_ip/"
		+ user;
}

function destinationipiechart2(user) { // alert(user)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/homedashboards/destlisting_ip/" + user;
}



function ConvertToTable(jData) {
//	alert("inside " + JSON.stringify(jData));
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for (var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Log Source";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Total";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "name") {

		}

	}
	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for (var index in arrJSON[i]) {
			if (index === "name") {

			} else {
				$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
			}
		}
		$table.append($tableTr);
	}

	$('#legendTablehost').append($table);
	legendTablehostunique(jData);

}

function legendTablehostunique(jData) {

	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for (var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Log Source";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Total";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "name") {

		}

	}
	$table.append($headerTr);
	$('#legendTablehostunique').empty();
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for (var index in arrJSON[i]) {
			if (index === "name") {

			} else {
				$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
			}
		}
		$table.append($tableTr);
	}

	$('#legendTablehostunique').append($table);
}

function ConvertToTableEvent(jData) {

	var bgcolor = ['rgba(112, 204, 220, 255)', 'rgba(220, 38, 127, 255)',
		'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
		'rgba(18, 163, 180, 255)', 'rgba(47, 75, 124, 255)',
		'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)',
		'rgba(0, 65, 68, 255)', 'rgba(249, 93, 106, 255)'];

	let j = 0;



	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var tableHTML = '<table class="customeTable" style="width=100%;"/>';

	// Construct the table structure
	var $table = $('<table class="customeTable" style="width:100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for (var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Rule Name";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Total";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "name") {

		} else {

		}

	}

	$headerTr.append($('<th class="customeTable"/>').html("Source"));

	$table.append($headerTr);
	$('#legendTableevent_threat').empty();
	for (var i = 0; i < arrJSON.length; i++) {

		if (j >= bgcolor.length) {
			j = 0;
		}

		var $tableTr = $('<tr class="customeTable"/>');
		for (var index in arrJSON[i]) {
			if (index === "name") {

			} else {
				if (index === "onclick") {
					$tableTr.append($('<td class="customeTable"/>').html(
						"<i class='fas fa-square-full' style='color:"
						+ bgcolor[j] + "''></i> &nbsp;"
						+ arrJSON[i][index]));
				} else {
					$tableTr.append($('<td class="customeTable"/>').html(
						arrJSON[i][index]));
				}

			}
		}

		var newColumnData = "ScanPlus SIEM ";
		$tableTr.append($('<td class="customeTable"/>').html(newColumnData));


		$table.append($tableTr);
		j++;
	}

	$('#legendTableevent_threat').html($table);

	legendTableeventunique(jData);
}


function legendTableeventunique(jData) {



	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;

	// Create a new table structure
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for (var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Rule Name";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Total";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "name") {
			// Handle "name" differently if needed
		}
	}

	$headerTr.append($('<th class="customeTable"/>').html("Source"));
	$table.append($headerTr);

	// Clear existing content before creating the new table
	$('#legendTableeventunique').empty();

	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for (var index in arrJSON[i]) {
			if (index === "name") {
				// Handle "name" differently if needed
			} else {
				$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
			}
		}
		var newColumnData = "ScanPlus SIEM ";
		$tableTr.append($('<td class="customeTable"/>').html(newColumnData));
		$table.append($tableTr);
	}

	// Append the new table to #legendsourceTableunique
	$('#legendTableeventunique').append($table);

}





function ConvertToTableSourceIP(jData) {

	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for (var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Log Source";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Total";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "name") {

		}
	}
	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for (var index in arrJSON[i]) {
			if (index === "name") {

			} else {
				$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
			}
		}
		$table.append($tableTr);
	}
	// console.log($table);

	$('#legendsourceTable').append($table);

	legendsourceTableunique(jData);
}
function legendsourceTableunique(jData) {

	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for (var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Log Source";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Total";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "name") {

		}
	}
	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for (var index in arrJSON[i]) {
			if (index === "name") {

			} else {
				$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
			}
		}
		$table.append($tableTr);
	}
	// console.log($table);

	$('#legendsourceTableunique').append($table);

}

function viewrulename(rule) { // alert(user)

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var encodedRule = encodeURIComponent(rule); // Properly encode the rule
	// parameter

	// alert("encodedRule ::::" + encodedRule);
	window.location.href = base_url + "/dashboard/AlertSummaryList?rule="
		+ encodedRule;

	// var width = 1100;
	// var height = 600;
	//
	// //Calculate the position for the new window (centered)
	// var left = (window.screen.width - width) / 2;
	// var top = (window.screen.height - height) / 2;
	//
	// //Open the new window with specified dimensions and position
	// window.open(new_url, '_blank', 'width=' + width + ', height=' + height + ',
	// left=' + left + ', top=' + top);
}


//
function viewComputer(Computer) {
	// alert(Computer)
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/homedashboards/hostsummary/"
		+ encodeURIComponent(Computer);
}

function viewdestinationip(destinationip) {
	// alert(destinationip)
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/homedashboards/destinationipsummary/"
		+ encodeURIComponent(destinationip);
}

function viewsourceip(msg) {
	// alert(msg)
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/homedashboards/sourceipsummary/"
		+ encodeURIComponent(msg);
}

var myInterval = setInterval(function() {

	$(function() {
		// alert("hiii")
		var legendData;
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
			+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/EventPieChart";

		$.ajax({
			type: 'POST',
			url: serviceUrl,
			dataType: 'json',
			data: 'time=' + time2
		}).done(function(eventdata) {
			// alert("Eventdta"+JSON.stringify(eventdata))
			if (JSON.stringify(eventdata) == "[]") {

				$('#topthreatscardbody').hide();
				$('#topthreatscardbody66').show();
				var pieChartevent66 = 'No Data Available';
				$('#pieChartevent66').text(pieChartevent66);
				$('#headerspinner6').hide();

			} else {
				trialpichartfun(eventdata)

			}
		});
	});



	$(function() {
		var legendData;
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
			+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/HostPieChart";

		$.ajax({
			type: 'POST',
			url: serviceUrl,
			dataType: 'json',
			data: 'time=' + time2
		}).done(function(impacthostdata) {
			//			alert(" get data " + JSON.stringify(impacthostdata))

			if (JSON.stringify(impacthostdata) == "[]") {
				// headerspinner4
				$('#toptargetscardbody222').hide();
				$('#topthreatscardbody444').show();
				var pieChartevent77 = 'No Data Available ';
				$('#pieChartevent555').text(pieChartevent77);
				$('#headerspinner4').hide();
			} else {
				logsource(impacthostdata);
				$('#headerspinner4').hide();

			}
		});
	});


}, 1500);



function ConvertToTableSourceIP(jData) {

	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for (var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Log Source";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Total";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "name") {

		}
	}
	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for (var index in arrJSON[i]) {
			if (index === "name") {

			} else {
				$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
			}
		}
		$table.append($tableTr);
	}
	// console.log($table);

	$('#legendsourceTable').append($table);

	legendsourceTableunique(jData);
}

$(function() {
	var legendData;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/SourceIpPieChart";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json'
	}).done(function(sourcedata) {

		if (JSON.stringify(sourcedata) == "[]") {

			$('#topSourcescardbody').hide();
			$('#topthreatscardbody02').show();
			var pieChartevent02 = 'No Data Available';
			$('#pieChartevent02').text(pieChartevent02);
			$('#headerspinner8').hide();
		} else {
			pieChartsource(sourcedata);

		}

	});
});
$(function() {
	var legendDestination;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/DestinationIpPieChart";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json'
	}).done(function(destinationdata) {

		if (JSON.stringify(destinationdata) == "[]") {

			$('#topDestinationbody').hide();
			$('#topDestinationbody04').show();
			var pieChartDestination04 = 'No Data Available';
			$('#pieChartDestination04').text(pieChartDestination04);
			$('#headerspinner9').hide();
		} else {
			Top10DestinationIP(destinationdata);

		}

	});
});

function ConvertToTableDestinationIP(jData) {
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for (var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Destination IP";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Total";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "name") {

		}

	}
	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for (var index in arrJSON[i]) {
			if (index === "name") {

			} else {
				$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
			}
		}
		$table.append($tableTr);
	}

	$('#legendTableDestination').append($table);
	legendTableDestinationunique(jData);
}
function legendTableDestinationunique(jData) {

	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for (var index in arrJSON[0]) {
		if (index === "name") {
			index = "Destination IP";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Total";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		}

	}
	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for (var index in arrJSON[i]) {
			if (index === "name") {

			} else {
				$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
			}
		}
		$table.append($tableTr);
	}

	$('#legendTableDestinationunique').append($table);

}


function spanvalue2() {
	// alert("in spanvalue")

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/eventcount";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json'
	}).done(function(eventcount1) {



		var a = eventcount1[0][0][0];// 51
		var b = eventcount1[0][0][1];// 19
		var c = eventcount1[0][0][2];// 613

		var d = eventcount1[1][0]; // 123


	});

	totaltargetspanval();
}


function spanvalue4(time2) {
	// alert("in spanvalue"+time)
	// $('#headerspinner2').fadeIn(100);
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/distinctrisk";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		data: 'time=' + time2
	}).done(function(eventcount1) {
		// alert("eventcount4 ::"+(JSON.stringify(eventcount1)));
		// var d = eventcount1[0][0]; // 123
		var d = eventcount1;
		// console.log("d::"+d);
		spanvalue(d);


	});
	$('#headerspinner2').hide();
	totaltargetspanval();
}
let nirvana = 0;
let totalaverage01, totalaverage02, totalaverage03, totalaverage04, totalaverage05, totalaverage06, totalaverage07, totalaverage08, totalaverage09, totalaverage10 = 0;
$('#headerspinner2').show();
function spanvalue(d) {

	var legendData;
	nirvana = nirvana + 1;
	var objectcountspan = d;
	// alert(objectcountspan)
	$('#objectcountspan').text(objectcountspan);
	// $('#headerspinner2').hide();
}



function ConvertToTableDestinationIP69(jData) {
	// alert(JSON.stringify(jData));
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for (var index in arrJSON[0]) {
		if (index === "name1") {
			index = "Regions";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "Count") {
			index = "Count";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "latLng") {
		}
		if (index === "name") {
		}

	}
	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {

		var $tableTr = $('<tr class="customeTable"/>');
		for (var index in arrJSON[i]) {

			if (index === "latLng" || index === "name") {
			} else {
				$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
			}

		}
		$table.append($tableTr);

	}

	$('#map').append($table);
}
/*---*/

//function showpiechart() {
//	//alert("hiii")
//
//	$('#toptargetscardbody222').show();
//	$('#topthreatscardbody8').hide();
//	$('#toptargetscardfooter').show();
//
//	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa fa-pie-chart" aria-hidden="true"></i></span></a>';
//
//	document.getElementById("buttonchart").innerHTML = html;
//}
//
//function showtableinfo() {
//
//	$('#toptargetscardbody222').hide();
//	$('#topthreatscardbody8').show();
//	$('#toptargetscardfooter').hide()
//
//	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa  fa-table" aria-hidden="true"></i></span></a>';
//
//	document.getElementById("buttonchart").innerHTML = html;
//}
//
//
//function showpiechartthreats() {
//
//	$('#topthreatscardbody').show();
//	$('#topthreatscardbody2').hide();
//	$('#topthreatscardfooter').show();
//
//	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa fa-pie-chart" aria-hidden="true"></i></span></a>';
//
//	document.getElementById("buttonchartthreats").innerHTML = html;
//}
//
//function showtableinfothreats() {
//
//	$('#topthreatscardbody').hide();
//	$('#topthreatscardbody2').show();
//	$('#topthreatscardfooter').hide();
//
//	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa  fa-table" aria-hidden="true"></i></span></a>';
//
//	document.getElementById("buttonchartthreats").innerHTML = html;
//}
//
//
//
//function showpiechartaction() {
//
//	$('#topthreatscardbody2323').show();
//	$('#topthreatscardbody6633').hide();
//	$('#toptargetscardfooter4').show();
//
//	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa fa-pie-chart" aria-hidden="true"></i></span></a>';
//
//	document.getElementById("buttonchartaction").innerHTML = html;
//}
//
//function showtableinfoaction() {
//	
//	//alert("hhh")
//
//	$('#topthreatscardbody2323').hide();
//	$('#topthreatscardbody6633').show();
//	$('#toptargetscardfooter4').hide();
//
//	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa  fa-table" aria-hidden="true"></i></span></a>';
//
//	document.getElementById("buttonchartaction").innerHTML = html;
//}



function randomIntFromInterval(min, max) {
	return Math.floor(Math.random() * (max - min + 1) + min)
}
/*
 * function linegraph() { var l = window.location; var base_url = l.protocol +
 * "//" + l.host + "/" + l.pathname.split('/')[1]; window.location.href =
 * base_url + "/geographicaldashboard/geographicaldashboardhome"; }
 */

$('#headerspinner1').show();
var prevalfordashboardevent = 0;
function averagecount(time2) {
	// alert("time++"+time)
	// $('#headerspinner1').fadeIn(100);

	$(function() {
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
			+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/totalevent";

		$.ajax({
			type: 'POST',
			url: serviceUrl,
			dataType: 'json',
			data: "ip=" + "current" + "&time=" + time2,
		}).done(
			function(data) {
				// alert("counttime++"+JSON.stringify(data))
				var x;
				if (data.length > 0) {
					x = data[0].Risk;

				} else {
					x = 0;
				}

				// alert(JSON.stringify(data));
				$('#headerspinner1').hide();

				// alert(JSON.stringify(data));

				$('#ThreatCountSpan').html(x);


				$('#headerspinner1').hide();
			});

	});

}

var prevalspanaverage = 0;

function spanaverage(a, b) {

	var res1 = a + "/sec";

	var preval = $('#sourceCountSpan').text();

	var levelsourcecountspan1 = a - prevalspanaverage;

	if (levelsourcecountspan1 > 0) {

		var levelsourceCountspan = '<i class="fa fa-level-up fa-2x" aria-hidden="true" style="color: red;"></i>';
		var levelsourcecountspan1 = '<span style="color: red;">'
			+ levelsourcecountspan1 + '</span>';

		prevalspanaverage = a;
		prevalfordashboardevent = b;

	} else if (levelsourcecountspan1 <= 0) {
		var levelsourceCountspan = '<i class="fa fa-level-down fa-2x" aria-hidden="true" style="color: green;"></i>';
		var levelsourcecountspan1 = '<span style="color: green;">'
			+ levelsourcecountspan1 + '</span>';

		prevalspanaverage = a;
		prevalfordashboardevent = b;

	}

	let x = randomIntFromInterval(850, 1001);
	let z = Math.round(x);

	var res2 = z + "/sec";

	$('#sourceCountSpan').text(res1);

	// document.getElementById("levelsourceCountspan").innerHTML =
	// levelsourceCountspan;

	// document.getElementById("levelsourcecountspan1").innerHTML =
	// levelsourcecountspan1;
	// $('#levelsourceCountspan').show();
	// $('#levelsourcecountspan1').show();

}

function dashboardparameter() {

	$('#dashboardparamdiv').show();
	$('#helptosetdashboarddiv').hide();

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/getdashboardparameter";
	$
		.ajax({
			url: serviceUrl,
			type: 'post',
			dataType: 'json',
		})
		.done(
			function(data) {

				var html = "";

				if (data[0].hours == "0" && data[0].month == "0"
					&& data[0].days == "0") {

					$('#dashboardparamdiv').hide();
					$('#helptosetdashboarddiv').show();
				} else {

					$('#dashboardparamdiv').show();
					$('#helptosetdashboarddiv').hide();

					var days = "";
					var hours = "";
					var months = "";

					html += "&nbsp;";

					if (data[0].hours != "0") {

						if (data[0].hours == "1") {
							hours = data[0].hours + " hour ";
						} else {
							hours = data[0].hours + " hours ";
						}

					}
					if (data[0].month != "0") {

						if (data[0].month == "1") {
							months = data[0].month + " month ";
						} else {
							months = data[0].month + " months ";
						}

					}
					if (data[0].days != "0") {
						if (data[0].days == "1") {
							days = data[0].days + " day ";
						} else {

							days = data[0].days + " days ";
						}
					}
					if (months != "") {

						html += months;
					}

					if (days != "") {

						html += days;
					}
					if (hours != "") {

						html += hours;
					}

					// html += " ago";

					document
						.getElementById("dashboardparametersvalues").innerHTML = html;
				}
			})
}

function adminsetdashboardonclick() {

	window.location.href = "/SecureIT-SIEM/admin/adminsetdashboard";
}

function deemovalueshow() {

	var midiumspan = "<span style='font-weight: bold; font-size: 37px;'>Minimal</span>";
	var midiumcountspan = 135;
	var midiumlevelspan = '<i class="fa fa-level-down fa-2x" aria-hidden="true" style="color: green;"></i>';
	var midiumlevelspan1 = "Decreasing minimally";

	document.getElementById("midiumspan").innerHTML = midiumspan;
	$('#midiumcountspan').text(midiumcountspan);
	document.getElementById("midiumlevelspan").innerHTML = midiumlevelspan;
	$('#midiumlevelspan1').text(midiumlevelspan1);

	var totaluserspan = "Extreme";

	var totalusercountspan = 256;

	var totaluserlevelspan1 = "increasing extremely";

	var totaluserspan = "Extreme";

	var totaluserlevelspan = '<i class="fa fa-level-up fa-2x" aria-hidden="true" style="color: red;"></i>';

	$('#totaluserspan').text(totaluserspan);
	$('#totalusercountspan').text(totalusercountspan);
	document.getElementById("totaluserlevelspan").innerHTML = totaluserlevelspan;
	$('#totaluserlevelspan1').text(totaluserlevelspan1);

}

function totaltargetspanval() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/NewSpanValue55";
	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		data: "ip=" + "all"

	}).done(function(data) {

		// spanvalfinaltotaldata(data);

	});

}

function spanvalfinaltotaldata(data) {

}

function trialpichartfun(eventdata) {
	var legendData;
	// alert("insdie_piechart_fun "+eventdata)
	legendData = eventdata;
	if ($("#pieChartevent").length) {
		var pieCharteventCanvas6 = $("#pieChartevent").get(0).getContext("2d");
		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		for (i = 0; i < eventdata.length; i++) {
			// text1 = dest_portdata[i]['y'] ;

			all[i] = eventdata[i]['y'];
			name[i] = eventdata[i]['name'] + ' (' + eventdata[i]['y'] + ')'
		}
		var doughnutPiehostData7 = {
			indexLabel: "#percent%",
			innerRadius: "10%",
			indexLabelPlacement: "inside",
			datasets: [{
				data: all,
				backgroundColor: [

					// test 'rgba(214, 213, 168, 0.9)',

					'rgb(	112, 204, 220)', 'rgba(220, 38, 127, 255)',
					'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
					'rgba(18, 163, 180, 255)', 'rgba(47, 75, 124, 255)',
					'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)',
					'rgba(0, 65, 68, 255)', 'rgba(249, 93, 106, 255)',

				],
				borderColor: [

					'rgba(	112, 204, 220, 0.5)', 'rgba(220, 38, 127, 0.5)',
					'rgba(149, 209, 60,0.5)', 'rgba(60,109,240,0.5)',
					'rgba(18, 163, 180, 0.5)', 'rgba(47, 75, 124, 0.5)',
					'rgba(137, 162, 246, 0.5)', 'rgba(55, 157, 60, 0.5)',
					'rgba(0, 65, 68, 0.5)', 'rgba(249, 93, 106, 0.5)',

				],

			}],

			labels: name
		};
		var pieChartevent = new Chart(
			pieCharteventCanvas6,
			{
				type: 'doughnut',
				data: doughnutPiehostData7,

				options: {
					cutout: '80%',
					radius: '90%',
					aspectRatio: 2,
					responsive: false,
					maintainAspectRatio: false,
					animation: {
						animateScale: true,
						animateRotate: true,

					},

					plugins: {
						legend: {
							display: false,
							position: "right",

							labels: {
								fontColor: "white",
								fontSize: 12,
								usePointStyle: true,
								boxWidth: 6,

							},
							onClick: function(event, legendItem) {
								// alert('ok')
								// alert(e)

								var myJSON = JSON.stringify(legendItem);
								// alert(myJSON)
								var s = legendItem['text'];
								var s2 = s.indexOf("(");
								var res = s.substring(0, s2);
								// alert(res)
								onclickInfo("impact_host", s);
							},
						},
						title: {
							display: false,
							position: "top",
							fontSize: 23,
							fontColor: "white"
						},
						tooltips: {
							custom: function(tooltip) {
								if (!tooltip)
									return;
							},

						},

						onHover: function(event, elements) {
							$("#pieChartevent").css("cursor",
								elements[0] ? "pointer" : "default");
						},
						onClick: function(e) {
							var activePoints = pieChartevent
								.getElementsAtEvent(e);
							// var myJSON =
							// JSON.stringify(pieChartdevicetypeevent.getElementsAtEvent(e));
							// alert(activePoints[0])
							if (activePoints[0]) {
								var chartData = activePoints[0]['_chart'].config.data;
								var idx = activePoints[0]['_index'];
								// alert(idx)
								var label = chartData.labels[idx];
								var value = chartData.datasets[0].data[idx];

								var url = "http://example.com/?label="
									+ label + "&value=" + value;
								// console.log(url);
								// alert(url);
								onclickInfo("impact_host", label);
							}
						}

					}
				},

			});

		ConvertToTableEvent(legendData);


		if (pieChartevent.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieChartevent'), {
				type: 'pie',
				data: {

					datasets: [{
						backgroundColor: ['rgba(255,255,255,0)', // #4765a0.

						],

						data: [1]
					}]
				},
				options: {
					title: {
						display: false,
						text: 'no data'
					}
				}
			});
		}
	}
	$('#headerspinner6').hide();
}



function logsource(impacthostdata) {
	var legendData;

	//	alert("data " + JSON.stringify(impacthostdata))
	legendData = impacthostdata;
	if ($("#pieCharthost").length) {
		var pieCharthostCanvas6 = $("#pieCharthost").get(0).getContext("2d");
		var i;
		var text1;
		var all = new Array();
		var name = new Array();

		var ipPattern = /\d+\.\d+\.\d+\.\d+/;
		for (i = 0; i < impacthostdata.length; i++) {
			// text1 = dest_portdata[i]['y'] ;

			// all[i] = 10;
			all[i] = impacthostdata[i]['y'];
			name[i] = impacthostdata[i]['onclick'].match(ipPattern)
		}



		var doughnutPiehostData7 = {
			datasets: [{

				data: all,
				backgroundColor: [

					// test 'rgba(214, 213, 168, 0.9)',

					'rgba(	112, 204, 220, 255)', 'rgba(220, 38, 127, 255)',
					'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
					'rgba(18, 163, 180, 255)', 'rgba(47, 75, 124, 255)',
					'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)',
					'rgba(0, 65, 68, 255)', 'rgba(249, 93, 106, 255)',

				],
				borderColor: [

					'rgba(	112, 204, 220, 0.5)', 'rgba(220, 38, 127, 0.5)',
					'rgba(149, 209, 60,0.5)', 'rgba(60,109,240,0.5)',
					'rgba(18, 163, 180, 0.5)', 'rgba(47, 75, 124, 0.5)',
					'rgba(137, 162, 246, 0.5)', 'rgba(55, 157, 60, 0.5)',
					'rgba(0, 65, 68, 0.5)', 'rgba(249, 93, 106, 0.5)',

				],

			}],

			labels: name
		};

		//		var existingChart = Chart.getChart(pieCharthostCanvas6);
		//		if (existingChart) {
		//			existingChart.destroy();
		//		}


		var pieCharthost = new Chart(
			pieCharthostCanvas6,
			{
				type: 'doughnut',
				data: doughnutPiehostData7,

				options: {
					cutout: '80%',
					radius: '90%',
					aspectRatio: 2,
					responsive: false,
					maintainAspectRatio: false,
					animation: {
						animateScale: true,
						animateRotate: false,

					},

					plugins: {
						legend: {

							display: false,
							position: "right",

							labels: {
								fontColor: "white",
								fontSize: 8,
								usePointStyle: true,
								boxWidth: 6,

							},
							onClick: function(event, legendItem) {
								// alert('ok')
								// alert(e)

								var myJSON = JSON.stringify(legendItem);
								// alert(myJSON)
								var s = legendItem['text'];
								var s2 = s.indexOf("(");
								var res = s.substring(0, s2);
								// alert(res)
								onclickInfo("impact_host", s);
							},
						},
						title: {
							display: false,
							position: "top",
							fontSize: 23,
							fontColor: "white"
						},
						tooltips: {
							custom: function(tooltip) {
								if (!tooltip)
									return;
							},

						},

						onHover: function(event, elements) {
							$("#pieCharthost").css("cursor",
								elements[0] ? "pointer" : "default");
						},
						onClick: function(e) {
							var activePoints = pieCharthost
								.getElementsAtEvent(e);
							// var myJSON =
							// JSON.stringify(pieChartdevicetypeevent.getElementsAtEvent(e));
							// alert(activePoints[0])
							if (activePoints[0]) {
								var chartData = activePoints[0]['_chart'].config.data;
								var idx = activePoints[0]['_index'];
								// alert(idx)
								var label = chartData.labels[idx];
								var value = chartData.datasets[0].data[idx];

								var url = "http://example.com/?label="
									+ label + "&value=" + value;
								// console.log(url);
								// alert(url);
								onclickInfo("impact_host", label);
							}
						}

					}
				},

			});

		ConvertToTable(legendData);

		if (pieCharthost.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieCharthost'), {
				type: 'pie',
				data: {

					datasets: [{
						backgroundColor: ['rgba(255,255,255,0)', // #4765a0.

						],

						data: [1]
					}]
				},
				options: {
					title: {
						display: false,
						text: 'no data'
					}
				}
			});
		}
	}
	$('#headerspinner7').hide();
}
function viewhostip(ip) { // alert(user)
	//	alert(ip)
	// alert(type)
	var data = ip;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/dashboard/host_ip/" + data;
}
function pieChartsource(sourcedata) {
	var legendData;
	legendData = sourcedata;
	//	alert(JSON.stringify(impacthostdata))
	if ($("#pieChartsource").length) {
		var pieChartsourceCanvas6 = $("#pieChartsource").get(0)
			.getContext("2d");
		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		// alert(JSON.stringify(impacthostdata))
		for (i = 0; i < sourcedata.length; i++) {
			// text1 = dest_portdata[i]['y'] ;

			all[i] = sourcedata[i]['y'];
			name[i] = sourcedata[i]['name'] + ' (' + sourcedata[i]['y'] + ')'
		}
		// alert("impacthostdata"+all+""+name)
		var doughnutPiehostData7 = {
			datasets: [{
				data: all,
				backgroundColor: [

					// test 'rgba(214, 213, 168, 0.9)',

					'rgba(	112, 204, 220, 255)', 'rgba(220, 38, 127, 255)',
					'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
					'rgba(18, 163, 180, 255)', 'rgba(47, 75, 124, 255)',
					'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)',
					'rgba(0, 65, 68, 255)', 'rgba(249, 93, 106, 255)',

				],
				borderColor: [

					'rgba(	112, 204, 220, 0.5)', 'rgba(220, 38, 127, 0.5)',
					'rgba(149, 209, 60,0.5)', 'rgba(60,109,240,0.5)',
					'rgba(18, 163, 180, 0.5)', 'rgba(47, 75, 124, 0.5)',
					'rgba(137, 162, 246, 0.5)', 'rgba(55, 157, 60, 0.5)',
					'rgba(0, 65, 68, 0.5)', 'rgba(249, 93, 106, 0.5)',

				],

			}],

			labels: name
		};
		var pieChartsource = new Chart(
			pieChartsourceCanvas6,
			{
				type: 'doughnut',
				data: doughnutPiehostData7,

				options: {
					cutout: '80%',
					radius: '90%',
					aspectRatio: 2,
					responsive: false,
					maintainAspectRatio: false,
					animation: {
						animateScale: true,
						animateRotate: true,

					},
					plugins: {
						legend: {
							display: false,
							position: "right",

							labels: {
								fontColor: "white",
								fontSize: 12,
								usePointStyle: true,
								boxWidth: 6,

							},
							onClick: function(event, legendItem) {
								// alert('ok')
								// alert(e)

								var myJSON = JSON.stringify(legendItem);
								// alert(myJSON)
								var s = legendItem['text'];
								var s2 = s.indexOf("(");
								var res = s.substring(0, s2);
								// alert(res)
								onclickInfo("impact_host", s);
							},
						},
						title: {
							display: false,
							position: "top",
							fontSize: 23,
							fontColor: "white"
						},
						tooltips: {
							custom: function(tooltip) {
								if (!tooltip)
									return;
							},
						},

						onHover: function(event, elements) {
							$("#pieChartsource").css("cursor",
								elements[0] ? "pointer" : "default");
						},
						onClick: function(e) {
							var activePoints = pieChartsource
								.getElementsAtEvent(e);
							// var myJSON =
							// JSON.stringify(pieChartdevicetypeevent.getElementsAtEvent(e));
							// alert(activePoints[0])
							if (activePoints[0]) {
								var chartData = activePoints[0]['_chart'].config.data;
								var idx = activePoints[0]['_index'];
								// alert(idx)
								var label = chartData.labels[idx];
								var value = chartData.datasets[0].data[idx];

								var url = "http://example.com/?label="
									+ label + "&value=" + value;
								// console.log(url);
								// alert(url);
								onclickInfo("impact_host", label);
							}
						}

					}
				},

			});
		ConvertToTableSourceIP(legendData);
		// var myLegendContainerhost = document
		// .getElementById("legendsource");
		//
		// myLegendContainerhost.innerHTML = pieChartsource
		// .generateLegend();
		// const data = pieChartsource.data;
		//
		// var legendItems = myLegendContainerhost
		// .getElementsByTagName('li');
		//
		// for (var i = 0; i < legendItems.length; i += 1) {
		// legendItems[i].addEventListener("click",
		// legendClickCallback, false);
		//
		// }
		//
		// function legendClickCallback(event) {
		// event = event || window.event;
		//
		// var target = event.target
		// || event.srcElement;
		//
		// while (target.nodeName !== 'LI') {
		// target = target.parentElement;
		// }
		//
		// var parent = target.parentElement;
		//
		// var chartId = parseInt(parent.classList[0]
		// .split("-")[0], 10);
		//
		// var chart = Chart.instances[chartId];
		//
		// var index = Array.prototype.slice.call(
		// parent.children).indexOf(target);
		//
		//								
		//
		// var meta = pieChartsource.getDatasetMeta(0);
		// // console.log(meta);
		// var item = meta.data[index];
		// console.log(data.labels[index])
		// var label = data.labels[index];
		// onclickInfo("impact_host", label);
		//
		// pieChartsource.update();
		// }

		if (pieChartsource.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieChartsource'), {
				type: 'pie',
				data: {

					datasets: [{
						backgroundColor: ['rgba(255,255,255,0)', // #4765a0.
						],
						data: [1]
					}]
				},
				options: {
					title: {
						display: false,
						text: 'no data'
					}
				}
			});
		}
	}
	$('#headerspinner8').hide();
}

function Top10DestinationIP(destinationdata) {
	var destinationdata;

	legendDestination = destinationdata;
	if ($("#pieChartDestination").length) {
		var pieChartDestinationCanvas6 = $("#pieChartDestination").get(0)
			.getContext("2d");
		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		for (i = 0; i < destinationdata.length; i++) {
			all[i] = destinationdata[i]['y'];
			name[i] = destinationdata[i]['name'] + ' ('
				+ destinationdata[i]['y'] + ')'
		}
		var doughnutPiehostData7 = {
			datasets: [{
				data: all,
				backgroundColor: [

					// test 'rgba(214, 213, 168, 0.9)',

					'rgba(149, 209, 60,255)', 'rgba(	112, 204, 220, 255)',
					'rgba(220, 38, 127, 255)',

					'rgba(60,109,240,255)', 'rgba(18, 163, 180, 255)',
					'rgba(47, 75, 124, 255)', 'rgba(137, 162, 246, 255)',
					'rgba(55, 157, 60, 255)', 'rgba(0, 65, 68, 255)',
					'rgba(249, 93, 106, 255)',

				],
				borderColor: ['rgba(149, 209, 60,0.5)',
					'rgba(	112, 204, 220, 0.5)', 'rgba(220, 38, 127, 0.5)',

					'rgba(60,109,240,0.5)', 'rgba(18, 163, 180, 0.5)',
					'rgba(47, 75, 124, 0.5)', 'rgba(137, 162, 246, 0.5)',
					'rgba(55, 157, 60, 0.5)', 'rgba(0, 65, 68, 0.5)',
					'rgba(249, 93, 106, 0.5)',

				],

			}],

			labels: name
		};
		var pieChartDestonation = new Chart(
			pieChartDestinationCanvas6,
			{
				type: 'doughnut',
				data: doughnutPiehostData7,

				options: {

					cutout: '80%',
					radius: '90%',
					aspectRatio: 2,
					responsive: false,
					maintainAspectRatio: false,
					animation: {
						animateScale: true,
						animateRotate: true,

					},
					plugins: {
						legend: {
							display: false,
							position: "right",

							labels: {
								fontColor: "white",
								fontSize: 12,
								usePointStyle: true,
								boxWidth: 6,

							},
							onClick: function(event, legendItem) {
								var myJSON = JSON.stringify(legendItem);
								var s = legendItem['text'];
								var s2 = s.indexOf("(");
								var res = s.substring(0, s2);
								onclickInfo("impact_host", s);
							},
						},
						title: {
							display: false,
							position: "top",
							fontSize: 23,
							fontColor: "white"
						},
						tooltips: {
							custom: function(tooltip) {
								if (!tooltip)
									return;
							},
						},
						onHover: function(event, elements) {
							$("#pieChartDestination").css("cursor",
								elements[0] ? "pointer" : "default");
						},
						onClick: function(e) {
							var activePoints = pieChartDestonation
								.getElementsAtEvent(e);
							if (activePoints[0]) {
								var chartData = activePoints[0]['_chart'].config.data;
								var idx = activePoints[0]['_index'];
								var label = chartData.labels[idx];
								var value = chartData.datasets[0].data[idx];

								var url = "http://example.com/?label="
									+ label + "&value=" + value;
								onclickInfo("impact_host", label);
							}
						}

					}

				},

			});

		ConvertToTableDestinationIP(legendDestination);

		if (pieChartDestonation.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieChartDestination'), {
				type: 'pie',
				data: {

					datasets: [{
						backgroundColor: ['rgba(255,255,255,0)', // #4765a0.
						],
						data: [1]
					}]
				},
				options: {
					title: {
						display: false,
						text: 'no data'
					}
				}
			});
		}
	}
	$('#headerspinner9').hide();
}

function gettopplaybook() {
	// alert("get")
	// alert("sucess")
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/gettopPlaybook";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		// processData: false,
		// async : true,
		dataType: 'json',
	})
		.done(
			function(data) {
				$('#Table1').DataTable({
					data: data,
					// scrollX: true,
					paging: false,
					lengthChange: false,

					info: false,
					paging: false,
					columns: [
						{ title: 'Top Playbook', data: 'TopPlaybook' },
						// { title: 'Action', data: 'Action' },
						// { title: 'Execute Time', data: 'ExecuteTime' },
					],

				});
				$('Table1').dataTable({ dom: 'lrt' });

			})


}





// var pieChartdevicetype;
function getactionreportListing2(time2) {

	var pieChartdevicetypeCanvas1 = $("#ExecutedpieChartevent");
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/getExecutedPlaybooksActionListing";

	$.ajax({
		type: 'GET',
		url: serviceUrl,
		dataType: 'json',
		data: '&time=' + time2
	}).done(function(data) {
		// alert(JSON.stringify(data))
		if (JSON.stringify(data) === "[]") {
			$('#topthreatscardbody2323').hide();
			$('#topthreatscardbody6633').show();
			var pieChartevent66 = 'No Data Available ';
			$('#pieChartevent66332').text(pieChartevent66);

			$('#headerspinner10').hide();
		} else {

			$('#topthreatscardbody2323').show();
			$('#topthreatscardbody6633').hide();

			var src_ipdada = data;
			var myJSON = JSON.stringify(src_ipdada);

			var i;
			var text1;
			var all1 = new Array();
			var name1 = new Array();
			for (i = 0; i < src_ipdada.length; i++) {
				all1[i] = src_ipdada[i]['Count'];
				name1[i] = src_ipdada[i]['Action'] + '(' + src_ipdada[i]['Count'] + ')';
			}

			legendData = myJSON;

			var doughnutPieDatadevicetype = {
				datasets: [{
					data: all1,
					backgroundColor: [
						'rgba(137, 162, 246, 255)', 'rgba(47, 75, 124, 255)',
						'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
						'rgba(112, 204, 220, 255)', 'rgba(18, 163, 180, 255)',
						'rgba(220, 38, 127, 255)'
					],
					borderColor: [
						'rgba(137, 162, 246, 255)', 'rgba(47, 75, 124, 255)',
						'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
						'rgba(112, 204, 220, 255)', 'rgba(18, 163, 180, 255)',
						'rgba(220, 38, 127, 255)'
					],
				}],
				labels: name1
			};

			pieChartdevicetype = new Chart(pieChartdevicetypeCanvas1, {
				type: 'doughnut',
				data: doughnutPieDatadevicetype,
				options: {
					cutout: '80%',
					radius: '90%',
					aspectRatio: 2,
					responsive: false,
					maintainAspectRatio: false,
					animation: {
						animateScale: true,
						animateRotate: false,
					},
					plugins: {
						legend: {
							display: false,
							position: "right",
							labels: {
								fontColor: "white",
								fontSize: 8,
								usePointStyle: true,
								boxWidth: 6,
							},
							onClick: function(event, legendItem) {
								var myJSON = JSON.stringify(legendItem);
								onclickInfo(myJSON);
							},
						},
						title: {
							display: false,
							position: "top",
							fontSize: 23,
							fontColor: "white"
						},
						tooltips: {
							custom: function(tooltip) {
								if (!tooltip) return;
							},
						},
						onHover: function(event, elements) {
							$("#pieChartdevicetypeevent").css("cursor", elements[0] ? "pointer" : "default");
						},
						onClick: function(e) {
							var activePoints = pieCharthost.getElementsAtEvent(e);
							if (activePoints[0]) {
								var chartData = activePoints[0]['_chart'].config.data;
								var idx = activePoints[0]['_index'];
								var label = chartData.labels[idx];
								var value = chartData.datasets[0].data[idx];
								var url = "http://example.com/?label=" + label + "&value=" + value;
								onclickInfo(label);
							}
						}
					}
				},
			});

			ConvertToTableIpAddress(legendData);
			$('#headerspinner10').hide();
		}
	});
}






function ConvertToTableIpAddress(data) {
	console.log("hiii" + JSON.stringify(data));


	var bgcolor = ['rgba(137, 162, 246, 255)', 'rgba(47, 75, 124, 255)',
		'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
		'rgba(112, 204, 220, 255)', 'rgba(18, 163, 180, 255)',
		'rgba(220, 38, 127, 255)']

	let j = 0;

	console.log("bgcolor" + bgcolor);



	var arrJSON = typeof data != 'object' ? JSON.parse(data) : data;
	var $table = $('<table class="customeTable" id="customtb" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for (var index in arrJSON[0]) {
		if (index === "Action") {
			index = "Action Name";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "Count") {
			index = "Count";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "name") {

		}

	}

	$table.append($headerTr);

	for (var i = 0; i < arrJSON.length; i++) {

		if (j >= bgcolor.length) {
			j = 0;
		}

		var $tableTr = $('<tr class="customeTable"/>');
		for (var index in arrJSON[i]) {
			if (index === "name") {

			} else {
				if (index === "Action") {


					$tableTr.append($('<td class="customeTable"  onclick="ipAddresslistingdata(\'' + arrJSON[i][index] + '\')"/>').html(
						"<i class='fas fa-square-full' style='color:" + bgcolor[j] + "''></i> &nbsp;" + arrJSON[i][index]
					));


				} else {
					$tableTr.append($('<td class="customeTable"/>').html(
						arrJSON[i][index]));
				}

			}
		}

		$table.append($tableTr);
		j++;
	}

	$('#Table4').html($table);
	legendTableactiontunique(data);


}



function legendTableactiontunique(jData) {

	//alert(jData)

	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for (var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Action Name";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Count";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "name") {

		} else {

		}

	}
	$table.append($headerTr);
	$('#legendTableactiontunique').empty();
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for (var index in arrJSON[i]) {
			if (index === "name") {

			} else {
				$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
			}
		}
		$table.append($tableTr);
	}

	$('#legendTableactiontunique').append($table);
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

var myChart;
var pieChartdevicetype;

function onclickdropdwn(time) {
	$('#modal-Procedure').modal('hide');

	clearInterval(firstInterval);
	clearInterval(myInterval);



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

		// $('#datetime').html(
		// last90DaysFullDate + ' ' + last90DaysHours + ':' + last90DaysMinutes
		// + ' to '
		// + currentDate + ' ' + hour + ':' + minute
		// );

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
	averagecount(time2);
	spanvalue4(time2);
	OpenClosePiechart(time2);
	getactionreportListing2(time2);


	// alert("hiii")
	var legendData;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	// var serviceUrl = base_url + "/dashboard/HostPieChart_calndr";
	var serviceUrl = base_url + "/dashboard/HostPieChart";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		data: 'time=' + time2
	}).done(
		function(impacthostdata) {
			// alert("Top 10 Log Sources >"
			// + JSON.stringify(impacthostdata) + "of time" + time2);

			if (JSON.stringify(impacthostdata) == "[]") {

				$('#toptargetscardbody222').hide();
				$('#topthreatscardbody444').show();
				var pieChartevent666 = 'No Data Available ';
				$('#pieChartevent01').text(pieChartevent666);

				var pieCharthostCanvas6 = $("#pieCharthost").get(0).getContext("2d");
				// Check if a chart instance already exists on the canvas
				// and destroy it
				var existingChart = Chart.getChart(pieCharthostCanvas6);
				if (existingChart) {
					existingChart.destroy();
				}

				$('#headerspinner4').hide();
				$('#legendTablehost').empty();
				$('#legendTablehostunique').empty();

			} else {
				logsource(impacthostdata);
				$('#headerspinner4').hide();

			}
		});


	var legendData;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	// var serviceUrl = base_url + "/dashboard/EventPieChart_calndr";
	var serviceUrl = base_url + "/dashboard/EventPieChart";
	// alert("hiiii"+serviceUrl)
	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		data: 'time=' + time2
	}).done(
		function(eventdata) {
			// alert("risk data calendar:"+JSON.stringify(eventdata)+"of time"+time2);
			if (JSON.stringify(eventdata) == "[]") {

				$('#topthreatscardbody').hide();
				$('#topthreatscardbody66').show();
				var pieChartevent66 = 'No Data Available ';
				$('#pieChartevent66').text(pieChartevent66);

				var pieCharteventCanvas = $("#pieChartevent").get(0)
					.getContext("2d");
				var existingChart = Chart.getChart(pieCharteventCanvas);
				if (existingChart) {
					existingChart.destroy();
				}

				$('#headerspinner6').hide();
				$('#legendTableevent_threat').empty();
				$('#legendTableeventunique').empty();

			} else {
				trialpichartfun(eventdata);

			}
		});


	function logsource(impacthostdata) {
		$('#toptargetscardbody222').show();
		$('#topthreatscardbody444').hide();
		var legendData;

		// alert(JSON.stringify(impacthostdata))
		legendData = impacthostdata;
		if ($("#pieCharthost").length) {
			var pieCharthostCanvas6 = $("#pieCharthost").get(0).getContext("2d");
			var i;
			var text1;
			var all = new Array();
			var name = new Array();

			var ipPattern = /\d+\.\d+\.\d+\.\d+/;
			for (i = 0; i < impacthostdata.length; i++) {
				// text1 = dest_portdata[i]['y'] ;

				// all[i] = 10;
				all[i] = impacthostdata[i]['y'];
				name[i] = impacthostdata[i]['onclick'].match(ipPattern)
			}



			var doughnutPiehostData7 = {
				datasets: [{

					data: all,
					backgroundColor: [

						// test 'rgba(214, 213, 168, 0.9)',

						'rgba(	112, 204, 220, 255)', 'rgba(220, 38, 127, 255)',
						'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
						'rgba(18, 163, 180, 255)', 'rgba(47, 75, 124, 255)',
						'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)',
						'rgba(0, 65, 68, 255)', 'rgba(249, 93, 106, 255)',

					],
					borderColor: [

						'rgba(	112, 204, 220, 0.5)', 'rgba(220, 38, 127, 0.5)',
						'rgba(149, 209, 60,0.5)', 'rgba(60,109,240,0.5)',
						'rgba(18, 163, 180, 0.5)', 'rgba(47, 75, 124, 0.5)',
						'rgba(137, 162, 246, 0.5)', 'rgba(55, 157, 60, 0.5)',
						'rgba(0, 65, 68, 0.5)', 'rgba(249, 93, 106, 0.5)',

					],

				}],

				labels: name
			};

			var existingChart = Chart.getChart(pieCharthostCanvas6);
			if (existingChart) {
				existingChart.destroy();
			}

			var pieCharthost = new Chart(
				pieCharthostCanvas6,
				{
					type: 'doughnut',
					data: doughnutPiehostData7,

					options: {
						cutout: '80%',
						radius: '90%',
						aspectRatio: 2,
						responsive: false,
						maintainAspectRatio: false,
						animation: {
							animateScale: true,
							animateRotate: false,

						},

						plugins: {
							legend: {

								display: false,
								position: "right",

								labels: {
									fontColor: "white",
									fontSize: 8,
									usePointStyle: true,
									boxWidth: 6,

								},
								onClick: function(event, legendItem) {
									// alert('ok')
									// alert(e)

									var myJSON = JSON.stringify(legendItem);
									// alert(myJSON)
									var s = legendItem['text'];
									var s2 = s.indexOf("(");
									var res = s.substring(0, s2);
									// alert(res)
									onclickInfo("impact_host", s);
								},
							},
							title: {
								display: false,
								position: "top",
								fontSize: 23,
								fontColor: "white"
							},
							tooltips: {
								custom: function(tooltip) {
									if (!tooltip)
										return;
								},

							},

							onHover: function(event, elements) {
								$("#pieCharthost").css("cursor",
									elements[0] ? "pointer" : "default");
							},
							onClick: function(e) {
								var activePoints = pieCharthost
									.getElementsAtEvent(e);
								// var myJSON =
								// JSON.stringify(pieChartdevicetypeevent.getElementsAtEvent(e));
								// alert(activePoints[0])
								if (activePoints[0]) {
									var chartData = activePoints[0]['_chart'].config.data;
									var idx = activePoints[0]['_index'];
									// alert(idx)
									var label = chartData.labels[idx];
									var value = chartData.datasets[0].data[idx];

									var url = "http://example.com/?label="
										+ label + "&value=" + value;
									// console.log(url);
									// alert(url);
									onclickInfo("impact_host", label);
								}
							}

						}
					},

				});

			ConvertToTable(legendData);

			if (pieChartevent.data.datasets[0].data[0] === undefined) {
				new Chart(document.getElementById('pieChartevent'), {
					type: 'pie',
					data: {

						datasets: [{
							backgroundColor: ['rgba(255,255,255,0)', // #4765a0.

							],

							data: [1]
						}]
					},
					options: {
						title: {
							display: false,
							text: 'no data'
						}
					}
				});
			}
		}
		$('#headerspinner4').hide();
	}

	function ConvertToTable(jData) {

		var bgcolor = ['rgba(	112, 204, 220, 255)', 'rgba(220, 38, 127, 255)',
			'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
			'rgba(18, 163, 180, 255)', 'rgba(47, 75, 124, 255)',
			'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)',
			'rgba(0, 65, 68, 255)', 'rgba(249, 93, 106, 255)',]

		let j = 0;

		var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
		var tableHTML = '<table class="customeTable" style="width=100%;"/>';

		// Construct the table structure
		var $table = $('<table class="customeTable" style="width:100%;"/>');
		var $headerTr = $('<tr class="customeTable"/>');


		for (var index in arrJSON[0]) {
			if (index === "onclick") {
				index = "Log Source";
				$headerTr.append($('<th class="customeTable"/>').html(index));
			} else if (index === "y") {
				index = "Events";
				$headerTr.append($('<th class="customeTable"/>').html(index));
			} else if (index === "name") {

			} else {

			}
		}
		$table.append($headerTr);
		// Empty the contents of the #legendTablehost element
		// $('#legendTablehost').empty();
		for (var i = 0; i < arrJSON.length; i++) {
			if (j >= bgcolor.length) {
				j = 0;
			}
			var $tableTr = $('<tr class="customeTable"/>');
			for (var index in arrJSON[i]) {
				if (index === "name") {

				} else {
					if (index === "onclick") {
						$tableTr.append($('<td class="customeTable"/>').html(
							"<i class='fas fa-square-full' style='color:"
							+ bgcolor[j] + "''></i> &nbsp;"
							+ arrJSON[i][index]));
					} else {
						$tableTr.append($('<td class="customeTable"/>').html(
							arrJSON[i][index]));
					}
				}
			}
			$table.append($tableTr);
			j++;
		}

		$('#legendTablehost').html($table);
		legendTablehostunique(jData);

	}



	function legendTablehostunique(jData) {

		var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
		var $table = $('<table class="customeTable" style="width=100%;"/>');
		var $headerTr = $('<tr class="customeTable"/>');

		for (var index in arrJSON[0]) {
			if (index === "onclick") {
				index = "Log Source";
				$headerTr.append($('<th class="customeTable"/>').html(index));
			} else if (index === "y") {
				index = "Total";
				$headerTr.append($('<th class="customeTable"/>').html(index));
			} else if (index === "name") {

			}

		}
		$table.append($headerTr);
		$('#legendTablehostunique').empty();
		for (var i = 0; i < arrJSON.length; i++) {
			var $tableTr = $('<tr class="customeTable"/>');
			for (var index in arrJSON[i]) {
				if (index === "name") {

				} else {
					$tableTr.append($('<td class="customeTable"/>').html(
						arrJSON[i][index]));
				}
			}
			$table.append($tableTr);
		}

		$('#legendTablehostunique').append($table);
	}




	function trialpichartfun(eventdata) {

		$('#topthreatscardbody').show();
		$('#topthreatscardbody66').hide();
		var legendData;

		legendData = eventdata;
		if ($("#pieChartevent").length) {
			var pieCharteventCanvas6 = $("#pieChartevent").get(0).getContext(
				"2d");
			// Check if a chart instance already exists on the canvas and
			// destroy it
			var existingChart = Chart.getChart(pieCharteventCanvas6);
			if (existingChart) {
				existingChart.destroy();
			}
			var i;
			var text1;
			var all = new Array();
			var name = new Array();
			for (i = 0; i < eventdata.length; i++) {
				// text1 = dest_portdata[i]['y'] ;

				all[i] = eventdata[i]['y'];
				name[i] = eventdata[i]['name'] + ' (' + eventdata[i]['y'] + ')'
			}
			var doughnutPiehostData7 = {
				indexLabel: "#percent%",
				innerRadius: "10%",
				indexLabelPlacement: "inside",
				datasets: [{
					data: all,
					backgroundColor: [

						// test 'rgba(214, 213, 168, 0.9)',

						'rgb(	112, 204, 220)', 'rgba(220, 38, 127, 255)',
						'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
						'rgba(18, 163, 180, 255)',
						'rgba(47, 75, 124, 255)',
						'rgba(137, 162, 246, 255)',
						'rgba(55, 157, 60, 255)', 'rgba(0, 65, 68, 255)',
						'rgba(249, 93, 106, 255)',

					],
					borderColor: [

						'rgba(	112, 204, 220, 0.5)', 'rgba(220, 38, 127, 0.5)',
						'rgba(149, 209, 60,0.5)', 'rgba(60,109,240,0.5)',
						'rgba(18, 163, 180, 0.5)',
						'rgba(47, 75, 124, 0.5)',
						'rgba(137, 162, 246, 0.5)',
						'rgba(55, 157, 60, 0.5)', 'rgba(0, 65, 68, 0.5)',
						'rgba(249, 93, 106, 0.5)',

					],

				}],

				labels: name
			};

			var pieChartevent = new Chart(
				pieCharteventCanvas6,
				{
					type: 'doughnut',
					data: doughnutPiehostData7,

					options: {
						cutout: '80%',
						radius: '90%',
						aspectRatio: 2,
						responsive: false,
						maintainAspectRatio: false,
						animation: {
							animateScale: true,
							animateRotate: true,

						},

						plugins: {
							legend: {
								display: false,
								position: "right",

								labels: {
									fontColor: "white",
									fontSize: 12,
									usePointStyle: true,
									boxWidth: 6,

								},
								onClick: function(event, legendItem) {
									// alert('ok')
									// alert(e)

									var myJSON = JSON.stringify(legendItem);
									// alert(myJSON)
									var s = legendItem['text'];
									var s2 = s.indexOf("(");
									var res = s.substring(0, s2);
									// alert(res)
									onclickInfo("impact_host", s);
								},
							},
							title: {
								display: false,
								position: "top",
								fontSize: 23,
								fontColor: "white"
							},
							tooltips: {
								custom: function(tooltip) {
									if (!tooltip)
										return;
								},

							},

							onHover: function(event, elements) {
								$("#pieChartevent")
									.css(
										"cursor",
										elements[0] ? "pointer"
											: "default");
							},
							onClick: function(e) {
								var activePoints = pieChartevent
									.getElementsAtEvent(e);
								// var myJSON =
								// JSON.stringify(pieChartdevicetypeevent.getElementsAtEvent(e));
								// alert(activePoints[0])
								if (activePoints[0]) {
									var chartData = activePoints[0]['_chart'].config.data;
									var idx = activePoints[0]['_index'];
									// alert(idx)
									var label = chartData.labels[idx];
									var value = chartData.datasets[0].data[idx];

									var url = "http://example.com/?label="
										+ label + "&value=" + value;
									// console.log(url);
									// alert(url);
									onclickInfo("impact_host", label);
								}
							}

						}
					},

				});

			ConvertToTableEvent(legendData);



			if (pieChartevent.data.datasets[0].data[0] === undefined) {
				new Chart(document.getElementById('pieChartevent'), {
					type: 'pie',
					data: {

						datasets: [{
							backgroundColor: ['rgba(255,255,255,0)', // #4765a0.

							],

							data: [1]
						}]
					},
					options: {
						title: {
							display: false,
							text: 'no data'
						}
					}
				});
			}
		}
		$('#headerspinner6').hide();
	}


	function ConvertToTableEvent(jData) {

		var bgcolor = ['rgba(112, 204, 220, 255)', 'rgba(220, 38, 127, 255)',
			'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
			'rgba(18, 163, 180, 255)', 'rgba(47, 75, 124, 255)',
			'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)',
			'rgba(0, 65, 68, 255)', 'rgba(249, 93, 106, 255)'];

		let j = 0;



		var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
		var tableHTML = '<table class="customeTable" style="width=100%;"/>';

		// Construct the table structure
		var $table = $('<table class="customeTable" style="width:100%;"/>');
		var $headerTr = $('<tr class="customeTable"/>');

		for (var index in arrJSON[0]) {
			if (index === "onclick") {
				index = "Rule Name";
				$headerTr.append($('<th class="customeTable"/>').html(index));
			} else if (index === "y") {
				index = "Total";
				$headerTr.append($('<th class="customeTable"/>').html(index));
			} else if (index === "name") {

			} else {

			}

		}

		$headerTr.append($('<th class="customeTable"/>').html("Source"));

		$table.append($headerTr);
		$('#legendTableevent_threat').empty();
		for (var i = 0; i < arrJSON.length; i++) {

			if (j >= bgcolor.length) {
				j = 0;
			}

			var $tableTr = $('<tr class="customeTable"/>');
			for (var index in arrJSON[i]) {
				if (index === "name") {

				} else {
					if (index === "onclick") {
						$tableTr.append($('<td class="customeTable"/>').html(
							"<i class='fas fa-square-full' style='color:"
							+ bgcolor[j] + "''></i> &nbsp;"
							+ arrJSON[i][index]));
					} else {
						$tableTr.append($('<td class="customeTable"/>').html(
							arrJSON[i][index]));
					}

				}
			}

			var newColumnData = "ScanPlus SIEM ";
			$tableTr.append($('<td class="customeTable"/>').html(newColumnData));


			$table.append($tableTr);
			j++;
		}

		$('#legendTableevent_threat').html($table);

		legendTableeventunique(jData);
	}

	function legendTableeventunique(jData) {



		var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;

		// Create a new table structure
		var $table = $('<table class="customeTable" style="width=100%;"/>');
		var $headerTr = $('<tr class="customeTable"/>');

		for (var index in arrJSON[0]) {
			if (index === "onclick") {
				index = "Rule Name";
				$headerTr.append($('<th class="customeTable"/>').html(index));
			} else if (index === "y") {
				index = "Total";
				$headerTr.append($('<th class="customeTable"/>').html(index));
			} else if (index === "name") {
				// Handle "name" differently if needed
			}
		}

		$headerTr.append($('<th class="customeTable"/>').html("Source"));
		$table.append($headerTr);

		// Clear existing content before creating the new table
		$('#legendTableeventunique').empty();

		for (var i = 0; i < arrJSON.length; i++) {
			var $tableTr = $('<tr class="customeTable"/>');
			for (var index in arrJSON[i]) {
				if (index === "name") {
					// Handle "name" differently if needed
				} else {
					$tableTr.append($('<td class="customeTable"/>').html(
						arrJSON[i][index]));
				}
			}
			var newColumnData = "ScanPlus SIEM ";
			$tableTr.append($('<td class="customeTable"/>').html(newColumnData));
			$table.append($tableTr);
		}

		// Append the new table to #legendsourceTableunique
		$('#legendTableeventunique').append($table);

	}


	// var myChart;

	// var myChart; // Declare myChart globally

	function OpenClosePiechart(time2) {
		// alert("hiii"+time2)
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

		var serviceUrl = base_url + "/dashboard/openClosedCount";

		$.ajax({
			type: 'GET',
			url: serviceUrl,
			dataType: 'json',
			data: 'time=' + time2
		}).done(function(data) {
			// alert(JSON.stringify(data));

			// var existingChart = Chart.getChart(pieChartStatus);
			// if (existingChart) {
			// existingChart.destroy();
			// }

			if (myChart) {
				myChart.destroy();
			}


			var xValues = ["open", "closed"];
			var yValues = [data.OpenCount, data.ClosedCount];

			myChart = new Chart("pieChartStatus", {
				title: {
					text: "Status"
				},
				type: "doughnut",
				data: {
					labels: xValues,
					datasets: [{
						backgroundColor: [
							'rgba(255, 0, 0, 0.8)', // Red for "open"
							'rgba(0, 255, 0, 0.8)', // Green for "closed"
						],
						borderColor: [
							'rgba(255, 0, 0, 1)',
							'rgba(0, 255, 0, 1)',
						],
						data: yValues
					}]
				},
				options: {
					cutout: '80%',
					radius: '85%',
					aspectRatio: 2,
					responsive: false,
					maintainAspectRatio: false,
					onClick: function(event, elements) {
						if (elements && elements.length > 0) {
							const clickedElement = elements[0];
							const status = myChart.data.labels[clickedElement.index];
							const data = myChart.data.datasets[0].data[clickedElement.index];
							viewstatus(status);
						}
					},
					animation: {
						animateScale: true,
						animateRotate: true,
					},
					plugins: {
						legend: {
							labels: {
								usePointStyle: true,
								fontColor: 'white',
							},
							position: 'bottom',
							display: true
						}
					}
				}
			});
		});
	}




	function getactionreportListing2(time2) {
		var pieChartdevicetypeCanvas1 = $("#ExecutedpieChartevent");
		pieChartdevicetype.destroy();


		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/getExecutedPlaybooksActionListing";

		$.ajax({
			type: 'GET',
			url: serviceUrl,
			dataType: 'json',
			data: '&time=' + time2
		}).done(function(data) {
			if (JSON.stringify(data) === "[]") {
				// $('#topthreatscardbody2323').hide();
				$('#topthreatscardbody2323').hide();
				$('#topthreatscardbody6633').show();
				var pieChartevent66 = 'No Data Available ';
				$('#pieChartevent66332').text(pieChartevent66);

				$('#headerspinner10').hide();
				//$('#Table4').empty();
				//$('#legendTableactiontunique').empty();



			} else {
				var src_ipdada = data;
				var myJSON = JSON.stringify(src_ipdada);

				var i;
				var text1;
				var all1 = new Array();
				var name1 = new Array();
				for (i = 0; i < src_ipdada.length; i++) {
					all1[i] = src_ipdada[i]['Count'];
					name1[i] = src_ipdada[i]['Action'] + '(' + src_ipdada[i]['Count'] + ')';
				}

				legendData = myJSON;

				var doughnutPieDatadevicetype = {
					datasets: [{
						data: all1,
						backgroundColor: [
							'rgba(137, 162, 246, 255)', 'rgba(47, 75, 124, 255)',
							'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
							'rgba(112, 204, 220, 255)', 'rgba(18, 163, 180, 255)',
							'rgba(220, 38, 127, 255)'
						],
						borderColor: [
							'rgba(137, 162, 246, 255)', 'rgba(47, 75, 124, 255)',
							'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
							'rgba(112, 204, 220, 255)', 'rgba(18, 163, 180, 255)',
							'rgba(220, 38, 127, 255)'
						],
					}],
					labels: name1
				};

				pieChartdevicetype = new Chart(pieChartdevicetypeCanvas1, {
					type: 'doughnut',
					data: doughnutPieDatadevicetype,
					options: {
						cutout: '80%',
						radius: '90%',
						aspectRatio: 2,
						responsive: false,
						maintainAspectRatio: false,
						animation: {
							animateScale: true,
							animateRotate: false,
						},
						plugins: {
							legend: {
								display: false,
								position: "right",
								labels: {
									fontColor: "white",
									fontSize: 8,
									usePointStyle: true,
									boxWidth: 6,
								},
								onClick: function(event, legendItem) {
									var myJSON = JSON.stringify(legendItem);
									onclickInfo(myJSON);
								},
							},
							title: {
								display: false,
								position: "top",
								fontSize: 23,
								fontColor: "white"
							},
							tooltips: {
								custom: function(tooltip) {
									if (!tooltip) return;
								},
							},
							onHover: function(event, elements) {
								$("#pieChartdevicetypeevent").css("cursor", elements[0] ? "pointer" : "default");
							},
							onClick: function(e) {
								var activePoints = pieCharthost.getElementsAtEvent(e);
								if (activePoints[0]) {
									var chartData = activePoints[0]['_chart'].config.data;
									var idx = activePoints[0]['_index'];
									var label = chartData.labels[idx];
									var value = chartData.datasets[0].data[idx];
									var url = "http://example.com/?label=" + label + "&value=" + value;
									onclickInfo(label);
								}
							}
						}
					},
				});

				ConvertToTableIpAddress(legendData);
				$('#headerspinner10').hide();
			}
		});
	}




	function ConvertToTableIpAddress(data) {

		// if ( $.fn.DataTable.isDataTable('#Table4') ) {
		// $('#Table4').DataTable().destroy();
		// }

		console.log("hiii" + JSON.stringify(data));


		var bgcolor = ['rgba(137, 162, 246, 255)', 'rgba(47, 75, 124, 255)',
			'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
			'rgba(112, 204, 220, 255)', 'rgba(18, 163, 180, 255)',
			'rgba(220, 38, 127, 255)']

		let j = 0;

		console.log("bgcolor" + bgcolor);



		var arrJSON = typeof data != 'object' ? JSON.parse(data) : data;
		var $table = $('<table class="customeTable" id="customtb1" style="width=100%;"/>');
		var $headerTr = $('<tr class="customeTable"/>');

		for (var index in arrJSON[0]) {
			if (index === "Action") {
				index = "Action Name";
				$headerTr.append($('<th class="customeTable"/>').html(index));
			} else if (index === "Count") {
				index = "Count";
				$headerTr.append($('<th class="customeTable"/>').html(index));
			} else if (index === "name") {

			}

		}

		$table.append($headerTr);
		// Empty the contents of the #legendTablehost element
		// $('#legendTablehost').empty();
		for (var i = 0; i < arrJSON.length; i++) {
			if (j >= bgcolor.length) {
				j = 0;
			}
			var $tableTr = $('<tr class="customeTable"/>');
			for (var index in arrJSON[i]) {
				if (index === "name") {

				} else {
					if (index === "onclick") {
						$tableTr.append($('<td class="customeTable"/>').html(
							"<i class='fas fa-square-full' style='color:"
							+ bgcolor[j] + "''></i> &nbsp;"
							+ arrJSON[i][index]));
					} else {
						$tableTr.append($('<td class="customeTable"/>').html(
							arrJSON[i][index]));
					}
				}
			}
			$table.append($tableTr);
			j++;
		}



		$('#Table4').html($table);
		legendTableactiontunique(data);


	}



	function legendTableactiontunique(jData) {



		var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
		var $table = $('<table class="customeTable" style="width=100%;"/>');
		var $headerTr = $('<tr class="customeTable"/>');

		for (var index in arrJSON[0]) {
			if (index === "onclick") {
				index = "Action Name";
				$headerTr.append($('<th class="customeTable"/>').html(index));
			} else if (index === "y") {
				index = "Count";
				$headerTr.append($('<th class="customeTable"/>').html(index));
			} else if (index === "name") {

			}

		}
		$table.append($headerTr);
		//$('#Table4').empty();
		for (var i = 0; i < arrJSON.length; i++) {
			var $tableTr = $('<tr class="customeTable"/>');
			for (var index in arrJSON[i]) {
				if (index === "name") {

				} else {
					$tableTr.append($('<td class="customeTable"/>').html(
						arrJSON[i][index]));
				}
			}
			$table.append($tableTr);
		}

		$('#legendTableactiontunique').append($table);
	}



	function ConvertToTable(jData) {

		var bgcolor = ['rgba(	112, 204, 220, 255)', 'rgba(220, 38, 127, 255)',
			'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
			'rgba(18, 163, 180, 255)', 'rgba(47, 75, 124, 255)',
			'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)',
			'rgba(0, 65, 68, 255)', 'rgba(249, 93, 106, 255)',]

		let j = 0;

		var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
		var $table = $('<table class="customeTable" style="width=100%;"/>');
		var $headerTr = $('<tr class="customeTable"/>');

		for (var index in arrJSON[0]) {
			if (index === "onclick") {
				index = "Log Source";
				$headerTr.append($('<th class="customeTable"/>').html(index));
			} else if (index === "y") {
				index = "Events";
				$headerTr.append($('<th class="customeTable"/>').html(index));
			} else if (index === "name") {

			} else {

			}

		}
		$table.append($headerTr);
		// Empty the contents of the #legendTablehost element
		//$('#legendTablehost').empty();
		for (var i = 0; i < arrJSON.length; i++) {

			if (j >= bgcolor.length) {
				j = 0;
			}
			var $tableTr = $('<tr class="customeTable"/>');
			for (var index in arrJSON[i]) {

				if (index === "name") {

				} else {

					if (index === "onclick") {
						$tableTr.append($('<td class="customeTable"/>').html(
							"<i class='fas fa-square-full' style='color:"
							+ bgcolor[j] + "''></i> &nbsp;"
							+ arrJSON[i][index]));
					} else {
						$tableTr.append($('<td class="customeTable"/>').html(
							arrJSON[i][index]));
					}

					// $tableTr.append($('<td class="customeTable"/>').html(
					// arrJSON[i][index]));

				}
			}
			$table.append($tableTr);
			j++;
		}

		$('#legendTablehost').html($table);
		legendTablehostunique(jData);

	}










}




// not time
function OpenClosePiechart(time2) {
	// alert("time"+time);
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

	var serviceUrl = base_url + "/dashboard/openClosedCount";
	// alert('okj')
	$.ajax({
		type: 'GET',
		url: serviceUrl,
		dataType: 'json',
		data: 'time=' + time2
	}).done(function(data) {
		// alert(JSON.stringify(data));

		if (myChart) {
			myChart.destroy();
		}


		var xValues = ["open", "closed"];
		var yValues = [data.OpenCount, data.ClosedCount];
		// var barColors = ["#b91d47", "#00aba9", "#0d0dff", "#FFD700",
		// "#FF00FF", "#00cc00"];
		// data[0].Down
		myChart = new Chart("pieChartStatus", {
			title: {
				text: "Status"
			},
			type: "doughnut",
			data: {
				labels: xValues,
				datasets: [{
					backgroundColor: [
						'rgba(220,20,60)', // Red for "open"
						'rgba(60,179,113)', // Green for "closed"
					],
					borderColor: [
						'rgba(220,20,60)',
						'rgba(60,179,113)',     // green
					],
					data: yValues
				}]
			},
			options: {
				cutout: '80%',
				radius: '85%',
				aspectRatio: 2,
				responsive: false,
				maintainAspectRatio: false,
				onClick: function(event, elements) {
					if (elements && elements.length > 0) {
						const clickedElement = elements[0];
						const status = myChart.data.labels[clickedElement.index];
						const data = myChart.data.datasets[0].data[clickedElement.index];

						viewstatus(status);
					}
				},
				animation: {
					animateScale: true,
					animateRotate: true,
				},
				plugins: {
					legend: {
						labels: {
							usePointStyle: true,
							generateLabels: (chart) => {
								const datasets = chart.data.datasets;
								return datasets[0].data.map((data, i) => ({
									text: `${chart.data.labels[i]}:  ${data}`,
									fillStyle: datasets[0].backgroundColor[i],
									fontColor: 'white',
								})
								);
							},
						},
						position: 'bottom',
						display: true
					}
				}
			}
		});
	});
}


function viewstatus(status) {

	// alert("Hii"+status)


	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var encodedStatus = encodeURIComponent(status);


	var status_url = base_url + "/dashboard/Alertstatus?status="
		+ encodedStatus;



	// Define the width and height for the new window
	var width = 1100;
	var height = 600;

	// Calculate the position for the new window (centered)
	var left = (window.screen.width - width) / 2;
	var top = (window.screen.height - height) / 2;

	// Open the new window with specified dimensions and position
	window.open(status_url, '_blank', 'width=' + width + ', height=' + height + ', left=' + left + ', top=' + top);


}



$('#headerspinner3').show();
function checkElasticConnection() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

	var serviceUrl = base_url + "/dashboard/checkElasticConnection";

	$.ajax({
		type: 'GET',
		url: serviceUrl,
	}).done(function(data) {
		//		alert(JSON.stringify("checkElasticConnection" +data));
		var dataArray = data.split("\r\n");
		var showStatus = false; // Flag to determine whether to show status or
		// not

		for (var i = 0; i < dataArray.length; i++) {
			var entry = dataArray[i];
			if (entry.length > 0) {
				var parts = entry.split(",");
				var status = parts[1].split(":")[1].trim();

				if (status === "1") {
					showStatus = true;
					break; // No need to continue checking if at least one
					// status is "1"
				}
			}
		}

		if (showStatus) {
			$('#Offline1').html("1"); // Update the element with "1" if at
			// least one status is "1"
		}

		$('#headerspinner3').hide();
	});
}



function showpiechart() {
	//alert("hiii")

	$('#toptargetscardbody222').show();
	$('#topthreatscardbody8').hide();
	$('#toptargetscardfooter').show();

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa fa-pie-chart" aria-hidden="true"></i></span></a>';

	document.getElementById("buttonchart").innerHTML = html;
}

function showtableinfo() {

	$('#toptargetscardbody222').hide();
	$('#topthreatscardbody8').show();
	$('#toptargetscardfooter').hide()

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa  fa-table" aria-hidden="true"></i></span></a>';

	document.getElementById("buttonchart").innerHTML = html;
}


function showpiechartthreats() {

	$('#topthreatscardbody').show();
	$('#topthreatscardbody2').hide();
	$('#topthreatscardfooter').show();

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa fa-pie-chart" aria-hidden="true"></i></span></a>';

	document.getElementById("buttonchartthreats").innerHTML = html;
}

function showtableinfothreats() {

	$('#topthreatscardbody').hide();
	$('#topthreatscardbody2').show();
	$('#topthreatscardfooter').hide();

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa  fa-table" aria-hidden="true"></i></span></a>';

	document.getElementById("buttonchartthreats").innerHTML = html;
}



function showpiechartaction() {

	$('#topthreatscardbody2323').show();
	$('#topthreatscardbody2666').hide();
	$('#toptargetscardfooter4').show();

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa fa-pie-chart" aria-hidden="true"></i></span></a>';

	document.getElementById("buttonchartaction").innerHTML = html;
}

function showtableinfoaction() {

	//alert("hhh")

	$('#topthreatscardbody2323').hide();
	$('#topthreatscardbody2666').show();
	$('#toptargetscardfooter4').hide();

	var html = '<a href="#" onclick="get()"><span class="nirvana-summary-value" style="color: #71aaf1cc;"><i class="fa  fa-table" aria-hidden="true"></i></span></a>';

	document.getElementById("buttonchartaction").innerHTML = html;
}







function viewhostip(ip) { // alert(user)
	alert("ip inside " + ip)
	// alert(type)
	var data = ip;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/dashboard/host_ip/" + data;
}



function getPlaybookActiveGraph() {
	// alert("in getAssignstatus");
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/getPlaybookActiveGraph";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		success: function(data) {
			// alert(JSON.stringify(data)); // Debugging: show the JSON response

			// Check if data is not empty
			if (data.length > 0) {
				// Extract the counts for PlaybookEnable and PlaybookDisable
				const enableCount = data[0].PlaybookActive; // Access the first object in the array and get PlaybookEnable
				const disableCount = data[0].Playbooks; // Access PlaybookDisable

				// Update the values in the dashboard
				document.querySelector('.dashboard .data-point:nth-child(1) .value').textContent = enableCount; // Active Playbooks
				document.querySelector('.dashboard .data-point:nth-child(3) .value').textContent = disableCount; // Total Playbooks

				const ctx = document.getElementById('playbooksChart').getContext('2d');

				// Create the chart
				const playbooksChart = new Chart(ctx, {
					type: 'bar',
					data: {
						labels: ['Active Playbooks', 'Playbooks'], // Labels for the bars
						datasets: [{
							label: 'Playbooks',
							data: [enableCount, disableCount], // Data for Enable and Disable Playbooks
							backgroundColor: [
								'rgba(0, 123, 255, 1)', // Blue for Enabled Playbooks
								'rgba(75, 192, 192, 1)' // Green for Disabled Playbooks
							],
							borderWidth: 0
						}]
					},
					options: {
						responsive: true,
						maintainAspectRatio: false,
						scales: {
							x: {
								display: false, // Show the x-axis
							},
							y: {
								beginAtZero: true,
								max: Math.max(enableCount, disableCount) + 10, // Set the max dynamically
								display: false // Show the y-axis
							}
						},
						plugins: {
							legend: {
								display: false // Show the legend
							}
						}
					}
				});
			} else {
				// alert('No data available.');
			}
		},
		error: function(xhr, status, error) {
			console.error('Error fetching data:', error); // Handle error
			// alert('Failed to fetch data.');
		}
	});
}





