//
//$(function() {
//	var l = window.location;
//	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//	var serviceUrl = base_url + "/admin/apiIntegeretionlisting";
//	$.ajax({
//		type : 'POST',
//		url : serviceUrl,
//		dataType : 'json'
//	}).done(
//			function(data) {
//				$('#viewUserList').DataTable().destroy();
//				var a = $("#viewUserList").DataTable(
//						{
//							'rowCallback' : function(row, data, index) {
//								$(row).css('color', 'white')
//							},
//							columnDefs : [ {
//								targets : '_all',
//								render : function(data, type, row) {
//									return (data == 'NA' || data == 'na') ? '-'
//											: data
//								}
//							} ],
//							lengthChange : !1,
//							pageLength : 10,
//							lengthChange : false,
//							lengthMenu : [ [ 10, 50, 100, -1 ],
//									[ 10, 50, 100, "All" ] ],
//							retrieve : true,
//							scrollX : true,
//							// dom : 'Blfrtip',
//							data : data,							
//							buttons : [ {
//								extend : 'copy',
//								title : 'Application User List',
//								filename : 'Application User List',
//								exportOptions : {
//									columns : [ 0, 1, 2, 3, 4, 5 ],
//									search : 'applied',
//									order : 'applied'
//								}
//							}, {
//								extend : 'print',
//								title : 'Application User List',
//								filename : 'Application User List',
//								exportOptions : {
//									columns : [ 0, 1, 2, 3, 4, 5 ],
//									search : 'applied',
//									order : 'applied'
//								}
//							}, {
//								extend : 'pdf',
//								title : 'Application User List',
//								// title: 'Customized PDF Title',
//								filename : 'Application User List',
//								exportOptions : {
//									columns : [ 0, 1, 2, 3, 4, 5 ],
//									search : 'applied',
//									order : 'applied'
//								}
//							}, {
//								extend : 'excel',
//								// title: 'Customized EXCEL Title',
//								title : 'Application User List',
//								filename : 'Application User List',
//								exportOptions : {
//									columns : [ 0, 1, 2, 3, 4, 5 ],
//									search : 'applied',
//									order : 'applied'
//								}
//							}, {
//								extend : 'csv',
//								title : 'Application User List',
//								filename : 'Application User List',
//								exportOptions : {
//									columns : [ 0, 1, 2, 3, 4, 5 ],
//									search : 'applied',
//									order : 'applied'
//								}
//							} ],
//							"oLanguage" : {// the caption next
//								// to the search box
//								"sSearch" : "Search:"
//							}
//						}).buttons().container().appendTo(
//						'#viewUserList_wrapper .col-md-6:eq(0)');
//
//			});
//
//});


$("#reset-user").click(function() {

	$('#activityname').val("");	
	callToolTipx('activityname', 'hide');
	$('#URL').val("");	
	callToolTipx('URL', 'hide');
	$('#urltype').val("");	
	callToolTipx('urltype', 'hide');
	$('#username').val("");	
	callToolTipx('username', 'hide');	
	$('#password').val("");	
	callToolTipx('password', 'hide');
	$('#Port').val("");	
	callToolTipx('Port', 'hide');
	$('#Description').val("");	
	callToolTipx('Description', 'hide');
	$('#secretkey').val("");	
	callToolTipx('secretkey', 'hide');
	$('#keyvalue').val("");	
	callToolTipx('keyvalue', 'hide');	
	
});

var callToolTipx = function(fieldName, status) {

 if (fieldName == "activityname") { 
        var errorMessage = "<span>Please Enter Activity Name</span>";
    }	
    
   if (fieldName == "URL") {
        var errorMessage = "<span>Please Enter  URL </span>";
    }
    
     if (fieldName == "urltype") {
        var errorMessage = "<span>Please Select URL Type</span>";
    }
    
    if (fieldName == "username") {
        var errorMessage = "<span>Please Enter User Name</span>";
    }
        
     if (fieldName == "password") {
        var errorMessage = "<span>Please Enter password</span>";
    }
       
     if (fieldName == "Port") {
        var errorMessage = "<span>Please Enter Port No</span>";
    }
    
     if (fieldName == "Description") {
        var errorMessage = "<span>Please Enter Description</span>";
    }
    
     if (fieldName == "secretkey") {
        var errorMessage = "<span>Please Enter Secret key</span>";
    }
    
     if (fieldName == "keyvalue") {
        var errorMessage = "<span>Please Enter Key value</span>";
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
	
	
$('#activityname').on('focus', function() {
  callToolTipx('activityname', 'hide');
});	

$('#URL').on('focus', function() {
  callToolTipx('URL', 'hide');
});

$('#urltype').on('focus', function() { 
  callToolTipx('urltype', 'hide');
});

$('#username').on('focus', function() {
  callToolTipx('username', 'hide');
});

$('#password').on('focus', function() {
  callToolTipx('password', 'hide');
});

$('#Port').on('focus', function() {
  callToolTipx('Port', 'hide');
});

$('#Description').on('focus', function() {
  callToolTipx('Description', 'hide');
});

$('#secretkey').on('focus', function() {
  callToolTipx('secretkey', 'hide');
});

$('#keyvalue').on('focus', function() {
  callToolTipx('keyvalue', 'hide');
});


var validateUsers = function() {
   
       indexError = 0;  
               
       if ($('#activityname').val().trim() === '') {
       callToolTipx ('activityname', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
       }
       
        if ($('#URL').val().trim() === '') {
       callToolTipx ('URL', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
       }
       
        if ($('#urltype').val().trim() === '') {  
       callToolTipx ('urltype', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
       }
       
       if ($('#username').val().trim() === '') {  
       callToolTipx ('username', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
       }
       
        if ($('#password').val().trim() === '') {  
       callToolTipx ('password', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
       }
       
       if ($('#Port').val().trim() === '') {
       callToolTipx ('Port', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
       }
       
      if ($('#Description').val().trim() === '') {
       callToolTipx ('Description', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
       }
       
       if ($('#secretkey').val().trim() === '') {
       callToolTipx ('secretkey', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
       } 
       
       if ($('#keyvalue').val().trim() === '') {
       callToolTipx ('keyvalue', 'show');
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


//
//$('#submit-api').click(function() {
//	if (!validateUsers()) {
//		
//		event.preventDefault();
//	} else if (validateUsers()) {
//		
//		
//	var l = window.location;
//	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//	var serviceUrl = base_url + "/admin/AddApiIntegretion";
//
//	$.ajax(
//			{
//				type : 'POST',
//				url : serviceUrl,
//				data : "activityname=" + $('#activityname').val()
//				        + "&URL="+ $('#URL').val() 
//						+ "&urltype="+ $('#urltype').val()
//						+  "&username=" + $('#username').val() 
//						+  "&password=" + $('#password').val()
//						+ "&Port=" + $('#Port').val() 
//						+ "&Description="+ $('#Description').val()
//						+ "&secretkey="+ $('#secretkey').val()
//						+ "&keyvalue="+ $('#keyvalue').val(),						
//			}).done(
//			function(data) {
//				$('#headerspinner').hide();
//				// alert(data)
//				if (data === "success") {
//
//					swal({
//						background : '#191c24',
//						title : "Insert!",
//						text : "Record Inserted",
//						type : "success",
//						width : 300,
//						 height: 200,
//						 showCancelButton: !0,
//						 confirmButtonClass: "btn btn-danger",
//						 cancelButtonClass: "btn btn-danger m-l-10",
//						confirmButtonClass : "btn btn-success",
//					     confirmButtonText: "OK",
//				   	}).then(
//							function(data) {
//								var l = window.location;
//								var base_url = l.protocol + "//" + l.host + "/"
//										+ l.pathname.split('/')[1];
//								window.location.href = base_url + "/admin/adminapiinteg";
//				  });
//				}  
//			});
//         }							
//	});
//	


////////////////////// 


//var array = [];
//$("#submit-api")
//	.click(
//		function() {
//
//			if (!validateUsers()) {
//				event.preventDefault();
//			}
//			else if (validateUsers()) {
//
//				array.push([$("#activityname").val(), $("#URL").val(), $("#urltype").val(), $("#username").val(), $("#password").val(), $("#Port").val(), $("#Description").val(), $("#secretkey").val(), $("#keyvalue").val()]);
//				$('#viewUserList').DataTable().destroy();
//				var a = $("#viewUserList").DataTable(
//					{
//						retrieve: true,
//						dom: 'Blfrtip',
//						scrollX: true,
//						data: array,
//					})
//
//
//			}
//		})
//


$("#submit-api").click(
		function() {
			alert("dghggggggggggg")
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/reqAddApiIntegretion";	
	
	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				data : "activityname=" + $('#activityname').val()
				        + "&URL="+ $('#URL').val() 
						+ "&urltype="+ $('#urltype').val() ,

			function(data) {
				$('#headerspinner').hide();
				// alert(data)
				if (data === "success") {

					swal({
						background : '#191c24',
						title : "Insert!",
						text : "Record Inserted",
						type : "success",
						width : 300,
						 height: 200,
						 showCancelButton: !0,
						 confirmButtonClass: "btn btn-danger",
						 cancelButtonClass: "btn btn-danger m-l-10",
						confirmButtonClass : "btn btn-success",
					     confirmButtonText: "OK",
				   	}).then(
							function(data) {
								var l = window.location;
								var base_url = l.protocol + "//" + l.host + "/"
										+ l.pathname.split('/')[1];
								window.location.href = base_url + "/admin/adminapiinteg";
				  });
				}  
			}

			})
			
			});
			
			

	
	


		
	

	
