/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */




//-------------------Branch Details------------------------
$(document).ready(function() {
  
    $("#dataTable1").DataTable();

    var serviceUrl = "tone_uploadDetails";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'
    //        data : "branch_name=" + $('#branch_name').val()
    //        + "&device=" + $('#device').val()

    })
    .done(
        function(data) {
        
          
            // console.log("SHITAL="+data);
            var a = $("#dataTable1").DataTable({

                lengthChange : !1,
                "processing" : false,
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
                    title: "Beep"
                },
               
                {
                    title: "Assign To"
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



function deleteToneUpload(srno) {
  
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
         
        var serviceUrl="deletetone_upload";
      
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'srno='+srno

        }).done(function(data) {

            if(data=="success"){
                swal("Deleted!","Your file has been deleted.","success")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
              
                window.location.href =base_url+"/admin/tone_upload.jsp";
              
            //window.location.href ="http://localhost:8087/SecureITDesktopWar/admin/OwnerEscalationMatrix.jsp";

            }
        });
    })

    
}





function editToneUpload(id) {

     $.ajax({
        type : 'POST',
        url : 'editToneUpload',
        data :'id='+id
    }).done(function(data) {
       
         if(data==null){

            $('#error').val("Data is not found");

        }else{
         var userData=data.split(",");
        $('#dept_update').val(userData[0]);
      
      
    
        
         $('#sr_no').val(id);
//         
        
        
   
        }
    
    });
  
    
}
//



    $(function()
    {
        $('#uploadDoc').on('change',function (e)
        {
         var path = (window.URL || window.webkitURL).createObjectURL(file);
         
       //  alert(path)

        });
    });



var addUploadSave1 = function() {
   // alert("addUploadSave1")
   // alert($('#dept').val())
   // alert($('#uploadDoc').val())
  
  
    var serviceUrl ="addUpload";

    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "&dept=" + $('#dept').val()
        + "&uploadDoc=" + $('#uploadDoc').val()
       
    }).done(function(msg){
      //  alert(msg)
        console.log("messafge "+msg);
    });
}



function updateSetToneUpload() {
  
    $.ajax({

        type : 'POST',
        url : 'updateToneUpload',
        data : "&dept=" + $('#dept_update').val()
        + "&uploaddoc=" + $('#uploadDoc_update').val()   
        + "&srno=" + $('#sr_no').val(),      
        success: function(data) {

            if(data=="success"){
                swal({
                    title:"Successfully!",
                    text:"Record Updated Successfully!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-success",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }else{

                swal({
                    title:"Unsuccessfull!",
                    text:"Record Not Updated!",
                    type:"success",
                    width: 300,
                    showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                    cancelButtonClass:"btn btn-danger m-l-10"
                })
            }
            $('#desktoptype_update').val("")
            $('#setbeep_update').val("")
           
            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/admin/tone_upload.jsp";
        }
    })
}







