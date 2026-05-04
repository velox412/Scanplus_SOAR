$(document).ready(function() {
    listing();
});
function listing() {
    $(document).ready(function() {

        $("#dataTable1").DataTable();

        var serviceUrl = "webRestrictionDetails";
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
                        title: "Edit"
                    },
                     {
                        title: "Delete"
                    },
                     {
                        title: "Sr No"
                    },
                    {
                        title: "PC Name"
                    },
                     {
                        title: "IP Address"
                    },
                    {
                        title: "Website Name"
                    },
                     {
                        title: "Mode Of Access"
                    },
                    {
                        title: "Branch Name"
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
}

var callToolTip1 = function(fieldName, status) {
    if (fieldName == "bname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }else if (fieldName == "group_name") {
        var errorMessage = "<span>Please Select Group Name<span>";
    }else if (fieldName == "pcname") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }
    
   else if (fieldName == "mode_access") {
        var errorMessage = "<span>Please Select Mode Of Access<span>";
    }
    
      else if (fieldName == "webname") {
        var errorMessage = "<span>Please Select Website Name<span>";
    }  
    else if (fieldName == "computer") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }
    else if (fieldName == "application") {
        var errorMessage = "<span>Please Select Website Name<span>";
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


$('#computer').on('focusout', function () {
    var usertype = $('#pcname').val();

    if ($('#pcname').find(":selected").text() == "") {
        callToolTip1('computer', 'hide');
    }
    else if ($('#pcname').val() === "")
    {
        callToolTip1('computer', 'show');
    }
});

$('#application').on('focusout', function () {
    var usertype = $('#webname').val();

    if ($('#webname').find(":selected").text() == "") {
        callToolTip1('application', 'hide');
    }
    else if ($('#webname').val() === "")
    {
        callToolTip1('application', 'show');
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


$('#mode_access').on('focusout', function() {
    var usertype = $('#mode_access').val();

    if (usertype.trim() == "") {
        callToolTip1('mode_access', 'show');
    }
    else{
        callToolTip1('mode_access', 'hide');
    }
});

$('#webname').on('focusout', function() {
    var usertype = $('#webname').val();

    if (usertype.trim() == "") {
        callToolTip1('webname', 'show');
    }
    else{
        callToolTip1('webname', 'hide');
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
$('#computer').on('focus', function () {
    callToolTip1('computer', 'destroy');
});
$('#mode_access').on('focus', function() {
    callToolTip1('mode_access', 'destroy');
});
$('#webname').on('focus', function() {
    callToolTip1('webname', 'destroy');
});
$('#application').on('focus', function () {
    callToolTip1('webname', 'destroy');
});


var addWebRestrict = function() {

    indexError = 0;

    var radios = document.getElementsByName("branch");

 

  
    if(radios[0].checked == true) 
    {
        
        if ($('#bname').val().trim() === '') {
            //      alert("in check function in if");
            callToolTip1('bname', 'show');
            if (indexError == 0) {

            }
            indexError = indexError + 1;
        }
    }
    else 
    {
            
           
     
        if ($('#group_name').val().trim() === '') {
            //      alert("in check function in if");
            callToolTip1('group_name', 'show');
            if (indexError == 0) {

            }
            indexError = indexError + 1;
        }
   
    }
   

    var  branchchks = document.getElementsByName('pcname');

    if(branchchks.length<0)
    {
        
    
       callToolTip1('pcname', 'show');
        if (indexError == 0) {

        }       indexError = indexError + 1;
    }
    
   
     if ($('#mode_access').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('mode_access', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    
   var  branchchks = document.getElementsByName('webname');

    if(branchchks.length<0)
    {
        
    
       callToolTip1('webname', 'show');
        if (indexError == 0) {

        }       indexError = indexError + 1;
    }
    
    var selectedValues = [];
    $("#computer :selected").each(function () {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip1('computer', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }

    var selectedValues = [];
    $("#application :selected").each(function () {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip1('application', 'show');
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



var addAppRestrictionSave = function() {
//    alert("addAppRestrictionSave()..")
    var serviceUrl ="addWeb_Restrict";
     $('#spinner1').show();
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        dataType:'json',
        data : "pcname=" + $('#pcname').val()
        + "&group_name=" + $('#group_name').val()
        +"&bname=" + $('#bname').val()
        +"&mode_access=" + $('#mode_access').val()
        +"&webname=" + $('#webname').val(),
 success: function(data) {
             $('#spinner1').hide();
             listing();
//        alert(data)
            $('#external_usb').modal({
                show: true
            });
            var table = $("#external_usb_param").DataTable({
                'data': data,
                'paging': true,
                'destroy': true,
                'lenghchange': false,
            });
            
            callToolTip1('bname', 'destroy');
            callToolTip1('group_name', 'destroy');
            callToolTip1('pcname', 'destroy');
            callToolTip1('mode_access', 'destroy');
            callToolTip1('webname', 'destroy');
            callToolTip1('computer', 'destroy');
            callToolTip1('application', 'destroy');
            $('#bname').val("");
            $('#group_name').val("");
            $('#mode_access').val("");
            $("#pcname option:selected").prop("selected", false);
            $("#pcname").multiselect('refresh');

            $("#webname option:selected").prop("selected", false);
            $("#webname").multiselect('refresh');
          $( "#branch_wise" ).show( "slow", function() {
                });
            brach_name();
            $( "#group_wise" ).hide( "fast", function() {
                });
            
//            alert(data);
        }

    });
}

$("#submit-btn").click(function() {
    
    if(!addWebRestrict())
    {
        event.preventDefault();
    }else if(addWebRestrict())
    {
        // alert("save function");
       addAppRestrictionSave();
    }
   
    
}).show();



function deleteData_app_restrict(srno){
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
        $("#"+srno).show();
        var serviceUrl="deleteWebRestriction";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {
             $("#"+srno).hide();
            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/Parameters/Restrict_Website.jsp";

            }
        });
    })
}
function update_appRetrict(id) {

    $.ajax({
        type : 'POST',
        url : 'updateWebRestrictionRow',
        data :'id='+id
    }).done(function(data) {
        //alert(data)
        if(data==null){

            $('#error').val("Data not found");

        }else{
            var userData=data.split("`");
            $('#pcnameUpdate').val(userData[0]);
            $('#ipaddressupdate').val(userData[1]);
            $('#branchUpdate').val(userData[2]);
            $('#groupUpdate').val(userData[3]);
            $('#mode_access_update').val(userData[4]);
            $('#appname_update').val(userData[5]);

            $('#sr_no').val(userData[6]);
            $("#model_app").modal("show");
        }


    });

}




var callToolTip2 = function(fieldName, status) {
   
     if (fieldName == "mode_access_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Mode Of Access<span>";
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


$('#mode_access_update').on('focusout', function() {
    var usertype = $('#mode_access_update').val();

    if (usertype.trim() == "") {
        callToolTip2('mode_access_update', 'show');
    }
    else{
        callToolTip2('mode_access_update', 'hide');
    }
});




var updateWebRestrictCheck = function() {


    indexError = 0;

  
     if ($('#mode_access_update').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip2('mode_access_update', 'show');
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



$("#update_apprestrict_btn").click(function() {
    
if(!updateWebRestrictCheck())
    {
        event.preventDefault();
    }else if(updateWebRestrictCheck())
    {
        // alert("save function");
        updateDriveMonitoringSave();
    }    
    
    



}).show();



function updateDriveMonitoringSave() {

    $.ajax({

        type : 'POST',
        url : 'afterUpdateWebRestrict',
        data : "pcnameUpdate=" + $('#pcnameUpdate').val()
        + "&ipaddressupdate=" + $('#ipaddressupdate').val()
        + "&branchUpdate=" + $('#branchUpdate').val()
        + "&groupUpdate=" + $('#groupUpdate').val()
        + "&mode_access_update=" + $('#mode_access_update').val()
        + "&appname_update=" + $('#appname_update').val()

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
            $('#pcnameUpdate').val("")
            $('#ipaddressupdate').val("")
            $('#groupUpdate').val("")
            $('#branchUpdate').val("")
            $('#mode_access_update').val("")
            $('#appname_update').val("")

            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/Parameters/Restrict_Website.jsp";

        }
    })
}

$("#resetbtn").click(function() {
   
    callToolTip1('bname', 'destroy');
    callToolTip1('group_name', 'destroy');
    callToolTip1('pcname', 'destroy');
    callToolTip1('mode_access', 'destroy');
    callToolTip1('webname', 'destroy');
    callToolTip1('computer', 'destroy');
    callToolTip1('application', 'destroy');
    $('#bname').val("");
    $('#group_name').val("");
    $('#mode_access').val("");
    $("#pcname option:selected").prop("selected", false);
    $("#pcname").multiselect('refresh');
    
    $("#webname option:selected").prop("selected", false);
    $("#webname").multiselect('refresh');
  $( "#branch_wise" ).show( "slow", function() {
        });
    brach_name();
    $( "#group_wise" ).hide( "fast", function() {
        });
     

}).show();
