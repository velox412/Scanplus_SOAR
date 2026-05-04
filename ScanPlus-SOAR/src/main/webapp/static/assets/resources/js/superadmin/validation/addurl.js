
$(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "getUrl";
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
                    title: "URL"
                }
                ],

                            "oLanguage" : { // the caption next to the search box
                                "sSearch" : "Search:"
                            },
                          buttons : [ "copy","excel", "pdf", "colvis" ]
            });

                    a.buttons().container().appendTo(
                        "#datatable-buttons_wrapper .col-md-6:eq(0)")



        });
    $('#dataTable1').dataTable().fnDestroy();
});


var callToolTip122 = function(fieldName, status) {
    if (fieldName == "url") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter URL<span>";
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
$('#url').on('focusout', function() {
    var usertype = $('#url').val();

    if (usertype.trim() == "") {
        callToolTip122('url', 'show');
    }
    else{
        callToolTip122('url', 'hide');
    }
});
//-------- Update -------------
$('#urlupdate').on('focusout', function() {
    var usertype = $('#urlupdate').val();
    if (usertype.trim() == "") {
        callToolTipUpdate('urlupdate', 'show');
    }
    else{
        callToolTipUpdate('urlupdate', 'hide');
    }
});


$('#url').on('focus', function() {
    callToolTip122('url', 'destroy');
});

$('#urlupdate').on('focus', function() {
    callToolTipUpdate('urlupdate', 'destroy');
});


var callToolTipUpdate= function(fieldName, status) {
    if (fieldName == "urlupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter URL<span>";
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


var addUrlCheck = function() {

 //  alert("AddFooterChecvhg ")
    indexError = 0;

    if ($('#url').val().trim() === '') {
        callToolTip122('url', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}



var addUrlSave = function() {
 //   alert("addFooter")
    var serviceUrl ="criticalUrl";

    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "url=" + $('#url').val()
    }).done(function(msg){

        });
}

$("#submit-btn").click(function() {
    if(!addUrlCheck())
    {
        event.preventDefault();
    }else if(addUrlCheck())
    {
        addUrlSave();
    }
}).show();



function deleteURL(srno){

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

        var serviceUrl="deleteURL";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/superadmin/SmsURL.jsp";

            }
        });
    })
}


function updateURL(id) {
    $.ajax({
        type : 'POST',
        url : 'updateURL',
        data :'id='+id
    }).done(function(data) {

        if(data==null){
            $('#error').val("Data is not fount");
        }else{
            var userData=data.split(",");
            $('#urlupdate').val(userData[0]);
            $('#sr_no').val(userData[1]);
            $("#modelURL").modal("show");
        }
    // }
    });
}

$("#update_url_btn").click(function() {
    if(!updateURLCheck())
    {
       event.preventDefault();
    }else if(updateURLCheck())
    {
        updateURLSave111();
    }
}).show();

var updateURLCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#urlupdate').val().trim() === '') {
        callToolTipUpdate('urlupdate', 'show');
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


function updateURLSave111() {

    $('#urlupdate').val();
    $('#sr_no').val();

    $.ajax({

        type : 'POST',
        url : 'updateURLSave',
        data : "urlupdate=" + $('#urlupdate').val()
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
            }


            else if(data=="exist"){
                swal({
                    title:"Exist!",
                    text:"Your Data Already Exist!",
                    type:"exist",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }


            else{

                swal({
                    title:"Unsuccessfull!",
                    text:"Record not updated!",
                    type:"error",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
            $('#urlupdate').val("");
            $('#sr_no').val("");
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/superadmin/SmsURL.jsp";
        }
    })
}

$("#resetbtn").click(function() {
 callToolTip122('url', 'destroy');
}).show();
