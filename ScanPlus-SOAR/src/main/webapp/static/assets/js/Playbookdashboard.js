$(function(){
	
	var m = window.location;
	var base_urlm = m.pathname.split('/')[2] + "/" + m.pathname.split('/')[3];
	
	if (base_urlm == "Playbook/CreatePlaybook") {

		var html = '<li class="nav-item"><a class="glow nav-link" style="font-size: 14px; color: #3eadf7; cursor:pointer;" onclick="Administration_fun();">Administration</a></li>';

		document.getElementById("Administration_div").innerHTML = html;

	}
	
	if (base_urlm == "Playbook/create") {

		var html = '<li class="nav-item"><a class="glow nav-link" style="font-size: 14px; color: #3eadf7; cursor:pointer;" onclick="Playbook_fun();">Playbook</a></li>';

		document.getElementById("Playbook_div").innerHTML = html;

	}
	
	if (base_urlm == "dashboard/eventlisting_ip") {

		var html = '<li class="nav-item"><a class="glow nav-link" style="font-size: 14px; color: #3eadf7; cursor:pointer;" onclick="CreatePlaybook_fun();">Create Playbook</a></li>';

		document.getElementById("CreatePlaybook_div").innerHTML = html;

	}
	
	
});




function Administration_fun() {

	window.location.href = "/SecureIT-SIEM/Playbook/CreatePlaybook";
}

function Playbook_fun() {

	window.location.href = "/Playbook/create";
}

function CreatePlaybook_fun() {

	window.location.href = "/SecureIT-SIEM/login/UserHome";
}