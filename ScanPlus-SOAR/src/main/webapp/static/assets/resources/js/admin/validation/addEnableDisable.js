$(document).ready(function () { 
    listing();
    $('#enablederive').hide();
    $('#disablederive').hide();
});

function listing() {
    

       $("#dataTable1").DataTable();

       var serviceUrl = "getcheckDisk1";
       $.ajax(
               {
                   type: 'POST',
                   url: serviceUrl,
                   dataType: 'json'

               })
               .done(
                       function (data) {
                           console.log("group" + data);
                           //   alert(data);
                           var a = $("#dataTable1").DataTable({
                               lengthChange: !1,
                               "processing": true,
                               // "dom": 'rt',
                               "pageLength": 5,
                               data: data,
                               columns: [
                                   {
                                       title: "Sr No"
                                   },
                                   {
                                       title: "IP Address"
                                   },                                   
                                   {
                                       title: "Branch Name"
                                   },
                                   {
                                       title: "PC Name"
                                   },
                                   {
                                       title: "Drive"
                                   },
                                   {
                                       title: "Status"
                                   },
                               ],
                               "oLanguage": {// the caption next to the search box
                                   "sSearch": "Search:"
                               },
                               buttons: ["copy", "excel", "pdf", "colvis"]
                           });


                       });
       $('#dataTable1').dataTable().fnDestroy();
   
}

function show_Drive() {

    var getPcName = 'getSpecific_Drive';

    $.ajax({
        url: getPcName,
        type: 'POST',
        dataType: 'json',
        data: "bname=" + $('#bname').val()
            + "&device_name=" + $('#pcname').val()

    }).done(function (data) {
//        alert(data);
        var d = data;
        // alert(d);
        var device_name = $("#status1").val();
//        alert(device_name);
        var length = d.length;
        var d1;
        var html = "<select id='unique' class='form-control' data-toogle='tooltip' name='unique'>";
        if(device_name.trim() == "enable") {            
            html = "<select id='enablederive1' class='form-control' data-toogle='tooltip' name='enablederive1' style='width: 140px;height: 30px;margin-left:-2px;'>";
        } else {
            html = "<select id='disablederive1' class='form-control' data-toogle='tooltip' name='disablederive1'  style='width: 140px;height: 30px;margin-left:-2px;'>";
        }
        html += '<option value="">Please select</option>';
        html += '<option value="alldrive">All Drive</option>';
        for (var i = 0; i <length; i++) {
            
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }
        document.getElementById("enablederive1").innerHTML = html;
        document.getElementById("disablederive1").innerHTML = html;
        var value = $("#status1").val();
        if (value == "enable") {
            $('#enablederive').show();
            $('#disablederive').hide();

        }
        else {

            $('#disablederive').show();
            $('#enablederive').hide();
        }
    });
    
}

function addEnableDisableSave() {
    //alert( $('#status1').val())
    $('#spinner1').show();
    $.ajax({
        type: 'POST',
        url: 'checkDisk1',
        dataType:'json',
        data: "pcname=" + $('#pcname').val()
                + "&bname=" + $('#bname').val()
                + "&status=" + $('#status1').val()
                + "&enablederive=" + $('#enablederive1').val()
                + "&disablederive=" + $('#disablederive1').val()

    }).done(function (data) {
        $('#spinner1').hide();
        listing();
//        alert(data)
            $('#external_usb').modal({
                show: true
            });
            var table = $("#external_usb_param").DataTable({
                'data': data,
                'paging': true,
                'destroy': true,
                'lenghchange': false,
            });
            
        callToolTip('bname', 'destroy');
        callToolTip('status1', 'destroy');
        callToolTip('computer','destroy');

        $('#bname').val("");
        $("#pcname option:selected").prop("selected", false);
        $("#pcname").multiselect('refresh');
        $('#status1').val("enable");
        $('#enablederive1').val("");
        $('#disablederive1').val("");
        
        $('#enablederive').hide();
        $('#disablederive').hide();
        
    });
}

$("#submit-btn").click(function () {

    if (!addEnableDisableCheck()) {
        event.preventDefault();

    } else {
        addEnableDisableSave();
    }
}).show();

function getPcName() {

    var getPcName = 'getPCValues_param';

    $.ajax({
        url: getPcName,
        type: 'POST',
        dataType: 'json',
        data: "bname=" + $('#bname').val()

    }).done(function (data) {
//alert(data);
        var d = data;
        // alert(d);
        var length = d.length;
        var d1;
        var html = "<select id='pcname' class='form-control' data-toogle='tooltip' name='pcname' style='width:400px;' onchange='JavaScript:show_Drive()'>";
        html += '<option value="">Please select</option>';
        for (var i = 0; i < length; i++) {
            d1 = d[i].toString().split("~");

            var j = 0;
            html += '<option value="' + d[i] + '">' + d1[j]
                    + '</option>';
        }
        document.getElementById("computer").innerHTML = html;
        multi235();
    });
}


function multi235() {
    //alert("qwerty")
    $("#pcname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '400px',
        enableFiltering: true
    });
}

//-----------Check Condition----------

var addEnableDisableCheck = function() {

    indexError = 0;

    if ($('#bname').val().trim() === '') {
        callToolTip('bname', 'show');        
        indexError = indexError + 1;
    }
    
    var selectedValues = [];    
    $("#computer :selected").each(function(){
        selectedValues.push($(this).val()); 
    });
//   alert(selectedValues.toString());
    if(selectedValues.toString()==='') {       
        callToolTip('computer', 'show');        
        indexError = indexError + 1;             
    }
    
    
    
    
    if ($('#status1').val().trim() === '') {
        callToolTip('status1', 'show');        
        indexError = indexError + 1;
    }
    var st = $('#status1').val().trim();
    
    if(st == "enable") {
       if ($('#enablederive1').val().trim() === '') {
//           alert("h3412 "+$('#enablederive1').val().trim())
            callToolTip('enablederive1', 'show');        
            indexError = indexError + 1;
       } 
    }
    else if(st == "disable") {
        if ($('#disablederive1').val().trim() === '') {
//            alert("h "+$('#disablederive1').val().trim())
            callToolTip('disablederive1', 'show');        
            indexError = indexError + 1;
       }
    }
    
//    
//    if ($('#enablederive1').val().trim() === '') {
//        callToolTip('enablederive121', 'show');        
//        indexError = indexError + 1;
//    }
//    
//    if ($('#disablederive1').val().trim() === '') {
//        callToolTip('disablederive121', 'show');        
//        indexError = indexError + 1;
//    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
};

//-----------Tool Tip----------

var callToolTip = function(fieldName, status) {

    if (fieldName == "bname") {
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    if (fieldName == "computer") {        
        var errorMessage = "<span>Please Select Computer Name<span>";
    }
    if (fieldName == "status1") {       
        var errorMessage = "<span>Please Select Status<span>";
    }
    if (fieldName == "enablederive1") {       
        var errorMessage = "<span>Please Select Drive<span>";
    }
    if (fieldName == "disablederive1") {       
        var errorMessage = "<span>Please Select Drive<span>";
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

//-------------On Focus Out------------

$('#bname').on('focusout', function() {
    var usertype = $('#bname').val();

    if (usertype.trim() == "") {
        callToolTip('bname', 'show');
    }
    else{
        callToolTip('bname', 'hide');
    }
});

$('#computer').on('focusout', function () {
    
    var usertype = $('#pcname').val();
//    alert($('#pcname').find(":selected").text());
    if ($('#pcname').find(":selected").text() == "") {
        callToolTip('computer', 'hide');
    }
    else {
        callToolTip('computer', 'hide');
    }
});

$('#status1').on('focusout', function() {
    var usertype = $('#status1').val();

    if (usertype.trim() == "") {
        callToolTip('status1', 'show');
    }
    else{
        callToolTip('status1', 'hide');
    }
});

$('#enablederive1').on('focusout', function() {
    var usertype = $('#enablederive1').val();

    if (usertype.trim() == "") {
        callToolTip('enablederive1', 'show');
    }
    else{
        callToolTip('enablederive1', 'hide');
    }
});

$('#disablederive1').on('focusout', function() {
    var usertype = $('#disablederive1').val();

    if (usertype.trim() == "") {
        callToolTip('disablederive1', 'show');
    }
    else{
        callToolTip('disablederive1', 'hide');
    }
});


//-------------On Focus------------

$('#bname').on('focus', function() {
    callToolTip('bname', 'destroy');
});

$('#computer').on('focus', function() {
    callToolTip('computer', 'destroy');
});

$('#status1').on('focus', function() {
    callToolTip('status1', 'destroy');
});

$('#enablederive1').on('focus', function() {
    callToolTip('enablederive1', 'destroy');
});

$('#disablederive1').on('focus', function() {
    callToolTip('disablederive1', 'destroy');
});

$("#resetbtn").click(function () {

    callToolTip('bname', 'destroy');
    callToolTip('status1', 'destroy');
    callToolTip('computer','destroy');
    callToolTip('enablederive1','destroy');
    callToolTip('disablederive1','destroy');
    
    $('#bname').val("");
    $("#pcname option:selected").prop("selected", false);
    $("#pcname").multiselect('refresh');
    $('#status1').val("enable");
    $('#enablederive1').val("");
    $('#disablederive1').val("");
    
    $('#enablederive').hide();
    $('#disablederive').hide();

}).show();