$(document).ready(function() {
    listing();
});
function listing() {

    $("#dataTable1").DataTable();

    var serviceUrl = "setParameterDetails";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'

            })
            .done(
                    function(data) {

                        //   alert(data);
                        var a = $("#dataTable1").DataTable({
                            lengthChange: !1,
                            "processing": true,
                            // "dom": 'rt',
                            "pageLength": 10,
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
                                    title: "PC Name"
                                },
                                {
                                    title: "IP Address"
                                },
                                {
                                    title: "Parameter Type"
                                },
                                {
                                    title: "Percentage"
                                },
                                {
                                    title: "Branch Name"
                                },
                                {
                                    title: "Group Name"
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


var callToolTip1 = function(fieldName, status) {
    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    } else if (fieldName == "group_name") {
        var errorMessage = "<span>Please Select Group Name<span>";
    } else if (fieldName == "pcname") {
        var errorMessage = "<span>Please Select Computer name<span>";
    }
    else if (fieldName == "drive") {
        var errorMessage = "<span>Please Enter Drive(%)<span>";
    }

    else if (fieldName == "cpu") {
        var errorMessage = "<span>Please Enter CPU(%)<span>";
    }

    else if (fieldName == "ram") {
        var errorMessage = "<span>Please Enter RAM(%)<span>";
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
//focus out
$('#bname').on('focusout', function() {
    var usertype = $('#bname').val();

    if (usertype.trim() == "") {
        callToolTip1('bname', 'show');
    }
    else {
        callToolTip1('bname', 'hide');
    }
});
$('#group_name').on('focusout', function() {
    var usertype = $('#group_name').val();

    if (usertype.trim() == "") {
        callToolTip1('group_name', 'show');
    }
    else {
        callToolTip1('group_name', 'hide');
    }
});
$('#pcname').on('focusout', function() {
    var usertype = $('#pcname').val();

    if (usertype.trim() == "") {
        callToolTip1('pcname', 'show');
    }
    else {
        callToolTip1('pcname', 'hide');
    }
});

$('#drive').on('focusout', function() {
    var usertype = $('#drive').val();

    if (usertype.trim() == "") {
        callToolTip1('drive', 'show');
    }
    else {
        callToolTip1('drive', 'hide');
    }
});

$('#cpu').on('focusout', function() {
    var usertype = $('#cpu').val();

    if (usertype.trim() == "") {
        callToolTip1('cpu', 'show');
    }
    else {
        callToolTip1('cpu', 'hide');
    }
});


$('#ram').on('focusout', function() {
    var usertype = $('#ram').val();

    if (usertype.trim() == "") {
        callToolTip1('ram', 'show');
    }
    else {
        callToolTip1('ram', 'hide');
    }
});


$('#bname').on('focus', function() {
    callToolTip1('bname', 'destroy');
});
$('#pcname').on('focus', function() {
    callToolTip1('pcname', 'destroy');
});
$('#group_name').on('focus', function() {
    callToolTip1('group_name', 'destroy');
});

$('#pcname').on('focus', function() {
    callToolTip1('pcname', 'destroy');
});
$('#drive').on('focus', function() {
    callToolTip1('drive', 'destroy');
});

$('#cpu').on('focus', function() {
    callToolTip1('cpu', 'destroy');
});
$('#ram').on('focus', function() {
    callToolTip1('ram', 'destroy');
});

var addHealthCheck = function() {

    indexError = 0;

    var radios = document.getElementsByName("branch");




    if (radios[0].checked == true)
    {

        if ($('#bname').val().trim() === '') {
            //      alert("in check function in if");
            callToolTip1('bname', 'show');
            if (indexError == 0) {

            }
            indexError = indexError + 1;
        }
    }
    else
    {



        if ($('#group_name').val().trim() === '') {
            //      alert("in check function in if");
            callToolTip1('group_name', 'show');
            if (indexError == 0) {

            }
            indexError = indexError + 1;
        }

    }


    var branchchks = document.getElementsByName('pcname');

    if (branchchks.length < 0)
    {


        callToolTip1('pcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }



    if ($('#drive').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('drive', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if ($('#cpu').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('cpu', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if ($('#ram').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('ram', 'show');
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
var addParameterSave = function() {
    $('#spinner1').show();
    var serviceUrl = "addHelpParameter2";
//    alert("Hi jashan")
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data: "pcname=" + $('#pcname').val()
                + "&group_name=" + $('#group_name').val()
                + "&bname=" + $('#bname').val()
                + "&drive=" + $('#drive').val()
                + "&cpu=" + $('#cpu').val()
                + "&ram=" + $('#ram').val(),
        success: function(data) {
            $('#spinner1').hide();
            listing();
//            alert(data)
            $('#external_usb').modal({
                show: true
            });
            var table = $("#external_usb_param").DataTable({
                'data': data,
                'paging': true,
                'destroy': true,
                'lenghchange': false,
            });
            
            callToolTip1('bname', 'destroy');
            callToolTip1('group_name', 'destroy');
            callToolTip1('pcname', 'destroy');
            callToolTip1('drive', 'destroy');
            callToolTip1('cpu', 'destroy');
            callToolTip1('ram', 'destroy');
            callToolTip231('bname', 'destroy');
            callToolTip231('computer', 'destroy');
            callToolTip231('drive', 'destroy');
            callToolTip231('cpu', 'destroy');
            callToolTip231('ram', 'destroy');
            callToolTip231('drive121', 'destroy');
            callToolTip231('cpu121', 'destroy');
            callToolTip231('ram121', 'destroy');
            $('#bname').val("");
            $('#drive').val("");
            $('#cpu').val("");
            $('#ram').val("");

            $("#pcname option:selected").prop("selected", false);
            $("#pcname").multiselect('refresh');

            $("#branch_wise").show("slow", function() {
            });
            brach_name();
            $("#group_wise").hide("fast", function() {
            });

        }
    })
}


//





function deleteData_Health(srno) {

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
//        alert(srno);
        var serviceUrl = "deleteHealthParameter";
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
                         window.location.href =base_url+"/admin/Parameters/HealthParameter2.jsp";
                    }
                })
                

            }
        });
    })
}



function updateHealth(id) {
    var str1 = "RAM";
    var str2 = "CPU";
    var str3 = "Drives";
    $.ajax({
        type: 'POST',
        url: 'updateHealthGetRow',
        data: 'id=' + id
    }).done(function(data) {

        if (data == null) {

            $('#error').val("Data is not fount");

        } else {
            var userData = data;
            // alert(userData)
            userData = data.split("`");
            $('#pcnameUpdate').val(userData[0]);
            $('#ipaddressupdate').val(userData[1]);
            $('#branchUpdate').val(userData[2]);
            $('#groupUpdate').val(userData[3]);
            if (userData[4] == str1)
            {
                $('#ram_update').val(userData[5]);
                $('#cpu_update').val("");
                $('#drive_update').val("");
                $("#ram_qwerty").show("fast", function() {
                    //  alert("Hiiiiii")
                });
                $("#cpu_qwerty").hide("fast", function() {
                    //  alert("Hiiiiii")
                });
                $("#drive_qwerty").hide("fast", function() {
                    // alert("Hiiiiii")
                });


            }
            else if (userData[4] == str2)
            {
                $('#cpu_update').val(userData[5]);
                $('#drive_update').val("");
                $('#ram_update').val("");
                $("#cpu_qwerty").show("fast", function() {
                    //  alert("Hiiiiii")
                });
                $("#drive_qwerty").hide("fast", function() {
                    // alert("Hiiiiii")
                });
                $("#ram_qwerty").hide("fast", function() {
                    // alert("Hiiiiii")
                });
            }
            else if (userData[4] == str3)
            {
                $('#drive_update').val(userData[5]);
                $('#cpu_update').val("");
                $('#ram_update').val("");
                $("#drive_qwerty").show("fast", function() {
                    //  alert("Hiiiiii")
                });
                $("#ram_qwerty").hide("fast", function() {
                    //alert("Hiiiiii")
                });
                $("#cpu_qwerty").hide("fast", function() {
                    //alert("Hiiiiii")
                });
            }

            //alert(userData[6])

            $('#sr_no_up').val(userData[6]);
            $('#stat').val(userData[4]);

            $("#modelHealthParameter").modal("show");
        }
        // }

    });

}

function updateHealthParameterSave() {

    //alert( "&sr_no_up=" + $('#sr_no_up').val())
    $("#spinner121").show();
    $.ajax({
        type: 'POST',
        url: 'afterUpdateHealthParameter',
        data: "pcnameUpdate=" + $('#pcnameUpdate').val()
                + "&ipaddressupdate=" + $('#ipaddressupdate').val()
                + "&branchUpdate=" + $('#branchUpdate').val()
                + "&groupUpdate=" + $('#groupUpdate').val()
                + "&drive_update=" + $('#drive_update').val()
                + "&cpu_update=" + $('#cpu_update').val()
                + "&ram_update=" + $('#ram_update').val()
                + "&stat=" + $('#stat').val()
                + "&sr_no_up=" + $('#sr_no_up').val(),
        success: function(data) {
            $("#spinner121").hide();
            if (data == "success") {
                swal({
                    title: "Successfully!",
                    text: "Record Updated successfully!",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/Parameters/HealthParameter2.jsp";
                    }
                })
            } else {

                swal({
                    title: "Unsuccessfull!",
                    text: "Record not updated!",
                    type: "info",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/Parameters/HealthParameter2.jsp";
                    }
                })
            }
            $('#pcnameUpdate').val("")
            $('#ipaddressupdate').val("")
            $('#groupUpdate').val("")
            $('#branchUpdate').val("")
            $('#drive_update').val("")
            $('#cpu_update').val("")
            $('#ram_update').val("")
            

        }
    })
}




var callToolTip2 = function(fieldName, status) {

    if (fieldName == "drive_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Drive(%)<span>";
    }
    else if (fieldName == "drive_qwerty") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter valid Drive(%)<span>";
    }

    else if (fieldName == "cpu_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter CPU(%)<span>";
    }
    else if (fieldName == "cpu_qwerty") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter valid CPU(%)<span>";
    }

    else if (fieldName == "ram_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter RAM(%)<span>";
    }

    else if (fieldName == "ram_qwerty") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter valid RAM(%)<span>";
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
//focus out


$('#drive_update').on('focusout', function() {
    var usertype = $('#drive_update').val();

    if (usertype.trim() == "") {
        callToolTip2('drive_qwerty', 'hide');
        callToolTip2('drive_update', 'show');
    }
    else if (eval(usertype.trim())>100) {
        callToolTip2('drive_update', 'hide');
        callToolTip2('drive_qwerty', 'show');
    }
    else {
        callToolTip2('drive_update', 'hide');
        callToolTip2('drive_qwerty', 'hide');
    }
});

$('#cpu_update').on('focusout', function() {
    var usertype = $('#cpu_update').val();

    if (usertype.trim() == "") {
        callToolTip2('cpu_qwerty', 'hide');
        callToolTip2('cpu_update', 'show');
    }
    else if (eval(usertype.trim())>100) {
        callToolTip2('cpu_update', 'hide');
        callToolTip2('cpu_qwerty', 'show');
    }
    else {
        callToolTip2('cpu_update', 'hide');
        callToolTip2('cpu_qwerty', 'hide');
    }
});


$('#ram_update').on('focusout', function() {
    var usertype = $('#ram_update').val();

    if (usertype.trim() == "") {
        callToolTip2('ram_qwerty', 'hide');
        callToolTip2('ram_update', 'show');
    }
    else if (eval(usertype.trim())>100) {
        callToolTip2('ram_update', 'hide');
        callToolTip2('ram_qwerty', 'show');
    }
    else {
        callToolTip2('ram_update', 'hide');
        callToolTip2('ram_qwerty', 'hide');
    }
});
//focus


$('#drive_update').on('focus', function() {    
    callToolTip2('drive_update', 'hide');
    callToolTip2('drive_qwerty', 'hide');
    
});

$('#cpu_update').on('focus', function() {
   
    callToolTip2('cpu_update', 'hide');
    callToolTip2('cpu_qwerty', 'hide');
    
});


$('#ram_update').on('focus', function() {
   
    callToolTip2('ram_update', 'hide');
    callToolTip2('ram_qwerty', 'hide');
    
});





var updateParamCheck = function() {

    var stat=$('#stat').val();
    indexError = 0;
//    alert(stat);
    if(stat == "Drives") {
//        alert("Drives121");
       if (eval($('#drive_update').val().trim())> 100) {
            callToolTip2('drive_update', 'hide');
            callToolTip2('drive_qwerty', 'show');
            indexError = indexError + 1;
//            alert("Drives if");
        } else if ($('#drive_update').val().trim() == '') {
            callToolTip2('drive_qwerty', 'hide');
            callToolTip2('drive_update', 'show');
            indexError = indexError + 1;
//            alert("Drives else if");
        }
    }
    
    else if(stat == "CPU") {
//        alert("CPU121");
        if (eval($('#cpu_update').val().trim())> 100) {
            callToolTip2('cpu_update', 'hide');
            callToolTip2('cpu_qwerty', 'show');
            indexError = indexError + 1;
//            alert("CPU if");
        } else if ($('#cpu_update').val().trim() == '') {
            callToolTip2('cpu_qwerty', 'hide');
            callToolTip2('cpu_update', 'show');
            indexError = indexError + 1;
//            alert("CPU else if");
        }
    }
    
    else if(stat == "RAM") {
//        alert("RAM121");
        if (eval($('#ram_update').val().trim())> 100) {
            
            callToolTip2('ram_update', 'hide');       
            callToolTip2('ram_qwerty', 'show');       
            indexError = indexError + 1;
//            alert("RAM if");
        } else if ($('#ram_update').val().trim() == '') {

            callToolTip2('ram_qwerty', 'hide');       
            callToolTip2('ram_update', 'show');       
            indexError = indexError + 1;
//            alert("RAM else if");
        }
    }
    
    if (indexError > 0) {
        return false;

    } else {
        return true;
    }


}









$("#update_HealthParameter_btn").click(function() {

    if (!updateParamCheck()) {
        event.preventDefault();
    } else {
        updateHealthParameterSave();
    }

}).show();



//$("#submit-btn").click(function() {
////    // alert("on submit");
////
////
////    if (!addHealthCheck())
////    {
//////        event.preventDefault();
////    } else 
////    {
////
//        addParameterSave();
////    }
//}).show();

//--------------------onsubmit button------------
$("#submit-btn").click(function() {
    if (!validate()) {
//        alert("Stop")
        event.preventDefault();
    }
    else {
//        alert("Start")
        addParameterSave();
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
    if ($('#ram').val().trim() === '') {

        callToolTip231('ram121', 'hide');        
        callToolTip231('ram', 'show');        
        indexError = indexError + 1;
    }
    if (eval($('#ram').val().trim())>100) {

        callToolTip231('ram', 'hide');        
        callToolTip231('ram121', 'show');        
        indexError = indexError + 1;
    }
    if ($('#cpu').val().trim() === '') {

        callToolTip231('cpu121', 'hide');        
        callToolTip231('cpu', 'show');        
        indexError = indexError + 1;
    }
    if (eval($('#cpu').val().trim())>100) {

        callToolTip231('cpu', 'hide');        
        callToolTip231('cpu121', 'show');        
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

$('#cpu').on('focusout', function() {
    var usertype = $('#cpu').val();
    if (usertype.trim() == "") {
        callToolTip231('cpu121', 'hide');
        callToolTip231('cpu', 'show');
    }
    else if (eval(usertype.trim())>100) {
        callToolTip231('cpu', 'hide');
        callToolTip231('cpu121', 'show');
    }
    else {
        callToolTip231('cpu', 'hide');
        callToolTip231('cpu121', 'hide');
    }
});

$('#ram').on('focusout', function() {
    var usertype = $('#ram').val();
    if (usertype.trim() == "") {
        callToolTip231('ram121', 'hide');
        callToolTip231('ram', 'show');
    }
    else if (eval(usertype.trim())>100) {
        callToolTip231('ram', 'hide');
        callToolTip231('ram121', 'show');
    }
    else {
        callToolTip231('ram', 'hide');
        callToolTip231('ram121', 'hide');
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

$('#cpu').on('focus', function() {
    callToolTip231('cpu121', 'destroy');
    callToolTip231('cpu', 'destroy');
});
$('#ram').on('focus', function() {
    callToolTip231('ram121', 'destroy');
    callToolTip231('ram', 'destroy');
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
        var errorMessage = "<span>Please enter Drive(%)<span>";
    }
    if (fieldName == "drive121") {
        var errorMessage = "<span>Please enter valid Drive(%)<span>";
    }
    if (fieldName == "cpu") {
        var errorMessage = "<span>Please enter CPU(%)<span>";
    }
    if (fieldName == "cpu121") {
        var errorMessage = "<span>Please enter valid CPU(%)<span>";
    }
    if (fieldName == "ram") {
        var errorMessage = "<span>Please enter Ram(%)<span>";
    }
    if (fieldName == "ram121") {
        var errorMessage = "<span>Please enter valid Ram(%)<span>";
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

    callToolTip1('bname', 'destroy');
    callToolTip1('group_name', 'destroy');
    callToolTip1('pcname', 'destroy');
    callToolTip1('drive', 'destroy');
    callToolTip1('cpu', 'destroy');
    callToolTip1('ram', 'destroy');
    callToolTip231('bname', 'destroy');
    callToolTip231('computer', 'destroy');
    callToolTip231('drive', 'destroy');
    callToolTip231('cpu', 'destroy');
    callToolTip231('ram', 'destroy');
    callToolTip231('drive121', 'destroy');
    callToolTip231('cpu121', 'destroy');
    callToolTip231('ram121', 'destroy');
    $('#bname').val("");
    $('#drive').val("");
    $('#cpu').val("");
    $('#ram').val("");

    $("#pcname option:selected").prop("selected", false);
    $("#pcname").multiselect('refresh');

    $("#branch_wise").show("slow", function() {
    });
    brach_name();
    $("#group_wise").hide("fast", function() {
    });


}).show();