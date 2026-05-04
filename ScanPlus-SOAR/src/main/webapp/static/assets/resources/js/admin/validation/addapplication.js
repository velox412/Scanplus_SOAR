$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "applicationDetails";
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
                    title: "Application Name"
                },
                {
                    title: "Application EXE"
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

var callToolTip5 = function(fieldName, status) {

    if (fieldName == "appname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Application Name<span>";
    }else if (fieldName == "exename") {
        var errorMessage = "<span>Please Enter Exe Name<span>";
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
$('#appname').on('focusout', function() {
    var usertype = $('#appname').val();

    if (usertype.trim() == "") {
        callToolTip5('appname', 'show');
    }
    else{
        callToolTip5('appname', 'hide');
    }
});
$('#exename').on('focusout', function() {

    var usertype = $('#exename').val();

    if (usertype.trim() == "") {
        callToolTip5('exename','show');
    }else{
        callToolTip5('exename','hide');
    }
});

$('#appname').on('focus', function() {
    callToolTip5('appname', 'destroy');
});
$('#exename').on('focus', function() {
    callToolTip5('exename', 'destroy');
});




var addApplicationCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#appname').val().trim() === '') {
        callToolTip5('appname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
    if ($('#exename').val().trim() === '') {
        callToolTip5('exename', 'show');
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



var addApplicationSave = function() {
    //alert("add company")addCompany
    var serviceUrl ="addApplication";

    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "appname=" + $('#appname').val()
        + "&exename=" + $('#exename').val()
    }).done(function(msg){
        //
        });
        
//        var string = encodeURIComponent('+' );
//// send it to your server
//   window.location.href =base_url+"/admin/AddApplication.jsp/?string="+string;
//window.location = 'http://AddApplication.com/?string='+string;


}




$("#submit-btn").click(function() {
    if(!addApplicationCheck())
    {

        event.preventDefault();
    }else if(addApplicationCheck())
    {

        addApplicationSave();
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

        var serviceUrl="delete_application";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/AddApplication.jsp";

            }
        });
    })
}



function update_branch(id) {
    callToolTip5('appname', 'destroy');
    callToolTip5('exename', 'destroy');
   
    $.ajax({
        type : 'POST',
        url : 'updateApplicationRow',
        data :'id='+id
    }).done(function(data) {
        //alert(data)
        if(data==null){

            $('#error').val("Data not found");

        }else{
            var userData=data.split("`");
            $('#appnameUpdate').val(userData[0]);

            $('#exenameUpdate').val(userData[1]);

            $('#sr_no').val(userData[2]);
            $("#model_application").modal("show");
        }


    });

}



var callToolTip6 = function(fieldName, status) {

    if (fieldName == "appnameUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Application Name<span>";
    }else if (fieldName == "exenameUpdate") {
        var errorMessage = "<span>Please Enter Exe Name<span>";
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
$('#appnameUpdate').on('focusout', function() {
    var usertype = $('#appnameUpdate').val();

    if (usertype.trim() == "") {
        callToolTip6('appnameUpdate', 'show');
    }
    else{
        callToolTip6('appnameUpdate', 'hide');
    }
});
$('#exenameUpdate').on('focusout', function() {

    var usertype = $('#exenameUpdate').val();

    if (usertype.trim() == "") {
        callToolTip6('exenameUpdate','show');
    }else{
        callToolTip6('exenameUpdate','hide');
    }
});

$('#appnameUpdate').on('focus', function() {
    callToolTip6('appnameUpdate', 'destroy');
});
$('#exenameUpdate').on('focus', function() {
    callToolTip6('exenameUpdate', 'destroy');
});




var updateApplicationCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#appnameUpdate').val().trim() === '') {
        callToolTip6('appnameUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
    if ($('#exenameUpdate').val().trim() === '') {
        callToolTip6('exenameUpdate', 'show');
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

$("#update_application_btn").click(function() {
    if(!updateApplicationCheck())
    {
        event.preventDefault();
    }else if(updateApplicationCheck())
    {
        updateApplicationSave();
    }

}).show();



function updateApplicationSave() {

    $.ajax({

        type : 'POST',
        url : 'afterUpdateApplication',
        data : "appnameUpdate=" + $('#appnameUpdate').val()

        + "&exenameUpdate=" + $('#exenameUpdate').val()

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
                swal({
                    title:"Exist!",
                    text:"Your Data Already Exist!",
                    type:"exist",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }else {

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
            window.location.href =base_url+"/admin/AddApplication.jsp";

        }
    })
}

$("#resetbtn").click(function() {
   
    callToolTip5('appname', 'destroy');
    callToolTip5('exename', 'destroy');
   
}).show();