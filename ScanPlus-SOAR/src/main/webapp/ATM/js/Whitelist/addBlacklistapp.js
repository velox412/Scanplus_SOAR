
/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

function ValidateHashCode(hash)
{

    if (/^(?=.*[0-9])(?=.*[a-zA-Z])([a-zA-Z0-9]+)$/.test(hash)) {  
        return (true)  
    }  
    return (false)  
}


var callToolTip59 = function(fieldName, status) {
    if (fieldName == "branchname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select OEM<span>";
    }
    
    if (fieldName == "ipadd") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Host Name<span>";
    } 
    
    if (fieldName == "application") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Application Path<span>";
    }
    if (fieldName == "hash") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Hash (SHA-256)<span>";
    } if (fieldName == "iperror") {
      //  alert("hgfjhjhjhj")
        $("#hash").tooltip('destroy');
        fieldName = "hash";
        var errorMessage = "<span>Invalid Hash (SHA-256)<span>";
    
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

$('#branchname').on('focusout', function() {
    var usertype = $('#branchname').val();

    if (usertype.trim() == "") {
        callToolTip59('branchname', 'show');
    }
    else{
        callToolTip59('branchname', 'hide');
    }
});


$('#ipadd').on('focusout', function() {
    var usertype = $('#ipadd').val();

    if (usertype.trim() == "") {
        callToolTip59('ipadd', 'show');
    }
    else{
        callToolTip59('ipadd', 'hide');
    }
});



$('#application').on('focusout', function() {
    var usertype = $('#application').val();

    if (usertype.trim() == "") {
        callToolTip59('application', 'show');
    }
    else{
        callToolTip59('application', 'hide');
    }
});



$('#hash').on('focusout', function() {
    var usertype = $('#hash').val();

    if (usertype.trim() == "") {
        callToolTip59('hash', 'show');
    }else if (!ValidateHashCode(usertype)) {
       // alert("ghdghdghg ")
        callToolTip59('iperror', 'show');
    }
    else{
        callToolTip59('hash', 'hide');
    }
});



$('#branchname').on('focus', function() {
    callToolTip59('branchname', 'destroy');
});

$('#ipadd').on('focus', function() {
    callToolTip59('ipadd', 'destroy');
});
$('#application').on('focus', function() {
    callToolTip59('application', 'destroy');
});

$('#hash').on('focus', function() {
    callToolTip59('hash', 'destroy');
});

var addBlacklistCheck = function() {
    indexError=0;
    if ($('#branchname').val().trim() === '') {
        callToolTip59('branchname', 'show');
        if (indexError == 0) {
        //$('#lastName').focus();
        }
        indexError = indexError + 1;
    }
    
   
    var selectedValues = [];    
    $("#ipadd :selected").each(function(){
        selectedValues.push($(this).val()); 
    });
   
    
    
    
    if(selectedValues.toString()==='')
    {
       
        callToolTip59('ipadd', 'show');
        if (indexError == 0) {
        //$('#lastName').focus();
        }
        indexError = indexError + 1; 
            
    }
    
    if ($('#application').val().trim() === '') {
        callToolTip59('application', 'show');
        if (indexError == 0) {
        //$('#lastName').focus();
        }
        indexError = indexError + 1;
    } 
     
    if ($('#hash').val().trim() === '') {
        callToolTip59('hash', 'show');
        if (indexError == 0) {
        //$('#lastName').focus();
        }
        indexError = indexError + 1;
    }else if(!ValidateHashCode($('#hash').val().trim())) {
        indexError = indexError + 1;

    } 

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}



var addBlacklistlistSave = function() {
   
    $('#spinner').show();
    //$('#step1').hide();
    var serviceUrl ="addnewblacklistapp";
//alert($('#type').val())
   
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "hash=" + $('#hash').val()
        + "&branchname=" + $('#branchname').val()
        + "&application=" + $('#application').val()
        + "&ipadd=" + $('#ipadd').val(),
        
       
       
        success: function(data) {
     console.log (data)
     
            $("#submit_blacklist").show();   
            //$("#submit_White_load").hide();
            $('#spinner').hide();
            //$('#step1').show();
            if(data==="insert")
            {
                swal({
                    title:"Insert!",
                    text:"Record Insert Successfully",
                    //type:"success",
                    width: 300,
                
                    //showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
               
                        window.location.href =base_url+"/dashboard/AddAppBlacklist.jsp";
                    }
                   
                });
            }
            else if(data==="duplicate")
            {
                swal({
                    title:"Duplicate!",
                    text:"Duplicate Record",
                    //type:"warning",
                    width: 300,
                
                    //showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
               
                        window.location.href =base_url+"/dashboard/AddAppBlacklist.jsp";
                    }
                   
                });
            }
            else if(data==="failuree")
            {
                    
                swal({
                    title:"Fail!",
                    text:"Client Not Communicating",
                    type:"error",
                    width: 300,
                
                    //showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
               
                        window.location.href =base_url+"/dashboard/AddAppBlacklist.jsp";
                    }
                   
                })    
                    
            }
        
        }
    });
}


$("#submit_blacklist").click(function() {

    if(!addBlacklistCheck())
    {
        event.preventDefault();
    }else if(addBlacklistCheck())
    {
     //   $("#submit_blacklist").hide();   
       // $("#submit_White_load").show();
        addBlacklistlistSave();
    }
   
}).show();



$("#resetbtn").click(function() {
   
    callToolTip59('branchname', 'destroy');
    callToolTip59('ipadd','destroy');
    callToolTip59('application', 'destroy');
    callToolTip59('hash', 'destroy');
    
    $('#hash').val("");
       
    $('#application').val("");
    $('#ipadd').val("");
    $('#branchname').val("");
    getIPA();
    
}).show();