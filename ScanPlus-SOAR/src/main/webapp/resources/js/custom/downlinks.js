window.onload = function() {
	$(".wrapper").hide();
	$(".loader-wrapper").show();
	
	setTimeout(function(){ $('.loader-wrapper').fadeOut() }, 3000);
	$(".wrapper").show();
	var serviceUrl = getBaseURL() + "/admin/down/link";

	$.ajax({

		url : serviceUrl,
		type : 'POST',
		dataType : 'json'

	}).done(function(data) {

		//$('.loader-wrapper').hide();
		

		var myBooks = data;

		var tr;

		var html = "";
		// "<table id='example' class='table-striped table-bordered table-hover'
		// cellspacing='0' width='100%' >";
		// html+="<thead><tr>";
		// html+="<td>ID</td><td>FNAME</td><td>LNAME</td><td>MOBILE</td><td>ENAIL</td>";
		// html+="</tr></thead>";

		html += "<tbody>";
		for (var i = 0; i < myBooks.length; i++) {
			
			html += "<tr>"
			html += "<td >" + myBooks[i].id + "</td>"
			html += "<td >" + myBooks[i].firstname + "</td>"
			html += "<td >" + myBooks[i].lastname + "</td>"
			html += "<td >" + myBooks[i].mobile + "</td>"
			html += "<td>" + myBooks[i].email + "</td>"
			html += "</tr>";
			tr = $("<tr></tr>");
			tr.append("<td>" + myBooks[i].id + "</td>");
			tr.append("<td>" + myBooks[i].firstname + "</td>");
			tr.append("<td>" + myBooks[i].lastname + "</td>");
			tr.append("<td>" + myBooks[i].mobile + "</td>");
			tr.append("<td>" + myBooks[i].email + "</td>");
			// $('.table').append(tr);

		}

		html = html + "</tbody>"

		$('.table1').append(html);

		

	});
}