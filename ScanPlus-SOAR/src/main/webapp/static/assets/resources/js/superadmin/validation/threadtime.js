

$(function () {

    $("#dataTableThread").DataTable();

    var serviceUrl = "getthreadT";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
            // console.log("SHITAL="+data);
           $("#dataTableThread").DataTable({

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
                    title: " Computer Name"
                }
                ,
                {
                    title: "IP Address"
                }
                ,
                {
                    title: "Sleep Time"
                }
                ,
                {
                    title: "Milisecond"
                }

                ],

                "oLanguage" : { // the caption next to the search box
                    "sSearch" : "Search:"
                },
                buttons : [ "copy","excel", "pdf", "colvis" ]
            });

        });
    $('#dataTableThread').dataTable().fnDestroy();
});



var callToolTipThread = function(fieldName, status) {



    if (fieldName == "branch_name") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }else if (fieldName == "computer") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Computer Name<span>";
    }
    else if (fieldName == "time") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Time<span>";
    }
    else if (fieldName == "time_param") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Parameter<span>";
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
$('#branch_name').on('focusout', function() {
    var usertype = $('#branch_name').val();

    if (usertype.trim() == "") {
        callToolTipThread ('branch_name', 'show');
    }
    else{
        callToolTipThread ('branch_name', 'hide');
    }
});
$('#computer').on('focusout', function() {
    var usertype = $('#computer').val();

    if (usertype.trim() == "") {
        callToolTipThread ('computer', 'show');
    }
    else{
        callToolTipThread ('computer', 'hide');
    }
});


$('#time').on('focusout', function() {
    var usertype = $('#time').val();

    if (usertype.trim() == "") {
        callToolTipThread ('time', 'show');
    }
    else{
        callToolTipThread ('time', 'hide');
    }
});

$('#time_param').on('focusout', function() {
    var usertype = $('#time_param').val();

    if (usertype.trim() == "") {
        callToolTipThread ('time_param', 'show');
    }
    else{
       callToolTipThread ('time_param', 'hide');
    }
});

$('#branch_name').on('focus', function() {
   callToolTipThread ('branch_name', 'destroy');
});
$('#computer').on('focus', function() {
    callToolTipThread ('computer', 'destroy');
});

$('#time').on('focus', function() {
    callToolTipThread ('time', 'destroy');
});

$('#time_param').on('focus', function() {
    callToolTipThread ('time_param', 'destroy');
});

var addThreadTimeCheck = function() {

     
    indexError = 0;

    if ($('#branch_name').val().trim() === '') {
        callToolTipThread('branch_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }

//    if ($('#computer').val().trim() === '') {
//        callToolTipThread('computer', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//    else {
//
//        indexError = 0;
//    }
var  computer = document.getElementsByName('computer');

    if(computer.length<0)
    {


       callToolTipThread('computer', 'show');
        if (indexError == 0) {

        }       indexError = indexError + 1;
    }

    if ($('#time').val().trim() === '') {
        callToolTipThread('time', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }

    if ($('#time_param').val().trim() === '') {
        callToolTipThread('time_param', 'show');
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



var addThreadTSave = function() {

   
    $.ajax({

        type : 'POST',
        url :  'threadTVal',
        data : "branch_name=" + $('#branch_name').val()
        + "&computer=" + $('#computer').val()
        + "&time=" + $('#time').val()
        + "&time_param=" + $('#time_param').val()

    }).done(function(data){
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
        $('#branch_name').val("")
        $('#computer').val("")
        $('#time').val("")
        $('#time_param').val("")

        });
}

$("#submit-threadtime").click(function() {
//    if(addThreadTimeCheck())
//    {

//    addThreadTSave();
    //}
    if(!addThreadTimeCheck())
    {
        event.preventDefault();

    }else if(addThreadTimeCheck())
    {
        addThreadTSave();
    }
}).show();




function deleteThreadTime(srno){
    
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

        var serviceUrl="deleteThreadTime";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/superadmin/Thread_Time.jsp";

            }
        });
    })
}


function updateThreadTime(id) {


    $.ajax({
        type : 'POST',
        url : 'updateThreadsleepTime',
        data :'id='+id
    }).done(function(data) {


        if(data==null){

            $('#error').val("Data is not fount");

        }else{
            var userData=data.split(",");
            $('#bnameupdate').val(userData[0]);
            $('#computerupdate').val(userData[1]);
            $('#timeupdate').val(userData[2]);
            $('#time_paramupdate').val(userData[3]);
            $('#sr_no').val(userData[4]);
            $("#modelThreadTime").modal("show");
        }
    // }

    });

}

// update method for thread

$("#update_threadtime_btn").click(function() {
//    if(updateThreadTimeCheck())
//    {
//        updateThreadSaveTime();
//    }
 if(!updateThreadTimeCheck())
    {
        event.preventDefault();

    }else if(updateThreadTimeCheck())
    {
        updateThreadSaveTime();
    }
}).show();


var callToolTipThread1 = function(fieldName, status) {

     if (fieldName == "timeupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Time<span>";
    }
    else if (fieldName == "time_paramupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Parameter<span>";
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



$('#timeupdate').on('focusout', function() {
    var usertype = $('#timeupdate').val();

    if (usertype.trim() == "") {
        callToolTipThread1('timeupdate', 'show');
    }
    else{
        callToolTipThread1('timeupdate', 'hide');
    }
});

$('#time_paramupdate').on('focusout', function() {
    var usertype = $('#time_paramupdate').val();

    if (usertype.trim() == "") {
        callToolTipThread1('time_paramupdate', 'show');
    }
    else{
        callToolTipThread1('time_paramupdate', 'hide');
    }
});




var updateThreadTimeCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

   
    
    if ($('#timeupdate').val().trim() === '') {
        callToolTipThread1('timeupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
    if ($('#time_paramupdate').val().trim() === '') {
        callToolTipThread1('time_paramupdate', 'show');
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

function updateThreadSaveTime() {

    var bname=$('#bnameupdate').val();
    var comp=$('#computerupdate').val();
    var time=$('#timeupdate').val();
    var timepara=$('#time_paramupdate').val();
    var srno=$('#sr_no').val();

    $.ajax({

        type : 'POST',
        url : 'modifyThreadSaveTime',
        data :"bnameupdate="+bname+"&computerupdate="+comp+"&timeupdate="+time+"&time_paramupdate="+timepara+"&sr_no="+srno,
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
            $('#bnameupdate').val("")
            $('#computerupdate').val("")
            $('#timeupdate').val("")
            $('#time_paramupdate').val("")
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/superadmin/Thread_Time.jsp";
        }
    })
}

$("#resetbtn").click(function() {

    callToolTipThread('branch_name', 'destroy');
    callToolTipThread('computer', 'destroy');
    callToolTipThread('time', 'destroy');
    callToolTipThread('time_param', 'destroy');

}).show();