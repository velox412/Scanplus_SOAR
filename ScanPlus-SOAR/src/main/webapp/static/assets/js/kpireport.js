
window.onload = function() {
	KpiReportCount();
	showallcasess();
}


function KpiReportCount() {
	//	alert("hiii");
	$('#mttdspinner').show();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

	var serviceUrl = base_url + "/dashboard/getKpireport";

	$.ajax({
		type: 'GET',
		url: serviceUrl,
		dataType: 'json'
	}).done(function(data) {

		//		alert("kpi data" + JSON.stringify(data));
		console.log("kpi report" + JSON.stringify(data));
		$('#mttdspinner').hide();

		// Show average metrics
		var avgCpu = (data.avg_cpu).toFixed(2) + "%";
		var avgMemory = (data.avg_memory).toFixed(2) + "%";
		var avgDisk = (data.avg_disk).toFixed(2) + "%";
		var hostCount = data.hosts.length;

		// Update HTML values
		$("#CPUUsage").text(avgCpu);
		$("#MemoryUsage").text(avgMemory);
		$("#disk").text(avgDisk);
		$("#HostCount").text(hostCount);

		// Optional detailed alert log
		var msg = "Overall Avg CPU: " + avgCpu + "\n" +
			"Overall Avg Memory: " + avgMemory + "\n" +
			"Overall Avg Disk: " + avgDisk + "\n\n";

		for (var i = 0; i < data.hosts.length; i++) {
			var host = data.hosts[i];
			msg += "Host: " + host.host +
				", CPU: " + (host.avg_cpu).toFixed(2) + "%" +
				", Memory: " + (host.avg_memory).toFixed(2) + "%" +
				", Disk: " + (host.avg_disk).toFixed(2) + "%\n";
		}

		//		alert(msg);
	});
}



function showallcasess() {
	//	alert("inside show"); // This will alert if the function is called.
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/getKpireport";

	$.ajax({
		type: 'GET',
		url: serviceUrl,
		dataType: 'JSON',
	})
		.done(function(data) {

			//			alert("showallcasess" + JSON.stringify(data)); // Log the full data for debugging.

			let length = data.hosts ? data.hosts.length : 0; // Get the length of the hosts array, if available.
			var finalhtml = "";

			// Check if there are no hosts or the hosts array is empty
			if (length === 0) {
				finalhtml = '<div class="col-12" style="text-align:center; color:white; font-size: 18px;">No data available</div>';
			} else {
				// Loop through each host in the hosts array
				for (let i = 0; i < length; i++) {
					var host = data.hosts[i].host; // Get the host name
					var cpu = data.hosts[i].avg_cpu.toFixed(2) + "%"; // Get the CPU value
					var memory = data.hosts[i].avg_memory.toFixed(2) + "%"; // Get the memory value
					var disk = data.hosts[i].avg_disk.toFixed(2) + "%"; // Get the disk value

					// Log individual values for debugging
					//				alert("showallcasess Host: " + host);
					//				alert("showallcasess CPU: " + cpu);
					//				alert("showallcasess Memory: " + memory);
					//				alert("showallcasess Disk: " + disk);

					// Generate the HTML structure for each host
					var html = '<div class="col-md-3 mb-4 item-to-filter">';
					html += '<div class="card" style="width: 100%; border: 1px solid #58587f">';

					html += '<div class="card-header" style="height: 70px; background: linear-gradient(90deg,#0c2e30,#221f1f);">';
					html += '<span><i class="fas fa-server" style="margin-right:5px;"></i>HOST: <a href="#" style="color:#fba242;" data-toggle="modal" title="View Cases">'
						+ host + '</a></span>';
					html += '</div>';

					html += '<div class="card-body" style="padding: 16px; color: white;">';
					html += '<div class="row">';
					html += '<div class="col-md-8">';

					html += '<span style="font-size: 12px; font-weight: bold;"><i class="fas fa-microchip" style="margin-right:4px;"></i>CPU: </span>';
					html += '<span style="font-size: 18px;">' + cpu + '</span><br>';

					html += '<span style="font-size: 12px; font-weight: bold;"><i class="fas fa-memory" style="margin-right:4px;"></i>RAM: </span>';
					html += '<span style="font-size: 12px;">' + memory + '</span><br>';

					html += '<span style="font-size: 12px; font-weight: bold;"><i class="fas fa-hdd" style="margin-right:4px;"></i>Disk: </span>';
					html += '<span style="font-size: 12px;">' + disk + '</span><br>';

					html += '</div>';
					html += '</div>';
					html += '</div>';
					html += '</div>';
					html += '</div>';

					finalhtml += html;
				}
			}

			// Inject the generated HTML into the UI
			document.getElementById("allcases_data_div").innerHTML = finalhtml;
			initializeSearch(); // Call this function to initialize any search functionality if needed.
		})
		.fail(function(xhr, status, error) {
			console.error("Error fetching data:", error);

			// Inject user-friendly message into the UI
			document.getElementById("allcases_data_div").innerHTML =
				'<div class="col-12" style="text-align:center; color:white; font-size: 15px;">No data available in table</div>';

			// Optional: Remove this alert if not needed
			// alert("Error fetching data: " + error);
		})

		.always(function() {
			$('#headerspinner').hide();
		});
}




// Function to initialize search functionality
function initializeSearch() {

	var searchInput = document.querySelector('.search-menu-box');

	searchInput.addEventListener('input', function() {

		var query = searchInput.value.toLowerCase();

		var items = document.querySelectorAll('.item-to-filter');

		items.forEach(function(item) {

			var textContent = item.textContent.toLowerCase();

			if (textContent.includes(query)) {
				// If it does, display the item
				item.style.display = 'block';
			} else {

				item.style.display = 'none';
			}
		});
	});
}
