$(document).ready(function() {
    $("#pcname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '400px'
    });
    $("#appname").multiselect({
        includeSelectAllOption: true
    });

    $("#group_wise").hide("fast", function() {
        //alert( "Animation complete." );
    });

    var getBranch = 'getBranchValues';

    $.ajax({
        url: getBranch,
        type: 'POST',
        dataType: 'json'
    }).done(function(data) {
        var d = data;
        //     alert(d);
        var length = d.length;
        var html = " <option value=''>--Select Branch--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("bname").innerHTML = html;

    });
    
    listing();
});

function getPcName() {

    var getPcName = 'getPCValues_param';

    $.ajax({
        url: getPcName,
        type: 'POST',
        dataType: 'json',
        data: "bname=" + $('#bname').val()

    }).done(function(data) {
        var d = data;
        var length = d.length;
        var d1;
        var html = "<select id='pcname' class='form-control' data-toogle='tooltip' name='pcname' multiple='multiple' style='width:400px;'>";

        for (var i = 0; i < length; i++) {
            d1 = d[i].toString().split("~");

            var j = 0;
            html += '<option value="' + d[i] + '">' + d1[j]
                    + '</option>';
        }
        document.getElementById("computer").innerHTML = html;
        multi();
    });
}

function multi() {
    $("#pcname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '400px',
        enableFiltering: true
    });
}

function listing() {
    $("#dataTable1").DataTable();
    //alert("datatable ");
    var serviceUrl = "bandwidthListing";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'
            })
            .done(
                    function(data) {
                        console.log("group" + data);
                        //   alert(data);
                        var a = $("#dataTable1").DataTable({
                            lengthChange: !1,
                            "processing": true,
                            "pageLength": 10,
                            data: data,
                            "oLanguage": {// the caption next to the search box
                                "sSearch": "Search:"
                            },
                            buttons: ["copy", "excel", "pdf", "colvis"]
                        });


                    });
    $('#dataTable1').dataTable().fnDestroy();
}



$("#submit-btn").click(function() {

    if (!checkBandwidth()) {
        event.preventDefault();
    } else {

        addParameterSave();
    }
}).show();

var addParameterSave = function() {     
    $("#spinner1").show();
    $.ajax({
        url: 'bandwidthSet',
        type: 'post',
        dataType: 'json',
        data: 'branch=' + $("#bname").val()
                + '&ipname=' + $("#pcname").val()
                + '&threashold=' + $("#threashold").val(),
        success: function(data) {
            $("#spinner1").hide();
            $('#bandwidth_modal').modal({
                show: true
            });
            var table = $("#bandwidth_modal_param").DataTable({
                'data': data,
                'paging': true,
                'destroy': true,
                'lenghchange': false,
            });
        }

    })
}
//-----------Check Condition----------

var checkBandwidth = function() {

    indexError = 0;

    if ($('#bname').val().trim() === '') {
        callToolTip('bname', 'show');        
        indexError = indexError + 1;
    }
    
    var selectedValues = [];    
    $("#computer :selected").each(function(){
        selectedValues.push($(this).val()); 
    });
   
    if(selectedValues.toString()==='') {       
        callToolTip('computer', 'show');        
        indexError = indexError + 1;             
    }
        
    if ($('#threashold').val().trim() === '') {
        callToolTip('threashold', 'show');        
        indexError = indexError + 1;
    }
    
//    if ($('#history').val().trim() === '') {
//        callToolTip('history', 'show');        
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
    if (fieldName == "threashold") {       
        var errorMessage = "<span>Please enter bandwidth (KB)<span>";
    }
    if (fieldName == "history") {       
        var errorMessage = "<span>Please Select History<span>";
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
        callToolTip('branch_wise', 'hide');
    }
});

$('#computer').on('focusout', function () {
       var usertype = $('#pcname').val();

    if ($('#pcname').find(":selected").text() == "") {
        callToolTip('computer', 'hide');
    }
    else if ($('#pcname').val() === "") {
        callToolTip('computer', 'show');
    }
});

$('#threashold').on('focusout', function() {
    var usertype = $('#threashold').val();

    if (usertype.trim() == "") {
        callToolTip('threashold', 'show');
    }
    else{
        callToolTip('threashold', 'hide');
    }
});

$('#history').on('focusout', function() {
    var usertype = $('#history').val();

    if (usertype.trim() == "") {
        callToolTip('history', 'show');
    }
    else{
        callToolTip('history', 'hide');
    }
});

//-------------On Focus------------

$('#bname').on('focus', function() {
    callToolTip('bname', 'destroy');
});

$('#pcname').on('focus', function() {
    callToolTip('computer', 'destroy');
});

$('#threashold').on('focus', function() {
    callToolTip('threashold', 'destroy');
});

$('#history').on('focus', function() {
    callToolTip('history', 'destroy');
});



$("#resetbtn").click(function() {
   
    callToolTip('bname', 'destroy');
    callToolTip('computer','destroy');
    callToolTip('threashold', 'destroy');
    callToolTip('history', 'destroy');
    
    
    $('#bname').val("");
    $("#pcname option:selected").prop("selected", false);
    $("#pcname").multiselect('refresh');    
    $('#threashold').val("");    
    $('#history').val("");
    
    
}).show();

