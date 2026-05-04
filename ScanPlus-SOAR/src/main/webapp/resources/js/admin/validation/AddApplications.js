

$(function () {

    var serviceUrl = "applicationsDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {


            //console.log("SHITAL="+data);
            $("#dataTable1").DataTable({

                lengthChange : !1,
                "processing" : true,
                // "dom": 'rt',
                "pageLength" : 10,
                destroy: "true",
                data: data,
                columns: [
                {
                    title: "Edit",
                    sortable:false
                },
                {
                    title: "Delete",
                    sortable:false
                },
                {
                    title: "Sr No"
                },
                {
                    title: "Application Name"
                }



                ],

                "oLanguage" : { // the caption next to the search box
                    "sSearch" : "Search:"
                },
                buttons : [ "copy","excel", "pdf", "colvis" ]
            });


        });


});
        //                    a.buttons().container().appendTo(
        //                        "#datatable-buttons_wrapper .col-md-6:eq(0)")




var callToolTip595 = function(fieldName, status) {
    if (fieldName == "fieldName") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Application Name<span>";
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





var callToolTip606 = function(fieldName1, status) {
    if (fieldName1 == "fieldName1") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Application Name<span>";
    }


    $("#" + fieldName1).tooltip({
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
    });

    if (status == "show") {

        $("#" + fieldName1).tooltip('show');

    } else {
        $("#" + fieldName1).tooltip('hide');
    }
}

//focus out
$('#fieldName').on('focusout', function() {
    var usertype = $('#fieldName').val();

    if (usertype.trim() == "") {
        callToolTip595('fieldName', 'show');
    }
    else{
        callToolTip595('fieldName', 'hide');
    }
});

//focus out
$('#fieldName1').on('focusout', function() {
    var usertype = $('#fieldName1').val();

    if (usertype.trim() == "") {
        callToolTip606('fieldName1', 'show');
    }
    else{
        callToolTip606('fieldName1', 'hide');
    }
});


$('#fieldName1').on('focus', function() {
    callToolTip606('fieldName1', 'destroy');
});


var addFieldCheck22 = function() {

 indexError = 0;
    if ($('#fieldName').val().trim() === '') {
        callToolTip595('fieldName', 'show');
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

var updateFieldCheck22 = function() {

    if ($('#fieldName1').val().trim() === '') {
        callToolTip606('fieldName1', 'show');
        if (indexError == 0) {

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



var addFieldSave22 = function() {

    var serviceUrl ="addApplications";
    console.log("inside addfield");
    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "fieldName=" + $('#fieldName').val()

    }).done(function(data) {

        if(data=="success"){

            swal("Successfull","Your data has been inserted.","success")

        }
        
        else
        {
            swal("UnSuccessfull","Your data Already Exist.",error)

        }
        $('#fieldName').val("")
    });
}
$("#submit-btn").click(function() {
 if(!addFieldCheck22())
    {
        event.preventDefault();

    }else if(addFieldCheck22())
    {
        addFieldSave22();
    }


//    if(addFieldCheck22())
//    {
//
//        addFieldSave22();
//    }
}).show();

function updateField22(id) {


   $.ajax({
        type : 'POST',
        url : 'editApplications',
        data :'id='+id
    }).done(function(data) {

        if(data==null){

            $('#error').val("Data not found");

        }else{
            var userData=data.split(",");
            $('#fieldName1').val(userData[1]);

            //            $('#exenameUpdate').val(userData[1]);

            $('#sr_no').val(userData[0]);
            $("#model_website").modal("show");
        }


    });

}



function deleteApplications(srno){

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

        var serviceUrl="deleteApplications";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/AddApplications.jsp";

            }
        });
    })
}





$("#update_field_btn1").click(function() {

     if(updateFieldCheck22())
    {
        updateFieldSave22();
    }

}).show();

function updateFieldSave22() {
    //alert("websiteUpdate=" + $('#websiteUpdate').val())
    $.ajax({

        type : 'POST',
        url : 'updateApplications',
        data : "fieldName1=" + $('#fieldName1').val()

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
                    text:"Record Not Updated!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
            $('#fieldName1').val("")

            //            $('#branchUpdate').val("")

            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/AddApplications.jsp";

        }
    })
}
$("#resetbtn").click(function() {


    callToolTip595('fieldName', 'destroy');

}).show();