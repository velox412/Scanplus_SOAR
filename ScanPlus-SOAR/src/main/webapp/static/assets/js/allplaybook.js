window.onload = function() {
	getPlaybook();

};


function getPlaybook() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + '/Playbook/getcompletedplaybook';

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
	})
		.done(function(data) {
//						alert(data)
			$('#viewUserList').DataTable({
				data: data,
				lengthChange: false,
				pageLength: 10,
				columnDefs: [
					{ targets: '_all', className: 'text-left' } // Align all columns to the left
				],
				dom: 'Bfrtip', // Add the Buttons control
				buttons: [
					{
						extend: 'excelHtml5',
						title: 'Playbook Executed Report', // Title for the exported Excel file
						exportOptions: {
							columns: ':visible' // Export all visible columns
						},
						customize: function(xlsx) {
							var sheet = xlsx.xl.worksheets['sheet1.xml'];

							// Loop through all column elements and set width
							$('col', sheet).each(function(index) {
								if (index === 2) { // Assuming DateTime is in the 3rd column (0-indexed)
									$(this).attr('width', 30); // Increase the width for the DateTime column
								}
							});
						}
					},
					{
						extend: 'csvHtml5',
						title: 'Playbook Executed Report',
						exportOptions: {
							columns: ':visible' // Export all visible columns
						}
					},
					{
						extend: 'pdfHtml5',
						title: 'Playbook Executed Report',
						exportOptions: {
							columns: ':visible' // Export all visible columns
						}
					},
					{
						extend: 'print',
						title: 'Playbook Executed Report',
						exportOptions: {
							columns: ':visible' // Export all visible columns
						}
					}
				]
			});
		});

}






