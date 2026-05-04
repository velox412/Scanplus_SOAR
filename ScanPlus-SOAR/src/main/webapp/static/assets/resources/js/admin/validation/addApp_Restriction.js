/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

$(document).ready(function() {
//alert("Shrankhala");
    $("#dataTable1").DataTable();

    var serviceUrl = "appRestrictionDetails";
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
                    title: "Application Name"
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
    
      else if (fieldName == "appname") {
        var errorMessage = "<span>Please Select Application Name<span>";
    }
     else if (fieldName == "application") {
        var errorMessage = "<span>Please Select Application Name<span>";
    }
    else if (fieldName == "cname") {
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


$('#mode_access').on('focusout', function() {
    var usertype = $('#mode_access').val();

    if (usertype.trim() == "") {
        callToolTip1('mode_access', 'show');
    }
    else{
        callToolTip1('mode_access', 'hide');
    }
});

$('#appname').on('focusout', function() {
    var usertype = $('#appname').val();

    if (usertype.trim() == "") {
        callToolTip1('appname', 'show');
    }
    else{
        callToolTip1('appname', 'hide');
    }
});

$('#cname').on('focusout', function () {
    var usertype = $('#pcname').val();

    if ($('#pcname').find(":selected").text() == "") {
        callToolTip1('cname', 'hide');
    }
    else if ($('#pcname').val() === "")
    {
        callToolTip1('cname', 'show');
    }
});

$('#application').on('focusout', function () {
    var usertype = $('#appname').val();

    if ($('#appname').find(":selected").text() == "") {
        callToolTip1('application', 'hide');
    }
    else if ($('#appname').val() === "")
    {
        callToolTip1('application', 'show');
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

$('#mode_access').on('focus', function() {
    callToolTip1('mode_access', 'destroy');
});
$('#appname').on('focus', function() {
    callToolTip1('appname', 'destroy');
});
$('#application').on('focus', function () {
    callToolTip1('application', 'destroy');
});
$('#cname').on('focus', function () {
    callToolTip1('cname', 'destroy');
});

var addAllowWebCheck = function() {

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
    
    
   var  branchchks = document.getElementsByName('appname');

    if(branchchks.length<0)
    {
        
    
       callToolTip1('webname', 'show');
        if (indexError == 0) {

        }       indexError = indexError + 1;
    }
    var selectedValues = [];
    $("#pcname :selected").each(function () {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip1('cname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }

    var selectedValues = [];
    $("#appname :selected").each(function () {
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

    var serviceUrl ="addApp_Restrict";
     $('#spinner1').show();
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        dataType:'json',
        data : "pcname=" + $('#pcname').val()
        + "&group_name=" + $('#group_name').val()
        +"&bname=" + $('#bname').val()
        +"&mode_access=" + $('#mode_access').val()
        +"&appname=" + $('#appname').val(),
  success: function(data) {  $('#spinner1').hide();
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
   }
    })
}

$("#submit-btn").click(function() {
    
    
    if(!addAllowWebCheck())
    {
        event.preventDefault();
    }else if(addAllowWebCheck())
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

        var serviceUrl="deleteAppRestriction";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/Parameters/AppRestriction.jsp";

            }
        });
    })
}
function update_appRetrict(id) {

    $.ajax({
        type : 'POST',
        url : 'updateAppRestrictionRow',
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



var updateAppRestrictCheck = function() {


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
    
if(!updateAppRestrictCheck())
    {
        event.preventDefault();
    }else if(updateAppRestrictCheck())
    {
        // alert("save function");
        updateDriveMonitoringSave();
    }    
    
}).show();



function updateDriveMonitoringSave() {

    $.ajax({

        type : 'POST',
        url : 'afterUpdateAppRestrict',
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
            window.location.href =base_url+"/admin/Parameters/AppRestriction.jsp";

        }
    })
}

$("#resetbtn").click(function() {
  
    callToolTip1('bname', 'destroy');
    callToolTip1('group_name', 'destroy');
    callToolTip1('pcname', 'destroy');
    callToolTip1('mode_access', 'destroy');
    callToolTip1('appname', 'destroy');
    callToolTip1('cname', 'destroy');
    callToolTip1('application', 'destroy');
    $('#mode_access').val("");
    $("#pcname option:selected").prop("selected", false);
    $("#pcname").multiselect('refresh');


    $("#appname option:selected").prop("selected", false);
    $("#appname").multiselect('refresh');
    multi1();
  $( "#branch_wise" ).show( "slow", function() {
        });
    brach_name();
    $( "#group_wise" ).hide( "fast", function() {
        });

}).show();