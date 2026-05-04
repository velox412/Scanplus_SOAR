setsource/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
$(document).ready(function() {

        var html ="<select id='setsevierity' class='form-control'   data-toogle='tooltip' name='setsevierity'  multiple='multiple'>";
        
            html += '<option value="info">Info</option>';
            html += '<option value="error">Error</option>';
            html += '<option value="warning">Warning</option>';
            html += '<option value="notice">Notice</option>';
            html += '<option value="critical">Critical</option>';
            html += '<option value="alert">Alert</option>';
       
        document.getElementById("sevierity").innerHTML=html;
        multi123();
        
//        alert("onloadfunction");
    var getSource='getSourceValues1';

    $.ajax({

        url :getSource,
        type : 'POST',
        dataType:'json'

}).done(function(data) {
//alert(data);
      var d = data;
//       alert(d);
       var length=d.length;
        var html;
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }

        document.getElementById("setsource").innerHTML=html;
        multi1234();
    });
   
});
function multi123(){
//  alert("htm");
    $("#setsevierity").multiselect({
           includeSelectAllOption: true,
        buttonWidth: '100%',
        enableFiltering: true
        });
}

function multi1234(){
//    alert("htm");
    $("#setsource").multiselect({
             includeSelectAllOption: true,
        buttonWidth: '100%',
        enableFiltering: true
        });
}


window.onload = function() {
    $('#result').hide();
// var getuser = 'DeviceNameValues';
    var getuser = 'WindowsLogType';
//    $.ajax({
//        url: getuser,
//        type: 'POST',    
//    }).done(function(data) {
//        var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//        var html = " <select class='form-control' tabindex='2' id='windowlogtype' name='windowlogtype'  multiple='multiple'>";
//        var ind, ip, atmid, len;
//        for (var i = 0; i < length; i++) {
//            ip = d[i];
//            html += '<option value="' + ip + '">' + ip
//                    + '</option>';
//        }
//        html += "</select>";
//        document.getElementById("windowlogtype1").innerHTML = html;
//        multi();
//
//    });
//    

    var geteventtype = 'eventtype';

//    $.ajax({
//        url: geteventtype,
//        type: 'POST'
//    }).done(function(data) {
//
//        var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//        var html = " <option value=''>Please Select Level</option>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }
//        document.getElementById("level").innerHTML = html;
//    });
    multi();
    multi2();

};




var callToolTip4 = function(fieldName, status) {

    if (fieldName == "hostname") {
        // alert("hostname")
        var errorMessage = "<span>Please Enter Host Name<span>";
    }
    else if (fieldName == "usernameupdate") {
        var errorMessage = "<span>Please Enter User Name<span>";
    }
    else if (fieldName == "passwordupdate") {
        var errorMessage = "<span>Please Enter Password<span>";
    }
    else if (fieldName == "policyname") {
        var errorMessage = "<span>Please Enter  Policy Name<span>";
    }
    else if (fieldName == "windowlogtype1") {
        var errorMessage = "<span>Please select Windows log Type<span>";
    }
    else if (fieldName == "policylevell") {
        var errorMessage = "<span>Please Select Policy Level<span>";
    } else if (fieldName == "eventid") {
        var errorMessage = "<span>Please Enter Event ID<span>";
    } else if (fieldName == "SetwindowHostlogtype1") {
        // alert("SetwindowHostlogtype1")
        var errorMessage = "<span>Please Select Host Name<span>";
    } else if (fieldName == "SetpolicyNamelevell") {
        var errorMessage = "<span>Please Select Policy Name<span>";
    }


    $("#" + fieldName).tooltip({
        trigger: 'manual',
        placement: 'top',
        title: errorMessage,
        animation: true,
        delay: 1000,
        html: true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }
}












$("#submitid").click(function() {
	 if (!adddeviceCheck())
    {
        event.preventDefault();

    } else if (adddeviceCheck())
    {
//    alert("addhost");
    $('#modelUser').modal('hide');
    addhost();
   }
}).show();


$("#test").click(function() {

    //alert("addhost")
    var RCPConnect = "RCPConnect";

    // alert(serviceUrl)
    // alert($('#usernameupdate').val());
    // alert($('#passwordupdate').val());
    // alert($('#hostname').val());
    // alert($('#eventid').val());
    $.ajax({
        type: 'POST',
        url: RCPConnect,
        data: "passwordupdate=" + $('#passwordupdate').val()
                + "&usernameupdate=" + $('#usernameupdate').val()

                + "&hostname=" + $('#hostname').val(),
    }).done(function(data) {

        //alert("data"+data);
        if (data == "[SUCCESS]") {
            swal({
                title: "Successfully!",
                text: "Host Credential Matched!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Monitoring/EventViewr2.jsp";
                }
            })
        } else {

            swal({
                title: "ERROR!",
                text: "Host Credential Not Matched!",
                type: "error",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Monitoring/EventViewr2.jsp";
                }
            });
        }



    });

}).show();

var addHost = function() {

    indexError = 0;

    if ($('#hostname').val().trim() === '') {
        callToolTip4('hostname', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
    }

    if ($('#usernameupdate').val().trim() === '') {
        callToolTip4('usernameupdate', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
    }


    if ($('#passwordupdate').val().trim() === '') {
        callToolTip4('passwordupdate', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
    }





    if (indexError > 0) {
        return false;

    } else {
        return true;
    }


}

var createepolicy = function() {


    indexError = 0;

    if ($('#policyname').val().trim() === '') {
        callToolTip4('policyname', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
    }

    if ($('#eventid').val().trim() === '') {
        callToolTip4('eventid', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
    }


    var selectedValues = [];
    $("#windowlogtype :selected").each(function() {
        selectedValues.push($(this).val());
    });



    if (selectedValues.toString() === '')
    {

        callToolTip4('windowlogtype1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }
    else
    {

        callToolTip4('windowlogtype1', 'hide');
    }



    var selectedValues1 = [];
    $("#level :selected").each(function() {
        selectedValues1.push($(this).val());
    });



    if (selectedValues1.toString() === '')
    {

        callToolTip4('policylevell', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }
    else
    {

        callToolTip4('policylevell', 'hide');
    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }



}
var addhost = function() {
//    alert("addhost")
    var serviceUrl = "addhost";

//    alert(serviceUrl)
//    alert($('#deviceip').val());
//    alert($('#deviceid').val());
//    alert($('#siteaddress').val());
//    alert($('#location').val());
//    alert($('#regionname').val());
//    alert($('#city').val());
//    alert($('#country').val());
//    alert($('#pincode').val());
//    alert($('#customer').val());
//    alert($('#subcustomer').val());


    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "deviceipupdate=" + $('#deviceip').val()
                + "&deviceidupdate=" + $('#deviceid').val()
                + "&siteaddressupdate=" + $('#siteaddress').val()
                + "&locationupdate=" + $('#location').val()
                + "&regionnameupdate=" + $('#regionname').val()
                + "&cityupdate=" + $('#city').val()
                + "&countryupdate=" + $('#country').val()
                + "&pincodeupdate=" + $('#pincode').val()
                + "&customerupdate=" + $('#customer').val()
                + "&subcustomerupdate=" + $('#subcustomer').val(),
    }).done(function(data) {

//        alert("data" + data);
        if (data == "success") {
            swal({
                title: "Successfully!",
                text: "Record Insert successfully!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Monitoring/EventViewr2.jsp";
                }
            })
        } else {

            swal({
                title: "Exist!",
                text: "Data Already Exist!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Monitoring/EventViewr2.jsp";
                }
            });
        }



    });
};



function multi() {
    $("#windowlogtype").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        enableFiltering: true
    });
}

function multi2() {
    $("#level").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        enableFiltering: true
    });
}

//function multi3() {
//    $("#sevieritytype").multiselect({
//        includeSelectAllOption: true,
//        buttonWidth: '100%',
//        enableFiltering: true
//        
//    });
//  
//}

$("#addhost").click(function() {

    //alert("addhost")
    $('#modelUser').modal({
        show: true
    });
}).show();


$("#createpolicy").click(function() {

    //alert("createpolicy")
    $('#modelUserforcreatepolicy').modal({
        show: true
    });
}).show();

$("#viewdevice").click(function() {

    //alert("createpolicy")
    $('#modelUserforviewdevice').modal({
        show: true
    });
}).show();


$("#viewhost").click(function() {

    //alert("createpolicy")
    $('#modelUserforviewhost').modal({
        show: true
    });
}).show();


$("#viewpolicy").click(function() {

    //alert("createpolicy")
    $('#modelUserforviewpolicy').modal({
        show: true
    });
}).show();

$("#createrule").click(function() {

    //alert("createpolicy")
    $('#modelUserforCreateRule').modal({
        show: true
    });
}).show();


$("#policysubmit").click(function() {
    if (!createepolicy())
    {
        event.preventDefault();

    } else if (createepolicy())
    {
//    if (ViewScreenshotsCheck()) {
        CreatePolicyEventSave();
    }
//    }

}).show();


var CreatePolicyEventSave = function() {
    // alert("add company")
    var serviceUrl = "CreateWindowsEventPolicy";

    // alert(serviceUrl)
    //alert($('#policyname').val());
    // alert($('#windowlogtype').val());
    // alert($('#level').val());
    // alert($('#eventid').val());
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "policyname=" + $('#policyname').val()
                + "&windowlogtype=" + $('#windowlogtype').val()
                + "&level=" + $('#level').val()
                + "&eventid=" + $('#eventid').val(),
    }).done(function(data) {

        //alert("data"+data);
        if (data == "success") {
            swal({
                title: "Successfully!",
                text: "Record Insert successfully!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Monitoring/EventViewr2.jsp";
                }
            })
        } else {

            swal({
                title: "Exist!",
                text: "Policy Already Exist!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Monitoring/EventViewr2.jsp";
                }
            });
        }

    });
};


$('#passwordupdate').on('focus', function() {
    callToolTip4('passwordupdate', 'destroy');
});
$('#usernameupdate').on('focus', function() {
    callToolTip4('usernameupdate', 'destroy');
});
$('#hostname').on('focus', function() {
    callToolTip4('hostname', 'destroy');
});


$('#setpolicyname').on('focus', function() {
    callToolTip4('SetpolicyNamelevell', 'destroy');
});


$('#setipaddress').on('focus', function() {
    callToolTip4('SetwindowHostlogtype1', 'destroy');
});



$('#hostname').on('focusout', function() {

    var usertype = $('#hostname').val();

    if (usertype.trim() == "") {
        callToolTip4('hostname', 'show');
    } else {
        callToolTip4('hostname', 'hide');
    }
});


$('#usernameupdate').on('focusout', function() {

    var usertype = $('#usernameupdate').val();

    if (usertype.trim() == "") {
        callToolTip4('usernameupdate', 'show');
    } else {
        callToolTip4('usernameupdate', 'hide');
    }
});



$('#setipaddress').on('focusout', function() {

    var usertype = $('#setipaddress').val();

    if (usertype.trim() == "") {
        callToolTip4('SetwindowHostlogtype1', 'show');
    } else {
        callToolTip4('SetwindowHostlogtype1', 'hide');
    }
});




$('#setpolicyname').on('focusout', function() {

    var usertype = $('#setpolicyname').val();

    if (usertype.trim() == "") {
        callToolTip4('SetpolicyNamelevell', 'show');
    } else {
        callToolTip4('SetpolicyNamelevell', 'hide');
    }
});





$('#passwordupdate').on('focusout', function() {

    var usertype = $('#passwordupdate').val();

    if (usertype.trim() == "") {
        callToolTip4('passwordupdate', 'show');
    } else {
        callToolTip4('passwordupdate', 'hide');
    }
});
$("#resetid").click(function() {

   
    callToolTipx('deviceip', 'destroy');
    callToolTipx('deviceid', 'destroy');
    callToolTipx('siteaddress', 'destroy');
    callToolTipx('location', 'destroy');
    callToolTipx('regionname', 'destroy');
    callToolTipx('city', 'destroy');
    callToolTipx('country', 'destroy');
    callToolTipx('pincode', 'destroy');
    callToolTipx('customer', 'destroy');
    callToolTipx('subcustomer', 'destroy');
  

              $('#deviceip').val("");
              $('#deviceid').val('-1');
              $('#siteaddress').val("");
              $('#location').val("");
              $('#regionname').val('-1');
              $('#city').val("");
              $('#country').val(''-1);
              $('#pincode').val("");
              $('#customer').val("");
              $('#subcustomer').val("");

   
   



}).show();



$("#policyreset").click(function() {

    callToolTip4('policyname', 'destroy');
    callToolTip4('eventid', 'destroy');
    callToolTip4('policylevell', 'destroy');
    callToolTip4('windowlogtype1', 'destroy');




    $('#policyname').val("");
    $('#eventid').val("");
    $("#windowlogtype option:selected").prop("selected", false);
    $("#windowlogtype").multiselect('refresh');


    $("#level option:selected").prop("selected", false);
    $("#level").multiselect('refresh');



}).show();

$("#setpolicy").click(function() {




//alert("onloadfunction");
    var getBranch = 'getIPValuesforSetPolicy';
//alert(" sdbjcvm")

//alert(" sdbjcvm")
    $.ajax({
        url: getBranch,
        type: 'POST',
        dataType: 'json'

    }).done(function(data) {
//alert(data);
        var d = data;
        //     alert(d);
        var length = d.length;
        var d1;
//        var html =" <option value=''>--Select Branch--</option>";
        var html = "<select id='setipaddress' class='form-control' data-toogle='tooltip' name='setipaddress' multiple='multiple' style='width:400px;'>";
        for (var i = 0; i < length; i++) {
            d1 = d[i].toString().split(",");
            // alert(d1);
            var j = 0;
            html += '<option value="' + d1[j] + '">' + d1[j]
                    + '</option>';
        }

        document.getElementById("setipaddress").innerHTML = html;

        multi235()
    });





    //code for get policy name


//alert("onloadfunction");
    var getpolicy = 'getPolicyNameforSetPolicy';
//alert(" sdbjcvm")

//alert(" sdbjcvm")
    $.ajax({
        url: getpolicy,
        type: 'POST',
        dataType: 'json'

    }).done(function(data) {
//alert(data);
        var d = data;
        //     alert(d);
        var length = d.length;
        var d1;

        var html = "<select id='setpolicyname' class='form-control' data-toogle='tooltip' name='setpolicyname'  style='width:400px;'>";
        var html = " <option value=''>--Select Policy--</option>";
        for (var i = 0; i < length; i++) {
            d1 = d[i].toString().split(",");
            // alert(d1);
            var j = 0;
            html += '<option value="' + d1[j] + '">' + d1[j]
                    + '</option>';
        }

        document.getElementById("setpolicyname").innerHTML = html;

        html = " </select>";
    })

    //alert("createpolicy")
    $('#modelUserforSetPolicy').modal({
        show: true
    });
}).show();



function multi235() {
    $("#setipaddress").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        enableFiltering: true
    });
}


$("#setpolicysubmit").click(function() {
    if (!Setpolicy1())
    {
        event.preventDefault();

    } else if (Setpolicy1())
    {
        //alert("addhost")
        SetEventpolicy();
    }
}).show();

$("#setrulesubmit").click(function() {
//    if (!Setpolicy1())
//    {
//        event.preventDefault();
//
//    } else if (Setpolicy1())
//    {
//        alert("submit1")
        SetRuleUpdate();
//    }
}).show();

var SetRuleUpdate = function() {

//    alert("submit 2");
    var serviceUrl = "addrule";

    
//    alert($('#rulename').val());
//     alert($('#setsource').val());
//     alert($('#setsevierity').val());
//     alert($('#rulemsg').val());
//    alert($("input[name='ruleaction']:checked").val());
    
     var favorite = [];
            $.each($("input[name='action1']:checked"), function(){            
                favorite.push($(this).val());
            });
          
            var action1= favorite.join(", ");
//              alert(action1);
       
      
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "rulename=" + $('#rulename').val()

                + "&setsource=" + $('#setsource').val()
                + "&setsevierity=" + $('#setsevierity').val()
                + "&rulemsg=" + $('#rulemsg').val()
                + "&ruleaction=" + $("input[name='ruleaction']:checked").val()
                + "&action1=" + action1
                
    }).done(function(data) {

          alert(data);
      if (data ==="success") {
           $('#modelUserforCreateRule').modal('hide');
            swal({
                title: "Insert!",
                text: "Record Inserted",
                type: "success",
                width: 300,
                height: 200,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
   
            })
            .then (function(data) { 
               var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Monitoring/EventViewr2.jsp";
               });

        }
         else  {
            
            swal({
                title: "Error!",
                text: "Record Exists",
                type: "fail",
                width: 300,
                height: 200,
               // showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                 })
                 .then (function(data) { 
               var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Monitoring/EventViewr2.jsp";
               });

        }

    });


};



var Setpolicy1 = function() {


    indexError = 0;

    if ($('#setpolicyname').val().trim() === '') {
        callToolTip4('SetpolicyNamelevell', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
    }


    var selectedValues = [];
    $("#setipaddress :selected").each(function() {
        selectedValues.push($(this).val());
    });



    if (selectedValues.toString() === '')
    {

        callToolTip4('SetwindowHostlogtype1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }
    else
    {

        callToolTip4('SetwindowHostlogtype1', 'hide');
    }




    if (indexError > 0) {
        return false;

    } else {
        return true;
    }



}


$("#setpolicyreset").click(function() {


    callToolTip4('SetwindowHostlogtype1', 'destroy');
    callToolTip4('SetpolicyNamelevell', 'destroy');




    $('#setpolicyname').val("");

    $("#setipaddress option:selected").prop("selected", false);
    $("#setipaddress").multiselect('refresh');


}).show();

$("#setrulereset").click(function() {
//alert("reset");
//
//    callToolTip4('SetwindowHostlogtype1', 'destroy');
//    callToolTip4('SetpolicyNamelevell', 'destroy');

 $('#rulename').val("");
$("input[name$='action1']").prop('checked', false);
$("input[name$='ruleaction']").prop('checked', false);
 $('#rulemsg').val("");
 $('.actionhide').hide();
  $("#setsevierity option:selected").prop("selected", false);
    $("#setsevierity").multiselect('refresh');
    
   $("#setsource option:selected").prop("selected", false);
    $("#setsource").multiselect('refresh');
    
}).show();


var SetEventpolicy = function() {


    var serviceUrl = "setEventPolicy";

    // alert(serviceUrl)
    //alert($('#policyname').val());
    // alert($('#windowlogtype').val());
    // alert($('#level').val());
    // alert($('#eventid').val());
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "setipaddress=" + $('#setipaddress').val()

                + "&setpolicyname=" + $('#setpolicyname').val(),
    }).done(function(data) {

        //  alert("data"+data);
        if (data == "success") {
            swal({
                title: "Successfully!",
                text: "Record Insert successfully!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Monitoring/EventViewr2.jsp";
                }
            })
        } else {

            swal({
                title: "Exist!",
                text: "Policy Already Exist!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Monitoring/EventViewr2.jsp";
                }
            });
        }

    });


};

$("#submitdevice").click(function() {

    ViewDeviceEventSave();
}).show();

var ViewDeviceEventSave = function() {
    var getDevices ='ViewDevices';
     
//    alert("Inside Submit")
//    alert($('#ipadd').val())
    
    $('#view_device').modal({
        show: true
    });

    $('#modelUserforviewdevice').modal('hide');
//    return false;   

    $.ajax({        
        url: getDevices,
        dataType: 'json',
        type: 'POST',
        data: "ipaddres=" + $('#ipadd').val(),
        success: function(dataUp) {
//            alert(dataUp);
            var table = $("#upDataModalTable").DataTable({
                'data': dataUp,
                'paging': true,
                'destroy': true,
                'lenghchange': false,
                'order': [[3, "desc"]],
            });
            table.buttons().container().appendTo($('.col-sm-6:eq(0)', table.table().container()));
        }
    });

};



    ///////////////
    $(document).ready(function() {

       
            $('.actionhide').hide();
          
    });
    
  $(function() {
//      alert("clicked");
    $("input[name$='ruleaction']").click(function() {
//           alert("inside rule action");
        if ( this.value === 'threat' || this.value === 'alert')
             {
//             alert("inside show");
           $('.actionhide').show();
        }
        else if(this.value === 'drop' || this.value === '')
        {
//             alert("inside hide");
          $("input[name$='action1']").prop('checked', false);
         
           $('.actionhide').hide();
           
           
                }
    });
});
var callToolTipx = function(fieldName, status) {

 if (fieldName == "deviceip") {
        var errorMessage = "<span>Please Enter Device IP</span>";
    }
   if (fieldName == "deviceid") {
        var errorMessage = "<span>Please Enter Device ID</span>";
    }
    if (fieldName == "siteaddress") {
        var errorMessage = "<span>Please Enter Site Address</span>";
    }
    if (fieldName == "location") {
        var errorMessage = "<span>Please Enter location</span>";
    }
    if (fieldName == "regionname") {
        var errorMessage = "<span>Please Enter Region Name</span>";
    }
    if (fieldName == "city") {
        var errorMessage = "<span>Please Enter City</span>";
    }
    if (fieldName == "country") {
        var errorMessage = "<span>Please Enter Country</span>";
    }
     if (fieldName == "pincode") {
        var errorMessage = "<span>Please Enter Pincode</span>";
    }
     if (fieldName == "customer") {
        var errorMessage = "<span>Please Enter Customer Name</span>";
    }
     if (fieldName == "subcustomer") {
        var errorMessage = "<span>Please Enter Sub Customer Name</span>";
    }
  
    //      var errorMessage = "<span>Please Enter Name</span>";
    //    }
//    if (fieldName == "mailid") {
//        var errorMessage = "<span>Please Enter Sender Email</span>";
//    }
//    else if (fieldName == "sendEmaillable") {
//        $("#mailid").tooltip('destroy');
////        fieldName = "mailid";
//        var errorMessage = "<span>Invalid Email ID<span>";
//    }
//    
//    if (fieldName == "senderid") {
//        var errorMessage = "<span>Please Enter Sender ID</span>";
//    }
//    else if (fieldName == "sendidlable") {
//        $("#senderid").tooltip('destroy');
////        fieldName = "senderid";
//        var errorMessage = "<span>Invalid Sender ID<span>";
//
//    }
    
    
   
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

//focus out
$('#deviceip').on('focusout', function() {
    var usertype = $('#deviceip').val();

    if (usertype.trim() == "") {
        callToolTipx('deviceip', 'show');
    }
    else{
        callToolTipx('deviceip', 'hide');
    }
});
$('#deviceid').on('focusout', function() {
    var usertype = $('#deviceid').val();

    if (usertype == "-1") {
        callToolTipx('deviceid', 'show');
    }
    else{
        callToolTipx('deviceid', 'hide');
    }
});
$('#siteaddress').on('focusout', function() {
    var usertype = $('#siteaddress').val();

    if (usertype.trim() == "") {
        callToolTipx('siteaddress', 'show');
    }
    else{
        callToolTipx('siteaddress', 'hide');
    }
});
$('#location').on('focusout', function() {
    var usertype = $('#location').val();

    if (usertype.trim() == "") {
        callToolTipx('location', 'show');
    }
    else{
        callToolTipx('location', 'hide');
    }
});

$('#regionname').on('focusout', function() {
    var usertype = $('#regionname').val();

    if (usertype == "-1") {
        callToolTipx('regionname', 'show');
    }
    else{
        callToolTipx('regionname', 'hide');
    }
});

$('#city').on('focusout', function() {
    var usertype = $('#city').val();

    if (usertype.trim() == "") {
        callToolTipx('city', 'show');
    }
    else{
        callToolTipx('city', 'hide');
    }
});

$('#country').on('focusout', function() {
    var usertype = $('#country').val();

    if (usertype == "-1") {
        callToolTipx('country', 'show');
    }
    else{
        callToolTipx('country', 'hide');
    }
});

$('#pincode').on('focusout', function() {
    var usertype = $('#pincode').val();

    if (usertype.trim() == "") {
        callToolTipx('pincode', 'show');
    }
    else{
        callToolTipx('pincode', 'hide');
    }
});

$('#customer').on('focusout', function() {
    var usertype = $('#customer').val();

    if (usertype.trim() == "") {
        callToolTipx('customer', 'show');
    }
    else{
        callToolTipx('customer', 'hide');
    }
});

$('#subcustomer').on('focusout', function() {
    var usertype = $('#subcustomer').val();

    if (usertype.trim() == "") {
        callToolTipx('subcustomer', 'show');
    }
    else{
        callToolTipx('subcustomer', 'hide');
    }
});
//$('#mailid').on('focusout', function() {
//    var usertype = $('#mailid').val();    
//
//    if (usertype.trim() === "") {
//        callToolTipx('sendEmaillable', 'hide');
//        callToolTipx('mailid', 'show');        
//                
//    }
//    
//    else if ((!validateEmail(usertype)) && (usertype.trim() != '')) {
//        
//        callToolTipx('emailid', 'hide');
//        callToolTipx('sendEmaillable', 'show');
//     
//    }
//    else{
//        callToolTipx('mailid', 'hide');
//    }
//});

//$('#senderid').on('focusout', function() {
//    var usertype = $('#senderid').val();    
//    if (usertype.trim() === "") {        
//        callToolTipx('sendidlable', 'hide');
//        callToolTipx('senderid', 'show');
//    }
//    
//    else if ((!validateEmail(usertype)) && (usertype.trim() != '')) {
//        
//        callToolTipx('senderid', 'hide');
//        callToolTipx('sendidlable', 'show');
//     
//    }
//    else{
//        callToolTipx('senderid', 'hide');
//    }
//});


//$('#mailid').on('focus', function() {
//    callToolTipx('mailid', 'destroy');
//    callToolTipx('sendEmaillable', 'destroy');
//});
$('#deviceip').on('focus', function() {
    callToolTipx('deviceip', 'destroy');
});
$('#authentication').on('focus', function() {
    callToolTipx('authentication', 'destroy');
});
$('#deviceid').on('focus', function() {
    callToolTipx('deviceid', 'destroy');
});
$('#siteaddress').on('focus', function() {
    callToolTipx('siteaddress', 'destroy');
});

$('#regionname').on('focus', function() {
    callToolTipx('regionname', 'destroy');
});

$('#city').on('focus', function() {
    callToolTipx('city', 'destroy');
});

$('#country').on('focus', function() {
    callToolTipx('country', 'destroy');
});

$('#pincode').on('focus', function() {
    callToolTipx('pincode', 'destroy');
});

$('#customer').on('focus', function() {
    callToolTipx('customer', 'destroy');
});

$('#subcustomer').on('focus', function() {
    callToolTipx('subcustomer', 'destroy');
});


//$('#senderid').on('focus', function() {
//    callToolTipx('senderid', 'destroy');
//    callToolTipx('sendidlable', 'destroy');
//});



var adddeviceCheck = function() {
   
    indexError = 0;
  
   if ($('#deviceip').val().trim() === '') {
        callToolTipx('deviceip', 'show');

        indexError = indexError + 1;
    }
    
    
    if ($('#deviceid').val() === '-1') {
        callToolTipx('deviceid', 'show');

        indexError = indexError + 1;
    }

     if ($('#siteaddress').val().trim() === '') {
        callToolTipx('siteaddress', 'show');

        indexError = indexError + 1;
    }
    if ($('#location').val().trim() === '') {
        callToolTipx('location', 'show');

        indexError = indexError + 1;
    }

    if ($('#regionname').val().trim() === '-1') {
	callToolTipx('regionname', 'show');
	indexError = indexError + 1;        
    }
//    if ((!validateEmail($('#mailid').val())) && ($('#mailid').val().trim() !== '')) {
//            callToolTipx('sendEmaillable', 'show');        
//            indexError = indexError + 1;        
//    }

     if ($('#city').val().trim() === '') {
            callToolTipx('city', 'show');
            indexError = indexError + 1;        
    }
    
     if ($('#country').val().trim() === '-1') {
	callToolTipx('country', 'show');
	indexError = indexError + 1;        
    }
    
     if ($('#pincode').val().trim() === '') {
            callToolTipx('pincode', 'show');
            indexError = indexError + 1;        
    }
    
     if ($('#customer').val().trim() === '') {
            callToolTipx('customer', 'show');
            indexError = indexError + 1;        
    }
    
     if ($('#subcustomer').val().trim() === '') {
            callToolTipx('subcustomer', 'show');
            indexError = indexError + 1;        
    }
//    if (!validateEmail($('#senderid').val()) && ($('#senderid').val().trim() !== '')) {
//            callToolTipx('sendidlable', 'show');        
//            indexError = indexError + 1;        
//    }
    
   
   
   
    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

};

$('#modelUserforCreateRule').on('hidden.bs.modal', function (e) {
    
   $('#rulename').val("");
$("input[name$='action1']").prop('checked', false);
$("input[name$='ruleaction']").prop('checked', false);
 $('#rulemsg').val("");
 $('.actionhide').hide();
  $("#setsevierity option:selected").prop("selected", false);
    $("#setsevierity").multiselect('refresh');
    
   $("#setsource option:selected").prop("selected", false);
    $("#setsource").multiselect('refresh');
});

function editrule(count, datetime, ipaddress, datasource, type, message, severity) {
//    alert("count: " + count + " datetime= " + datetime + " ipaddress: " + ipaddress + " datasource: " + datasource + " type: " + type + " message=" + message + " severity: " + severity);
    $('#modelUserforCreateRule').modal({
        show: true
    });
//                                                    
    $("#rulemsg").val(message);

    $("#setsevierity").val(severity);
    $("#setsevierity").multiselect("refresh");

    $("#setsource").val(ipaddress);
    $("#setsource").multiselect("refresh");


//                                           
//    var getgroup = 'getIpaddressSynch';
//    $.ajax({
//        url: getgroup,
//        type: 'POST'
//    }).done(function (data) {
//        var pollingHost = data;
//        var d = pollingHost.split("$");
//        var length = d.length - 1;
//
////                                                        for (var i = 0; i < length; i++) {
////                                                            html += '<option value="' + d[i] + '">' + d[i]
////                                                                    + '</option>';
////                                                        }
//
//
//        $('#ipaddresss1').multiselect("deselectAll", false).multiselect('refresh');
//
//        var html = "<select   class='form-control' tabindex='5' id='ipaddresss1' name='ipaddresss1' multiple='multiple'>";
//        for (var i = 0; i < length; i++) {
//
//            if (ipaddress.includes(d[i], -2)) {
//                //console.log("selected value: "+d[i])
//                html = html + '<option value="' + d[i] + '" selected >' + d[i] + '</option>';
//                //console.log("HTML: "+html)
//            } else {
//                html = html + '<option value="' + d[i] + '">' + d[i] + '</option>';
//            }
//        }
//        html += "</select>";
//        document.getElementById("ipaddrr").innerHTML = html;
//        multi();
//    });
//    function multi() {
//
//
//        $("#ipaddresss1").multiselect({
//            includeSelectAllOption: true,
//            buttonWidth: '300px',
//            maxHeight: 200,
//            enableCaseInsensitiveFiltering: true,
//        });
//    }
//
//    // $("#ipaddresss").val(data[3]);
//    // $("#policy").val(data[4]);
//    document.getElementById("srno").value = sr_no;
//    document.getElementById("ip").value = ipaddress;
//    callToolTip122('policy', 'destroy');
//    callToolTip122('serverip', 'destroy');
//    callToolTip122('port', 'destroy');
//    callToolTip122('patchupate', 'destroy');
//    callToolTip122('day2', 'destroy');
//    callToolTip122('time', 'destroy');
//    callToolTip122('ipaddrr', 'destroy');
//
//    $('#modelPolicyviewClientwise').modal({
//        show: true
//    });
}