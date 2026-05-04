$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "websiteDetails";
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
                    title: "Website Name"
                },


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


var callToolTip001 = function(fieldName, status) {

    if (fieldName == "website") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Website Name<span>";
    } else if (fieldName == "weberror") {
        $("#website").tooltip('destroy');
        fieldName = "website";
        var errorMessage = "<span>Invalid Website<span>";
        $("#website").tooltip('destroy');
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
$('#website').on('focusout', function() {
    var usertype = $('#website').val();

    if (usertype.trim() == "") {
        callToolTip001('website', 'show');
    } else if (!website(usertype)) {

        callToolTip001('weberror', 'show');
    }
    else{
        callToolTip001('website', 'hide');
    }
});

$('#website').on('focus', function() {
    callToolTip001('website', 'destroy');
});





var addWebsiteCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#website').val().trim() === '') {
        callToolTip001('website', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }else if (!website($('#website').val())) {

        callToolTip001('weberror', 'show');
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

var addWebsiteSave = function() {
    //alert("add company")addCompany
    var serviceUrl ="addWebsite";

   // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "website=" + $('#website').val()

    }).done(function(msg){
//    {
//        alert(msg)
//        if (msg.status === 'success') {
//
//            window.location.href ="addBranch";
//        } else {
//            alert("Check Again");
//        //window.location.href = getBaseURL() + "register/show";
//        }
    });
}

$("#submit-btn").click(function() {
    if(!addWebsiteCheck())
    {

        event.preventDefault();
    }
   else if(addWebsiteCheck())
    {

        addWebsiteSave();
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

        var serviceUrl="delete_website";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/addWebsite.jsp";

            }
        });
    })
}


function update_branch(id) {
  callToolTip2('website', 'destroy');
    $.ajax({
        type : 'POST',
        url : 'updateWebsiteRow',
        data :'id='+id
    }).done(function(data) {
        //alert(data)
        if(data==null){

            $('#error').val("Data not found");

        }else{
            var userData=data.split("`");
            $('#websiteUpdate').val(userData[0]);

//            $('#exenameUpdate').val(userData[1]);

            $('#sr_no').val(userData[1]);
            $("#model_website").modal("show");
        }


    });

}


var callToolTip2 = function(fieldName, status) {

    if (fieldName == "websiteUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Website Name<span>";
    }else if (fieldName == "websiteerror2") {
        $("#websiteUpdate").tooltip('destroy');
        fieldName = "websiteUpdate";
        var errorMessage = "<span>Invalid Website<span>";
        $("#websiteUpdate").tooltip('destroy');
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
$('#websiteUpdate').on('focusout', function() {
    var usertype = $('#websiteUpdate').val();

    if (usertype.trim() == "") {
        callToolTip2('websiteUpdate', 'show');
    } else if (!website(usertype)) {

        callToolTip2('websiteerror2', 'show');

    }
    else{
        callToolTip2('websiteUpdate', 'hide');
    }
});

$('#websiteUpdate').on('focus', function() {
    callToolTip2('websiteUpdate', 'destroy');
});


var updateWebsiteCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#websiteUpdate').val().trim() === '') {
        callToolTip2('websiteUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }else if (!website($('#websiteUpdate').val())) {

        callToolTip001('websiteerror2', 'show');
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


$("#update_website_btn").click(function() {

if(!updateWebsiteCheck())
    {
    event.preventDefault();
    }else if(updateWebsiteCheck())
    {
    updateDriveMonitoringSave();
    }

}).show();


function updateDriveMonitoringSave() {
//alert("websiteUpdate=" + $('#websiteUpdate').val())
    $.ajax({

        type : 'POST',
        url : 'afterUpdateWebsite',
        data : "websiteUpdate=" + $('#websiteUpdate').val()

//        + "&exenameUpdate=" + $('#exenameUpdate').val()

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
            $('#websiteUpdate').val("")

//            $('#branchUpdate').val("")

            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/addWebsite.jsp";

        }
    })
}

$("#resetbtn").click(function() {
   
  
        callToolTip2('website', 'destroy');

}).show();



function website(mobile)
{
    var web = /^(?:(?:https?|ftp):\/\/)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)(?:\.(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)*(?:\.(?:[a-z\u00a1-\uffff]{2,})))(?::\d{2,5})?(?:\/\S*)?$/;
    console.log(web.test(mobile));
    return web.test(mobile);

}