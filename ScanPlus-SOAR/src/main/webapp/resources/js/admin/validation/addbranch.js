//-------------------Branch Details------------------------
$(document).ready(function() {


    $("#dataTable1").DataTable();

    var serviceUrl = "branchDetails";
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
                    title: "Company Name"
                },
                {
                    title: "Branch Name"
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

var callToolTip3 = function(fieldName, status) {

    if (fieldName == "cname") {
        //$("#email").tooltip('destroy');


        var errorMessage = "<span>Please Select Company Name<span>";


    }else if (fieldName == "branch") {
        var errorMessage = "<span>Please Enter Branch Name<span>";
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
        callToolTip3('cname', 'show');
    }
    else{
        callToolTip3('cname', 'hide');
    }
});
$('#branch').on('focusout', function() {

    var usertype = $('#branch').val();

    if (usertype.trim() == "") {
        callToolTip3('branch','show');
       }else{
           callToolTip3('branch','hide');
       }
});

$('#cname').on('focus', function() {
    callToolTip3('cname', 'destroy');
});
$('#branch').on('focus', function() {
    callToolTip3('branch', 'destroy');
});




var addBranchCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#cname').val().trim() === '') {
        callToolTip3('cname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#branch').val().trim() === '') {
        callToolTip3('branch', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if(indexError > 0) {
        return false;

    } else {

        return true;
    }
}





var callToolTip4 = function(fieldName, status) {

   if (fieldName == "branchUpdate") {
        var errorMessage = "<span>Please Enter Branch Name<span>";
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



$('#branchUpdate').on('focusout', function() {

    var usertype = $('#branchUpdate').val();

    if (usertype.trim() == "") {
        callToolTip4('branchUpdate','show');
       }else{
           callToolTip4('branchUpdate','hide');
       }
});


$('#branchUpdate').on('focus', function() {
    callToolTip4('branchUpdate', 'destroy');

  
});




var updateBranchCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;


    if ($('#branchUpdate').val().trim() === '') {
        callToolTip4('branchUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if(indexError > 0) {
        return false;

    } else {

        return true;
    }
}

var addBranchSave = function() {
   // alert("add company")
    var serviceUrl ="addBranch";

   // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "cname=" + $('#cname').val()
        + "&branch=" + $('#branch').val()
    }).done(function(data){

     //  alert("data)")
         if(data=="success"){
                swal({
                    title:"Successfully!",
                    text:"Record Insert successfully!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }else{

                swal({
                    title:"Exist!",
                    text:"Data Already Exist!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
    });
}

$("#submit-btn").click(function() {

 if(!addBranchCheck())
    {
        event.preventDefault();

    }else if(addBranchCheck())
    {
        addBranchSave();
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

        var serviceUrl="delete_branch";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
               swal({
                    title: "Successful!",
                text: "Record Deleted Successfully",
                type: "success",
                width: 300,
                height: 200,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK"
                }).then(function(data) {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/AddBranch.jsp";
                });

            }
        });
    })
}


function update_branch(id) {
callToolTip3('cname', 'destroy');
      callToolTip3('branch','destroy');
    $.ajax({
        type : 'POST',
        url : 'updateBranchRow',
        data :'id='+id
    }).done(function(data) {
        //alert(data)
        if(data==null){

            $('#error').val("Data not found");

        }else{
            var userData=data.split("`");
            $('#cnameUpdate').val(userData[0]);

            $('#branchUpdate').val(userData[1]);

            $('#sr_no').val(userData[2]);
            $("#modelDriveMonitoring").modal("show");
        }


    });

}

$("#update_branch_btn").click(function() {


//if(updateBranchCheck())
//    {
//    updateDriveMonitoringSave();
//    }
if(!updateBranchCheck())
    {
       event.preventDefault();

    }else if(updateBranchCheck())
    {
        updateDriveMonitoringSave();
    }

}).show();



function updateDriveMonitoringSave() {
    $.ajax({

        type : 'POST',
        url : 'afterUpdateBranch',
        data : "cnameUpdate=" + $('#cnameUpdate').val()

        + "&branchUpdate=" + $('#branchUpdate').val()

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

            $('#branchUpdate').val("")

            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/AddBranch.jsp";

        }
    })
}

function checkBranch(branch)
{



    $.ajax({

        type : 'POST',
        url : 'checkBranch' ,
        data :"branch="+branch
    }).done(function(data) {

        if(data=="success")
        {
            //CompanyCheck();
            swal({
                title:"Exist!",
                text:"Branch Name Already Exist!",
                type:"success",
                width: 300


            })

            $('#branch').val(" ");

        }
        else
        {

    }
    });



}


 $("#resetbtn").click(function() {

    callToolTip3('cname', 'destroy');
      callToolTip3('branch','destroy');

}).show();
