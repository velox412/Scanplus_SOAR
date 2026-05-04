/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "io_thread_details";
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
                    title: "I/O Read"
                },
                {
                    title: "I/O Write"
                }
//                {
//                    title: "History"
//                }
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
    var serviceUrl = "addIOThreadParameter";
//    alert("Hi jashan")
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType:'json',
        data: "pcname=" + $('#pcname').val()                
                + "&bname=" + $('#bname').val()
                + "&ioread=" + $('#ioread').val()
                + "&iowrite=" + $('#iowrite').val(),
                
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

//-----------Submit Form----------

$("#submit-btn").click(function() {
    if (!checkIOThread()) {
        event.preventDefault();
    } else {
        addParameterSave();
    }
}).show();

//-----------Check Condition----------

var checkIOThread = function() {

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

    if ($('#ioread').val().trim() === '') {
        callToolTip('ioread', 'show');        
        indexError = indexError + 1;
    }
    
    if ($('#iowrite').val().trim() === '') {
        callToolTip('iowrite', 'show');        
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
    if (fieldName == "ioread") {       
        var errorMessage = "<span>Please enter I/O Read<span>";
    }
    if (fieldName == "iowrite") {       
        var errorMessage = "<span>Please enter I/O Write<span>";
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
    else if ($('#pcname').val() === "")
    {
        callToolTip('computer', 'show');
    }
});



$('#ioread').on('focusout', function() {
    var usertype = $('#ioread').val();

    if (usertype.trim() == "") {
        callToolTip('ioread', 'show');
    }
    else{
        callToolTip('ioread', 'hide');
    }
});

$('#iowrite').on('focusout', function() {
    var usertype = $('#iowrite').val();

    if (usertype.trim() == "") {
        callToolTip('iowrite', 'show');
    }
    else{
        callToolTip('iowrite', 'hide');
    }
});

$('#his').on('focusout', function() {
    var usertype = $('#his').val();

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

$('#ioread').on('focus', function() {
    callToolTip('ioread', 'destroy');
});

$('#iowrite').on('focus', function() {
    callToolTip('iowrite', 'destroy');
});

$('#his').on('focus', function() {
    callToolTip('history', 'destroy');
});



$("#resetbtn").click(function() {
   
    callToolTip('bname', 'destroy');
    callToolTip('computer','destroy');
    callToolTip('ioread', 'destroy');
    callToolTip('iowrite', 'destroy');
    callToolTip('history', 'destroy');
    
    
    $('#bname').val("");
    $("#pcname option:selected").prop("selected", false);
    $("#pcname").multiselect('refresh');
    $('#ioread').val("");
    $('#iowrite').val("");
    $('#his').val("");
    
}).show();


//------------updatemethod call-----------------------
function update_iothread(id) {
    $.ajax({
        type: 'POST',
        url: 'updateiothread_list',
        data: 'id=' + id
    }).done(function (data) {
        $("#ipthreadparameter").modal("show");
        if (data == null) {

            $('#error').val("Data not found");

        } else {
            var userData = data.split("`");
            $('#ipaddressupdate').val(userData[1]);//ip
            $('#pcnameUpdate').val(userData[2]);//device
            $('#branchUpdate').val(userData[3]);//branch

        }


    });
}



//function updateiothreadsave() {
//function updateio_threadSave22() {
//alert("update");
//    $('#pcnameUpdate').val();//pcname
//    $('#ipaddressupdate').val();//ipadd
//    $('#branchUpdate').val();//branch name
//    $('#update_ioread').val();//ioread
//    $('#update_iowrite').val();//iowrite
//    $('#history').val();
//    $('#sr_no').val();
//
//    $.ajax({
//        type: 'POST',
//        url: 'afterUpdateiothreadparam_new',
//        data: "pcnameUpdate=" + $('#pcnameUpdate').val()
//                + "&ipaddressupdate=" + $('#ipaddressupdate').val()
//                + "&branchUpdate=" + $('#branchUpdate').val()
//                + "&update_ioread=" + $('#update_ioread').val()
//                + "&update_iowrite=" + $('#update_iowrite').val()
//                + "&update_history=" + $('#update_history').val()
//                + "&sr_no=" + $('#sr_no').val(),
//        success: function (data) {
////            alert("success..." + data)
//            if (data == "success") {
//                swal({
//                    title: "Successfully!",
//                    text: "Record Updated successfully!",
//                    type: "success",
//                    width: 300,
//                    showCancelButton: !0,
//                    confirmButtonClass: "btn btn-success",
//                    cancelButtonClass: "btn btn-danger m-l-10"
//                }).then(function () {
//                    var l = window.location;
//                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                    window.location.href = base_url + "/admin/Parameters/IO_Thread.jsp";
//                })
//            } else {
//
//                swal({
//                    title: "Unsuccessfull!",
//                    text: "Record not updated!",
//                    type: "info",
//                    width: 300,
//                    showCancelButton: !0,
//                    confirmButtonClass: "btn btn-danger",
//                    cancelButtonClass: "btn btn-danger m-l-10"
//                }).then(function () {
//                    var l = window.location;
//                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                    window.location.href = base_url + "/admin/Parameters/IO_Thread.jsp";
//                })
//            }
//            $('#pcnameUpdate').val("")
//            $('#ipaddressupdate').val("")
//            $('#branchUpdate').val("")
//            $('#update_ioread').val("")
//            $('#update_iowrite').val("")
//            $('#history').val("")
//
//
//        }
//    })
////}
//}

function updateio_threadSave22() {
//    alert("update");
//    alert("You clicked on update btn"+$('#update_history').val())
    $('#pcnameUpdate').val();//pcname
    $('#ipaddressupdate').val();//ipadd
    $('#branchUpdate').val();//branch name
    $('#update_ioread').val();//ioread
    $('#update_iowrite').val();//iowrite
    $('#history').val();
    $('#sr_no').val();

    $.ajax({
        type: 'POST',
        url: 'afterUpdateiothreadparam_new',
        data: "pcnameUpdate=" + $('#pcnameUpdate').val()
                + "&ipaddressupdate=" + $('#ipaddressupdate').val()
                + "&branchUpdate=" + $('#branchUpdate').val()
                + "&update_ioread=" + $('#update_ioread').val()
                + "&update_iowrite=" + $('#update_iowrite').val()
                + "&update_history=" + $('#update_history').val()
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
                    window.location.href = base_url + "/admin/Parameters/IO_Thread.jsp";
                })
            } else {

                swal({
                    title: "Unsuccessfull!",
                    text: "Record not updated!",
                    type: "info",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10"
                }).then(function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/Parameters/IO_Thread.jsp";
                })
            }
            $('#pcnameUpdate').val("")
            $('#ipaddressupdate').val("")
            $('#branchUpdate').val("")
            $('#update_ioread').val("")
            $('#update_iowrite').val("")
            $('#history').val("")


        }
    })
}






//----------------delete btn-----------------------
function deleteData_iothread(srno) {
//alert(srno)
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
        var serviceUrl = "deleteRestrictiothread";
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
                        window.location.href = base_url + "/admin/Parameters/IO_Thread.jsp";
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

function refresh(){
    preConfirm: {
        var l = window.location;
        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
        window.location.href = base_url + "/admin/Parameters/IO_Thread.jsp";
    }
}






var updateio_threadCheck = function() {


    indexError = 0;
    if ($('#update_ioread').val().trim() == '') {
        //      alert("in check function in if");
        callToolTip88('update_ioread', 'show');
        indexError = indexError+1;
    }

    if ($('#update_iowrite').val().trim() == '') {
        //      alert("in check function in if");
        callToolTip88('update_iowrite', 'show');
        indexError = indexError+1;
    }


    
    if (indexError > 0) {
        return false;

    } else {
        return true;
    }


}


$("#update_iothreadparam_btn").click(function() {

    if (!updateio_threadCheck())
    {
        event.preventDefault();
    } else 
    {
       //alert("save function");
        updateio_threadSave22();
    }



}).show();


var callToolTip88 = function(fieldName, status) {

   
    if (fieldName == "update_ioread") {       
        var errorMessage = "<span>Please enter I/O Read<span>";
    }
    if (fieldName == "update_iowrite") {       
        var errorMessage = "<span>Please enter I/O Write<span>";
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
//
////-------------On Focus Out------------
//
//
$('#update_ioread').on('focusout', function() {
    var usertype = $('#update_ioread').val();

    if (usertype.trim() == "") {
        callToolTip88('update_ioread', 'show');
    }
    else{
        callToolTip88('update_ioread', 'hide');
    }
});

$('#update_iowrite').on('focusout', function() {
    var usertype = $('#update_iowrite').val();

    if (usertype.trim() == "") {
        callToolTip88('update_iowrite', 'show');
    }
    else{
        callToolTip88('update_iowrite', 'hide');
    }
});


//
////-------------On Focus------------

$('#update_ioread').on('focus', function() {
    callToolTip88('update_ioread', 'destroy');
});

$('#update_iowrite').on('focus', function() {
    callToolTip88('update_iowrite', 'destroy');
});
