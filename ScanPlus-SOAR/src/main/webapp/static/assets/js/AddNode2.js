$(function() {
	// alert("inside connector")
	treeview();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/connectorsListfornode";
	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				dataType : 'json'
			})
			.done(
					function(data) {
						// alert(data)

						// alert(JSON.stringify(data));
						var d = data;
						// alert(d);
						var length = d.length;
						var html = ' <select class="form-control" style="color: white;background-color: #2A3038;" id="deviceid" name="deviceid" onchange="getDeviceType()" data-toggle="tooltip"><option value="-1">Please Select</option>';
						for (var i = 0; i < length; i++) {
							html += '<option value="' + d[i] + '">' + d[i]
									+ '</option>';
						}
						html += "</select>";
						document.getElementById("deviceid").innerHTML = html;

					});

	values22 = [];

	values22 = $("#test").jstree("get_checked", null, true)

	if ((values22.length > 0)) {

		// callToolTipAdd_Next1111('test', 'show');
		$('#fornoval').show();
		$('#fornoval2').show();

	} else {

		$('#fornoval').hide();
		$('#fornoval2').hide();

	}
	
	//
	var l = window.location;

	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/report/getBranchinNode";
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
						var html = ' <select class="form-control" style="color: white;background-color: #2A3038;" id="branch_name45n" name="branch_name45n" multiple="multiple"  data-toggle="tooltip">';
						for (var i = 0; i < length; i++) {
							html += '<option value="' + d[i] + '">' + d[i]
									+ '</option>';
						}
						document.getElementById("branch_Div45d").innerHTML = html;
						multi2();

					});

	function multi2() {

		$("#branch_name45n").multiselect({
			buttonWidth : '97%',
			includeSelectAllOption : true,
			enableFiltering : true, 
			//includeFilterClearBtn:false
			 enableHTML: true,
		        templates: {
		          //  filter: '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><div class="input-group-prepend"><span class="input-group-text"><i class="fa fa-search"></i></span></div><input class="form-control multiselect-search" type="text" /></div></li>',
		            filter: '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',
			          
		            filterClearBtn: '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

		        }
		});
	}
	//

});

var callToolTip3 = function(fieldName, status) {

	if (fieldName === "deviceip") {
		var errorMessage = "<span>Please Enter Device IP<span>";
	}

	// else if (fieldName === "deviceid") {
	// var errorMessage = "<span>Please Select Device Type <span>";
	// }
	//	

	else if (fieldName === "deviceid_1") {
		var errorMessage = "<span>Please Enter Device Id <span>";
	} else if (fieldName === "siteaddress") {
		var errorMessage = "<span>Please Enter Site Address <span>";
	} else if (fieldName === "location") {
		var errorMessage = "<span>Please Enter Branch Name <span>";
	} else if (fieldName === "regionname") {
		var errorMessage = "<span>Please Select Region <span>";
	} else if (fieldName === "city") {
		var errorMessage = "<span>Please Enter City <span>";
	} else if (fieldName === "pincode") {
		var errorMessage = "<span>Please Enter Pincode <span>";
	} else if (fieldName === "customer") {
		var errorMessage = "<span>Please Enter Customer Name <span>";
	} else if (fieldName === "subcustomer") {
		var errorMessage = "<span>Please Enter Sub Customer Name <span>";
	} else if (fieldName === "deviceip_edit") {
		var errorMessage = "<span>Please Enter Device IP <span>";
	} else if (fieldName === "deviceid_edit") {
		var errorMessage = "<span>Please Enter Device Type <span>";
	} else if (fieldName === "location_edit") {
		var errorMessage = "<span>Please Enter Branch Name <span>";
	} else if (fieldName === "regionname_edit") {
		var errorMessage = "<span>Please Enter Region Name <span>";
	} else if (fieldName === "city_edit") {
		var errorMessage = "<span>Please Enter City Name <span>";
	} else if (fieldName === "pincode_edit") {
		var errorMessage = "<span>Please Enter Pin Code <span>";
	} else if (fieldName === "customer_edit") {
		var errorMessage = "<span>Please Enter Customer Name <span>";
	} else if (fieldName === "subcustomer_edit") {
		var errorMessage = "<span>Please Enter Sub Customer Name <span>";
	} else if (fieldName === "criticality") {
		var errorMessage = "<span>Please Select Criticality <span>";
	} else if (fieldName === "asset") {
		var errorMessage = "<span>Please Enter Asset <span>";
	} else if (fieldName === "description") {
		var errorMessage = "<span>Please Enter Description <span>";
	} else if (fieldName == "branch_Div45d") {
		var errorMessage = "<span>Please Select Branch Name<span>";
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
$("#resetid").click(function() {
	callToolTip3('deviceip', 'destroy');
	callToolTip3('deviceid', 'destroy');
	callToolTip3('deviceid_1', 'destroy');
	callToolTip3('siteaddress', 'destroy');
	
	callToolTip3('regionname', 'destroy');
	callToolTip3('city', 'destroy');
	
	$("#branch_name45n option:selected").prop("selected", false);
	$("#branch_name45n").multiselect('refresh');
	$('#branch_name45n').val(-100).trigger('change');
	callToolTip3('branch_Div45d', 'hide');
	
	

	callToolTip3('pincode', 'destroy');
	callToolTip3('customer', 'destroy');
	callToolTip3('subcustomer', 'destroy');
	/* // */
	callToolTip3('criticality', 'destroy');

	$('#deviceip').val('');
	$('#deviceid').val('-1');
	$('#deviceid_1').val('');
	$('#siteaddress').val('');
	
	$('#regionname').val('-1');
	$('#city').val('');

	$('#pincode').val('');
	$('#customer').val('');
	$('#subcustomer').val('');
	/* // */
	$('#criticality').val('-1');

});
$('#subcustomer').on('focus', function() {
	callToolTip3('subcustomer', 'destroy');
});

$('#customer').on('focus', function() {
	callToolTip3('customer', 'destroy');
});

$('#pincode').on('focus', function() {
	callToolTip3('pincode', 'destroy');
});

$('#asset').on('focus', function() {
	callToolTip3('asset', 'destroy');
});

$('#description').on('focus', function() {
	callToolTip3('description', 'destroy');
});

$('#city').on('focus', function() {
	callToolTip3('city', 'destroy');
});

$('#regionname').on('focus', function() {
	callToolTip3('regionname', 'destroy');
});

$('#deviceip').on('focus', function() {
	callToolTip3('deviceip', 'destroy');
});

$('#deviceid').on('focus', function() {
	callToolTip3('deviceid', 'destroy');
});

$('#deviceid_1').on('focus', function() {
	callToolTip3('deviceid_1', 'destroy');
});
$('#siteaddress').on('focus', function() {
	callToolTip3('siteaddress', 'destroy');
});


/* // */
$('#criticality').on('focus', function() {
	callToolTip3('criticality', 'destroy');
});
$('#branch_Div45d').on('click', function() {
	callToolTip3('branch_Div45d', 'destroy');
});
// focus out

$('#subcustomer').on('focusout', function() {
	var usertype = $('#subcustomer').val();

	if (usertype == "") {
		callToolTip3('subcustomer', 'show');
	} else {
		callToolTip3('subcustomer', 'hide');
	}
});

$('#customer').on('focusout', function() {
	var usertype = $('#customer').val();

	if (usertype == "") {
		callToolTip3('customer', 'show');
	} else {
		callToolTip3('customer', 'hide');
	}
});

$('#pincode').on('focusout', function() {
	var usertype = $('#pincode').val();

	if (usertype == "") {
		callToolTip3('pincode', 'show');
	} else {
		callToolTip3('pincode', 'hide');
	}
});

$('#city').on('focusout', function() {
	var usertype = $('#city').val();

	if (usertype == "") {
		callToolTip3('city', 'show');
	} else {
		callToolTip3('city', 'hide');
	}
});

$('#regionname').on('focusout', function() {
	var usertype = $('#regionname').val();

	if (usertype == "-1") {
		callToolTip3('regionname', 'show');
	} else {
		callToolTip3('regionname', 'hide');
	}
});



$('#siteaddress').on('focusout', function() {
	var usertype = $('#siteaddress').val();

	if (usertype == "") {
		callToolTip3('siteaddress', 'show');
	} else {
		callToolTip3('siteaddress', 'hide');
	}
});

$('#deviceid').on('focusout', function() {
	var usertype = $('#deviceid').val();

	if (usertype == "") {
		callToolTip3('deviceid', 'show');
	} else {
		callToolTip3('deviceid', 'hide');
	}
});

$('#deviceid_1').on('focusout', function() {
	var usertype = $('#deviceid_1').val();

	if (usertype == "") {
		callToolTip3('deviceid_1', 'show');
	} else {
		callToolTip3('deviceid_1', 'hide');
	}
});
$('#deviceip').on('focusout', function() {
	var usertype = $('#deviceip').val();

	if (usertype == "") {
		callToolTip3('deviceip', 'show');
	} else {
		callToolTip3('deviceip', 'hide');
	}
});
/* // */

$('#criticality').on('focusout', function() {
	var usertype = $('#criticality').val();

	if (usertype == "-1") {
		callToolTip3('criticality', 'show');
	} else {
		callToolTip3('criticality', 'hide');
	}
});
$('#asset').on('focusout', function() {
	var usertype = $('#asset').val();

	if (usertype == "-1") {
		callToolTip3('asset', 'show');
	} else {
		callToolTip3('asset', 'hide');
	}
});

$('#description').on('focusout', function() {
	var usertype = $('#description').val();

	if (usertype == "-1") {
		callToolTip3('description', 'show');
	} else {
		callToolTip3('description', 'hide');
	}
});

var addNodeCheck = function() {

	// console.log(emailExistCheck());
	indexError = 0;

	if ($('#deviceip').val().trim() === '') {
		callToolTip3('deviceip', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}
	//
	// if ($('#deviceid').val() === '-1') {
	// callToolTip3('deviceid', 'show');
	// if (indexError === 0) {
	//
	// }
	// indexError = indexError + 1;
	// }
	if ($('#deviceid_1').val().trim() === '') {
		callToolTip3('deviceid_1', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#siteaddress').val().trim() === '') {
		callToolTip3('siteaddress', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#regionname').val() === '-1') {
		callToolTip3('regionname', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#city').val().trim() === '') {
		callToolTip3('city', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#pincode').val().trim() === '') {
		callToolTip3('pincode', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#customer').val().trim() === '') {
		callToolTip3('customer', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#subcustomer').val().trim() === '') {
		callToolTip3('subcustomer', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#asset').val().trim() === '') {
		callToolTip3('asset', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#description').val().trim() === '') {
		callToolTip3('description', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}
	/* // */
	if ($('#criticality').val() === '-1') {
		callToolTip3('criticality', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}

	var branchMultiselectedValues1 = [];
	$("#branch_name45n :selected").each(function() {
		branchMultiselectedValues1.push($(this).val());
	});
	if (branchMultiselectedValues1.toString() === '') {
		// callToolTippatch('oemdiv', 'show');
		callToolTip3('branch_Div45d', 'show');

		if (indexError == 0) {
		}
		indexError = indexError + 1;

	} else {

		callToolTip3('branch_Div45d', 'hide');
	}
	
	if (indexError > 0) {
		return false;

	} else {

		return true;
	}
};

$("#submitdevice").click(function() {

	if (!addNodeCheck()) {
		event.preventDefault();

	} else if (addNodeCheck()) {
		addBranchSave();
	}

}).show();

function getDeviceType(type) {
	var html = '';
	// alert(type)
	switch (type) {

	case "AhnLab":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="AhnLabPolicyCenter">AhnLab Policy Center</option>';
		break;

	case "Akamai":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="AkamaiKONA">Akamai KONA</option>';
		break;

	case "Amazon":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="AmazonAWSApplicationLoadBalancerAccessLogs">Amazon AWS Application Load Balancer Access Logs</option>'
				+ ' <option value="AmazonAWSCloudTrail">Amazon AWS CloudTrail</option>'
				+ ' <option value="AmazonAWSElasticKubernetesService">Amazon AWS Elastic Kubernetes Service</option>'
				+ ' <option value="AmazonAWSNetworkFirewall">Amazon AWS Network Firewall</option>'
				+ ' <option value="AmazonAWSSecurityHub">Amazon AWS Security Hub</option>'
				+ ' <option value="AmazonAWSWAF">Amazon AWS WAF</option>'
				+ ' <option value="AmazonGuardDuty">Amazon GuardDuty</option>';
		break;

	case "Ambiron":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="TrustWaveipAngelV4.0">TrustWave ipAngel V4.0</option>';
		break;

	case "Apache":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="HTTPServerV1.3+">HTTP Server V1.3+</option>';
		break;
	case "APC":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="UPS">UPS</option>';
		break;
	case "Apple":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="AppleMacOSXversion10.12">Apple Mac OS X version 10.12</option>';

		break;
	case "ApplicationSecurity":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="DbProtectV6.2,V6.3,V6.3sp1,V6.3.1,andv6.4">DbProtect V6.2, V6.3, V6.3sp1, V6.3.1, and v6.4</option>';

		break;
	case "ArborNetworks":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="ArborNetworksPravailAPSV3.1+">Arbor Networks Pravail APS V3.1+4</option>'
				+ ' <option value="ArborNetworksPeakflowSPV5.8toV8.1.2">Arbor Networks Peakflow SP V5.8 to V8.1.2</option>';

		break;
	case "ArpeggioSoftware":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SIFT-ITV3.1+">SIFT-IT V3.1+</option>';

		break;
	case "ArrayNetworks":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SSLVPNArraySPV7.3">SSL VPN ArraySP V7.3</option>';

		break;
	case "ArubaNetworks":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="ClearPassPolicyManagerV6.5.0.71095andabove">ClearPass Policy Manager V6.5.0.71095 and above</option>'
				+ ' <option value="MobilityControllersV2.5+">Mobility Controllers V2.5 +</option>';

		break;
	case "Avaya":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="AvayaVPNGatewayV9.0.7.2">Avaya VPN Gateway V9.0.7.2</option>';
	case "avayarouter":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="avayarouter">avayarouter</option>';
		break;
	case "allien_device":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="allien_device">allien_device</option>';
		break;
	case "A10 Load Balancer And Web Application Firewall":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="A10 Load Balancer And Web Application Firewall">A10 Load Balancer And Web Application Firewall</option>';
		break;
	case "Actiance Unified Security Gateway":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Actiance Unified Security Gateway">Actiance Unified Security Gateway</option>';
		break;
	case "":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value=""></option>';
		break;
	case "":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value=""></option>';
		break;
	case "":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value=""></option>';
		break;
	case "":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value=""></option>';
		break;
	case "":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value=""></option>';
		break;
	case "":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value=""></option>';
		break;
	case "":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value=""></option>';
		break;
	case "":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value=""></option>';
		break;
	case "":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value=""></option>';
		break;
	case "":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value=""></option>';
		break;
	case "":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value=""></option>';
		break;
	case "":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value=""></option>';
		break;
	case "":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value=""></option>';
		break;
	case "":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value=""></option>';
		break;
	case "":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value=""></option>';
		break;
	case "":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value=""></option>';
		break;

	case "BalaBitITSecurity":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="MicrosoftWindowsSecurityEventLogV4.xy">MicrosoftWindows Security Event Log V4.x</option>'
				+ ' <option value="MicrosoftISAV4.x">Microsoft ISA V4.x</option>';

		break;

	case "barracuda":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Spam&VirusFirewallV5.xandlater">Spam & Virus Firewall V5.x and later</option>'
				+ ' <option value="WebApplicationFirewallV7.0.x">Web Application Firewall V7.0.x</option>'
				+ ' <option value="WebFilterV6.0.x+">Web Filter V6.0.x+</option>';

		break;
	case "BlueCatNetworks":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Adonis V6.7.1-P2+">Adonis V6.7.1-P2+</option>'

		;

		break;
	case "BlueCoat":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SGV4.x+">SG V4.x+</option>'
				+ ' <option value="WebSecurityService">Web Security Service</option>';

		break;
	case "Box":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Box">Box</option>';

		break;
	case "BridgewaterSystems":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="AAAV8.2c1">AAA V8.2c1</option>';

		break;
	case "Brocade":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="FabricOSV7.x">Fabric OS V7.x</option>';

		break;
	case "CA":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="AccessControlFacilityV12toV15">Access Control Facility V12 to V15</option>'
				+ ' <option value="SiteMinder">SiteMinder</option>'
				+ ' <option value="TopSecretV12toV15">Top Secret V12 to V15</option>'

		;
	case "Centrify":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="CentrifyIdentityPlatform">Centrify Identity Platform</option>'
				+ ' <option value="CentrifyInfrastructureServices2017">Centrify Infrastructure Services 2017</option>';
	case "CarbonBlack":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="CarbonBlackV5.1andlater">Carbon Black V5.1 and later</option>'
				+ ' <option value="CarbonBlackBit9Parity">Carbon Black Bit9 Parity</option>'
				+ ' <option value="CarbonBlackBit9SecurityPlatformV6.0.2">Carbon Black Bit9 Security Platform V6.0.2</option>'

		;
	case "CheckPoint":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="CheckPointversions">Check Point versions NG, FP1, FP2, FP3, AI R54, AI R55, R65, R70, R75, R77, R80, and NGX</option>'
				+ ' <option value="CheckPointversionsvpn">VPN-1 versions NG, FP1, FP2, FP3, AI R54, AI R55, R65, R70, R77, and NGX</option>'
				+ ' <option value="CheckPointMulti-Domain">Check Point Multi-Domain Management (Provider-1) versions NG, FP1, FP2, FP3, AI R54, AI R55, R65, R70, R77, and NGX</option>'

		;
	case "Cilasoft":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="CilasoftQJRN/400">Cilasoft QJRN/400® V5.14.K+</option>'

		;
	case "Cisco":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="4400SeriesWirelessLANControllerV7.2">4400 Series Wireless LAN Controller V7.2</option>'
				+ ' <option value="CiscoCallManager">Cisco CallManager 8.x, 11.5</option>'
				+ ' <option value="ACS">ACS V4.1 and later if directly from ACS V3.x and later if using ALE</option>'
				+ ' <option value="Aironet">Aironet V4.x+</option>'
				+ ' <option value="ACEFirewall">ACE Firewall V12.2</option>'
				+ ' <option value="CiscoAMP">Cisco AMP</option>'
				+ ' <option value="ASAV7.xandlater">ASA V7.x and later</option>'
				+ ' <option value="ASAV7.x+">ASA V7.x+</option>'
				+ ' <option value="CSAV4.x">CSA V4.x, V5.x and V6.x</option>'
				+ ' <option value="CatOS">CatOS for catalyst systems V7.3+</option>'
				+ ' <option value="CWS">Cloud Web Security (CWS)</option>'
				+ ' <option value="CiscoStealthwatch">Cisco Stealthwatch V6.8</option>'
				+ ' <option value="IPS">IPS V7.1.10 and later, V7.2.x, V7.3.x</option>'
				+ ' <option value="CiscoIronPort">Cisco IronPort</option>'
				+ ' <option value="CiscoFirepower">Cisco Firepower Management Center V5.2 to V6.4</option>'
				+ ' <option value="CiscoFirepowerThreatDefense">Cisco Firepower Threat Defense</option>'
				+ '<option value="FWSM">Cisco Firewall Service Module (FWSM) v2.1+</option>'
				+ ' <option value="CiscoMeraki">Cisco Meraki</option>'
				+ ' <option value="CiscoNACAppliance">Cisco NAC Appliance v4.x +</option>'
				+ ' <option value="CiscoNexus">Cisco Nexus v6.x</option>'
				+ ' <option value="CiscoPIX">Cisco PIX Firewall v5.x, v6.3+</option>'
				+ ' <option value="CiscoIdentityServicesEngine">Cisco Identity Services Engine V1.1 to V2.2</option>'
				+ ' <option value="CiscoIOS">Cisco IOS 12.2, 12.5+</option>'
				+ ' <option value="CiscoUmbrella">Cisco Umbrella</option>'
				+ ' <option value="CiscoVPN">Cisco VPN 3000 Concentrator versions VPN 3005, 4.1.7.H</option>'
				+ ' <option value=WiSM">Cisco Wireless Services Modules (WiSM) V 5.1+</option>'

		;

		break;
	case "Citrix":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="CitrixNetScaler">Citrix NetScaler V9.3 to V10.0</option>'
				+ ' <option value="CitrixAccessGateway">Citrix Access Gateway V4.5</option>'

		;
		break;
	case "Cloudera":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="ClouderaNavigator">Cloudera Navigator</option>'
				+ ' <option value="CloudflareLogs">Cloudflare Logs</option>'

		;
		break;
	case "CloudPassage":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="CloudPassageHalo">CloudPassage Halo</option>'

		;
		break;
	case "CrowdStrike":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="CrowdStrikeFalcon">CrowdStrike Falcon</option>'

		;
		break;
	case "CorreLog":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="CorreLogAgent">CorreLog Agent for IBM z/OS®</option>'

		;
		break;
	case "CRYPTOCard":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="CRYPTO">CCRYPTO- Shield V6.3</option>'

		;
		break;
	case "CyberArk":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="CyberArkPrivileged">CyberArk Privileged Threat Analytics V3.1</option>'
				+ ' <option value="CyberArkVault">CyberArk Vault V6.x</option>';
		break;
	case "CyberGuard":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Firewall/VPN">Firewall/VPN KS1000 V5.1</option>';
		break;
	case "Damballa":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Failsafe">Failsafe V5.0.2+</option>';
		break;
	case "DigitalChinaNetworks":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="DCSandDCR">DCS and DCRS Series switches V1.8.7</option>';
		break;
	case "DGTechnology":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="DGTechnologyMEAS">DG Technology MEAS</option>';
		break;
	case "ESET":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="ESETRemoteAdministrator">ESET Remote Administrator V6.4.270</option>';
		break;
	case "Extreme":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Dragon">Dragon V5.0, V6.x, V7.1, V7.2, V7.3, and V7.4</option>'
				+ ' <option value="800-SeriesSwitch">800-Series Switch</option>'
				+ ' <option value="MatrixRouterV3.5">Matrix Router V3.5</option>'
				+ ' <option value="NetSightAutomaticSecurityManager">NetSight Automatic Security Manager V3.1.2</option>'
				+ ' <option value="MatrixN/K/S">Matrix N/K/S Series Switch V6.x, V7.x</option>'
				+ ' <option value="StackableandStandalone">Stackable and Standalone Switches</option>'
				+ ' <option value="XSRSecurityRouter">XSR Security Router V7.6.14.0002</option>'
				+ ' <option value="HiGuardWirelessIPS">HiGuard Wireless IPS 2R2.0.30</option>'
				+ ' <option value="HiPathWirelessController">HiPath Wireless Controller 2R2.0.30</option>'
				+ ' <option value="NAC"> NAC 3.2 and 3.3</option>'

		;
		break;
	case "Enterprise-IT-Security.com":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SF-Sherlock">SF-Sherlock 8.1 and later</option>';
		break;
	case "Epic":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Epic">Epic SIEM, Versions Epic 2014, Epic 2015, and Epic 2017</option>';
		break;
	case "Exabeam":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Exabeam">Exabeam 1.7 and 2.0</option>';
		break;
	case "ExtremeNetworks":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="ExtremeWare">Extreme Ware 7.7 and XOS 12.4.1.x</option>';
		break;
	case "F5Networks":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="AFM">F5 Networks BIG-IP AFM 11.3 and 12.x to 14.x</option>'
				+ ' <option value="LTM ">F5 Networks BIG-IP LTM 9.42 to 14.x</option>'
				+ ' <option value="ASM">F5 Networks BIG-IP ASM 10.1 to 14.x</option>'
				+ ' <option value="APM">F5 Networks BIG-IP APM 10.x to 14.x</option>'
				+ ' <option value=" FirePass">FirePass 7.0</option>'

		;
		break;
	case "FairWarning":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="FairWarning">Fair Warning 2.9.2</option>';
		break;
	case "Fasoo":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="FasooEnterpriseDRM">Fasoo Enterprise DRM 5.0</option>';
		break;
	case "FidelisSecuritySystems":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Fidelis">Fidelis XPS 7.3.x</option>';
		break;
	case "FireEye":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="FireEye">FireEye CMS, MPS, EX, AX, NX, FX, and HX</option>';
		break;
	case "FreeRADIUS":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="FreeRADIUS">FreeRADIUS 2.x</option>';
		break;
	case "Forcepoint":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="ForcepointSidewinder">Forcepoint Sidewinder 6.1</option>'
				+ ' <option value="StonesoftManagementCenter">Stonesoft Management Center 5.4 to 6.1</option>'
				+ ' <option value="ForcepointTRITON">Forcepoint TRITON 7.7, and 8.2</option>'
				+ ' <option value="DSS">Forcepoint V-Series Data Security Suite (DSS) 7.1x</option>'
				+ ' <option value="ForcepointV-SeriesContentGateway">Forcepoint V-Series Content Gateway V7.1x</option>'

		;
		break;
	case "ForeScout":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="CounterACT">CounterACT 7.x and later</option>';
		break;
	case "fortigate":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="fortigate">Fortinet FortiGate Security Gateway FortiOS 6.4 and earlier</option>';
		break;
	case "Foundry":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Foundry">FastIron 3.x.x and 4.x.x</option>';
		break;
	case "genua":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="genua">Genua</option>';
		break;
	case "Google":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="GoogleCloudAuditLogs">Google Cloud Audit Logs</option>'
				+ ' <option value="GoogleCloudPlatformFirewall">Google Cloud Platform Firewall</option>'
				+ ' <option value="GoogleGSuiteActivityReports">Google G Suite Activity Reports</option>';
		break;
	case "GreatBay":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Beacon">Beacon</option>';
		break;
	case "H3CTechnologies":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="H3CTechnologies">H3C Comware Platform, H3C Switches, H3C Routers, H3C Wireless LAN Devices, and H3C IP Security Devices</option>';
		break;
	case "HBGary":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="HBGary">Active Defense 1.2 and later</option>';
		break;
	case "HewlettPackardEnterprise":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="HPENetworkAutomation">HPE Network Automation 10.11</option>'
				+ ' <option value="HPEProCurve">HPE ProCurve K.14.52</option>'
				+ ' <option value="HPETandem">HPE Tandem</option>'
				+ ' <option value="HPEUX">HPE UX V11.x and later</option>';
		break;
	case "HoneycombTechnologies":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="HPENetworkAutomation">Lexicon File Integrity Monitor mesh service V3.1 and later</option>'
				+ ' <option value="HPEProCurve">HPE ProCurve K.14.52</option>'
				+ ' <option value="HPETandem">HPE Tandem</option>'
				+ ' <option value="HPEUX">HPE UX V11.x and later</option>';
		break;

	case "huawei":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SSeriesSwitch">S Series Switch S5700, S7700, and S9700 using V200R001C00</option>'
				+ ' <option value="ARSeries">AR Series Router (AR150, AR200, AR1200, AR2200, and AR3200 routers using V200R002C00)</option>';
		break;
	case "IBM":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="IBMAIX">IBM AIX® V6.1 and V7.1</option>'
				+ ' <option value="IBMAIX5.x">IBM AIX 5.x, 6.x, and v7.x</option>'
				+ ' <option value="IBMBigFix">IBM BigFixV8.2.x to 9.5.2</option>'
				+ ' <option value="IBMBluemixPlatform">IBM Bluemix® Platform</option>'
				+ ' <option value="IBMCloudIdentity">IBM Cloud® Identity</option>'
				+ ' <option value="IBMDLCMetrics">IBM DLC Metrics</option>'
				+ ' <option value="IBMFederatedDirectory">IBM Federated Directory Server V7.2.0.2 and later</option>'
				+ ' <option value="IBMGuardium">IBM Guardium® 8.2p45</option>'
				+ ' <option value="IBMi-Robert">IBM i - Robert Townsend Security Solutions V5R1 and later</option>'
				+ ' <option value="IBMi-Powertech">IBM i - Powertech Interact V5R1 and later</option>'
				+ ' <option value="IBMISS">IBM ISS Proventia M10 v2.1_2004.1122_15.13.53</option>'
				+ ' <option value="IBMLotus">IBM Lotus® Domino® v8.5r</option>'
				+ ' <option value="IBMProventia">IBM Proventia Management SiteProtector v2.0 and v2.9</option>'
				+ ' <option value="IBMRACF">IBM RACF® v1.9 to v1.13</option>'
				+ ' <option value="IBMCICS">IBM CICS® v3.1 to v4.2</option>'
				+ ' <option value="IBMDB">IBM DB2® v8.1 to v10.1</option>'
				+ ' <option value="IBMDataPower">IBM DataPower® FirmwareV6 and V7</option>'
				+ ' <option value="IBMMaaS360">IBM MaaS360® Security</option>'
				+ '<option value="IBMQRadar">IBM QRadar Packet Capture</option>'
				+ '<option value="IBMSANVolume">IBM SAN Volume Controller</option>'
				+ '<option value="IBMz/OS">IBM z/OS v1.9 to v1.13</option>'
				+ '<option value="IBMInformix">IBM Informix® v11</option>'
				+ '<option value="IBMIMS">IBM IMS</option>'
				+ '<option value="ISAM">Security Access Manager for Mobile (ISAM)</option>'
				+ '<option value="ISIG">Security Identity Governance (ISIG)</option>'
				+ '<option value="QRadarNetworkSecurity">QRadar Network Security XGS v5.0 with fixpack 7 to v5.4</option>'
				+ '<option value="SecurityNetworkIPS">Security Network IPS (GX) v4.6 and later</option>'
				+ '<option value="SecurityPrivilegedIdentityManager">Security Privileged Identity Manager V1.0.0 to V2.1.1</option>'
				+ '<option value="SecurityIdentityManager">Security Identity Manager 6.0.x and later</option>'
				+ '<option value="IBMSecurityTrusteer">IBM Security Trusteer®</option>'
				+ '<option value="IBMSecurityTrusteerApex">IBM Security Trusteer Apex™ Advanced Malware Protection</option>'
				+ '<option value="IBMSensev1">IBM Sense v1</option>'
				+ '<option value="IBMSmartCloud">IBM SmartCloud Orchestrator v2.3 FP1 and later</option>'
				+ '<option value="IBMSecurityVerify">IBM Security Verify</option>'
				+ '<option value="TivoliEndpointManager">Tivoli Endpoint Manager</option>'
				+ '<option value="WebSphereApplicationServer">WebSphere Application Server v5.0 to v8.5</option>'
				+ '<option value="WebSphereDataPower">WebSphere DataPower</option>'
				+ '<option value="zSecureAlert">zSecure Alert v1.13.x and later</option>'
				+ '<option value="SecurityAccessManager">Security Access Manager v8.1 and v8.2</option>'
				+ '<option value="SecurityDirectoryServer">Security Directory Server v6.3.1 and later</option>';
		break;
	case "Imperva":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Incapsula">Incapsula</option>'
				+ ' <option value="SecureSphere">SecureSphere v6.2 and v7.x to v13 Release Enterprise Edition (Syslog)</option>';
		break;
	case "Illumio":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Illumio">Illumio Adaptive Security Platform</option>';
		break;
	case "InfobloxNIOS":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="InfobloxNIOS">Infoblox NIOS 6.x to 8.x</option>';
		break;
	case "InternetSystemsConsortium":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="ISC">ISC BIND 9.9, 9.11, 9.12</option>';
		break;
	case "IntersectAlliance":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SNARE">SNARE Enterprise Windows Agent</option>';
		break;
	case "iT-CUBE":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="agileSI">agileSI 1.x</option>';
		break;
	case "Itron":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="OpenwaySmartMeter">Openway Smart Meter</option>';
		break;
	case "Itron":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="OpenwaySmartMeter">Openway Smart Meter</option>';
		break;
	case "junniper":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="AVT">AVT</option>'
				+ ' <option value="DDoSSecure">DDoS Secure</option>'
				+ ' <option value="DX">DX</option>'
				+ ' <option value="InfranetController">Infranet Controller</option>'
				+ ' <option value="FirewallVPN">Firewall and VPN v5.5r3 and later</option>'
				+ ' <option value="JunosWebApp">Junos WebApp Secure v4.2.x</option>'
				+ ' <option value="IDP">IDP v4.0, v4.1 & v5.0</option>'
				+ ' <option value="NSMJunipe">Network and Security Manager (NSM) and Juniper SSG v2007.1r2 to 2007.2r2, 2008.r1, 2009r1.1, 2010.x</option>'
				+ ' <option value="Junos">Junos OS 7.x to 10.x Ex Series</option>'
				+ ' <option value="SecureAccess">Secure Access</option>'
				+ ' <option value="JuniperSecurity">Juniper Security Binary Log Collector</option>'
				+ ' <option value="SecureAccess">Secure Access</option>';
		break;
	case "Kaspersky":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SecurityCenter">Security Center 9.2</option>'
				+ ' <option value="KasperskyCyberTrace">Kaspersky CyberTrace</option>';
		break;
	case "Kubernetes":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="KubernetesAuditing">Kubernetes Auditing</option>';
		break;
	case "Kisco":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Kisco">Kisco Information Systems SafeNet/i 10.11</option>';

		break;
	case "Lastline":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Lastline">Lastline Enterprise 6.0</option>';

		break;
	case "Lieberman":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Lastline">Random Password Manager 4.8x</option>';

		break;
	case "LightCyber":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="LightCyberMagna">LightCyber Magna 3.9</option>';

		break;
	case "linux_device":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="OpenSourceLinux">Open Source Linux OS 2.4 and later</option>'
				+ ' <option value="DHCPServer">DHCP Server 2.4 and later</option>'
				+ ' <option value="IPtables">IPtables kernel 2.4 and later</option>';

		break;
	case "McAfee":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="McAfeeApplication">McAfee Application / Change Control v4.5.x</option>'
				+ ' <option value="McAfeeePolicy">sudo service rsyslog restart</option>'
				+ ' <option value="McAfeeNetwork">McAfee Network Security Platform 2.x - 5.x</option>'
				+ ' <option value="McAfee Network1">McAfee Network Security Platform 6.x - 7.x and 8.x - 10.x</option>'
				+ ' <option value="McAfeeWeb">McAfee Web 6.0.0 and later</option>';

		break;
	case "MetaInfo":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="MetaIP">MetaIP 5.7.00-6059 and later</option>';

		break;
	case "windows-server":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="MicrosoftAzure">Microsoft Azure Active Directory</option>'
				+ ' <option value="MicrosoftAzurePlatform">Microsoft Azure Platform</option>'
				+ ' <option value="MicrosoftAzureSecurity">Microsoft Azure Security Center</option>'
				+ ' <option value="DNSDebug">DNS Debug</option>'
				+ ' <option value="IIS">IIS 6.0, 7.0 and 8.x</option>'
				+ ' <option value="ISA">Internet and Acceleration (ISA) Server or Threat Management Gateway 2006</option>'
				+ ' <option value="ExchangeServer">Exchange Server 2003, 2007, 2010, 2013, and 2016</option>'
				+ ' <option value="EndpointProtection">Endpoint Protection 2012</option>'
				+ ' <option value="MicrosoftHyper-V">Microsoft Hyper-V</option>'
				+ ' <option value="IASServer">IAS Server</option>'
				+ ' <option value="MicrosoftOffice">Microsoft Office 365</option>'
				+ ' <option value="MicrosoftWindowsDefender">Microsoft Windows Defender® ATP</option>'
				+ ' <option value="MicrosoftWindowsSecurityEventLog">Microsoft Windows Security Event Log</option>'
				+ ' <option value="SQLServer">SQL Server 2008, 2012, 2014 (Enterprise editions only), and 2016</option>'
				+ ' <option value="SharePoint">SharePoint 2010 and 2013</option>'
				+ ' <option value="DHCPServer">DHCP Server 2000/2003</option>'
				+ ' <option value="OperationsManager">Operations Manager 2005</option>'
				+ ' <option value="SystemCenterOperationsManager">System Center Operations Manager 2007</option>'

		;

		break;
	case "Motorola":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SymbolAP">Symbol AP firmware 1.1 to 2.1</option>';

		break;
	case "NCCGroup":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="NCCGroup">NCC Group DDos 5.13.1-2s to 516.1-0</option>';

		break;
	case "Niara":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Niara">Niara 1.6</option>';

		break;
	case "NetApp":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="DataONTAP">Data ONTAP</option>';

		break;
	case "Netgate":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="NetgatepfSense">Netgate pfSense</option>';

		break;
	case "Netskope":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="NetskopeActive">Netskope Active</option>';

		break;
	case "NGINX":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="NGINX">NGINX HTTP Server 1.15.5</option>';

		break;
	case "Niksun":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="NetVCR">NetVCR 2005 v3.x</option>';

		break;
	case "Nokia":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="FirewallNG">Firewall NG FP1, FP2, FP3, AI R54, AI R55, NGX on IPSO v3.8 and later</option>'
				+ ' <option value="VPN-1">VPN-1 NG FP1, FP2, FP3, AI R54, AI R55, NGX on IPSO v3.8 and later</option>'

		;

		break;
	case "Nominum":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Vantio">Vantio v5.3</option>'

		;

		break;
	case "Nortel":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Contivity">Contivity</option>'
				+ ' <option value="ApplicationSwitch">Application Switch v3.2 and later</option>'
				+ ' <option value="ARN">ARN v15.5</option>'
				+ ' <option value="EthernetRoutingSwitch2500">Ethernet Routing Switch 2500 v4.1</option>'
				+ ' <option value="EthernetRoutingSwitch4500">Ethernet Routing Switch 4500 v5.1</option>'
				+ ' <option value="EthernetRoutingSwitch5500">Ethernet Routing Switch 5500 v5.1</option>'
				+ ' <option value="EthernetRoutingSwitch8300">Ethernet Routing Switch 8300 v4.1</option>'
				+ ' <option value="EthernetRoutingSwitch8600">Ethernet Routing Switch 8600 v5.0</option>'
				+ ' <option value="VPNGateway">VPN Gateway v6.0, 7.0.1 and later, v8.x</option>'
				+ ' <option value="SecureRouter">Secure Router v9.3, v10.1</option>'
				+ ' <option value="SecureNetworkAccessSwitch">Secure Network Access Switch v1.6 and v2.0</option>'
				+ ' <option value="SwitchedFirewall5100">Switched Firewall 5100 v2.4</option>'
				+ ' <option value="SwitchedFirewall6000">Switched Firewall 6000 v4.2</option>'
				+ ' <option value="ThreatProtectionSystem">Threat Protection System v4.6 and v4.7</option>';

		break;
	case "Novell":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="eDirectoryv2.7">eDirectory v2.7</option>'

		;

		break;
	case "ObserveIT":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="ObserveIT">ObserveIT 5.7.x and later</option>'

		;

		break;
	case "Okta":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="OktaIdentityManagement">Okta Identity Management</option>'

		;

		break;
	case "Onapsis":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="OnapsisSecurityPlatform">Onapsis Security Platform v1.5.8 and later</option>'

		;

		break;
	case "OpenBSDProject":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="OpenBSD">OpenBSD v4.2 and later</option>'

		;

		break;
	case "OpenLDAPFoundation":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="OpenLDAP">Open LDAP 2.4.x</option>'

		;

		break;
	case "OpenSource":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SNORT">SNORT v2.x</option>'

		;

		break;
	case "OpenStack":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="OpenStack">OpenStack v2015.1</option>'

		;

		break;
	case "Oracle":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Oracle">Oracle RDBMS Audit Record versions 9i, 10g, 11g, 12c</option>'
				+ ' <option value="AuditVault">Audit Vault V10.3 and V12.2</option>'
				+ ' <option value="OracleOS">Oracle OS Audit 9i, 10g, and 11g</option>'
				+ ' <option value="OracleBEAWebLogic">Oracle BEA WebLogic 12.2.1.3.0</option>'
				+ ' <option value="OracleDatabaseListener">Oracle Database Listener 9i, 10g, and 11g</option>'
				+ ' <option value="OracleFineGrained">Oracle Fine Grained Auditing 9i and 10g</option>'

		;

		break;
	case "OSSEC":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="OSSEC">OSSEC 2.6 and later</option>'

		;

		break;
	case "PaloAltoNetworks":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="PaloAltoPA">Palo Alto PA Series Pan-OS 3.0 to 9.1</option>'
				+ ' <option value="PaloAltoEndpoint">Palo Alto Endpoint Security Manager 3.4.2.17401</option>'

		;

		break;
	case "Pirean":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Access">Access: One 2.2 with DB2 9.7</option>'

		;

		break;
	case "PostFix":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="MaiflTransferAgent">Maifl Transfer Agent 2.6.6 and later</option>'

		;

		break;
	case "ProFTPd":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="ProFTPd">ProFTPd 1.2.x, 1.3.x</option>'

		;

		break;
	case "Proofpoint":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Proofpoint">Proofpoint Enterprise Protection and Enterprise Privacy versions 7.0.2, 7.1, 7.2, 7.5, 8.0</option>'

		;

		break;
	case "PulseSecure":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="PulseSecureInfranet">Pulse Secure Infranet Controller 2.1, v3.1 and 4.0</option>'
				+ ' <option value="PulseSecurePulseConnect">Pulse Secure Pulse Connect Secure 8.2R5</option>'

		;

		break;
	case "Radware":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="AppWall">AppWall 6.5.2 and 8.2</option>'
				+ ' <option value="DefensePro">DefensePro 4.23, 5.01, 6.x and 7.x</option>'

		;

		break;
	case "Raz-LeeiSecurity":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="IBM">IBM i Firewall 15.7 and Audit 11.7</option>'

		;

		break;
	case "RedbackNetworks":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="ASE">ASE 6.1.5</option>'

		;

		break;
	case "Resolution1":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Resolution1">Resolution1 CyberSecurity</option>'

		;

		break;
	case "Riverbed":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SteelCentralNetProfiler">SteelCentral NetProfiler</option>'
				+ ' <option value="SteelCentralNetProfilerAudit">SteelCentral NetProfiler Audit</option>'

		;

		break;
	case "RSA":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="AuthenticationManager">Authentication Manager 6.x, 7.x, and 8.x</option>'

		;

		break;
	case "SafeNet":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="DataSecure">DataSecure 6.3.0 and later</option>'

		;

		break;
	case "Salesforce":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SalesforceSecurityAuditing">Salesforce Security Auditing</option>'
				+ ' <option value="SalesforceSecurity">Salesforce Security</option>'

		;

		break;
	case "SamhainLabs":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="HIDS">HIDS 2.4</option>'

		;

		break;
	case "SAP":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SAP">SAP Enterprise Threat Detection sp6</option>'

		;

		break;
	case "Seculert":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Seculertv1">Seculert v1</option>'
				+ ' <option value="Seculert">Seculert</option>'

		;

		break;
	case "Sentrigo":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Hedgehog">Hedgehog 2.5.3</option>'

		;

		break;
	case "SkyhighNetworks":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SkyhighNetworks">Skyhigh Networks Cloud Security Platform 2.4 and 3.33</option>'

		;

		break;
	case "SolarWinds":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SolarWinds">SolarWinds Orion 2011.2</option>'

		;

		break;
	case "SonicWALL":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="UTM/Firewall/VPN">UTM/Firewall/VPN Appliance 3.x and later</option>'

		;

		break;
	case "Sophos":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SophosAstaro">Sophos Astaro Security Gateway 17.x</option>'
				+ ' <option value="SophosEnterprise">Sophos Enterprise Console 4.5.1 and 5.1</option>';

		break;
	case "Sourcefire":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SourcefireIntrusion">Sourcefire Intrusion Sensor IS 500, 2.x, 3.x, 4.x</option>'

				+ ' <option value="SourcefireDefenseCenter">Sourcefire Defense Center</option>';

		break;
	case "Splunk":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="MicrosoftWindows">MicrosoftWindows Security Event Log</option>';

		break;
	case "Squid":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Squid">Squid Web Proxy 2.5 and later</option>'

		;

		break;
	case "StartentNetworks":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="StartentNetworks">Startent Networks</option>'

		;

		break;
	case "STEALTHbitsTechnologies":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="STEALTHbitsFileActivityMonitor">STEALTHbits File Activity Monitor</option>'
				+ ' <option value="StealthINTERCEPT">StealthINTERCEPT</option>'
				+ ' <option value="STEALTHbitsStealthINTERCEPTAlerts">STEALTHbits StealthINTERCEPT Alerts</option>'
				+ ' <option value="STEALTHbitsStealthINTERCEPTAnalytics">STEALTHbits StealthINTERCEPT Analytics</option>';

		break;
	case "Sun":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SunSolarisDHCP">Sun Solaris DHCP 2.8</option>'
				+ ' <option value="SunSolarisOS">Sun Solaris OS 5.8, 5.9</option>'
				+ ' <option value="SunSolarisSendmail">Sun Solaris Sendmail 2.x</option>'
				+ ' <option value="BSM">Sun Solaris Basic Security Mode (BSM) 5.10 and 5.11</option>'
				+ ' <option value="SunONELDAP">Sun ONE LDAP v11.1</option>'

		;

		break;
	case "Sybase":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SybaseASE">Sybase ASE 15.0 and later</option>'

		;

		break;
	case "Symantec":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SymantecEndpointProtection">Symantec Endpoint Protection 11, 12, and 14</option>'
				+ ' <option value="SymantecSGSAppliance">Symantec SGS Appliance 3.x and later</option>'
				+ ' <option value="SymantecSSC">Symantec SSC 10.1</option>'
				+ ' <option value="DLP">Symantec Data Loss Prevention (DLP) 8.x</option>'
				+ ' <option value="SymantecEncryptionManagementServer">Symantec Encryption Management Server 3.0x</option>'

		;

		break;
	case "Symark":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SymarkPowerBroker">Symark PowerBroker 4.0</option>'

		;

		break;
	case "SysFlow":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="SysFlow">SysFlow 1.0</option>'

		;

		break;
	case "ThreatGRID":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="MalwareThreat">Malware Threat Intelligence Platform 2.0</option>'

		;

		break;
	case "TippingPoint":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="IPS">Intrusion Prevention System (IPS) 1.4.2 to 3.2.x</option>'
				+ ' <option value="X505/X506">X505/X506 2.5 and later</option>';

		break;
	case "TopLayer":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="IPS5500">IPS 5500 4.1 and later</option>'

		;

		break;
	case "TrendMicro":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="TrendMicroApexCentral">Trend Micro Apex Central (version 1)</option>'
				+ ' <option value="TrendMicroControlManager">Trend Micro Control Manager 5.0 or 5.5 with hotfix 1697 or hotfix 1713 after SP1 Patch 1; 6.0 and 7.0.</option>'
				+ ' <option value="TrendMicroDeepDiscoveryAnalyzer">Trend Micro Deep Discovery Analyzer 5.0, 5.5, 5.8 and 6.0</option>'
				+ ' <option value="TrendMicroDeepDiscoveryDirector">Trend Micro Deep Discovery Director 3.0</option>'
				+ ' <option value="TrendMicroDeepDiscoveryEmailInspector">Trend Micro Deep Discovery Email Inspector 3.0</option>'
				+ ' <option value="TrendMicroDeepDiscoveryInspector">Trend Micro Deep Discovery Inspector 3.0 to V3.8, 5.0 and 5.1</option>'
				+ ' <option value="TrendMicroDeepSecurity">Trend Micro Deep Security 9.6.1532 to 12.0</option>'
				+ ' <option value="TrendMicroOfficeScan">Trend Micro Office Scan 8.x and 10.x</option>'

		;

		break;
	case "Tripwire":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="TripwireEnterpriseManager">Tripwire Enterprise Manager 5.2 and later</option>'

		;

		break;
	case "TroposNetworks":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="TroposControl">Tropos Control 7.7</option>'

		;

		break;
	case "Trusteer":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="ApexLocalEventAggregator">Apex Local Event Aggregator 1304.x and later</option>'

		;

		break;
	case "VectraNetworks":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="VectraNetworksVectra">Vectra Networks Vectra v2.2</option>'

		;

		break;
	case "Verdasys":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="DigitalGuardian">Digital Guardian 6.0.x</option>'

		;

		break;
	case "Vericept":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Content360">Content 360 up to 8.0</option>'

		;

		break;
	case "VMware":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="CarbonBlackAppControl">Carbon Black App Control 8.0.x to 8.5.x</option>'
				+ ' <option value="VMwareESX">VMware ESX or ESXi 3.x, 4.x, 5.x and 6.x</option>'
				+ ' <option value="VMwarevCenter">VMware vCenter v5.x and v6.x</option>'
				+ ' <option value="VMwarevCloudDirector">VMware vCloud Director 5.1 - 10.0</option>'
				+ ' <option value="VMwarevShield">VMware vShield0</option>'

		;

		break;
	case "Vormetric":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="VormetricDataSecurity">Vormetric Data Security</option>'

		;

		break;

	case "Watchguard":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="WatchGuardFirewareOS">WatchGuard Fireware OS</option>'

		;

		break;
	case "Websense":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="Websense">Websense</option>'

		;

		break;
	case "Zscaler":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="ZscalerNSS">Zscaler Nanolog Streaming Service (Zscaler NSS) 6.0</option>'
				+ ' <option value="ZscalerPrivateAccess">Zscaler Private Access</option>'

		;

		break;

	case "FortiGate 2.5":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="FortiGate">FortiGate</option>'

		;

		break;

	case "FortiGate 2.8+":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="FortiGate">FortiGate</option>'

		;

		break;

	case "FortiGate 300c":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="FortiGate">FortiGate</option>'

		;

		break;

	case "FortiGate 5.0+":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="FortiGate">FortiGate</option>'

		;

		break;
	case "Fortigate Active Response":
		html = '<option value="-1">Please Select Device SubType </option>'
				+ ' <option value="FortiGate">FortiGate</option>'

		;

		break;

	default:

		break;

	}

	document.getElementById("devicesubtype").innerHTML = html;
}

var datajstree = [ {
	id : "padre1",
	parent : "#",
	text : "Authentication",

}, {
	id : "padre2",
	parent : "#",
	text : "Complience"
}, {
	id : "padre3",
	parent : "#",
	text : "Log Source"
}, {
	id : "padre4",
	parent : "#",
	text : "Network Monitoring"
}, {
	id : "padre5",
	parent : "#",
	text : "Security"
}, {
	id : "padre6",
	parent : "#",
	text : "System Monitoring"
}, {
	id : "padre7",
	parent : "#",
	text : "Usage Monitoring"
}, {
	id : "id3",
	parent : "padre3",
	text : "AntiVirus"
}, {
	id : "id4",
	parent : "padre3",
	text : "SNMP"
}, {
	id : "id5",
	parent : "padre3",
	text : "Webfilter"
}, {
	id : "id6",
	parent : "padre3",
	text : "WMIC"
}, {
	id : "id7",
	parent : "padre3",
	text : "Syslog"
}, {
	id : "id8",
	parent : "padre3",
	text : "windows-server"
} ];

var selectedTreeNodes = []

function treeview() {

	var to = false;
	document.getElementById("container-albero").innerHTML = "<div id='test'></div>";
	$('#ricerca-enti').keyup(function() {
		if (to) {
			clearTimeout(to);
		}
		to = setTimeout(function() {
			var v = $('#ricerca-enti').val();
			$('#test').jstree(true).search(v);
		}, 250);
	});

	// $(document).ready(function() {

	$("#test").on(
			"changed.jstree",
			function(e, data) {

				// console.log('Selezionati ' + data.changed.selected); //
				// Selezionati
				// padre1

				// console.log(data.changed); // {selected: Array(1),
				// deselected:
				// Array(0)}
				// console.log('Deselezionati ' + data.changed.deselected); //
				// Deselezionati
				// padre1
				// console.log(data.node.text); // Authentication

				if (data.changed.selected.length > 0) {
					// alert(data.changed.selected.length);
					selectedTreeNodes.push(data.node.text);
					// alert(selectedTreeNodes);
					let sting = selectedTreeNodes.toString();

					// alert(sting);
				} else {
					selectedTreeNodes.splice(selectedTreeNodes
							.indexOf(data.node.text), 1);
					// alert(selectedTreeNodes.indexOf(data.node.text),1);
				}
				// console.log(selectedTreeNodes);
			}).jstree({

		plugins : [ 'checkbox', 'search', 'changed', 'contextmenu' ],
		contextmenu : {
			select_node : false,
			items : contextMenu
		},
		checkbox : {
			three_state : false
		},
		search : {
			show_only_matches : true
		},
		core : {

			themes : {
				icons : false
			},

			data : datajstree,
		}
	}).bind("loaded.jstree", function(event, data) {
		$(this).jstree("open_all");
	});
	// });

	function contextMenu(node) {
		var items = {};
		if (node.children.length > 0) {/*
										 * items.selezionaTutti = { label :
										 * 'Seleziona tutti', icon : 'fa
										 * fa-check-square', action :
										 * function(questo) { console.log(this);
										 * console.log(questo); } }
										 */
		}
		return items;
	}

}

function Addnewgroup1() {

	$('#hideshowaddgroup').show();
	$('#hideshowaddgroup2').hide();

}
let randomcount = 0;
function Addnewgroup() {

	var addeddata = $('#group_name').val();

	if (addeddata == null || addeddata == "") {

	} else {
		randomcount = randomcount + 1;

		var myObject = null;

		myObject = new Object();

		myObject.id = "id0" + randomcount;
		myObject.parent = "padre3";
		myObject.text = addeddata;

		datajstree.push(myObject);
		treeview();
		$('#hideshowaddgroup').hide();
		$('#hideshowaddgroup2').show();
	}

}

$(document).ready(function() {
	$("input[name$='timestamp']").click(function() {
		var test = $(this).val();
		if (test == "SpecificInterval") {
			$('#starttimeendtimediv').show();
		} else {
			$('#starttimeendtimediv').hide();
		}

	});
});

function Add_Next1() {

	if (!Add_Next1111()) {
		// alert("inside if")
		event.preventDefault();

	} else {
		// alert("inside else");

		$('#step-1').hide();
		$('#step-2').show();
		$('#step-3').hide();
		$('#step-4').hide();
		$('#step-5').hide();
		$('#fornoval').hide();
		var html = '<div role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" style="width: 40%" class="progress-bar progress-bar-striped progress-bar-animated rounded-pill bg-warning"></div>';
		document.getElementById("progressbardiv").innerHTML = html;
	}
}
function Add_Next2() {

	if (!addNodeCheck()) {
		event.preventDefault();
		// $('#step-2').show();
	} else {
		$('#step-3').show();
		$('#step-1').hide();
		$('#step-2').hide();

		$('#step-4').hide();
		$('#step-5').hide();
	}

	var html = '<div role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" style="width: 60%" class="progress-bar progress-bar-striped progress-bar-animated rounded-pill bg-warning"></div>';
	document.getElementById("progressbardiv").innerHTML = html;

}
function Add_Pre2() {

	$('#step-1').show();
	$('#step-2').hide();
	$('#step-3').hide();
	$('#step-4').hide();
	$('#step-5').hide();

	var html = '<div role="progressbar" aria-valuenow="20" aria-valuemin="0" aria-valuemax="100" style="width: 20%" class="progress-bar progress-bar-striped progress-bar-animated rounded-pill bg-warning"></div>';
	document.getElementById("progressbardiv").innerHTML = html;

}
function Add_Next3() {

	if (!checkform()) {
		event.preventDefault();
		// $('#step-2').show();
	} else {
		$('#step-1').hide();
		$('#step-2').hide();
		$('#step-3').hide();
		$('#step-4').show();
		$('#step-5').hide();

	}
	// $('#step-1').hide();
	// $('#step-2').hide();
	// $('#step-3').hide();
	// $('#step-4').show();
	// $('#step-5').hide();

	var html = '<div role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" style="width: 80%;" class="progress-bar progress-bar-striped progress-bar-animated rounded-pill"></div>';
	document.getElementById("progressbardiv").innerHTML = html;

}
function Add_Pre3() {

	$('#step-1').hide();
	$('#step-2').show();
	$('#step-3').hide();
	$('#step-4').hide();
	$('#step-5').hide();

	var html = '<div role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" style="width: 40%" class="progress-bar progress-bar-striped progress-bar-animated rounded-pill bg-warning"></div>';
	document.getElementById("progressbardiv").innerHTML = html;

}
function Add_Pre4() {

	$('#step-1').hide();
	$('#step-2').hide();
	$('#step-3').show();
	$('#step-4').hide();
	$('#step-5').hide();

	var html = '<div role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" style="width: 60%" class="progress-bar progress-bar-striped progress-bar-animated rounded-pill bg-warning"></div>';
	document.getElementById("progressbardiv").innerHTML = html;

}

function Add_Next4() {

	var selecttagval = $('#Protocol').val();

	// if (selecttagval == "-1") {
	//
	// $('#syslog').hide();
	// $('#WMIC').hide();
	// $('#HTTP').hide();
	// $('#MySQL').hide();
	// $('#SNMP').hide();
	// $('#SMTP').hide();
	// $('#TCP').hide();
	// $('#SMB').hide();
	// $('#oracle').hide();
	// $('#AMQP').hide();
	// $('#fornoval').show();
	//
	// } else

	if (!Add_Next44444()) {
		event.preventDefault();
		// $('#step-2').show();
	} else {

		if (selecttagval == "SysLog") {

			$('#syslog').show();
			$('#WMIC').hide();
			$('#HTTP').hide();
			$('#MySQL').hide();
			$('#SNMP').hide();
			$('#SMTP').hide();
			$('#TCP').hide();
			$('#SMB').hide();
			$('#oracle').hide();
			$('#AMQP').hide();
			$('#fornoval').hide();

		} else if (selecttagval == "WMIC") {

			$('#syslog').hide();
			$('#WMIC').show();
			$('#HTTP').hide();
			$('#MySQL').hide();
			$('#SNMP').hide();
			$('#SMTP').hide();
			$('#TCP').hide();
			$('#SMB').hide();
			$('#oracle').hide();
			$('#AMQP').hide();
			$('#fornoval').hide();

		} else if (selecttagval == "HTTP") {

			$('#syslog').hide();
			$('#WMIC').hide();
			$('#HTTP').show();
			$('#MySQL').hide();
			$('#SNMP').hide();
			$('#SMTP').hide();
			$('#TCP').hide();
			$('#SMB').hide();
			$('#oracle').hide();
			$('#AMQP').hide();
			$('#fornoval').hide();

		} else if (selecttagval == "MySQL") {

			$('#syslog').hide();
			$('#WMIC').hide();
			$('#HTTP').hide();
			$('#MySQL').show();
			$('#SNMP').hide();
			$('#SMTP').hide();
			$('#TCP').hide();
			$('#SMB').hide();
			$('#oracle').hide();
			$('#AMQP').hide();
			$('#fornoval').hide();

		} else if (selecttagval == "SNMP") {

			$('#syslog').hide();
			$('#WMIC').hide();
			$('#HTTP').hide();
			$('#MySQL').hide();
			$('#SNMP').show();
			$('#SMTP').hide();
			$('#TCP').hide();
			$('#SMB').hide();
			$('#oracle').hide();
			$('#AMQP').hide();
			$('#fornoval').hide();

		} else if (selecttagval == "SMTP") {

			$('#syslog').hide();
			$('#WMIC').hide();
			$('#HTTP').hide();
			$('#MySQL').hide();
			$('#SNMP').hide();
			$('#SMTP').show();
			$('#TCP').hide();
			$('#SMB').hide();
			$('#oracle').hide();
			$('#AMQP').hide();
			$('#fornoval').hide();

		} else if (selecttagval == "TCP/UDP") {

			$('#syslog').hide();
			$('#WMIC').hide();
			$('#HTTP').hide();
			$('#MySQL').hide();
			$('#SNMP').hide();
			$('#SMTP').hide();
			$('#TCP').show();
			$('#SMB').hide();
			$('#oracle').hide();
			$('#AMQP').hide();
			$('#fornoval').hide();

		} else if (selecttagval == "SMB") {

			$('#syslog').hide();
			$('#WMIC').hide();
			$('#HTTP').hide();
			$('#MySQL').hide();
			$('#SNMP').hide();
			$('#SMTP').hide();
			$('#TCP').hide();
			$('#SMB').show();
			$('#oracle').hide();
			$('#AMQP').hide();
			$('#fornoval').hide();

			$('#SMB_Domain_div').hide();
			$('#SMB_Standalone_div').hide();

		} else if (selecttagval == "Oracle") {

			$('#syslog').hide();
			$('#WMIC').hide();
			$('#HTTP').hide();
			$('#MySQL').hide();
			$('#SNMP').hide();
			$('#SMTP').hide();
			$('#TCP').hide();
			$('#SMB').hide();
			$('#oracle').show();
			$('#AMQP').hide();
			$('#fornoval').hide();

			$('#oracle_SID').hide();
			$('#oracle_Servicename').hide();

		} else if (selecttagval == "AMQP") {

			$('#syslog').hide();
			$('#WMIC').hide();
			$('#HTTP').hide();
			$('#MySQL').hide();
			$('#SNMP').hide();
			$('#SMTP').hide();
			$('#TCP').hide();
			$('#SMB').hide();
			$('#oracle').hide();
			$('#AMQP').show();
			$('#fornoval').hide();

		}

		$('#step-1').hide();
		$('#step-2').hide();
		$('#step-3').hide();
		$('#step-4').hide();
		$('#step-5').show();
	}
	var html = '<div role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" style="width: 100%; background-color:green;" class="progress-bar progress-bar-striped progress-bar-animated rounded-pill"></div>';
	document.getElementById("progressbardiv").innerHTML = html;

}

function Add_Pre5() {

	$('#step-1').hide();
	$('#step-2').hide();
	$('#step-3').hide();
	$('#step-4').show();
	$('#step-5').hide();

	var html = '<div role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" style="width: 80%;" class="progress-bar progress-bar-striped progress-bar-animated rounded-pill"></div>';
	document.getElementById("progressbardiv").innerHTML = html;

}

function oracleradioonchange() {

	if ($("#oracle_radio1").is(":checked")) {

		$('#oracle_SID').show();
		$('#oracle_Servicename').hide();

	} else if ($("#oracle_radio2").is(":checked")) {

		$('#oracle_Servicename').show();
		$('#oracle_SID').hide();

	} else {

		$('#oracle_Servicename').hide();
		$('#oracle_SID').hide();

	}

}

function radioonchange() {

	if ($("#SMB_radio1").is(":checked")) {

		$('#SMB_Domain_div').show();
		$('#SMB_Standalone_div').hide();

	} else if ($("#SMB_radio2").is(":checked")) {

		$('#SMB_Standalone_div').show();
		$('#SMB_Domain_div').hide();

	} else {

		$('#SMB_Domain_div').hide();
		$('#SMB_Standalone_div').hide();

	}

}

$("#Add_Next5").click(function() {

	if (!Add_Next5555()) {
		event.preventDefault();

	} else {
		addBranchSave();
	}
}).show();
function addBranchSave() {

	var myString1 = JSON.stringify(selectedTreeNodes);
	// alert(myString1);
	myString = selectedTreeNodes.toString();
	// alert(myString);

	// alert("Node Added");
	// console.log("Node Added");
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/Add_NewNode";
	// var serviceUrl = "Add_NewNode";
	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				data : "value=" + myString + "&deviceip="
						+ $('#deviceip').val() + "&deviceid="
						+ $('#deviceid').val() + "&siteaddress="
						+ $('#siteaddress').val() +"&regionname="
						+ $('#regionname').val() + "&city=" + $('#city').val()
						+ "&deviceid_1=" + $('#deviceid_1').val() + "&pincode="
						+ $('#pincode').val() + "&customer="
						+ $('#customer').val() + "&subcustomer="
						+ $('#subcustomer').val() + "&criticality="
						+ $('#criticality').val() + "&asset="
						+ $('#asset').val() + "&description="
						+ $('#description').val()

			}).done(
			function(data) {
				// alert(data);
				if (data == "success") {
					swal({
						background : '#191c24',
						title : "Successful!",
						text : "Record Insert successfully!",
						type : "success",
						width : 300,
						// showCancelButton: false,
						// confirmButtonClass: "btn btn-danger",
						// cancelButtonClass: "btn btn-danger m-l-10",
						// confirmButtonText: "OK",
						buttons : false,
						allowOutsideClick : false,
						// }).then(function (data) {
						preConfirm : function() {
							var l = window.location;
							var base_url = l.protocol + "//" + l.host + "/"
									+ l.pathname.split('/')[1];
							window.location.href = base_url
									+ "/admin/adminaddnode";
						}
					});

				} else {

				}
			});
}
var checkform = function() {

	indexError = 0;

	if ($('#deviceid').val() === '-1') {
		callToolTip7777('deviceid', 'show');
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
var callToolTip7777 = function(fieldName, status) {

	if (fieldName === "deviceid") {
		var errorMessage = "<span>Please Select Source Type<span>";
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
$('#deviceid').on('focus', function() {
	callToolTip7777('deviceid', 'destroy');
});



// focus out

$('#deviceid').on('focusout', function() {
	var usertype = $('#deviceid').val();

	if (usertype == "") {
		callToolTip7777('deviceid', 'show');
	} else {
		callToolTip7777('deviceid', 'hide');
	}
});


// /////////
var Add_Next44444 = function() {

	indexError = 0;

	if ($('#Protocol').val() === '-1') {
		callToolTip44444('Protocol', 'show');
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
var callToolTip44444 = function(fieldName, status) {

	if (fieldName === "Protocol") {
		var errorMessage = "<span>Please Select Protocol<span>";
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
$('#Protocol').on('focus', function() {
	callToolTip44444('Protocol', 'destroy');
});

// focus out

$('#Protocol').on('focusout', function() {
	var usertype = $('#Protocol').val();

	if (usertype == "") {
		callToolTip44444('Protocol', 'show');
	} else {
		callToolTip44444('Protocol', 'hide');
	}
});
// /////
var Add_Next5555 = function() {

	indexError = 0;

	if ($('#Syslog_name').val().trim() === '') {
		callToolTip5555('Syslog_name', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#Syslog_sourceIp').val().trim() === '') {
		callToolTip5555('Syslog_sourceIp', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#SysLog_port').val().trim() === '') {
		callToolTip5555('SysLog_port', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#SysLog_Version').val().trim() === '') {
		callToolTip5555('SysLog_Version', 'show');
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

	if (fieldName === "Syslog_name") {
		var errorMessage = "<span>Please Enter Syslog Name<span>";
	} else if (fieldName === "Syslog_sourceIp") {
		var errorMessage = "<span>Please Enter Syslog SourceIp<span>";
	} else if (fieldName === "SysLog_port") {
		var errorMessage = "<span>Please Enter SysLog Port<span>";
	} else if (fieldName === "SysLog_Version") {
		var errorMessage = "<span>Please Enter SysLog Version<span>";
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
$('#Syslog_name').on('focus', function() {
	callToolTip5555('Syslog_name', 'destroy');
});
$('#Syslog_sourceIp').on('focus', function() {
	callToolTip5555('Syslog_sourceIp', 'destroy');
});
$('#SysLog_port').on('focus', function() {
	callToolTip5555('SysLog_port', 'destroy');
});

$('#SysLog_Version').on('focus', function() {
	callToolTip5555('SysLog_Version', 'destroy');
});

// focus out

$('#Syslog_name').on('focusout', function() {
	var usertype = $('#Syslog_name').val();

	if (usertype == "") {
		callToolTip5555('Syslog_name', 'show');
	} else {
		callToolTip5555('Syslog_name', 'hide');
	}
});

$('#Syslog_sourceIp').on('focusout', function() {
	var usertype = $('#Syslog_sourceIp').val();

	if (usertype == "") {
		callToolTip5555('Syslog_sourceIp', 'show');
	} else {
		callToolTip5555('Syslog_sourceIp', 'hide');
	}
});
$('#SysLog_port').on('focusout', function() {
	var usertype = $('#SysLog_port').val();

	if (usertype == "") {
		callToolTip5555('SysLog_port', 'show');
	} else {
		callToolTip5555('SysLog_port', 'hide');
	}
});

$('#SysLog_Version').on('focusout', function() {
	var usertype = $('#SysLog_Version').val();

	if (usertype == "") {
		callToolTip5555('SysLog_Version', 'show');
	} else {
		callToolTip5555('SysLog_Version', 'hide');
	}
});
// /////
var Add_Next1111 = function() {
	values1 = [];

	indexError = 0;

	values1 = $("#test").jstree("get_checked", null, true)

	if (!(values1.length > 0)) {

		// callToolTipAdd_Next1111('test', 'show');
		$('#fornoval').show();
		$('#fornoval2').show();

		indexError = indexError + 1;

	} else {

		$('#fornoval').hide();
		$('#fornoval2').hide();
	}

	if (indexError > 0) {

		return false;

	} else {
		return true;

	}

};
var callToolTipAdd_Next1111 = function(fieldName, status) {

	if (fieldName === "test") {
		var errorMessage = "<span>Please Select Log Sources<span>";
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

//$(document)
//		.on(
//				'click',
//				'.jstree-checkbox',
//				function() {
//
//					var checkbox = document
//							.getElementsByClassName("jstree-anchor jstree-hovered jstree-clicked");
//					if (checkbox.checked != true) {
//						$('#fornoval').hide();
//						$('#fornoval2').hide();
//					}
//				})


$(document)
		.on(
				'click',
				'.jstree-clicked',
				function() {
						$('#fornoval').hide();
						$('#fornoval2').hide();
					
				})
		
