/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
window.onload = function() {
    //    console.log("Branch")
    var getBranch = 'getBranch';

    $.ajax({
        url: getBranch,
        type: 'POST'


    }).done(function(data) {

        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Please Select--</option>";
        html=html+"<option value='All'>All</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("branchname").innerHTML = html;


    });


}


function getPCName() {
console.log("getPCName")
console.log("branch name: "+$('#branchname').val())
    var getpcname = 'getPCName';
    $.ajax({
        url: getpcname,
        type: 'POST',
        dataType: 'json',
        data: "branchname=" + $('#branchname').val(),
    success: function (data) {
        console.log(data)
        var pollingHost = data;
        var d = pollingHost.toString().split(",");
        var length = d.length - 1;
        console.log(d)
        console.log(length)
        var html = " <option value=''>--Please Select--</option>";
        //html=html+"<option value='All'>All</option>";
        for (var i = 0; i <= length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("pcname").innerHTML = html;

    }
});



}


var callToolTipreflect = function(fieldName, status) {
    if (fieldName == "branchname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }


    else if (fieldName == "pcname") {
        //$("#email").tooltip('destroy');

        var errorMessage = "<span>Please Select Machine Name<span>";
    }

    else if (fieldName == "parameter") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Parameter<span>";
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
$('#branchname').on('focusout', function() {
    var usertype = $('#branchname').val();

    if (usertype.trim() == "") {
        callToolTipreflect('branchname', 'show');
    }
    else {
        callToolTipreflect('branchname', 'hide');
    }
});



$('#pcname').on('focusout', function() {
    var usertype = $('#pcname').val();

    if (usertype.trim() == "") {
        callToolTipreflect('pcname', 'show');
    }
    else {
        callToolTipreflect('pcname', 'hide');
    }
});
//    else{
//        callToolTip59('ip', 'show');
//    }


//focus out
$('#parameter').on('focusout', function() {
    var usertype = $('#parameter').val();

    if (usertype.trim() == "") {
        callToolTipreflect('parameter', 'show');
    }
    else {
        callToolTipreflect('parameter', 'hide');
    }
});

$('#branchname').on('focus', function() {
    callToolTipreflect('branchname', 'destroy');
});

$('#pcname').on('focus', function() {
    callToolTipreflect('pcname', 'destroy');
});



$('#parameter').on('focus', function() {
    callToolTipreflect('parameter', 'destroy');
});

var addReflectCheck = function() {
    indexError = 0;
    if ($('#branchname').val() === '') {
        callToolTipreflect('branchname', 'show');
        if (indexError == 0) {
            //$('#lastName').focus();
        }
        indexError = indexError + 1;
    }
    
    if ($('#pcname').val() === '') {
        callToolTipreflect('pcname', 'show');
        if (indexError == 0) {
            //$('#lastName').focus();
        }
        indexError = indexError + 1;
    }


    if ($('#parameter').val().trim() === '') {
        callToolTipreflect('parameter', 'show');
        if (indexError == 0) {
            //$('#lastName').focus();
        }
        indexError = indexError + 1;
    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}



var addReflectSave = function() {
    //  console.log("add Remove company")
    $('#spinner2').show();
    //$('#step1').hide();
    var serviceUrl = "addReflectSecurity";
    //  console.log("Save")


    $.ajax({
        url: serviceUrl,
        type: 'post',
        data: "branchname=" + $('#branchname').val()
                + "&parameter=" + $('#parameter').val()
                + "&pcname=" + $('#pcname').val(),
        success: function(data) {
            $('#spinner2').hide();
            //$('#step1').show();
            console.log("Result: "+data)

            if (data == "success") {
            swal({
                title: "Successfully!",
                text: "Record Inserted!",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/ReflectSecurity.jsp";
                }
            })

        }
       else if (data == "error") {
            swal({
                title: "Fail!",
                text: "Record Not Inserted!",
                type: "error",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/ReflectSecurity.jsp";
                }
            })

        } 


        }
    });



}


$("#submit_reflect").click(function() {

    if (addReflectCheck())
    {
        //  $("#submit_State").hide();   
        // $("#submit_Statee").show();
        addReflectSave();

    }

}).show();



$("#resetbtn").click(function() {
    callToolTipreflect('branchname', 'destroy');

    callToolTipreflect('pcname', 'destroy');
    callToolTipreflect('parameter', 'destroy');
    
    $('#branchname').val("");
    $('#pcname').val("");
    $('#parameter').val("");
//    getIPA();


}).show();


$(function () {

    var serviceUrl = "reflectDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
            console.log(data)

            //console.log("SHITAL="+data);
            $("#dataTable1").DataTable({

                lengthChange : !1,
                
                "pageLength" : 10,
                destroy: "true",
                data: data,
                columns: [
                
                {
                    title: "Sr No"
                },
                {
                    title: "Branch Name"
                },
                {
                    title: "Machine Name"
                },
                {
                    title: "Wifi Status"
                }
 
                ],

                "oLanguage" : { // the caption next to the search box
                    "sSearch" : "Search:"
                },
                
            });


        });


});

