$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "deviceDetails";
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
                    title: "Device Type"
                }
                ,
                {
                    title: "IP Address"
                },
                {
                    title: "Computer Name"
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


var callToolTip8 = function(fieldName, status){

    if (fieldName == "bname") {

        var errorMessage =  "<span>Please Select Branch Name<span>";
    }else if(fieldName == "deviceType"){

        var errorMessage = "<span>Please Select Device Type<span>";
    }else if(fieldName == "ipadd"){

        var errorMessage = "<span>Please Enter IP Address<span>";
    }else if (fieldName == "ipadderror") {
        $("#ipadd").tooltip('destroy');
        fieldName = "ipadd";
        var errorMessage = "<span>Invalid IP Address<span>";
    }
    else if(fieldName == "compname"){

        var errorMessage = "<span>Please Enter Computer Name <span>";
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
        callToolTip8('bname', 'show');
    }
    else{
        callToolTip8('bname', 'hide');
    }
});
$('#deviceType').on('focusout', function() {

    var usertype = $('#deviceType').val();

    if (usertype.trim() == "") {
        callToolTip8('deviceType','show');
    }else{
        callToolTip8('deviceType','hide');
    }
});
$('#ipadd').on('focusout', function() {

    var usertype = $('#ipadd').val();

    if (usertype.trim() == "") {
        callToolTip8('ipadd','show');
    }else if (!ipaddress(usertype)) {

        callToolTip001('ipadderror', 'show');
    }else{
        callToolTip8('ipadd','hide');
    }
});
$('#compname').on('focusout', function() {

    var usertype = $('#compname').val();

    if (usertype.trim() == "") {
        callToolTip8('compname','show');
    }else{
        callToolTip8('compname','hide');
    }
});

$('#bname').on('focus', function() {
    callToolTip8('bname', 'destroy');
});
$('#deviceType').on('focus', function() {
    callToolTip8('deviceType', 'destroy');
});
$('#ipadd').on('focus', function() {
    callToolTip8('ipadd', 'destroy');
});
$('#compname').on('focus', function() {
    callToolTip8('compname', 'destroy');
});

var addDeviceCheck1 = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#bname').val().trim() === '') {
        callToolTip8('bname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
  
    if ($('#deviceType').val().trim() === '') {
        callToolTip8('deviceType', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    

    if ($('#ipadd').val().trim() === '') {
        callToolTip8('ipadd', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }else if (!ipaddress($('#ipadd').val())) {
        callToolTip8('ipadderror', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


   

    if ($('#compname').val().trim() === '') {
        callToolTip8('compname', 'show');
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



var addDeviceSave1 = function() {
  
    var serviceUrl ="addDevice";

    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "branch_name=" + $('#bname').val()
        + "&deviceType=" + $('#deviceType').val()
        + "&ipadd=" + $('#ipadd').val()
        + "&compname=" + $('#compname').val()
    }).done(function(msg){

        });
}

$("#submit-btn").click(function() {
     if(!addDeviceCheck1())
    {

       event.preventDefault();
    }else if(addDeviceCheck1())
    {
       
        addDeviceSave1();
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

        var serviceUrl="delete_otherdevice";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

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


function update_branch(id) {
callToolTip8('bname', 'destroy');
     callToolTip8('deviceType', 'destroy');
      callToolTip8('ipadd', 'destroy');
       callToolTip8('compname', 'destroy');
     
    $.ajax({
        type : 'POST',
        url : 'updateOtherDeviceRow',
        data :'id='+id
    }).done(function(data) {
        //alert(data)
        if(data==null){

            $('#error').val("Data not found");

        }else{
            var userData=data.split("`");
           
            $('#branchUpdate').val(userData[0]);
            $('#deviceTypeUpdate').val(userData[1]);
            $('#pcnameupdate').val(userData[2]);
            $('#ipaddressupdate').val(userData[3]);
            $('#sr_no').val(userData[4]);
            $("#modelDriveMonitoring").modal("show");
        }


    });

}




var callToolTip2 = function(fieldName, status){

    if (fieldName == "branchUpdate") {

        var errorMessage =  "<span>Please Select Branch Name<span>";
    }else if(fieldName == "deviceTypeUpdate"){

        var errorMessage = "<span>Please Select Device Type<span>";
    }else if(fieldName == "ipaddressupdate"){

        var errorMessage = "<span>Please Enter IP Address<span>";
    }
    else if(fieldName == "pcnameupdate"){

        var errorMessage = "<span>Please Enter Computer Name <span>";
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
$('#branchUpdate').on('focusout', function() {
    var usertype = $('#branchUpdate').val();

    if (usertype.trim() == "") {
        callToolTip2('branchUpdate', 'show');
    }
    else{
        callToolTip2('branchUpdate', 'hide');
    }
});
$('#deviceTypeUpdate').on('focusout', function() {

    var usertype = $('#deviceTypeUpdate').val();

    if (usertype.trim() == "") {
        callToolTip2('deviceTypeUpdate','show');
    }else{
        callToolTip2('deviceTypeUpdate','hide');
    }
});
$('#ipaddressupdate').on('focusout', function() {

    var usertype = $('#ipaddressupdate').val();

    if (usertype.trim() == "") {
        callToolTip2('ipaddressupdate','show');
    }else{
        callToolTip2('ipaddressupdate','hide');
    }
});
$('#pcnameupdate').on('focusout', function() {

    var usertype = $('#pcnameupdate').val();

    if (usertype.trim() == "") {
        callToolTip2('pcnameupdate','show');
    }else{
        callToolTip2('pcnameupdate','hide');
    }
});

$('#branchUpdate').on('focus', function() {
    callToolTip2('branchUpdate', 'destroy');
});
$('#deviceTypeUpdate').on('focus', function() {
    callToolTip2('deviceTypeUpdate', 'destroy');
});
$('#ipaddressupdate').on('focus', function() {
    callToolTip2('ipaddressupdate', 'destroy');
});
$('#pcnameupdate').on('focus', function() {
    callToolTip2('pcnameupdate', 'destroy');
});

var updateDeviceCheck1 = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#branchUpdate').val().trim() === '') {
        callToolTip2('branchUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
  
    if ($('#deviceTypeUpdate').val().trim() === '') {
        callToolTip2('deviceTypeUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    

    if ($('#ipaddressupdate').val().trim() === '') {
        callToolTip2('ipaddressupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   

    if ($('#pcnameupdate').val().trim() === '') {
        callToolTip2('pcnameupdate', 'show');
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






$("#update_otherdevice_btn").click(function() {
//if(updateDeviceCheck1())
//    {
//    updateDriveMonitoringSave();
//    }
 if(!updateDeviceCheck1())
    {

       event.preventDefault();
    }else if(updateDeviceCheck1())
    {

        updateDriveMonitoringSave();
    }

}).show();



function updateDriveMonitoringSave() {
    $.ajax({

        type : 'POST',
        url : 'afterUpdateOtherDevice',
        data : "pcnameupdate=" + $('#pcnameupdate').val()
        + "&ipaddressupdate=" + $('#ipaddressupdate').val()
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
            $('#cnameUpdate').val("")

            $('#branchUpdate').val("")

            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/AddDevice.jsp";

        }
    })
}

$("#resetbtn").click(function() {
   
    callToolTip8('bname', 'destroy');
     callToolTip8('deviceType', 'destroy');
      callToolTip8('ipadd', 'destroy');
       callToolTip8('compname', 'destroy');
     

}).show();



function ipaddress(ipaddress)
{
 if (/^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(ipaddress)) {
    return (true)
  }
  return (false)
}