
$(function() {
	
	Procedure_count=1;
	count = 0;
	$('.timepicker12').timepicker({
		use24hours : true,
		showMeridian : false,
		timeFormat : "HH:mm",
		language : 'en',
		weekStart : 1,
		todayBtn : 0,
		autoclose : 1,
		todayHighlight : 1,
		startView : 1,
		minView : 0,
		maxView : 1,
		forceParse : 0
	});

});

window.onload = function() {
	
	
	$("#modulename").multiselect({
		buttonWidth : '99%',
		includeSelectAllOption : true,
		enableFiltering : true,
		 enableHTML: true,
	        templates: {
	
	            filter: '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',
		          
	            filterClearBtn: '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

	        }
	});
	getloginuser();

	
	
}
function getloginuser() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getloginuser";
	$.ajax({
		type : 'GET',
		url : serviceUrl,
		dataType : 'JSON',

	}).done(function(data) {

		var pollingHost = data;
		//console.log("pollingHost data::  " + pollingHost);
		
		var dlistpollingHost = pollingHost.toString().split(",");
		//console.log("Split Data data::  " + dlistpollingHost);
		
		let lenghthofdrop = dlistpollingHost.length;
		//console.log("lenghthofdrop::  " + lenghthofdrop);
		
		var html = '<option selected value="-1">Select</option>';
		for (let x = 0; x < lenghthofdrop; x++) {
			html += '<option value="'
					+ dlistpollingHost[x] + '">'
					+ dlistpollingHost[x] + '</option>';
		}
		document.getElementById("Escalator1").innerHTML = html;
		document.getElementById("Escalator2").innerHTML = html;
		document.getElementById("Escalator3").innerHTML = html;
		


	});
}


