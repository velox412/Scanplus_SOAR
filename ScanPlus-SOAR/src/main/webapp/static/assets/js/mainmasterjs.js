window.onload = function() {

	var Type = "details";
	var Group = "labels";
	var Criteria = "pattern_version=\"2.1\" limit 30";
	var data = "pattern_type,spec_version,created,pattern_name,domain_name,pattern_version";

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/MainMastercontroller/labelCount";

	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
				data : "Type=" + Type + "&Group=" + Group + "&Criteria="
						+ Criteria + "&data=" + data

			}).done(function(data) {
	//	alert(data);

	});
}