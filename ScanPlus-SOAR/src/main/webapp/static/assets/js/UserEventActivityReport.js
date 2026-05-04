window.onload = function() {

	var html = '<font style="font-size: 13px"> Report Panel</font>';
	document.getElementById("b1").innerHTML = html;

	$("#policyname")
			.multiselect(
					{
						buttonWidth : '97%',
						includeSelectAllOption : true,
						enableFiltering : true,
						enableHTML : true,
						templates : {
							// filter: '<li class="multiselect-item
							// multiselect-filter"><div class="input-group
							// mb-3"><div class="input-group-prepend"><span
							// class="input-group-text"><i class="fa
							// fa-search"></i></span></div><input
							// class="form-control multiselect-search"
							// type="text" /></div></li>',
							filter : '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

							filterClearBtn : '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

						}
					});

	$("#device_ip").multiselect({
		buttonWidth : '97%',
		includeSelectAllOption : true,
		enableFiltering : true,
	});

	var l = window.location;

	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/report/getUserEventOnEvent";
	$
			.ajax({
				url : serviceUrl,
				type : 'POST',
				dataType : 'json'
			})
			.done(
					function(data) {
						 //alert(JSON.stringify(data));
						var d = data;
						// alert(d);
						var length = d.length;
						var html = ' <select class="form-control pull-right" style="border: 1px solid #6c757d;" id="branch_name" name="branch_name" onchange="showTypeName(this.value)" data-toggle="tooltip"> <option value="-1">Please Select</option>';
						for (var i = 0; i < length; i++) {
							html += '<option value="' + d[i] + '">' + d[i]
									+ '</option>';
						}
						document.getElementById("branch_nameDiv").innerHTML = html;

					});

	function multi2() {

		$("#branch_name")
				.multiselect(
						{
							buttonWidth : '97%',
							includeSelectAllOption : true,
							enableFiltering : true,
							// includeFilterClearBtn:false
							enableHTML : true,
							templates : {
								// filter: '<li class="multiselect-item
								// multiselect-filter"><div class="input-group
								// mb-3"><div class="input-group-prepend"><span
								// class="input-group-text"><i class="fa
								// fa-search"></i></span></div><input
								// class="form-control multiselect-search"
								// type="text" /></div></li>',
								filter : '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

								filterClearBtn : '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

							}
						});
	}

	$('#submit-btnthreat').click(function() {
//		alert("inside submit")
		if (!checkuserform2()) {
//			alert("inside iff")

			event.preventDefault();
		} else if (checkuserform2()) {
//			alert("insid else ")
			reportthreat();

		}
	}).show();

	function reportthreat() {
		// $('#policyreport').hide();
		$('#policyloading').show();

		var user_name = $('#branch_name').val();
		var event_name = $('#typeName').val();
		// alert(user_name)
		// alert(event_name)

		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/report/EventLogReport";
		$.ajax(
				{
					type : 'POST',
					url : serviceUrl,
					dataType : 'json',
					data : "user_name=" + $('#branch_name').val()
							+ "&event_name=" + $('#typeName').val()

				}).done(
				function(data) {
					// alert(data)

					$('#loading').hide();
					// alert(data)
					$('#Listingthreate').DataTable().destroy();
					var a = $("#Listingthreate").DataTable(
							{
								'rowCallback' : function(row, data, index) {
									$(row).css('color', 'white')
								},

								// columnDefs : [ {
								// targets : '_all',
								// render : function(data,
								// type, row) {
								// return (data == 'NA' || data
								// == 'na') ? '-'
								// : data
								// }
								// } ],
								lengthChange : !1,
								pageLength : 10,
								lengthChange : false,
								lengthMenu : [ [ 10, 50, 100, -1 ],
										[ 10, 50, 100, "All" ] ],
								retrieve : true,
								// dom : 'Blfrtip',
								scrollX : true,
								dom : 'Bfrtip',
								data : data,

								buttons : [ {
									extend : 'copy',
									title : 'User Event Report',
									filename : 'User Event Report',
									exportOptions : {
										// columns :[
										// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
										columns : ':visible',
										search : 'applied',
										order : 'applied'
									}
								}, {
									extend : 'print',
									title : 'User Event Report',
									filename : 'User Event Report',
									exportOptions : {
										// columns :[
										// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
										columns : ':visible',
										search : 'applied',
										order : 'applied'
									}
								},

								{
									extend : 'excel',
									// title:
									// 'Customized EXCEL
									// Title',
									title : 'User Event Report',
									filename : 'User Event Report',
									exportOptions : {
										// columns :[
										// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
										columns : ':visible',
										search : 'applied',
										order : 'applied'
									}
								}, {
									extend : 'csv',
									title : 'User Event Report',
									filename : 'User Event Report',
									exportOptions : {
										// columns :[
										// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
										columns : ':visible',
										order : 'applied'
									}
								},
								{
									extend : 'pdfHtml5',
									title : 'Event Summary For All Devices Report',
									className : 'btn btn-primary m-t-10',
									exportOptions : {

										columns : [ 0, 1, 2, 3,
												4, 5 ]
									// columns : [ 16 ]
									// columns : [ 12, 13, 14,
									// 2, 3, 4, 5, 7,
									// 8, 9, 10, 11,
									// 15 ,16],

									},

								},
								{
									text : 'JSON',
									className : 'btn btn-primary m-t-10',
									action : function(e, dt,
											button, config) {
										var data = dt.buttons
												.exportData();

										$.fn.dataTable
												.fileSave(
														new Blob(
																[ JSON
																		.stringify(data) ]),
														'Event Summary For All Devices Report.json');
									}
								},
								{
									text : 'RAW',
									className : 'btn btn-primary m-t-10',
									action : function(e, dt,
											button, config) {
										var data = dt.buttons
												.exportData();

										$.fn.dataTable
												.fileSave(
														new Blob(
																[ JSON
																		.stringify(data) ]),
														'Event Summary For All Devices Report.txt');
									}
								},
								{
									extend : 'colvis'
								} ],
								"oLanguage" : {// the

									"sSearch" : "Search:"
								}
							}).buttons().container().appendTo(
							'#Listingthreate_wrapper .col-md-6:eq(0)');

				});

	}
	;
}

function showTypeName() {
	// alert($('#typeName').val())
	var username = $('#branch_name').val();
	//alert(username)
	/*var abc = $("#typeName").val();
	// alert("abc is "+abc+ "branch_name "+$("#branch_name").val())
	$("#branchhidden").val(abc);

	$('#branchhidden').attr('value', abc);*/
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/report/getEventForUser";
	$
			.ajax({
				url : serviceUrl,
				type : 'POST',
				dataType : 'json',
				data : 'Username=' + username
			})
			.done(
					function(data) {
						// alert("data is "+data)
						var d = data;
						var length = d.length;
						var html = '<select class="form-control pull-right" style="border: 1px solid #6c757d;" id="typeName" name="typeName" data-toggle="tooltip"> <option value="-1">Please Select</option>';
//						var html = ' <select class="form-control" id="typeName" name="typeName" multiple="multiple" data-toggle="tooltip" >';
						for (var i = 0; i < length; i++) {
							html += '<option value="' + d[i] + '">' + d[i]
									+ '</option>';
						}
						document.getElementById("typeNameDiv").innerHTML = html;
						multi3();
					});
}

var callToolTipCreateUser2 = function(fieldName, status) {

	if (fieldName == "branch_nameDiv") {
		var errorMessage = "<span>Please Select User name<span>";
	} else if (fieldName == "typeNameDiv") {
		var errorMessage = "<span>Please Select Event Name<span>";
	}
	$("#" + fieldName).tooltip({
		trigger : 'manual',
		placement : 'top',
		title : errorMessage,
		animation : true,
		delay : 1000,
		html : true
	});

	if (status == "show") {

		$("#" + fieldName).tooltip('show');

	} else {
		$("#" + fieldName).tooltip('hide');
	}

}
var checkuserform2 = function() {
//	alert("inside checkuserform2:");
	indexError = 0;

	// alert($('#branchhidden').val())
	if ($('#branch_name').val() === '-1') {
		callToolTipCreateUser2('branch_nameDiv', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#typeName').val() === '-1') {
		callToolTipCreateUser2('typeNameDiv', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}

	if (indexError > 0) {

		return false;

	} else {
		return true;

	}
};

$("#resetbtn").click(function() {

	$("#typeName").val('-1');
	$("#branch_name").val('-1');

	callToolTipCreateUser2('typeNameDiv', 'hide');
	callToolTipCreateUser2('branch_nameDiv', 'hide');

}).show();
