/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


var callToolTip59 = function(fieldName, status) {
    if (fieldName == "groupname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please enter Group name<span>";
    }
    if (fieldName == "ipaddress") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please enter Ip Address<span>";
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
$('#groupname').on('focusout', function() {
    var usertype = $('#groupname').val();

    if (usertype.trim() == "") {
        callToolTip59('groupname', 'show');
    }
    else{
        callToolTip59('groupname', 'hide');
    }
});

$('#ipaddress').on('focusout', function() {
    var usertype = $('#ipaddress').val();

    if (usertype.trim() == "") {
        callToolTip59('ipaddress', 'show');
    }
    else{
        callToolTip59('ipaddress', 'hide');
    }
});







$('#ipaddress').on('focus', function() {
    callToolTip59('ipaddress', 'destroy');
});
$('#ipaddress').on('focus', function() {
    callToolTip59('ipaddress', 'destroy');
});



var addWhitelistCheck = function() {
    
    
    if ($('#groupname').val().trim() === '') {
        callToolTip59('groupname', 'show');
        if (indexError == 0) {
        //$('#lastName').focus();
        }
        indexError = indexError + 1;
    } else {

        indexError = 0;
    }
    
    if ($('#ipaddress').val().trim() === '') {
        callToolTip59('ipaddress', 'show');
        if (indexError == 0) {
        //$('#lastName').focus();
        }
        indexError = indexError + 1;
    } else {

        indexError = 0;
    }
   
    
    
    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}



var addWhitelistSave = function() {
    //  alert("add Remove company")
    var serviceUrl ="addnewBlack";

   
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "hash=" + $('#hash').val()
        + "&groupname=" + $('#groupname').val()
        + "&ipaddress=" + $('#ipaddress').val()
        + "&application=" + $('#application').val()
       
       
    }).done(function(msg) {
       
        });
}


$("#submit_black").click(function() {
    //alert("Check")
    if(addWhitelistCheck())
    {
        //  alert("Save")
        addWhitelistSave();
    }
}).show();

