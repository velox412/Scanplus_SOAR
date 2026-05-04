/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Branch Details------------------------




var callToolTip15 = function(fieldName, status) {



    if (fieldName == "branch_name") {

        var errorMessage = "<span>Please Select Branch Name<span>";
    } else if (fieldName == "device") {

        var errorMessage = "<span>Please Select Device Type<span>";
    } else if (fieldName == "desktop") {

        var errorMessage = "<span>Please Select Desktop Type<span>";
    }
    else if (fieldName == "critical") {

        var errorMessage = "<span>Please Select Critical Type<span>";
    }
    else if (fieldName == "sms") {

        var errorMessage = "<span>Please Select Sms Type<span>";
    }
    else if (fieldName == "downer") {

        var errorMessage = "<span>Please Select Device Owner<span>";
    }
    else if (fieldName == "mail1") {

        var errorMessage = "<span>Please Select Email Type<span>";
    }
    else if (fieldName == "contact1") {

        var errorMessage = "<span>Please Select Contact Type<span>";
    } else if (fieldName == "time1") {

        var errorMessage = "<span>Please Set Time <span>";
    }
    else if (fieldName == "escalator1") {

        var errorMessage = "<span>Please Select Escalator1 <span>";
    }
//    else if(fieldName == "escalator2"){
//
//        var errorMessage = "<span>Please Select Escalator2 <span>";
//    }
//    
    else if (fieldName == "mail2") {

        var errorMessage = "<span>Please Select Email <span>";
    }
    else if (fieldName == "contact2") {

        var errorMessage = "<span>Please Select Contact <span>";
    }
    else if (fieldName == "time2") {

        var errorMessage = "<span>Please Set Time <span>";
    }
//    else if(fieldName == "time3"){
//
//        var errorMessage = "<span>Please Set Time <span>";
//    }
    else if (fieldName == "select1") {

        var errorMessage = "<span>Please Select Time Extension<span>";
    }
    else if (fieldName == "select2") {

        var errorMessage = "<span>Please Select Time Extension<span>";
    }

//    else if(fieldName == "select3"){
//
//        var errorMessage = "<span>Please Select Time Extension<span>";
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

//focus out
$('#branch_name').on('focusout', function() {

    var usertype = $('#branch_name').val();
    alert(usertype)
    if (usertype.trim() == "") {
        callToolTip15('branch_name', 'show');
    }
    else {
        callToolTip15('branch_name', 'hide');
    }
});
$('#device').on('focusout', function() {

    var usertype = $('#device').val();

    if (usertype.trim() == "") {
        callToolTip15('device', 'show');
    } else {
        callToolTip15('device', 'hide');
    }
});
$('#desktop').on('focusout', function() {

    var usertype = $('#desktop').val();

    if (usertype.trim() == "") {
        callToolTip15('desktop', 'show');
    } else {
        callToolTip15('desktop', 'hide');
    }
});
$('#critical').on('focusout', function() {

    var usertype = $('#critical').val();

    if (usertype.trim() == "") {
        callToolTip15('critical', 'show');
    } else {
        callToolTip15('critical', 'hide');
    }
});
$('#sms').on('focusout', function() {

    var usertype = $('#sms').val();

    if (usertype.trim() == "") {
        callToolTip15('sms', 'show');
    } else {
        callToolTip15('sms', 'hide');
    }
});
$('#downer').on('focusout', function() {

    var usertype = $('#downer').val();

    if (usertype.trim() == "") {
        callToolTip15('downer', 'show');
    } else {
        callToolTip15('downer', 'hide');
    }
});
$('#mail1').on('focusout', function() {

    var usertype = $('#mail1').val();

    if (usertype.trim() == "") {
        callToolTip15('mail1', 'show');
    } else {
        callToolTip15('mail1', 'hide');
    }
});
$('#contact1').on('focusout', function() {

    var usertype = $('#contact1').val();

    if (usertype.trim() == "") {
        callToolTip15('contact1', 'show');
    } else {
        callToolTip15('contact1', 'hide');
    }
});
$('#time1').on('focusout', function() {

    var usertype = $('#time1').val();

    if (usertype.trim() == "") {
        callToolTip15('time1', 'show');
    } else {
        callToolTip15('time1', 'hide');
    }
});
$('#escalator1').on('focusout', function() {

    var usertype = $('#escalator1').val();

    if (usertype.trim() == "") {
        callToolTip15('escalator1', 'show');
    } else {
        callToolTip15('escalator1', 'hide');
    }
});


//$('#escalator2').on('focusout', function() {
//
//    var usertype = $('#escalator2').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('escalator2','show');
//    }else{
//        callToolTip15('escalator2','hide');
//    }
//});
$('#mail2').on('focusout', function() {

    var usertype = $('#mail2').val();

    if (usertype.trim() == "") {
        callToolTip15('mail2', 'show');
    } else {
        callToolTip15('mail2', 'hide');
    }
});
$('#contact2').on('focusout', function() {

    var usertype = $('#contact2').val();

    if (usertype.trim() == "") {
        callToolTip15('contact2', 'show');
    } else {
        callToolTip15('contact2', 'hide');
    }
});
$('#time2').on('focusout', function() {

    var usertype = $('#time2').val();

    if (usertype.trim() == "") {
        callToolTip15('time2', 'show');
    } else {
        callToolTip15('time2', 'hide');
    }
});

//$('#time3').on('focusout', function() {
//
//    var usertype = $('#time3').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('time3','show');
//    }else{
//        callToolTip15('time3','hide');
//    }
//});


$('#desktop').on('focusout', function() {

    var usertype = $('#desktop').val();

    if (usertype.trim() == "") {
        callToolTip15('desktop', 'show');
    } else {
        callToolTip15('desktop', 'hide');
    }
});
$('#select1').on('focusout', function() {

    var usertype = $('#select1').val();

    if (usertype.trim() == "") {
        callToolTip15('select1', 'show');
    } else {
        callToolTip15('select1', 'hide');
    }
});
$('#select2').on('focusout', function() {

    var usertype = $('#select2').val();

    if (usertype.trim() == "") {
        callToolTip15('select2', 'show');
    } else {
        callToolTip15('select2', 'hide');
    }
});
//$('#select3').on('focusout', function() {
//
//    var usertype = $('#select3').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('select3','show');
//    }else{
//        callToolTip15('select3','hide');
//    }
//});








$('#branch_name').on('focus', function() {
    callToolTip15('branch_name', 'destroy');
});
$('#device').on('focus', function() {
    callToolTip15('device', 'destroy');
});
$('#critical').on('focus', function() {
    callToolTip15('critical', 'destroy');
});
$('#sms').on('focus', function() {
    callToolTip15('sms', 'destroy');
});
$('#downer').on('focus', function() {
    callToolTip15('downer', 'destroy');
});
$('#mail1').on('focus', function() {
    callToolTip15('mail1', 'destroy');
});
$('#contact1').on('focus', function() {
    callToolTip15('contact1', 'destroy');
});
$('#time1').on('focus', function() {
    callToolTip15('time1', 'destroy');
});
$('#escalator1').on('focus', function() {
    callToolTip15('escalator1', 'destroy');
});

//$('#escalator2').on('focus', function() {
//    callToolTip15('escalator2', 'destroy');
//});
$('#mail2').on('focus', function() {
    callToolTip15('mail2', 'destroy');
});
$('#contact2').on('focus', function() {
    callToolTip15('contact2', 'destroy');
});
$('#time2').on('focus', function() {
    callToolTip15('time2', 'destroy');
});
//$('#time3').on('focus', function() {
//    callToolTip15('time3', 'destroy');
//});
$('#desktop').on('focus', function() {
    callToolTip15('desktop', 'destroy');
});
$('#select1').on('focus', function() {
    callToolTip15('select1', 'destroy');
});
$('#select2').on('focus', function() {
    callToolTip15('select2', 'destroy');
});
//$('#select3').on('focus', function() {
//    callToolTip15('select3', 'destroy');
//});



$(function() {


    // $("#dataTable1").DataTable();

    var serviceUrl = "ownerDetails";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'

            })
            .done(
                    function(data) {
                        // alert(data)
                        // console.log("SHITAL="+data);
                        $("#dataTableOwner").DataTable({
                            lengthChange: !1,
                            "processing": false,
                            // "dom": 'rt',
                            "pageLength": 5,
                            destroy: "true",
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
                                    title: "Device Type"
                                }
                                ,
                                {
                                    title: "Critcality"
                                }
                                ,
                                {
                                    title: "Device Owner"
                                }
                                ,
                                {
                                    title: "Email ID"
                                }

                                ,
                                {
                                    title: "Contact No"
                                },
                                {
                                    title: "Time"
                                }
                                ,
                                {
                                    title: "Escalator-1"
                                }
                                ,
                                {
                                    title: "Escalator-1 Email"
                                }
                                ,
                                {
                                    title: "Escalator-1 Contact"
                                }
                                ,
                                {
                                    title: "Escalator-1 Time"
                                }
                                ,
                                {
                                    title: "Escalator-2"
                                }
                                ,
                                {
                                    title: "Escalator-2 Email"
                                }
                                ,
                                {
                                    title: "Escalator-2 Contact"
                                }
                                ,
                                {
                                    title: "Escalator-2 Time"
                                },
                                {
                                    title: "SMS"
                                },
                                {
                                    title: "Desktop Type"
                                }



                            ],
                            "oLanguage": {// the caption next to the search box
                                "sSearch": "Search:"
                            },
                            buttons: ["copy", "excel", "pdf", "colvis"]
                        });

                        //                    a.buttons().container().appendTo(
                        //                        "#datatable-buttons_wrapper .col-md-6:eq(0)")



                    });

});


function editOwnerEscaltionMatrix(id) {
    callToolTip15('branch_name', 'destroy');

    callToolTip15('device', 'destroy');

    callToolTip15('critical', 'destroy');

    callToolTip15('sms', 'destroy');

    callToolTip15('downer', 'destroy');

    callToolTip15('mail1', 'destroy');

    callToolTip15('contact1', 'destroy');

    callToolTip15('time1', 'destroy');

    callToolTip15('escalator1', 'destroy');

//    callToolTip15('escalator2', 'destroy');

    callToolTip15('mail2', 'destroy');

    callToolTip15('contact2', 'destroy');

    callToolTip15('time2', 'destroy');

//    callToolTip15('time3', 'destroy');

    callToolTip15('desktop', 'destroy');

    callToolTip15('select1', 'destroy');

    callToolTip15('select2', 'destroy');

//    callToolTip15('select3', 'destroy');



    $.ajax({
        type: 'POST',
        url: 'editOwnerDetails',
        data: 'id=' + id
    }).done(function(data) {



        if (data == null) {

            $('#error').val("Data is not found");

        } else {
            var userData = data.split(",");
            var val1 = "";
            var val2 = "";

            $('#branch_nameupdate').val(userData[0]);

            $('#downerupdate').val(userData[1]);
            $('#escalator1update').val(userData[2]);
            $('#escalator2update').val(userData[3]);
            $('#mail1update').val(userData[4]);
            $('#mail2update').val(userData[5]);
            $('#mail3update').val(userData[6]);
            $('#contact1update').val(userData[7]);
            $('#contact2update').val(userData[8]);
            $('#contact3update').val(userData[9]);

            $('#time1update').val(userData[10]);
            $('#time2update').val(userData[11]);
            $('#time3update').val(userData[12]);
            $('#deviceupdate').val(userData[13]);
            $('#criticalupdate').val(userData[14]);
            $('#smsupdate').val(userData[15]);
            $('#desktoptypeupdate').val(userData[16]);

            $('#sr_no').val(id);



        }
    });

}

function deleteOwnerEscaltionMatrix(srno) {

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

        var serviceUrl = "deleteOwnerDetails";

        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'srno=' + srno

        }).done(function(data) {

            if (data == "success") {
                swal("Deleted!", "Your file has been deleted.", "success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

                window.location.href = base_url + "/admin/OwnerEscalationMatrix.jsp";

                //window.location.href ="http://localhost:8087/SecureITDesktopWar/admin/OwnerEscalationMatrix.jsp";

            }
        });
    })

}



function updateOwnerEscalateSave() {





    $.ajax({
        type: 'POST',
        url: 'updateOwnerEscalate1',
        data: "branchname=" + $('#branch_nameupdate').val()
                + "&devicetype=" + $('#deviceupdate').val()
                + "&criticality=" + $('#criticalupdate').val()
                + "&desktoptype=" + $('#desktoptypeupdate').val()
                + "&sendsms=" + $('#smsupdate').val()
                + "&deviceowner=" + $('#downerupdate').val()
                + "&escalator1=" + $('#escalator1update').val()
                + "&escalator2=" + $('#escalator2update').val()
                + "&mail1=" + $('#mail1update').val()
                + "&mail2=" + $('#mail2update').val()
                + "&mail3=" + $('#mail3update').val()
                + "&contact1=" + $('#contact1update').val()
                + "&contact2=" + $('#contact2update').val()
                + "&contact3=" + $('#contact3update').val()
                + "&time1=" + $('#time1update').val()
                + "&time2=" + $('#time2update').val()
                + "&time3=" + $('#time3update').val()
                + "&select1=" + $('#select1_update').val()
                + "&select2=" + $('#select2_update').val()
                + "&select3=" + $('#select3_update').val()
                + "&id=" + $('#sr_no').val(),
        success: function(data) {

            if (data == "success") {
                swal({
                    title: "Successfully!",
                    text: "Record Updated Successfully!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10"
                })
            } else {

                swal({
                    title: "Unsuccessfull!",
                    text: "Record Not Updated!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10"
                })
            }
            $('#branch_nameupdate').val("")
            $('#deviceupdate').val("")
            $('#criticalupdate').val("")
            $('#desktoptypeupdate').val("")
            $('#smsupdate').val("")
            $('#downerupdate').val("")
            $('#escalator1update').val("")
            $('#escalator2update').val("")
            $('#mail1update').val("")
            $('#mail2update').val("")
            $('#mail3update').val("")
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href = base_url + "/admin/OwnerEscalationMatrix.jsp";
        }
    })
}



var callToolTip2 = function(fieldName, status) {



    if (fieldName == "criticalupdate") {

        var errorMessage = "<span>Please Select Criticality<span>";
    }

    else if (fieldName == "desktoptypeupdate") {

        var errorMessage = "<span>Please Select Desktop Type<span>";
    }


    else if (fieldName == "smsupdate") {

        var errorMessage = "<span>Please Select Sms Type<span>";
    }


    else if (fieldName == "time1update") {

        var errorMessage = "<span>Please Set Time<span>";
    }


    else if (fieldName == "time2update") {

        var errorMessage = "<span>Please Set Time<span>";
    }


//    else if(fieldName == "time3update"){
//
//        var errorMessage = "<span>Please Set Time<span>";
//    }

    else if (fieldName == "select1_update") {

        var errorMessage = "<span>Please Select Extension<span>";
    }


    else if (fieldName == "select2_update") {

        var errorMessage = "<span>Please Select Extension<span>";
    }


//    else if(fieldName == "select3_update"){
//
//        var errorMessage = "<span>Please Select Extension<span>";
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




$('#criticalupdate').on('focusout', function() {

    var usertype = $('#criticalupdate').val();

    if (usertype.trim() == "") {
        callToolTip2('criticalupdate', 'show');
    } else {
        callToolTip2('criticalupdate', 'hide');
    }
});

$('#desktoptypeupdate').on('focusout', function() {

    var usertype = $('#desktoptypeupdate').val();

    if (usertype.trim() == "") {
        callToolTip2('desktoptypeupdate', 'show');
    } else {
        callToolTip2('desktoptypeupdate', 'hide');
    }
});

$('#smsupdate').on('focusout', function() {

    var usertype = $('#smsupdate').val();

    if (usertype.trim() == "") {
        callToolTip2('smsupdate', 'show');
    } else {
        callToolTip2('smsupdate', 'hide');
    }
});


$('#time1update').on('focusout', function() {

    var usertype = $('#time1update').val();

    if (usertype.trim() == "") {
        callToolTip2('time1update', 'show');
    } else {
        callToolTip2('time1update', 'hide');
    }
});

$('#time2update').on('focusout', function() {

    var usertype = $('#time2update').val();

    if (usertype.trim() == "") {
        callToolTip2('time2update', 'show');
    } else {
        callToolTip2('time2update', 'hide');
    }
});


//$('#time3update').on('focusout', function() {
//
//    var usertype = $('#time3update').val();
//
//    if (usertype.trim() == "") {
//        callToolTip2('time3update','show');
//    }else{
//        callToolTip2('time3update','hide');
//    }
//});



$('#select1_update').on('focusout', function() {

    var usertype = $('#select1_update').val();

    if (usertype.trim() == "") {
        callToolTip2('select1_update', 'show');
    } else {
        callToolTip2('select1_update', 'hide');
    }
});

$('#select2_update').on('focusout', function() {

    var usertype = $('#select2_update').val();

    if (usertype.trim() == "") {
        callToolTip2('select2_update', 'show');
    } else {
        callToolTip2('select2_update', 'hide');
    }
});

//$('#select3_update').on('focusout', function() {
//
//    var usertype = $('#select3_update').val();
//
//    if (usertype.trim() == "") {
//        callToolTip2('select3_update','show');
//    }else{
//        callToolTip2('select3_update','hide');
//    }
//});


var updatedeviceCheck = function() {

    indexError = 0;



    if ($('#criticalupdate').val().trim() === '') {
        callToolTip2('criticalupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#desktoptypeupdate').val().trim() === '') {
        callToolTip2('desktoptypeupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#smsupdate').val().trim() === '') {
        callToolTip2('smsupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#time1update').val().trim() === '') {
        callToolTip2('time1update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#time2update').val().trim() === '') {
        callToolTip2('time2update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


//    if ($('#time3update').val().trim() === '') {
//        callToolTip2('time3update', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//   
    if ($('#select1_update').val().trim() === '') {
        callToolTip2('select1_update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#select2_update').val().trim() === '') {
        callToolTip2('select2_update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
//   if ($('#select3_update').val().trim() === '') {
//        callToolTip2('select2_update', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//   

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}






$("#Update_OwnerEscalate_Btn").click(function() {
//      if(updatedeviceCheck())
//          {
//    updateOwnerEscalateSave();
//          }
    if (!updatedeviceCheck())
    {
        event.preventDefault();

    } else if (updatedeviceCheck())
    {
        updateOwnerEscalateSave();
    }
}).show();


var addOwnerSave = function() {

    var serviceUrl = "addOwnerEscalation";

    // alert(serviceUrl)
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "branch_name=" + $('#branch_name').val()
                + "&device=" + $('#device').val()
                + "&critical=" + $('#critical').val()
                + "&sms=" + $('#sms').val()
                + "&desktop=" + $('#desktop').val()
                + "&downer=" + $('#downer').val()
                + "&mail1=" + $('#mail1').val()
                + "&contact1=" + $('#contact1').val()
                + "&time1=" + $('#time1').val()
                + "&escalator1=" + $('#escalator1').val()
                + "&mail2=" + $('#mail2').val()
                + "&contact2=" + $('#contact2').val()
                + "&time2=" + $('#time2').val()
                + "&escalator2=" + $('#escalator2').val()
                + "&mail3=" + $('#mail3').val()
                + "&contact3=" + $('#contact3').val()
                + "&time3=" + $('#time3').val()
                + "&select1=" + $('#select1').val()
                + "&select2=" + $('#select2').val()
                + "&select3=" + $('#select3').val()
    }).done(function(data) {
        if (data == "success") {
            swal({
                title: "Successfull!",
                text: "Record Inserted!",
                type: "success",
                width: 300,
                height: 250,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/OwnerEscalationMatrix.jsp";
                }
            })
        }
        else if (data == "exist") {

            swal({
                title: "Duplicate!",
                text: "Data Already Exits !",
                type: "warning",
                width: 300,
                height: 250,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/OwnerEscalationMatrix.jsp";
                }
            })
        }

        else if (data == "update") {

            swal({
                title: "Updated!",
                text: "Record Updated !",
                type: "warning",
                width: 300,
                height: 250,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/OwnerEscalationMatrix.jsp";
                }
            })
        }
        else {
            swal({
                title: "Unsuccessfull!",
                text: "Record not updated!",
                type: "error",
                width: 300,
                height: 250,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/OwnerEscalationMatrix.jsp";
                }
            })
        }

    });


}


var adddeviceCheck = function() {

    indexError = 0;


    var branchchks = document.getElementsByName('branch_name');
    if (branchchks.length < 0)
    {


        callToolTip15('branch_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#device').val().trim() === '') {
        callToolTip15('device', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }







    var deskchs = document.getElementsByName('desktop');
    if (deskchs.length < 0)
    {


        callToolTip15('desktop', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }



    if ($('#critical').val().trim() === '') {
        callToolTip15('critical', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#sms').val().trim() === '') {
        callToolTip15('sms', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }



    if ($('#downer').val().trim() === '') {
        callToolTip15('downer', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#mail1').val().trim() === '') {
        callToolTip15('mail1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#time1').val().trim() === '') {
        callToolTip15('time1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#escalator1').val().trim() === '') {
        callToolTip15('escalator1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

//    if ($('#escalator2').val().trim() === '') {
//        callToolTip15('escalator2', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//    
    if ($('#mail2').val().trim() === '') {
        callToolTip15('mail2', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#contact2').val().trim() === '') {
        callToolTip15('contact2', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#time2').val().trim() === '') {
        callToolTip15('time2', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#select1').val().trim() === '') {
        callToolTip15('select1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#select2').val().trim() === '') {
        callToolTip15('select2', 'show');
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






$("#submit_popup-btn").click(function() {
//    if(adddeviceCheck())
//    {
//        addOwnerSave();
//    }

    if (!adddeviceCheck())
    {
        alert("Prevent");
        event.preventDefault();

    } else if (adddeviceCheck())
    {
        alert("submit");
        addOwnerSave();
    }

}).show();


$("#resetbtn").click(function() {


    callToolTip15('branch_name', 'destroy');

    callToolTip15('device', 'destroy');

    callToolTip15('critical', 'destroy');

    callToolTip15('sms', 'destroy');

    callToolTip15('downer', 'destroy');

    callToolTip15('mail1', 'destroy');

    callToolTip15('contact1', 'destroy');

    callToolTip15('time1', 'destroy');

    callToolTip15('escalator1', 'destroy');

    callToolTip15('escalator2', 'destroy');

    callToolTip15('mail2', 'destroy');

    callToolTip15('contact2', 'destroy');

    callToolTip15('time2', 'destroy');

    callToolTip15('time3', 'destroy');

    callToolTip15('desktop', 'destroy');

    callToolTip15('select1', 'destroy');

    callToolTip15('select2', 'destroy');

    callToolTip15('select3', 'destroy');





}).show();


