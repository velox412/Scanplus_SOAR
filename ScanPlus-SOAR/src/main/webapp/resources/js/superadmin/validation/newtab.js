
$(function()  {

   // $("#dataTable1").DataTable();

    var serviceUrl = "getNewTab";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'
    })
    .done(
        function(data) {
           // console.log("SHITAL="+data);
             $("#dataTable1").DataTable({

                lengthChange : !1,
                "processing" : true,
                // "dom": 'rt',
                "pageLength" : 10,
                destroy: "true",
                data: data,
                columns: [
                    
                 {
                    title: "Delete"
                },
                 {
                    title: "Sr No"
                },
                {
                    title: "Application name"
                },
                {
                    title: "War Name"
                }
                ,
                {
                    title: "IP Address"
                }
                ,
                {
                    title: "Port"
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
//    $('#dataTable1').dataTable().fnDestroy();
});

var callToolTip129 = function(fieldName, status) {

    if (fieldName == "app") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Application Name<span>";
    }else if (fieldName == "war") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter War Name<span>";
    }
    else if (fieldName == "ipadd") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Ip Address<span>";
    }
    else if (fieldName == "port") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Port<span>";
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
$('#app').on('focusout', function() {
    var usertype = $('#app').val();

    if (usertype.trim() == "") {
        callToolTip129('app', 'show');
    }
    else{
        callToolTip129('app', 'hide');
    }
});
$('#war').on('focusout', function() {
    var usertype1 = $('#war').val();

    if (usertype1.trim() == "") {
        callToolTip129('war', 'show');
    }
    else{
        callToolTip129('war', 'hide');
    }
});
$('#ipadd').on('focusout', function() {
    var usertype2 = $('#ipadd').val();

    if (usertype2.trim() == "") {
        callToolTip129('ipadd', 'show');
    }
    else{
        callToolTip129('ipadd', 'hide');
    }
});
$('#port').on('focusout', function() {
    var usertype3 = $('#port').val();

    if (usertype3.trim() == "") {
        callToolTip129('port', 'show');
    }
    else{
        callToolTip129('port', 'hide');
    }
});

// ------------------ Update focusout ----------------------

$('#app').on('focusout', function() {
    var usertype = $('#app').val();

    if (usertype.trim() == "") {
        callToolTip129('app', 'show');
    }
    else{
        callToolTip129('app', 'hide');
    }
});
$('#war').on('focusout', function() {
    var usertype1 = $('#war').val();

    if (usertype1.trim() == "") {
        callToolTip129('war', 'show');
    }
    else{
        callToolTip129('war', 'hide');
    }
});
$('#ipadd').on('focusout', function() {
    var usertype2 = $('#ipadd').val();

    if (usertype2.trim() == "") {
        callToolTip129('ipadd', 'show');
    }
    else{
        callToolTip129('ipadd', 'hide');
    }
});
$('#port').on('focusout', function() {
    var usertype3 = $('#port').val();

    if (usertype3.trim() == "") {
        callToolTip129('port', 'show');
    }
    else{
        callToolTip129('port', 'hide');
    }
});


$('#app').on('focus', function() {
    callToolTip129('app', 'destroy');
});
$('#war').on('focus', function() {
    callToolTip129('war', 'destroy');
});
$('#ipadd').on('focus', function() {
    callToolTip129('ipadd', 'destroy');
});
$('#port').on('focus', function() {
    callToolTip129('port', 'destroy');
});





var addNewCheck = function() {

 
    indexError = 0;

    if ($('#app').val().trim() === '') {
        callToolTip129('app', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#war').val().trim() === '') {
        callToolTip129('war', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
    if ($('#ipadd').val().trim() === '') {
        callToolTip129('ipadd', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#port').val().trim() === '') {
        callToolTip129('port', 'show');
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



//var addNewSave = function() {
//
//    var serviceUrl ="newTab";
//
//    // alert(serviceUrl)
//    $.ajax({
//
//        type : 'POST',
//        url : serviceUrl,
//        data : "app=" + $('#app').val()
//        + "&war=" + $('#war').val()
//        + "&ipadd=" + $('#ipadd').val()
//        + "&port=" + $('#port').val()
//
//    }).done(function(msg){
//
//        });
//}

var addNewSave =  function() {
   var serviceUrl ="newTab";
//    var app=$('#app').val();
//    var war=$('#war').val();
//    var ipadd=$('#ipadd').val();
//    var port=$('#port').val();

    $.ajax({

        type : 'POST',
        url : serviceUrl ,
        data : "app=" + $('#app').val()
        + "&war=" + $('#war').val()
        + "&ipadd=" + $('#ipadd').val()
        + "&port=" + $('#port').val()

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
        $('#app').val("")
        $('#war').val("")
        $('#ipadd').val("")
        $('#port').val("")


    });
}


$("#submit-btn").click(function() {
    if(!addNewCheck())
    {
        event.preventDefault();
    }else if(addNewCheck())
        {
            addNewSave();
        }

}).show();


//-----------------------------Update Functions---------------------------------

$("#update_Manage_btn").click(function() {
 if(!updateManageCheck())
    {
        event.preventDefault();

    }else if(updateManageCheck())
    {
        updateManageSave();
    }
}).show();


var updateManageCheck = function() {

    indexError = 0;
    if ($('#appupdate').val().trim() === '') {
        callToolTipUpdate('appupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#warupdate').val().trim() === '') {
        callToolTipUpdate('warupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#ipupdate').val().trim() === '') {
        callToolTipUpdate('ipupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#portupdate').val().trim() === '') {
        callToolTipUpdate('portupdate', 'show');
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

function updateManage(id) {

    $.ajax({
        type : 'POST',
        url : 'updateManage',
        data :'id='+id
    }).done(function(data) {

        if(data==null){

            $('#error').val("Data is not fount");

        }else{
            var userData=data.split(",");
            $('#appupdate').val(userData[0]);
            $('#warupdate').val(userData[1]);
            $('#ipupdate').val(userData[2]);
            $('#portupdate').val(userData[3]);
            $('#sr_no').val(userData[4]);
            $("#modelManage").modal("show");
        }
    });

}
//
//function updateManageSave() {
//
//    $('#appupdate').val();
//    $('#warupdate').val();
//    $('#ipupdate').val();
//    $('#portupdate').val();
//    $('#sr_no').val();
//    $.ajax({
//        type : 'POST',
//        url : 'updateManageSave1',
//        data : "cname=" + $('#appupdate').val()
//        + "&address=" + $('#warupdate').val()
//        + "&contactno=" + $('#ipupdate').val()
//        + "&emailid=" + $('#portupdate').val()
//        + "&sr_no=" + $('#sr_no').val(),
//        success: function(data) {
//
//            if(data=="success"){
//                swal({
//                    title:"Successfully!",
//                    text:"Record Updated successfully!",
//                    type:"success",
//                    width: 300,
//                    showCancelButton:!0,
//                    confirmButtonClass:"btn btn-success",
//                    cancelButtonClass:"btn btn-danger m-l-10"
//                })
//            }
//
//
//            else if(data=="exist"){
//                swal({
//                    title:"Exist!",
//                    text:"Your Data Already Exist!",
//                    type:"exist",
//                    width: 300,
//                    showCancelButton:!0,
//                    confirmButtonClass:"btn btn-success",
//                    cancelButtonClass:"btn btn-danger m-l-10"
//                })
//            }
//
//
//            else{
//
//                swal({
//                    title:"Unsuccessfull!",
//                    text:"Record not updated!",
//                    type:"error",
//                    width: 300,
//                    showCancelButton:!0,
//                    confirmButtonClass:"btn btn-danger",
//                    cancelButtonClass:"btn btn-danger m-l-10"
//                })
//            }
//            $('#cnameupdate').val("")
//            $('#addressupdate').val("")
//            $('#contactnoupdate').val("")
//            $('#emailidupdate').val("")
//            $('#websiteupdate').val("")
//            var l = window.location;
//            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//            window.location.href =base_url+"/admin/AddCompany.jsp";
//        }
//    })
//}



function deleteManage(srno){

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

        var serviceUrl="deleteManage";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/superadmin/ManageNewTab.jsp";

            }
        });
    })
}

function checkAppName(app)
{



      $.ajax({

        type : 'POST',
        url : 'checkAppName' ,
        data :"app="+app
    }).done(function(data) {

       if(data=="success")
           {
               //CompanyCheck();
                  swal({
                    title:"Exist!",
                    text:"Application Number Already Exist!",
                    type:"success",
                    width: 300


                })

                $('#app').val(" ");


           }
           else
               {

               }
    });



}

function checkWarName(war)
{



      $.ajax({

        type : 'POST',
        url : 'checkWarName' ,
        data :"war="+war
    }).done(function(data) {

       if(data=="success")
           {
               //CompanyCheck();
                  swal({
                    title:"Exist!",
                    text:"War Name Already Exist!",
                    type:"success",
                    width: 300


                })

                $('#war').val(" ");

           }
           else
               {

               }
    });



}


function checkPort(port)
{
//alert(email)
      $.ajax({

        type : 'POST',
        url : 'checkPort' ,
        data :"port="+port
    }).done(function(data) {
//alert(data)
       if(data=="success")
           {
               //CompanyCheck();
                  swal({
                    title:"Exist!",
                    text:"Port Already Exist!",
                    type:"success",
                    width: 300


                })

                $('#port').val(" ");

           }
           else
               {

               }
    });
}
 $("#resetbtn").click(function() {

    callToolTip129('app', 'destroy');
     callToolTip129('war', 'destroy');
      callToolTip129('ipadd', 'destroy');
       callToolTip129('port', 'destroy');


}).show();