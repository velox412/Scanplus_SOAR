/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
window.onload = function() {

	// function multi2() {
	//
	// $("#branch_name45").multiselect({
	// buttonWidth : '97%',
	// buttonHeight: '100%',
	// includeSelectAllOption : true,
	// enableFiltering : true,
	// //includeFilterClearBtn:false
	// enableHTML: true,
	// templates: {
	// // filter: '<li class="multiselect-item multiselect-filter"><div
	// class="input-group mb-3"><div class="input-group-prepend"><span
	// class="input-group-text"><i class="fa fa-search"></i></span></div><input
	// class="form-control multiselect-search" type="text" /></div></li>',
	// filter: '<li class="multiselect-item multiselect-filter"><div
	// class="input-group mb-3"><input class="form-control multiselect-search"
	// type="text" /></div></li>',
	//			          
	// filterClearBtn: '<span class="input-group-btn"><button class="btn
	// btn-default multiselect-clear-filter" type="button"><i class="fa
	// fa-eraser"></i></button></span>'
	//
	// }
	// });
	// $(document).ready(function() {
	//
	// $("#branch_name45").change(function() {
	//
	// getspecificvaltable($("#branch_name45").val());
	// });
	// });
	// }
	// getbranchname();
}
var datavalorthis1;
function getspecificvaltable(datavalorthis) {
	// alert(datavalorthis)
	datavalorthis1 = datavalorthis;
}

// function getbranchname(){
//	
// var l = window.location;
//	
// var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
// var serviceUrl = base_url + "/report/getBranch_createuser";
// $
// .ajax({
// url : serviceUrl,
// type : 'POST',
// // dataType : 'json'
// })
// .done(
// function(data) {
// alert(data);
// var d = data.split(",");
//							 
// var length = d.length;
// var html = ' <select class="form-control" style="color:
// white;background-color: #2A3038;" id="branch_name45" name="branch_name45"
// multiple="multiple" data-toggle="tooltip">';
// // for (var i = 0; i < length; i++) {
// // //alert(d[i]);
// // html += '<option value="' + d[i] + '">' + d[i]
// // + '</option>';
// // }
// html += data + "</select>";
//							
// document.getElementById("branch_Div45").innerHTML = html;
// //multi2();
//							
// $('#branch_Div45').multiselect({
// enableFiltering : true,
// includeSelectAllOption : true,
// buttonWidth : '100%',
// enableCaseInsensitiveFiltering: true,
// });
//
// });
// }

$('#submit-user').click(function() {
//	 alert("inside submit");
	if (!checkuserform()) {
		// alert("inside if");
		// console.log("inside if")
		event.preventDefault();
	} else if (checkuserform()) {
		// console.log("inside else")
		// alert("inside addNewUser");

		addNewUser();
	}
}).show();

function addNewUser() {
//	 alert('ok');

	// console.log("username==" + username)
	// alert($('#username').val())
	var all_values = new Array();
	var rght_click = new Array();

	$("input:checkbox[class=moduleds]:checked").each(function() {
		all_values.push($(this).val());
	});

	$("input:checkbox[class=moduleds1]:checked").each(function() {
		rght_click.push($(this).val());
	});

	// var serviceUrl = "addNewUser";
	$('#headerspinner').show();

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/addNewUser";

	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				data : "username=" + $('#username').val() + "&password="
						+ $('#password').val() + "&cpassword="
						+ $('#cpassword').val() + "&type=" + $('#type').val()
						+ "&firstname=" + $('#firstname').val() + "&lastname="
						+ $('#lastname').val() + "&email="
						+ $('#emailid').val() + "&contact="
						+ $('#contact').val() + "&userrights=" + all_values
						+ "&BranchName=" + datavalorthis1 + "&rght_click="
						+ rght_click,

			}).done(
			function(data) {
				$('#headerspinner').hide();
//				 alert(data)
				if (data === "success") {
					swal({
						background : '#191c24',
						title : "Insert!",
						text : "Record Inserted",
						type : "success",
						width : 300,
						// height: 200,
						// showCancelButton: !0,
						// confirmButtonClass: "btn btn-danger",
						// cancelButtonClass: "btn btn-danger m-l-10",
						confirmButtonClass : "btn btn-success",
					// confirmButtonText: "OK",
					}).then(
							function(data) {
								var l = window.location;
								var base_url = l.protocol + "//" + l.host + "/"
										+ l.pathname.split('/')[1];
								window.location.href = base_url
										+ "/admin/adminuser";
							});

				} else if (data == "duplicate") {
					swal({
						background : '#191c24',
						title : "Duplicate!",
						text : "Record Exists",
						type : "success", // Replacing "type" with "icon"
						width : 300,
						height : 200,
						showCancelButton : false, // Remove the cancel button
						confirmButtonClass : "btn btn-danger",
						confirmButtonText : "OK"
					}).then(
							function() {
								var l = window.location;
								var base_url = l.protocol + "//" + l.host + "/"
										+ l.pathname.split('/')[1];
								window.location.href = base_url
										+ "/admin/adminuser";
							});
				} else if ((data == "error")) {

					swal({
						background : '#191c24',
						title : "Error!",
						text : "Record Exists",
						type : "fail",
						width : 300,
						height : 200,
						// showCancelButton: !0,
						confirmButtonClass : "btn btn-danger",
						cancelButtonClass : "btn btn-danger m-l-10",
						confirmButtonText : "OK",
					}).then(
							function(data) {
								var l = window.location;
								var base_url = l.protocol + "//" + l.host + "/"
										+ l.pathname.split('/')[1];
								window.location.href = base_url
										+ "/admin/adminuser";
							});

				}

			});

}

var callToolTipWrong = function(fieldName, status) {
	if (fieldName == "email") {
		// $("#email").tooltip('destroy');
		var errorMessage = "<span>Please Enter Correct Email ID<span>";
	} else if (fieldName == "phnnno") {
		var errorMessage = "<span>Please Enter Correct Contact No<span>";
	} else if (fieldName == "emailupdate") {
		// $("#email").tooltip('destroy');
		var errorMessage = "<span>Please Enter Correct Email ID<span>";
	}

	else if (fieldName == "cnoupdate") {
		var errorMessage = "<span>Please Enter Correct Contact No<span>";
	}

	else if (fieldName == "pass") {
		var errorMessage = "<span>Please Enter Password More then 6 Characters<span>";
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
};

var callToolTipCreateUser = function(fieldName, status) {

	if (fieldName == "firstname") {
		var errorMessage = "<span>Please Enter First Name<span>";
	} else if (fieldName == "lastname") {
		var errorMessage = "<span>Please Enter Last Name<span>";
	} else if (fieldName == "emailid") {
		var errorMessage = "<span>Please Enter Email ID<span>";
	} else if (fieldName == "email") {
		// $("#email").tooltip('destroy');
		var errorMessage = "<span>Please Enter Valid Email ID<span>";
	} else if (fieldName == "contact") {
		var errorMessage = "<span>Please Enter Contact Number<span>";
	} else if (fieldName == "username") {
		var errorMessage = "<span>Please Enter User Name<span>";
	} else if (fieldName == "password") {
		var errorMessage = "<span>Please Enter Password<span>";
	} else if (fieldName == "passnotmatch") {
		// $("#email").tooltip('destroy');
		var errorMessage = "<span>Password Not Matched!<span>";
	} else if (fieldName == "cpassword") {
		var errorMessage = "<span>Please Enter Confirm Password<span>";
	} else if (fieldName == "type") {
		var errorMessage = "<span>Please Select Type<span>";
	} else if (fieldName == "branch_Div45") {
		var errorMessage = "<span>Please Select Branch Name<span>";
	} else if (fieldName === "manage") {
		// $("#email").tooltip('destroy');
		var errorMessage = "<span>Define  scope to user<span>";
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

var callToolTipUpdate1 = function(fieldName, status) {
	if (fieldName == "label") {
		var errorMessage = "";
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

function validateEmail() {
	var ret = true;
	var reg = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
	// console.log("email:"+.value)
	var emailField = $('#emailid').val();
	// console.log('check email:' + reg.test($('#emailid').val()))
	if (reg.test(emailField) == false) {
		// callToolTipWrong('email', 'show');
		ret = false;
	} else {
		ret = true;
	}
	return ret;
}

function phonenumber() {
	var inputtxt = $('#contact').val();

	var phoneno = /^\d{10}$/;
	if (inputtxt.match(phoneno)) {
		return true;
	} else {
		callToolTipWrong('phnnno', 'show');
		return false;
	}
}

function checkPass() {
	var ret = true;
	// Store the password field objects into variables ...
	var pass1 = document.getElementById('password');

	var pass2 = document.getElementById('cpassword');

	// Store the Confimation Message Object ...
	var message = document.getElementById('confirmMessage');
	// Set the colors we will be using ...
	var goodColor = "#66cc66";
	var badColor = "#ff6666";
	$('#note1').hide();
	if (pass1.value === "" && pass2.value === "") {
		ret = false;
	} else if (pass1.value == pass2.value) {

		pass2.style.backgroundColor = goodColor;

		document.getElementById('note1').innerHTML = "Password match!";
		document.getElementById('note1').style.color = "green";
		$('#note1').show();
		ret = true;
	} else {

		pass2.style.backgroundColor = badColor;
		document.getElementById('note1').innerHTML = "Password does not match!";
		document.getElementById('note1').style.color = "red";
		$('#note1').show();

		ret = false;
	}
	return ret;
}


function checkPassstrength() {
	
	
	//for  second div branch code
	
	

	 var l = window.location;
	    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	    var serviceUrl = base_url + "/admin/getBranchinNode";
	    
	    
	    // Store the currently selected values before the AJAX call
	    var selectedValues = $("#branch_name45_2").val() || [];
	    
	    $.ajax({
	        url: serviceUrl,
	        type: 'POST',
	        dataType: 'json'
	    }).done(function(data) {
	       console.log("in checkPassstrength branch : " + JSON.stringify(data));
	        var length = data.length;
	        var html = '<select class="form-control" style="color: white;background-color: #2A3038;" id="branch_name45_2" name="branch_name45_2" multiple="multiple" data-toggle="tooltip">';
	        
	        for (var i = 0; i < length; i++) {
	            html += '<option value="' + data[i] + '">' + data[i] + '</option>';
	        }
	        html += '</select>'; // Close the select tag
	        
	        document.getElementById("branch_Div45_2").innerHTML = html;
	        
	        // Initialize the multiselect
	        multi_sec();
	        
	        // Reapply the previously selected values
	        $("#branch_name45_2").val(selectedValues);
	        
	        // Refresh the multiselect to reflect the selected values
	        $("#branch_name45_2").multiselect("refresh");
	     
	    });

	    function multi_sec() {
	    	
	     //   alert("in multi_sec");
	        
	        $("#branch_name45_2").multiselect({
	            buttonWidth: '97%',
	            buttonHeight: '100%',
	            includeSelectAllOption: true,
	            enableFiltering: true,
	            enableHTML: true,
	            templates: {
	                filter: '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',
	                filterClearBtn: '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'
	            }
	        });

	        // Handle change event
	        $("#branch_name45_2").change(function() {
	            getspecificvaltable($(this).val());
	        });
	    }
	
	    
	
	
	
	
	
	///end/////
	
	

	var pass = $('#password').val();
	var ret = true;
	;
	// console.log(pass)
	var specailcharatcers = "!#$%&'()*+,-./:;<=>?@[\]^_`{|}~";
	var passwordscore = 0;
	$('#note').show();
	
	

	$('#confirmpassword').show();
	$('#First_div').hide();
	$('#Second_div').show();
	
	
	
	for (var i = 0; i < pass.length; i++) {
		if (specailcharatcers.indexOf(pass.charAt(i)) > -1) {
			passwordscore += 20;
		}
	}

	if (/[a-z]/.test(pass)) {
		//console.log('inside lowercase')
		passwordscore += 20;
	}
	if (/[A-Z]/.test(pass)) {
		//console.log('inside uppercase')
		passwordscore += 20;
	}
	if (/[\d]/.test(pass)) {
		//console.log('inside numbers')
		passwordscore += 20;
	}
	if (pass.length >= 7) {
		//console.log('inside length')
		passwordscore += 20;
	}
	// console.log(passwordscore)
	var strength = "Weak";
	if (passwordscore >= 100) {
		strength = "Strong";
	} else if (passwordscore >= 80) {
		strength = "Medium";
	} else if (passwordscore >= 60) {
		strength = "Weak";
	}

	// console.log('strength now:'+strength)
	document.getElementById('label').innerHTML = strength;
	$('#label').show();
	if (strength === "Strong") {
		document.getElementById('label').style.color = "green";
		$('#note').hide()
	} else if (strength === "Medium") {
		document.getElementById('label').style.color = "yellow";
	} else if (strength === "Weak") {
		document.getElementById('label').style.color = "red";
	}

	if (strength === "Strong") {
		callToolTipUpdate1('label', 'destroy');
		ret = true;
		$('#note').hide();

		$('#confirmpassword').hide();
		$('#First_div').show();
		$('#Second_div').hide();

	} else {
		// callToolTipUpdate1('label', 'show');
		ret = false;

	}
	return ret;
}

var checkuserform = function() {
	// alert("inside checkuserform");
	// console.log("AddFooterChecvhg ")
	indexError = 0;
	var alphaExp = /^[a-zA-Z]+$/;
	if ($('#firstname').val().trim() === '') {
		callToolTipCreateUser('firstname', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} else if (!$('#firstname').val().match(alphaExp)) {
		callToolTipCreateUser('fristname1', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#lastname').val().trim() === '') {
		callToolTipCreateUser('lastname', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} else if (!$('#lastname').val().match(alphaExp)) {
		callToolTipCreateUser('lastname1', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#emailid').val().trim() === '') {
		callToolTipCreateUser('emailid', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}

	else if (!validateEmail()) {
		// console.log('inside invalid email')
		callToolTipCreateUser('mail', 'show');
		indexError = indexError + 1;
	}
	if ($('#contact').val().trim() === '') {
		callToolTipCreateUser('contact', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	} else if (!phonenumber()) {
		// console.log('inside invalid contact number')
		callToolTipWrong('phnno', 'show');
		indexError = indexError + 1;

	}

	if ($('#username').val().trim() === '') {
		callToolTipCreateUser('username', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#password').val().trim() === '') {
		callToolTipCreateUser('password', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;

	}

	if ($('#cpassword').val().trim() === '') {
		callToolTipCreateUser('cpassword', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	if (!($('#cpassword').val().trim() === '' && $('#cpassword').val().trim() === '')) {
		if (!checkPass()) {
			indexError = indexError + 1;
		}

	}
	if (!checkPassstrength()) {

		callToolTipUpdate1('label', 'show');
		indexError = indexError + 1;
	}

	if ($('#type').val().trim() === '') {
		callToolTipCreateUser('type', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	// var branchMultiselectedValues1 = [];
	// $("#branch_name45 :selected").each(function() {
	// branchMultiselectedValues1.push($(this).val());
	// });
	// if (branchMultiselectedValues1.toString() === '') {
	// // callToolTippatch('oemdiv', 'show');
	// callToolTipCreateUser('branch_Div45', 'show');
	//
	// if (indexError == 0) {
	// }
	// indexError = indexError + 1;
	//
	// } else {
	//
	// callToolTipCreateUser('branch_Div45', 'hide');
	// }
	// var s=JSON.stringify($("input:checkbox[class=moduleds]:checked"))
	// alert(s)
	// var checkboxes =
	// document.querySelectorAll('input[name="check"]:checked'), values = [];
	// Array.prototype.forEach.call(checkboxes, function(el) {
	// values.push(el.value);
	// });
	//
	// var checkboxes1 =
	// document.querySelectorAll('input[name="check1"]:checked'), values1 = [];
	// Array.prototype.forEach.call(checkboxes1, function(el) {
	// values1.push(el.value);
	// });
	values = [];
	values1 = [];
	values2 = [];
	$("#Listing_Copy input[type=checkbox]:checked").map(function() {

		values.push(this.id);
	}).get();

	$("#Listing_Copy2 input[type=checkbox]:checked").map(function() {

		values1.push(this.id);
	}).get();

	$("#Listing_Copy3 input[type=checkbox]:checked").map(function() {

		values2.push(this.id);
	}).get();

	if (!(values.length > 0 || values1.length > 0 || values2.length > 0)) {
		callToolTipCreateUser('manage', 'show');
		indexError = indexError + 1;
		// console.log("indexError14 " + indexError)
	}

	if (indexError > 0) {

		return false;

	} else {
		return true;

	}
};

// focus out
$('#firstname').on('focusout', function() {
	var usertype = $('#firstname').val();

	if (usertype == "") {
		callToolTipCreateUser('firstname', 'show');
	} else {
		callToolTipCreateUser('firstname', 'hide');
	}
});
$('#lastname').on('focusout', function() {
	var usertype = $('#lastname').val();

	if (usertype == "") {
		callToolTipCreateUser('lastname', 'show');
	} else {
		callToolTipCreateUser('lastname', 'hide');
	}
});
$('#emailid').on('focusout', function() {
	var usertype = $('#emailid ').val();

	if (usertype == "") {
		callToolTipCreateUser('emailid', 'show');
	} else if (!validateEmail()) {
		// console.log('invalid email')
		callToolTipCreateUser('email', 'show');
	} else {
		callToolTipCreateUser('emailid', 'hide');
	}
});
$('#contact').on('focusout', function() {
	var usertype = $('#contact').val();

	if (usertype == "") {
		callToolTipCreateUser('contact', 'show');
	} else {
		callToolTipCreateUser('contact', 'hide');
	}
});
$('#username').on('focusout', function() {
	var usertype = $('#username').val();

	if (usertype == "") {
		callToolTipCreateUser('username', 'show');
	} else {
		callToolTipCreateUser('username', 'hide');
	}
});
$('#password').on('focusout', function() {
	var usertype = $('#password').val();

	if (usertype == "") {
		callToolTipCreateUser('password', 'show');
	} else {
		callToolTipCreateUser('password', 'hide');
	}
});
$('#cpassword').on('focusout', function() {
	var usertype = $('#cpassword ').val();

	if (usertype == "") {
		callToolTipCreateUser('cpassword', 'show');
	} else {
		callToolTipCreateUser('cpassword', 'hide');
	}
});
$('#type').on('focusout', function() {
	var usertype = $('#type').val();

	if (usertype == "") {
		callToolTipCreateUser('type', 'show');
	} else {
		callToolTipCreateUser('type', 'hide');
	}
});

// on focus

$('#firstname').on('focus', function() {
	callToolTipCreateUser('firstname', 'destroy');
});
$('#lastname').on('focus', function() {
	callToolTipCreateUser('lastname', 'destroy');
});
$('#emailid').on('focus', function() {
	callToolTipCreateUser('emailid', 'destroy');
	callToolTipCreateUser('email', 'destroy');
});
$('#contact').on('focus', function() {
	callToolTipCreateUser('contact', 'destroy');
	callToolTipWrong('phnnno', 'destroy');
});
$('#username').on('focus', function() {
	callToolTipCreateUser('username', 'destroy');
	callToolTipCreateUser('username', 'hide');
});
$('#password').on('focus', function() {
	callToolTipCreateUser('password', 'destroy');
});
$('#cpassword').on('focus', function() {
	callToolTipCreateUser('cpassword', 'destroy');
});

$('#type').on('focus', function() {
	callToolTipCreateUser('type', 'destroy');
});
$('#branch_Div45').on('click', function() {
	callToolTipCreateUser('branch_Div45', 'destroy');
});

$("#manage").click(function() {

	callToolTipCreateUser('firstname', 'hide');
	callToolTipCreateUser('firstname1', 'hide');
	callToolTipCreateUser('lastname', 'hide');
	callToolTipCreateUser('lastname1', 'hide');
	callToolTipCreateUser('emailid', 'hide');
	callToolTipCreateUser('email', 'hide');
	callToolTipCreateUser('contact', 'hide');
	callToolTipCreateUser('username', 'hide');
	callToolTipCreateUser('username1', 'hide');
	callToolTipCreateUser('password', 'hide');
	callToolTipCreateUser('passnotmatch', 'hide');
	callToolTipCreateUser('cpassword', 'hide');
	callToolTipCreateUser('type', 'hide');

	callToolTipCreateUser('cname', 'hide');
	callToolTipCreateUser('cname1', 'hide');
	callToolTipCreateUser('bname', 'hide');
	callToolTipCreateUser('bname1', 'hide');
	callToolTipCreateUser('manage', 'hide');
});

$("#checkAll").click(function() {

	if (this.checked) {

		// $("input[name='check']").prop('checked', true);
		// $("input[name='check1']").prop('checked', true);

		$(".moduleds").prop('checked', true);
		$(".moduleds1").prop('checked', true);
		// if ($('#type').val() === 'admin') {

		// $("input[id='CreateApplicationUser']").prop('checked', true);
		// $("input[id='ViewApplicationUser']").prop('checked', true);

		// } else if ($('#type').val() === 'user') {

		// $("input[id='CreateApplicationUser']").prop('checked', false);
		// $("input[id='ViewApplicationUser']").prop('checked', false);

		// }

	} else {
		$(".moduleds").prop('checked', false);
		$(".moduleds1").prop('checked', false);

		// $("input[name='check']").prop('checked', false);
		// $("input[name='check1']").prop('checked', false);
	}

});

$('#reset-user').click(function() {
	// alert('ok')
	$('.moduleds1').each(function() {
		this.checked = false;
	});

	$('#username').val('');
	// $('#username1').val('-1');
	$('#type').val('');
	$('#password').val('');
	$('#cpassword').val('');
	$('#firstname').val('');
	$('#lastname').val('');

	$('#emailid').val('');
	$('#contact').val('');
	$('#phnnno').val('');

	$('#note1').hide();
	$('#note').hide();
	$('#label').hide();

	// $("#branch_name45 option:selected").prop("selected", false);
	// $("#branch_name45").multiselect('refresh');
	// $('#branch_name45').val(-100).trigger('change');
	// callToolTipCreateUser('branch_Div45', 'hide');
	// $('.moduleds').each(function() {
	// this.checked = false;
	// });

	$("#manage").tooltip('hide');

	callToolTipCreateUser('username', 'destroy');
	callToolTipCreateUser('username1', 'destroy');
	callToolTipCreateUser('type', 'destroy');
	callToolTipCreateUser('password', 'destroy');
	callToolTipCreateUser('cpassword', 'destroy');

	callToolTipCreateUser('firstname', 'destroy');
	callToolTipCreateUser('firstname1', 'destroy');
	callToolTipCreateUser('lastname', 'destroy');
	callToolTipCreateUser('lastname1', 'destroy');
	callToolTipCreateUser('emailid', 'destroy');
	callToolTipCreateUser('contact', 'destroy');
	callToolTipCreateUser('email', 'destroy');
	callToolTipCreateUser('phnnno', 'destroy');
	callToolTipUpdate1('label', 'destroy');
	callToolTipCreateUser('manage', 'destroy');

	document.getElementById('cpassword').style.backgroundColor = "white";
	$('#note1').hide();
	$('#note').hide();
	$('#label').hide();
	$('#username').val('');
	$('#type').val('');
	$('#password').val('');
	$('#cpassword').val('');
	$('#firstname').val('');
	$('#lastname').val('');
	$('#emailid').val('');
	$('#contact').val('');
	$('#oem').val('');
	$('#cname').val('');
	$('#bname').val('');

	$('.moduleds').each(function() {
		this.checked = false;
	});

}).show();
$("#reset-user").click(function() {
	// alert('ok')
	callToolTipCreateUser('username', 'destroy');
	callToolTipCreateUser('username1', 'destroy');
	callToolTipCreateUser('type', 'destroy');
	callToolTipCreateUser('password', 'destroy');
	callToolTipCreateUser('cpassword', 'destroy');

	callToolTipCreateUser('firstname', 'destroy');
	callToolTipCreateUser('firstname1', 'destroy');
	callToolTipCreateUser('lastname', 'destroy');
	callToolTipCreateUser('lastname1', 'destroy');
	callToolTipCreateUser('emailid', 'destroy');
	callToolTipCreateUser('contact', 'destroy');
	callToolTipCreateUser('email', 'destroy');
	callToolTipCreateUser('phnnno', 'destroy');
	callToolTipUpdate1('label', 'destroy');

	callToolTipCreateUser('manage', 'destroy');

	$('#username').val('');
	// $('#username1').val('-1');
	$('#type').val('');
	$('#password').val('');
	$('#cpassword').val('');
	// $('#firstname').val('-1');
	$('#lastname').val('');

	$('#emailid').val('');
	$('#contact').val('');
	$('#phnnno').val('');

	$('#note1').hide();
	$('#note').hide();
	$('#label').hide();

	$('.moduleds').each(function() {
		this.checked = false;
	});

});
