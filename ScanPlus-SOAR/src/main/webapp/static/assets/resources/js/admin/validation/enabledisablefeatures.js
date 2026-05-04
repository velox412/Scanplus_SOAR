/*Saurabh Kanekar
 * To change this template, choose Tools | Templates
 * and open the template in the editor.bbbbbb
 */
//$(function ()
//{
//   brach_name();
//getPcName();
//
//});


$(document).ready(function() {


    $("#dataTable1").DataTable();

    var serviceUrl = "getenableDisableAction";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
            // console.log("SHITAL="+data);
            var a = $("#dataTable1").DataTable({

                lengthChange : !1,
                "processing" : true,
                // "dom": 'rt',
                "pageLength" : 10,
                data: data,
                columns: [

                {
                    title: "Sr No"
                },
                {
                    title: "Branch Name"
                },
                {
                    title: "PC Name"
                },

                 {
                    title: "IPAddress"
                },
                  {
                    title: "Features"
                },
                   {
                    title: "Status"
                },
                  {
                    title: "One Time"
                },
                {
                    title: "Type"
                }

                ],

                "oLanguage" : { // the caption next to the search box
                    "sSearch" : "Search:"
                },
                buttons : [ "copy","excel", "pdf", "colvis" ]
            });

        //                    a.buttons().container().appendTo(
        //                        "#datatable-buttons_wrapper .col-md-6:eq(0)")



        });
    $('#dataTable1').dataTable().fnDestroy();
});




$( document ).ready(function() {

    brach_name();
    getPcName();
    
});

var callToolTip = function(fieldName, status) {
    if (fieldName == "bname") {

        var errorMessage = "<span>Please Select Branch name<span>";
    }
    if (fieldName == "pcname") {

        var errorMessage = "<span>Please Select Computer name<span>";
    }
    if (fieldName == "disableFeatures") {

        var errorMessage = "<span>Please Select Disable Features<span>";
    }
    if (fieldName == "type") {

        var errorMessage = "<span>Please Select Type<span>";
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

/* On Focus */

$('#bname').on('focus', function() {
    callToolTip('bname', 'destroy');
});
$('#pcname').on('focus', function() {
    callToolTip('pcname', 'destroy');
});
$('#disableFeatures').on('focus', function() {
    callToolTip('disableFeatures', 'destroy');
});
$('#type').on('focus', function() {
    callToolTip('type', 'destroy');
});

/* On FocusOut */

$('#driveName').on('focusout', function() {
    callToolTip('driveName', 'destroy');
});

$('#bname').on('focusout', function() {
    callToolTip('bname', 'destroy');
});
$('#disableFeatures').on('focusout', function() {
    callToolTip('disableFeatures', 'destroy');
});

$('#type').on('focusout', function() {
    callToolTip('type', 'destroy');
});



function deviceExistCheck() {
    var email = $("#device_name").val();
    console.log("inside deviceExist check function");
    var serviceUrl ="devicenameCheck";
    var email = $("#device_name").val();
    console.log(email);


    $.ajax({
        type : 'POST',
        url : serviceUrl,
        data :"device_name="+$("#device_name").val()
    }).done(function(data) {
        if (data == 'devicenotExist') {
            console.log("inside deviceNotExist");
            callToolTip('deviceexisterror', 'destroy');
        } else if (data== 'deviceexist') {
            callToolTip('deviceexisterror', 'show');
            console.log("inside deviceexist");
        }

    });

}


var registrationCheck = function() {

    if ($('#bname').val().trim() === '') {
        callToolTip('bname', 'show');
        if (indexError == 0) {
        //$('#lastName').focus();
        }
        indexError = indexError + 1;
    } else {

        indexError = 0;
    }
    var  pcName = document.getElementsById('pcname');
    if(pcName.length<0)
    {


        callToolTip01('pcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    var  disableFeature = document.getElementsById('disableFeatures');
    if(disableFeature.length<0)
    {


        callToolTip01('disableFeatures', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#type').val().trim() === '') {
        callToolTip('type', 'show');
        if (indexError == 0) {
        //$('#lastName').focus();
        }
        indexError = indexError + 1;
    } else {

        indexError = 0;
    }



    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}

var registrationSave = function() {

//    var l = window.location;
//    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    //alert($('#disfeature').val())
    $.ajax({
        url:'enableDisableAction',
        type:'post',
        data:'bname='+$('#bname').val()+
        '&pcname='+$('#pcname').val()+
        '&disableFeatures='+$('#disfeature').val()+
        '&type='+$('#type').val(),

        success: function(data) {

            if(data=="success"){

                swal({
                    title:"Successfully!",
                    text:"Record inserted successfully!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            // window.location.href =base_url+"/admin/AddUser.jsp";

            }else{

                swal({
                    title:"Unsuccessfull!",
                    text:"Record not inserted!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })


            }

            $('#device_name').val("")

        }
    })
}

//var registrationSaveUpdate = function() {
//
//    $.ajax({
//        url:'addDeviceUpdate',
//        type:'post',
//        data:'deviceupdate='+$('#deviceupdate').val()+
//            '&id='+$('#srno1').val(),
//        success: function(data) {
//
//            if(data=="success"){
//                swal({
//                    title:"Successfully!",
//                    text:"Record Updated successfully!",
//                    type:"success",
//                     width: 300,
//                    showCancelButton:!0,
//                    confirmButtonClass:"btn btn-success",
//                    cancelButtonClass:"btn btn-danger m-l-10"
//                })
//            }else{
//
//                swal({
//                    title:"Unsuccessfull!",
//                    text:"Record not updated!",
//                    type:"success",
//                    width: 300,
//                    showCancelButton:!0,
//                    confirmButtonClass:"btn btn-danger",
//                    cancelButtonClass:"btn btn-danger m-l-10"
//                })
//
//
//            }
//            $('#deviceupdate').val("")
//
//        }
//    })
//}
//
//
//
//function updateData(id) {
//
//    console.log("id:"+id);
//    var l = window.location;
//    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//    var serviceUrl ="updateDevice";
//    $.ajax({
//
//        type : 'POST',
//        url : serviceUrl,
//        data :'id='+id
//
//    }).done(function(data) {
//        console.log("id:"+data);
//
//        if(data==null){
//
//            $('#error').val("Data is not fount");
//
//        }else{
//            var userData=data.split(",");
//             $('#srno1').val(userData[0]);
//            $('#deviceupdate').val(userData[1]);
//            $(".modal-default").modal("show");
//        }
//
//    });
//
//}
//
//
////delete user data
//function deleteData(id) {
//
//    console.log("id:"+id);
//
//
//    swal({
//        title:"Are you sure?",
//        text:"You want to delete?",
//        type:"warning",
//        width:350,
//        height:200,
//        showCancelButton:!0,
//        confirmButtonClass:"btn btn-success",
//        cancelButtonClass:"btn btn-danger m-l-10",
//        confirmButtonText:"Yes, delete it!"
//    }).then(function(){
//        var serviceUrl="deleteDevice";
//        $.ajax({
//
//            type : 'POST',
//            url : serviceUrl,
//            data :'id='+id
//
//        }).done(function(data) {
//
//            if(data=="success"){
//                 swal("Deleted!","Your file has been deleted.","success")
//                var l = window.location;
//                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                window.location.href =base_url+"/admin/AddDevice.jsp";
//
//            }
//
//
//
//
//        });
//
//    })
//}

function getfeatures()
{
//    alert("SHital="+$('#pcname').val())
//    var l = window.location;
//    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    $.ajax({
        url:'enabledisabledropdown',
        type:'post',
        data:'bname='+$('#bname').val()+
        '&pcname='+$('#pcname').val()
    }).done(function(data) {
//alert("jfd"+data)
        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;


        var  html ="<select id='disfeature' class='form-control' data-toogle='tooltip' name='disfeature' multiple='multiple'>";
        var j=0;
        for (var i = 0; i < length; i++) {

          
            html += '<option value="' + d[i] + '">' + d[i]
            + '</option>';
        }
        document.getElementById('disfeature1').innerHTML=html;
        multi56();
    });
}


$("#device-action").click(function() {

    //  if (registrationCheck()) {
    registrationSave();
//     console.log("after registrationSave()");
//}
}).show();

$("#updatedevice-action").click(function() {

    if (registrationCheckUpdate()) {
        registrationSaveUpdate();
        console.log("after registrationSave()");
    }
}).show();

function multi56()
{
    $("#disfeature").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        enableFiltering:true
    });

}