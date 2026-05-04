$(document).ready(function() {
 //alert("datatableee");
  $("#dataTable1").DataTable();
    var serviceUrl = "departmentdeviceDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
            var a = $("#dataTable1").DataTable({
                            "lengthMenu": [[10, 50, 100, 500, 1000], [25, 50, 100, 500, "Max"]],
                            "pageLength": 10,
                            "info": false,
                            lengthChange: !1,
                            "processing": true,
                            "pageLength" : 10,
                                    data: data,
                columns: [
//                {
//                    title: "Edit"
//                },
                {
                    title: "Actions"
                },
                {
                    title: "Department Name"
                },
                 {
                    title: "Material Code"
                }

                ],

                "oLanguage" : { 
                    "sSearch" : "Search:"
                },
                buttons : [ "copy","excel", "pdf", "colvis" ]
            });
        });
    $('#dataTable1').dataTable().fnDestroy();
});

var callToolTip4 = function(fieldName, status){

    if (fieldName == "deptCode") {
        var errorMessage =  "<span>Please Select Department<span>";
    }else if(fieldName == "deviceName"){
        var errorMessage = "<span>Please Enter Device Name<span>";
    }
    else if(fieldName == "materialCode"){
        var errorMessage = "<span>Please Select Material<span>";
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
$('#deptCode').on('focusout', function() {

    var usertype = $('#deptCode').val();

    if (usertype.trim() == "") {
        callToolTip4('deptCode','show');
    }else{
        callToolTip4('deptCode','hide');
    }
});
$('#materialCode').on('focusout', function() {

    var usertype = $('#materialCode').val();

    if (usertype.trim() == "") {
        callToolTip4('materialCode','show');
    }else{
        callToolTip4('materialCode','hide');
    }
});

$('#deviceName').on('focusout', function() {

    var usertype = $('#deviceName').val();

    if (usertype.trim() == "") {
        callToolTip4('deviceName','show');
    }else{
        callToolTip4('deviceName','hide');
    }
});

$('#deptCode').on('focus', function() {
    callToolTip4('deptCode', 'destroy');
});
$('#materialCode').on('focus', function() {
    callToolTip4('materialCode', 'destroy');
});

$('#deviceName').on('focus', function() {
    callToolTip4('deviceName', 'destroy');
});


var addDepartmentCheck = function() {
    
    indexError = 0;
    
    if ($('#deptCode').val() === '') {
        callToolTip4('deptCode', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    if ($('#materialCode').val() === '') {
        callToolTip4('materialCode', 'show');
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



var addDepartmentSave = function() {
   
    var serviceUrl ="adddepartmentdevice";

    $.ajax({
        type : 'POST',
        url : serviceUrl,
        data : "deptCode=" + $('#deptCode').val()
                +"&materialCode=" + $('#materialCode').val()
                
    }).done(function(data){
        if(data=="success"){

            swal({
                title: "Successfully!",
                text: "Record Inserted successfully!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonText:
                'OK',
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/AddDepartmentDevice.jsp";
                },
                cancelButtonClass: "btn btn-danger m-l-10"

            })
        }
        
        else if(data=="exist")
        {
            swal("Exist","Your data Already Exist.","exist")

        }
        
        $('#deptName').val("");
        $('#deviceName').val("");
        $('#materialCode').val("");
        
       
    });
}

$("#submit-btn").click(function() {

    if(!addDepartmentCheck())
    {
        event.preventDefault();

    }else if(addDepartmentCheck())
    {
        addDepartmentSave();
    }
    
}).show();

function delete_departmentdevice(srno){
    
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

        var serviceUrl="delete_Department";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/AddDepartmentDevice.jsp";

            }
        });
    })
}


function update_departmentdevice(id) {
  //  alert("datatatat"+id);
    callToolTip4('bname', 'destroy');
    callToolTip4('deviceType', 'destroy');
    $.ajax({
        type : 'POST',
        url : 'updateDepartmentRow',
        data :'id='+id
    }).done(function(data) {
//alert("updateeeeeee"+data);
        if(data==null){

            $('#error').val("Data not found");

        }else{
            var userData=data.split("`");
            $('#deptUpdate').val(userData[0]);
            $('#mateUpdate').val(userData[1]);
            $('#sr_no').val(userData[2]);
            $("#modelDeviceType").modal("show");
        }

    });

}



var callToolTip5 = function(fieldName, status){

    if (fieldName == "deptUpdate") {
        var errorMessage =  "<span>Please Select Branch Name<span>";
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


var updateDeviceCheck = function() {

    indexError = 0;
   
    if ($('#deptUpdate').val() === '') {
        callToolTip5('deptUpdate', 'show');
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



//focus out

$('#deptUpdate').on('focusout', function() {

    var usertype = $('#deptUpdate').val();

    if (usertype.trim() == "") {
        callToolTip5('deptUpdate','show');
    }else{
        callToolTip5('deptUpdate','hide');
    }
});

$('#deptUpdate').on('focus', function() {
    callToolTip5('deptUpdate', 'destroy');
});


$("#update_deviceType_btn").click(function() {
    if(!updateDeviceCheck())
    {

        event.preventDefault();
    }
    else if(updateDeviceCheck())
    {

        updateDeviceTypeSave();
    }

}).show();

$("#resetbtn").click(function() {
   
    callToolTip4('deptCode', 'destroy');
    callToolTip4('deviceName', 'destroy');
    callToolTip4('materialCode', 'destroy');
     $('#deptCode').val("");
      $('#deviceName').val("");
      $('#materialCode').val("");
      
}).show();



$ (function() {
   
    var getDept='getDepartmentCode';
    $.ajax({
        url :getDept,
        type : 'POST',
        //dataType:'json'
}).done(function(data) {
 //  alert("data"+data)
      
//       var d = data.split(",");
//       var ind, ip, atmid, len;
//       var length=d.length-1;
//        var html =" <option value=''>--Select Department Name--</option>";
//        for (var i = 0; i < length; i++) {
//            ind = d[i].indexOf("~");
//            len = d[i].length;
//            ip = d[i].substring(0, ind);
//            atmid = d[i].substring(ind + 1, len);
//            console.log("ip" + ip+" atmid="+atmid)
//            console.log("index" + ind)
//            html += '<option value="' +d[i]+ '">'  + ip +' - '+ atmid
//            + '</option>';
//        }
//        document.getElementById("deptCode").innerHTML=html;
 

 var gethtml= '<option value=-1>--Please Select--</option>';
                          
                            var array = data.split(',');
                            var arr=JSON.parse(array);
                           // console.log("book:"+shital);
                            for(var i=0;i<arr.length-1;i++)
                            {
                               
                                gethtml=gethtml+'<option value="'+arr[i]+'">'+arr[i]+'</option>';
                                //alert("Hello");
                            }
                            
                            $('#deptCode').html(gethtml);    
    });
});


$ (function() {
    var getDept='getMaterialCode';
    $.ajax({
        url :getDept,
        type : 'POST',
        //dataType:'json'
}).done(function(data) {
  var gethtml= '<option value=-1>--Please Select--</option>';
                          
                            var array = data.split(',');
                            var arr=JSON.parse(array);
                           // console.log("book:"+shital);
                            for(var i=0;i<arr.length-1;i++)
                            {
                               
                                gethtml=gethtml+'<option value="'+arr[i]+'">'+arr[i]+'</option>';
                                //alert("Hello");
                            }
                            
                            $('#materialCode').html(gethtml);    
    });
});