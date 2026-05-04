$('.group').hide();
$('.snmp-group').hide();
$('.c').hide();
$('.d').hide();
$('.bar').hide();

//show user page
$('#show-admin-page').click(function() {

	var serviceUrl = getBaseURL() + "/admin/show";
	window.location.href = serviceUrl;

});

//show group wise
$('#group-summary').click(function() {
	$('.a').hide();
	$('.group').show();
	

})


//show snmp group
$('#snmp-groups').click(function() {

	$('.b').hide();
	$('.snmp-group').show();

})

//show snmp group
$('#e').click(function() {

	$('.c').show();

})

//show snmp group
$('#f').click(function() {

	$('.d').show();
})

//show snmp group
$('#bar-graph').click(function() {

	$('.donut').hide();
	$('.bar').show();
})

//show snmp group
$('#pie-graph').click(function() {

	$('.donut').show();
	$('.bar').hide();
})



