/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "allowWebRestrictDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
            console.log("group"+data);
         //   alert(data);
            var a = $("#dataTable1").DataTable({
                lengthChange : !1,
                "processing" : true,
                // "dom": 'rt',
                "pageLength" : 10,
                data: data,
                columns: [
                     {
                    title: "Delete"
                },
                 {
                    title: "Sr No"
                },
                {
                    title: "PC Name"
                },
                 {
                    title: "IP_Address"
                },
                {
                    title: "Website Name"
                },
                 {
                    title: "Mode Of Access"
                },
                {
                    title: "Branch Name"
                },
                {
                    title: "Group Name"
                }
                ],

                            "oLanguage" : { // the caption next to the search box
                                "sSearch" : "Search:"
                            },
                          buttons : [ "copy","excel", "pdf", "colvis" ]
            });


        });
    $('#dataTable1').dataTable().fnDestroy();
});



var callToolTip1 = function(fieldName, status) {
    if (fieldName == "group_name") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please select group name<span>";
    }else if (fieldName == "pcname") {
        var errorMessage = "<span>Please select computer name<span>";
    }else if (fieldName == "bname") {
        var errorMessage = "<span>Please select branch name<span>";
    }else if (fieldName == "mode_access") {
        var errorMessage = "<span>Please select access mode<span>";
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
$('#bname').on('focusout', function() {
    var usertype = $('#bname').val();

    if (usertype.trim() == "") {
        callToolTip1('bname', 'show');
    }
    else{
        callToolTip1('bname', 'hide');
    }
});
$('#group_name').on('focusout', function() {
    var usertype = $('#group_name').val();

    if (usertype.trim() == "") {
        callToolTip1('group_name', 'show');
    }
    else{
        callToolTip1('group_name', 'hide');
    }
});
$('#pcname').on('focusout', function() {
    var usertype = $('#pcname').val();

    if (usertype.trim() == "") {
        callToolTip1('pcname', 'show');
    }
    else{
        callToolTip1('pcname', 'hide');
    }
});


$('#bname').on('focus', function() {
    callToolTip1('bname', 'destroy');
});
$('#pcname').on('focus', function() {
    callToolTip1('pcname', 'destroy');
});
$('#group_name').on('focus', function() {
    callToolTip1('group_name', 'destroy');
});


var addGroupCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;
//alert("in check function");
    if ($('#pcname').val().trim() === '') {
  //      alert("in check function in if");
        callToolTip1('pcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {
//alert("in check function in else");
        indexError = 0;
    }
    if ($('#bname').val().trim() === '') {
  //      alert("in check function in if");
        callToolTip1('bname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {
//alert("in check function in else");
        indexError = 0;
    }
    if ($('#group_name').val().trim() === '') {
        callToolTip1('group_name', 'show');
  //      alert("in check function in if group");
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {
//alert("in check function in else group");
        indexError = 0;
    }
    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}
var addallowWebRestrictionSave = function() {
alert($('#webname').val());
    var serviceUrl ="addAllowWeb";
//alert("pcname=" + $('#pcname').val()
//        + "&group_name=" + $('#group_name').val()
//        +"&bname=" + $('#bname').val()
//        +"&mode_access=" + $('#mode_access').val()
//        +"&appname=" + $('#appname').val()
//        )
//    alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "pcname=" + $('#pcname').val()
        + "&group_name=" + $('#group_name').val()
        +"&bname=" + $('#bname').val()
        +"&mode_access=" + $('#mode_access').val()
        +"&webname=" + $('#webname').val()

    });
}

$("#submit-btn").click(function() {
   // alert("on submit");
//    if(addGroupCheck())
//    {
        //alert("save function");
        addallowWebRestrictionSave();
//    }
}).show();

function deleteData_app_restrict(srno){
//alert(srno);
    swal({
        title:"Are you sure?",
        text:"You want to delete?<br>",
        type:"warning",
        width:350,
        height:200,
        showCancelButton:!0,
        confirmButtonClass:"btn btn-success",
        cancelButtonClass:"btn btn-danger m-l-10",
        confirmButtonText:"Yes, Delete it!"
    }).then(function(){

        var serviceUrl="deleteAllow_WebRestriction";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/Parameters/RestrictWebsite.jsp";

            }
        });
    })
}