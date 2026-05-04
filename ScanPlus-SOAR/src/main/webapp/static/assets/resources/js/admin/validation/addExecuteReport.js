window.onload=function(){


 ////alert("branch ip");



 $.ajax({
                    url:"getReportBranch",  //action name of struts
                    type:"POST",
                   //dataType: 'json', 
                    
                    success: function(shital){
                        //alert("success list:"+shital);
                        var gethtml= '<option value=-1>--Please Select--</option>';
                          
                            var array = shital.split(',');
                            console.log("shital:"+shital);
                            var arr=JSON.parse(array);
                            console.log("arr:"+arr);
                            for(var i=0;i<arr.length-1;i++)
                            {
                               
                                gethtml=gethtml+'<option value="'+arr[i]+'">'+arr[i]+'</option>';
                                //alert(gethtml);
                                 
                            }
                            
                            $('#bname').html(gethtml);    
                            
                    }
                    
                
                });
                
                
                
                
                
////alert("for report fetch from form:"+$('#frDate').val());
////alert("for report fetch from form:"+$('#toDate').val());
////alert("for report fetch from form:"+$('#bname').val());
////alert("for report fetch from form:"+$('#ip').val());
//       $.ajax({
//                    url:"report",  //action name of struts
//                    type:"POST",
//                    dataType: 'json', 
//                     data : "frDate=" + $('#frDate').val()
//                + "&toDate=" + $('#toDate').val()
//                + "&bname=" + $('#bname').val()
//                + "&ip=" + $('#ip').val(),
//                    success: function(data22){
//                        ////alert("data22"+data22);
//                       
//                             $('#reportTable').DataTable({
//                "paging": true,
//                ScrollX: "true",
//                ScrollY: 350,
//                "info": false,
//                "lengthMenu": [[10, 50, 100, 500, 1000], [25, 50, 100, 500, "Max"]],
//                // "lengthMenu": [[10],[10]],
//                "pageLength": 10,
//                data: data22,
//            });
//                            
//                    },
//                    
//                
//                });
                
             //----------------------------------   
             
    //-------------------------------------------


};


function gotoReport()
{
    //alert("i m report");
       
    $('#frDate').val("");
    $('#toDate').val("");
    $('#bname').prop('selectedIndex', 0);
    $('#ip').prop('selectedIndex', 0);
      
    $.ajax({
                    url:"report",  //action name of struts
                    type:"POST",
                    dataType: 'json', 
                     data : "frDate=" + $('#frDate').val()
                + "&toDate=" + $('#toDate').val()
                + "&bname=" + $('#bname').val()
                + "&ip=" + $('#ip').val(),
                    success: function(data22){
                        //alert("from table fetch="+data22);
                       
                             $('#reportTable').DataTable({
                "paging": true,
                ScrollX: "true",
                ScrollY: 350,
                "info": false,
                "lengthMenu": [[10, 50, 100, 500, 1000], [10, 50, 100, 500, "Max"]],
                // "lengthMenu": [[10],[10]],
                "pageLength": 10,
                data: data22,
            });
                            
                    },
                    
                
                });
}

function getiIPName(){

////alert("in ip fetch")

$.ajax({
        url :'getiIPName',
        type : 'POST',
       // dataType:'json',
        data: "bname=" + $('#bname').val(),

  success:function(shital){
                        ////alert("success ip loaded");
                        var gethtml= '<option value=-1>--Please Select--</option>';
                          
                            var array = shital.split(',');
                            console.log("book:"+shital);
                            for(var i=0;i<array.length-1;i++)
                            {
                               
                                gethtml=gethtml+'<option value="'+array[i]+'">'+array[i]+'</option>';
                                //////alert("Hello");
                            }
                            
                            $('#ip').html(gethtml);    
                            
                    }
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