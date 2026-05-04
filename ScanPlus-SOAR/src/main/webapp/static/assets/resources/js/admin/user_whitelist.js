//function deleteHard(id) {
//    console.log("id:" + id);
//    swal({
//        title: "Are you sure?",
//        text: "You want to delete?",
//        type: "warning",
//        width: 350,
//        height: 200,
//        showCancelButton: !0,
//        confirmButtonClass: "btn btn-success",
//        cancelButtonClass: "btn btn-danger m-l-10",
//        confirmButtonText: "Yes, delete it!"
//    }).then(function() {
//        var serviceUrl = "deleteHardWare";
//        $.ajax({
//            type: 'POST',
//            url: serviceUrl,
//            data: 'id=' + id
//        }).done(function(data) {
//            if (data == "success") {
//                swal({
//                    title: "Delete!",
//                    text: "Record Deleted",
//                    type: "success",
//                    width: 300,
//                    showCancelButton: !0,
//                    confirmButtonClass: "btn btn-danger",
//                    cancelButtonClass: "btn btn-danger m-l-10",
//                    confirmButtonText: "OK",
//                    preConfirm: function() {
//                        var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                        window.location.href = base_url + "/admin/addFHDE.jsp";
//                    }
//                })
//            }
//        });
//    })
//}



//function decryptHard(ipaddress, sourcedrive) {
////    alert("Are You Sure")
//    var ip = ipaddress;
//    var drive = sourcedrive;
//    swal({
//        title: "Are you sure?",
//        text: "You want to Decyrpt?",
//        type: "warning",
//        width: 350,
//        height: 200,
//        showCancelButton: !0,
//        confirmButtonClass: "btn btn-success",
//        cancelButtonClass: "btn btn-danger m-l-10",
//        confirmButtonText: "Yes, decrypt it!"
//    }).then(function() {
//        var serviceUrl = "decryptHardWare";
//        $('#spinner2').show();
//        $.ajax({
//            type: 'POST',
//            url: serviceUrl,
//            data: 'ip=' + ip +
//                    '&drive=' + drive
//
//        }).done(function(data) {
//            $('#spinner2').hide();
//            if (data == "success") {
//                swal({
//                    title: "Decryption!",
//                    text: "Drive Decryption Started",
//                    type: "success",
//                    width: 300,
//                    showCancelButton: !0,
//                    confirmButtonClass: "btn btn-danger",
//                    cancelButtonClass: "btn btn-danger m-l-10",
//                    confirmButtonText: "OK",
//                    preConfirm: function() {
//                        var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                        window.location.href = base_url + "/admin/addFHDE.jsp";
//                    }
//                })
//
//
//
//            }
//
//            if (data == "fail") {
//                swal({
//                    title: "Decryption!",
//                    text: "Drive Decryption Failed",
//                    type: "error",
//                    width: 300,
//                    showCancelButton: !0,
//                    confirmButtonClass: "btn btn-danger",
//                    cancelButtonClass: "btn btn-danger m-l-10",
//                    confirmButtonText: "OK",
//                    preConfirm: function() {
//                        var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                        window.location.href = base_url + "/admin/addFHDE.jsp";
//                    }
//                })
//
//
//
//            }
//
//
//
//
//        });
//    })
//}


//$(function() {
//
//    var serviceUrl = "getDriveEncryptedList";
//    $.ajax(
//            {
//                type: 'POST',
//                url: serviceUrl,
//                dataType: 'json'
//            })
//            .done(
//                    function(data) {
////            alert(data)
//                        $("#dataTable1").DataTable({
//                            lengthChange: !1,
//                            "processing": true,
//                            "pageLength": 10,
//                            destroy: "true",
//                            data: data,
//                            columns: [
//                                {
//                                    title: "Delete",
//                                },
//                                {
//                                    title: "Action"
//                                },
//                                {
//                                    title: "Branch Name"
//                                },
////                {
////                    title: "Computer Name"
////                },
//                                {
//                                    title: "IP Address"
//                                },
//                                {
//                                    title: "Drive"
//                                },
//                            ],
//                            "oLanguage": {
//                                "sSearch": "Search:"
//                            },
//                            buttons: ["copy", "excel", "pdf", "colvis"]
//                        });
//                    });
//});




$(document).ready(function() {
    var getBranch = 'getBranch_Name';

    $.ajax({
        url: getBranch,
        type: 'POST',
        dataType: 'json'

    }).done(function(data) {
        var d = data;
        var length = d.length;
        var html = " <option value=''>--Please Select Branch Name--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("bname").innerHTML = html;

    });
});


function getIPAddress() {
    var getBranch = 'getIPAddress121';
//    alert($('#bname').val());
    $.ajax({
        url: getBranch,
        type: 'POST',        
        data: "bname=" + $('#bname').val()
    }).done(function(data) {
//        alert(data);
        var d = data;
        var data1 = d.split(",");
     
        var html = " <option value=''>--Please Select IP Address--</option>";
        for (var i = 0; i < data1.length-1; i++) {            
            html += '<option value="' + data1[i] + '">' + data1[i] + '</option>';
        }
        document.getElementById("ipAddress").innerHTML = html;
    });
}


//function getDriveList21() {
//    var getBranch = 'getDriveList';
//    $.ajax({
//        url: getBranch,
//        type: 'POST',
//        dataType: 'json',
//        data: "pcname=" + $('#pcname').val()
//    }).done(function(data) {
////        alert("data: "+data)
//        var d = data;
//        var length = d.length;
//        var d1;
//        d1 = d.toString().split(",");
//       //alert("d1: "+d1.length);
//       //alert("length: "+length);
//        var html = " <option value=''>--Select Dive--</option>";
//        if(d1.lenth===1)
//        {
//           for (var i = 0; i <= d1.length; i++) {
//            //alert("D1 value: "+d1[i]);
//            var j = 0;
//            html += '<option value="' + d1[i] + '">' + d1[i]
//                    + '</option>';
//        } 
//        }
//        else
//        {
//         for (var i = 0; i <= d1.length-1; i++) {
//            //alert("D1 value: "+d1[i]);
//            var j = 0;
//            html += '<option value="' + d1[i] + '">' + d1[i]
//                    + '</option>';
//        }   
//        }
//        
//        document.getElementById("drivelist").innerHTML = html;
//    });
//}



//$("#submit-btn").click(function() {
//    user_whitelist();
//});


function user_whitelist() {
//    alert("submit")
    var ip = $("#ipAddress").val();
//    alert(ip);

    $.ajax({
            url: 'userWhitelistData',
            type: 'post',
        dataType: 'json',
            data:{
                    policyv: ip

                },
                success: function(data1) {
//                    alert(data1);
//                        alert(data1[0].user);
//                        alert(data1[0].user);
//                            console.log("hii whitelisting" + data);
                    var html = "";

                    html += "<tbody><input type='hidden'  id='ipadd' value='" + ip + "'><th>Select</th><th>UserName</th>";
                    //             var getUrl = window.location;
                    //                    var baseUrl = getUrl .protocol + "//" + getUrl.host + "/" + getUrl.pathname.split('/')[1];
                    //                    

                    for (var i = 0; i < data1.length; i++) {

                        html += "<tr>";
                        html += "<td >" + data1[i].checkwhite + "</td>";
                        html += "<td >" + data1[i].user + "</td>";
                        html += "<td> <input type='hidden'   name='ipaddress' class='form-control'  id= 'ipaddress' value='" + ip + "'  > </td>";                       
                        html += "</tr>";
                    }
                    html = html + "</tbody>"

                    $("#dataTable1").html(html);

        }
        });
}

function submitWhitelisting() {
    var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function (el) {
        values.push(el.value);
    });
    var ipaddress = $('#ipadd').val();
    //alert("isndie submit whitelist")
//    alert("Values: "+ipaddress)
    $('#spinner3').show();

    $.ajax({
        url: 'submitWhitelisting',
        type: 'post',
        data: "values=" + values
                + "&ipadd=" + ipaddress,
        success: function (data) {
            //  alert("return data:"+data)
            $('#spinner3').hide();
            if (data == "SUCCESS") {

                swal({
                    title: "Successful!",
                    text: "Submited Successfully",
                    type: "success",
                    width: 300,
                    confirmButtonClass: "btn btn-success",
                })
            }
            else if (data == "fail") {

                swal({
                    title: "Fail!",
                    text: "Client is not communicating",
                    type: "error",
                    width: 300,
                    confirmButtonClass: "btn btn-success",
                })
            }
        }
    });
}


//-----------------On Submit--------------------------
$("#submit-btn").click(function() {
    if(!validate()){
        event.preventDefault();
    }
    else{
        user_whitelist();
    }   
});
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
    
    if ($('#ipAddress').val().trim() === '') {

        callToolTip231('ipAddress', 'show');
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


$('#ipAddress').on('focusout', function () {
    var usertype = $('#ipAddress').val();
    if (usertype.trim() == "") {
        callToolTip231('ipAddress', 'show');
    }
    else {
        callToolTip231('ipAddress', 'hide');
    }
});

//----------FOCUS - END----------

//--------------ON FOCUS--------

$('#bname').on('focus', function () {
    callToolTip231('bname', 'destroy');
});

$('#ipAddress').on('focus', function () {
    callToolTip231('ipAddress', 'destroy');
});

//----------ON FOCUS - END----

//----------------Call ToolTip------------------
var callToolTip231 = function (fieldName, status) {

    if (fieldName == "bname") {
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    if (fieldName == "ipAddress") {
        var errorMessage = "<span>Please Select IP Address<span>";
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
//-------------reset btn-----------
$('#resetbtn').click(function(){
    callToolTip231('bname', 'hide');
    callToolTip231('ipAddress', 'hide');
    
    $('#bname').val("");
    $('#ipAddress').val("");
    
});


      