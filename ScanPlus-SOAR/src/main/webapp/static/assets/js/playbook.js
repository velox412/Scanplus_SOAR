function submitA() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/create";
	window.location.href = serviceUrl;

}
$(function() {

	table_data();

});

function table_data() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/listing";

	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'JSON',

	}).done(function(data) {

		$('#Listing').bootstrapTable("destroy");

		$('#Listing').bootstrapTable({

			data : data

		})

		$('#Listing').DataTable({
			language : {

				search : 'Search:',

			},
		}

		);

	}

	);

}

function Editplaybook(sr_no) {

	var finalhtml4 = "";

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/ShowPlaybook";

	$
			.ajax({
				type : 'GET',
				url : serviceUrl,
				dataType : 'JSON',
				data : "sr_no=" + sr_no,
			})
			.done(
					function(data) {

						let length = data.length;

						for (let i = 0; i < length; i++) {

							let length1 = data[i].length;
							if (length % 4 == 0) {
								alert("dff")
							}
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
							html += '<label>Description</label>';
							html += '<input type="text" name="playbook_Dis" class="form-control" placeholder="Description" id="playbook_Dis" style="height: 70px; width: 100%;" value="'
									+ Playbook_Description + '">';
							html += '<br>';

							for (let j = 1; j < length1; j++) {

								var Procedure_name = data[i][j].Procedure_name;
								var Procedure_Number = data[i][j].Procedure_Number;
								var Procedure_detail = data[i][j].Procedure_detail;
								var Procedure_Time = data[i][j].Procedure_Time;

								html += '<span>Step :  ' + Procedure_Number
										+ '</span><br>';
								html += '<label>Procedure Name</label>';
								html += '<input type="text" name="Procedurename" class="form-control" placeholder="Description" id="Procedure_name'
										+ j
										+ '" style="height: 70px; width: 100%;" value="'
										+ Procedure_name + '">';
								html += '<br>'
								html += '<label>Procedure Detail</label>';
								html += '<input type="text" name="Procedurename" class="form-control" placeholder="Description" id="Procedure_detail'
										+ j
										+ '" style="height: 70px; width: 100%;" value="'
										+ Procedure_detail + '">';
								html += '<br>'
								html += '<label>Procedure Time</label>';
								html += '<input type="text" name="Procedurename" class="form-control" placeholder="Description" id="Procedure_Time'
										+ j
										+ '" style="height: 70px; width: 100%;" value="'
										+ Procedure_Time + '">';
								html += '<br><br>';
							}

							html += '</div>';

							html += '<center>';
							html += ' <input type="submit" class="btn btn-primary m-t-10" onclick="update_user_btn('
									+ length1
									+ ',\''
									+ Playbook_name
									+ '\')" name="update_user_btn" value="Update">';
							html += '</center>';

							html += '</div>';
							html += '</div>';
							html += '</div>';

							finalhtml4 += html;

						}

						document.getElementById("playbook_all_show_div").innerHTML = finalhtml4;

					});

	$("#All_playbooks").modal("show");
}

function update_user_btn(length, Playbook_name) {

	var playbook_Dis = $('#playbook_Dis').val();

	var searchVal = [];

	for (let i = 1; i < length; i++) {

		var Procedure_name = $('#Procedure_name' + i + '').val();
		var Procedure_detail = $('#Procedure_detail' + i + '').val();
		var Procedure_Time = $('#Procedure_Time' + i + '').val();

		// console.log("data on update ::: " + Procedure_name + " "+
		// Procedure_detail + " " + Procedure_Time);

		myObject = new Object();
		myObject.Step_number = i;
		myObject.Procedure_name = Procedure_name;
		myObject.Procedure_detail = Procedure_detail;
		myObject.Procedure_Time = Procedure_Time;

		searchVal.push(myObject);

	}

	var myJSON = JSON.stringify(searchVal);

	// console.log(" jasooooooooonnn for update_user_btn data :: " + myJSON);

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/SaveUpdate";

	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				data : "myJSON=" + myJSON + "&playbook_Dis=" + playbook_Dis
						+ "&Playbook_name=" + Playbook_name,
			}).done(

			function(data) {

				swal({
					background : '#191c24',
					title : "Successfull!",
					text : "Updated!",
					type : "success",
					width : 300,
					showCancelButton : false,
					confirmButtonClass : "btn btn-success",
					cancelButtonClass : "btn btn-danger m-l-10",

					preConfirm : function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
								+ l.pathname.split('/')[1];
						window.location.href = base_url
								+ "/Playbook/CreatePlaybook"

					}

				})

				procedure();
			});

}
