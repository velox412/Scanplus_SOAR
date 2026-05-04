//show admin home page


    $(function(){
//           console.log("hello")
           task();
        });
             function task () {
//   console.log("iniside ipp");
   var ipp= $('#ip').val();
    var serviceUrl = "task_list";
    $.ajax({
        type : 'POST',
        url : serviceUrl,
        dataType : 'json',
        
       data:'ip='+ipp,
      
        }).done(function(data) {
//            alert(data);
              var table=$("#task_list").DataTable({
                                           'data':data,
                                           'paging':true,
                                           'destroy':true,
                                           'lenghchange':false,
                                           "pageLength":8,
                                           "order": [[ 1, "desc" ]],
                                           
                                       });
                                   });
       
    

}


function Taskkill(ProcessName,ipaddress){
    var serviceUrl="KILLTHETASK";
     $.ajax({
        type : 'POST',
        url : serviceUrl,
       data:'ip='+ipaddress
            +'&Processname='+ProcessName
    
        }).done(function(data) {
            console.log("data="+data)
            if(data==="true" )
            {
                 swal({
            title: "Success!",
            text: "Process Killed Successfully",
            type: "success",
            width: 300,
            showCancelButton: !0,
            confirmButtonClass: "btn btn-success",
            cancelButtonClass: "btn btn-danger m-l-10",
            
        })
            }
            else{
                
            }
            
        });
}

$('#show-admin-page').click(function() {

 window.location.href = "admin.jsp";

}); 

//show report home page
$('#show-report-home-page').click(function() {
	
	var serviceUrl = getBaseURL() + "/report/report-home-page";
	window.location.href = serviceUrl;

}); 


//report page from report page click on report logo
$('#report-home-pagee').click(function() {
	
	var serviceUrl = getBaseURL() + "/report/report-home-page";
	window.location.href = serviceUrl;

}); 




//show user page
$('#show-add-user').click(function() {

	var serviceUrl = getBaseURL() + "admin/show-add-user";
	window.location.href = serviceUrl;

});

//show upload form
$('#show-bulk-upload').click(function() {
	
	var serviceUrl = getBaseURL() + "/admin/show/upload-form";
	window.location.href = serviceUrl;

});


//show add node form
$('#show-add-node').click(function() {
	
	var serviceUrl = getBaseURL() + "/admin/show/add-node-form";
	window.location.href = serviceUrl;

});


//show admin master form
$('#admin-master').click(function() {
	
	var serviceUrl = getBaseURL() + "/admin/show/admin-master";
	window.location.href = serviceUrl;

});


//show admin master form
$('#show-node').click(function() {
	
	var serviceUrl = getBaseURL() + "/admin/show/show-node-form";
	window.location.href = serviceUrl;

});

//show admin master form
$('#dashboard-home').click(function() {
	
	var serviceUrl = getBaseURL() + "/dashboard/show/home-page";
	window.location.href = serviceUrl;

});

//show dashboard home page
$('#dashboard-homee').click(function() {
	
	var serviceUrl = getBaseURL() + "/dashboard/show/home-page";
	window.location.href = serviceUrl;

});









//show model drop down data on clicking upload here button
$('.upload-data').click(function() {
	
	var serviceUrl = getBaseURL() + "admin/bulkupload/projectname";
	
	$.ajax({

		type : 'POST',
		url : serviceUrl
		

	}).done(function(data) {
		
		var splitData=data.split(',');
		var html="";
		for(var i=0;i<splitData.length;i++)
		{
			html+="<option value='"+data[i]+"'>"+data[i]+"</option>"
		}
		console.log("html"+html);
		
		
		$('#s').val(html);
      
		
	});

	//window.location.href = serviceUrl;

})


//show model drop down data on change on project name
$("#customer").on('change', function(){
	
	var projectName=$('#customer').val();
	var serviceUrl = getBaseURL() + "admin/bulkupload/projectname";
	
	$.ajax({

		type : 'POST',
		url : serviceUrl,
		data:'projectNmae='+projectName

	}).done(function(data) {
      
		console.log("fdhghgfhfg:"+data);
	
	});

	//window.location.href = serviceUrl;

})


//update user data
function updateData(id) {

	console.log("id:"+id);
	var serviceUrl = getBaseURL() + "admin/get-add-user";
	$.ajax({

		type : 'POST',
		url : serviceUrl,
		data :'id='+id

	}).done(function(data) {
      
		if(data==null){
			
			$('#error').val("Data is not fount");
			
		}else{
		var userData=data.split(",");
		$('#fname').val(userData[0]);
		$('#lname').val(userData[1]);
		$('#username').val(userData[2]);
		$('#email').val(userData[3]);
		$('#mobile').val(userData[4]);		
		$("#modal-default1").modal("show");
		}
	
	});

}

//delete user data
function deleteData(id) {

	console.log("id:"+id);
	var serviceUrl = getBaseURL() + "admin/delete-user";
	$.ajax({

		type : 'POST',
		url : serviceUrl,
		data :'id='+id

	}).done(function(data) {
      
		if(data=="success"){
			$(".delete-success").show();
			setTimeout(function(){ $('.delete-success').fadeOut() }, 10000);
			var serviceUrl = getBaseURL() + "admin/show-add-user";
			window.location.href = serviceUrl;
			
		}else{
			
			$(".delete-error").show();
			setTimeout(function(){ $('.delete-error').fadeOut() }, 5000);
			
		}
		
	
	});

}


    function Blacklist(app,ip){

    swal({
        title:"Are you sure?",
        text:"You want to Blacklist?<br>",
        type:"warning",
        width:350,
        height:200,
        showCancelButton:!0,
        confirmButtonClass:"btn btn-success",
        cancelButtonClass:"btn btn-danger m-l-10",
        confirmButtonText:"Yes,Blacklist it!"
    }).then(function(){

        var serviceUrl="blacklistapp";
        $.ajax({

            type : 'POST',
            url : serviceUrl,
            data :'ip='+ip  +'&app='+app

        }).done(function(data) {

            if(data=="success"){
                swal("Success!","Application Blacklisted","success")
//                var l = window.location;
//                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                window.location.href =base_url+"/superadmin/AddUsers.jsp";

            }else{
                 swal("Oops..!!!" ,"Application not Blacklisted","warning")
            }
        });
    })
}
