$(document).ready(function () {

   /* var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/dashboard/getSystemHealth";

    $.ajax({
        type: "POST",
        url: serviceUrl,
        dataType: "json"
    })
    .done(function (data) {

        // Full data debug
       // console.log("DATA RECEIVED: ", data);

        // FIXED: correct indexing
        var row = data[0].rows[0];

       // console.log("ROW >>> ", row);

        $("#systemStatus").text(row.system_status);
        $("#systemUptime").text(row.uptime);
        $("#internetStatus").text(row.internet_status);

        // Parse warnings JSON
        let warnArray = JSON.parse(row.warnings);

     // If empty → show 0
     if (!warnArray || warnArray.length === 0) {
         $("#warnings").text("0");
     } else {
         $("#warnings").html(warnArray.join("<br>"));
     }


     // Parse warnings JSON

        // 🔥 POPUP if DOWN and warnings exist
        if (row.system_status === "DOWN" && warnArray.length > 0) {

            let msg =
                "System Status: " + row.system_status + "<br>" +
                "Warnings:<br>" + warnArray.join("<br>");

            showWarningToast("⚠ " + msg);
        }


    })
    .fail(function () {
        console.log("Failed to fetch system health");
    });*/
	
	loadSystemHealthLive();
	//setInterval(loadSystemHealthLive, 5000);
    graphofdisk();
    fetchLiveCpuRam();
    loadDefenderFirewall();
    //setInterval(loadDefenderFirewall, 5000);

    loadOSInfo();
    loadSystemIP();
    //refreshSystemHealth();
});

//🔥 Run every 5 seconds in ONE interval
setInterval(function () {
    loadSystemHealthLive();
    graphofdisk();
    fetchLiveCpuRam();
    loadDefenderFirewall();
    loadOSInfo();
}, 5000);


function graphofdisk() {

    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

    $.ajax({
        type: "POST",
        url: base_url + "/dashboard/getSystemHealthdisk",
        dataType: "json"
    })
    .done(function (data) {

        var row = data[0].rows[0];

        let drives = extractDisks(row.disk_usage);

        $("#driveList").empty();

        let totalOverall = 0, totalFree = 0, totalUsed = 0;

        // RIGHT SIDE — Drive Bars
        for (let drive in drives) {
            let d = drives[drive];

            $("#driveList").append(renderDriveRow(drive, d));

            totalOverall += d.totalGB;
            totalFree += d.freeGB;
            totalUsed += d.usedGB;
        }

        // LEFT SIDE — Donut
        drawOverallDonut(totalOverall, totalFree, totalUsed);
    });
}

setInterval(fetchLiveCpuRam, 2000); // Every 2 seconds

function fetchLiveCpuRam() {

    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

    $.ajax({
        type: "POST",
        url: base_url + "/dashboard/getLiveCpuRam",
        dataType: "json"
    })
    .done(function(res) {

        let currentTime = new Date().toLocaleTimeString();

        // CPU Chart
        cpuChart.xAxis[0].categories.push(currentTime);
        cpuChart.series[0].addPoint(res.cpu, true, cpuChart.series[0].data.length >= 20);

        // RAM Chart
        memoryChart.xAxis[0].categories.push(currentTime);
        memoryChart.series[0].addPoint(res.ram, true, memoryChart.series[0].data.length >= 20);
    });
}


/*function graphofdisk() {
// alert("hello");
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/dashboard/getSystemHealthdisk";

    $.ajax({
        type: "POST",
        url: serviceUrl,
        dataType: "json"
    })
    .done(function (data) {
    	// alert(JSON.stringify(data));
        var row = data[0].rows[0];

        // CPU & RAM
        drawGauge("cpuChart", row.cpu_usage, "CPU");
        drawGauge("memoryChart", row.ram_usage, "RAM");

        // Parse disk text (C, D, E drives)
        let diskText = row.disk_usage;
        let drives = extractDisks(diskText);

        // Clear disk container
        $("#diskContainer").empty();

        // Loop drives (C:, D:, E:, …)
        for (let drive in drives) {

            let percent = drives[drive];

            let driveHtml = `
                <div class="col-6 col-md-4 mb-3">
                    <div style="text-align:center;">
                        <span class="health-title">${drive}: Drive</span>
                        <div id="disk_${drive}" style="height:120px;"></div>
                    </div>
                </div>
            `;

            $("#diskContainer").append(driveHtml);

            // Draw small gauge for each drive
            drawGauge("disk_" + drive, percent, drive + " Drive");
        }

    })
    .fail(function () {
        console.log("Failed to fetch disk data");
    });
}
*/

// Extract disk usage % from DB text
function extractDisks(str) {

    let result = {};
    let parts = str.split(";");

    parts.forEach(p => {
        if (p.trim() === "") return;

        let drive = p.split(" Total=")[0].trim();
        let total = parseInt(p.match(/Total=(\d+)GB/)[1]);
        let free  = parseInt(p.match(/Free=(\d+)GB/)[1]);
        let used  = total - free;

        result[drive] = {
            totalGB: total,
            freeGB: free,
            usedGB: used,
            percent: Math.round((used / total) * 100),
            fileSystem: (total === 0 ? "CDFS" : "NTFS")   // BASIC LOGIC – adjust if needed
        };
    });

    return result;
}

function renderDriveRow(drive, d) {

    return `
        <div style="margin-bottom:18px;">

            <div style="font-size:15px; color:white;">
                <strong>${drive.replace("\\", "")}</strong>  
                &nbsp;&nbsp; File System: ${d.fileSystem}
            </div>

            <!-- BAR -->
            <div style="width:100%; height:20px; background:#ddd; border-radius:4px;">
                <div style="
                    width:${d.percent}%;
                    height:100%;
                    background:${drive.includes('C') ? '#e6a34a' : '#66d1c2'};
                    border-radius:4px;">
                </div>
            </div>

            <div style="margin-top:4px; font-size:13px; color:white;">
                ${d.freeGB} GB free of ${d.totalGB} GB
            </div>

        </div>
    `;
}

function drawOverallDonut(total, free, used) {

    Highcharts.chart('overallDiskDonut', {
        chart: { type: 'pie', backgroundColor:'transparent' },
        title: { text: '' },
        credits: { enabled: false },

        plotOptions: {
            pie: { innerSize: '70%', dataLabels: { enabled: false } }
        },

        series: [{
            data: [
                { name: 'Used', y: used, color:'#4A79A5' },
                { name: 'Free', y: free, color:'#8BC34A' }
            ]
        }],

        subtitle: {
            text: total + " GB<br>Total Space",
            verticalAlign: 'middle',
            useHTML: true,
            style: { color:'white', fontSize:'18px', fontWeight:'bold' }
        }
    });
}


//disk
function drawDiskDonut(container, usedGB, freeGB, totalGB, driveName) {

    Highcharts.chart(container, {
        chart: {
            type: 'pie',
            backgroundColor: 'transparent',
            height: 220
        },

        title: { text: '' },
        credits: { enabled: false },

        tooltip: {
            pointFormat: '{point.name}: <b>{point.y} GB</b>'
        },

        plotOptions: {
            pie: {
                innerSize: '70%',
                borderWidth: 0,
                dataLabels: { enabled: false },
                showInLegend: true
            }
        },

        series: [{
            name: driveName,
            data: [
                { name: 'Usage', y: usedGB, color: '#4A79A5' },  // Blue
                { name: 'Free',  y: freeGB, color: '#8BC34A' }  // Green
            ]
        }],

        subtitle: {
            text: totalGB + " GB<br>Total Space",
            verticalAlign: 'middle',
            useHTML: true,
            style: {
                fontSize: '16px',
                color: '#ffffff',
                fontWeight: 'bold'
            }
        },

        legend: {
            enabled: true,
            layout: 'horizontal',
            align: 'center',
            verticalAlign: 'bottom',
            itemStyle: {
                fontSize: "13px",
                color: "#ffffff"   // ❗ FIX HERE
            },
            itemHoverStyle: {
                color: "#cccccc"
            },
            labelFormatter: function () {
                return this.name + ": " + this.y + " GB";
            }
        }
    });
}


function loadDefenderFirewall() {
	//alert("firewall");
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/dashboard/getDefenderFirewallStatus";

    $.ajax({
        type: "POST",
        url: serviceUrl,
        dataType: "json"
    })
    .done(function (data) {
    	//alert(JSON.stringify(data));
        var row = data[0].rows[0];

        // ----------------------------
        // Windows Defender (LEFT CARD)
        // ----------------------------
        $("#defenderStatus").html(
            `<span class="text-${row.defender_status === 'ENABLED' ? 'success' : 'danger'}">
                ${row.defender_status}
             </span>`
        );

        // INLINE FIREWALL STATUS INSIDE DEFENDER CARD
        $("#firewallInlineStatus").html(
        	    `<span style="color:#e97531;"><b>Firewall Service:</b></span>
        	     <span class="text-${row.firewall_service_status === 'Running' ? 'success' : 'danger'}">
        	         ${row.firewall_service_status}
        	     </span>`
        	);

        // ---------------------------------
        // DETAILED FIREWALL CARD (THIRD BOX)
        // ---------------------------------
        let fwHtml = `
            <span style="color:#e97531;"><b>Domain:</b></span> 
                <strong>${row.firewall_domain}</strong><br>

            <span style="color:#e97531;"><b>Private:</b></span> 
                <strong>${row.firewall_private}</strong><br>

            <span style="color:#e97531;"><b>Public:</b></span> 
                <strong>${row.firewall_public}</strong><br>

            <span style="font-size:16px; color:#e97531;"><b>Overall:</b></span>
                <strong class="text-${row.firewall_overall === 'ENABLED' ? 'success' : 'danger'}">
                    ${row.firewall_overall}
                </strong>
        `;

        $("#firewallStatus").html(fwHtml);

    })
    .fail(function () {
        console.log("Failed to load Defender/Firewall status");
    });
}



/*function loadDefenderFirewall() {

    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/dashboard/getDefenderFirewallStatus";

    $.ajax({
        type: "POST",
        url: serviceUrl,
        dataType: "json"
    })
    .done(function (data) {

        var row = data[0].rows[0];

        // Windows Defender
        $("#defenderStatus").html(
            `<span class="text-${row.defender_status === 'ENABLED' ? 'success' : 'danger'}">
                ${row.defender_status}
             </span>`
        );

        // Firewall
        let fwHtml = `
            <span style="color:#e97531;"><b>Domain:</b></span> 
                <strong>${row.firewall_domain}</strong><br>

            <span style="color:#e97531;"><b>Private:</b></span> 
                <strong>${row.firewall_private}</strong><br>

            <span style="color:#e97531;"><b>Public:</b></span> 
                <strong>${row.firewall_public}</strong><br>

            <span style="font-size:16px; color:#e97531;"><b>Overall:</b></span>
                <strong class="text-${row.firewall_overall === 'ENABLED' ? 'success' : 'danger'}">
                    ${row.firewall_overall}
                </strong>
        `;

        $("#firewallStatus").html(fwHtml);

    })
    .fail(function () {
        console.log("Failed to load Defender/Firewall status");
    });
}
*/
function loadOSInfo() {
	//alert("os info");
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/dashboard/getOSInfo";

    $.ajax({
        type: "POST",
        url: serviceUrl,
        dataType: "json"
    })
    .done(function (data) {

        var row = data[0].rows[0];
        let html = `
            <span style="font-size:16px;">
                <b style="color:#e97531;">Name:</b> ${row.os_name}
            </span><br>

            <span style="font-size:17px;">
                <b style="color:#e97531;">Version:</b> ${row.os_version}
            </span><br>

            <span style="font-size:17px;">
                <b style="color:#e97531;">Architecture:</b> ${row.os_arch}
            </span>
        `;


        $("#osInfo").html(html);

    })
    .fail(function () {
        console.log("Failed to load OS info");
    });
}

function loadSystemIP() {

    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/dashboard/getSystemIP";

    $.ajax({
        type: "POST",
        url: serviceUrl,
        dataType: "text"
    })
    .done(function (ip) {
    	//alert(JSON.stringify(ip));
    	 $("#systemIp").text(ip);
    })
    .fail(function () {
        $("#systemIp").text("Unknown");
    });
}

function refreshSystemHealth() {
// alert("refresh");
    var l = window.location;
    var base = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

    $.ajax({
        type: "POST",
        url: base + "/dashboard/refreshSystemHealth",
        success: function (res) {
        	// alert(JSON.stringify(res));
            if (res.trim() === "success") {
               // alert("System health updated successfully!");
                loadAllSystemHealth(); // reload all UI sections
            } else {
                alert("Failed to refresh system health");
            }
        },
        error: function () {
            alert("Error occurred while refreshing!");
        }
    });
}

function showWarningToast(message) {
    var toast = $("#systemWarningToast");

    toast.html(message);   // ✅ Allows HTML formatting
    toast.fadeIn();

    setTimeout(function () {
        toast.fadeOut();
    }, 5000);
}

function loadSystemHealthLive() {

    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/dashboard/getSystemHealth";

    $.ajax({
        type: "POST",
        url: serviceUrl,
        dataType: "json"
    })
    .done(function (data) {

        var row = data[0].rows[0];

        $("#systemStatus").text(row.system_status);
        $("#systemUptime").text(row.uptime);
        $("#internetStatus").text(row.internet_status);

        let warnArray = JSON.parse(row.warnings);

        // ⭐ UPDATE WARNING CARD (THIS WAS MISSING!)
        if (warnArray.length === 0) {
            $("#warnings").text("0");
        } else {
            $("#warnings").html(warnArray.join("<br>"));
        }

        // ⭐ THE TOAST
        if (row.system_status === "DOWN" || warnArray.length > 0) {
            let msg =
                "System Status: " + row.system_status + "<br>" +
                "Warnings:<br>" + warnArray.join("<br>");

            showWarningToast("⚠ " + msg);
        }

    });
}

