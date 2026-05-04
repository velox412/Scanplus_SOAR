// Main application initialization
window.onload = function() {
	console.log('Security Dashboard Initializing...');

	// Initialize theme toggling
	setupThemeToggle();

	// Initialize navigation
	setupNavigation();

	// Initialize dashboard sections
	initDashboard();
	initOsint();
	initCve();
	initTrends();
	initVulnerabilities();

	console.log('Security Dashboard Initialized');
};


function AssignPlaybook() {
	alert("cvedata");
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/Playbook/cvedata";
}
