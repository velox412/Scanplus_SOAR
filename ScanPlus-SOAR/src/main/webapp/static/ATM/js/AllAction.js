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
    if (action_type === "ciscofirewall") {
        $('#windoesserverdiv').hide();
        $('#ciscofirewalldiv').show();
    }
    if (action_type === "windows-server") {
        $('#ciscofirewalldiv').hide();
        $('#windoesserverdiv').show();
    }

    var serviceUrl = "getActionEventSource";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data: "actionType=" + action_type
    }).done(function (data) {

        var d = data;
//       alert(d);
        var length = d.length;
        var html = '<select id="setsource" tabindex="2" class="form-control"  data-toogle="tooltip" name="setsource" multiple="multiple" >';
        html += '<option value="any"> All</option>';
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("Setsourcetype").innerHTML = html;
        $("#setsource").multiselect({
            buttonWidth: '97%',
            // includeSelectAllOption: true,
            enableFiltering: true
        });
    });

}

$("#addaction").click(function () {
    var source_ip = "NA";
    var source_port = "NA";
    var username;
    var password;
    var action_type;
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
    var serviceUrl = "sendAction";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "action_name=" + $('#actionmame').val()
                + "&action_tyrp=" + action_type
                + "&event_source=" + $('#setsource').val()
                + "&source_ip=" + source_ip
                + "&source_port=" + source_port
                + "&protocol=" + protocol
                + "&username=" + username
                + "&password=" + password
                + "&activitystatus=" + $("input[name='ruleaction']:checked").val()
    }).done(function (data) {
        // alert(data);
        if (data === "SUCCESS") {
            swal({
                title: "Successfull !",
                text: "Action Send Successfully !",
                type: "success",
                width: 300,
                height: 200,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
            })
                    .then(function (data) {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/AllAction.jsp";
                    });

        } else if (data === "clinetfail") {
            swal({
                title: "Error!",
                text: "Server Not Communicating !",
                type: "fail",
                width: 300,
                height: 200,
                // showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK"
            })
                    .then(function (data) {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/AllAction.jsp";
                    });

        }
    });

});
