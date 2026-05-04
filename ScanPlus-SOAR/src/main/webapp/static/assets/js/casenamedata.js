var dlistpollingHost = "";
let colnum = 0;
var data_playbook_json_final = [];

window.onload = function() {
	get_playbooksfor_cases();
	case_name_data();
	getloginuser();
	colnum = 0;

	$('#playbooksCardDiv').hide();

	// $('#Selected_playbook').select2({
	// theme: 'bootstrap4',
	// tags: true,
	// placeholder: "Select a Customer or Enter New",
	// // allowClear: true
	// })

}

function get_playbooksfor_cases() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/ShowallPlaybooks";

	$
		.ajax({
			type: 'GET',
			url: serviceUrl,
			dataType: 'JSON',
		})
		.done(
			function(data) {
				// alert(JSON.stringify(data));
				let length = data.length;
				var finalhtml7 = '<option value="-1">-- Please Select Playbooks--</option>';

				for (let i = 0; i < length; i++) {
					var Playbook_name = data[i][0].Playbook_name;
					var html6 = '<option value="' + Playbook_name
						+ '">' + Playbook_name + '</option>';
					finalhtml7 += html6;
				}
				document.getElementById("Selected_playbook").innerHTML = finalhtml7;
			});
}

function case_name_data() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/showSelectedCasess";

	$
		.ajax({
			type: 'GET',
			url: serviceUrl,
			dataType: 'JSON',
			data: "case_name_data=" + $('#case_name_data').val()
		})
		.done(
			function(data) {
				//						 alert("case_name_data+++" + JSON.stringify(data));
				// alert(data);
				let length = data.length;
				var finalhtml = "";
				var SR_NO = data[0][0].SR_NO;
				var Time = data[0][0].Time;
				var Case_name = data[0][0].Case_name;
				var Case_threat = data[0][0].Case_threat;
				let magnitude = parseInt(Case_threat);
				var Case_summary = data[0][0].Case_summary;
				var Case_due_date = data[0][0].Case_due_date;

				var html = '<div class="row">';
				html += '<div class="col-md-3">';
				html += '<h1>' + magnitude
					+ '</h1 style="font-size: 14px;">Level</div>';
				html += '<div class="col-8">';
				html += '<span style="font-size: 20px;font-weight: bold;">Case# :  </span><span style="font-size: 18px;">'
					+ SR_NO + '</span><br>';
				html += '<span style="font-size: 12px;font-weight: bold;">case summary : </span><span style="font-size: 12px;">'
					+ Case_summary + '</span>';
				html += '<br><span style="font-size: 12px;font-weight: bold;">due : </span><span style="font-size: 12px;">'
					+ Case_due_date
					+ '</span><br><span style="font-size: 12px;font-weight: bold;">Last Edit : </span><span style="font-size: 12px;">'
					+ Time + '</span>';
				html += '</div>';
				html += '</div>';
				html += '</div>';
				finalhtml += html;
				document.getElementById("perticular_Case_data").innerHTML = finalhtml;

			});
}


var finalhtml10 = "";
function AddPlaybookToCase() {
	colnum = colnum + 1;
	var rule = $('#Selected_playbook').val();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/GetPlaybook";

	$
		.ajax({
			type: 'GET',
			url: serviceUrl,
			dataType: 'JSON',
			data: 'rule=' + rule
			// +"&Incident=" + $('#Incident').val()
		})
		.done(
			function(data) {

				//						 alert(" ++data++" + JSON.stringify(data));

				if (data[0] === "error") {
					$("#addplaybookvalue").modal("show");
					var html1 = '<input type="submit" class="btn btn-primary" onclick="Add_playbook(\''
						+ rule
						+ '\')" name="Add_playbook" value="Add this playbook">';
					document.getElementById("addplaybookvalue_div").innerHTML = html1;
				} else {

					data_playbook_json_final = [];
					var length3 = dlistpollingHost.length;
					$("#showplaybook").modal("show");
					var finalhtml1 = "";
					let length = data[1].length;
					let lenghthofdrop = dlistpollingHost.length;
					var Playbook_name = data[0][0].Playbook_name;
					var Playbook_Description = data[0][0].Playbook_Description;
					var Update_time = data[0][0].Update_time;

					var html10 = '<div class="nirvana-card-color card" id="card'
						+ colnum
						+ '" style="width: 100%;overflow-x: auto; overflow-y: auto;">';
					html10 += '<div class="nirvana-card-color card-header">';
					html10 += '<div class="row">';
					html10 += '<div class="col-md-5">';
					html10 += '<h4 class="nirvana-summary-title" style="color: #e97531;">'
						+ Playbook_name + '</h4>';
					html10 += '</div>';
					html10 += '<div class="col-md-2" style="position: relative;">';
					html10 += '<a style="margin-left: 403%;" data-toggle="collapse" data-target="#playbook_all_data_table_div'
						+ colnum
						+ '" aria-expanded="false" aria-controls="playbook_all_data_table_div'
						+ colnum
						+ '"><i class="fa fa-plus-square" aria-hidden="true" style="cursor: pointer;"></i></a>';
					html10 += '<i class="fa fa-minus-square" aria-hidden="true" style="color: ; cursor: pointer; margin-left: -20px; position: absolute; left: 315px; top: 0;" onclick="removeCard(\'card'
						+ colnum + '\')"></i>';
					html10 += '</div>';
					html10 += '</div></div>';
					html10 += '<div class="collapse" id="playbook_all_data_table_div'
						+ colnum + '">';
					html10 += '<div class="card-body">';
					html10 += '<div>';
					finalhtml10 += html10;

					for (let i = 0; i < length; i++) {
						var Procedure_name = data[1][i].Procedure_name;
						var Procedure_Number = data[1][i].Procedure_Number;
						//								alert("Procedure_Number " + Procedure_Number);
						var Procedure_detail = data[1][i].Procedure_detail;
						//								alert("1 "+Procedure_name+" :: 2 "+Procedure_detail);
						var Procedure_Time = data[1][i].Procedure_Time;
						var data_playbook_json = [];
						data_playbook_json.push(data[0][0]);
						data_playbook_json.push(data[1][i]);
						data_playbook_json_final
							.push(data_playbook_json);
						var html = '<div class="row">';
						html += '<span style="font-weight: 700;">Step '
							+ Procedure_Number
							+ ':</span><span style="font-weight: 700;">'
							+ Procedure_name
							+ '</span>&nbsp;&nbsp;';
						html += '</div>';
						html += '<div class="row">';
						html += '<span style="font-size: 13px;margin-left: 7%;">'
							+ Procedure_detail + '</span>';
						html += '</div>';
						html += '<div class="row">';
						html += '<span style="font-size: 15px;margin-left: 7%;">Time Required :</span><span style="font-size: 13px;">'
							+ Procedure_Time + '</span>';
						html += '</div>';
						html += '<div class="row">';
						html += '<div class="collapse" id="playbook_all_data_div'
							+ i + '">';
						html += '</div>';
						html += '</div>';
						html += '<br>';
						html += '<br>';

						html += '<div class="row">';
						html += '<div class="col-md-6">';
						html += '<label class="p1" for="Publisher" style="font-size: 13px;">assign Step '
							+ Procedure_Number + ' to</label>';
						html += " <select class='form-control' id='assign_task_to"
							+ i
							+ colnum
							+ "' name='assign_task_to"
							+ i
							+ colnum
							+ "' onchange='destroytooltip("
							+ i
							+ "," + colnum + ")'>";
						html += '<option value="-1">Select</option>';
						for (let x = 0; x < lenghthofdrop; x++) {
							html += '<option value="'
								+ dlistpollingHost[x] + '">'
								+ dlistpollingHost[x] + '</option>';
						}
						html += '</select>';
						html += '</div>';
						html += '<div class="col-md-6">';
						html += '<input type="submit" class="btn btn-primary m-t-10" id="assign_task" onclick="assign_task('
							+ i
							+ ','
							+ colnum
							+ ');" name="submitupdate-btn" value="Assign Task" style="margin-top: 12%;">';
						html += '</div>';
						html += '</div>';
						html += '<br>';
						finalhtml10 += html;
					}
					var html11 = '</div></div>';
					html11 += '</div>';
					html11 += '</div>';
					finalhtml10 += html11;
					document.getElementById("playbook_steps").innerHTML = finalhtml10;
				}
			});
	$('#playbooksCardDiv').show();
}


function setIncident() {
	if ($("#Selected_incidant").val().trim() != "") {
		$("#assignInsidant").show();
		$("#playbookDIV").show();
		$("#adddplaybookDiv").hide();
		$("#playbookDIV").hide();

	} else {
		$("#assignInsidant").hide();
		$("#playbookDIV").show();
		$("#adddplaybookDiv").show();
	}
	getloginuser();
}


//function setDescription(){
//	
//	if ($("#Description").val().trim() != "") {
//		$("#assignInsidant").show();
//		$("#playbookDIV").show();
//		$("#adddplaybookDiv").hide();
//	} else {
//		$("#assignInsidant").hide();
//		$("#playbookDIV").show();
//		$("#adddplaybookDiv").show();
//	}
//	getloginuser();
//}


function hidefiled() {

	if ($("#Selected_playbook").val().trim() != "-1") {
		$("#incidentDiv").hide();

	} else {
		$("#incidentDiv").show();
		$("#incidantdiv1").show();
	}
}


function removeCard(cardId) {
	var card = document.getElementById(cardId);
	card.parentNode.removeChild(card);
}


function getloginuser() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getloginuser";
	$.ajax({
		type: 'GET',
		url: serviceUrl,
		dataType: 'JSON',

	}).done(function(data) {
		// alert("data "+data)
		var pollingHost = data;
		// console.log("pollingHost data:: " + pollingHost);
		dlistpollingHost = pollingHost.toString().split(",");

		var html = "<option value=''>-- Please Select --</option>";
		for (var i = 0; i < data.length; i++) {
			var value = data[i];
			html += '<option value="' + value + '">' + value + '</option>';
		}
		$("#assign_task_to").html(html);
	});
}


var a, b;
function assign_task(i, colnum) {
	var Rule_name_get = $("#case_name_data").val()
	// alert( "sjyfdgysua"+ $("#case_name_data").val())
	// alert("asdfghjkl"+ Rule_name_get)

	a = i;
	b = colnum;

	// console.log(i);
	// console.log(colnum);
	if (!checkform(a, b)) {
		event.preventDefault();
	} else {

		var assigntaskto = $('#assign_task_to' + i + '' + colnum + '').val();
		var final_playbook_task = JSON.stringify(data_playbook_json_final[i]);

		// console.log("arayyyyyyy olaybook task :: " + final_playbook_task + "
		// task
		// to :: " + assigntaskto);

		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
			+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/Playbook/playbook_task_assign";

		$.ajax(
			{
				type: 'POST',
				url: serviceUrl,
				data: "final_playbook_task=" + final_playbook_task
					+ "&assigntaskto=" + assigntaskto
					+ "&case_name_data=" + Rule_name_get,

			}).done(function(data) {
				// alert(data)

				swal({
					background: '#191c24',
					title: "Assigned!",
					text: "Success",
					type: "success",
					width: 300,
					showCancelButton: false,
					confirmButtonClass: "btn btn-success",
					cancelButtonClass: "btn btn-danger m-l-10",

				})

			});
	}

}

function assignTaskWithIncident() {
	// alert("inside "+ $("#assign_task_to").val())
	var Rule_name_get = $("#case_name_data").val()
	var incidantinput = $("#Selected_incidant").val()
	var taskID = $("#taskID").val()
	var Description = $("#Description").val()
	//	alert("incidant " + taskID)
	// alert("Rule_name_get"+Rule_name_get)
	// var final_playbook_task = "NA";

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/assignTaskWithIncident";

	$.ajax(
		{
			type: 'POST',
			url: serviceUrl,
			data: "assigntaskto=" + $("#assign_task_to").val()
				+ "&case_name_data=" + Rule_name_get
				+ "&incidantinput=" + incidantinput + "&taskID="
				+ taskID + "&Description=" + Description,

		}).done(function(data) {
			//		alert("data++++" + data)

			swal({
				background: '#191c24',
				title: "Assigned!",
				text: "Success",
				type: "success",
				width: 300,
				showCancelButton: false,
				confirmButtonClass: "btn btn-success",
				cancelButtonClass: "btn btn-danger m-l-10",

			})
		});
}



function checkform(a, b) {

	// alert(a)
	// alert(b)
	indexError = 0;
	// p = $('#assign_task_to' + i + '' + colnum + '').val();
	// alert(p);
	if ($('#assign_task_to' + a + '' + b + '').val() === '-1') {
		callToolTip5555('assign_task_to' + a + '' + b + '', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}

	if (indexError > 0) {
		return false;

	} else {

		return true;
	}
};

var callToolTip5555 = function(fieldName, status) {

	if (fieldName === 'assign_task_to' + a + '' + b + '') {
		var errorMessage = "<span>Please Select User<span>";
	}
	$("#" + fieldName).tooltip({
		trigger: 'manual',
		placement: 'top',
		title: errorMessage,
		animation: true,
		delay: 1000,
		html: true
	});

	if (status === "show") {

		$("#" + fieldName).tooltip('show');

	} else {
		$("#" + fieldName).tooltip('hide');
	}

};

function destroytooltip(a, b) {
	callToolTip5555('assign_task_to' + a + '' + b + '', 'destroy');
}

$('#assign_task_to' + a + '' + b + '').on('focus', function() {
	callToolTip5555('assign_task_to' + a + '' + b + '', 'destroy');
});

// focus out

$('#assign_task_to' + a + '' + b + '').on('focusout', function() {
	var usertype = $('#assign_task_to' + a + '' + b + '').val();

	if (usertype == "") {
		callToolTip5555('assign_task_to' + a + '' + b + '', 'show');
	} else {
		callToolTip5555('assign_task_to' + a + '' + b + '', 'hide');
	}
});
