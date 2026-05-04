/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Company Details------------------------
$(document).ready(function() {
    //alert("delete4")
    $("#viewPolicys").DataTable();

    var serviceUrl = "viewPolicysList";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
            //     alert(data)
            //console.log("SHITAL="+data);
            var a = $("#viewPolicys").DataTable({

                lengthChange : !1,
                "processing" : true,
                // "dom": 'rt',
                "pageLength" : 10,
                data: data,
                columns: [
                    
                {
                    title: "View"
                },
                {
                    title: "Delete"
                },
                {
                    title: "ID"
                },
                {
                    title: "Name"
                },
                {
                    title: "Version"
                },
                {
                    title: "Comment"
                },
//                {
//                    title: "Date"
//                },
                ],

                "oLanguage" : { // the caption next to the search box
                    "sSearch" : "Search:"
                },
                buttons : [ "copy","excel", "pdf", "colvis" ]
            });

                 



        });
    $('#viewPolicys').dataTable().fnDestroy();
});


function deleteDa(id) {
    console.log("id:"+id);
  
   // var result = confirm("Want to delete?");
   // if (result) {
        
                
             swal({
        title:"Are you sure?",
        text:"You want to delete?",
        type:"warning",
        width:350,
        height:200,
        showCancelButton:!0,
        confirmButtonClass:"btn btn-success",
        cancelButtonClass:"btn btn-danger m-l-10",
        confirmButtonText:"Yes, delete it!"
    }).then(function() {
        var serviceUrl="deleteIpAdd";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'id='+id

        }).done(function(data) {
                 if(data=="success"){ 
                
              //  alert("hiii")
                swal({
                    title: "Successfully!",
                    text: "Record Deleted!",
                    type: "success",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                       window.location.href =base_url+"/CreatePolicy/ViewPolicyForm.jsp";
                    }
                })
          
//                swal("Deleted!","Your file has been deleted.","success")
//                var l = window.location;
//                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                window.location.href =base_url+"/ATM/parameter/viewPolicy.jsp";

            }
       });
        });
   // }
  
 
      
 

}


function viewpolicy(id) {
    
    //  alert("Inside")
    //alert("id:"+id);
    

    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    window.location.href =base_url+"/CreatePolicy/editViewPolicy.jsp?id="+id;
}