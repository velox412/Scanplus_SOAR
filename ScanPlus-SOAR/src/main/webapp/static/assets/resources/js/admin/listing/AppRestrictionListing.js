/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



$(document).ready(function() {

    $("#dataTable1").DataTable();

    var serviceUrl = "appRestrictionDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {

            console.log("group"+data);
         // alert(data);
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
                    title: "PC Name"
                },
                 {
                    title: "IP Address"
                },
                {
                    title: "Application Name"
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

        var serviceUrl="deleteAppRestriction";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/admin/Parameters/ShowRestrictAppData.jsp";

            }
        });
    })
}
function update_appRetrict(id) {

    $.ajax({
        type : 'POST',
        url : 'updateAppRestrictionRow',
        data :'id='+id
    }).done(function(data) {
        //alert(data)
        if(data==null){

            $('#error').val("Data not found");

        }else{
            var userData=data.split("`");
            $('#pcnameUpdate').val(userData[0]);
            $('#ipaddressupdate').val(userData[1]);
            $('#branchUpdate').val(userData[2]);
            $('#groupUpdate').val(userData[3]);
            $('#mode_access_update').val(userData[4]);
            $('#appname_update').val(userData[5]);

            $('#sr_no').val(userData[6]);
            $("#model_app").modal("show");
        }


    });

}

var updateLan1Check = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#pcnameUpdate').val().trim() === '') {
        callToolTip1Update('pcnameUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#ipaddressupdate').val().trim() === '') {
        callToolTip1Update('ipaddressupdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#branchUpdate').val().trim() === '') {
        callToolTip1Update('branchUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#groupUpdate').val().trim() === '') {
        callToolTip1Update('groupUpdate', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    

    if ($('#mode_access_update').val().trim() === '') {
        callToolTip1Update('mode_access_update', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

   if($('#appname_update').val().trim() === '') {
       callToolTip1Upadate('appname_update', 'show');
       if(indexError == 0) {

       }
       indexError = indexError + 1;
   }

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}



$("#update_apprestrict_btn").click(function() {

//    updateDriveMonitoringSave();
if(!updateLan1Check())
    {
        event.preventDefault();

    }else if(updateLan1Check())
    {
        updateDriveMonitoringSave1();
    }
}).show();



function updateDriveMonitoringSave1() {

    $.ajax({

        type : 'POST',
        url : 'afterUpdateAppRestrict',
        data : "pcnameUpdate=" + $('#pcnameUpdate').val()
        + "&ipaddressupdate=" + $('#ipaddressupdate').val()
        + "&branchUpdate=" + $('#branchUpdate').val()
        + "&groupUpdate=" + $('#groupUpdate').val()
        + "&mode_access_update=" + $('#mode_access_update').val()
        + "&appname_update=" + $('#appname_update').val()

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
            $('#pcnameUpdate').val("")
            $('#ipaddressupdate').val("")
            $('#groupUpdate').val("")
            $('#branchUpdate').val("")
            $('#mode_access_update').val("")
            $('#appname_update').val("")

            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/Parameters/ShowRestrictAppData.jsp";

        }
    })
}

