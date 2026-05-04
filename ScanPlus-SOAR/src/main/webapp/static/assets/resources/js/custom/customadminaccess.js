
$("#reset-prev").click(function () {

    if (!adminprevcheck())
    {
      //  alert("Im in reset");
        event.preventDefault();
    } else {
       // alert("Im in ");
        adminprev();
    }
    

}).show();

var adminprevcheck = function () {

    //  alert("insdie password check")
    indexError = 0;
     var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function (el) {
        values.push(el.value);
    });
   
   //alert(values.length)
    if ($('#adminnuser').val()=== '') {
        callToolTip13('adminnuser', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }    if ($('#atmuser').val() === '') {
        callToolTip13('atmuser', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#adminuser').val() === '') {
        callToolTip13('adminuser', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#atmpass').val() === '') {
        callToolTip13('atmpass', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#adminpass').val() === '') {
        callToolTip13('adminpass', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function (el) {
        values.push(el.value);
    });
    if(!values.length>0)
    {
        //alert("IN SWAL" )
        swal({
            text: "Please Select At Least One IP Address",
            width: 400
        })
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


var callToolTip13 = function (fieldName, status) {
//alert("inside calltooltip")
    if (fieldName == "atmuser") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select ATM User<span>";

    }
        if (fieldName == "adminuser") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Admin User<span>";

    }
    if (fieldName == "atmpass") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter ATM User Password<span>";

    }
    if (fieldName == "adminpass") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Admin User Password<span>";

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

$('#adminname').on('focusout', function () {
    var usertype = $('#adminname').val();

    if (usertype.trim() == "") {
        callToolTip13('adminname', 'show');
    }
    else {
        callToolTip13('adminname', 'hide');
    }
});


$('#adminname').on('focus', function () {
    callToolTip13('adminname', 'destroy');
});



$('#resetbtn').click(function ()
{
    callToolTip13('adminname', 'destroy');
   
})

$('#atmuser').on('focusout', function () {
    var usertype = $('#atmuser').val();

    if (usertype.trim() == "") {
        callToolTip13('atmuser', 'show');
    }
    else {
        callToolTip13('atmuser', 'hide');
    }
});


$('#adminuser').on('focusout', function () {
    var usertype = $('#adminuser').val();

    if (usertype.trim() == "") {
        callToolTip13('adminuser', 'show');
    }
    else {
        callToolTip13('adminuser', 'hide');
    }
});

$('#atmpass').on('focusout', function () {
    var usertype = $('#atmpass').val();

    if (usertype.trim() == "") {
        callToolTip13('atmpass', 'show');
    }
    else {
        callToolTip13('atmpass', 'hide');
    }
});

$('#adminpass').on('focusout', function () {
    var usertype = $('#adminpass').val();

    if (usertype.trim() == "") {
        callToolTip13('adminpass', 'show');
    }
    else {
        callToolTip13('adminpass', 'hide');
    }
});

$('#atmuser').on('focus', function () {
    callToolTip13('atmuser', 'destroy');
});

$('#adminuser').on('focus', function () {
    callToolTip13('adminuser', 'destroy');
});

$('#atmpass').on('focus', function () {
    callToolTip13('atmpass', 'destroy');
});

$('#adminpass').on('focus', function () {
    callToolTip13('adminpass', 'destroy');
});





$("#selectall55").click(function () {
    // alert("inside function")
    if (this.checked) {
        // Iterate each checkbox
        $(':checkbox').each(function () {
            this.checked = true;
        });
    }
    else
    {
        $(':checkbox').each(function () {
            this.checked = false;
        });
    }


});


$('#ResetBtn4').click(function ()
{
    
     $('.selek55').each(function () {
        this.checked = false;
    });
    
    $('.check2').each(function () {
        this.checked = false;     
    });
    
    callToolTip13('adminname', 'destroy');
    $('adminname').val("");
    
    callToolTip13('atmuser', 'destroy');
    $('atmuser').val("");
    
    callToolTip13('adminuser', 'destroy');
    $('adminuser').val("");
    
    callToolTip13('atmpass', 'destroy');
    $('atmpass').val("");
    
    callToolTip13('adminpass', 'destroy');
    $('adminpass').val("");
    
})

function checkStatus()
{
    if ($(this).prop("checked", false)) {
        $("#selectall55").prop("checked", false);
    }
    else {
        $("#selectall55").prop("checked", true);
    }

    if ($('.check2:checked').length == $('.check2').length) {
        $("#selectall55").prop("checked", true);
    }

}


