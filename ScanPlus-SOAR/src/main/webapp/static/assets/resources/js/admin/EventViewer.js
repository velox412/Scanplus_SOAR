


window.onload=function(){
 
 $("#tbl").hide();
 

multiPC();


 $.ajax({
                    url:"getWindowEventReportBranch",  //action name of struts
                    type:"POST",
                   //dataType: 'json', 
                    
                    success: function(shital){
                     
                        var gethtml= '';
                          
                            var array = shital.split(',');
                            console.log("shital:"+shital);
                            var arr=JSON.parse(array);
                            console.log("arr:"+arr);
                            for(var i=0;i<arr.length-1;i++)
                            {
                               
                                gethtml=gethtml+'<option value="'+arr[i]+'">'+arr[i]+'</option>';
                            
                                 
                            }
                            
                            $('#bname').html(gethtml);  
                             multi();
                            
                    }
                    
                
                });
                
                
       function multi() {


    $("#bname").multiselect({
        
        includeSelectAllOption: true,
        buttonWidth: '415px',
        maxHeight: 150,
        enableFiltering: true
       
    });
    
}           
                
 
};


function gotoReport()
{
    $("#frm").hide();
    $("#tbl").show();
  
    $.ajax({
                    url:"reportWindowEvent",  //reportUSB
                    type:"POST",
                    dataType: 'json', 
                     data : "frDate=" + $('#frDate').val()
                + "&toDate=" + $('#toDate').val()
                + "&bname=" + $('#bname').val()
                + "&ip=" + $('#ip').val()
                + "&event=" + $('#event').val(),
                    success: function(data22){
                        //alert(("from table fetch="+data22);
                       
                             $('#reportTable').DataTable({
                "paging": true,
                ScrollX: "true",
                ScrollY: 350,
                "info": false,
                "lengthMenu": [[10, 50, 100, 500, 1000], [10, 50, 100, 500, "Max"]],
                 "lengthMenu": [[10],[10]],
                "pageLength": 10,
                data: data22,
            });
                            
                    },
                    
                
                });
}



var callToolTip4 = function(fieldName, status) {

    if (fieldName == "frDate") {
        var errorMessage = "<span>Please Select From Date<span>";
    }
    else if (fieldName == "toDate") {
        var errorMessage = "<span>Please Select To Date<span>";
    }
    else if (fieldName == "bname") {
        var errorMessage = "<span>Please Enter Branch Name<span>";
    }
     else if (fieldName == "ip") {
        var errorMessage = "<span>Please Enter IP-Address<span>";
    }
    
    
    

    $("#" + fieldName).tooltip({
        trigger: 'manual',
        placement: 'top',
        title: errorMessage,
        animation: true,
        delay: 1000,
        html: true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }
}

      
      
      
$('#frDate').on('focusout', function() {

    var usertype = $('#frDate').val();

    if (usertype.trim() == "") {
        callToolTip4('frDate', 'show');
    } else {
        callToolTip4('frDate', 'hide');
    }
});






$('#toDate').on('focusout', function() {

    var usertype = $('#toDate').val();

    if (usertype.trim() == "") {
        callToolTip4('toDate', 'show');
    } else {
        callToolTip4('toDate', 'hide');
    }
});

$('#bname').on('focusout', function() {

    var usertype = $('#bname').val();

    if (usertype.trim() == "") {
        callToolTip4('bname', 'show');
    } else {
        callToolTip4('bname', 'hide');
    }
});

$('#ip').on('focusout', function() {

    var usertype = $('#ip').val();

    if (usertype.trim() == "") {
        callToolTip4('ip', 'show');
    } else {
        callToolTip4('ip', 'hide');
    }
});


$('#frDate').on('focus', function() {
    callToolTip4('ActivName', 'destroy');
});
$('#toDate').on('focus', function() {
    callToolTip4('ActivComm', 'destroy');
});
$('#bname').on('focus', function() {
    callToolTip4('ActivSubComm', 'destroy');
});
$('#ip').on('focus', function() {
    callToolTip4('ActivSubComm', 'destroy');
});
 

$("#resetbtn").click(function() {

    callToolTip4('frDate', 'destroy');
    $('#frDate').val("");

    callToolTip4('toDate', 'destroy');
    $('#toDate').val("");

    callToolTip4('bname', 'destroy');
    $('#bname').prop('selectedIndex', 0);

    callToolTip4('ip', 'destroy');
    $('#ip').prop('selectedIndex', 0);

}).show();



function showDeviceName(branchname) 
{
    
   
 var branchvalues =$('#bname').val();



    if (branchvalues === "ALL") {
        
      
       var html = "";
            html += "";
        document.getElementById("ip").innerHTML = html;
        multiPC();
    }
    else {


        
     
        $.ajax({
        url :'getWindowEventPC',  //getUSBPC
        type : 'POST',
      
        data: 'branchvalues=' + branchvalues,

  success:function(shital){
                     
                        var gethtml= '';
                          
                            var array = shital.split(',');
                            console.log("book:"+shital);
                            for(var i=0;i<array.length-1;i++)
                            {
                               
                                gethtml=gethtml+'<option value="'+array[i]+'">'+array[i]+'</option>';
                              
                            }
                            $("#ip").multiselect('destroy');
                          
                            $('#ip').html(gethtml);  
                         
                            multiPC();
                           
                    }
                    });

    }
}


function multiPC() {


    $("#ip").multiselect({
        
        includeSelectAllOption: true,
        buttonWidth: '415px',
        maxHeight: 150,
        enableFiltering: true
       
    });
    
}   