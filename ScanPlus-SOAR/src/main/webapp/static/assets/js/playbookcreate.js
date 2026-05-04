$(function() {
	
	Procedure_count=1;
	count = 0;

});

let Procedure_count=1;
function create_procedure() {
	

	$('#Procedure_Number').val(Procedure_count);
	$("#modal-Procedure").modal("show");
	

}

var finalhtml="";
var searchVal = [];
let count = 0;
var due_time="";


$('#submit_procedure').click(function() {
	
	
	if (!checkuserform()) {
		event.preventDefault();
	}else if (checkuserform()) {
		add_procedure();
	}
}).show();

	
function add_procedure(){

	var Procedure_name = $('#Procedure_name').val();
	let Days = $('#Days').val();
	let Hrs = $('#Hrs').val();
	let Minutes = $('#Minutes').val();
	var Procedure_Number = Procedure_count;
	var Procedure_Details = $('#Procedure_Details').val();

	
	

	if (Days == "") {

	} else {
		
		due_time= Days+"Days";

	}
	if (Hrs == "") {

	} else {
		
		due_time+=" "+Hrs+"hrs";

	}
	if (Minutes == "") {

	} else {
		
		due_time+=" "+Minutes+"min";
	}
	
	
	
	var html ='<tr>';
	html+='<td>'+Procedure_Number+'</td>';
	html+='<td>'+Procedure_name+'</td>';
	html+='<td>'+Procedure_Details+'</td>';
	html+='<td>'+due_time+'</td>';
	html+='</tr>';
	
	finalhtml += html;
	document.getElementById("tabledata_procedure").innerHTML = finalhtml;
	
	
	$("#modal-Procedure").modal("hide");
	Procedure_count=Procedure_count+1;
	count=count+1;
	
	
	var Procedure_Number_1 = Procedure_Number.toString();
	myObject = new Object();
	myObject.Procedure_Number = Procedure_Number;
	myObject.Procedure_name = Procedure_name;
	myObject.Procedure_Details = Procedure_Details;
	myObject.due_time = due_time;
	
	searchVal.push(myObject);
	
	
	//console.log("jason data for modal  ::: "+searchVal);
		
	
}
	


$('#submit-user').click(function() {
	if (!checkuserform()) {
		event.preventDefault();
	}else if (checkuserform()) {
		submit_user77();
	}
}).show();
 function submit_user77(){
	 
	 var legendDestination;
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceUrl = base_url + "/Playbook/SaveCreatePlaybook";

		$
				.ajax({
					type : 'POST',
					url : serviceUrl,
					data :"playbookname=" + $('#playbook_name').val() + "&playbookDis="
					+ $('#playbook_Dis').val(),
				}).done(
						
						function(data) {
							
							 swal({
							        background:'#191c24',
						            title:"Successfull!",
						            text:"Playbook Data Inserted!",
						            type:"success",
						            width: 300,
						            showCancelButton:false,
                                 confirmButtonClass:"btn btn-success",
                                 cancelButtonClass:"btn btn-danger m-l-10",
                                 
                                 preConfirm : function() {
     									var l = window.location;
     									var base_url = l.protocol + "//" + l.host + "/"
     											+ l.pathname.split('/')[1];
     									window.location.href = base_url
     											+ "/Playbook/create"

     								}
                                 	
                                 
							 	})
							
							
							procedure();
						});
 }
function procedure(){
	
	var count1 = count;
	var myJSON =  JSON.stringify(searchVal);
	
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceUrl = base_url + "/Playbook/procedure";
		
		$
				.ajax({
					type : 'POST',
					url : serviceUrl,
					data :"playbookname=" + $('#playbook_name').val() + "&playbookDis="
					+ $('#playbook_Dis').val() +"&valkeyJsson="+myJSON +"&count="+count1,
				})
	 
 }
var callToolTipCreateUser = function(fieldName, status) {


	if (fieldName == "Procedure_name") {
		var errorMessage = "<span>Please Enter Procedure Name<span>";
	} else if (fieldName == "Days") {
		var errorMessage = "<span>Please Enter Days<span>";
	} else if (fieldName == "Hrs") {
		var errorMessage = "<span>Please Enter Hrs<span>";
	} else if (fieldName == "Minutes") {
		var errorMessage = "<span>Please Enter Minutes<span>";
	} else if (fieldName == "Procedure_Number") {
		var errorMessage = "<span>Please Enter Procedure Number<span>";
	} else if (fieldName == "Procedure_Details") {
		var errorMessage = "<span>Please Enter Procedure Details<span>";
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
var checkuserform = function() {

	
	indexError = 0;

	if ($('#Procedure_name').val().trim() === '') {
		callToolTipCreateUser('Procedure_name', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} 
	if ($('#Days').val().trim() === '') {
		callToolTipCreateUser('Days', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} 
	if ($('#Hrs').val().trim() === '') {
		callToolTipCreateUser('Hrs', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} 
	if ($('#Minutes').val().trim() === '') {
		callToolTipCreateUser('Minutes', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} 
	if ($('#Procedure_Number').val().trim() === '') {
		callToolTipCreateUser('Procedure_Number', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} 
	if ($('#Procedure_Details').val().trim() === '') {
		callToolTipCreateUser('Procedure_Details', 'show');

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


//focus out
$('#Procedure_name').on('focusout', function() {
	var usertype = $('#Procedure_name').val();

	if (usertype == "") {
		callToolTipCreateUser('Procedure_name', 'show');
	} else {
		callToolTipCreateUser('Procedure_name', 'hide');
	}
});
$('#Days').on('focusout', function() {
	var usertype = $('#Days').val();

	if (usertype == "") {
		callToolTipCreateUser('Days', 'show');
	} else {
		callToolTipCreateUser('Days', 'hide');
	}
});
$('#Minutes').on('focusout', function() {
	var usertype = $('#Minutes').val();

	if (usertype == "") {
		callToolTipCreateUser('Minutes', 'show');
	} else {
		callToolTipCreateUser('Minutes', 'hide');
	}
});
$('#Hrs').on('focusout', function() {
	var usertype = $('#Hrs').val();

	if (usertype == "") {
		callToolTipCreateUser('Hrs', 'show');
	} else {
		callToolTipCreateUser('Hrs', 'hide');
	}
});
$('#Procedure_Number').on('focusout', function() {
	var usertype = $('#Procedure_Number').val();

	if (usertype == "") {
		callToolTipCreateUser('Procedure_Number', 'show');
	} else {
		callToolTipCreateUser('Procedure_Number', 'hide');
	}
});
$('#Procedure_Details').on('focusout', function() {
	var usertype = $('#Procedure_Details').val();

	if (usertype == "") {
		callToolTipCreateUser('Procedure_Details', 'show');
	} else {
		callToolTipCreateUser('Procedure_Details', 'hide');
	}
});

///
var callToolTipCreateUser = function(fieldName, status) {

	if (fieldName == "playbook_name") {
		var errorMessage = "<span>Please Enter Playbook Name<span>";
	} else if (fieldName == "playbook_Dis") {
		var errorMessage = "<span>Please Enter playbook Discription<span>";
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
var checkuserform = function() {

	indexError = 0;

	if ($('#playbook_name').val().trim() === '') {
		callToolTipCreateUser('playbook_name', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} 
	if ($('#playbook_Dis').val().trim() === '') {
		callToolTipCreateUser('playbook_Dis', 'show');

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


//focus out
$('#playbook_name').on('focusout', function() {
	var usertype = $('#playbook_name').val();

	if (usertype == "") {
		callToolTipCreateUser('playbook_name', 'show');
	} else {
		callToolTipCreateUser('playbook_name', 'hide');
	}
});
$('#playbook_Dis').on('focusout', function() {
	var usertype = $('#playbook_Dis').val();

	if (usertype == "") {
		callToolTipCreateUser('playbook_Dis', 'show');
	} else {
		callToolTipCreateUser('playbook_Dis', 'hide');
	}
});
 
 
 
 
 
       
    