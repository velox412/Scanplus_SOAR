$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "threshold_bad_sector_details";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
            console.log("group"+data);
         //   alert(data);
            var a = $("#dataTable1").DataTable({
                lengthChange : !1,
                "processing" : true,
                // "dom": 'rt',
                "pageLength" : 10,
                data: data,
                columns: [
                       {
                    title: "Edit"
                },
                 {
                    title: "Delete"
                },
                 {
                    title: "Sr No"
                },
                {
                    title: "Branch Name"
                },
                 {
                    title: "IP Address"
                },
                {
                    title: "PC Name"
                },
                 {
                    title: "Bad Sector (KB)"
                }
                ],

                            "oLanguage" : { // the caption next to the search box
                                "sSearch" : "Search:"
                            },
                          buttons : [ "copy","excel", "pdf", "colvis" ]
            });


        });
    $('#dataTable1').dataTable().fnDestroy();
});

var addParameterSave = function() {
//    alert("Hi");
    $('#spinner1').show();
    var serviceUrl = "addThresholdBadSectorParameter";
//    alert("Hi jashan")
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType:'json',
        data: "pcname=" + $('#pcname').val()                
                + "&bname=" + $('#bname').val()                
                + "&bad_sector=" + $('#bad_sector').val(),
        success: function(data) {
            $('#spinner1').hide();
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

        }
    })
}

$("#submit-btn").click(function() {

    if (!checkBadSector()) {
        event.preventDefault();
    } else {

        addParameterSave();
    }
}).show();

//-----------Check Condition----------

var checkBadSector = function() {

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

    if ($('#bad_sector').val().trim() === '') {
        callToolTip('bad_sector', 'show');        
        indexError = indexError + 1;
    }
    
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
    if (fieldName == "bad_sector") {       
        var errorMessage = "<span>Please enter I/O Read<span>";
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
    else if ($('#pcname').val() === "")
    {
        callToolTip('computer', 'show');
    }
});



$('#bad_sector').on('focusout', function() {
    var usertype = $('#bad_sector').val();

    if (usertype.trim() == "") {
        callToolTip('bad_sector', 'show');
    }
    else{
        callToolTip('bad_sector', 'hide');
    }
});

//-------------On Focus------------

$('#bname').on('focus', function() {
    callToolTip('bname', 'destroy');
});

$('#pcname').on('focus', function() {
    callToolTip('computer', 'destroy');
});

$('#bad_sector').on('focus', function() {
    callToolTip('bad_sector', 'destroy');
});

$("#resetbtn").click(function() {
   
    callToolTip('bname', 'destroy');
    callToolTip('computer','destroy');
    callToolTip('bad_sector', 'destroy');
    
    $('#bname').val("");
    $("#pcname option:selected").prop("selected", false);
    $("#pcname").multiselect('refresh');
    $('#bad_sector').val("");
    
}).show();