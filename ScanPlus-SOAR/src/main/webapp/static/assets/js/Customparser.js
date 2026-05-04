let count = 0;
var searchVal = [];
var dlistpollingHost = "";

window.onload = function() {

	count = 0;
	searchVal = [];
	$('#secondstep_div').hide();
	dlistpollingHost = "";

	jQuery.get('demofortest.txt', function(txt) {
		
		//alert(txt);
	});

}

function showAddfield() {

	$("#modal-COST_LOG").modal("show");

}

function openmodalforaddex() {

	$('#REgex').val('');
	$("#modal-ForAddRegex").modal("show");

}

var finalhtml = "";
var finalhtml1 = "";

function myFunctionname() {

	getlogtypes();

}

function Submit_regex() {
	count = count + 1;

	var REgex = $('#REgex').val();
	var SampleLogData = $('#SampleLogData').val();
	var Addkey = $('#Addkey').val();
	var parser_name = $('#parser_name').val();
	var ruleassignType = $('#ruleassignType').val();

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/CustomParser/CreateGroups";

	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				data : {
					REgex : $('#REgex').val(),
					SampleLogData : SampleLogData
				}

			})
			.done(
					function(data) {

						if (data === "NotRegex" || data === "") {

							var errorMessage = "<span>Regex Is not Valid<span>";
							$("#REgex").tooltip({
								trigger : 'manual',
								placement : 'top',
								title : errorMessage,
								animation : true,
								delay : 1000,
								html : true
							});

							$("#REgex").tooltip('show');

						} else {

							var html = '<tr>';
							html += '<td>' + REgex + '</td>';
							html += '<td>' + Addkey + '</td>';
							html += '<td>' + data + '</td>';
							html += '</tr>';

							finalhtml += html;
							document
									.getElementById("Regular_expression_tableData").innerHTML = finalhtml;

							let lenghthofdrop = dlistpollingHost.length;

							$('#nameId').html(parser_name);
							$('#ruleassignTypeID').html(ruleassignType);

							var html1 = '<tr>';
							html1 += '<td>' + REgex + '</td>';
							html1 += '<td>' + Addkey + '</td>';
							html1 += '<td>' + data + '</td>';
							html1 += '<td>'

							html1 += " <select class='form-control'  id='assign_task_to"
									+ count
									+ "' name='assign_task_to"
									+ count
									+ "'>";
							html1 += '<option selected value="-1">Select</option>';
							for (let x = 0; x < lenghthofdrop; x++) {
								html1 += '<option value="'
										+ dlistpollingHost[x] + '">'
										+ dlistpollingHost[x] + '</option>';
							}

							html1 += '</select>';

							html1 += '</td>'

							html1 += '</tr>';

							finalhtml1 += html1;
							document
									.getElementById("Regular_expression_tableDataForType").innerHTML = finalhtml1;

							$("#modal-ForAddRegex").modal("hide");

							myObject = new Object();
							myObject.REgex = REgex;
							myObject.Addkey = Addkey;
							myObject.data = data;
							myObject.parser_name = parser_name;
							myObject.ruleassignType = ruleassignType;

							searchVal.push(myObject);

						}

					});

}

function Submit_LOGPARS() {

	$('#firststep_div').hide();
	$('#secondstep_div').show();

}

function getlogtypes() {

	var parser_name = $('#parser_name').val();

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/CustomParser/getlogtypes";
	$.ajax({
		type : 'GET',
		url : serviceUrl,
		dataType : 'JSON',
		data : {
			parser_name : parser_name
		}

	}).done(function(data) {

		var pollingHost = data;
	//	console.log("pollingHost data::  " + pollingHost);
		dlistpollingHost = pollingHost.toString().split(",");

		//console.log("Split Data data::  " + dlistpollingHost);

	});

}

function Submit_LOGPARSData() {

	var newsearchVal = [];
	let j = 0;
	for (let i = 1; i <= count; i++) {

		j = i - 1;

		var REgex = searchVal[j].REgex;
		var Addkey = searchVal[j].Addkey;
		var data = searchVal[j].data;
		var parser_name = searchVal[j].parser_name;
		var ruleassignType = searchVal[j].ruleassignType;
		var assign_task_to = $('#assign_task_to' + i).val();
		myObject1 = new Object();

		myObject1.REgex = REgex;
		myObject1.Addkey = Addkey;
		myObject1.data = data;
		myObject1.parsername = parser_name;
		myObject1.ruleassignType = ruleassignType;
		myObject1.Field = assign_task_to;
		newsearchVal.push(myObject1);
	}

//	console.log("main dddatattaa :: " + newsearchVal);
//	console.log("main again dddatattaa :: " + JSON.stringify(newsearchVal));

	var myJSON = JSON.stringify(newsearchVal);

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/CustomParser/SubmitLogData";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		data : "valkeyJsson=" + myJSON + "&count=" + count,
	}).done(

			function(data) {

				swal({
					background : '#191c24',
					title : "Successfull!",
					text : "Playbook Data Inserted!",
					type : "success",
					width : 300,
					showCancelButton : false,
					confirmButtonClass : "btn btn-success",
					cancelButtonClass : "btn btn-danger m-l-10",

					preConfirm : function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
								+ l.pathname.split('/')[1];
						window.location.href = base_url + "/admin/CustomParser"

					}

				})

			});

}