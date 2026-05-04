/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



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

$('#branchname').on('focusout', function() {
    var usertype = $('#branchname').val();

    if (usertype.trim() == "") {
        callToolTip1('branchname', 'show');
    }
    else {
        callToolTip1('branchname', 'hide');
    }
});

$('#ipadd').on('focusout', function() {
    var usertype = $('#ipadd').val();

    if (usertype.trim() == "-1") {
        //  alert(usertype.trim())
        callToolTip1('ipadd', 'show');
    }
    else {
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
    else {
        callToolTip1('FromDate', 'hide');
    }
});
$('#ToDate').on('focusout', function() {
    var usertype = $('#ToDate').val();

    if (usertype.trim() == "") {
        callToolTip1('ToDate', 'show');
    }
    else if (!usertype.trim() == "") {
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

    //console.log(emailExistCheck());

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
    } else {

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
    $("#ipadd :selected").each(function() {
        selectedValues.push($(this).val());
    });

    //alert('ipaddress:='+selectedValues.toString());

    if (selectedValues.toString() === '')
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



window.onload = function() {

    var getBranch = 'getBranchnames';

    $.ajax({
        type: 'POST',
        url: getBranch,
        success: function(data) {

            //  alert( "hiiihgfhjgjgfjgfj@@@@@@@@@@"+data);
            var pollingHost = data;
            var d = pollingHost.split(",");
            var length = d.length - 1;
            var html = " <option value=''>--Select Branch Name--</option>";
            html = html + "<option value='All'>All</option> ";
            for (var i = 0; i < length; i++) {
                html += '<option value="' + d[i] + '">' + d[i]
                        + '</option>';
                // alert(d[i])
            }

            document.getElementById("branchname").innerHTML = html;

        }
    })


}
function getIPA() {

    var getuser = 'getHostname';
    //alert('action='+getuser);
    $.ajax({
        url: getuser,
        type: 'POST',
        data: "branchname=" + $('#branchname').val()
    }).done(function(data) {
//alert(data);
//     var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//        var html = " <option value=''>--Select OEM--</option>";
//        html=html+"<option value='All'>All</option>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = "<select class='form-control' style='height: 34px; width: 100%' tabindex='4' id='ipadd' name='ipadd' onchange= 'multipleValues(this.value) '>";
        var ind, ip, atmid, len;
        for (var i = 0; i < length; i++) {



            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        html += "</select>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }

        document.getElementById("ip").innerHTML = html;
        multi();

    });



}

function getIPA1() {

    var getuser = 'getipadd';
    $.ajax({
        url: getuser,
        type: 'POST',
        data: "branchname=" + $('#branchname').val(),
        success: function(data) {
            //  alert(data)
            var pollingHost = data;
            var d = pollingHost.split(",");
            var length = d.length - 1;
            var html = "<select class='form-control' style='height: 34px; width: 100%' tabindex='4' id='ipadd' name='ipadd' multiple='multiple' onchange= 'getIpAddress(this.value) '>";
//            for (var i = 0; i < length; i++) {
//                html += '<option value="' +d[i]+ '">' + d[i]
//                + '</option>';
//            }
//            html+="</select>";
            var ind, ip, atmid, len;
            for (var i = 0; i < length; i++) {

                console.log(d[i]);
                ind = d[i].indexOf("~");
                len = d[i].length;
                ip = d[i].substring(0, ind);
                atmid = d[i].substring(ind + 1, len);
                console.log("index" + ind)

                html += '<option value="' + ip + '">' + atmid
                        + '</option>';
            }

            html += "</select>";

            document.getElementById("ip").innerHTML = html;

            multi();
        }
    })



}


function getIpAddress(ip)
{

    var $sel = $("#ipadd");
    var value = $sel.val();


    document.getElementById("ipaddress").value = value;

//var text = $("option:selected",$sel).text(); 
//    
//    

}


function multi() {
    $("#ipadd").multiselect({
        enableFiltering: true,
        includeSelectAllOption: true,
        buttonWidth: '400px',
        maxHeight: 200,
    });

}

//If we select on drive in source that drive should not get displayed in mount
function drives(getval) {
// alert(getval)
    {
        var str = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        for (var i = 0; i < str.length; i++)
        {
            if (str.charAt(i) == getval) {
                // alert("eual")
            }
            else {
                //     alert("noteual")
                var html;
                html += '<option value="' + str.charAt(i) + '">' + str.charAt(i)
                        + '</option>';
                document.getElementById("mount").innerHTML = html;

            }
        }
    }
}

$("#submit_Whitelist_report").click(function() {

    if (!hardEncypCheck())
    {
        event.preventDefault();
    } else if (hardEncypCheck())
    {

        // $("#submit_hard").hide();   
        // $("#submit_hard_load").show();

        // hardEncypSave();
    }
}).show();



$("#submit_Blacklist_report").click(function() {

    if (!hardEncypCheck())
    {
        event.preventDefault();
    } else if (hardEncypCheck())
    {

        // $("#submit_hard").hide();   
        // $("#submit_hard_load").show();

        // hardEncypSave();
    }
}).show();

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
        