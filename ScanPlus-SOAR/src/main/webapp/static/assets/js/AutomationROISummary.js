var dlistpollingHost = "";


var PlaybookAndAction = [
//	{ TopPlaybook: "Phishing Investigations", Action: "15", ExecuteTime: "0.7 sec" },
//	{ TopPlaybook: "Malware Analysis", Action: "10", ExecuteTime: "2.3 sec" },
//	{ TopPlaybook: "Data Breach Response", Action: "19", ExecuteTime: "0.9 sec" },
//	{ TopPlaybook: "Vulnerability Management", Action: "12", ExecuteTime: "0.2 sec" },
//	{ TopPlaybook: "Alert Enrichment", Action: "11", ExecuteTime: "0.3 sec" },
];

var AssetHealth = [
	{ SrNo: "1", Asset: "Tally Server", LastAttempt: "Today at 8:22pm", Status: "Healthy" },
	{ SrNo: "2", Asset: "VSPL-DEV-015", LastAttempt: "Today at 8:22pm", Status: "Warning" },
	{ SrNo: "3", Asset: "SELLS-SERVER-02", LastAttempt: "Today at 8:22pm", Status: "Critical" },
	{ SrNo: "4", Asset: "HR-DEV-124", LastAttempt: "Today at 8:22pm", Status: "Healthy" },
	{ SrNo: "5", Asset: "SUPPORT-DEV-01", LastAttempt: "Today at 8:22pm", Status: "Healthy" },
];



//function getFirstPieChart2aaadabar()
//{
//	Highcharts.chart('bargraph', {
//		chart : {
//			plotBackgroundColor : '#121529',
//			plotBorderWidth : null,
//			plotShadow : false,
//			type : 'bar'
//		},
//
//		title:{
//			text:''
//		},
//
//		tooltip : {
//			pointFormat : '{series.name}: <b>{point.percentage:.1f}</b>'
//		},
//
//		plotOptions : {
//			pie : {
//				allowPointSelect : true,
//				cursor : 'pointer',
//				dataLabels : {
//					enabled : false,
//					format : '<b>{point.name}</b>: {point.percentage:.1f} '
//				}
//			}
//		},
//		exporting :{enabled :false},
//		series : [ {
//			innerSize : '80%',
//
//			name : '',
//			 borderRadius : 5,
//
//			colorByPoint : true,
//			data : [ {
//				name : '1.7k playbooks Executed',
//				y : 75,
//
//			}, {
//				name : '1.9k Action Executed',
//				y : 88
//			} ]
//		} ]
//	});
//
//}
function get() {
	//	alert("get")
	//	alert("sucess")
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/gettopPlaybook";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		// processData: false,
		//				async : true,
		dataType: 'json',
	})
		.done(
			function(data) {
				$('#Table1').DataTable({
					data: data,
//				     scrollX: true,
					 paging: false,
					 lengthChange: false,
					
					info:false,
					paging:false,
					columns: [
						{ title: 'Top Playbook', data: 'TopPlaybook' },
						{ title: 'Action', data: 'Action' },
						{ title: 'Execute Time', data: 'ExecuteTime' },
					],

				});
				$('Table1').dataTable({ dom: 'lrt' });
			})
}

/////////////////////////////////////////////
function getassethealth() {
	//	alert("get")
	//	alert("sucess")
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Soar/getassethealth";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		// processData: false,
		//				async : true,
		dataType: 'json',
	})
		.done(
			function(data) {
				$('#Table3').DataTable({
					data: data,
//					scrollX: true,
					paging: false,
					lengthChange: false,
					columns: [
						{ title: 'Sr_no', data: 'srno'},
						{ title: 'Asset', data: 'Asset'},
						{ title: 'Last_Attempt', data: 'Last_Attempt'},
						{ title: 'Status', data: 'Status'},
					],

				});
				$('Table3').dataTable({ dom: 'lrt' });
			})
}
////////////////////////////////////////////
window.onload = function() {
	get();
	getassethealth();
    getactionreportListing();
	getactionreportListing2();
//	$('#Table3').DataTable({
//		data: AssetHealth,
//		scrollX: true,
//		paging: false,
//		lengthChange: false,
//		columns: [
//			{ title: 'SrNo', data: 'SrNo' },
//			{ title: 'Asset', data: 'Asset' },
//			{ title: 'Last Attempt', data: 'LastAttempt' },
//			{ title: 'Status', data: 'Status' },
//
//		],
//	});
//


//	var eventdata = [{
//		"onclick": "<a onclick='eventDetails11(\"Administrator\");' style=\"\r\n    cursor: pointer;\r\n\">1.7k playbooks Executed</a>",
//		"name": "1.7k playbooks Executed",
//		"y": 75
//	}, {
//		"onclick": "<a onclick='eventDetails11(\"poc\");' style=\"\r\n    cursor: pointer;\r\n\">1.9k Action Executed</a>",
//		"name": "1.9k Action Executed",
//		"y": 88
//	},
//
//	]
//	trialpichartfun(eventdata);


	// spanvalue();
	// getloginuser();
	severityalertcount();
	load_more_click();
	// perhalfpi2();

	//	
	// newspanvalue();
	// newspanvalue();

	spanvalfinal();
	spanvalueagain();
	TimeSaved();
	DollarSaved();
	// setInterval(function() {
	// newspanvalue();
	// }, 8000);

	var rule = $('#rule').val();
	var ip = $('#ip_add').val();
	// alert($('#rule').val())
	var rule = $('#rule').val();
	var ip = $('#ip_add').val();

	if (ip === "all") {
		// alert('if')
		var html2 = '<Center>Top 20 Error messages </Center>';
	}


	document.getElementById("detailsHead").innerHTML = html2;

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboarderrormsglisting";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		// processData: false,
		async: true,
		dataType: 'json',
		data: "ip=" + ip,
	})
		.done(
			function(data) {

				$('#headerspinner').hide();

				var a = $("#windowsAllDetails1")
					.DataTable(
						{

							columns: [
								{
									data: 'msg',
									title: 'Message'
								},
								{
									data: 'ip_address',
									title: 'Log Source'
								},
								{
									data: 'level',
									render: function(data,
										type, row, meta) {

										var per = data
											+ "%";
										if (data > 71) {

											return type === 'display' ?

												'<div class="progress">'
												+ '<div class="progress-bar bg-danger" role="progressbar" style="width: '
												+ per
												+ '" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'
												+ '</div>'

												: data;

										} else if (data > 56
											&& data < 71) {

											return type === 'display' ? '<div class="progress">'
												+ '<div class="progress-bar bg-info" role="progressbar" style="width:'
												+ per
												+ '" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'
												+ '</div>'

												: data;
										} else {
											// alert(false)
											return type === 'display' ? '<div class="progress">'
												+ '<div class="progress-bar bg-warning" role="progressbar" style="width:'
												+ per
												+ '" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'
												+ '</div>'

												: data;
										}
									},
									title: 'Magnitude'
								},

								{
									data: 'count',
									title: 'Count'
								},

							],

							dom: 't',
							pageLength: 20,
							scrollX: true,
							data: data,
							autoWidth: false,
							lengthMenu: [[10, 50, 100, -1],
							[10, 50, 100, "All"]],

							fixedHeader: {
								"header": false,
								"footer": false
							},

							columnDefs: [
								{
									"width": 50,
									"targets": 0
								},
								{

									"targets": [0],

									"render": function(
										data, type,
										full, meta) {
										// alert(data)
										if (data == 'NA'
											|| data == 'na') {
											return '-';
										} else {
											return "<div class='text-wrap width-100'>"
												+ data
												+ "</div>";
										}
									},

								},],
							fixedColumns: true,

						});

				$('#windowsAllDetails1 tbody').on(
					'click',
					'td.details-control',
					function() {
						// alert('ok')

						var tr = $(this).closest('tr');

						// alert(JSON.stringify(tr))
						var row = a.row(tr);
						// alert(row)
						if (row.child.isShown()) {
							tr.next('tr')
								.removeClass('details-row');
							row.child.hide();
							tr.removeClass('shown');
						} else {
							// alert('data')
							row.child(format(row.data())).show();
							tr.next('tr').addClass('details-row');
							tr.addClass('shown');
						}

					});

			})

	$('.timepicker12').timepicker({
		use24hours: true,
		showMeridian: false,
		timeFormat: "HH:mm",
		language: 'en',
		weekStart: 1,
		todayBtn: 0,
		autoclose: 1,
		todayHighlight: 1,
		startView: 1,
		minView: 0,
		maxView: 1,
		forceParse: 0
	});


}



let perticular_count = 20;
let start_count = 0;
let length = 0;

function alert_data(data) {

	length = data.length;
	// alert(length)//18
	let math;
	let math1;
	let j;
	let L;
	let nummm = 0;
	let CRITICALCOUNT = 0;
	let highCOUNT = 0;
	let midiumCOUNT = 0;
	let lowCOUNT = 0;
	let magnitude;
	var html;
	var finalhtml = "";
	let count_mag = 0;

	for (let k = 0; k < length; k++) {

		math1 = data[k].level;
		L = math1 / 100 * 8;
		magnitude = Math.round(L);

		// alert(magnitude)

		if (magnitude == "0" || magnitude == "1" || magnitude == "2") {

			nummm = nummm + 1;

		}

		if (magnitude == "0" || magnitude == "1" || magnitude == "3") {

			lowCOUNT = lowCOUNT + 1;
			// alert(JSON.stringify(lowCOUNT))//16

		}
		if (magnitude == "2") {

			midiumCOUNT = midiumCOUNT + 1;

		}

		if (magnitude == "4" || magnitude == "5" || magnitude == "6") {

			highCOUNT = highCOUNT + 1;

		}
		if (magnitude == "7" || magnitude == "8") {

			CRITICALCOUNT = CRITICALCOUNT + 1;

		}

	}

	if (perticular_count > length) {

		perticular_count = length;

	}

	for (let i = start_count; i < perticular_count; i++) {

		var param = data[i].param;
		var count = data[i].count;
		var date = data[i].date;
		var rule = data[i].rule;
		var sourceip = data[i].sourceip;
		var destionip = data[i].destionip;
		var action = data[i].action;
		var sr_no = data[i].Sr_no;

		math = data[i].level;
		j = math / 100 * 8;
		magnitude = Math.round(j);

		if (magnitude == "0") {

			perticular_count = perticular_count + 1;
			count_mag = count_mag + 1;

		}
		if (magnitude == "1" || magnitude == "2") {

			perticular_count = perticular_count + 1;
			count_mag = count_mag + 1;

		}

		if (magnitude == "5" || magnitude == "6" || magnitude == "4"
			|| magnitude == "3") {

			html = '<div class="col-md-3"  id="' + sr_no + '">';
			html += '<div class="card" style="width: 106%; ">';
			html += '<div class="card-header" style="height: 41px; background: linear-gradient(90deg,#f5700c,#fb9600);">';
			html += '<span class="pull-right clickable" data-effect="fadeOut"><a onclick="closethiscard('
				+ sr_no
				+ ')"><i class="fa fa-times"></i></a></span>';

			html += '<center>';
			html += '</center>';
			html += '</div>';
			html += '<div class="card-body" style="padding: 8%; color: white;">';
			html += '<div class="row">';
			html += '<div class="col-md-3">'
			html += '<h1>' + magnitude
				+ '</h1 style="font-size: 14px;">Level</div>';
			html += '<div class="col-8">';
			html += '<span style="font-size: 20px;font-weight: bold;color: #ff9617;">Rule :  </span><span style="font-size: 18px;color: darkorange;">'
				+ rule + '</span><br>';
			html += '<span style="font-size: 12px;font-weight: bold;">Source ip = </span><span style="font-size: 12px;">'
				+ sourceip + '</span>';
			html += '<br><span style="font-size: 12px;font-weight: bold;">Destination Ip = </span><span style="font-size: 12px;">'
				+ destionip
				+ '</span><br><span style="font-size: 12px;font-weight: bold;">Parameter = </span><span style="font-size: 12px;">'
				+ param + '</span>';
			html += '</div>';
			html += '</div>';
			html += '</div>';
			html += '<div class="card-footer" style="height: 47px;padding: 10px;">';
			/*
			 * html += '<a href="#" class="btn btn-primary"
			 * style="background-color: #54c062b5; border: none;"
			 * onclick="addtocase(\'' + rule + '\')">Add to instance</a>&nbsp;<a
			 * href="#" style="font-size: 13px;" onclick="SmartAction(\'' + rule +
			 * '\',\'' + sr_no + '\')">Smart Action</a>';
			 */
			html += '<a href="#" class="btn btn-primary" style="background-color: #54c062b5; border: none;" onclick="addtocase(\''
				+ rule
				+ '\')">Add to instance</a>&nbsp;<a href="#" style="font-size: 13px;" onclick="SmartAction(\''
				+ rule + '\',\'' + sr_no + '\')"></a>';
			html += '</div>';

			html += '</div>';
			html += '</div>';

			finalhtml += html;
		}

		if (magnitude == "7" || magnitude == "8") {

			html = '<div class="col-md-3"  id="' + sr_no + '">';
			html += '<div class="card" style="width: 106%; ">';
			html += '<div class="card-header" style="height: 41px; background: linear-gradient(90deg,#d22824,#da3a36);">';

			html += '<span class="pull-right clickable" data-effect="fadeOut"><a onclick="closethiscard('
				+ sr_no
				+ ')"><i class="fa fa-times"></i></a></span>';

			html += '<center>';
			html += '</center>';
			html += '</div>';
			html += '<div class="card-body" style="padding: 8%; color: white;">';
			html += '<div class="row">';
			html += '<div class="col-md-3">';
			html += '<h1>' + magnitude
				+ '</h1 style="font-size: 14px;">Level</div>';
			html += '<div class="col-8">';
			html += '<span style="font-size: 20px;font-weight: bold;color: #f75037de;">Rule :  </span><span style="font-size: 18px;color: #ff4529;">'
				+ rule + '</span><br>';
			html += '<span style="font-size: 12px;font-weight: bold;">Source ip = </span><span style="font-size: 12px;">'
				+ sourceip + '</span>';
			html += '<br><span style="font-size: 12px;font-weight: bold;">Destination Ip = </span><span style="font-size: 12px;">'
				+ destionip
				+ '</span><br><span style="font-size: 12px;font-weight: bold;">Parameter = </span><span style="font-size: 12px;">'
				+ param + '</span>';
			html += '</div>';
			html += '</div>';
			html += '</div>';
			html += '<div class="card-footer" style="height: 47px;padding: 10px;">';
			html += '<a href="#" class="btn btn-primary" style="background-color: #54c062b5; border: none;" onclick="addtocase(\''
				+ rule
				+ '\')">Add to instance</a>&nbsp;<a href="#" style="font-size: 13px;" onclick="SmartAction(\''
				+ rule + '\',\'' + sr_no + '\')"></a>';

			html += '</div>';

			html += '</div>';
			html += '</div>';

			finalhtml += html;
		}

	}
	perticular_count = perticular_count - count_mag;

	document.getElementById("alert_data_div").innerHTML = finalhtml;
	$('#headerspinnerrrrrrr').hide();
	length = length - nummm;
	$("#alert_count_data").html(length);
	$('#headerspinner9').hide();
}

function load_more_click() {



	/* start_count=perticular_count; */
	perticular_count = perticular_count + 20;
	if (perticular_count >= length) {
		perticular_count = length;

	}

	var ip = $('#ip_add').val();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	// var serviceUrl = base_url + "/dashboard/dashboardlisting2";
	var serviceUrl = base_url + "/dashboard/dashboardlisting2";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		// processData: false,
		async: true,
		dataType: 'json',
		data: "ip=" + ip,
	}).done(function(data) {
		// alert(JSON.stringify(data))

		alert_data(data);
		//$('#headerspinner9').hide();

	});

}

var data_playbook_json_final = [];


function Add_playbook(rule) {

	window.location.href = "/SecureIT-SIEM/Playbook/create?name=" + rule + "";

}

function Show_all_playbook() {

	var finalhtml4 = "";
	var finalhtml7 = "";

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

				let length = data.length;

				for (let i = 0; i < length; i++) {

					let length1 = data[i].length;

					var Playbook_name = data[i][0].Playbook_name;
					var Playbook_Description = data[i][0].Playbook_Description;
					var Update_time = data[i][0].Update_time;

					var html = '<div class="nirvana-card-color card" style="width: 100%;overflow-x: auto; overflow-y: auto;" >';
					html += '<div class="nirvana-card-color card-header">';
					html += '<div class="row">';
					html += '<div class="col-md-5">';

					html += '<h4 class="nirvana-summary-title" style="color: #e97531;">'
						+ Playbook_name + '</h4>';
					html += '</div>';
					html += '<div class="col-md-2">';
					html += '<a style="margin-left: 403%;" data-toggle="collapse" data-target="#playbook_all_data_table_div'
						+ i
						+ '" aria-expanded="false" aria-controls="playbook_all_data_table_div'
						+ i
						+ '"><i class="fa fa-plus-square" aria-hidden="true"></i></a>';
					html += '</div>';
					html += '</div></div>';

					html += '<div class="collapse" id="playbook_all_data_table_div'
						+ i + '">';
					html += '<div class="card-body">';
					html += '<div>';
					html += '<table class="table table-bordered table-striped" id="Listing" style="width: 97%;">';
					html += '<thead><tr>';
					html += '<th>Step Number</th>';
					html += '<th>Procedure name</th>';
					html += '<th>Detail</th>';
					html += '<th>Time Needed</th></tr>';

					for (let j = 1; j < length1; j++) {

						var Procedure_name = data[i][j].Procedure_name;
						var Procedure_Number = data[i][j].Procedure_Number;
						var Procedure_detail = data[i][j].Procedure_detail;
						var Procedure_Time = data[i][j].Procedure_Time;

						html += '<tr>'
						html += '<td >' + Procedure_Number + '</td>';
						html += '<td >' + Procedure_name + '</td>';
						html += '<td >' + Procedure_detail + '</td>';
						html += '<td >' + Procedure_Time + '</td></tr>';

					}

					html += '</thead></table></div></div>';
					html += '</div>';
					html += '</div>';

					finalhtml4 += html;

				}

				document.getElementById("playbook_all_show_div").innerHTML = finalhtml4;

			});

	$("#All_playbooks").modal("show");
}

function myFunction() {
	var input, filter, cards, cardContainer, h4, title, i;
	input = document.getElementById("myFilter");
	filter = input.value.toUpperCase();
	cardContainer = document.getElementById("playbook_all_show_div");
	cards = cardContainer.getElementsByClassName("card");
	for (i = 0; i < cards.length; i++) {
		title = cards[i].querySelector(".card-header h4.nirvana-summary-title");
		if (title.innerText.toUpperCase().indexOf(filter) > -1) {
			cards[i].style.display = "";
		} else {
			cards[i].style.display = "none";
		}
	}
}

function assign_task(i) {

	var assigntaskto = $('#assign_task_to' + i + '').val();

	var final_playbook_task = JSON.stringify(data_playbook_json_final[i]);

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/playbook_task_assign";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		data: "final_playbook_task=" + final_playbook_task + "&assigntaskto="
			+ assigntaskto,

	})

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

		var pollingHost = data;

		dlistpollingHost = pollingHost.toString().split(",");

	});
}

function addtocase(rule) {

	$('#case_Name').val(rule);

	$("#Addcase").modal("show");

}

$('#Submit_case').click(function() {

	if (!checkuserform()) {
		event.preventDefault();
	} else if (checkuserform()) {
		Submitcase777();
	}
}).show();

function Submitcase777() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/SaveCases";

	$.ajax(
		{
			type: 'POST',
			url: serviceUrl,
			data: "case_Name=" + $('#case_Name').val() + "&case_priority="
				+ $('#case_priority').val() + "&case_Name_duetime="
				+ $('#case_Name_duetime').val() + "&case_summery="
				+ $('#case_summery').val(),
		}).done(

			function(data) {

				swal({
					background: '#191c24',
					title: "Successfull!",
					text: "Success!",
					type: "success",
					width: 300,
					showCancelButton: false,
					confirmButtonClass: "btn btn-success",
					cancelButtonClass: "btn btn-danger m-l-10",

					preConfirm: function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
							+ l.pathname.split('/')[1];
						window.location.href = base_url
							+ "/dashboard/SecurityDashboard"
					}

				})
			});

}

function Show_all_cases() {
	window.location.href = "/SecureIT-SIEM/Playbook/ShowAllCases";
}

var SmartActiondata = "";

function SmartAction(rule, sr_no) {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/SmartAction";

	$
		.ajax({
			type: 'GET',
			url: serviceUrl,
			dataType: 'JSON',
			data: "rule1=" + rule + "&sr_no=" + sr_no,
		})
		.done(
			function(data) {

				SmartActiondata = data;

				if (data[0] == "error") {

					var finalhtml5 = "";
					document.getElementById("card121").innerHTML = finalhtml5;

					$("#SmartAction").modal("show");

				} else {
					var finalhtml5 = "";

					let length = data.length;

					for (let i = 0; i < length; i++) {
						// alert(length);

						var Threat1 = data[i][0].Threat;
						var SmartAction2 = data[i][0].SmartAction;
						var Approved = data[i][0].Approved;
						// alert(Approved);

						var html = '<div class="card">';
						html += '<div class="card-body">';
						html += '<h4 class="card-title" style="margin-left: -28%;">'
							+ SmartAction2 + '</h4>';
						html += '<div class="box-body">';

						html += '<hr>';

						/* html += '<h3>Add Item To List</h3>'; */
						html += '<br><span style="font-size: 12px;font-weight: bold;">Threat = </span><span style="font-size: 12px;">'
							+ Threat1
							+ '</span><br><span style="font-size: 12px;font-weight: bold;">SmartAction = </span><span style="font-size: 12px;">'
							+ SmartAction2 + '</span>';

						html += '<hr>';
						html += '<span style="font-size: 15px;font-weight: bold;color: #f75037de;">Execution Target :  </span><span>EM</span><br>';
						html += '<span style="font-size: 15px;font-weight: bold;color: #f75037de;">Execution Time(ms) :  </span><span>574</span><br>';
						html += '<span style="font-size: 15px;font-weight: bold;color: #f75037de;">Standard Out :  </span><br>';

						html += '<span style="font-size: 15px;font-weight: bold;color: #f75037de;">Standard Error:  </span><br><br>';

						// If Approved true
						// Approved Button
						if (Approved == true) {
							html += '<button class="btn btn-success m-t-10" id="submitdevice"  name="submitdevice">Approved</button>&nbsp;&nbsp;';
							// alert("in true");
						}
						// Else
						// Approve Task
						else {
							html += '<button class="btn btn-primary m-t-10 pushme-with-color" id="submitdevice"  name="submitdevice" onclick="insertapprove('
								+ i
								+ ','
								+ sr_no
								+ ')">Approve Task</button>&nbsp;&nbsp;';
						}

						html += '<input type="button" class="btn btn-primary m-t-10" id="resetid"  name="resetid" value="Deny">';
						html += '</div>';
						html += '</div>';
						html += '</div>';
						html += '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp'
						finalhtml5 += html;

					}

					document.getElementById("card121").innerHTML = finalhtml5;

					$(".pushme-with-color").click(function() {
						$(this).text("Approved");
						$(this).addClass("btn-success");
						$(this).removeClass("btn-primary");

						$('#submitdevice').attr('disabled', true);
					});
				}
			});

	$("#SmartAction").modal("show");
}
function insertapprove(i, sr_no) {

	var Threat4 = SmartActiondata[i][0].Threat;
	var SmartAction4 = SmartActiondata[i][0].SmartAction;

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/InsertApprove";

	$.ajax(
		{
			type: 'POST',
			url: serviceUrl,
			data: "threatt=" + Threat4 + "&smartactionn=" + SmartAction4
				+ "&sr_no=" + sr_no,
		}).done(function(data) {

			if (data === "success") {


			}

			else {
				// alert("inside error")

				swal({
					// title: "Unsuccessfull Send!",

					background: '#191c24',
					text: "Not inserted!",
					type: "error",
					width: 300,

					// showCancelButton: !0,
					confirmButtonClass: "btn btn-danger",
					cancelButtonClass: "btn btn-danger m-l-10",
					confirmButtonText: "OK",
					preConfirm: function() {
						location.reload();

					}
				})

			}

		});
}

function spanvalue() {

}

function onclickthreattab() {

	load_more_click();

}

function perhalfpi2() {

	$(function() {
		$('#perhalfpi1').highcharts({
			credits: {
				enabled: false
			},
			exporting: {
				enabled: false
			},
			title: {
				text: ''
			},
			chart: {
				type: 'gauge',
				plotBackgroundColor: null,
				plotBorderWidth: 0,
				plotShadow: false,
				height: 180,

			},
			plotOptions: {
				pie: {
					allowPointSelect: true,
					cursor: 'pointer',
					dataLabels: {
						enabled: false,
					},
					/*
					 * startAngle : -90, endAngle : 32, center : [ '2%', '2%' ]
					 */
					startAngle: -90,
					endAngle: 90,
					center: ['30%', '50%']
				}
			},
			tooltip: {
				pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>'
			},
			series: [{
				colors: ['#ff0000', '#212442'],
				borderColor: ['#ff0000', '#212442'],
				type: 'pie',
				name: 'Percent Of reduction',
				innerSize: '75%',
				data: [['35 %', 35], ['65', 65],

				]
			}]
		});
	});

}

function ConvertToTableDestinationIP69(jData) {
	// alert(JSON.stringify(jData));
	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for (var index in arrJSON[0]) {
		if (index === "name1") {
			index = "Regions";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "Count") {
			index = "Count";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "latLng") {
		}
		if (index === "name") {
		}

	}
	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {

		var $tableTr = $('<tr class="customeTable"/>');
		for (var index in arrJSON[i]) {

			if (index === "latLng" || index === "name") {
			} else {
				$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
			}

		}
		$table.append($tableTr);

	}

	$('#map').append($table);
}
var a;
function closethiscard(srno) {

	swal({
		background: '#191c24',
		title: "Are you sure?",
		text: "Do you want to Start Process ?",
		type: "warning",
		width: 350,
		height: 200,
		showCancelButton: !0,
		confirmButtonClass: "btn btn-success",
		cancelButtonClass: "btn btn-danger m-l-10",
		confirmButtonText: "Yes",
		input: 'text',
		inputAttributes: {
			autocapitalize: 'off'
		},
	}).then(
		function() {
			var msg = $('.swal2-input').val();

			var a = srno;

			$('#' + srno + '').toggleClass('visuallyhidden');

			setTimeout(function() {

				$('#' + srno + '').removeClass('visuallyhidden').addClass(
					'hidden')
				length = length - 1;
				$("#alert_count_data").html(length);

			}, 1000);

			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
			var serviceUrl = base_url + "/dashboard/SAVE";
			$.ajax({
				type: 'POST',
				url: serviceUrl,
				data: "srno=" + a + "&msg=" + msg,

			}).done(function(data) {
				$('#spinnertest').hide();
				// alert(data === "success")
				if (data === "success") {
					// alert("inside success")
				}

			});

		});

}


function spanvalfinal() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboardevent";
	$.ajax({
		url: serviceUrl,
		type: 'post',
		dataType: 'json',
		data: "ip=" + "all",
	}).done(
		function(data) {

			var x = 1234567890223;
			data = data[0].toString();

			var lastThree = data.substring(data.length - 3);
			var otherNumbers = data.substring(0, data.length - 3);
			if (otherNumbers != '')
				lastThree = ',' + lastThree;
			var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",")
				+ lastThree;

			if (res === "") {
				$('#ThreatCountSpan').text("1,773");
			} else {
				$('#ThreatCountSpan').text("1,773");
			}
			$('#headerspinner').hide();

		});

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/distinctsourceipdestip";
	$.ajax({
		url: serviceUrl,
		type: 'post',
		dataType: 'json',
		// data : "ip=" + "all",
	}).done(function(distinctsourceipdestip1) {



		var sourceCountSpan = distinctsourceipdestip1[0][0];
		var objectcountspan = distinctsourceipdestip1[1][0];
		$('#sourceCountSpan').text("0m");
		$('#TargetCountSpan').text("2.6");
		$('#headerspinner1').hide();

		$('#headerspinner6').hide();
	});

}


function TimeSaved() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboardevent";
	$.ajax({
		url: serviceUrl,
		type: 'post',
		dataType: 'json',
		data: "ip=" + "all",
	}).done(
		function(data) {
			$('#headerspinner1').hide();
			var x = 1234567890223;
			data = data[0].toString();

			var lastThree = data.substring(data.length - 3);
			var otherNumbers = data.substring(0, data.length - 3);
			if (otherNumbers != '')
				lastThree = ',' + lastThree;
			var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",")
				+ lastThree;

			if (res === "") {
				$('#timesaved').text("26d");
			} else {
				$('#timesaved').text("26d");
			}


		});

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/distinctsourceipdestip";
	$.ajax({
		url: serviceUrl,
		type: 'post',
		dataType: 'json',
		// data : "ip=" + "all",
	}).done(function(distinctsourceipdestip1) {



		var sourceCountSpan = distinctsourceipdestip1[0][0];
		var objectcountspan = distinctsourceipdestip1[1][0];
		$('#sourceCountSpan').text("0m");
		$('#TargetCountSpan').text("2.6");
		$('#headerspinner1').hide();

		$('#headerspinner6').hide();
	});

}


function DollarSaved() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboardevent";
	$.ajax({
		url: serviceUrl,
		type: 'post',
		dataType: 'json',
		data: "ip=" + "all",
	}).done(
		function(data) {

			var x = 1234567890223;
			data = data[0].toString();

			var lastThree = data.substring(data.length - 3);
			var otherNumbers = data.substring(0, data.length - 3);
			if (otherNumbers != '')
				lastThree = ',' + lastThree;
			var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",")
				+ lastThree;

			if (res === "") {
				$('#dollarsaved').text("433,60");
			} else {
				$('#dollarsaved').text("433,60");
			}
			$('#headerspinner').hide();

		});

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/distinctsourceipdestip";
	$.ajax({
		url: serviceUrl,
		type: 'post',
		dataType: 'json',
		// data : "ip=" + "all",
	}).done(function(distinctsourceipdestip1) {



		var sourceCountSpan = distinctsourceipdestip1[0][0];
		var objectcountspan = distinctsourceipdestip1[1][0];
		$('#sourceCountSpan').text("0m");
		$('#TargetCountSpan').text("2.6");
		$('#headerspinner1').hide();

		$('#headerspinner6').hide();
	});

}

function spanvalueagain() {

	// alert("in spanvalue")

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/eventcount4";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json'
	}).done(function(eventcount1) {

		var b = eventcount1;

		spanvaluenewput(b);

	});

}

function spanvaluenewput(b) {


	var objectcountspan = b;


	$('#objectcountspan').text("0m");

	$('#headerspinner2').hide();


}
function severityalertcount() {

	var ip = $('#ip_add').val();// all

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	// var serviceUrl = base_url + "/dashboard/dashboardlisting2";
	var serviceUrl = base_url + "/dashboard/dashboardlisting3";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		// processData: false,
		async: true,
		dataType: 'json',
		data: "ip=" + ip,
	}).done(function(data) {
		//console.log("dsds  " + JSON.stringify(data))

		var lowCOUNT = data[0][0][0];
		var midiumCOUNT = data[0][1];
		var highCOUNT = data[0][2];
		var CRITICALCOUNT = data[0][3];
		//
		//		console.log(lowCOUNT);
		//		console.log(CRITICALCOUNT);

		if (CRITICALCOUNT === "" || CRITICALCOUNT === " ") {

			CRITICALCOUNT = 0;
		}
		if (highCOUNT === "" || highCOUNT === " " || highCOUNT === null) {

			highCOUNT = 0;
		}
		if (midiumCOUNT === "" || midiumCOUNT === " " || midiumCOUNT === null) {

			midiumCOUNT = 0;
		}
		if (lowCOUNT === "" || lowCOUNT === " " || lowCOUNT === null) {

			lowCOUNT = 0;
		}

		$('#CriticalAlertCount').text(CRITICALCOUNT);
		$('#headerspinner3').hide();
		$('#HighAlertCount').text(highCOUNT);
		$('#headerspinner4').hide();
		$('#MediumAlertCount').text(midiumCOUNT);
		$('#headerspinner5').hide();
		$('#LowAlertCount').text(lowCOUNT);
		$('#headerspinner7').hide();

	});

}
var callToolTipCreateUser = function(fieldName, status) {

	if (fieldName == "case_Name_duetime") {
		var errorMessage = "<span>Please Enter Due Date<span>";
	} else if (fieldName == "case_summery") {
		var errorMessage = "<span>Please Enter Summary<span>";
	}

	$("#" + fieldName).tooltip({
		trigger: 'manual',
		placement: 'top',
		title: errorMessage,
		animation: true,
		delay: 1000,
		html: true
	});

	if (status == "show") {

		$("#" + fieldName).tooltip('show');

	} else {
		$("#" + fieldName).tooltip('hide');
	}

}
var checkuserform = function() {

	indexError = 0;

	if ($('#case_Name_duetime').val().trim() === '') {
		callToolTipCreateUser('case_Name_duetime', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#case_summery').val().trim() === '') {
		callToolTipCreateUser('case_summery', 'show');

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

// focus out
$('#case_Name_duetime').on('focusout', function() {
	var usertype = $('#case_Name_duetime').val();

	if (usertype == "") {
		callToolTipCreateUser('case_Name_duetime', 'show');
	} else {
		callToolTipCreateUser('case_Name_duetime', 'hide');
	}
});
$('#case_summery').on('focusout', function() {
	var usertype = $('#case_summery').val();

	if (usertype == "") {
		callToolTipCreateUser('case_summery', 'show');
	} else {
		callToolTipCreateUser('case_summery', 'hide');
	}
});



//donut Graph
function trialpichartfun(eventdata) {
	var legendData;


	legendData = eventdata;
	if ($("#pieChartevent").length) {
		var pieCharteventCanvas6 = $("#pieChartevent").get(0).getContext("2d");
		var i;
		var text1;
		var all = new Array();
		var name = new Array();
		for (i = 0; i < eventdata.length; i++) {
			// text1 = dest_portdata[i]['y'] ;

			all[i] = eventdata[i]['y'];
			name[i] = eventdata[i]['name'] + ' (' + eventdata[i]['y'] + ')'
		}
		var doughnutPiehostData7 = {
			indexLabel: "#percent%",
			innerRadius: "10%",
			indexLabelPlacement: "inside",
			datasets: [{
				data: all,
				backgroundColor: [

					// test 'rgba(214, 213, 168, 0.9)',

					'rgb(	112, 204, 220)', 'rgba(220, 38, 127, 255)',
					'rgba(149, 209, 60,255)', 'rgba(60,109,240,255)',
					'rgba(18, 163, 180, 255)', 'rgba(47, 75, 124, 255)',
					'rgba(137, 162, 246, 255)', 'rgba(55, 157, 60, 255)',
					'rgba(0, 65, 68, 255)', 'rgba(249, 93, 106, 255)',

				],
				borderColor: [

					'rgba(	112, 204, 220, 0.5)', 'rgba(220, 38, 127, 0.5)',
					'rgba(149, 209, 60,0.5)', 'rgba(60,109,240,0.5)',
					'rgba(18, 163, 180, 0.5)', 'rgba(47, 75, 124, 0.5)',
					'rgba(137, 162, 246, 0.5)', 'rgba(55, 157, 60, 0.5)',
					'rgba(0, 65, 68, 0.5)', 'rgba(249, 93, 106, 0.5)',

				],

			}],

			labels: name
		};
		var pieChartevent = new Chart(
			pieCharteventCanvas6,
			{
				type: 'doughnut',
				data: doughnutPiehostData7,

				options: {
					cutout: '80%',
					radius: '90%',
					aspectRatio: 2,
					responsive: false,
					maintainAspectRatio: false,
					animation: {
						animateScale: true,
						animateRotate: true,

					},

					plugins: {
						legend: {
							display: false,
							position: "right",

							labels: {
								fontColor: "white",
								fontSize: 12,
								usePointStyle: true,
								boxWidth: 6,

							},
							onClick: function(event, legendItem) {
								// alert('ok')
								// alert(e)

								var myJSON = JSON.stringify(legendItem);
								// alert(myJSON)
								var s = legendItem['text'];
								var s2 = s.indexOf("(");
								var res = s.substring(0, s2);
								// alert(res)
								onclickInfo("impact_host", s);
							},
						},
						title: {
							display: false,
							position: "top",
							fontSize: 23,
							fontColor: "white"
						},
						tooltips: {
							custom: function(tooltip) {
								if (!tooltip)
									return;
							},

						},

						onHover: function(event, elements) {
							$("#pieChartevent").css("cursor",
								elements[0] ? "pointer" : "default");
						},
						onClick: function(e) {
							var activePoints = pieChartevent
								.getElementsAtEvent(e);
							// var myJSON =
							// JSON.stringify(pieChartdevicetypeevent.getElementsAtEvent(e));
							// alert(activePoints[0])
							if (activePoints[0]) {
								var chartData = activePoints[0]['_chart'].config.data;
								var idx = activePoints[0]['_index'];
								// alert(idx)
								var label = chartData.labels[idx];
								var value = chartData.datasets[0].data[idx];

								var url = "http://example.com/?label="
									+ label + "&value=" + value;
								// console.log(url);
								// alert(url);
								onclickInfo("impact_host", label);
							}
						}

					}
				},

			});

		ConvertToTableEvent(legendData);


		if (pieChartevent.data.datasets[0].data[0] === undefined) {
			new Chart(document.getElementById('pieChartevent'), {
				type: 'pie',
				data: {

					datasets: [{
						backgroundColor: ['rgba(255,255,255,0)', // #4765a0.

						],

						data: [1]
					}]
				},
				options: {
					title: {
						display: false,
						text: 'no data'
					}
				}
			});
		}
	}
	$('#headerspinner6').hide();
}

function ConvertToTableEvent(jData) {

	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for (var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Action Name";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Count";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "name") {

		}

	}

	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for (var index in arrJSON[i]) {
			if (index === "name") {

			} else {
				$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
			}
		}
		$table.append($tableTr);
	}

	$('#legendTableevent').append($table);

	legendTableeventunique(jData);
}

function legendTableeventunique(jData) {

	var arrJSON = typeof jData != 'object' ? JSON.parse(jData) : jData;
	var $table = $('<table class="customeTable" style="width=100%;"/>');
	var $headerTr = $('<tr class="customeTable"/>');

	for (var index in arrJSON[0]) {
		if (index === "onclick") {
			index = "Action Name";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "y") {
			index = "Count";
			$headerTr.append($('<th class="customeTable"/>').html(index));
		} else if (index === "name") {

		}

	}

	$table.append($headerTr);
	for (var i = 0; i < arrJSON.length; i++) {
		var $tableTr = $('<tr class="customeTable"/>');
		for (var index in arrJSON[i]) {
			if (index === "name") {

			} else {
				$tableTr.append($('<td class="customeTable"/>').html(
					arrJSON[i][index]));
			}
		}
		$table.append($tableTr);
	}

	$('#legendTableeventunique').append($table);

}











function getactionreportListing() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	serviceUrl = base_url + "/dashboard/getExecutedPlaybooksActionListing";
	$.ajax({

		url : serviceUrl,
		type : 'GET',
		dataType : 'json'

	}).done(function(data) {

		console.log(data);
		var table = $('#Table4').DataTable({
			"columns": [
		        {
		            "data": "Action",
		            "title": "Action Name"
		        },
		        {
		            "data": "Count",
		            "title": "Count"
		        }
		    ],
//			lengthChange : false,
			pageLength : 5,
			data : data,
			destroy : true,
			 scrollCollapse: true,
		     ordering: true,
		     scrollX: true,
		     scrollY: true,
		 
			"bPaginate": false,
		    "bLengthChange": true,
		    "bFilter": true,
		    "bInfo": false,
		    "bAutoWidth": false,
			scrollX:true,
			info:false,
			paging:false,
//			searching : false
		});
		
	});

}




function getactionreportListing2(){

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/getExecutedPlaybooksActionListing";  //
	
	
	$.ajax({
		url: serviceUrl,
		type: 'GET',
		dataType: 'JSON',
		success: function(data) {
//			alert(JSON.stringify(data))
			// category
			var xValues = ["Block IP", "Unblock IP", "Block Account", "Unblock Account" , "Application Whitelist", "Application Blacklist"];
			var yValues = [data[3]['Count'], data[5]['Count'],data[2]['Count'],data[4]['Count'],data[1]['Count'],data[0]['Count']];
			var barColors = ["#b91d47", "#00aba9", "#0d0dff","#FFD700","#FF00FF","#00cc00"];

            const myChart = new Chart("pieChartevent", {
            type: "doughnut",
            data: {
                labels: xValues,
                datasets: [{
                    backgroundColor:[

						// test 'rgba(214, 213, 168, 0.9)',

						'rgba(	112, 204, 220, 255)',
								'rgba(220, 38, 127, 255)',
								'rgba(149, 209, 60,255)',
								'rgba(60,109,240,255)',
								'rgba(18, 163, 180, 255)',
								'rgba(47, 75, 124, 255)',
								'rgba(137, 162, 246, 255)',
								'rgba(55, 157, 60, 255)',
								'rgba(0, 65, 68, 255)',
								'rgba(249, 93, 106, 255)',

						],
						borderColor : [

						'rgba(	112, 204, 220, 0.5)',
								'rgba(220, 38, 127, 0.5)',
								'rgba(149, 209, 60,0.5)',
								'rgba(60,109,240,0.5)',
								'rgba(18, 163, 180, 0.5)',
								'rgba(47, 75, 124, 0.5)',
								'rgba(137, 162, 246, 0.5)',
								'rgba(55, 157, 60, 0.5)',
								'rgba(0, 65, 68, 0.5)',
								'rgba(249, 93, 106, 0.5)',

						],
						 data: yValues
                }],
            },
            options: {
                cutout: '80%',
                radius: '90%',
                aspectRatio: 1.5,
                responsive: false,
                maintainAspectRatio: false,
                onClick: function (event, elements) {
                    if (elements && elements.length > 0) {
                        const clickedElement = elements[0];
                        const label = myChart.data.labels[clickedElement.index];
                        const data = myChart.data.datasets[0].data[clickedElement.index];
                        // Replace this with your desired logic
                    //    alert(`Clicked: ${label} - Count: ${data}`);
                 //       alert(label+":"+label);
                        
                        ipAddresslistingdata(label)
                    }
                },
                animation: {
                    animateScale: true,
                    animateRotate: true,
                },
                plugins: {
                    legend: {
                        labels: {
                            usePointStyle: true,
                            generateLabels: (chart) => {
                                const datasets = chart.data.datasets;
                                return datasets[0].data.map((data, i) => ({
                                    text: `${chart.data.labels[i]}:  ${data}`,
                                    fillStyle: datasets[0].backgroundColor[i],
                                }))
                            }
                        },
                        position: 'bottom',
                        display: false
                    }
                }
            }
        });	
	}
	});
}




function ipAddresslistingdata(label)
{
// alert(label)
var l = window.location;
 	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
 	var serviceUrl = base_url + "/dashboard/executedActionListing";
 	$.ajax({
        url: serviceUrl,
        type: 'GET',
        dataType: 'json',
        data : 'action='+ label ,
        success: function (list) {	 
	 setTimeout(function(){   		
        	$('#ipAddresslistingdataTable').DataTable({  
        lengthChange: false,
        pageLength: 5,
        data: list,
        scrollCollapse: true,
        paging: true,
        searching: true,
        ordering: true,
        scrollX: true,
        scrollY: true,
        destroy: true     	    		 		       					      
        	});
        	} ,500)
         	$("#modelviewIpAddresslistingdata").modal('show');       	      	
        } 
     });			
}





   

	