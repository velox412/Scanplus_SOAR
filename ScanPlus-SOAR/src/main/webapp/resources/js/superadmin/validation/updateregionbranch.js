

$(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "updateRegionDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'
    })
    .done(
        function(data) {
            // console.log("SHITAL="+data);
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
                    title: "Region / Branch Type"
                }
                ],

                "oLanguage" : { // the caption next to the search box
                    "sSearch" : "Search:"
                },
                buttons : [ "copy","excel", "pdf", "colvis" ]
            });

            a.buttons().container().appendTo(
                "#datatable-buttons_wrapper .col-md-6:eq(0)")
        });
    $('#dataTable1').dataTable().fnDestroy();
});

var callToolTip007 = function(fieldName, status) {

    if (fieldName == "region") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Region / Branch<span>";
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
$('#region').on('focusout', function() {
    var usertype = $('#region').val();

    if (usertype.trim() == "") {
        callToolTip007('region', 'show');
    }
    else{
        callToolTip007('region', 'hide');
    }
});


$('#region').on('focus', function() {
    callToolTip007('region', 'destroy');
});





var addRegionCheck = function() {

    // alert("AddFooterChecvhg ")
    indexError = 0;

    if ($('#region').val().trim() === '') {
        callToolTip007('region', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}



var addRegionSave = function() {
    //   alert("addFooter")
    var serviceUrl ="addRegion";

    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "region=" + $('#region').val()


    }).done(function(msg){

        });
}

$("#submit-btn").click(function() {
    if(!addRegionCheck())
    {
        event.preventDefault();
    }else if(addRegionCheck())
    {
        addRegionSave();
    }
}).show();


function deleteRegion(srno){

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

        var serviceUrl="deleteRegion";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/superadmin/AddRegionBranch.jsp";

            }
        });
    })
}
$("#resetbtn").click(function() {
 callToolTip007('region', 'destroy');

}).show();