/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "groupDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'
    })
    .done(
        function(data) {
            console.log("group"+data);
          //  alert(data);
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
                    title: "Company Name"
                },
                {
                    title: "Group Name"
                }
                ],

                            "oLanguage" : { // the caption next to the search box
                                "sSearch" : "Search:"
                            },
                          buttons : [ "copy","excel", "pdf", "colvis" ]
            });


        });
    $('#dataTable1').dataTable().fnDestroy();
});


var callToolTip1 = function(fieldName, status) {
    if (fieldName == "group_name") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Group Name<span>";
    }else if (fieldName == "cname") {
        var errorMessage = "<span>Please Select Company Name<span>";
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
$('#cname').on('focusout', function() {
    var usertype = $('#cname').val();

    if (usertype.trim() == "") {
        callToolTip1('cname', 'show');
    }
    else{
        callToolTip1('cname', 'hide');
    }
});
$('#group_name').on('focusout', function() {
    var usertype = $('#group_name').val();

    if (usertype.trim() == "") {
        callToolTip1('group_name', 'show');
    }
    else{
        callToolTip1('group_name', 'hide');
    }
});

$('#cname').on('focus', function() {
    callToolTip1('cname', 'destroy');
});
$('#group_name').on('focus', function() {
    callToolTip1('group_name', 'destroy');
});


var addGroupCheck1 = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#cname').val().trim() === '') {
       
        callToolTip1('cname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
    if ($('#group_name').val().trim() === '') {
        callToolTip1('group_name', 'show');
  //      alert("in check function in if group");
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
var addGroupSave1 = function() {

    
    var serviceUrl ="addGroup";

 //   alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "cname=" + $('#cname').val()
        + "&group_name=" + $('#group_name').val()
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
        $('#cname').val("")
        $('#group_name').val("")
       
//        alert(msg)
//        if (msg.status === 'success') {
//
//            window.location.href ="addGroup";
//        } else {
//            alert("Check Again");
//        //window.location.href = getBaseURL() + "register/show";
//        }
    });
}

$("#submit-btn").click(function() {
 //   alert("on submit");
//    if(addGroupCheck())
//    {
//       // alert("save function");
//        addGroupSave();
//    }
 if(!addGroupCheck1())
    {
        event.preventDefault();

    }else if(addGroupCheck1())
    {
        addGroupSave1();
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

        var serviceUrl="delete_group";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/AddGroup.jsp";

            }
        });
    })
}


function update_branch(id) {

    $.ajax({
        type : 'POST',
        url : 'updateGroupRow',
        data :'id='+id
    }).done(function(data) {
    //    alert(data)
        if(data==null){

            $('#error').val("Data not found");

        }else{
            var userData=data.split("`");
            $('#cnameUpdate').val(userData[0]);

            $('#groupUpdate').val(userData[1]);

            $('#sr_no').val(userData[2]);
            $("#modelDriveMonitoring").modal("show");
        }


    });

}


var callToolTipp = function(fieldName, status) {
    if (fieldName == "groupUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Group Name<span>";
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

$('#groupUpdate').on('focusout', function() {
    var usertype = $('#groupUpdate').val();

    if (usertype.trim() == "") {
        callToolTipp('groupUpdate', 'show');
    }
    else{
        callToolTipp('groupUpdate', 'hide');
    }
});


$('#groupUpdate').on('focus', function() {
    callToolTipp('groupUpdate', 'destroy');
});


var updateGroupCheck2 = function() {

    //console.log(emailExistCheck());
    indexError = 0;
//alert("in check function");
    
   
    if ($('#groupUpdate').val().trim() === '') {
        callToolTipp('groupUpdate', 'show');
  //      alert("in check function in if group");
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


$("#update_branch_btn").click(function() {
// if(updateGroupCheck())
//    {
//    updateDriveMonitoringSave();
//    }

if(!updateGroupCheck2())
    {
        event.preventDefault();

    }else if(updateGroupCheck2())
    {
        updateDriveMonitoringSave3();
    }

}).show();




function updateDriveMonitoringSave3() {

//    $('#cnameupdate').val();
//    $('#addressupdate').val();
//    $('#contactnoupdate').val();
//    $('#emailidupdate').val();
//    $('#websiteupdate').val();
//    $('#sr_no').val();



    $.ajax({

        type : 'POST',
        url : 'afterUpdateGroup',
        data : "cnameUpdate=" + $('#cnameUpdate').val()

        + "&groupUpdate=" + $('#groupUpdate').val()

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
              else if(data=="duplication"){

                swal({
                    title:"Duplication!",
                    text:"Record Alreday Exits!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
            else{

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

            $('#groupUpdate').val("")

            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/AddGroup.jsp";

        }
    })
}
function checkGroup(group_name)
{



    $.ajax({

        type : 'POST',
        url : 'checkGroup' ,
        data :"group_name="+group_name
    }).done(function(data) {

        if(data=="success")
        {
            //CompanyCheck();
            swal({
                title:"Exist!",
                text:"Group Name Already Exist!",
                type:"success",
                width: 300


            })

            $('#group_name').val(" ");
             $('#groupUpdate').val(" ");

        }
        else
        {

    }

    });

}



$("#resetbtn").click(function() {
   
    callToolTip1('cname', 'destroy');
     callToolTip1('group_name', 'destroy');
      

}).show();
