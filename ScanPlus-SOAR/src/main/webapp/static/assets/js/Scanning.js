window.onload = function() {

	var html = '<font style="font-size: 13px"> Report Panel</font>';
	document.getElementById("b1").innerHTML = html;

	// //alert('ok')
	// $('#admin').hide();
	
	$("#device_ip").multiselect({
		buttonWidth : '97%',
		includeSelectAllOption : true,
		enableFiltering : true
	});
	
	// from Date picker

	// $('#FromDate').datepicker({
	// autoclose: true,
	// format: 'dd-mm-yyyy',
	// todayHighlight: !0
	// }).on('change', function() {
	// ToolTip('FromDate', 'hide');
	// });
	//     
	//     
	//     
	//
	

	var l = window.location;

	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/report/getBranch";
	$
			.ajax({
				url : serviceUrl,
				type : 'POST',
				dataType : 'json'
			})
			.done(
					function(data) {
						// alert(JSON.stringify(data));
						var d = data;
						// alert(d);
						var length = d.length;
						var html = ' <select class="form-control" style="color: white;background-color: #2A3038;" id="branch_name" name="branch_name" multiple="multiple" onchange="JavaScript:showDeviceName5()" data-toggle="tooltip">';
						for (var i = 0; i < length; i++) {
							html += '<option value="' + d[i] + '">' + d[i]
									+ '</option>';
						}
						document.getElementById("branch_nameDiv").innerHTML = html;
						multi2();

					});

	function multi2() {

		$("#branch_name").multiselect({
			buttonWidth : '97%',
			includeSelectAllOption : true,
			enableFiltering : true, enableHTML: true,
	        templates: {
		          //  filter: '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><div class="input-group-prepend"><span class="input-group-text"><i class="fa fa-search"></i></span></div><input class="form-control multiselect-search" type="text" /></div></li>',
		            filter: '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',
			          
		            filterClearBtn: '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

		        }
		});
	}


}
	$('#submit-btn').click(function() {

		// /alert("inside submit");
		if (!checkuserform()) {
			// alert("inside if");
			// console.log("inside if")
			event.preventDefault();
		} else if (checkuserform()) {
			// console.log("inside else")
			// alert("inside addNewUser");
			reportlog();
			//callToolTipCreateUser('FromDate', 'hide');
			//callToolTipCreateUser('ToDate', 'hide');
			callToolTipCreateUser('branch_nameDiv', 'hide');
			callToolTipCreateUser('device_ipDiv', 'hide');
			// callToolTipCreateUser2('policynameDiv', 'hide');

		}
	}).show();


		var reportlog = function() {

			var deviceip1 = $('#iphidden').val();
			// alert(FromDate);
			// Listing
		//	$("#from_date").text(FromDate1);
			//$("#to_date").text(ToDate1);
		//	$("#branch_name1").text(branchname1);
			//$("#device_ip1").text(deviceip1);
			var branchname1 = $('#branchhidden').val();
			// alert("All Rules");
			// var serviceUrl = "viewUserList";
			$('#spinner').show();
			$('#logreport').hide();
			
			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/"
					+ l.pathname.split('/')[1];
			var serviceUrl = base_url + "/report/scanninglisting";

			
			$.ajax({
					type : 'POST',
					url : serviceUrl,
					dataType : 'JSON',
					data : "BranchName=" + $('#branchhidden').val()
					+ "&DeviceIP=" + $('#iphidden').val()
			}).done(function(data2) {
				$('#spinner').hide();
				$('#inputdiv').hide();
				$('#successdiv').show();
				$('#successdiv1').hide();
				$('#tablediv').show();

				$('#Listing_Copy').bootstrapTable("destroy");
				$("#Listing_Copy").bootstrapTable({
					data : data2,
					exportTypes : [ 'excel', 'xml', 'csv', 'json', 'txt', 'sql'

					],
					exportOptions : {
						"fileName" : "CommandReport",
						"worksheetName" : "CommandReport",
						"htmlContent" : "true",
						"jspdf" : {
							"autotable" : {
								"startY" : 20,
								"bodyStyles" : {
									"valign" : "top"
								},
								"styles" : {
									"overflow" : "linebreak",

									"rowHeight" : 20,
									"fontSize" : 10,
									"font" : "timesnewroman"
								},
								"headerStyles" : {
									"fillColor" : [ 41, 128,

									185 ]
								},
								"footerStyles" : {
									"fillColor" : [ 41, 128,

									185 ]
								},
								"tableWidth" : "wrap"
							}
						}
					},

				});
				
				setpolicyfinal();
					
				});
			
		}
	

var setpolicyfinal = function() {

	
	var atmid = $('#device_ip').val();
	$('#iphidden').val(atmid);
	
	var temp = new Array();
	var srno = "";
	var ipadd = "";

	temp = $('#iphidden').val().split(",");

	//var policyname = $('#policyname123').val();
	//$('#policynameshidden').val(policyname);
	 //alert('Policy:::::'+temp)

	$('#spinnersecond').show();

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl2 = base_url + "/report/GetIpToRunPolicy";

	var id = 1;
	$('#spinnersecond').show();
	
//	var policyvalue = $('#policynameshidden').val();
	
	
	for (var i = 0; i < temp.length; i++) {
		
		var newval = document.getElementById('sr' + temp[i]).value;

		var newval1 = newval - 1;

		$("#Listing_Copy tbody tr:eq(" + newval1 + ") td:eq(7)")
				.html("Applying <span id='spin"+ newval + "' style='display: none;'><i class='fa fa-refresh fa-spin fa-10x'></i></span>");

		document.getElementById('spin' + newval).style.display = "inline";
		
		$.ajax({
			url : serviceUrl2,
			type : "post",
			data : "atmid=" + temp[i] + "&srno=" + newval1,
			success : function(data) {
				//alert(data)
				data = data.split("~");
				applyingscanning(data[0], data[1]);

			}
		})
		$('#stop_applying_policy').click(function(){
//			alert('Pressed the STOP button...')
			temp.length = -1;
		})
	}
	$('#spinnersecond').hide();
}
var applyingscanning = function(srno, ipval) {
	//alert(ipval)
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl23 = base_url + "/report/applyApplicationPolicy";
	$.ajax({
		url : serviceUrl23,
		type : 'post',
		data : 'ipaddress=' + ipval,
		success : function(data) {
			$("#Listing_Copy tbody tr:eq(" + srno + ") td:eq(5)").html(data);
		}

	});

}
function showDeviceName5() {
	var branchname = $('#branch_name').val();
	var abc = $("#branch_name").val();
	$("#branchhidden").val(abc);
	$('#branchhidden').attr('value', abc);
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/report/getDevicePCName";
	$
			.ajax({
				url : serviceUrl,
				type : 'POST',
				dataType : 'json',
				data : 'branchname=' + branchname
			})
			.done(
					function(data) {
						// alert(data)
						var d = data;
						var length = d.length;
						var html = ' <select class="form-control" id="device_ip" style="color: white;background-color: #2A3038;"name="device_ip" multiple="multiple" data-toggle="tooltip"  onchange="JavaScript:sethidden()">';
						for (var i = 0; i < length; i++) {
							html += '<option value="' + d[i] + '">' + d[i]
									+ '</option>';
						}
						document.getElementById("device_ipDiv").innerHTML = html;
						multi3();
					});
}
function multi3() {

	$("#device_ip").multiselect({
		buttonWidth : '97%',
		includeSelectAllOption : true,
		enableFiltering : true,
		 enableHTML: true,
	        templates: {
	          //  filter: '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><div class="input-group-prepend"><span class="input-group-text"><i class="fa fa-search"></i></span></div><input class="form-control multiselect-search" type="text" /></div></li>',
	            filter: '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',
		          
	            filterClearBtn: '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

	        }
	});
}

function sethidden() {
	var abc = $("#device_ip").val();
	$("#iphidden").val(abc);
	$('#iphidden').attr('value', abc);
}



var callToolTipCreateUser = function(fieldName, status) {

	 if (fieldName == "branch_nameDiv") {
		var errorMessage = "<span>Please Select Branch name<span>";
	} else if (fieldName == "device_ipDiv") {
		// $("#email").tooltip('destroy');
		var errorMessage = "<span>Please Select Device IP<span>";
	}
	// else if (fieldName == "severity_name") {
	// // $("#email").tooltip('destroy');
	// var errorMessage = "<span>Please Select Severity Name<span>";
	// }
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
	// alert("inside checkuserform:");
	// console.log("AddFooterChecvhg ")
	indexError = 0;
	var alphaExp = /^[a-zA-Z]+$/;
	
	// alert($('#branchhidden').val())
	if ($('#branchhidden').val().trim() === '') {
		callToolTipCreateUser('branch_nameDiv', 'show');
		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#iphidden').val().trim() === '') {
		callToolTipCreateUser('device_ipDiv', 'show');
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


	$("#branch_name option:selected").prop("selected", false);
	$("#branch_name").multiselect('refresh');
	$('#branch_name').val(-100).trigger('change');

	$("#device_ipDiv").val('');

	// $("#policyname").val('');

	callToolTipCreateUser('device_ipDiv', 'hide');
	callToolTipCreateUser('branch_nameDiv', 'hide');
	
	// $('#branch_name').callToolTipCreateUser('disable');

}).show();
function editUserDetails(username) {
//	alert(username);
	//var arr = username.split("_");
	// alert(arr[0]);
	//$("#usernameEditUser12").val(username);
//	$("#contactEditUser").val(arr[1]);
//	$("#emailEditUser").val(arr[2]);
//	$("#firstNameEditUser").val(arr[3]);
//	$("#lastNameEditUser").val(arr[4]);
	$("#modelview").modal("show");
}