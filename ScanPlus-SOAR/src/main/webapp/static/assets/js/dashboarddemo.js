var show_Assigned_task = [];

$(function() {

	$('#onclick_change_div').hide();
	$('#onclick_change_div1').hide();

	var session_username = document.getElementById("session_name").innerHTML;
	checkfortask(session_username);

	var m = window.location;
	var base_urlm = m.pathname.split('/')[2] + "/" + m.pathname.split('/')[3];

	if (base_urlm == "geographicaldashboard/geographicaldashboardhome") {

		$('#onclick_change_div').hide();

		var html = '<li class="nav-item w-100">';

		html += '<ul class="navbar-nav me-auto mb-2 mb-lg-0" style="margin-left: 35.7%;">';
		html += '<div id="all_event_div">';
		// html += '<li class="nav-item"><a class="glow nav-link"
		// style="font-size: 15px; color: #3eadf7; cursor:pointer;"
		// onclick="All_Event_fun();">All Event</a></li>';
		html += '<li class="nav-item"><a class="glow nav-link" style="font-size: 15px; color: #3eadf7; cursor:pointer;" onclick="parse_Event_fun();">Syslog</a></li>';
		html += '</div>';
		html += '<li>/</li>';

		// html += '<li class="nav-item"><a class="nav-link" style="font-size:
		// 12px; cursor:pointer;" onclick="Filter_fun();">Filter</a>';
		html += '<li class="nav-item"><a class="nav-link" style="font-size: 12px; cursor:pointer;" onclick="All_event_fun();">All Events</a>';
		html += '</li>';
		html += '<li>/</li>';
		// html += '<li class="nav-item"><a class="nav-link" style="font-size:
		// 12px; cursor:pointer;" onclick="DashboardML();">Analytics</a>';
		html += '<li class="nav-item"><a class="nav-link" style="font-size:12px; cursor:pointer;" onclick="Filter_fun();">Filter</a>';
		html += '</li>';

		html += '</ul>';
		html += '</li>';

		document.getElementById("onclick_change_div1").innerHTML = html;
		$('#onclick_change_div1').show();
	}
	if (base_urlm == "admin/customFilterDashboard") {

		$('#onclick_change_div').hide();

		var html = '<li class="nav-item w-100">';

		html += '<ul class="navbar-nav me-auto mb-2 mb-lg-0" style="margin-left: 35.7%;">';
		html += '<div id="all_event_div">';
		// html += '<li class="nav-item"><a class="glow nav-link"
		// style="font-size: 15px; color: #3eadf7; cursor:pointer;"
		// onclick="All_Event_fun();">All Event</a></li>';
		html += '<li class="nav-item"><a class="nav-link" style="font-size: 12px;cursor:pointer;" onclick="parse_Event_fun();">Syslog</a></li>';
		html += '</div>';
		html += '<li>/</li>';

		// html += '<li class="nav-item"><a class="nav-link" style="font-size:
		// 12px; cursor:pointer;" onclick="Filter_fun();">Filter</a>';
		html += '<li class="nav-item"><a class="nav-link" style="font-size: 12px; cursor:pointer;" onclick="All_event_fun();">All Events</a>';
		html += '</li>';
		html += '<li>/</li>';
		// html += '<li class="nav-item"><a class="nav-link" style="font-size:
		// 12px; cursor:pointer;" onclick="DashboardML();">Analytics</a>';
		html += '<li class="nav-item"><a class="glow nav-link" style="font-size: 15px;color: #3eadf7;  cursor:pointer;" onclick="Filter_fun();">Filter</a>';
		html += '</li>';

		html += '</ul>';
		html += '</li>';

		document.getElementById("onclick_change_div1").innerHTML = html;
		$('#onclick_change_div1').show();
	}
	if (base_urlm == "admin/all_eventDashboard") {

		$('#onclick_change_div').hide();

		var html = '<li class="nav-item w-100">';

		html += '<ul class="navbar-nav me-auto mb-2 mb-lg-0" style="margin-left: 35.7%;">';
		html += '<div id="all_event_div">';
		// html += '<li class="nav-item"><a class="glow nav-link"
		// style="font-size: 15px; color: #3eadf7; cursor:pointer;"
		// onclick="All_Event_fun();">All Event</a></li>';
		html += '<li class="nav-item"><a class="nav-link" style="font-size: 12px;cursor:pointer;" onclick="parse_Event_fun();">Syslog</a></li>';
		html += '</div>';
		html += '<li>/</li>';

		// html += '<li class="nav-item"><a class="nav-link" style="font-size:
		// 12px; cursor:pointer;" onclick="Filter_fun();">Filter</a>';
		html += '<li class="nav-item"><a class="glow nav-link" style="font-size: 15px;color: #3eadf7;cursor:pointer;" onclick="All_event_fun();">All Events</a>';
		html += '</li>';
		html += '<li>/</li>';
		// html += '<li class="nav-item"><a class="nav-link" style="font-size:
		// 12px; cursor:pointer;" onclick="DashboardML();">Analytics</a>';
		html += '<li class="nav-item"><a class="nav-link" style="font-size:12px; cursor:pointer;" onclick="Filter_fun();">Filter</a>';
	    html += '</li>';

		html += '</ul>';
		html += '</li>';

		document.getElementById("onclick_change_div1").innerHTML = html;
		$('#onclick_change_div1').show();
	}
	if (base_urlm == "dashboard/DashboardML") {

		var html = '<li class="nav-item w-100">';

		html += '<ul class="navbar-nav me-auto mb-2 mb-lg-0" style="margin-left: 35.7%;">';
		html += '<div id="all_event_div1">';
		html += '<li class="nav-item"><a class="nav-link" style="font-size: 12px; cursor:pointer;" onclick="All_Event_fun(); cursor:pointer;">All Event</a></li>';
		html += '</div>';
		html += '<li>/</li>';
		html += '<div id="filter_div">';
		html += '<li class="nav-item"><a class="nav-link" style="font-size: 12px; cursor:pointer;" onclick="Filter_fun();">Filter</a>';
		html += '</li>';
		html += '</div>';
		html += '<li>/</li>';
		html += '<li class="nav-item"><a class="glow nav-link" style="font-size: 15px; color: #3eadf7; cursor:pointer;" onclick="DashboardML();">Analytics</a>';
		html += '</li>';
		html += '</ul>';
		html += '</li>';

		document.getElementById("onclick_change_div1").innerHTML = html;
		$('#onclick_change_div1').show();
	}

	if (base_urlm == "devicetypedashboard/devicetypedashboardhome") {
		$('#onclick_change_div').show();

		var html = '<li class="nav-item w-100">';

		html += '<ul class="navbar-nav me-auto mb-2 mb-lg-0" style="margin-left: 35.7%;">';
		html += '<div id="all_event_div">';
		html += '<li class="nav-item"><a class="glow nav-link" style="font-size: 15px; color: #3eadf7; cursor:pointer;" onclick="Host_fun(); cursor:pointer;">Host</a></li>';
		html += '</div>';
		/*
		 * html += '<li>/</li>'; html += '<div id="filter_div">'; html += '<li class="nav-item"><a
		 * class="nav-link" style="font-size: 12px; cursor:pointer;"
		 * onclick="ScanPlusSiem();">ScanPlusSiem</a>'; html += '</li>'; html += '</div>';
		 */
		html += '</ul>';
		html += '</li>';

		document.getElementById("onclick_change_div").innerHTML = html;

	}

	if (base_urlm == "devicetypedashboard/Host") {
		$('#onclick_change_div').show();

		var html = '<li class="nav-item w-100">';

		html += '<ul class="navbar-nav me-auto mb-2 mb-lg-0" style="margin-left: 35.7%;">';
		html += '<div id="all_event_div">';
		html += '<li class="nav-item"><a class="nav-link" style="font-size: 12px; cursor:pointer;" onclick="Host_fun(); cursor:pointer;">Host</a></li>';
		html += '</div>';
		/*
		 * html += '<li>/</li>'; html += '<div id="filter_div">'; html += '<li class="nav-item"><a
		 * class="glow nav-link" style="font-size: 15px; color: #3eadf7;
		 * cursor:pointer;" onclick="ScanPlusSiem();">ScanPlusSiem</a>'; html += '</li>';
		 * html += '</div>';
		 */
		html += '</ul>';
		html += '</li>';

		document.getElementById("onclick_change_div").innerHTML = html;

	}

	if (base_urlm == "dashboard/UnparsedMessages") {
		$('#onclick_change_div').show();

		var html = '<li class="nav-item w-100">';

		html += '<ul class="navbar-nav me-auto mb-2 mb-lg-0" style="margin-left: 35.7%;">';
		html += '<div id="all_event_div">';
		html += '<li class="nav-item"><a class="glow nav-link" style="font-size: 15px; color: #3eadf7; cursor:pointer;" onclick="UnPar_mess(); cursor:pointer;">Unparsed Message</a></li>';
		html += '</div>';
		html += '<li>/</li>';

		html += '</ul>';
		html += '</li>';

		document.getElementById("onclick_change_div").innerHTML = html;

	}

	var a = document.getElementById("session_name").innerHTML;
	//console.log("usernammmeee  :::  " + a);

	if (a == "null") {

		window.location.href = "/SecureIT-SIEM/login";
	}

	if (base_urlm == "login/UserHome") {

		$('#onclick_change_div').show();

		var html = '<li class="nav-item"><a class="glow nav-link" style="font-size: 14px; color: #3eadf7; cursor:pointer;" onclick="Dashboard_fun();">Dashboard</a></li>';

		document.getElementById("dashboard_div").innerHTML = html;

	}

	//console.log("urllll for alert  :: " + base_urlm);

	if (base_urlm == "dashboard/eventlisting_ip") {

		$('#onclick_change_div').hide();

	}

	if (base_urlm == "dashboard/geoipmappingdashboardhome") {

		$('#onclick_change_div').show();

		var html = '<li class="nav-item"><a class="glow nav-link" style="font-size: 14px; color: #3eadf7; cursor:pointer;" onclick="Geographical_fun();">Geographical</a></li>';

		document.getElementById("Geographical_div").innerHTML = html;

	}
	if (base_urlm == "dashboard/MITREDashboard") {
		$('#onclick_change_div').show();

		var html = '<li class="nav-item"><a class="glow nav-link" style="font-size: 14px; color: #3eadf7; cursor:pointer;" onclick="Mitre_fun();">MITRE</a></li>';

		document.getElementById("Mitre_div").innerHTML = html;

	}
	if (base_urlm == "devicetypedashboard/devicetypedashboardhome") {

		$('#onclick_change_div').show();

		var html = '<li class="nav-item"><a class="glow nav-link" style="font-size: 14px; color: #3eadf7; cursor:pointer;" onclick="Host_fun();">Host</a></li>';

		document.getElementById("Host_div").innerHTML = html;

	}
	if (base_urlm == "healthdashboard/healthdashboardhome") {

		$('#onclick_change_div').show();

		var html = '<li class="nav-item"><a class="glow nav-link" style="font-size: 14px; color: #3eadf7; cursor:pointer;" onclick="Health_fun();">Health</a></li>';

		document.getElementById("Health_div").innerHTML = html;

	}
	if (base_urlm == "dashboard/SecurityDashboard") {

		$('#onclick_change_div').show();

		var html = '<li class="nav-item"><a class="glow nav-link" style="font-size: 14px; color: #3eadf7; cursor:pointer;" onclick="Security_fun();">Security</a></li>';

		document.getElementById("Security_div").innerHTML = html;

	}

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/allDevices";
	$.ajax({
		url : serviceUrl,
		type : 'post',
		dataType : 'json',
	}).done(function(data) {
		var name = new Array();
		for (i = 0; i < data.length; i++) {
			name[i] = data[i]['ip']
		}
		var countries = name;
		$("#ip_addresshidden").val(countries);
		autocomplete(document.getElementById("deviceIP"), countries);
		// $.each(name, function(i, item) {
		// // alert(item)
		// $("#deviceIP").append($("<option>").attr('value', item).text(item));
		// });

	});
});

function autocomplete(inp, arr) {
	var currentFocus;
	inp
			.addEventListener(
					"input",
					function(e) {

						var a, b, i, val = this.value;

						closeAllLists();
						if (!val) {
							// alert('else');
							return false;

						}

						a = document.createElement("DIV");
						a.setAttribute("id", this.id + "autocomplete-list");
						a.setAttribute("class", "autocomplete-items");
						this.parentNode.appendChild(a);
						// alert(arr.length)
						if (arr.includes($('#deviceIP').val()) === false) {
							currentFocus = 1;
						}
						for (i = 0; i < arr.length; i++) {
							// alert(arr[i])
							// alert(arr[i].includes(inp))
							//console.log($('#deviceIP').val())
						//	console.log(arr)

							if (arr[i].substr(0, val.length).toUpperCase() == val
									.toUpperCase()) {
								currentFocus = -1;
								b = document.createElement("DIV");
								b.innerHTML = "<strong>"
										+ arr[i].substr(0, val.length)
										+ "</strong>";
								b.innerHTML += arr[i].substr(val.length);
								b.innerHTML += "<input type='hidden' value='"
										+ arr[i] + "'>";
								b
										.addEventListener(
												"click",
												function(e) {
													inp.value = this
															.getElementsByTagName("input")[0].value;

													closeAllLists();
												});
								a.appendChild(b);
							}
							// }
							// else{
							// //alert('ok')
							// // b = document.createElement("DIV");
							// // b.innerHTML = "<strong> No Data
							// Found</strong>";
							//								
							// inp.value = "No Data Found";
							//											
							//								
							// }

						}
						// alert(currentFocus)
						// /alert(arr.includes($('#deviceIP').val())===false)
						if (currentFocus === 1) {
							b = document.createElement("DIV");
							b.innerHTML = "<strong> No Data Found</strong>";

							a.appendChild(b);
						}

					});
	inp.addEventListener("keydown", function(e) {
		var x = document.getElementById(this.id + "autocomplete-list");

		if (x)
			x = x.getElementsByTagName("div");
		if (e.keyCode == 40) {
			currentFocus++;
			addActive(x);
		} else if (e.keyCode == 38) { // up
			currentFocus--;
			addActive(x);
		} else if (e.keyCode == 13) {
			e.preventDefault();
			if (currentFocus > -1) {

				if (x)
					x[currentFocus].click();
			}
		}
	});
	function addActive(x) {
		if (!x)

			return false;

		removeActive(x);
		if (currentFocus >= x.length)
			currentFocus = 0;
		if (currentFocus < 0)
			currentFocus = (x.length - 1);
		x[currentFocus].classList.add("autocomplete-active");

	}
	function removeActive(x) {

		for (var i = 0; i < x.length; i++) {
			x[i].classList.remove("autocomplete-active");
			// $("#results").html("No Entries Found");
		}

	}
	function closeAllLists(elmnt) {
		var x = document.getElementsByClassName("autocomplete-items");

		for (var i = 0; i < x.length; i++) {
			if (elmnt != x[i] && elmnt != inp) {
				x[i].parentNode.removeChild(x[i]);

			}

		}

	}
	document.addEventListener("click", function(e) {

		closeAllLists(e.target);

	});

}

function searchIP() {
	// alert('ok')
	// var ip = '134.201.250.155'
	// var access_key = '4e3403a332c80a81967789ec9ce181c0';
	//
	// // get the API result via jQuery.ajax
	// $.ajax({
	// url: 'https://api.ipstack.com/' + ip + '?access_key=' + access_key,
	// dataType: 'jsonp',
	// success: function(json) {
	// alert(JSON.stringify(json))
	//
	// // output the "capital" object inside "location"
	// alert(json.location.capital);
	//	        
	// }
	// });
	// var el=$("#myBrowser")[0]; // used [0] is to get HTML DOM not jquery
	// Object

	// var ipVal = document.querySelector('#myBrowser').value;
	// alert(ipVal)
	var ipVal = $('#deviceIP').val();

	var ip = $('#ip_addresshidden').val();
	// alert(ip)

	// var string = "0,1";
	var array = ip.split(",");

	var n = array.includes(ipVal);
	// alert(n);

	// if( n===false)
	// {

	// $('#deviceIP').attr('placeholder','Some New Text 1');
	// $('#deviceIP').val("No Data Found");

	// }

	if (ipVal.trim() != '' && n === true) {
		// alert('ok')
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		window.location.href = base_url + "/dashboard/home_ipwise/" + ipVal;

	}

}
// $("#myBrowser").change(function(){
// var el=$("#myBrowser")[0]; //used [0] is to get HTML DOM not jquery Object
// // var dl=$("#AllColors")[0];
// if(el.value.trim() != ''){
// // var opSelected = dl.querySelector(`[value="${el.value}"]`);
// alert(el.value);
// }
// });
function Mitre_fun() {

	window.location.href = "/SecureIT-SIEM/dashboard/MITREDashboard";

}
function ScanPlusSiem() {

	window.location.href = "/SecureIT-SIEM/devicetypedashboard/Host";

}
function Dashboard_fun() {

	window.location.href = "/SecureIT-SIEM/login/UserHome";
}

function Alert_fun() {

	window.location.href = "/SecureIT-SIEM/dashboard/eventlisting_ip/all";
}

function Host_fun() {

	window.location.href = "/SecureIT-SIEM/geographicaldashboard/geographicaldashboardhome";

}

function DashboardML() {

	window.location.href = "/SecureIT-SIEM/dashboard/DashboardML";

}
function Geographical_fun() {

	window.location.href = "/SecureIT-SIEM/dashboard/geoipmappingdashboardhome";
}

function Host_fun() {

	window.location.href = "/SecureIT-SIEM/devicetypedashboard/devicetypedashboardhome";
}

function Health_fun() {

	window.location.href = "/SecureIT-SIEM/healthdashboard/healthdashboardhome";
}
function All_event_fun() {

	window.location.href = "/SecureIT-SIEM/admin/all_eventDashboard";

}
function parse_Event_fun() {

	window.location.href = "/SecureIT-SIEM/geographicaldashboard/geographicaldashboardhome";
}

function Filter_fun() {

	window.location.href = "/SecureIT-SIEM/admin/customFilterDashboard";
}

function Filter_PieChart() {

	window.location.href = "/SecureIT-SIEM/admin/FilterPieChart";

}

function UnPar_mess() {

	window.location.href = "/SecureIT-SIEM/dashboard/UnparsedMessages";

}
function Security_fun() {

	window.location.href = "/SecureIT-SIEM/dashboard/SecurityDashboard";

}

/*
 * function event_click() {
 * 
 * var html = '<li class="nav-item w-100">';
 * 
 * html += '<ul class="navbar-nav me-auto mb-2 mb-lg-0" style="margin-left: 3.7%;">';
 * html += '<div id="Health_div">'; html += '<li class="nav-item"><a
 * class="nav-link" style="font-size: 12px;" onclick="Dashboard_fun();">All
 * Event</a></li>'; html += '</div>'; html += '<li>/</li>'; html += '<div
 * id="Host_div">'; html += '<li class="nav-item"><a class="nav-link"
 * style="font-size: 12px;" onclick="Dashboard_fun();">Filter</a>'; html += '</li>';
 * html += '</div>'; html += '</ul>'; html += '</li>';
 * 
 * document.getElementById("onclick_change_div").innerHTML = html; }
 * 
 * function dashboard_click() {
 * 
 * var html = '<li class="nav-item w-100">';
 * 
 * html += '<ul class="navbar-nav me-auto mb-2 mb-lg-0" style="margin-left: 3.7%;">';
 * 
 * html += '<div id="dashboard_div">'; html += '<li class="nav-item"><a
 * class="nav-link" style="font-size: 12px;"
 * onclick="Dashboard_fun();">Dashboard</a></li>'; html += '</div>'; html += '<li>/</li>';
 * html += '<div id="Health_div">'; html += '<li class="nav-item"><a
 * class="nav-link" style="font-size: 12px;" onclick="Dashboard_fun();">Health</a></li>';
 * html += '</div>'; html += '<li>/</li>'; html += '<div id="Host_div">';
 * html += '<li class="nav-item"><a class="nav-link" style="font-size: 12px;"
 * onclick="Host_fun();">Host</a>'; html += '</li>'; html += '</div>'; html += '<li>/</li>';
 * html += '<div id="Geographical_div">'; html += '<li class="nav-item"><a
 * class="nav-link" style="font-size: 12px;"
 * onclick="Geographical_fun();">Geographical</a></li>'; html += '</div>';
 * html += '</ul>'; html += '</li>';
 * 
 * document.getElementById("onclick_change_div").innerHTML = html; }
 */

function checkfortask(session_username) {

	//console.log("useeeeeeeeeeerrrrrrrrrr name    ::::  " + session_username);

	var rule = rule;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/checkfortask";

	$
			.ajax({
				type : 'GET',
				url : serviceUrl,
				dataType : 'JSON',
				data : "session_username=" + session_username,
			})
			.done(
					function(data) {

						if (data[0] === "error") {

						} else {

							show_Assigned_task.push(data);

							var html = "<a class='nav-link count-indicator dropdown-toggle' onclick='showtask()'>";
							html += '<i class="mdi mdi-comment-processing"></i> <span class="count bg-danger" style="color: white; font-weight: 900;"></span>';
							html += '</a>';
							document.getElementById("showtask_list_div").innerHTML = html;
						}

					});

}

function showtask() {

//	console.log("data data data  ::  " + JSON.stringify(show_Assigned_task));

	var finalhtml1 = "";

	let length = show_Assigned_task[0].length;
	//console.log("array lenghth  ::  " + length);
	for (let i = 0; i < length; i++) {

		let j = i + 1;

		var Assigned_to = show_Assigned_task[0][i].Assigned_to;
		var Task_Detail = show_Assigned_task[0][i].Task_Detail;
		var Task_name = show_Assigned_task[0][i].Task_name;
		var Problem_name = show_Assigned_task[0][i].Problem_name;
		var Assigned_by = show_Assigned_task[0][i].Assigned_by;
		var Time = show_Assigned_task[0][i].Time;
		var Assigned_to_Time = show_Assigned_task[0][i].Assigned_to_Time;

		var html = '<div class="row">';
		html += '<span style="font-size: 15px;">Your task number ' + j
				+ ' is  <b>' + Task_name + '</b></span>'
		html += '</div>';
		html += '<div class="row">';
		html += '<span style="font-size: 15px;">Problem name is  <b>'
				+ Problem_name + '</b></span>'
		html += '</div>';
		html += '<div class="row">';
		html += '<span style="font-size: 15px;">Task detail is  <b>'
				+ Task_Detail + '</b></span>'
		html += '</div>';
		html += '<div class="row">';
		html += '<span style="font-size: 15px;">Task is assigned by <b>'
				+ Assigned_by + '</b>  user </span>'
		html += '</div>';
		html += '<div class="row">';
		html += '<span style="font-size: 15px;">Task Should be done is <b>'
				+ Assigned_to_Time + '</b></span>'
		html += '</div>';
		html += '<div class="row">';
		html += '<span style="font-size: 15px;">Task assigned on  <b>' + Time
				+ '</b></span>'
		html += '</div><br><br>';

		finalhtml1 += html;

	}

	document.getElementById("taskassigned_div").innerHTML = finalhtml1;

	$("#taskassigned").modal("show");
}

$(".panel-heading").parent('.panel').onclick(function() {
	$(this).children('.collapse').collapse('show');
}, function() {
	$(this).children('.collapse').collapse('hide');
});
