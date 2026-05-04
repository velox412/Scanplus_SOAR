
$(function() {
  
    $("#dataTableStartXml").DataTable();

    var serviceUrl = "getReflectChangesList";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'



    })
    .done(
        function(data) {
           // console.log("SHITAL="+data);
           $("#dataTableStartXml").DataTable({

                lengthChange : !1,
                "processing" : true,
                // "dom": 'rt',
                "pageLength" : 10,
                data: data,
                columns: [
                  //  {
//                    title: "Edit"
//                },
//                {
//                    title: "Delete"
//                },
                 {
                    title: "Sr No"
                },
                {
                    title: "Branch Name"
                },
                {
                    title: "Computer Name"
                }
                ,
                {
                    title: "IP Address"
                }
                ,
                {
                    title: "Reflect Value"
                }


                ],

                            "oLanguage" : { // the caption next to the search box
                                "sSearch" : "Search:"
                            },
                          buttons : [ "copy","excel", "pdf", "colvis" ]
            });

         
        });
    $('#dataTableStartXml').dataTable().fnDestroy();
});


var callToolTip134 = function(fieldName, status) {



    if (fieldName == "branch_name") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }else if (fieldName == "computer") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Computer Name<span>";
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
        callToolTip134('branch_name', 'show');
    }
    else{
        callToolTip134('branch_name', 'hide');
    }
});
$('#computer').on('focusout', function() {
    var usertype = $('#computer').val();

    if (usertype.trim() == "") {
        callToolTip134('computer', 'show');
    }
    else{
        callToolTip134('computer', 'hide');
    }
});






$('#branch_name').on('focus', function() {
    callToolTip134('branch_name', 'destroy');
});
$('#computer').on('focus', function() {
    callToolTip134('computer', 'destroy');
});





var addXmlCheck = function() {

    //  alert("addThreadCheck ")
    indexError = 0;

    if ($('#branch_name').val().trim() === '') {
        callToolTip134('branch_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }

//    if ($('#computer').val().trim() === '') {
//        callToolTip134('computer', 'show');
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


       callToolTip134('computer', 'show');
        if (indexError == 0) {

        }       indexError = indexError + 1;
    }

    

  //  alert("indexError "+indexError)


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}



var addStartSave = function() {
  //  alert("addStartSave")
    var serviceUrl ="reflectsecureit";

    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "branch_name=" + $('#branch_name').val()
        + "&computer=" + $('#computer').val()
        
    }).done(function(data){
        //alert(data)
        if(data=="success"){
            swal("Successfull","Reflect Changes Successfully.","success")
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
      
        });
}

$("#submit-startxml-btn").click(function() {
//    if(addXmlCheck())
//    {

//        addStartSave();
//    }
 if(!addXmlCheck())
    {
        event.preventDefault();

    }else if(addXmlCheck())
    {
        addStartSave();
    }
}).show();



function deleteStartXMLValue(srno){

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

        var serviceUrl="deleteStartXmlValue";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/superadmin/ReflectSecureIT.jsp";

            }
        });
    })
}

function updateStartXMLValue(id) {


    $.ajax({
        type : 'POST',
        url : 'updateStartXmlValue',
        data :'id='+id
    }).done(function(data) {


        if(data==null){

            $('#error').val("Data is not fount");

        }else{

            var userData=data.split(",");

            $('#bnameupdate').val(userData[0]);
            $('#computerupdate').val(userData[1]);
             $('#restartvalue').val(userData[2]);
           
            $('#sr_no').val(userData[3]);
            $("#modelStartXmlUpdate").modal("show");
        }
    // }

    });

}

$("#update_startxml_btn").click(function() {
//    if(updateXmlCheck())
//    {
//        updateStartXmlUpdatemodify();
//    }
if(!updateXmlCheck())
    {
        event.preventDefault();

    }else if(updateXmlCheck())
    {
        updateStartXmlUpdatemodify();
    }
}).show();

var callToolTip135 = function(fieldName, status) {

     if (fieldName == "threadvalupdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Time<span>";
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






var updateXmlCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

//    if ($('#bnameupdate').val().trim() === '') {
//        callToolTip('bnameupdate', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//    else {
//
//        indexError = 0;
//    }
//    if ($('#computerupdate').val().trim() === '') {
//        callToolTip('computerupdate', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }
//    else {
//
//        indexError = 0;
//    }
   

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}

function updateStartXmlUpdatemodify() {


    var bname=$('#bnameupdate').val();
    var comp=$('#computerupdate').val();
  
    var srno=$('#sr_no').val();

    $.ajax({

        type : 'POST',
        url : 'modifyStartXmlUpdate',
        data :"bnameupdate="+bname+"&computerupdate="+comp+"&sr_no="+srno,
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
           
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/superadmin/ReflectSecureIT.jsp";
        }
    })
}

$("#resetbtn").click(function() {

    callToolTip134('branch_name', 'destroy');
    callToolTip134('computer', 'destroy');
    

}).show();