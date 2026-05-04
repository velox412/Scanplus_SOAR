$(function() {
	// //alert('ok')
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/activeUserDetailsList";
	// serviceUrl = "getEventData11";
	// //alert(serviceUrl)
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
	// data : "ip=" + "all"
	}).done(function(data) {
		// //alert(data)
		var a = $("#EventAllActionDetails").DataTable(

				{
					
					"order" : [ [ 1, "desc" ] ],
					lengthChange : !1,
					pageLength : 10,
					lengthChange : false,
					lengthMenu : [ [ 10, 50, 100, -1 ],
							[ 10, 50, 100, "All" ] ],
					retrieve : true,

					data : data,
					fixedColumns : true,
					columnDefs : [
							{
								"width" : 20,
								"targets" : 0
							},
							
							{
								"targets" : [ 0, 1, 2, 3 ],
								"visible" : true,
								render : function(data,
										type, row) {

									return (data == 'NA' || data == 'na') ? '-'
											: data
								},

							},
							 ],
					language : {

						search : 'Search:',

					},
					scrollX : true,
					dom : 'Blfrtip',
					buttons : [
							{
								extend : 'excelHtml5',
								title : 'Active User List',
								className : 'btn btn-primary m-t-10',
								exportOptions : {
									columns : [ 0, 1, 2, 3 ],
								}

							},
							{
								extend : 'pdfHtml5',
								title : 'Active User List',
								pageSize : 'A0',
								className : 'btn btn-primary m-t-10',
								// orientation :
								// 'landscape',
								exportOptions : {
									columns : [ 0, 1, 2, 3 ],
								}

							},
							{
								extend : 'copyHtml5',
								title : 'Active User List',
								className : 'btn btn-primary m-t-10',
								exportOptions : {
									columns : [ 0, 1, 2, 3 ],
								}

							},
							{
								extend : 'csvHtml5',
								title : 'Active User List',
								className : 'btn btn-primary m-t-10',
								exportOptions : {
									columns : [ 0, 1, 2, 3 ],
								}

							},

					],

				});
		// a.buttons().container().appendTo("#dataTable1_wrapper
		// .col-md-6:eq(0)")
	});
});

