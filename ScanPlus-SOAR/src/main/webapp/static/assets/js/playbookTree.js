$(function() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/Playbooktree";
	
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
	}).done(function(data) {
		//alert(JSON.stringify(data))
		$('#Playbooktree').jstree({
			plugins : [ "types", "contextmenu" ],
			'core' : {
				// "check_callback" : true,
				'data' : data
			},

			"contextmenu" : {
				items : customMenu
			}
		

		}).bind("loaded.jstree", function(event, data) {
			$(this).jstree("open_all");
		});
	});

	function customMenu(node) {
		
	}
});






