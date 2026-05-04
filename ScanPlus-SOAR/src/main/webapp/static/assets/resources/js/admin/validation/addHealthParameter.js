/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "setParameterDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
           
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
                    title: "Parameter Type"
                },
                {
                    title: "Percentage"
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
                }
            //                          buttons : [ "copy","excel", "pdf", "colvis" ]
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
        var errorMessage = "<span>Please Select Computer name<span>";
    }
    else if (fieldName == "drive") {
        var errorMessage = "<span>Please Enter Drive(%)<span>";
    }
    
    else if (fieldName == "cpu") {
        var errorMessage = "<span>Please Enter CPU(%)<span>";
    }
    
    else if (fieldName == "ram") {
        var errorMessage = "<span>Please Enter RAM(%)<span>";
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

$('#drive').on('focusout', function() {
    var usertype = $('#drive').val();

    if (usertype.trim() == "") {
        callToolTip1('drive', 'show');
    }
    else{
        callToolTip1('drive', 'hide');
    }
});

$('#cpu').on('focusout', function() {
    var usertype = $('#cpu').val();

    if (usertype.trim() == "") {
        callToolTip1('cpu', 'show');
    }
    else{
        callToolTip1('cpu', 'hide');
    }
});


$('#ram').on('focusout', function() {
    var usertype = $('#ram').val();

    if (usertype.trim() == "") {
        callToolTip1('ram', 'show');
    }
    else{
        callToolTip1('ram', 'hide');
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

$('#pcname').on('focus', function() {
    callToolTip1('pcname', 'destroy');
});
$('#drive').on('focus', function() {
    callToolTip1('drive', 'destroy');
});

$('#cpu').on('focus', function() {
    callToolTip1('cpu', 'destroy');
});
$('#ram').on('focus', function() {
    callToolTip1('ram', 'destroy');
});

var addHealthCheck = function() {

    indexError = 0;

    var radios = document.getElementsByName("branch");

 

  
    if (radios[0].checked == true) 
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

        }
        indexError = indexError + 1;
    }
    
    
              
    if ($('#drive').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('drive', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
             
    if ($('#cpu').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('cpu', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
             
    if ($('#ram').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('ram', 'show');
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
var addParameterSave = function() {

    var serviceUrl ="addHelpParameter";
   
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "pcname=" + $('#pcname').val()
        + "&group_name=" + $('#group_name').val()
        +"&bname=" + $('#bname').val()
        +"&drive=" + $('#drive').val()
        +"&cpu=" + $('#cpu').val()
        +"&ram=" + $('#ram').val(),
        success: function(data) {
         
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
            }
            
            else if(data=="update"){
                swal({
                    title:"Successfully!",
                    text:"Record Update successfully!",
                    type:"success",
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
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
    
        }
    })
}

$("#submit-btn").click(function() {
    // alert("on submit");
    
    
    if(!addHealthCheck())
    {
        event.preventDefault();
    }else  if(addHealthCheck())
    {
    
        addParameterSave();
    }
}).show();






function deleteData_Health(srno){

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

        var serviceUrl="deleteHealthParameter";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/Parameters/HealthParameter.jsp";

            }
        });
    })
}



function updateHealth(id) {
    var str1="RAM";
    var str2="CPU";
    var str3="Drives";
    $.ajax({
        type : 'POST',
        url : 'updateHealthGetRow',
        data :'id='+id
    }).done(function(data) {

        if(data==null){

            $('#error').val("Data is not fount");

        }else{
            var userData=data;
            // alert(userData)
            userData=data.split("`");
            $('#pcnameUpdate').val(userData[0]);
            $('#ipaddressupdate').val(userData[1]);
            $('#branchUpdate').val(userData[2]);
            $('#groupUpdate').val(userData[3]);
            if(userData[4]==str1)
            {
                $('#ram_update').val(userData[5]);
                $('#cpu_update').val("");
                $('#drive_update').val("");
                $( "#ram_qwerty" ).show( "fast", function() {
                    //  alert("Hiiiiii")
                    });
                $( "#cpu_qwerty" ).hide( "fast", function() {
                    //  alert("Hiiiiii")
                    });
                $( "#drive_qwerty" ).hide( "fast", function() {
                    // alert("Hiiiiii")
                    });

               
            }
            else if(userData[4]==str2)
            {
                $('#cpu_update').val(userData[5]);
                $('#drive_update').val("");
                $('#ram_update').val("");
                $( "#cpu_qwerty" ).show( "fast", function() {
                    //  alert("Hiiiiii")
                    });
                $( "#drive_qwerty" ).hide( "fast", function() {
                    // alert("Hiiiiii")
                    });
                $( "#ram_qwerty" ).hide( "fast", function() {
                    // alert("Hiiiiii")
                    });
            }
            else if(userData[4]==str3)
            {
                $('#drive_update').val(userData[5]);
                $('#cpu_update').val("");
                $('#ram_update').val("");
                $( "#drive_qwerty" ).show( "fast", function() {
                    //  alert("Hiiiiii")
                    });
                $( "#ram_qwerty" ).hide( "fast", function() {
                    //alert("Hiiiiii")
                    });
                $( "#cpu_qwerty" ).hide( "fast", function() {
                    //alert("Hiiiiii")
                    });
            }

            //alert(userData[6])

            $('#sr_no_up').val(userData[6]);

            $("#modelHealthParameter").modal("show");
        }
    // }

    });

}

function updateHealthParameterSave() {
   
    //alert( "&sr_no_up=" + $('#sr_no_up').val())
    $.ajax({

        type : 'POST',
        url : 'afterUpdateHealthParameter',
        data : "pcnameUpdate=" + $('#pcnameUpdate').val()
        + "&ipaddressupdate=" + $('#ipaddressupdate').val()
        + "&branchUpdate=" + $('#branchUpdate').val()
        + "&groupUpdate=" + $('#groupUpdate').val()
        + "&drive_update=" + $('#drive_update').val()
        + "&cpu_update=" + $('#cpu_update').val()
        + "&ram_update=" + $('#ram_update').val()
        + "&sr_no_up=" + $('#sr_no_up').val(),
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
            $('#drive_update').val("")
            $('#cpu_update').val("")
            $('#ram_update').val("")
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/Parameters/HealthParameter.jsp";

        }
    })
}




var callToolTip2 = function(fieldName, status) {
   
    if (fieldName == "drive_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Drive(%)<span>";
    }
    
    else if (fieldName == "cpu_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter CPU(%)<span>";
    }
    
    else if (fieldName == "ram_update") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter RAM(%)<span>";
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


$('#drive_update').on('focusout', function() {
    var usertype = $('#drive_update').val();

    if (usertype.trim() == "") {
        callToolTip2('drive_update', 'show');
    }
    else{
        callToolTip2('drive_update', 'hide');
    }
});

$('#cpu_update').on('focusout', function() {
    var usertype = $('#cpu_update').val();

    if (usertype.trim() == "") {
        callToolTip2('cpu_update', 'show');
    }
    else{
        callToolTip2('cpu_update', 'hide');
    }
});
  
  
$('#ram_update').on('focusout', function() {
    var usertype = $('#ram_update').val();

    if (usertype.trim() == "") {
        callToolTip2('ram_update', 'show');
    }
    else{
        callToolTip2('ram_update', 'hide');
    }
});





var updateParamCheck = function() {


    indexError = 0;

  
    if ($('#drive_update').val().trim() !== '') {
        //      alert("in check function in if");
        callToolTip2('drive_update', 'show');
        if (indexError == 0) {

        }
        indexError = 0;
    }
    
    else if ($('#cpu_update').val().trim() !== '') {
        //      alert("in check function in if");
        callToolTip2('cpu_update', 'show');
        if (indexError == 0) {

        }
        indexError = 0;
    }
    
        
    else if ($('#ram_update').val().trim() !== '') {
        //      alert("in check function in if");
        callToolTip2('ram_update', 'show');
        if (indexError == 0) {

        }
        indexError = 0;
    } 
    
    else
    {
        indexError = indexError + 1;
    }
   
   
    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

  
}









$("#update_HealthParameter_btn").click(function() {


   
    if(!updateParamCheck())
    {
        event.preventDefault();
    }else if(updateParamCheck())
    {
         
        updateHealthParameterSave();

    }

    
}).show();

$("#resetbtn").click(function() {
   
    callToolTip1('bname', 'destroy');
    callToolTip1('group_name', 'destroy');
    callToolTip1('pcname', 'destroy');
    callToolTip1('drive', 'destroy');
    callToolTip1('cpu', 'destroy');
    callToolTip1('ram', 'destroy');
    
    $( "#branch_wise" ).show( "slow", function() {
        });
    brach_name();
    $( "#group_wise" ).hide( "fast", function() {
        });
     

}).show();