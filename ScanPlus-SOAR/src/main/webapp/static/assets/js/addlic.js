/**
 * 
 */


$(function() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/getlicnseData";

	$.ajax({
		url : serviceUrl,
		type : 'POST',
		dataType : 'JSON',
	}).done(function(data) {
		//console.log(data);
		
		$("#company_name").val(data[0].company_name);
		$("#license").val(data[0].License_Key);
		$("#p_plan").val(data[0].pricing_plan);

//     	$("#curruser").text(data[0].company_name);
		
		
	})
});


$(function() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/getcompanytest";
	
	
	$.ajax({
		url : serviceUrl,
		type : 'POST',
		dataType : 'JSON',
	}).done(function(data2) {
//		alert(JSON.stringify(data2))
		
        
		$("#companytitle").text(data2[0].company_name);
		
		
		
	})
});

$(function() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/useractive";
	
	
	$.ajax({
		url : serviceUrl,
		type : 'POST',
		dataType : 'JSON',
	}).done(function(data2) {
//		alert(JSON.stringify(data2))
		
		var a = data2[0].deviceCount;
//		 alert(a)
		var b = data2[0].licenseCount;
//		alert(b)
		var c = "( " +  a  + " Users / " +  b  + " )";
//		alert(c)
		
		
		$("#Activeuser").html (c);

		
		
        
	})
	
	
	
	
	
});


//window.onload = function() {
//	alert("hello")
//	var l = window.location;
//	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//	var serviceUrl = base_url + "/admin/getlicnseData";
//
//	$.ajax({
//		url : serviceUrl,
//		type : 'POST',
//		dataType : 'JSON',
//	}).done(function(data) {
//		console.log(data);
//		
//		$("#company_name").val("velox");
//		
//	})

//}

var callToolTip3 = function(fieldName, status) {
	if (fieldName === "company_name") {
		var errorMessage = "<span>Please Enter company Name  <span>";
	} else if (fieldName === "license") {
		var errorMessage = "<span>Please update license key<span>";
	} else if (fieldName === "p_plan") {
		var errorMessage = "<span>Please check plan <span>";

	}
	$("#" + fieldName).tooltip({
		trigger : 'manual',
		placement : 'top',
		title : errorMessage,
		animation : true,
		delay : 1000,
		html : true
	});

	if (status === "show") {

		$("#" + fieldName).tooltip('show');

	} else {
		$("#" + fieldName).tooltip('hide');
	}
};

var addlicense = function() {

	indexError = 0;

	if ($('#company_name').val().trim() === '') {
		// alert("inside company_name")
		callToolTip3('company_name', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#license').val().trim() === ''
			|| $('#license').val().trim() === '-1') {

		callToolTip3('license', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#p_plan').val().trim() === '' || $('#p_plan').val().trim() === '-1') {

		callToolTip3('p_plan', 'show');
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

$("#addlic").click(function() {
//	 alert('ok')

	if (!addlicense()) {
		event.preventDefault();

	} else if (addlicense()) {
		// alert("inside else")
		addlic();
	}

}).show();

function addlic() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/licnseadd";
	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				data : "&company_name=" + $('#company_name').val()
						+ "&license=" + $('#license').val() + "&p_plan="
						+ $('#p_plan').val()
			}).done(
			function(data) {
				// alert(data);
				if (data === "success") {
					swal({
						background : '#191c24',
						title : "Successfully!",
						text : "Record Insert successfully!",
						type : "success",
						width : 300,
						showCancelButton : false,
						confirmButtonClass : "btn btn-success",
					// cancelButtonClass:"btn btn-danger m-l-10"
					}).then(
							function(data) {
								var l = window.location;
								var base_url = l.protocol + "//" + l.host + "/"
										+ l.pathname.split('/')[1];
								window.location.href = base_url
										+ "/admin/adminaddlic";
							});

				} else if (data === "error") {
					swal({
						background : '#191c24',
						title : "Error!",
						text : "Record Not Inserted !",
						type : "fail",
						width : 300,
						showCancelButton : false,
						confirmButtonClass : "btn btn-success",
					// cancelButtonClass:"btn btn-danger m-l-10"
					}).then(
							function(data) {
								var l = window.location;
								var base_url = l.protocol + "//" + l.host + "/"
										+ l.pathname.split('/')[1];
								window.location.href = base_url
										+ "/admin/adminaddlic";
							});

				}
			});

};


	

