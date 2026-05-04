/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
$(function () {
    $("#setsource").multiselect({
        buttonWidth: '97%',
        // includeSelectAllOption: true,
        enableFiltering: true
    });

});
function getDeviceType(type) {
    var html = '';
    if (type === "firewall") {
        html = '<option value="-1">Please Select Device Type </option>' +
                ' <option value="ciscofirewall">Cisco </option>' +
                '<option value="fortigatefirewall">Fortigate </option>' +
                '<option value="huaweifirewall">Huawei </option>' +
                '<option value="junniperfirewall">Junniper </option>' +
                '<option value="sonicwallfirewall">Sonicwall </option>';
    } else if (type === "router") {
        html = '<option value="-1">Please Select Device Type </option>' +
                ' <option value="ciscorouter">Cisco </option>' +
                '<option value="fortigaterouter">Fortigate </option>' +
                '<option value="huaweirouter">Huawei </option>' +
                '<option value="junniperrouter">Junniper </option>' +
                '<option value="sonicwallrouter">Sonicwall </option>';
    } else if (type === "server") {
        html = '<option value="-1">Please Select Device Type </option>' +
                '<option value="windows-server">Windows Server </option>';
    } else if (type === "linux") {
        html = '<option value="-1">Please Select Device Type </option>' +
                '<option value="linux-server">Linux Server </option>';
    }
    document.getElementById("devicetype").innerHTML = html;
}

function getEventSource(action_type) {
////alert(action_type)
    if (action_type === "ciscofirewall") {
        $('#windoesserverdiv').hide();
        $('#ciscofirewalldiv').show();
    }
    if (action_type === "windows-server") {
        $('#ciscofirewalldiv').hide();
        $('#windoesserverdiv').show();
    }

    var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/getActionEventSource";
   // var serviceUrl = "getActionEventSource";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data: "&actionType=" + action_type
    }).done(function (data) {

        var d = data;
     // //alert(d);
        var length = d.length;
        var html = '<select id="setsource" tabindex="2" class="form-control"  data-toogle="tooltip" name="setsource" multiple="multiple" >';
//        html += '<option value="any"> All</option>';
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("Setsourcetype").innerHTML = html;
        $("#setsource").multiselect({
            buttonWidth: '97%',
             includeSelectAllOption: true,
            enableFiltering: true
        });
    });
   

}
function getsourceipp(value) {
	////alert(value)
	        if (value === "custom") {
	            document.getElementById('custom_source_ipval').removeAttribute('disabled');
	            document.getElementById('customip').removeAttribute('disabled');
	        } else {
	        	$('#customip').val('');
	            document.getElementById("customip").setAttribute("disabled", false);
	            $('#custom_source_ipval').val('');
	            document.getElementById("custom_source_ipval").setAttribute("disabled", false);
	        }


	    }
//function getsourceipp(value) {
//    if (value === "custom") {
//        document.getElementById('customip').removeAttribute('disabled');
//    } else {
//        $('#customip').val('');
//        document.getElementById("customip").setAttribute("disabled", false);
//    }
//}

function getsourceport(value) {
    if (value === "custom") {
        document.getElementById('custom_source_portval').removeAttribute('disabled');
    } else {
        $('#custom_source_portval').val('');
        document.getElementById("custom_source_portval").setAttribute("disabled", false);
    }
}
var callToolTip3 = function (fieldName, status) {
    if (fieldName === "actionmame") {
        var errorMessage = "<span>Please Enter Action Name  <span>";
    } else if (fieldName === "actiontype") {
        var errorMessage = "<span>Please Select Action Type<span>";
    } else if (fieldName === "devicetype") {
        var errorMessage = "<span>Please Select Device Type <span>";
    } else if (fieldName === "Setsourcetype") {
        var errorMessage = "<span>Please Select Event Source <span>";
    } else if (fieldName === "source_flow") {
        var errorMessage = "<span>Please Select Source IP <span>";
    } else if (fieldName === "custom_source_ipval") {
        var errorMessage = "<span>Please Enter Custom Source IP <span>";
    } else if (fieldName === "username") {
        var errorMessage = "<span>Please Enter Username <span>";
    } else if (fieldName === "password") {
        var errorMessage = "<span>Please Enter Password <span>";
    } else if (fieldName === "source_ip_type") {
        var errorMessage = "<span>Please Select Source IP Type <span>";
    } else if (fieldName === "customip") {
        var errorMessage = "<span>Please Enter Customer Source IP <span>";
    } else if (fieldName === "source_port") {
        var errorMessage = "<span>Please Select Source Port Type <span>";
    } else if (fieldName === "custom_source_portval") {
        var errorMessage = "<span>Please Enter Cutomer Source Port <span>";
    } else if (fieldName === "protocol") {
        var errorMessage = "<span>Please Select Protocol <span>";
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


var addNodeCheck = function () {

    ////console.log(emailExistCheck());
    indexError = 0;

    if ($('#actionmame').val().trim() === '') {
        callToolTip3('actionmame', 'show');
        if (indexError === 0) {

        }
        indexError = indexError + 1;
    }
  
    if ($('#actiontype').val().trim() === '' || $('#actiontype').val().trim() === '-1') {

        callToolTip3('actiontype', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    if ($('#devicetype').val().trim() === '' || $('#devicetype').val().trim() === '-1') {

        callToolTip3('devicetype', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    var selectedValues = [];
    $("#setsource :selected").each(function() {
        selectedValues.push($(this).val());
    });
     ////alert("selectedValues " + selectedValues.toString() === '');
    if (selectedValues.toString() === '') {
        callToolTip3('Setsourcetype', 'show');

        indexError = indexError + 1;
    }
//    if ($('#setsource').val().trim() === '' || $('#setsource').val().trim() === '-1') {
//
//
//        callToolTip3('setsource', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//    
   

        if ($('#actiontype').val()=== "firewall" ) {
    	 if ($('#source_flow').val().trim() === 'custom') {

    	    	if ($('#custom_source_ipval').val().trim() === '') {
    	            callToolTip3('custom_source_ipval', 'show');
    	            if (indexError === 0) {

    	            }
    	            indexError = indexError + 1;
    	        }

    	     

    	    } else if ($('#source_flow').val().trim() === '' || $('#source_flow').val().trim() === '-1') {

    	        callToolTip3('source_flow', 'show');
    	        if (indexError === 0) {

    	        }
    	        indexError = indexError + 1;
    	    }

    if ($('#username').val().trim() === '') {
        callToolTip3('username', 'show');
        if (indexError === 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#password').val().trim() === '') {
        callToolTip3('password', 'show');
        if (indexError === 0) {

        }
        indexError = indexError + 1;
    }
    }
    else if ($('#actiontype').val()=== "server" ){
    	if ($('#source_ip_type').val().trim() === 'custom') {

            if ($('#customip').val().trim() === '') {
                callToolTip3('customip', 'show');
                if (indexError === 0) {

                }
                indexError = indexError + 1;
            }


        } else if ($('#source_ip_type').val().trim() === '' || $('#source_ip_type').val().trim() === '-1') {

            callToolTip3('source_ip_type', 'show');
            if (indexError === 0) {

            }
            indexError = indexError + 1;
        }


        if ($('#source_port').val().trim() === 'custom') {

            if ($('#custom_source_portval').val().trim() === '') {
                callToolTip3('custom_source_portval', 'show');
                if (indexError === 0) {

                }
                indexError = indexError + 1;
            }



        } else if ($('#source_port').val().trim() === '' || $('#source_port').val().trim() === '-1') {

            callToolTip3('source_port', 'show');
            if (indexError === 0) {

            }
            indexError = indexError + 1;
        }

        if ($('#source_port').val().trim() === '') {
            callToolTip3('source_port', 'show');
            if (indexError === 0) {

            }
            indexError = indexError + 1;
        }

    if ($('#protocol').val().trim() === '' || $('#protocol').val().trim() === '-1') {
        callToolTip3('protocol', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    }
    if (indexError > 0) {
        return false;

    } else {

        return true;
    }
};


//Focus Out


$('#actionmame').on('focusout', function () {
    var usertype = $('#actionmame').val();

    if (usertype == "") {
        callToolTip3('actionmame', 'show');
    } else {
        callToolTip3('actionmame', 'hide');
    }
});


//on focus


$('#actionmame').on('focus', function () {
    callToolTip3('actionmame', 'destroy');
});



$("#addaction").click(function () {

    if (!addNodeCheck())
    {
        event.preventDefault();

    } else if (addNodeCheck())
    {
        ////alert("inside else")
        addAction();
    }

}).show();
function addAction() {
    var source_ip = "NA";
    var source_port = "NA";
    var username;
    var password;
    var action_type=$('#devicetype').val();
    var protocol = "NA";
    if ($('#devicetype').val() === "ciscofirewall") {
        action_type = "ciscofirewall";
        if ($('#source_flow').val() === "custom") {
            source_ip = $('#custom_source_ipval').val();
        } else {
            source_ip = $('#source_flow').val();
        }
        username = $('#username').val();
        password = $('#password').val();
    } else if ($('#devicetype').val() === "windows-server") {
        action_type = "windowserveraction";
        protocol = $('#protocol').val();
        if ($('#source_ip_type').val() === "custom") {
            source_ip = $('#customip').val();
        } else {
            source_ip = $('#source_ip_type').val();
        }
        if ($('#source_port').val() === "custom") {
            source_port = $('#custom_source_portval').val();
        } else {
            source_port = $('#source_port').val();
        }
        username = "NA";
        password = "NA";
    }
    var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/sendAction";
 //   var serviceUrl = "sendAction";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "&action_name=" + $('#actionmame').val()
                + "&action_tyrp=" + action_type
                + "&event_source=" + $('#setsource').val()
                + "&source_ip=" + source_ip
                + "&source_port=" + source_port
                + "&protocol=" + protocol
                + "&username=" + username
                + "&password=" + password
                + "&activitystatus=" + $("input[name='ruleaction']:checked").val()
    }).done(function (data) {
         ////alert(data);
        if (data === "success") {
            swal({
            	background:'#191c24',
                title:"Successfully!",
                text:"Record Insert successfully!",
                type:"success",
                width: 300,
              showCancelButton:false,
                confirmButtonClass:"btn btn-success",
               // cancelButtonClass:"btn btn-danger m-l-10"
            }).then(function (data) {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/adminaddaction";
                    });

        } else if (data === "clinetfail") {
            swal({
            	background:'#191c24',
                title: "Error!",
                text: "Server Not Communicating !",
                type: "fail",
                width: 300,
              showCancelButton:false,
                confirmButtonClass:"btn btn-success",
               // cancelButtonClass:"btn btn-danger m-l-10"
            }).then(function (data) {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/adminaddaction";
                    });

        }
    });

};
$('#setrulereset').click(function () {
////alert('ok')

    

  $('#actionmame').val('');
$('#custom_source_ipval').val('');
$('#custom_source_portval').val('');
$('#customip').val('');
$('#username').val('');
$('#password').val('');
$('#appname').val('');

    $("#actiontype option:selected").prop("selected", false);
   // $("#actiontype").multiselect('refresh');


    $("#devicetype option:selected").prop("selected", false);
    //$("#devicetype").multiselect('refresh');
    
    $("#setsource option:selected").prop("selected", false);
    $("#setsource").multiselect('refresh');
    $("#actiontype option:selected").prop("selected", false);
   // $("#actiontype").multiselect('refresh');
    $("#source_ip_type option:selected").prop("selected", false);
   // $("#source_ip_type").multiselect('refresh');
    $("#source_port option:selected").prop("selected", false);
   // $("#source_port").multiselect('refresh');
    $("#source_flow option:selected").prop("selected", false);
    //$("#source_flow").multiselect('refresh');
    $("#protocol option:selected").prop("selected", false);
   // $("#protocol").multiselect('refresh');
  

  callToolTip3('actionmame', 'hide');
  callToolTip3('actiontype', 'hide');
  callToolTip3('devicetype', 'hide');
  callToolTip3('Setsourcetype', 'hide');
  callToolTip3('source_ip_type', 'hide');
  callToolTip3('customip', 'hide');
  callToolTip3('source_port', 'hide');
  callToolTip3('custom_source_portval', 'hide');
  callToolTip3('appname', 'hide');
  callToolTip3('protocol', 'hide');
 
  callToolTip3('source_flow', 'hide');
  callToolTip3('custom_source_ipval', 'hide');
  callToolTip3('username', 'hide');
 
  callToolTip3('password', 'hide');
//  callToolTip3('sourceSevierity', 'hide');
//  callToolTip3('username', 'destroy');
})
