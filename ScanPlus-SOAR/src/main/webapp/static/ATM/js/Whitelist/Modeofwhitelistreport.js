/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



var callToolTip59 = function(fieldName, status) {
    if (fieldName == "FromDate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select From Date<span>";
    }
    else if (fieldName == "ToDate") {
        var errorMessage = "<span>Please Select To Date<span>";
    }
   else if (fieldName == "username") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Username<span>";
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

//focus out
$('#username').on('focusout', function() {
    var usertype = $('#username').val();

    if (usertype.trim() == "") {
        callToolTip59('username', 'show');
    }
    else {
        callToolTip59('username', 'hide');
    }
});



$('#FromDate').on('focusout', function() {
    var usertype = $('#FromDate').val();

    if (usertype.trim() == "") {
        callToolTip59('FromDate', 'show');
    }
    else {
        callToolTip59('FromDate', 'hide');
    }
});

$('#ToDate').on('focusout', function() {
    var usertype = $('#ToDate').val();

    if (usertype.trim() == "") {
        callToolTip59('ToDate', 'show');
    }
    else {
        callToolTip59('ToDate', 'hide');
    }
});




$('#username').on('focus', function() {
    callToolTip59('username', 'destroy');
});


$('#ToDate').on('focus', function() {
    callToolTip59('ToDate', 'destroy');
});

$('#FromDate').on('focus', function() {
    callToolTip59('FromDate', 'destroy');
});

function MWRscopeCheck()
{
    indexError = 0;

   
     if ($('#FromDate').val().trim() === '') {
        callToolTip59('FromDate', 'show');

        indexError = indexError + 1;
    }else  {

         var a = document.getElementById('FromDate').value;
    var b = document.getElementById('ToDate').value;
   


    if (Date.parse(a) > Date.parse(b)) {


       
        swal({
                text: "To Date should be Greater than From Date",
                width: 200
            })
        return false;
    }
    }
    if ($('#ToDate').val().trim() === '') {
        callToolTip59('ToDate', 'show');

        indexError = indexError + 1;
    }
    else if(!($('#ToDate').val().trim() === '')){
     var options = $('#username > option:selected');
        if (options.length == 0) {

            swal({
                text: "Please Select Username",
                width: 200
            })
            return false;
        }
//        var options = $('#type > option:selected');
//        if (options.length == 0) {
//            swal({
//                text: "Please Select Type",
//                width: 200
//            })
//            return false;
//        }
    }

// var selectedValues = [];    
//    $("#admin :selected").each(function(){
//        selectedValues.push($(this).val()); 
//    });
//   
//  alert( "multiselect: "+selectedValues.toString())
//   
//    if(selectedValues.toString()==='')
//    {
//       
//        callToolTip('admin', 'show');
//        if (indexError == 0) {
//        //$('#lastName').focus();
//        }
//        indexError = indexError + 1; 
//            
//    } 
//     var selectedValues = [];    
//    $("#home :selected").each(function(){
//        selectedValues.push($(this).val()); 
//    });
//   
//    alert(selectedValues.toString())
//   
//    if(selectedValues.toString()==='')
//    {
//       
//        callToolTip('home', 'show');
//        if (indexError == 0) {
//        //$('#lastName').focus();
//        }
//        indexError = indexError + 1; 
//            
//    }

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}


$("#submit_MWR").click(function() {
    if (!MWRscopeCheck())
    { 
        
       
      event.preventDefault();
   }else{
       console.log("inside else of HWReport");
   }



}).show();
   


window.onload = function() {
     //alert("rrrrrrrr");
    var getUsername='getUsernameMWR';
   
    $.ajax({

        url :getUsername,
        type : 'POST'


    }).done(function(data) {
       // alert(data)

        var pollingHost=data;
        var d = pollingHost.split(",");
        var length=d.length-1;
        var html =" <select class='form-control' style='height: 34px; width: 100%' tabindex='3' id='username' name='username' multiple='multiple' onchange= 'getUsername1(this.value)'>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }

        document.getElementById("usern").innerHTML=html;
       
        multi();

    });
 
} 

 
 

function multi(){
    $("#username").multiselect({
         buttonWidth:'100%',
        includeSelectAllOption: true,
       
    });
}

function getUsername1(username)
{
   
    
    var $sel = $("#username");
    var value = $sel.val();
   

    document.getElementById("username1").value=value;
//var text = $("option:selected",$sel).text(); 
//    
//    
//    alert(text)
}


