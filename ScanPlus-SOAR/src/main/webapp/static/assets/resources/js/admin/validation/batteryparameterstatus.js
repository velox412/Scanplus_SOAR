//getbatterypercentage22
$(document).ready(function() {
    listing();
});
function listing() {

    $("#dataTable1").DataTable();

    var serviceUrl = "getbatterypercentage22";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'

            })
            .done(
            
                    function(data) {

//                           alert(data);
                        var a = $("#dataTable1").DataTable({
                            lengthChange: !1,
                            "processing": true,
                            // "dom": 'rt',
                            "pageLength": 10,
                            data: data,
                            columns: [
//                                {
//                                    title: "Edit"
//                                },
//                                {
//                                    title: "Delete"
//                                },
                                {
                                    title: "Sr No"
                                },
                                {
                                    title: "PC Name"
                                },
                                {
                                    title: "IP Address"
                                },
                                {
                                    title: "Percentage"
                                },
                                {
                                    title: "Branch Name"
                                }
                                
                            ],
                            "oLanguage": {// the caption next to the search box
                                "sSearch": "Search:"
                            }
                            //                          buttons : [ "copy","excel", "pdf", "colvis" ]
                        });


                    });
    $('#dataTable1').dataTable().fnDestroy();

}


var addParameterSavedb = function() {
//    alert("addParameterSavedb()");
    $('#spinner1').show();
    var serviceUrl = "addBatteryParameter";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data: "pcname=" + $('#pcname').val()
                + "&bname=" + $('#bname').val()
                + "&drive=" + $('#drive').val(),
                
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



//--------------------onsubmit button------------
$("#submit-btn").click(function() {
    if (!validate()) {
//        alert("Stop")
        event.preventDefault();
    }
    else {
//        alert("Start")
        addParameterSavedb();
    }

}).show();


//-------------------------Validation-------------------------------

function validate()
{
    indexError = 0;
    if ($('#bname').val().trim() === '') {

        callToolTip231('bname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    var selectedValues = [];
    $("#pcname :selected").each(function() {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip231('computer', 'show');       
        indexError = indexError + 1;

    }

    if ($('#drive').val().trim() === '') {

        callToolTip231('drive121', 'hide');        
        callToolTip231('drive', 'show');        
        indexError = indexError + 1;
    }
    if (eval($('#drive').val().trim())>100) {

        callToolTip231('drive', 'hide');        
        callToolTip231('drive121', 'show');        
        indexError = indexError + 1;
    }
   
   
    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}

//------------focusout----------
$('#bname').on('focusout', function() {
    var usertype = $('#bname').val();
    if (usertype.trim() == "") {
        callToolTip231('bname', 'show');
    }
    else {
        callToolTip231('bname', 'hide');
    }
});

$('#computer').on('focusout', function() {
    var usertype = $('#pcname').val();

    if ($('#pcname').find(":selected").text() == "") {
        callToolTip231('computer', 'hide');
    }
    else if ($('#pcname').val() === "")
    {
        callToolTip231('computer', 'show');
    }
});

$('#drive').on('focusout', function() {
    var usertype = $('#drive').val();
    if (usertype.trim() == "") {
        callToolTip231('drive121', 'hide');
        callToolTip231('drive', 'show');
    }
    else if (eval(usertype.trim())>100) {
        callToolTip231('drive', 'hide');
        callToolTip231('drive121', 'show');
    }
    else {
        callToolTip231('drive', 'hide');
        callToolTip231('drive121', 'hide');
    }
});
//----------FOCUS - END----------

//--------------ON FOCUS--------

$('#bname').on('focus', function() {
    callToolTip231('bname', 'destroy');
});

$('#computer').on('focus', function() {
    callToolTip231('computer', 'destroy');
});
$('#drive').on('focus', function() {
    callToolTip231('drive121', 'destroy');
    callToolTip231('drive', 'destroy');
});


//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip231 = function(fieldName, status) {

    if (fieldName == "bname") {
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    if (fieldName == "computer") {
        var errorMessage = "<span>Please Select Computer<span>";
    }
    if (fieldName == "drive") {
        var errorMessage = "<span>Please enter Percentage(%)<span>";
    }
    if (fieldName == "drive121") {
        var errorMessage = "<span>Please enter valid Percentage(%)<span>";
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

//-----------------resetbtn---------------
$("#resetbtn").click(function() {

    
    callToolTip231('bname', 'destroy');
    callToolTip231('computer', 'destroy');
    callToolTip231('drive', 'destroy');
    
    $('#bname').val("");
    $('#drive').val("");
   

    $("#pcname option:selected").prop("selected", false);
    $("#pcname").multiselect('refresh');

    $("#branch_wise").show("slow", function() {
    });
    brach_name();
    $("#group_wise").hide("fast", function() {
    });


}).show();

function deleteBatteryPercentage(srno){
//    alert("You clicked on Delete Button.."+srno);
    

    swal({
        title: "Are you sure?",
        text: "You want to delete?<br>",
        type: "warning",
        width: 350,
        height: 200,
        showCancelButton: !0,
        confirmButtonClass: "btn btn-success",
        cancelButtonClass: "btn btn-danger m-l-10",
        confirmButtonText: "Yes, Delete it!"
    }).then(function() {
        alert(srno);
        var serviceUrl = "deleteBatteryParameter";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'srno=' + srno

        }).done(function(data) {

            if (data == "success") {
                swal({
                    title:"Deleted!",
                    text:"Record Deleted successfully!",
                    type:"success",
                    width: 300,
                    height:250,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/Parameters/BatteryParameter.jsp";
                    }
                })
                

            }
        });
    })
}

$("#refr").click(function() {
  
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    window.location.href =base_url+"/admin/Parameters/BatteryParameter.jsp";

}).show();