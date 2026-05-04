 
 
$(function () {

    var serviceUrl = "fieldDetails";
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
                    title: "Field Name"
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




var callToolTip59 = function(fieldName, status) {
    if (fieldName == "fieldName") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please enter Field name<span>";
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





var callToolTip60 = function(fieldName1, status) {
    if (fieldName1 == "fieldName1") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Field Name<span>";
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
        callToolTip59('fieldName', 'show');
    }
    else{
        callToolTip59('fieldName', 'hide');
    }
});

//focus out
$('#fieldName1').on('focusout', function() {
    var usertype = $('#fieldName1').val();

    if (usertype.trim() == "") {
        callToolTip60('fieldName1', 'show');
    }
    else{
        callToolTip60('fieldName1', 'hide');
    }
});


$('#fieldName1').on('focus', function() {
    callToolTip60('fieldName1', 'destroy');
});


var addFieldCheck = function() {
    
    if ($('#fieldName').val().trim() === '') {
        callToolTip59('fieldName', 'show');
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

var updateFieldCheck = function() {
    
    if ($('#fieldName1').val().trim() === '') {
        callToolTip60('fieldName1', 'show');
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



var addFieldSave = function() {
   
    var serviceUrl ="addField";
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
        else if(data=="exist")
        {
            swal("Exist","Your data Already Exist.",exist)

        }
        else
        {
            swal("UnSuccessfull","Your data Already Exist.",error)

        }
        $('#fieldName').val("")
    });
}
$("#submit-btn").click(function() {

    if(addFieldCheck())
    {
       
        addFieldSave();
    }
}).show();

function updateField(id) {
 
   
   $.ajax({
        type : 'POST',
        url : 'editField',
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



function deleteField(srno){
   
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

        var serviceUrl="deleteField";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/AddField.jsp";

            }
        });
    })
}





$("#update_field_btn").click(function() {

     if(updateFieldCheck())
    {
        updateFieldSave();
    }

}).show();

function updateFieldSave() {
    //alert("websiteUpdate=" + $('#websiteUpdate').val())
    $.ajax({

        type : 'POST',
        url : 'updateField',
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
            window.location.href =base_url+"/admin/AddField.jsp";

        }
    })
}
$("#resetbtn").click(function() {


    callToolTip59('fieldName', 'destroy');

}).show();