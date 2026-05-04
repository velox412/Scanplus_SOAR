var addExternalRestrictionSave = function() {
//    alert("agj")
    $('#spinner1').show();
//alert("hst");
    var serviceUrl ="addRestrict_Clipboard";
    $.ajax({

        type : 'POST',
        url : serviceUrl,
         dataType:'json',
        data : "pcname=" + $('#pcname').val()
        + "&group_name=" + $('#group_name').val()
        +"&bname=" + $('#bname').val()
        +"&mode_access=" + $('#mode_access').val()
        +"&to_restrict=" + $('#to_restrict').val(),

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
//alert("hst");
    
   }
    })
}
//$("#submit-btn").click(function() {
//    alert("hst");
//      addExternalRestrictionSave();      
//}).show();

$("#submit-btn").click(function() {
    if (!validate()){
        event.preventDefault();
    }
    else{
      addExternalRestrictionSave();
  }
}).show();


//-------------------------Validation-------------------------------

function validate()
{
    indexError = 0;
//    var radios = document.getElementsByName("branch");
//    if (radios[0].checked == true)
//    {

        if ($('#bname').val().trim() === '') {

        callToolTip231('bname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
//    }
//    else
//    {



//        if ($('#group_name').val().trim() === '') {
//
//        callToolTip231('group_name', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }

//    }
    
    
    
    
    
    
    
    
    var selectedValues = [];
    $("#pcname :selected").each(function () {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip231('computer', 'show');
        if (indexError == 0) {
            
        }
        indexError = indexError + 1;

    }

    if ($('#mode_access').val().trim() === '') {

        callToolTip231('mode_access', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#to_restrict').val().trim() === '') {

        callToolTip231('to_restrict', 'show'); 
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

//------------focusout----------
$('#bname').on('focusout', function () {
    var usertype = $('#bname').val();
    if (usertype.trim() == "") {
        callToolTip231('bname', 'show');
    }
    else {
        callToolTip231('bname', 'hide');
    }
});

$('#computer').on('focusout', function () {
       var usertype = $('#pcname').val();

    if ($('#pcname').find(":selected").text() == "") {
        callToolTip231('computer', 'hide');
    }
    else if ($('#pcname').val() === "")
    {
        callToolTip231('computer', 'show');
    }
});

$('#mode_access').on('focusout', function () {
    var usertype = $('#mode_access').val();
    if (usertype.trim() == "") {
        callToolTip231('mode_access', 'show');
    }
    else {
        callToolTip231('mode_access', 'hide');
    }
});

$('#to_restrict').on('focusout', function () {
    var usertype = $('#to_restrict').val();
    if (usertype.trim() == "") {
        callToolTip231('to_restrict', 'show');
    }
    else {
        callToolTip231('to_restrict', 'hide');
    }
});
//----------FOCUS - END----------

//--------------ON FOCUS--------

$('#bname').on('focus', function () {
    callToolTip231('bname', 'destroy');
});

$('#computer').on('focus', function () {
    callToolTip231('computer', 'destroy');
});
$('#mode_access').on('focus', function () {
    callToolTip231('mode_access', 'destroy');
});

$('#to_restrict').on('focus', function () {
    callToolTip231('to_restrict', 'destroy');
});
//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip231 = function (fieldName, status) {

    if (fieldName == "bname") {
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    if (fieldName == "computer") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }
    if (fieldName == "mode_access") {
        var errorMessage = "<span>Please Select Mode Of Access<span>";
    }
    if (fieldName == "to_restrict") {
        var errorMessage = "<span>Please Select Restrict Type<span>";
    }
    
//    if (fieldName == "group_name") {
//        var errorMessage = "<span>Please Select Group Name<span>";
//    }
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
//-------------reset btn-----------
$('#resetbtn').click(function(){
    callToolTip231('bname', 'hide');
    callToolTip231('computer', 'hide');
    callToolTip231('mode_access', 'hide');
    callToolTip231('to_restrict', 'hide');
//    callToolTip231('group_name', 'hide');
    $('#bname').val("");
    $('#mode_access').val("");
    $('#to_restrict').val("");
    $('#group_name').val("");
    
    $("#pcname option:selected").prop("selected", false);
                $("#pcname").multiselect('refresh');
     multi();
});


//--------Close Model-------------
$('#dismiss').click(function () {

    $('#bname').val("");
    $('#mode_access').val("");
    $('#to_restrict').val("");


    $("#pcname option:selected").prop("selected", false);
    $("#pcname").multiselect('refresh');
    multi();
});

function deleteData_app_restrict(srno) {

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
    }).then(function () {
        $("#" + srno).show();
        var serviceUrl = "deleteRestrictClipboard_new";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'srno=' + srno

        }).done(function (data) {
            $("#" + srno).hide();


            if (data == "success") {
                swal({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    type: "success",
                    width: 350,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/Parameters/Restrict_Clipboard.jsp";
                    }
                })

            } else {
                swal({
                    text: "Client Not Communicating",
                    type: "warning",
                    width: 350,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
//                    preConfirm: function(){
//                    var l = window.location;
//                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                    window.location.href = base_url + "/admin/Parameters/ServiceMonitoring2.jsp";
//               }
                })

            }
        });
    })
}

function update_appRetrict(id) {

    $.ajax({
        type: 'POST',
        url: 'updateClipboardRow_new',
        data: 'id=' + id
    }).done(function (data) {
        $("#clipboardrestriction").modal("show");
        if (data == null) {

            $('#error').val("Data not found");

        } else {
            var userData = data.split("`");
            $('#pcnameUpdate').val(userData[0]);
            $('#ipaddressupdate').val(userData[1]);
            $('#branchUpdate').val(userData[2]);
//            $('#groupUpdate').val(userData[3]);
//            $('#service_name_update').val(userData[3]);
//            $('#type_update').val(userData[4]);
            // $('#folder_path_update').val(userData[6]);
            $('#sr_no').val(userData[6]);
//            $("#modelServiceMonitoring").modal("show");
//            var a = userData[6];
//            if (a = 'undefined')
//            {
//                $('#groupUpdateffffff').val('NA')
//            } else
//            {
//                $('#groupUpdateffffff').val(userData[6])
//            }
        }


    });

}

//action for update btn - 
$('#update_clipboardrestriction_btn').click(function(){
    updateServiceMonitoringSave();
})

function updateServiceMonitoringSave() {
//    alert("You clicked on update btn")
    $('#pcnameUpdate').val();
    $('#ipaddressupdate').val();
    $('#branchUpdate').val();
    $('#groupUpdateffffff').val();
    $('#mode_update').val();
    $('#type_update').val();
    $('#sr_no').val();

    $.ajax({
        type: 'POST',
        url: 'afterUpdateClipboard_new',
        data: "pcnameUpdate=" + $('#pcnameUpdate').val()
                + "&ipaddressupdate=" + $('#ipaddressupdate').val()
                + "&branchUpdate=" + $('#branchUpdate').val()
//                + "&groupUpdate=" + $('#groupUpdateffffff').val()
                + "&mode_update=" + $('#mode_update').val()
                + "&type_update=" + $('#type_update').val()
                + "&sr_no=" + $('#sr_no').val(),
        success: function (data) {
//            alert("success..." + data)
            if (data == "success") {
                swal({
                    title: "Successfully!",
                    text: "Record Updated successfully!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10"
                }).then(function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/Parameters/Restrict_Clipboard.jsp";
                })
            } else {

                swal({
                    title: "Unsuccessfull!",
                    text: "Record not updated!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10"
                }).then(function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/Parameters/Restrict_Clipboard.jsp";
                })
            }
            $('#pcnameUpdate').val("")
            $('#ipaddressupdate').val("")
            $('#groupUpdate').val("")
            $('#branchUpdate').val("")
            $('#mode_access_update').val("")
            $('#funct_update').val("")
            $('#folder_path_update').val("")


        }
    })
}