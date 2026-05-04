$("#getApp").click(function() {
    $('#spinner').show();
    var serviceUrl = "getWhitelistedApp";
    $('#spinner2').show();
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data: "ipaddress=" + $("#ipaddress").val()
    }).done(function(data) {
        $('#spinner').hide();
        var a = $("#whiteApp22").DataTable({
            "processing": true,
            "paging": false,
            "scrollX": "200px",
            "scrollY": "350px",
            data: data,
            "oLanguage": {
                "sSearch": "Search:"
            },
            buttons: ["copy", "excel", "pdf", "colvis"]
        });
    });
    $('#whiteApp22').dataTable().fnDestroy();

});

function checkStatus()
{

    ($(this).prop("checked", false) ? $("#selectall55").prop("checked", false) : $("#selectall55").prop("checked", true));
}


$("#selectall55").click(function() {
//                alert("inside function")
    if (this.checked) {
        // Iterate each checkbox
        $('.check2').each(function() {
            this.checked = true;
        });
    }
    else
    {
        $('.check2').each(function() {
            this.checked = false;
        });
    }


});




$("#getBlackApp").click(function() {
    $('#spinner1').show();
    var serviceUrl = "getBlacklistedApp";
    $('#spinner2').show();
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data: "ipaddress=" + $("#ipaddress1").val()
    }).done(function(data) {
        $('#spinner1').hide();
        var a = $("#whiteApp23").DataTable({
            "processing": true,
            "paging": false,
            "scrollX": "200px",
            "scrollY": "350px",
            data: data,
            "oLanguage": {
                "sSearch": "Search:"
            },
            buttons: ["copy", "excel", "pdf", "colvis"]
        });
    });
    $('#whiteApp23').dataTable().fnDestroy();

});


function checkStatus1()
{

    ($(this).prop("checked", false) ? $("#selectall66").prop("checked", false) : $("#selectall66").prop("checked", true));
}


$("#selectall66").click(function() {
//                alert("inside function")
    if (this.checked) {
        // Iterate each checkbox
        $('.check2').each(function() {
            this.checked = true;
        });
    }
    else
    {
        $('.check2').each(function() {
            this.checked = false;
        });
    }
});

$("#execute").on('change', function() {
    //alert("in if" )
    if ($(this).is(':checked')) {
        // alert("true" )
        $(this).attr('value', 'true');
        document.getElementById("executevalue").value = "true";
        //alert($('#executevalue').val())
    } else {
        //alert("flase")
        $(this).attr('value', 'false');
        document.getElementById("executevalue").value = "false";
        //alert($('#executevalue').val())
    }
});

$("#write").on('change', function() {
    //alert("in if" )
    if ($(this).is(':checked')) {
        //alert("true" )
        $(this).attr('value', 'true');
        document.getElementById("writevalue").value = "true";
    } else {
        //alert("flase")
        $(this).attr('value', 'false');
        document.getElementById("writevalue").value = "false";
    }


});

$("#submit").click(function() {


//    swal({
//        title: "Success!",
//        text: "Policy Created Successfully",
//        type: "success",
//        width: 300,
//        showCancelButton: !0,
//        confirmButtonClass: "btn btn-success",
//        cancelButtonClass: "btn btn-danger m-l-10",
//        preConfirm: function() {
//            var l = window.location;
//            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//            window.location.href = base_url + "/Monitoring/CreateMaintenancePolicy.jsp";
//        }
//    })




    if (!alertCheck())
    {
        event.preventDefault();
    } else if (alertCheck())
    {


        submitmaintenancepolicy();
        // alert("new update")
    }
}).show();


function submitmaintenancepolicy() {
//    alert("insdie submitmaintenancepolicy")
    //alert($("#enableSystemPass").val())
    var checkboxes = document.querySelectorAll('input[name="check11"]:checked'), values1 = [];
    Array.prototype.forEach.call(checkboxes, function(el) {
        values1.push(el.value);
    });

    var checkboxes1 = document.querySelectorAll('input[name="check22"]:checked'), values2 = [];
    Array.prototype.forEach.call(checkboxes1, function(el) {
        values2.push(el.value);

    });

//    alert("enableSystemPass.." + $("#enableSystemPass").val());
//    alert("enableaudit.." + $("#enableaudit").val());
//    alert("whitelistt.." + $("#whitelistt").val());
//    alert("device.." + $("#device").val());
//    alert("modetype.." + $("#modetype").val());
//    alert("modeofaccess.." + $("#modeofaccess").val());
//    alert("websitemode.." + $('#websitemode').val());
//    alert("webname.." + $('#webname').val());
//    alert("setautorun.." + $("#setautorun").val());
//    alert("policy.." + $('#policy').val());
//    alert("policyversion.." + $('#policyversion').val());
//    alert("values1.." + values1);
//    alert("values2.." + values2);   
//    alert("enabletimebase.." + $("#enabletimebase").val());
//    alert("cpuper.." + $("#cpuper").val());   
//    alert("memoryper.." + $("#memoryper").val());
//    alert("memoryvalue1.." + $("#memoryvalue1").val());   
//    alert("driveper.." + $("#driveper").val());
//    alert("drivevalue1.." + $("#drivevalue1").val());



    var Groupgrid = $("#jqGridGroup");
    var jwindowsGroupData = Groupgrid.jqGrid('getGridParam', 'data');
    var JsonGroupParams = JSON.stringify(jwindowsGroupData);
//    alert("JsonGroupParams..." + JsonGroupParams)
    console.log(JsonGroupParams);

    $('#spinner').show();
    var serviceUrl = 'submitmaintenacePolicy';

    $.ajax({
        url: serviceUrl,
        type: 'POST',
        data: "enablesetusb=" + $("#enableSystemPass").val()
                + "&enableautorun=" + $("#enableaudit").val()
                + "&whitelistt=" + $("#whitelistt").val()
                + "&device=" + $("#device").val()
                + "&modetype=" + $("#modetype").val()
                + "&modeofaccess=" + $("#modeofaccess").val()
                + "&executeval=" + $('#executevalue').val()
                + "&writeval=" + $('#writevalue').val()
                + "&setautorun=" + $("#setautorun").val()
                + "&policyname=" + $('#policy').val()
                + "&policyversion=" + $('#policyversion').val()
                + "&comment=" + $('#comment').val()

                + "&whiteappvalue=" + values1
                + "&blackappvalue=" + values2
                + "&enabletimebase=" + $("#enabletimebase").val()
                + "&cpuper=" + $("#cpuper").val()
                + "&cpuvalue1=" + $("#cpuvalue1").val()
                + "&memoryper=" + $("#memoryper").val()
                + "&memoryvalue1=" + $("#memoryvalue1").val()
                + "&driveper=" + $("#driveper").val()
                + "&drivevalue1=" + $("#drivevalue1").val()

                + "&enableservice=" + $("#enableservice").val()
                + "&JsonGroupParams=" + JsonGroupParams

                + "&enablependrive=" + $("#enablependrive").val()
                + "&content_type=" + $("#content_type").val()
                + "&fileminsize1=" + $("#fileminsize1").val()
                + "&filemaxsize1=" + $("#filemaxsize1").val()

                + "&enabledrive=" + $("#enabledrive").val()
                + "&functions=" + $("#functions").val()
                + "&folderpath1=" + $("#folderpath1").val()

                + "&enableWebsite=" + $("#enableWebsite").val()
                + "&websitemode=" + $("#websitemode").val()
                + "&webname=" + $("#webname").val()


    }).done(function(data) {
//        alert(data);

//        swal({
//                title: "Success!",
//                text: "Policy Created",
//                type: "success",
//                width: 300,
//                showCancelButton: !0,
//                confirmButtonClass: "btn btn-success",
//                cancelButtonClass: "btn btn-danger m-l-10",
//                preConfirm: function() {
//                    var l = window.location;
//                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                    window.location.href = base_url + "/allModulePolicy/getAllModulepolicy";
//                }
//            })




        //  alert(data)
        $('#spinner').hide();
        if (data === "duplicate")
        {
            swal({
                title: "Success!",
                text: "Policy Updated Successfully",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Monitoring/CreateMaintenancePolicy.jsp";
                }
            })
        }
        else if (data === "success")
        {
            swal({
                title: "Success!",
                text: "Policy Created",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Monitoring/CreateMaintenancePolicy.jsp";
                }
            })
        }

    });


}









function getUrlVars() {
    var vars = {};
    var parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function(m, key, value) {
        vars[key] = value;
    });
    return vars;
}

$(document).ready(function() {
    //  $("#jqGridPager").jqGrid('navGrid','#pager',{},{width:500});
    //alert("jqgrid")
    var id = getUrlVars()["id"];

    jQuery.extend(jQuery.jgrid.edit, {
        closeAfterAdd: true,
        closeAfterEdit: true,
        recreateForm: true
                //...
    });

    var jsondatagroup = [
        {
            "GroupName": "Administrator",
            "NewGroup": "temp@123",
            "Type": "Built-In",
            "Action": ""

        }];

    $("#jqGridGroup").jqGrid({
        url: 'DefaultGroupTemplate',
        editurl: 'clientArray',
        mtype: "GET",
        datatype: "json",
        data1: jsondatagroup,
        postData: {
            polid: id
        },
        page: 1,
        colModel: [
            {
                label: 'Type',
                name: 'Type',
                width: 100,
                editable: true,
                edittype: "custom",
                editoptions: {
                    custom_value: getGroupType,
                    custom_element: createGroupType
                }
            }, {
                label: 'Service Name',
                name: 'GroupName',
                editable: true,
                key: false,
                width: 100
            },
        ],
        loadonce: true,
        viewrecords: true,
        height: 200,
        rowNum: 10,
        pager: "#jqGridPagerGroup"



                //add by rahul
    });



    $("#jqGridGroup").navGrid("#jqGridPagerGroup",
            {
                edit: true,
                add: true,
                del: true,
                search: false,
                refresh: true,
                view: true,
                align: "left"
            },
    // add first custom button

    {
        closeAfterEdit: true,
        focusField: 1
    }
    );


    $("#jqGrid").jqGrid('navGrid', '#jqGridPager', {}, {
        width: 700
    });



    function createGroupType(value, editOptions) {

        var div = $("<div style='margin-bottom:5px;margin-top:-10px;'></div>");
        var label1 = $("<label>&nbsp&nbsp</label>");
        var radio1 = $("<input>", {
            type: "radio",
            value: "Monitoring",
            name: "grouptype",
            onclick: "ongrouptypeClick(this.value)",
            id: "grouptypecheckbox22",
            checked: true
        });
        label1.append(radio1).append("Monitoring");

        var label2 = $("<label >&nbsp&nbsp&nbsp</label>");
        var radio2 = $("<input> ", {
            type: "radio",
            value: "Monitoring_Start",
            onclick: "ongrouptypeClick(this.value)",
            checked: false,
            name: "grouptype",
            id: "grouptypecheckbox22"

        });
        label2.append(radio2).append("<label>&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp</label>Monitoring_Start");

//        var label3 = $("<label >&nbsp&nbsp&nbsp</label>");
//        var radio3 = $("<input> ", {
//            type: "radio",
//            value: "Stop",
//            onclick: "ongrouptypeClick(this.value)",
//            checked: false,
//            name: "grouptype",
//            id: "grouptypecheckbox22"
//
//        });
//        label3.append(radio3).append("<label>&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp</label>Stop");

//        var label4 = $("<label >&nbsp&nbsp&nbsp</label>");
//        var radio4 = $("<input> ", {
//            type: "radio",
//            value: "Restart",
//            onclick: "ongrouptypeClick(this.value)",
//            checked: false,
//            name: "grouptype",
//            id: "grouptypecheckbox22"
//
//        });
//        label4.append(radio4).append("<label>&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp</label>Restart");
//
//        var label5 = $("<label >&nbsp&nbsp&nbsp</label>");
//        var radio5 = $("<input> ", {
//            type: "radio",
//            value: "Monitoring_Restart",
//            onclick: "ongrouptypeClick(this.value)",
//            checked: false,
//            name: "grouptype",
//            id: "grouptypecheckbox22"
//
//        });
//        label5.append(radio5).append("<label>&nbsp&nbsp&nbsp&nbsp&nbsp</label>Monitoring_Restart");

//        div.append(label1).append(label2).append(label3).append(label4).append(label5);
        div.append(label1).append(label2);


        return div;
    }


    function getGroupType(elem, oper, value) {
        if (oper === "set") {
            var radioButton = $(elem).find("input:radio[value='" + value + "']");
//            alert("Radio..." + radioButton.toString());

            if (radioButton.length > 0) {
                radioButton.prop("checked", true);
            }
        }

        if (oper === "get") {

            var checkedValue = new Array();
            //   $("input:radio[name=statuspol]:checked").each(function(){

            // checkedValue.push($(this).val());

            return $(elem).find("input:radio[name=grouptype]:checked").val();

        }
    }


});


$("#resetbtn").click(function() {
    
    callToolTip231('policy', 'hide');
    callToolTip231('policyversion', 'hide');
    callToolTip231('comment', 'hide');
    callToolTip231('modetype', 'hide');
    callToolTip231('branch_name', 'hide');
    callToolTip231('ipaddress', 'hide');
    callToolTip231('branch_name1', 'hide');
    callToolTip231('ipaddress1', 'hide');
    callToolTip231('device', 'hide');
    callToolTip231('modeofaccess', 'hide');
    callToolTip231('setautorun', 'hide');
    callToolTip231('cpuper', 'hide');
    callToolTip231('memoryper', 'hide');
    callToolTip231('driveper', 'hide');
    callToolTip231('cpuvalue1', 'hide');
    callToolTip231('drivevalue1', 'hide');
    callToolTip231('memoryvalue1', 'hide');
    callToolTip231('content', 'hide');
    callToolTip231('fileminsize1', 'hide');
    callToolTip231('filemaxsize1', 'hide');
    callToolTip231('func', 'hide');
    callToolTip231('folderpath1', 'hide');
    callToolTip231('websitemode', 'hide');
    callToolTip231('application', 'hide');
    
        callToolTip231('cpuvalue', 'hide');
    callToolTip231('memoryvalue', 'hide');
    callToolTip231('drivevalue', 'hide');
    
    
//    
//    $("#ipaddress option:selected").prop("selected", false);
//    $("#ipaddress").multiselect('refresh');

    $("#content_type option:selected").prop("selected", false);
    $("#content_type").multiselect('refresh');

    $("#functions option:selected").prop("selected", false);
    $("#functions").multiselect('refresh');

//    $("#ipaddress1 option:selected").prop("selected", false);
//    $("#ipaddress1").multiselect('refresh');

    $("#webname option:selected").prop("selected", false);
    $("#webname").multiselect('refresh');

    $('#policy').val("");
    $('#policyversion').val("");
    $('#comment').val("");
    $('#modetype').val("");
    $('#branch_name').val(" ");
    $('#branch_name1').val(" ");
    $('#device').val(" ");
    $('#modeofaccess').val(" ");
    $('#setautorun').val(" ");
    $('#ipaddress').val(" ");
    $('#ipaddress1').val(" ");
    $('#cpuper').val(" ");
    $('#cpuvalue1').val("");
    $('#memoryper').val(" ");
    $('#memoryvalue').val("");
    $('#memoryvalue1').val("");
    $('#driveper').val(" ");
    $('#drivevalue').val("");
    $('#drivevalue1').val("");
    $('#modetype').val(" ");
    $('#content_type').val("");
    $('#fileminsize').val("");
    $('#fileminsize1').val("");
    $('#filemaxsize').val("");
    $('#filemaxsize1').val("");
    $('#DriveMonitoring').val("");
    $('#folderpath').val("");
    $('#folderpath1').val("");

    $('#websitemode').val(" ");
    $('#application').val("");

    $('#jqGridGroup').val("");

    $('#jqGridPagerGroup').val("");

    $("#execute").prop("checked", false);
    $("#write").prop("checked", false);


//    getIPA();
$('#jqGridGroup').jqGrid("clearGridData");

}).show();


var callToolTip231 = function(fieldName, status) {
    if (fieldName == "policy")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Policy Name<span>";
    }
    if (fieldName == "policyversion")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Policy Version<span>";
    }
    if (fieldName == "comment")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Comment<span>";
    }
    if (fieldName == "modetype")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select USB Mode Type<span>";
    }
    if (fieldName == "branch_name")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    if (fieldName == "ipaddress")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Ip Address<span>";
    }
    if (fieldName == "branch_name1")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    if (fieldName == "ipaddress1")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Ip Address<span>";
    }
    if (fieldName == "device")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Device<span>";
    }
    if (fieldName == "modeofaccess")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Mode of Access<span>";
    }
    if (fieldName == "setautorun")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Auto Run<span>";
    }
    if (fieldName == "cpuper")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select CPU Percentage<span>";
    }
    if (fieldName == "memoryper")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Memory Percentage<span>";
    }
    if (fieldName == "driveper")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Driver Percentage<span>";
    }
    if (fieldName == "cpuvalue1")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter CPU Percentage<span>";
    }
    if (fieldName == "drivevalue1")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Driver Percentage<span>";
    }
    if (fieldName == "memoryvalue1")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Memory Percentage<span>";
    }
    if (fieldName == "content")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Content Type<span>";
    }
    if (fieldName == "fileminsize1")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Minimum File Size<span>";
    }
    if (fieldName == "filemaxsize1")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Maximum File Size<span>";
    } 
    if (fieldName == "func")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Function<span>";
    }
    if (fieldName == "folderpath1")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Folder Path<span>";
    }
    if (fieldName == "websitemode")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Mode Of Access<span>";
    }
    if (fieldName == "application")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Website Name<span>";
    }
    if (fieldName == "cpuvalue")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Valid CPU Percentage<span>";
    }
    if (fieldName == "memoryvalue")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Valide Memory Percentage<span>";
    }
    if (fieldName == "drivevalue")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Valide Drive Percentage<span>";
    }
    
    
    
    $("#" + fieldName).tooltip({
        trigger: 'manual',
        placement: 'top',
        title: errorMessage,
        animation: true,
        delay: 1000,
        html: true
    });

    if (status == "show")
    {
        $("#" + fieldName).tooltip('show');
    }
    else
    {
        $("#" + fieldName).tooltip('hide');
    }
}

$('#policy').on('focusout', function() {
    var usertype = $('#policy').val();

    if (usertype.trim() == "") {
        callToolTip231('policy', 'show');
    }
    else {
        callToolTip231('policy', 'hide');
    }
});

$('#policyversion').on('focusout', function() {
    var usertype = $('#policyversion').val();

    if (usertype.trim() == "") {
        callToolTip231('policyversion', 'show');
    }
    else {
        callToolTip231('policyversion', 'hide');
    }
});
$('#comment').on('focusout', function() {
    var usertype = $('#comment').val();

    if (usertype.trim() == "") {
        callToolTip231('comment', 'show');
    }
    else {
        callToolTip231('comment', 'hide');
    }
});
$('#modetype').on('focusout', function() {
    var usertype = $('#modetype').val();

    if (usertype.trim() == "") {
        callToolTip231('modetype', 'show');
    }
    else {
        callToolTip231('modetype', 'hide');
    }
});
$('#branch_name').on('focusout', function() {
    var usertype = $('#branch_name').val();

    if (usertype.trim() == "") {
        callToolTip231('branch_name', 'show');
    }
    else {
        callToolTip231('branch_name', 'hide');
    }
});
$('#ipaddress').on('focusout', function() {
    var usertype = $('#ipaddress').val();

    if (usertype.trim() == "") {
        callToolTip231('ipaddress', 'show');
    }
    else {
        callToolTip231('ipaddress', 'hide');
    }
});
$('#branch_name1').on('focusout', function() {
    var usertype = $('#branch_name1').val();

    if (usertype.trim() == "") {
        callToolTip231('branch_name1', 'show');
    }
    else {
        callToolTip231('branch_name1', 'hide');
    }
});
$('#ipaddress1').on('focusout', function() {
    var usertype = $('#ipaddress1').val();

    if (usertype.trim() == "") {
        callToolTip231('ipaddress1', 'show');
    }
    else {
        callToolTip231('ipaddress1', 'hide');
    }
});
$('#device').on('focusout', function() {
    var usertype = $('#device').val();

    if (usertype.trim() == "") {
        callToolTip231('device', 'show');
    }
    else {
        callToolTip231('device', 'hide');
    }
});
$('#modeofaccess').on('focusout', function() {
    var usertype = $('#modeofaccess').val();

    if (usertype.trim() == "") {
        callToolTip231('modeofaccess', 'show');
    }
    else {
        callToolTip231('modeofaccess', 'hide');
    }
});
$('#setautorun').on('focusout', function() {
    var usertype = $('#setautorun').val();

    if (usertype.trim() == "") {
        callToolTip231('setautorun', 'show');
    }
    else {
        callToolTip231('setautorun', 'hide');
    }
});
$('#cpuper').on('focusout', function() {
    var usertype = $('#cpuper').val();

    if (usertype.trim() == "") {
        callToolTip231('cpuper', 'show');
    }
    else {
        callToolTip231('cpuper', 'hide');
    }
});
$('#cpuvalue1').on('focusout', function() {
    var usertype = $('#cpuvalue1').val();

    if (usertype.trim() == "") {
        callToolTip231('cpuvalue1', 'show');
    }
    else {
        callToolTip231('cpuvalue1', 'hide');
    }
});
$('#memoryper').on('focusout', function() {
    var usertype = $('#memoryper').val();

    if (usertype.trim() == "") {
        callToolTip231('memoryper', 'show');
    }
    else {
        callToolTip231('memoryper', 'hide');
    }
});
$('#memoryvalue1').on('focusout', function() {
    var usertype = $('#memoryvalue1').val();

    if (usertype.trim() == "") {
        callToolTip231('memoryvalue1', 'show');
    }
    else {
        callToolTip231('memoryvalue1', 'hide');
    }
});
$('#driveper').on('focusout', function() {
    var usertype = $('#driveper').val();

    if (usertype.trim() == "") {
        callToolTip231('driveper', 'show');
    }
    else {
        callToolTip231('driveper', 'hide');
    }
});
$('#drivevalue1').on('focusout', function() {
    var usertype = $('#drivevalue1').val();

    if (usertype.trim() == "") {
        callToolTip231('drivevalue1', 'show');
    }
    else {
        callToolTip231('drivevalue1', 'hide');
    }
});
$('#content').on('focusout', function () {
       var usertype = $('#content').val();

    if ($('#content_type').find(":selected").text() == "") {
        callToolTip231('content', 'hide');
    }
    else if ($('#content_type').val() === "")
    {
        callToolTip231('content', 'show');
    }
});
$('#fileminsize1').on('focusout', function() {
    var usertype = $('#fileminsize1').val();

    if (usertype.trim() == "") {
        callToolTip231('fileminsize1', 'show');
    }
    else {
        callToolTip231('fileminsize1', 'hide');
    }
});
$('#filemaxsize1').on('focusout', function() {
    var usertype = $('#filemaxsize1').val();

    if (usertype.trim() == "") {
        callToolTip231('filemaxsize1', 'show');
    }
    else {
        callToolTip231('filemaxsize1', 'hide');
    }
});

$('#func').on('focusout', function () {
       var usertype = $('#func').val();

    if ($('#functions').find(":selected").text() == "") {
        callToolTip231('func', 'hide');
    }
    else if ($('#functions').val() === "")
    {
        callToolTip231('func', 'show');
    }
});
$('#folderpath1').on('focusout', function() {
    var usertype = $('#folderpath1').val();

    if (usertype.trim() == "") {
        callToolTip231('folderpath1', 'show');
    }
    else {
        callToolTip231('folderpath1', 'hide');
    }
});
$('#websitemode').on('focusout', function() {
    var usertype = $('#websitemode').val();

    if (usertype.trim() == "") {
        callToolTip231('websitemode', 'show');
    }
    else {
        callToolTip231('websitemode', 'hide');
    }
});
$('#application').on('focusout', function () {
       var usertype = $('#application').val();

    if ($('#application').find(":selected").text() == "") {
        callToolTip231('application', 'hide');
    }
    else if ($('#webname').val() === "")
    {
        callToolTip231('application', 'show');
    }
});

//$('#cpuvalue').on('focusout', function() {
//    var usertype = $('#cpuvalue').val();
//
//    if (usertype.trim() == "") {
//        callToolTip231('cpuvalue', 'show');
//    }
//    else {
//        callToolTip231('cpuvalue', 'hide');
//    }
//});
//
//$('#memoryvalue').on('focusout', function() {
//    var usertype = $('#memoryvalue').val();
//
//    if (usertype.trim() == "") {
//        callToolTip231('memoryvalue', 'show');
//    }
//    else {
//        callToolTip231('memoryvalue', 'hide');
//    }
//});
//
//$('#drivevalue').on('focusout', function() {
//    var usertype = $('#drivevalue').val();
//
//    if (usertype.trim() == "") {
//        callToolTip231('drivevalue', 'show');
//    }
//    else {
//        callToolTip231('drivevalue', 'hide');
//    }
//});


$('#policy').on('focus', function() {
    callToolTip231('policy', 'destroy');
});
$('#policyversion').on('focus', function() {
    callToolTip231('policyversion', 'destroy');
});
$('#comment').on('focus', function() {
    callToolTip231('comment', 'destroy');
});
$('#modetype').on('focus', function() {
    callToolTip231('modetype', 'destroy');
});
$('#branch_name').on('focus', function() {
    callToolTip231('branch_name', 'destroy');
});
$('#ipaddress').on('focus', function() {
    callToolTip231('ipaddress', 'destroy');
});
$('#branch_name1').on('focus', function() {
    callToolTip231('branch_name1', 'destroy');
});
$('#ipaddress1').on('focus', function() {
    callToolTip231('ipaddress1', 'destroy');
});
$('#device').on('focus', function() {
    callToolTip231('device', 'destroy');
});
$('#modeofaccess').on('focus', function() {
    callToolTip231('modeofaccess', 'destroy');
});
$('#setautorun').on('focus', function() {
    callToolTip231('setautorun', 'destroy');
});
$('#cpuper').on('focus', function() {
    callToolTip231('cpuper', 'destroy');
});
$('#cpuvalue1').on('focus', function() {
    callToolTip231('cpuvalue1', 'destroy');
});
$('#memoryper').on('focus', function() {
    callToolTip231('memoryper', 'destroy');
});
$('#memoryvalue1').on('focus', function() {
    callToolTip231('memoryvalue1', 'destroy');
});
$('#driveper').on('focus', function() {
    callToolTip231('driveper', 'destroy');
});
$('#drivevalue1').on('focus', function() {
    callToolTip231('drivevalue1', 'destroy');
});
$('#content').on('focus', function () {
    callToolTip231('content', 'destroy');
});
$('#fileminsize1').on('focus', function() {
    callToolTip231('fileminsize1', 'destroy');
});
$('#filemaxsize1').on('focus', function() {
    callToolTip231('filemaxsize1', 'destroy');
});
$('#func').on('focus', function () {
    callToolTip231('func', 'destroy');
});
$('#folderpath1').on('focus', function() {
    callToolTip231('folderpath1', 'destroy');
});
$('#websitemode').on('focus', function() {
    callToolTip231('websitemode', 'destroy');
});
$('#application').on('focus', function () {
    callToolTip231('application', 'destroy');
});
//$('#cpuvalue').on('focus', function() {
//    callToolTip231('cpuvalue', 'destroy');
//});
//$('#memoryvalue').on('focus', function() {
//    callToolTip231('memoryvalue', 'destroy');
//});
//$('#drivevalue').on('focus', function() {
//    callToolTip231('drivevalue', 'destroy');
//});


var alertCheck = function() {


    indexError = 0;

    if ($('#policy').val() === '') {
        callToolTip231('policy', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#policyversion').val() === '') {
        callToolTip231('policyversion', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#comment').val() === '') {
        callToolTip231('comment', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#whitelistt').val() === "enablemode") {
        if ($('#modetype').val() === ' ') {
            callToolTip231('modetype', 'show');
            indexError = indexError + 1;
        }
    }

    if ($('#whitelistApp').val() === "enablewhitelist") {
//        alert("if");
        if ($('#branch_name').val() === ' ') {
//            alert("if if")
            callToolTip231('branch_name', 'show');
            indexError = indexError + 1;
        }
        if ($('#ipaddress').val() === ' ') {
//            alert("if if if")
            callToolTip231('ipaddress', 'show');
            indexError = indexError + 1;
        }

    }

    if ($('#blacklistt').val() === "enableblacklist") {
//        alert("if");
        if ($('#branch_name1').val() === ' ') {
//            alert("if if")
            callToolTip231('branch_name1', 'show');
            indexError = indexError + 1;
        }
        if ($('#ipaddress1').val() === ' ') {
//            alert("if if if")
            callToolTip231('ipaddress1', 'show');
            indexError = indexError + 1;
        }

    }

    if ($('#enableSystemPass').val() === "enablesystemm") {
//        alert("if");
        if ($('#device').val() === ' ') {
//            alert("if if")
            callToolTip231('device', 'show');
            indexError = indexError + 1;
        }
        if ($('#modeofaccess').val() === ' ') {
//            alert("if if if")
            callToolTip231('modeofaccess', 'show');
            indexError = indexError + 1;
        }

    }

    if ($('#enableaudit').val() === "enableaudit") {
        if ($('#setautorun').val() === ' ') {
            callToolTip231('setautorun', 'show');
            indexError = indexError + 1;
        }
    }

    if ($('#enabletimebase').val() === "timebaseEnable") {
//        alert("if");
        if ($('#cpuper').val() === ' ') {
//            alert("if if")
            callToolTip231('cpuper', 'show');
            indexError = indexError + 1;
        }
        if ($('#memoryper').val() === ' ') {
//            alert("if if if")
            callToolTip231('memoryper', 'show');
            indexError = indexError + 1;
        }
        if ($('#driveper').val() === ' ') {
//            alert("if if if")
            callToolTip231('driveper', 'show');
            indexError = indexError + 1;
        }
        if ($('#cpuper').val() === 'yes1') {
//            alert("if")
            if ($('#cpuvalue1').val() === '') {
//                alert("if if")                
                callToolTip231('cpuvalue1', 'show'); 
                callToolTip231('cpuvalue', 'hide');
                indexError = indexError + 1;                
            }
            if(eval($('#cpuvalue1').val()) > 100){
//                alert("if if")
                callToolTip231('cpuvalue', 'show'); 
                callToolTip231('cpuvalue1', 'hide');
                indexError = indexError + 1;
            }
        }
        if ($('#memoryper').val() === 'yes2') {
//            alert("if")
            if ($('#memoryvalue1').val() === '') {
//                alert("if if")
                callToolTip231('memoryvalue1', 'show');
                callToolTip231('memoryvalue', 'hide'); 
                indexError = indexError + 1;
            }
            if(eval($('#memoryvalue1').val()) > 100){
//                alert("if if")
                callToolTip231('memoryvalue', 'show'); 
                callToolTip231('memoryvalue1', 'hide');
                indexError = indexError + 1;
            }
        }
        if ($('#driveper').val() === 'yes3') {
//            alert("if")
            if ($('#drivevalue1').val() === '') {
//                alert("if if")
                callToolTip231('drivevalue1', 'show');
                callToolTip231('drivevalue', 'hide'); 
                indexError = indexError + 1;
            }
            if(eval($('#drivevalue1').val()) > 100){
//                alert("if if")
                callToolTip231('drivevalue', 'show'); 
                callToolTip231('drivevalue1', 'hide');
                indexError = indexError + 1;
            }
        }
    }

    if ($('#enablependrive').val() === "enablependrive") {
//        alert("if");
        var selectedValues = [];
        $("#content :selected").each(function() {
            selectedValues.push($(this).val());
        });

        if (selectedValues.toString() === '')
        {
//            alert("if if")
            callToolTip231('content', 'show');
            if (indexError == 0) {
            }
            indexError = indexError + 1;
        }        
        if ($('#fileminsize1').val() === '') {
//            alert("if if if")
            callToolTip231('fileminsize1', 'show');
            indexError = indexError + 1;
        }
        if ($('#filemaxsize1').val() === '') {
//            alert("if if if")
            callToolTip231('filemaxsize1', 'show');
            indexError = indexError + 1;
        }
    }
    
    if ($('#enabledrive').val() === "enabledrive") {
//        alert("if");
        var selectedValues = [];
        $("#func :selected").each(function() {
            selectedValues.push($(this).val());
        });

        if (selectedValues.toString() === '')
        {
//            alert("if if")
            callToolTip231('func', 'show');
            if (indexError == 0) {
            }
            indexError = indexError + 1;
        }        
        if ($('#folderpath1').val() === '') {
//            alert("if if if")
            callToolTip231('folderpath1', 'show');
            indexError = indexError + 1;
        }        
    }
    
    if ($('#enableWebsite').val() === "enablewebsite") {
//        alert("if");
        if ($('#websitemode').val() === ' ') {
//            alert("if if if")
            callToolTip231('websitemode', 'show');
            indexError = indexError + 1;
        }   
        
        
        var selectedValues = [];
        $("#application :selected").each(function() {
            selectedValues.push($(this).val());
        });

        if (selectedValues.toString() === '')
        {
//            alert("if if")
            callToolTip231('application', 'show');
            if (indexError == 0) {
            }
            indexError = indexError + 1;
        }        
             
    }
    
    

    if (indexError > 0) {
        return false;

    } else {
        $('#spinner').show();
        return true;
    }
}