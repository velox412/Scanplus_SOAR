
$(function () {
    $("#dataTableXml").DataTable();

    var serviceUrl = "getxmlupdate";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
            // console.log("SHITAL="+data);
            $("#dataTableXml").DataTable({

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
                    title: "Computer Name"
                },
                {
                    title: "IP Address"
                }
                ,
                {
                    title: "Thread Value"
                }
                ],

                "oLanguage" : { // the caption next to the search box
                    "sSearch" : "Search:"
                },
                buttons : [ "copy","excel", "pdf", "colvis" ]
            });

        });
    $('#dataTableXml').dataTable().fnDestroy();
});


var callToolTipXml = function(fieldName, status) {



    if (fieldName == "branch_name") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }else if (fieldName == "computer") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Computer Name<span>";
    }
    else if (fieldName == "threadval") {
        //$("#email").tooltip('destroy');
        //        var errorMessage = "<spn>Please SELECT Thread Value<span>";
        var errorMessage = "<span>Please Select Thread Value<span>";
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
        callToolTipXml('branch_name', 'show');
    }
    else{
        callToolTipXml('branch_name', 'hide');
    }
});
$('#computer').on('focusout', function() {
    var usertype = $('#computer').val();

    if (usertype.trim() == "") {
        callToolTipXml('computer', 'show');
    }
    else{
        callToolTipXml('computer', 'hide');
    }
});


$('#threadval').on('focusout', function() {
    var usertype = $('#threadval').val();

    if (usertype.trim() == "") {
        callToolTipXml('threadval', 'show');
    }
    else{
        callToolTipXml('threadval', 'hide');
    }
});



$('#branch_name').on('focus', function() {
    callToolTipXml('branch_name', 'destroy');
});
$('#computer').on('focus', function() {
    callToolTipXml('computer', 'destroy');
});

$('#threadval').on('focus', function() {
    callToolTipXml('threadval', 'destroy');
});



var addXmlCheck = function() {

    indexError = 0;

    if ($('#branch_name').val().trim() === '') {
        callToolTipXml('branch_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }

//    if ($('#computer').val().trim() === '') {
//        callToolTip144('computer', 'show');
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


       callToolTipXml('computer', 'show');
        if (indexError == 0) {

        }       indexError = indexError + 1;
    }

    if ($('#threadval').val().trim() === '') {
        callToolTipXml('threadval', 'show');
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



var addXmlSave = function() {
    //  alert("addThreadTSave")
    var serviceUrl ="xmlupdate";

    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "branch_name=" + $('#branch_name').val()
        + "&computer=" + $('#computer').val()
        + "&threadval=" + $('#threadval').val()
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
        $('#threadval').val("")
        
    });
}

$("#submit-xml-btn").click(function() {
//    if(addXmlCheck())
//    {

//        addXmlSave();
    //}
    if(!addXmlCheck())
    {
        event.preventDefault();

    }else if(addXmlCheck())
    {
        addXmlSave();
    }
}).show();



function deleteXMLValue(srno){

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

        var serviceUrl="deleteXmlValue";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/superadmin/Xml_updation.jsp";

            }
        });
    })
}

function updateXMLValue(id) {


    $.ajax({
        type : 'POST',
        url : 'updateXmlValue',
        data :'id='+id
    }).done(function(data) {


        if(data==null){

            $('#error').val("Data is not fount");

        }else{

            var userData=data.split(",");
           
             var val1=0;
         //   alert(userData[2]);
            $('#bnameupdate').val(userData[0]);
            $('#computerupdate').val(userData[1]);
//            $('#threadvalupdate').val(userData[2]);
             var html ="";
          if(userData[2]==1)
              {
                  val1=0;
              }
              else
                  {
                    val1=1;
                  }
            html += '<option value="' +userData[2]+ '">' + userData[2]
            + '</option>';
       
         html += '<option value="' +val1+ '">' + val1
            + '</option>';

        document.getElementById("threadvalupdate").innerHTML=html;

            $('#sr_no').val(userData[3]);
            $("#modelXmlUpdate").modal("show");
        }
    // }

    });

}

$("#update_xml_btn").click(function() {
//    if(updateXmlCheck())
//    {
//        updateXmlUpdatemodify();
//    }
 if(!updateXmlCheck())
    {
        event.preventDefault();

    }else if(updateXmlCheck())
    {
        updateXmlUpdatemodify();
    }
}).show();

var callToolTipXml1 = function(fieldName, status) {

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



$('#threadvalupdate').on('focusout', function() {
    var usertype = $('#threadvalupdate').val();

    if (usertype.trim() == "") {
        callToolTipXml1('threadvalupdate', 'show');
    }
    else{
        callToolTipXml1('threadvalupdate', 'hide');
    }
});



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
    if ($('#threadvalupdate').val().trim() === '') {
        callToolTipXml1('threadvalupdate', 'show');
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

function updateXmlUpdatemodify() {

    var bname=$('#bnameupdate').val();
    var comp=$('#computerupdate').val();
    var thread=$('#threadvalupdate').val();
    var srno=$('#sr_no').val();

    $.ajax({

        type : 'POST',
        url : 'modifyXmlUpdate',
        data :"bnameupdate="+bname+"&computerupdate="+comp+"&threadvalupdate="+thread+"&sr_no="+srno,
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
            $('#threadvalupdate').val("")
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/superadmin/Xml_updation.jsp";
        }
    })
}

$("#resetbtn").click(function() {

    callToolTipXml('branch_name', 'destroy');
    callToolTipXml('computer', 'destroy');
    callToolTipXml('threadval', 'destroy');

}).show();