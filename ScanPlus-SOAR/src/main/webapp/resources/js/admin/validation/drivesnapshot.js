/*Saurabh Kanekar
 * To change this template, choose Tools | Templates
 * and open the template in the editor.bbbbbb
 */
$(function ()
{
      brach_name()
getFieldValues()
//var value="addList";
//    $.ajax({
//        url:'listing',
//        type:'post',
//        dataType:'json',
//        data:'list='+value,
//        success: function(myBooks) {
//           
//
//            var a=$("#datatable-buttonss").DataTable(
//            {
//                lengthChange:!1,
//                "pageLength" :5,
//                retrieve: true,
//                data: myBooks,
//                columns: [
//                {
//                    title: "Edit"
//                },
//                {
//                    title: "Delete"
//                },
//                {
//                    title: "SR No"
//                },
//                {
//                    title: "Device Name"
//                }
//
//                ],
//                buttons:["copy","excel","pdf","colvis"],
//                "oLanguage" : { // the caption next to the search box
//                    "sSearch" : "Search:"
//                }
//            });
//            a.buttons().container().appendTo("#datatable-buttonss_wrapper .col-md-6:eq(0)")
//        }
//    });
});

var callToolTip = function(fieldName, status) {
     if (fieldName == "bname") {
       
        var errorMessage = "<span>Please Select Branch name<span>";
    }
    if (fieldName == "pcname") {
        
        var errorMessage = "<span>Please Select Computer name<span>";
    }
    if (fieldName == "driveName") {
        
        var errorMessage = "<span>Please Select Drive name<span>";
    }
    if (fieldName == "destinationPath") {
        
        var errorMessage = "<span>Please enter Destination Path<span>";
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
$('#driveName').on('focus', function() {
    callToolTip('driveName', 'destroy');
});
$('#fieldValue').on('focus', function() {
    callToolTip('destinationPath', 'destroy');
});

/* On FocusOut */

$('#driveName').on('focusout', function() {
    callToolTip('driveName', 'destroy');
});

$('#bname').on('focusout', function() {
    callToolTip('bname', 'destroy');
    });
    $('#pcname').on('focusout', function() {
    callToolTip('pcname', 'destroy');});

    $('#destinationPath').on('focusout', function() {
    callToolTip('destinationPath', 'destroy');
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
     if ($('#pcname').val().trim() === '') {
        callToolTip('pcname', 'show');
        if (indexError == 0) {
        //$('#lastName').focus();
        }
        indexError = indexError + 1;
    } else {

        indexError = 0;
    }
     if ($('#driveName').val().trim() === '') {
        callToolTip('driveName', 'show');
        if (indexError == 0) {
        //$('#lastName').focus();
        }
        indexError = indexError + 1;
    } else {

        indexError = 0;
    }
     if ($('#destinationPath').val().trim() === '') {
        callToolTip('destinationPath', 'show');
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

//var registrationCheckUpdate = function() {
//    var service = $("#deviceupdate").val();
//    indexError = 0;
//    if ($('#deviceupdate').val().trim() === '') {
//        callToolTip('deviceupdate', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    } else {
//
//        indexError = 0;
//    }
//
//    if (indexError > 0) {
//        return false;
//
//    } else {
//        return true;
//    }
//
//}

var registrationSave = function() {

    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    $.ajax({
        url:'driveSnapshotAdd',
        type:'post',
        data:'bname='+$('#bname').val()+
        '&pcname='+$('#pcname').val()+
        '&driveName='+$('#driveName').val()+
        '&destinationPath='+$('#destinationPath').val(),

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

var registrationSaveUpdate = function() {

    $.ajax({
        url:'addDeviceUpdate',
        type:'post',
        data:'deviceupdate='+$('#deviceupdate').val()+
            '&id='+$('#srno1').val(),
        success: function(data) {

            if(data=="success"){
                swal({
                    title:"Successfully!",
                    text:"Record Updated successfully!",
                    type:"success",
                     width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }else{

                swal({
                    title:"Unsuccessfull!",
                    text:"Record not updated!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })


            }
            $('#deviceupdate').val("")

        }
    })
}



function updateData(id) {

    console.log("id:"+id);
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl ="updateDevice";
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data :'id='+id

    }).done(function(data) {
        console.log("id:"+data);

        if(data==null){

            $('#error').val("Data is not fount");

        }else{
            var userData=data.split(",");
             $('#srno1').val(userData[0]);
            $('#deviceupdate').val(userData[1]);
            $(".modal-default").modal("show");
        }

    });

}


//delete user data
function deleteData(id) {

    console.log("id:"+id);


    swal({
        title:"Are you sure?",
        text:"You want to delete?",
        type:"warning",
        width:350,
        height:200,
        showCancelButton:!0,
        confirmButtonClass:"btn btn-success",
        cancelButtonClass:"btn btn-danger m-l-10",
        confirmButtonText:"Yes, delete it!"
    }).then(function(){
        var serviceUrl="deleteDevice";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'id='+id

        }).done(function(data) {

            if(data=="success"){
                 swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/AddDevice.jsp";

            }




        });

    })
}


$("#device-action").click(function() {

    if (registrationCheck()) {
        registrationSave();
        console.log("after registrationSave()");
    }
}).show();

$("#updatedevice-action").click(function() {

    if (registrationCheckUpdate()) {
        registrationSaveUpdate();
        console.log("after registrationSave()");
    }
}).show();
