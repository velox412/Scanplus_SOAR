window.onload = function() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/MDM/Listing";
	//alert(" " + serviceUrl);

	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
			// data : "ip=" + "all"
			})
			.done(
					function(data) {
						/*
						 * alert(data); listingoquerry(data);
						 */
						// alert(data);

						$("#table-container").append("");
					
						// console.log(JSON.stringify(data))
						// $('#Listing').DataTable().destroy();
						var a = $("#Listing")
								.DataTable(
										{
											'rowCallback' : function(row, data,
													index) {
												$(row).css('color', 'white')
											},

											columnDefs : [

													{
														"targets" : [ 0, 1, 2, 3],
														"visible" : true,
														render : function(data,
																type, row) {

															return (data == 'NA'
																	|| data == 'na' || data == undefined) ? '-'
																	: data
														},

													},

													{
														"targets" : [ 2, 3 ],

														"render" : function(
																data, type,
																full, meta) {
															if (data == 'NA'
																	|| data == 'na') {
																return '-';
															} else {
																return "<div class='text-wrap width-500'>"
																		+ data
																		+ "</div>";
															}
														},

													} ],
											lengthChange : !1,
											pageLength : 10,
											lengthChange : false,
											lengthMenu : [ [ 10, 50, 100, -1 ],
													[ 10, 50, 100, "All" ] ],
											retrieve : true,
											// dom : 'Blfrtip',
											scrollX : true,
											data : data,
											buttons : [ {
												extend : 'copy',
												title : 'MDM',
												filename : 'MDM Listing',
												exportOptions : {

													columns : ':visible',
													search : 'applied',
													order : 'applied'
												}
											}, {
												extend : 'print',
												title : 'MDM',
												filename : 'MDM Listing',
												exportOptions : {

													columns : ':visible',
													search : 'applied',
													order : 'applied'
												}
											}, {
												extend : 'excel',
												// title: 'Customized EXCEL
												// Title',
												title : 'MDM',
												filename : 'MDM Listing',
												exportOptions : {

													columns : ':visible',
													search : 'applied',
													order : 'applied'
												}
											}, {
												extend : 'csv',
												title : 'MDM',
												filename : 'MDM Listing',
												exportOptions : {

													columns : ':visible',
													order : 'applied'
												}
											}, {
												extend : 'colvis'
											} ],

											"oLanguage" : {
												"sSearch" : "Search:"
											}
										}).buttons().container().appendTo(
										'#Listing_wrapper .col-md-6:eq(0)');
					});
}