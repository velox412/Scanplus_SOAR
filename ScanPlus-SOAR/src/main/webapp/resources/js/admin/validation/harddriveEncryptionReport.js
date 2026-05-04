var callToolTip59 = function(fieldName, status) {
    if (fieldName == "FromDate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select From Date<span>";
    }
    else if (fieldName == "ToDate") {
        var errorMessage = "<span>Please Select To Date<span>";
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

$('#ToDate').on('focus', function() {
    callToolTip59('ToDate', 'destroy');
});

$('#FromDate').on('focus', function() {
    callToolTip59('FromDate', 'destroy');
});



function HWRscopeCheck()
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
                width: 400
            })
        return false;
    }
    }
    if ($('#ToDate').val().trim() === '') {
        callToolTip59('ToDate', 'show');
        indexError = indexError + 1;
    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}



$("#submit-btn").click(function() {
    if (!HWRscopeCheck())
    { 
      event.preventDefault();
   }else{
       console.log("inside else of HWReport");
   }

}).show();












$("#resetbtn").click(function() {
    callToolTip59('FromDate', 'destroy');

//    callToolTip59('usern', 'destroy');
    callToolTip59('ToDate', 'destroy');
//    $("#username option:selected").prop("selected", false);
//    $("#username").multiselect('refresh');
    $('#FromDate').val("");
//    $('#username').val("");
    $('#ToDate').val("");
   

}).show();