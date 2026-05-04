$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "deviceTypeDetails";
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
                    title: "Device Name"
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

var callToolTip4 = function(fieldName, status){

    if (fieldName == "bname") {
       
        var errorMessage =  "<span>Please Select Branch Name<span>";
    }else if(fieldName == "deviceType"){
        
        var errorMessage = "<span>Please Enter Device Type<span>";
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

//focus out
$('#bname').on('focusout', function() {
    var usertype = $('#bname').val();

    if (usertype.trim() == "") {
        callToolTip4('bname', 'show');
    }
    else{
        callToolTip4('bname', 'hide');
    }
});
$('#deviceType').on('focusout', function() {

    var usertype = $('#deviceType').val();

    if (usertype.trim() == "") {
        callToolTip4('deviceType','show');
    }else{
        callToolTip4('deviceType','hide');
    }
});

$('#bname').on('focus', function() {
    callToolTip4('bname', 'destroy');
});
$('#deviceType').on('focus', function() {
    callToolTip4('deviceType', 'destroy');
});


var addDeviceCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#bname').val().trim() === '') {
        callToolTip4('bname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
    if ($('#deviceType').val().trim() === '') {
        callToolTip4('deviceType', 'show');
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



var addDeviceSave = function() {
   
    var serviceUrl ="adddeviceType";

    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "bname=" + $('#bname').val()
        + "&deviceType=" + $('#deviceType').val()
    }).done(function(data){
        //alert(data)
        if(data=="success"){

            swal({

                title: "Successfully!",
                text: "Record Inserted successfully!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonText:
                'OK',
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/AddDeviceType.jsp";
                },
                cancelButtonClass: "btn btn-danger m-l-10"

            })
        //  swal("Successfull","Your data has been inserted.","success")

        }
        
        else if(data=="exist")
        {
            swal("Exist","Your data Already Exist.","exist")

        }
        //        else
        //        {
        //        // swal("UnSuccessfull","Your data Already Exist.",error)
        //
        //        }
        $('#bname').val("")
        $('#deviceType').val("")
       
    });
}

$("#submit-btn").click(function() {

    if(!addDeviceCheck())
    {
        event.preventDefault();

    }else if(addDeviceCheck())
    {
        addDeviceSave();
    }
    
}).show();
function deleteData_branch(srno){
    //alert(srno);
    swal({
        title:"Are you sure?",
        text:"You want to delete?<br>",
        type:"warning",
        width:350,
        height:200,
        showCancelButton:!0,
        confirmButtonClass:"btn btn-success",
        cancelButtonClass:"btn btn-danger m-l-10",
        confirmButtonText:"Yes, Delete it!"
    }).then(function(){

        var serviceUrl="delete_DeviceType";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/AddDeviceType.jsp";

            }
        });
    })
}


function update_branch(id) {
    callToolTip4('bname', 'destroy');
    callToolTip4('deviceType', 'destroy');
    $.ajax({
        type : 'POST',
        url : 'updateDeviceTypeRow',
        data :'id='+id
    }).done(function(data) {
        //alert(data)
        if(data==null){

            $('#error').val("Data not found");

        }else{
            var userData=data.split("`");
            $('#bnameUpdate').val(userData[0]);
            $('#deviceTypeUpdate').val(userData[1]);
            $('#sr_no').val(userData[2]);
            $("#modelDeviceType").modal("show");
        }


    });

}



var callToolTip5 = function(fieldName, status){

    if (fieldName == "bnameUpdate") {
       
        var errorMessage =  "<span>Please Select Branch Name<span>";
    }else if(fieldName == "deviceTypeUpdate"){
        
        var errorMessage = "<span>Please Enter Device Type<span>";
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


var updateDeviceCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#bnameUpdate').val().trim() === '') {
        callToolTip5('bnameUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
    if ($('#deviceTypeUpdate').val() === '') {
        callToolTip5('deviceTypeUpdate', 'show');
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



//focus out
$('#bnameUpdate').on('focusout', function() {
    var usertype = $('#bnameUpdate').val();

    if (usertype.trim() == "") {
        callToolTip5('bnameUpdate', 'show');
    }
    else{
        callToolTip5('bnameUpdate', 'hide');
    }
});
$('#deviceTypeUpdate').on('focusout', function() {

    var usertype = $('#deviceTypeUpdate').val();

    if (usertype.trim() == "") {
        callToolTip5('deviceTypeUpdate','show');
    }else{
        callToolTip5('deviceTypeUpdate','hide');
    }
});

$('#bnameUpdate').on('focus', function() {
    callToolTip5('bnameUpdate', 'destroy');
});
$('#deviceTypeUpdate').on('focus', function() {
    callToolTip5('deviceTypeUpdate', 'destroy');
});






$("#update_deviceType_btn").click(function() {
    if(!updateDeviceCheck())
    {

        event.preventDefault();
    }
    else if(updateDeviceCheck())
    {

        updateDeviceTypeSave();
    }

}).show();



function updateDeviceTypeSave() {

    $.ajax({

        type : 'POST',
        url : 'afterUpdateDeviceType',
        data : "bnameUpdate=" + $('#bnameUpdate').val()
        + "&deviceTypeUpdate=" + $('#deviceTypeUpdate').val()
        + "&sr_no=" + $('#sr_no').val(),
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
            }else if(data=="exist"){
                swal("Exist","Your data Already Exist.","exist")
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
         
            $('#deviceTypeUpdate').val("")
            $('#bnameUpdate').val("")
          
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/AddDeviceType.jsp";

        }
    })
}

$("#resetbtn").click(function() {
   
    callToolTip4('bname', 'destroy');
    callToolTip4('deviceType', 'destroy');
    
}).show();