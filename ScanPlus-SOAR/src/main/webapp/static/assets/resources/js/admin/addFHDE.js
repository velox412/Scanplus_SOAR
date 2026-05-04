
function deleteHard(id) {
    console.log("id:" + id);
    swal({
        title: "Are you sure?",
        text: "You want to delete?",
        type: "warning",
        width: 350,
        height: 200,
        showCancelButton: !0,
        confirmButtonClass: "btn btn-success",
        cancelButtonClass: "btn btn-danger m-l-10",
        confirmButtonText: "Yes, delete it!"
    }).then(function() {
        var serviceUrl = "deleteHardWare";
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'id=' + id
        }).done(function(data) {
            if (data == "success") {
                swal({
                    title: "Delete!",
                    text: "Record Deleted",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/addFHDE.jsp";
                    }
                })
            }
        });
    })
}



function decryptHard(ipaddress, sourcedrive) {
//    alert("Are You Sure")
    var ip = ipaddress;
    var drive = sourcedrive;
    swal({
        title: "Are you sure?",
        text: "You want to Decyrpt?",
        type: "warning",
        width: 350,
        height: 200,
        showCancelButton: !0,
        confirmButtonClass: "btn btn-success",
        cancelButtonClass: "btn btn-danger m-l-10",
        confirmButtonText: "Yes, decrypt it!"
    }).then(function() {
        var serviceUrl = "decryptHardWare";
        $('#spinner2').show();
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: 'ip=' + ip +
                    '&drive=' + drive

        }).done(function(data) {
            $('#spinner2').hide();
            if (data == "success") {
                swal({
                    title: "Decryption!",
                    text: "Drive Decryption Started",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/addFHDE.jsp";
                    }
                })



            }

            if (data == "fail") {
                swal({
                    title: "Decryption!",
                    text: "Drive Decryption Failed",
                    type: "error",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/addFHDE.jsp";
                    }
                })



            }




        });
    })
}


$(function() {

    var serviceUrl = "getDriveEncryptedList";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'
            })
            .done(
                    function(data) {
//            alert(data)
                        $("#dataTable1").DataTable({
                            lengthChange: !1,
                            "processing": true,
                            "pageLength": 10,
                            destroy: "true",
                            data: data,
                            columns: [
                                {
                                    title: "Delete",
                                },
                                {
                                    title: "Action"
                                },
                                {
                                    title: "Branch Name"
                                },
//                {
//                    title: "Computer Name"
//                },
                                {
                                    title: "IP Address"
                                },
                                {
                                    title: "Drive"
                                },
                            ],
                            "oLanguage": {
                                "sSearch": "Search:"
                            },
                            buttons: ["copy", "excel", "pdf", "colvis"]
                        });
                    });
});




$(document).ready(function() {
    var getBranch = 'getBranchValues';

    $.ajax({
        url: getBranch,
        type: 'POST',
        dataType: 'json'

    }).done(function(data) {
        var d = data;
        var length = d.length;
        var html = " <option value=''>--Select Branch--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("bname").innerHTML = html;

    });
});


function getPcName21() {
    var getBranch = 'getPCValues';
    $.ajax({
        url: getBranch,
        type: 'POST',
        dataType: 'json',
        data: "bname=" + $('#bname').val()
    }).done(function(data) {
        var d = data;
        var length = d.length;
        var d1;
        var html = " <option value=''>--Select Computer--</option>";
        for (var i = 0; i < length; i++) {
            d1 = d[i].toString().split(",");
            var j = 0;
            html += '<option value="' + d[i] + '">' + d1[j]
                    + '</option>';
        }
        document.getElementById("pcname").innerHTML = html;
    });
}


function getDriveList21() {
    var getBranch = 'getDriveList';
    $.ajax({
        url: getBranch,
        type: 'POST',
        dataType: 'json',
        data: "pcname=" + $('#pcname').val()
    }).done(function(data) {
//        alert("data: "+data)
        var d = data;
        var length = d.length;
        var d1;
        d1 = d.toString().split(",");
       //alert("d1: "+d1.length);
       //alert("length: "+length);
        var html = " <option value=''>--Select Dive--</option>";
        if(d1.lenth===1)
        {
           for (var i = 0; i <= d1.length; i++) {
            //alert("D1 value: "+d1[i]);
            var j = 0;
            html += '<option value="' + d1[i] + '">' + d1[i]
                    + '</option>';
        } 
        }
        else
        {
         for (var i = 0; i <= d1.length-1; i++) {
            //alert("D1 value: "+d1[i]);
            var j = 0;
            html += '<option value="' + d1[i] + '">' + d1[i]
                    + '</option>';
        }   
        }
        
        document.getElementById("drivelist").innerHTML = html;
    });
}



$("#submit-btn").click(function() {


    addDriveForEncryption();
}).show();


function addDriveForEncryption() {
//    alert("submit")
    $.ajax({
        type: 'POST',
        url: 'addDriveForEncryption',
        data: "bname=" + $('#bname').val()
                + "&pcname=" + $('#pcname').val()
                + "&drivelist=" + $('#drivelist').val()
    }).done(function(data) {
        alert(data)
        if (data == "success") {

            swal({
                title: "Successfull!",
                text: "Record Inserted!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                preConfirm: function() {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/addFHDE.jsp";
                }
            })

        }
        else if (data == "exist")
        {
            swal("Exist", "Your data Already Exist.", exist)

        }
        else
        {
            swal("UnSuccessfull", "Your data Already Exist.", error)

        }
    });
}


      