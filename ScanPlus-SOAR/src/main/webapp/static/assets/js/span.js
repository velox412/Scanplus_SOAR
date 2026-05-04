window.onload = function() {
spanvalue(); 
kjljson();
	
}
function kjljson(){
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/kjljson";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
	}).done(
			function(data) {
				//console.log("kjl json :::"+data);
			});
}
function onlysubmit(){

//	if ($('#male').prop("checked")) {
//		   alert("it is checked mmm");
//		}
//	   
//	if ($('#female').prop("checked")) {
//		   alert("it is checked ffff");
//		}
	
	if (($('#male').prop("checked")) || ($('#female').prop("checked")) ) {
		   alert("it is checked ");
		   swal({
           	background:'#191c24',
               title:"Successfully!",
               text:"Record Insert successfully!",
               type:"success",
               width: 300,
             //  showCancelButton:!0,
               confirmButtonClass:"btn btn-success",
              // cancelButtonClass:"btn btn-danger m-l-10"
//           }).then(function (data) {
               preConfirm: function () {
               var l = window.location;
               var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
               window.location.href = base_url + "/Span/SPAN";
               }
               });
		}
	else{
		   alert("it is not checked ");
	}

		
	   
}


//let a = 0;

function spanvalue() {

	a = a + 1;

	if (a == 1) { 
		

	//	alert("span 1");
		//alert(a);
		
	}
	if (a == 2) {

		//alert("span 2");
		//alert(a);
	}

}

let a = 0;

