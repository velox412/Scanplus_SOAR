window.onload = function() {

    var getBranchName='getDeparment';

$.ajax({
    url :getBranchName,
        type : 'POST',
        dataType:'json'


}).done(function(data) {
//alert(data)
      var d = data;
     //alert(d);
       var length=d.length;
        var html ="<select id='dep_name'class='form-control' onchange='getdeptDevice();'   data-toogle='tooltip' name='dep_name' ><option value=''>Please Select</option>";
        
        for (var i = 0; i < length; i++) {

            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        //alert(html);
        document.getElementById("dep").innerHTML=html;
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

    if ($('#note').val().trim() === '') {
        callToolTip2('note', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#Status').val().trim() === '') {
        callToolTip2('Status', 'show');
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
   
  

    if(fieldName == "note"){

        var errorMessage = "<span>Please Enter Note<span>";
    }
    else if(fieldName == "Status"){

        var errorMessage = "<span>Please Select Satus<span>";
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

$('#note').on('focusout', function() {
    var cname = $('#note').val();
    if (cname.trim() == "") {
        callToolTip2('note', 'show');
    }
    else{
        callToolTip2('note', 'hide');
    }
});

$('#Status').on('focusout', function() {
    var cname = $('#Status').val();
    if (cname.trim() == "") {
        callToolTip2('Status', 'show');
    }
    else{
        callToolTip2('Status', 'hide');
    }
});

$('#note').on('focus', function() {
    callToolTip2('note', 'destroy');
});
$('#Status').on('focus', function() {
    callToolTip2('Status', 'destroy');
});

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
//alert("before ajax");
    var serviceUrl = "purchaseDeatils";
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
                    title: "Approve/Decline"
                },
                {
                    title: "Raise By"
                },
                {
                    title: "Approver"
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
                window.location.href =base_url+"/admin/ProcurementForm.jsp";

            }
        });
    })
}


function viewprocurement(id) {
    
    $.ajax({
        type : 'POST',
        url : 'getprocurement',
        data :'id='+id
    }).done(function(data) {

        if(data==null){

            $('#error').val("Data not found");

        }else{
            var userData=data.split("`");
            $('#bnameUpdate').val(userData[0]);
            $('#deviceTypeUpdate').val(userData[1]);
            $('#sr_no').val(userData[2]);
            $("#modelDeviceType").modal("show");
        }

    });
}



function setStatus(sr_no)
{
var getBranchName='getPurchasDeatils';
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
            
            $('#note').val("");
            $('#Status').val("");
            
            callToolTip2('Status', 'destroy');
            callToolTip2('note', 'destroy');
        }
    });
}

//==========================================================================================================

$('#update_purchase_btn').click(function()
{
    //alert("button clicked");
   
   if(!updatedeviceCheck())
    {
        event.preventDefault();

    }else if(updatedeviceCheck())
    {
          updatePurchaseSave();
    }
    }).show();


 function updatePurchaseSave() {
    //alert("button submitted");
    
    var getBranchName='updatePurchase';
  $.ajax({
    url :getBranchName,
        type : 'POST',
        data:'raisedby='+$('#raisedby').val()+
              '&srno='+$('#srno').val()+
              '&department='+$('#department').val()+
              '&rdetails='+$('#rdetails').val()+
              '&date='+$('#date').val()+
              '&Status='+$('#Status').val()+ 
              '&note='+$('#note').val(), 
}).done(function(data) {
  
if(data=="success"){
            swal({
                    title:"Successfull!",
                    text:"Status Updated",
                    type:"success",
                    width:350,
                    height:200,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10",
                     preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                         window.location.href =base_url+"/admin/ViewPurchaseRequest.jsp";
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
                         window.location.href =base_url+"/admin/ViewPurchaseRequest.jsp";
                    }

                })
            }
        
    });
    

    }
