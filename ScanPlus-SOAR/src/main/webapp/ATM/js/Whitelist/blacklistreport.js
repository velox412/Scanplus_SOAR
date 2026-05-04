
var callToolTip1 = function(fieldName, status) {
    if (fieldName == "branchname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    else if (fieldName == "ipadd") {
        var errorMessage = "<span>Please Select Host Name<span>";
    }
    else if (fieldName == "FromDate") {
        var errorMessage = "<span>Please Select From Date<span>";
    }
    else if (fieldName == "ToDate") {
        var errorMessage = "<span>Please Select To Date<span>";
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

$('#branchname').on('focusout', function() {
    var usertype = $('#branchname').val();

    if (usertype.trim() == "") {
        callToolTip1('branchname', 'show');
    }
    else{
        callToolTip1('branchname', 'hide');
    }
});

$('#ipadd').on('focusout', function() {
    var usertype = $('#ipadd').val();

    if (usertype.trim() == "-1") {
      //  alert(usertype.trim())
        callToolTip1('ipadd', 'show');
    }
    else{
        callToolTip1('ipadd', 'hide');
    }
});



$('#FromDate').on('focusout', function() {
    var usertype = $('#FromDate').val();
   // alert(usertype.trim())
    if (usertype.trim() == "") { 
      //  alert(usertype.trim())
        callToolTip1('FromDate', 'show');
    }
    else{
        callToolTip1('FromDate', 'hide');
    }
});
$('#ToDate').on('focusout', function() {
    var usertype = $('#ToDate').val();

    if (usertype.trim() == "") {
        callToolTip1('ToDate', 'show');
    }
    else if(!usertype.trim() == ""){
       // alert("inside hide")
        callToolTip1('ToDate', 'hide');
    }
});



$('#branchname').on('focus', function() {
    callToolTip1('branchname', 'destroy');
});

$('#ipadd').on('focus', function() {
    callToolTip1('ipadd', 'destroy');
});
$('#FromDate').on('focus', function() {
    callToolTip1('FromDate', 'destroy');
});
$('#ToDate').on('focus', function() {
    callToolTip1('ToDate', 'destroy');
});


var hardEncypCheck = function() {

    indexError = 0;

    if ($('#branchname').val().trim() === '') {
        callToolTip1('branchname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#FromDate').val().trim() === '') {
      //  alert($('#FromDate').val().trim())
        callToolTip1('FromDate', 'show');
       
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
   
  
    
   
   
    var selectedValues = [];    
    $("#ipadd :selected").each(function(){
        selectedValues.push($(this).val()); 
    });
   
   
    if(selectedValues.toString()==='')
    {
       
        callToolTip1('ipadd', 'show');
        if (indexError == 0) {
        //$('#lastName').focus();
        }
        indexError = indexError + 1; 
            
    }
 
   
    if ($('#ToDate').val().trim() === '') {
        callToolTip1('ToDate', 'show');
        
        indexError = indexError + 1;
    }
  
  
    if (indexError > 0) {
        return false;

    } else {
        $('#spinner').show();
        return true;
    }

}






function multi(){
    $("#ipadd").multiselect({
        enableFiltering: true,
        includeSelectAllOption: true,
        buttonWidth:'400px',
         maxHeight: 200,
       
       
   
    });
     
}

function drives(getval){
{
    var str = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for(var i=0; i<str.length; i++)
    {
        if(str.charAt(i)==getval){
        }
        else{
            var html; 
            html += '<option value="' +str.charAt(i)+ '">' + str.charAt(i)
            + '</option>';
            document.getElementById("mount").innerHTML=html;
        
        }
    }
}
}
  
  $("#submit_Blacklist_report").click(function () {
  //alert("fhdfjgh")
  if(!hardEncypCheck()){
       event.preventDefault();
    } else if (hardEncypCheck())
    {
        return true;
//        addWhitelistSave();
    }
  
  
  });
  
  
$('#resetbtn').click(function()
{
    callToolTip1('FromDate', 'hide');
callToolTip1('ToDate', 'hide');
 callToolTip1('ipadd', 'hide');
 callToolTip1('branchname', 'hide');
 
 $('#ipadd').val("");
 $('#ToDate').val("");
 $('#FromDate').val("");
 $('#branchname').val("");
})        
        