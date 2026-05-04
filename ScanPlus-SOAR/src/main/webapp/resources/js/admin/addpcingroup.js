/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "pcDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
            console.log("group"+data);
            //   alert(data);
            var a = $("#dataTable1").DataTable({
                lengthChange : !1,
                "processing" : true,
                // "dom": 'rt',
                "pageLength" : 10,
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
                    title: "Branch Name"
                },
                {
                    title: "PC Name"
                },
                {
                    title: "Group Name"
                },
                {
                    title: "IP Address"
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
    $('#dataTable1').dataTable().fnDestroy();
});


var callToolTip1 = function(fieldName, status) {
    if (fieldName == "group_name") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Group Name<span>";
    }else if (fieldName == "pcname") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }else if (fieldName == "bname") {
        var errorMessage = "<span>Please Select Branch Name<span>";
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
$('#bname').on('focusout', function() {
    var usertype = $('#bname').val();

    if (usertype.trim() == "") {
        callToolTip1('bname', 'show');
    }
    else{
        callToolTip1('bname', 'hide');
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
$('#pcname').on('focusout', function() {
    var usertype = $('#pcname').val();

    if (usertype.trim() == "") {
        callToolTip1('pcname', 'show');
    }
    else{
        callToolTip1('pcname', 'hide');
    }
});


$('#bname').on('focus', function() {
    callToolTip1('bname', 'destroy');
});
$('#pcname').on('focus', function() {
    callToolTip1('pcname', 'destroy');
});
$('#group_name').on('focus', function() {
    callToolTip1('group_name', 'destroy');
});


var addGroupCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;
    //alert("in check function");
    if ($('#pcname').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('pcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
    if ($('#bname').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('bname', 'show');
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
var addGroupSave = function() {
    //  alert("add pc in group");

    var serviceUrl ="addPcGroup";

    //    alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "pcname=" + $('#pcname').val()
        + "&group_name=" + $('#group_name').val()
        +"&bname=" + $('#bname').val()
    }).done(function(msg) {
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
    // alert("on submit");
//    if(addGroupCheck())
//    {
//        // alert("save function");
//        addGroupSave();
//    }
if(!addGroupCheck())
    {
        event.preventDefault();

    }else if(addGroupCheck())
    {
        addGroupSave();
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

        var serviceUrl="delete_PCIngroup";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/AddPcGroup.jsp";

            }
        });
    })
}


function update_branch(id) {

    $.ajax({
        type : 'POST',
        url : 'updatePcInGroupRow',
        data :'id='+id
    }).done(function(data) {
        //alert(data)
        if(data==null){

            $('#error').val("Data not found");

        }else{
          
            var userData=data.split("`");
           //  alert(userData[3]);
             //alert(userData[3])
            $('#pcUpdate').val(userData[0]);
            $('#pcnameUpdate').val(userData[1]);
            $('#bnameUpdate').val(userData[2]);
         //   $('#group_nameUpdte').val(userData[3]);
            $('#sr_no').val(userData[4]);
            $("#modelPCINGROUP").modal("show");



    $.ajax({
        type : 'POST',
        url : 'getGroupValues',
dataType:'json'
    }).done(function(data) {

      var d = data;
  //     alert(d);
       var length=d.length;
        var html =" <option value=''>--Please Select--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }

        document.getElementById("group_nameUpdte").innerHTML=html;

    });

        }


    });

}

var callToolTip2 = function(fieldName, status) {
    if (fieldName == "group_nameUpdte") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Group Name<span>";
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

$('#group_nameUpdte').on('focusout', function() {
    var usertype = $('#group_nameUpdte').val();

    if (usertype.trim() == "") {
        callToolTip2('group_nameUpdte', 'show');
    }
    else{
        callToolTip2('group_nameUpdte', 'hide');
    }
});



$('#group_nameUpdte').on('focus', function() {
    callToolTip2('group_nameUpdte', 'destroy');
});


var updateGroupCheck1 = function() {

    //console.log(emailExistCheck());
    indexError = 0;
    //alert("in check function");
   
 
    if ($('#group_nameUpdte').val()=== '') {
        callToolTip2('group_nameUpdte', 'show');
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





$("#update_pcingroup_btn").click(function() {
   

//if(updateGroupCheck())
//    {
//    updateDriveMonitoringSave();
//    }
if(!updateGroupCheck1())
    {
        event.preventDefault();

    }else if(updateGroupCheck1())
    {
        
        updateGroupSave();
    }

}).show();




function updateGroupSave() {

    $.ajax({

        type : 'POST',
        url : 'afterUpdatePCinGroup',
        data : "group_nameUpdate=" + $('#group_nameUpdte').val()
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
            $('#pcnameUpdate').val("")
            $('#pcUpdate').val("")
            $('#bnameUpdate').val("")
            $('#pcUpdate').val("")
            $('#group_nameUpdte').val("")

            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/AddPcGroup.jsp";

        }
    })
}
function checkGroup1(group_name)
{



    $.ajax({

        type : 'POST',
        url : 'checkGroup1' ,
        data :"group_name="+group_name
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

            $('#group_name').val(" ");

        }
        else
        {

    }
    });



}

$("#resetbtn").click(function() {
   
    callToolTip1('bname', 'destroy');
     callToolTip1('group_name', 'destroy');
      callToolTip1('pcname', 'destroy');
      

}).show();