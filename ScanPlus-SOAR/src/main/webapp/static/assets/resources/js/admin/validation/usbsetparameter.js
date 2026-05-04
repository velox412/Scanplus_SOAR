$("#submit-btn").click(function() {
    if (!validate()) {
        event.preventDefault();
    }
    else {
        $("#spinner1").show();
        $.ajax({
            url: 'usbsetparameter',
            type: 'post',
            dataType: 'json',
            data: 'pcname12=' + $("#pcname").val()
                    + '&modetype=' + $("#modetype").val()
                    + '&bname1=' + $("#bname").val(),
            success: function(data1) {
                $("#spinner1").hide();
//            alert(data1);
                $('#set_Parameter').modal({
                    show: true
                });
                var table = $("#set_Parameter_param").DataTable({
                    'data': data1,
                    'paging': true,
                    'destroy': true,
                    'lenghchange': false,
                });

                $('#bnamee').val("");
                $('#computer').val("");
                $('#modetype').val("");
                $("#bname option:selected").prop("selected", false);
                $("#bname").multiselect('refresh');
                brach_name(this.value);
                $("#pcname option:selected").prop("selected", false);
                $("#pcname").multiselect('refresh');
                getPcName(this.value);
                callToolTip231('modetype', 'destroy');
                callToolTip231('bnamee', 'destroy');
                callToolTip231('computer', 'destroy');
            }
        });
    }
});



$(document).ready(function() {
    brach_name();

});


//function validate() {
////
//    var indexError = 0;
////    if ($('#modetype').val().trim() === '') {
////        //   alert("insidepasswordcheck")
////        callToolTip231('modetype', 'show');
////        if (indexError == 0) {
////
////        }
////        indexError = indexError + 1;
////    }
//
//    var selectedValues = [];
//    $("#bnamee :selected").each(function() {
//        selectedValues.push($(this).val());
//    });
//
//    if (selectedValues.toString() === '')
//    {
//
//        callToolTip231('bnamee', 'show');
//        if (indexError == 0) {
//            //$('#lastName').focus();
//        }
//        indexError = indexError + 1;
//
//    }
//    if (indexError > 0) {
//        return false;
//
//    } else {
//        return true;
//    }
//
//
//
//
//
//}

function validate()
{
    indexError = 0;
    var selectedValues = [];
    $("#bnamee :selected").each(function() {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip231('bnamee', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }

    var selectedValues = [];
    $("#computer :selected").each(function() {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip231('computer', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }

    if ($('#modetype').val().trim() === '') {

        callToolTip231('modetype', 'show');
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

$('#bnamee').on('focusout', function() {
    var usertype = $('#bnamee').val();

    if ($('#bnamee').find(":selected").text() == "") {
        callToolTip231('bnamee', 'hide');
    }
    else if ($('#bnamee').val() === "")
    {
        callToolTip231('bnamee', 'show');
    }
});

$('#computer').on('focusout', function() {
    var usertype = $('#computer').val();

    if ($('#computer').find(":selected").text() == "") {
        callToolTip231('computer', 'hide');
    }
    else if ($('#computer').val() === "")
    {
        callToolTip231('computer', 'show');
    }
});


$('#modetype').on('focusout', function() {
//alert("Mode Type:"+$('#modetype').val())
    var usertype = $('#modetype').val();

    if (usertype.trim() == "") {
        callToolTip231('modetype', 'show');
    }
    else {
        callToolTip231('modetype', 'hide');
    }
});



$('#modetype').on('focus', function() {
    callToolTip231('modetype', 'destroy');
});

$('#bnamee').on('focus', function() {
    callToolTip231('bnamee', 'destroy');
});

$('#computer').on('focus', function() {
    callToolTip231('computer', 'destroy');
});


function multibranch() {
    $("#fieldNm").multiselect({
        includeSelectAllOption: true
    });

}

function getPcName() {

    var abc = $("#bname").val();

    $("#bname1").val(abc);
    $('#bname1').attr('value', abc);

    var getPcName = 'getPCNameParam111';

    $.ajax({
        url: getPcName,
        type: 'POST',
        data: "bname=" + $('#bname').val()

    }).done(function(data) {

        var d = data;

        var length = d.length;
        var d1;
        d1 = d.split(",");
        var html = " <select id='pcname' class='form-control' data-toogle='tooltip'  name='pcname' multiple='multiple' style='width:400px;' onchange='javascript:getbranchComputer();'>";

        for (var i = 0; i < d1.length - 1; i++) {
            var j = 0;
            html += '<option value="' + d1[i] + '">' + d1[i]
                    + '</option>';
        }
        document.getElementById("computer").innerHTML = html;
        multicust();
    });
}

function multicust() {
    $("#pcname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '400px',
        enableFiltering: true
    });

}

function getbranchComputer() {

    var abc1 = $("#pcname").val();

    $("#pcname12").val(abc1);
    $('#pcname12').attr('value', abc1);

    var a = $('#bname').val();
    var b = $('#pcname').val();
//alert("b: "+b)
    document.getElementById("bname1").value = a;
    document.getElementById("pcname12").value = b;
//     alert("branch: "+$('#bname').val());
//     alert("pcname: "+$('#pcname').val());
}

$("#resetbtn").click(function() {
//    alert("in js resetbtn onclick")
//    callToolTip231('oem', 'destroy');
//    callToolTip231('bname1', 'destroy');



    $('#bnamee').val("");
    $('#computer').val("");
    $('#modetype').val("");
    $("#bname option:selected").prop("selected", false);
    $("#bname").multiselect('refresh');
    brach_name(this.value);
    $("#pcname option:selected").prop("selected", false);
    $("#pcname").multiselect('refresh');
    getPcName(this.value);
    callToolTip231('modetype', 'destroy');
    callToolTip231('bnamee', 'destroy');
    callToolTip231('computer', 'destroy');
}).show();

//----------------Call ToolTip------------------
var callToolTip231 = function(fieldName, status) {


    if (fieldName == "bnamee") {

        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";

    }
    if (fieldName == "computer") {

        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Computer Name<span>";

    }
    if (fieldName == "modetype") {

        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Mode Type<span>";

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