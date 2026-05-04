/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "dNSDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {

            var a = $("#dataTable1").DataTable({

                lengthChange : !1,
                "processing" : true,
                // "dom": 'rt',
                "pageLength" : 10,
                data: data,
                columns: [
                {
                    title: "Edit"
                },
                {
                    title: "Delete"
                },
                {
                    title: "Sr No"
                },
                {
                    title: "IP Address"
                },
                {
                    title: "Port"
                },
                {
                    title: "URL"
                }
                ],

                "oLanguage" : { // the caption next to the search box
                    "sSearch" : "Search:"
                },
                buttons : [ "copy","excel", "pdf", "colvis" ]
            });

        //                    a.buttons().container().appendTo(
        //                        "#datatable-buttons_wrapper .col-md-6:eq(0)")



        });
    $('#dataTable1').dataTable().fnDestroy();
});

var callToolTip1 = function(fieldName, status) {
    if (fieldName == "ip_address") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter IP Address<span>";
    } else if (fieldName == "ipadderror") {
        $("#ip_address").tooltip('destroy');
        fieldName = "ip_address";
        var errorMessage = "<span>Invalid IP Address<span>";
    }else if (fieldName == "port_no") {
        var errorMessage = "<span>Please Enter Port No<span>";
    }else if (fieldName == "porterror") {
        $("#port_no").tooltip('destroy');
        fieldName = "port_no";
        var errorMessage = "<span>Invalid Port No<span>";
    }else if (fieldName == "url") {
        var errorMessage = "<span>Please Enter URL<span>";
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
$('#url').on('focusout', function() {
    var usertype = $('#url').val();

    if (usertype.trim() == "") {
        callToolTip1('url', 'show');
    }
    else{
        callToolTip1('url', 'hide');
    }
});
$('#ip_address').on('focusout', function() {
    var usertype = $('#ip_address').val();

    if (usertype.trim() == "") {
        callToolTip1('ip_address', 'show');
    }else if (!ipaddress(usertype)) {
        callToolTip1('ipadderror', 'show');
    }
    else{
        callToolTip1('ip_address', 'hide');
    }
});
$('#port_no').on('focusout', function() {
    var usertype = $('#port_no').val();

    if (usertype.trim() == "") {
        callToolTip1('port_no', 'show');
    }else if (!portno(usertype)) {
        callToolTip1('porterror', 'show');
    }
    else{
        callToolTip1('port_no', 'hide');
    }
});


$('#url').on('focus', function() {
    callToolTip1('url', 'destroy');
});
$('#port_no').on('focus', function() {
    callToolTip1('port_no', 'destroy');
});
$('#ip_address').on('focus', function() {
    callToolTip1('ip_address', 'destroy');
});


var addDNSCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;
    //alert("in check function");
    if ($('#port_no').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('port_no', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }else if (!portno($('#port_no').val())) {
        callToolTip1('porterror', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
    }
   
    if ($('#url').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip1('url', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
  
    if ($('#ip_address').val().trim() === '') {
        callToolTip1('ip_address', 'show');
        //      alert("in check function in if group");
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }else if (!ipaddress($('#ip_address').val())) {
        callToolTip1('ipadderror', 'show');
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
var addDNSSave = function() {
    //  alert("add pc in group");

    var serviceUrl ="addDNSForm";

    //    alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "port_no=" + $('#port_no').val()
        + "&ip_address=" + $('#ip_address').val()
        +"&url=" + $('#url').val()
    }).done(function(msg) {
       
        });
}

$("#submit-btn").click(function() {
    // alert("on submit");
    if(!addDNSCheck())
    {
        event.preventDefault();
    }else if(addDNSCheck())
    {
        // alert("save function");
        addDNSSave();
    }
}).show();

function deleteData_branch(srno){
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

        var serviceUrl="delete_DNS";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/AddDNS.jsp";

            }
        });
    })
}


function update_branch(id) {

    $.ajax({
        type : 'POST',
        url : 'updateDNSRow',
        data :'id='+id
    }).done(function(data) {
        //alert(data)
        if(data==null){

            $('#error').val("Data not found");

        }else{
            var userData=data.split("`");
            $('#ipUpdate').val(userData[0]);

            $('#portUpdate').val(userData[1]);
            $('#urlUpdate').val(userData[2]);
            $('#sr_no').val(userData[3]);
            $("#modelDriveMonitoring").modal("show");
        }


    });

}



var callToolTip2 = function(fieldName, status) {
    if (fieldName == "ipUpdate") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter IP Address<span>";
    }else if (fieldName == "ipUpdateerror") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Invalid IP Address<span>";
    }else if (fieldName == "portUpdate") {
        var errorMessage = "<span>Please Enter Port No<span>";
    }else if (fieldName == "portUpdateerror") {
        var errorMessage = "<span>Invalid Port No<span>";
    }else if (fieldName == "urlUpdate") {
        var errorMessage = "<span>Please Enter URL<span>";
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
$('#urlUpdate').on('focusout', function() {
    var usertype = $('#urlUpdate').val();

    if (usertype.trim() == "") {
        callToolTip2('urlUpdate', 'show');
    }
    else{
        callToolTip2('urlUpdate', 'hide');
    }
});
$('#ipUpdate').on('focusout', function() {
    var usertype = $('#ipUpdate').val();

    if (usertype.trim() == "") {
        callToolTip2('ipUpdate', 'show');
    }else if(!ipaddress($('#ipUpdate').val()))
        {
             callToolTip2('ipUpdateerror', 'show');
        }
    else{
        callToolTip2('ipUpdate', 'hide');
    }
});
$('#portUpdate').on('focusout', function() {
    var usertype = $('#portUpdate').val();

    if (usertype.trim() == "") {
        callToolTip2('portUpdate', 'show');
    }else if(!portno($('#portUpdate').val()))
        {
             callToolTip2('portUpdateerror', 'show');
        }
    else{
        callToolTip2('portUpdate', 'hide');
    }
});


$('#urlUpdate').on('focus', function() {
    callToolTip2('urlUpdate', 'destroy');
});
$('#portUpdate').on('focus', function() {
    callToolTip2('portUpdate', 'destroy');
});
$('#ipUpdate').on('focus', function() {
    callToolTip2('ipUpdate', 'destroy');
});


var updateDNSCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;
    //alert("in check function");
    if ($('#portUpdate').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip2('portUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }else if (!portno($('#portUpdate').val())) {
        //      alert("in check function in if");
        callToolTip2('portUpdateerror', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
   
    if ($('#urlUpdate').val().trim() === '') {
        //      alert("in check function in if");
        callToolTip2('urlUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
  
    if ($('#ipUpdate').val().trim() === '') {
        callToolTip2('ipUpdate', 'show');
        //      alert("in check function in if group");
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }else if (!ipaddress($('#ipUpdate').val())) {
        callToolTip2('ipUpdateerror', 'show');
        //      alert("in check function in if group");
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

$("#update_dns_btn").click(function() {
    if(!updateDNSCheck())
    {
        event.preventDefault();
    }else if(updateDNSCheck())
    {
        updateDriveMonitoringSave();
    }

}).show();

function updateDriveMonitoringSave() {
    $.ajax({

        type : 'POST',
        url : 'afterUpdateDNS',
        data : "ipUpdate=" + $('#ipUpdate').val()
        + "&portUpdate=" + $('#portUpdate').val()
        + "&urlUpdate=" + $('#urlUpdate').val()
        + "&sr_no=" + $('#sr_no').val(),
        success: function(data) {

            if(data=="success"){
                swal({
                    title:"Successfully!",
                    text:"Record Updated successfully!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }else{

                swal({
                    title:"Unsuccessfull!",
                    text:"Record not updated!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
            $('#cnameUpdate').val("")

            $('#branchUpdate').val("")

            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/AddDNS.jsp";

        }
    })
}
$("#resetbtn").click(function() {
   
    callToolTip1('ip_address', 'destroy');
    callToolTip1('url', 'destroy');
    callToolTip1('port_no', 'destroy');
       

}).show();


function ipaddress(ipaddress)
{
    if (/^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(ipaddress)) {
        return (true)
    }
    return (false)

}

function portno(port)
{
    if (/^[0-9]+$/.test(port)) {
        return (true)
    }
    return (false)

}
