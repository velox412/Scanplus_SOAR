window.onload = function() {

    var getBranchName='getDeparmentss';

$.ajax({
    url :getBranchName,
        type : 'POST',
        dataType:'json'


}).done(function(data) {
//alert(data)
      var d = data;
     //alert(d);
       var length=d.length;
        var html ="'<option value='-1'>--Please Select--</option>'";
        
        for (var i = 0; i < length; i++) {

            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        //alert(html);
        document.getElementById("dep_name").innerHTML=html;
       // multi();
    });
    
    var getBranchName='getDeparmentEmp';

$.ajax({
    url :getBranchName,
        type : 'POST',
        dataType:'json'


}).done(function(data) {
//alert(data)
      var d = data;
     //alert(d);
       var length=d.length;
        var html ="<select id='demp' class='form-control'  data-toogle='tooltip' name='demp' ><option value=''>Please Select</option>";
        var html1 ="<select id='dhead' class='form-control'  data-toogle='tooltip' name='dhead' ><option value=''>Please Select</option>";
        
        for (var i = 0; i < length; i++) {

            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
    html1 += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        
        //alert(html);
        document.getElementById("demp").innerHTML=html;
        document.getElementById("dhead").innerHTML=html1;
       // multi();
    });
    
    



}
function getdeptDevice()
{
    var getBranchName='getDeparmentDevice';
  $.ajax({
    url :getBranchName,
        type : 'POST',
        dataType:'json',
        data:'dep_name='+$('#dep_name').val()


}).done(function(data) {
//alert(data)
      var d = data;
     //alert(d);
       var length=d.length;
        var html ="<select id='device'class='form-control'  data-toogle='tooltip' name='device' ><option value=''>Please Select</option>";
        
        for (var i = 0; i < length; i++) {

            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>'; 
        }
        //alert(html);
        document.getElementById("device").innerHTML=html;
       // multi();
    });  
}

function getdeptCode()
{
    var getBranchName='getDeparmentCode';
  $.ajax({
    url :getBranchName,
        type : 'POST',
        dataType:'json',
        data:'dep_name='+$('#dep_name').val()


}).done(function(data) {
//alert(data)
      var d = data;
     //alert(d);
       var length=d.length;
        var html ="<select id='device'class='form-control'  data-toogle='tooltip' name='device' ><option value=''>Please Select</option>";
        
        for (var i = 0; i < length; i++) {

            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        //alert(html);
        document.getElementById("device").innerHTML=html;
       // multi();
    });  
}



$('#submit_popup-btn').click(function()
{
    //alert("button clicked");
   
   if(!updatedeviceCheck())
    {
        event.preventDefault();

    }else if(updatedeviceCheck())
    {
          updateVendorEscalateSave();
    }
    }).show();
    
    
    var updatedeviceCheck = function() {

    indexError = 0;

   
  
    if ($('#dep_name').val().trim() === '') {
        callToolTip2('dep_name', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#demp').val().trim() === '') {
        callToolTip2('demp', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#device').val().trim() === '') {
        callToolTip2('device', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#dhead').val().trim() === '') {
        callToolTip2('dhead', 'show');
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
    
    function updateVendorEscalateSave() {
    //alert("button submitted");
    
    var getBranchName='raiseProcurement';
  $.ajax({
    url :getBranchName,
        type : 'POST',
        data:'dep_name='+$('#dep_name').val()+
              '&demp='+$('#demp').val()+
              '&depehead='+$('#dhead').val()+
              '&device='+$('#device').val(), 


}).done(function(data) {
    //alert(data);
if(data=="success"){
            swal({
                    title:"Successfull!",
                    text:"Request Raised",
                    type:"success",
                    width:350,
                    height:200,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10",
                     preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/ProcurementForm.jsp";
                    }

                })
            }

else if(data=="fail"){
            swal({
                    title:"Fail!",
                    text:"Request Failed",
                    type:"error",
                    width:350,
                    height:200,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10",
                     preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/ProcurementForm.jsp";
                    }

                })
            }
        
    });
    

    }


var callToolTip2 = function(fieldName, status){
   
  

    if(fieldName == "dep_name"){

        var errorMessage = "<span>Please Select Department Name<span>";
    }
    
    else if(fieldName == "demp"){

        var errorMessage = "<span>Please Select Department Employee<span>";
    }


    else if(fieldName == "device"){

        var errorMessage = "<span>Please Select Device<span>";
    }
    
        else if(fieldName == "depehead"){

        var errorMessage = "<span>Please Select Approver<span>";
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


$('#resetbtn').click(function()
{
    callToolTip2('dep_name', 'hide');
    callToolTip2('demp', 'hide');
    callToolTip2('device', 'hide');
    callToolTip2('depehead', 'hide');
    $("#dep_name").val("");
    $("#demp").val("");
    $("#device").val("");
     $("#depehead").val("");
    
    
    
})


$(function () {
console.log("before ajax");
    var serviceUrl = "procurementDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {


            console.log("data="+data);
            $("#dataTable1").DataTable({

                lengthChange : !1,
                "processing" : true,
                // "dom": 'rt',
                "pageLength" : 10,
                destroy: "true",
                data: data,
                columns: [
                {
                    title: "Actions",
                    bSortable:false
                },
                
                {
                    title: "Approve/Decline"
                },
                {
                    title: "Raise By"
                },
                {
                    title: "Department"
                },
                {
                    title: "Request Details"
                },
                {
                    title: "Date"
                },
                ],

                "oLanguage" : { // the caption next to the search box
                    "sSearch" : "Search:"
                },
                
            });


        });


});


function setStatus(sr_no)
{
    
      var getBranchName='updateStatus';
  $.ajax({
    url :getBranchName,
        type : 'POST',
        data:'sr_no='+sr_no, 


}).done(function(data) {
   
        if(data==null){

            $('#error').val("Data is not fount");

        }else{
            var userData=data.split("~");
            $('#srno').val(userData[0]);
            $('#raisedby').val(userData[1]);
            $('#department').val(userData[2]);
            $('#rdetails').val(userData[3]);
            $('#date').val(userData[4]);
            $('#approver').val(userData[5]);
            $("#modelstatus").modal("show");
        }
        
    });
    
}

function viewprocurement(sr_no)
{
    
      var getBranchName='updateStatus';
  $.ajax({
    url :getBranchName,
        type : 'POST',
        data:'sr_no='+sr_no, 


}).done(function(data) {
   
        if(data==null){

            $('#error').val("Data is not fount");

        }else{
            var userData=data.split("~");
            $('#srno1').val(userData[0]);
            $('#raisedby1').val(userData[1]);
            $('#department1').val(userData[2]);
            $('#rdetails1').val(userData[3]);
            $('#date1').val(userData[4]);
            $('#approver1').val(userData[5]);
            $("#modelview1").modal("show");
        }
        
    });
    
}
$("#update_comp_btn").click(function()
{
    
    
   var getBranchName='updateRequestStatus';
  $.ajax({
    url :getBranchName,
        type : 'POST',
        data:'srno='+$('#srno').val()+
              '&Status='+$('#Status').val()+
              '&department='+$('#department').val()+
              '&raisedby='+$('#raisedby').val()+
              '&approver='+$('#approver').val()+
              '&rdetails='+$('#rdetails').val(), 


}).done(function(data) {
    //alert(data)
   if(data=="success"){
            swal({
                    title:"Successfull!",
                    text:"Request Status Changed",
                    type:"success",
                    width:350,
                    height:200,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10",
                     preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/viewprocurementrequest.jsp";
                    }

                })
            }

else if(data=="fail"){
            swal({
                    title:"Fail!",
                    text:"Request Status change Failed",
                    type:"error",
                    width:350,
                    height:200,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10",
                     preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/viewprocurementrequest.jsp";
                    }

                })
            }
        
        
    }); 
})

function deleteprocurement(srno){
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

        var serviceUrl="delete_procurement";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/viewprocurementrequest.jsp";

            }
        });
    })
}