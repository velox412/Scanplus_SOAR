window.onload = function() {

	/*
	 * $('#GroupNamesSS').hide(); $('#CategoryYY').hide();
	 * $('#Submitttttt').hide();
	 * 
	 */

	// $('#tablelisting').hide();
	$('#modal-editgroup').modal({
		show : false
	});

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/GroupListing";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
	}).done(
			function(data12) {
				//console.log("data4444 :::"+JSON.stringify(data12));

				// $('#tablelisting').show();
				$('#goupdetails_table').DataTable().destroy();
				var a = $("#goupdetails_table").DataTable(
						{
							'rowCallback' : function(row, data, index) {
								$(row).css('color', 'white')
							},
							columnDefs : [ {
								"targets" : [ 0, 1, 2, 3, 4 ],
								"visible" : true,
								"searchable" : true,
							}, ],

							lengthChange : !1,
							pageLength : 5,
							lengthChange : false,
							lengthMenu : [ [ 10, 50, 100, -1 ],
									[ 10, 50, 100, "All" ] ],
							retrieve : true,
							dom: 'Blfrtip',
							scrollX : true,
							data : data12,
							buttons : [ {
								extend : 'copy',
								title : 'Group Details',
								filename : 'Group Details',
								exportOptions : {
									columns : [ 1, 2, 3, 4 ],
									search : 'applied',
									order : 'applied'
								}
							}, {
								extend : 'print',
								title : 'Group Details',
								filename : 'Group Details',
								exportOptions : {
									columns : [ 1, 2, 3, 4 ],
									search : 'applied',
									order : 'applied'
								}
							}, {
								extend : 'pdf',
								title : 'Group Details',
								// title: 'Customized PDF Title',
								filename : 'Group Details',
								exportOptions : {
									columns : [ 1, 2, 3, 4 ],
									search : 'applied',
									order : 'applied'
								}
							}, {
								extend : 'excel',
								// title: 'Customized EXCEL Title',
								title : 'Group Details',
								filename : 'Group Details',
								exportOptions : {
									columns : [ 1, 2, 3, 4 ],
									search : 'applied',
									order : 'applied'
								}
							}, {
								extend : 'csv',
								title : 'Group Details',
								filename : 'Group Details',
								exportOptions : {
									columns : [ 1, 2, 3, 4 ],
									search : 'applied',
									order : 'applied'
								}
							} ],
							"oLanguage" : {// the caption next to the search
								// box
								"sSearch" : "Search:"
							}
						}).buttons().container().appendTo(
						'#goupdetails_table_wrapper .col-md-6:eq(0)');

			});

}

$(function() {

	$("#memberstobeadded")
			.multiselect(
					{

						buttonWidth : '97%',
						position : 'absolute',
						includeSelectAllOption : true,
						enableFiltering : true,
						enableHTML : true,
						templates : {

							filter : '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

							filterClearBtn : '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

						}
					});

	$(document).ready(function() {

		$("#memberstobeadded").change(function() {

			getspecificvaltable($("#memberstobeadded").val());
		});
	});

	$("#Category1")
			.multiselect(
					{

						buttonWidth : '97%',
						position : 'absolute',
						includeSelectAllOption : true,
						enableFiltering : true,
						enableHTML : true,
						templates : {

							filter : '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

							filterClearBtn : '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

						}
					});

	$(document).ready(function() {

		$("#Category1").change(function() {

			getcategory($("#Category1").val());
		});
	});

});

var groupName;
var datavalorthis1;
function getspecificvaltable(datavalorthis) {

	datavalorthis1 = datavalorthis;
}
var datacategory1;
function getcategory(datacategory) {

	datacategory1 = datacategory;
}

function Create() {

	if (!checkuserform()) {

		event.preventDefault();
	} else {

		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/admin/SaveGroupNames";

		$.ajax(
				{
					type : 'POST',
					url : serviceUrl,
					data : 'groupName=' + $("#group_name").val()
							+ "&MembersToBeAdded=" + datavalorthis1
				// dataType : 'JSON',
				}).done(function(data) {

			if (data === "success") {
				swal({

					background : '#191c24',
					title : "Successful!",
					text : "Group Created Successfully!",
					type : "success",
					width : 300,
					// showCancelButton: false,
					// confirmButtonClass: "btn btn-danger",
					// cancelButtonClass: "btn btn-danger m-l-10",
					// confirmButtonText: "OK",
					buttons : false,
					allowOutsideClick : false,
					preConfirm : function() {
						location.reload();
					}

				})
			}

			else {
				swal({
					background : '#191c24',
					title : "Fail!",
					text : "Dupliate Group Name !",
					type : "error",
					width : 300,
					// showCancelButton: false,
					// confirmButtonClass: "btn btn-danger",
					// cancelButtonClass: "btn btn-danger m-l-10",
					// confirmButtonText: "OK",
					buttons : false,
					allowOutsideClick : false,
					preConfirm : function() {
						location.reload();
					}

				});
			}

		});
	}

}

/*
 * function AssignToo() {
 * 
 * if (!checkuserform()) {
 * 
 * event.preventDefault(); } else {
 * 
 * $('#GroupNameDiv').hide(); $('#MembersDivvv').hide();
 * $('#CreateAssign').hide();
 * 
 * $('#GroupNamesSS').show(); $('#CategoryYY').show(); $('#Submitttttt').show();
 * 
 * var l = window.location; var base_url = l.protocol + "//" + l.host + "/" +
 * l.pathname.split('/')[1]; var serviceUrl = base_url +
 * "/admin/ShowallGroupNames"; $ .ajax({ type : 'GET', url : serviceUrl,
 * dataType : 'JSON', }) .done( function(data) {
 * 
 * let length = data.length;
 * 
 * var finalhtml7 = '<option value="-1">-- Please Select GroupNames--</option>';
 * 
 * for (let i = 0; i < length; i++) {
 * 
 * var group_names = data[i][0].Group_Names;
 * 
 * var html6 = '<option value="' + group_names + '">' + group_names + '</option>';
 * 
 * finalhtml7 += html6; }
 * 
 * document.getElementById("GroupNamesSelect").innerHTML = finalhtml7;
 * 
 * }); // $(document).ready(function() {
 * 
 * $("#GroupNamesSelect").change(function() {
 * 
 * getGroupNamesSelect($("#GroupNamesSelect").val()); }); }); // } }
 */
var group_names1;
function getGroupNamesSelect(group_names) {

	group_names1 = group_names;
}
function SubmitAssignto() {

	if (!checkuserform45()) {

		event.preventDefault();
	} else {

		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/admin/saveSubmit";

		$.ajax(
				{
					type : 'POST',
					url : serviceUrl,
					data : 'groupName=' + $("#group_name").val()
							+ "&MembersToBeAdded=" + datavalorthis1
							+ "&datacategory1=" + datacategory1
							+ "&group_names1=" + group_names1
				// dataType : 'JSON',
				}).done(function(data) {

			if (data === "insert") {
				swal({
					background : '#191c24',
					title : "Successful!",
					text : "Successfully Assigned!",
					type : "success",
					width : 300,
					// showCancelButton: false,
					// confirmButtonClass: "btn btn-danger",
					// cancelButtonClass: "btn btn-danger m-l-10",
					// confirmButtonText: "OK",
					buttons : false,
					allowOutsideClick : false,
					preConfirm : function() {
						location.reload();
					}
				})
			}
		});
	}
}
function deletegroup(deletegroup5) {

	swal({
		background : '#191c24',
		title : "Are you sure?",
		text : "You want to Delete the group?",
		type : "warning",
		width : 300,
		height : 200,
		showCancelButton : !0,
		confirmButtonClass : "btn btn-success",
		cancelButtonClass : "btn btn-danger m-l-10",
		confirmButtonClass : "sweet-warning",
		cancelButtonClass : "sweet-cancel",
		confirmButtonText : "Yes",
	}).then(
			function(result) {

				var l = window.location;
				var base_url = l.protocol + "//" + l.host + "/"
						+ l.pathname.split('/')[1];
				var serviceUrl = base_url + "/admin/delete_group";

				$.ajax({
					type : 'POST',
					url : serviceUrl,
					data : "deletegroup5=" + deletegroup5
				}).done(function(data) {

					if (data === "success") {

						swal({
							background : '#191c24',
							title : "Successful!",
							text : "Group Deleted Successfully!",
							type : "success",
							width : 300,
							// showCancelButton: false,
							// confirmButtonClass: "btn btn-danger",
							// cancelButtonClass: "btn btn-danger m-l-10",
							// confirmButtonText: "OK",
							buttons : false,
							allowOutsideClick : false,
							preConfirm : function() {
								location.reload();
							}

						});

					} else {
						swal({
							background : '#191c24',
							title : "Fail!",
							text : "Something Went Wrong !",
							type : "error",
							width : 300,
							// showCancelButton: false,
							// confirmButtonClass: "btn btn-danger",
							// cancelButtonClass: "btn btn-danger m-l-10",
							// confirmButtonText: "OK",
							buttons : false,
							allowOutsideClick : false,
							preConfirm : function() {
								location.reload();
							}

						});
					}
				});
			});

}
var groupnames;
function editgroup(editgroup5) {

	groupnames = editgroup5;

	$("#memberstobeadded1")
			.multiselect(
					{

						buttonWidth : '97%',
						position : 'absolute',
						includeSelectAllOption : true,
						enableFiltering : true,
						enableHTML : true,
						templates : {

							filter : '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

							filterClearBtn : '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

						}
					});

	$(document).ready(function() {

		$("#memberstobeadded1").change(function() {

			getspecificvaltable($("#memberstobeadded1").val());
		});
	});

	$("#Category2")
			.multiselect(
					{

						buttonWidth : '97%',
						position : 'absolute',
						includeSelectAllOption : true,
						enableFiltering : true,
						enableHTML : true,
						templates : {

							filter : '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

							filterClearBtn : '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

						}
					});

	$(document).ready(function() {

		$("#Category2").change(function() {

			getcategory($("#Category2").val());
		});
	});

	/*---------------*/
	$("#group_name2").val(groupnames);

	/*------------*/
	$("#modal-editgroup").modal("show");

	/*
	 * $('#modal-editgroup').modal({ show : true });
	 */

	/*---------------*/
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/groupcheck";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		data : 'username=' + editgroup5,

	}).done(
			function(data) {
				//console.log(data)
				var data1 = data.split("#");
			//	console.log(data1)
			//	console.log(data1[0])
			//	console.log(data1[1])

				var selectedOptions123 = data1[0].split(",");
				var category = data1[1].split(",");
				//console.log("selectedOptions123 ::" + selectedOptions123);

				for (var m = 0; m < selectedOptions123.length; m++) {

					$("#memberstobeadded1").find(
							"option[value='" + selectedOptions123[m] + "']")
							.prop("selected", true)
					$("#memberstobeadded1").multiselect("refresh")
				}

				for (var p = 0; p < category.length; p++) {

					$("#Category2").find("option[value='" + category[p] + "']")
							.prop("selected", true)
					$("#Category2").multiselect("refresh")
				}

			});
	/*----------------*/
}

$("#editgroup_button").click(
		function() {

			if (!checkuserform1()) {

				event.preventDefault();
			} else {

				var l = window.location;
				var base_url = l.protocol + "//" + l.host + "/"
						+ l.pathname.split('/')[1];
				var serviceUrl = base_url + "/admin/edit_group";

				$.ajax(
						{
							type : 'POST',
							url : serviceUrl,
							data : 'groupName=' + $("#group_name2").val()
									+ "&MembersToBeAdded=" + datavalorthis1
									+ "&datacategory1=" + datacategory1
									+ "&groupnames=" + groupnames
						}).done(function(data) {
					if (data === "success") {

						swal({
							background : '#191c24',
							title : "Successful!",
							text : "Updated Successfully!",
							type : "success",
							width : 300,
							// showCancelButton: false,
							// confirmButtonClass: "btn btn-danger",
							// cancelButtonClass: "btn btn-danger m-l-10",
							// confirmButtonText: "OK",
							buttons : false,
							allowOutsideClick : false,
							preConfirm : function() {
								location.reload();
							}

						});

					} else {
						swal({
							background : '#191c24',
							title : "Fail!",
							text : "Something Went Wrong !",
							type : "error",
							width : 300,
							// showCancelButton: false,
							// confirmButtonClass: "btn btn-danger",
							// cancelButtonClass: "btn btn-danger m-l-10",
							// confirmButtonText: "OK",
							buttons : false,
							allowOutsideClick : false,
							preConfirm : function() {
								location.reload();
							}

						});
					}
				});
			}

		});
function viewgroup(viewgroupname) {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/viewgroupdetails";

	$
			.ajax({
				type : 'GET',
				url : serviceUrl,
				dataType : 'JSON',
				data : "viewgroupname=" + viewgroupname,
			})
			.done(
					function(data) {

						var finalhtml1 = "";

						var Group_Name = data[0].Group_Name;

						var MemberstobeAdded = data[0].MemberstobeAdded;

						var Category = data[0].Category;

					/*	var p1 = MemberstobeAdded.split(',');

						if (p1.length <= 11) {
							p1.splice(11);
						} else {
							var p2 = p1.splice(11, 0, "<br>");
							p1 = p1.toString().replaceAll('<br>,', '<br>');

						}

						//
						var s1 = Category.split(',');
						if (s1.length <= 5) {
							s1.splice(5);
						} else {
							s1.splice(5, 0, "<br>");
							s1 = s1.toString().replaceAll('<br>,', '<br>');
						}
*/
						var html = '<div class="row">';
						html += '<span style="font-size: 15px;">Group Name is :  <b>'
								+ Group_Name + '</b></span>'
						html += '</div>';
						html += '<div class="row">';
						html += '<span style="font-size: 15px;">Members :  <b style="word-break: break-all;">'
								+ MemberstobeAdded + '</b></span>'
						html += '</div>';
						html += '<div class="row">';
						html += '<span style="font-size: 15px;">Category is : <b style="word-break: break-all;">'
								+ Category + '</b></span>'
						html += '</div><br><br>';

						finalhtml1 += html;

						document.getElementById("groupassigned_div").innerHTML = finalhtml1;

						$("#groupassigned").modal("show");

					});
}
var groupname40;
function assigngroup(assigngroup_name) {
	groupname40 = assigngroup_name;
	$("#Category8")
			.multiselect(
					{

						buttonWidth : '97%',
						position : 'absolute',
						includeSelectAllOption : true,
						enableFiltering : true,
						enableHTML : true,
						templates : {

							filter : '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

							filterClearBtn : '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

						}
					});

	$(document).ready(function() {

		$("#Category8").change(function() {

			getcategory($("#Category8").val());
		});
	});

	$("#modal-assigngroup").modal("show");
}
$("#assigngroup").click(
		function() {

			if (!checkuserform7()) {

				event.preventDefault();
			} else {

				var l = window.location;
				var base_url = l.protocol + "//" + l.host + "/"
						+ l.pathname.split('/')[1];
				var serviceUrl = base_url + "/admin/saveSubmit";

				$.ajax(
						{
							type : 'POST',
							url : serviceUrl,
							data : "datacategory1=" + datacategory1
									+ "&groupname40=" + groupname40
						// dataType : 'JSON',
						}).done(function(data) {

					if (data === "insert") {
						swal({
							background : '#191c24',
							title : "Successful!",
							text : "Successfully Assigned!",
							type : "success",
							width : 300,
							// showCancelButton: false,
							// confirmButtonClass: "btn btn-danger",
							// cancelButtonClass: "btn btn-danger m-l-10",
							// confirmButtonText: "OK",
							buttons : false,
							allowOutsideClick : false,
							preConfirm : function() {
								location.reload();
							}
						})
					}
				});
			}
		});
var checkuserform7 = function() {

	indexError = 0;

	var groupMultiselectedValues1 = [];
	$("#Category8 :selected").each(function() {
		groupMultiselectedValues1.push($(this).val());
	});
	if (groupMultiselectedValues1.toString() === '') {
		// callToolTippatch('oemdiv', 'show');
		callToolTipCreateUser('CategoryDiv8', 'show');
		if (indexError == 0) {
		}
		indexError = indexError + 1;

	} else {

		callToolTipCreateUser('CategoryDiv8', 'hide');
	}

	if (indexError > 0) {

		return false;

	} else {
		return true;

	}
};
var checkuserform = function() {

	indexError = 0;
	if ($('#group_name').val().trim() === '') {
		callToolTipCreateUser('group_name', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}

	var groupMultiselectedValues1 = [];
	$("#memberstobeadded :selected").each(function() {
		groupMultiselectedValues1.push($(this).val());
	});
	if (groupMultiselectedValues1.toString() === '') {
		// callToolTippatch('oemdiv', 'show');
		callToolTipCreateUser('MembersDiv', 'show');

		if (indexError == 0) {
		}
		indexError = indexError + 1;

	} else {

		callToolTipCreateUser('MembersDiv', 'hide');
	}

	if (indexError > 0) {

		return false;

	} else {
		return true;

	}
};

var checkuserform1 = function() {

	indexError = 0;

	if ($('#group_name2').val().trim() === '') {
		callToolTipCreateUser('group_name2', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	var groupMultiselectedValues1 = [];
	$("#memberstobeadded1 :selected").each(function() {
		groupMultiselectedValues1.push($(this).val());
	});
	if (groupMultiselectedValues1.toString() === '') {
		// callToolTippatch('oemdiv', 'show');
		callToolTipCreateUser('MembersDiv2', 'show');
		if (indexError == 0) {
		}
		indexError = indexError + 1;

	} else {

		callToolTipCreateUser('MembersDiv2', 'hide');
	}

	var groupMultiselectedValues1 = [];
	$("#Category2 :selected").each(function() {
		groupMultiselectedValues1.push($(this).val());
	});
	if (groupMultiselectedValues1.toString() === '') {
		// callToolTippatch('oemdiv', 'show');
		callToolTipCreateUser('CategoryDiv2', 'show');
		if (indexError == 0) {
		}
		indexError = indexError + 1;

	} else {

		callToolTipCreateUser('CategoryDiv2', 'hide');
	}

	if (indexError > 0) {

		return false;

	} else {
		return true;

	}
};

var checkuserform45 = function() {

	indexError = 0;

	if ($('#GroupNamesSelect').val().trim() === '-1') {
		callToolTipCreateUser('GroupNamesSelect', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}

	var groupMultiselectedValues1 = [];
	$("#Category1 :selected").each(function() {
		groupMultiselectedValues1.push($(this).val());
	});
	if (groupMultiselectedValues1.toString() === '') {
		// callToolTippatch('oemdiv', 'show');
		callToolTipCreateUser('CategoryDiv', 'show');
		if (indexError == 0) {
		}
		indexError = indexError + 1;

	} else {

		callToolTipCreateUser('CategoryDiv', 'hide');
	}

	if (indexError > 0) {

		return false;

	} else {
		return true;

	}
};
var callToolTipCreateUser = function(fieldName, status) {

	if (fieldName == "group_name") {
		var errorMessage = "<span>Please Enter Group Name<span>";
	} else if (fieldName == "MembersDiv") {
		var errorMessage = "<span>Please Enter Members To Be Added<span>";
	} else if (fieldName == "GroupNamesSelect") {
		var errorMessage = "<span>Please Select Group Names<span>";
	} else if (fieldName == "CategoryDiv") {
		var errorMessage = "<span>Please Select Category<span>";
	} else if (fieldName == "group_name2") {
		var errorMessage = "<span>Please Select Group Names<span>";
	} else if (fieldName == "MembersDiv2") {
		var errorMessage = "<span>Please Select Members To Be Added<span>";
	} else if (fieldName == "CategoryDiv2") {
		var errorMessage = "<span>Please Select Category<span>";
	} else if (fieldName == "CategoryDiv8") {
		var errorMessage = "<span>Please Select Category<span>";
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
// focus out
/*
 * $('#GroupNamesSelect').on('focusout', function() { var usertype =
 * $('#GroupNamesSelect').val();
 * 
 * if (usertype == "") { callToolTipCreateUser('type', 'show'); } else {
 * callToolTipCreateUser('type', 'hide'); } });
 */
$('#group_name').on('focus', function() {
	callToolTipCreateUser('group_name', 'destroy');
});
$('#MembersDiv').on('click', function() {
	callToolTipCreateUser('MembersDiv', 'destroy');
});
$('#GroupNamesSelect').on('focus', function() {
	callToolTipCreateUser('GroupNamesSelect', 'destroy');
});
$('#CategoryDiv').on('click', function() {
	callToolTipCreateUser('CategoryDiv', 'destroy');
});
$('#group_name2').on('focus', function() {
	callToolTipCreateUser('group_name2', 'destroy');
});
$('#MembersDiv2').on('click', function() {
	callToolTipCreateUser('MembersDiv2', 'destroy');
});
$('#CategoryDiv2').on('click', function() {
	callToolTipCreateUser('CategoryDiv2', 'destroy');
});
$('#CategoryDiv8').on('click', function() {
	callToolTipCreateUser('CategoryDiv8', 'destroy');
});
