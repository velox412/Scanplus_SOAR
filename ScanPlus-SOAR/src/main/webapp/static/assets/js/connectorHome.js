$(function() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/connectorsList";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json'
	}).done(
			function(data) {
				// alert(data)
				$('#blacklistedIp_table').DataTable().destroy();
				var a = $("#blacklistedIp_table").DataTable(
						{
							'rowCallback' : function(row, data, index) {
								$(row).css('color', 'white')
							},
							columnDefs : [ {
								targets : '_all',
								render : function(data, type, row) {
									return (data == 'NA' || data == 'na') ? '-'
											: data
								}
							} ],

							lengthChange : !1,
							pageLength : 10,
							lengthChange : false,
							lengthMenu : [ [ 10, 50, 100, -1 ],
									[ 10, 50, 100, "All" ] ],
							retrieve : true,
							scrollX : true,
							data : data,
							/*buttons : [ {
								extend : 'copy',
								title : 'Blacklisted IP',
								filename : 'Blacklisted IP',
								exportOptions : {
									columns : [ 2, 3, 4, 5, 6, 7, 8 ],
									search : 'applied',
									order : 'applied'
								}
							}, {
								extend : 'print',
								title : 'Blacklisted IP',
								filename : 'Blacklisted IP',
								exportOptions : {
									columns : [ 2, 3, 4, 5, 6, 7, 8 ],
									search : 'applied',
									order : 'applied'
								}
							}, {
								extend : 'pdf',
								title : 'Blacklisted IP',
								// title: 'Customized PDF Title',
								filename : 'Blacklisted IP',
								exportOptions : {
									columns : [ 2, 3, 4, 5, 6, 7, 8 ],
									search : 'applied',
									order : 'applied'
								}
							}, {
								extend : 'excel',
								// title: 'Customized EXCEL Title',
								title : 'Blacklisted IP',
								filename : 'Blacklisted IP',
								exportOptions : {
									columns : [ 2, 3, 4, 5, 6, 7, 8 ],
									search : 'applied',
									order : 'applied'
								}
							}, {
								extend : 'csv',
								title : 'Blacklisted IP',
								filename : 'Blacklisted IP',
								exportOptions : {
									columns : [ 2, 3, 4, 5, 6, 7, 8 ],
									search : 'applied',
									order : 'applied'
								}
							} ],*/
							"oLanguage" : {// the caption next to the search
								// box
								"sSearch" : "Search:"
							}
						}).buttons().container().appendTo(
						'#devicedetails_table_wrapper .col-md-6:eq(0)');

			});

});