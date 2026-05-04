/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

$(function() {
        //alert("Branch");
        
    var getBranch = 'getBranchnames';
//alert('action='+getBranch);
    $.ajax({
        url:  getBranch,
          type: 'POST'
         


    }).done(function(data) {
       // alert(data)
        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Select Branch Name--</option>";
        html=html+"<option value='All'>All</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("branch2").innerHTML = html;


    });

    $("#ip2").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        enableFiltering:true
    });
});

function getIpaddress() {
  //  alert("inside ipaddress");
    var getuser = 'getIPfromBranch2';
    //alert('action='+getuser);
    $.ajax({
        url: getuser,
        type: 'POST',
        dataType : 'JSON',
        data: "bname=" + $('#branch2').val()
    }).done(function(data) {
//alert(data);
//     var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//        var html = " <option value=''>--Select OEM--</option>";
//        html=html+"<option value='All'>All</option>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }

        var pollingHost = data;
        var d = pollingHost.toString().split(",");
        var length = d.length - 1;
        var html = " <select class='form-control' tabindex='2' id='ip2' name='ipadd'  multiple='multiple' onchange='gettingValues23()'>";
 var ind, ip, atmid, len;
        for (var i = 0; i <= length; i++) {
            console.log(d[i]);
            
            
             html += '<option value="&apos;' + d[i] + '&apos;">' + d[i]
                    + '</option>';
        }

 html += "</select>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }

        document.getElementById("ipppp").innerHTML = html;
        multi();

    });



}

function multi() {
    $("#ip2").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        enableFiltering:true
    });
}

  var callToolTip1 = function(fieldName, status) {
  if (fieldName == "branch2") {
       var errorMessage = "<span>Please Select Branch Name<span>";
   }
   else if (fieldName == "ipppp") {
       var errorMessage = "<span>Please Select Ip Address<span>";
   }
   
   else if (fieldName == "type") {
       //$("#email").tooltip('destroy');
       var errorMessage = "<span>Please Select Type<span>";
   }

else if (fieldName == "modeofaccess") {
	 
       var errorMessage = "<span>Please Select Mode of Access<span>";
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

 $('#ipppp').on('focusout', function () {
    	callToolTip1('ipppp', 'destroy');
	var usertype = $('#ip2').val();

	if (usertype == "") {
		callToolTip1('ipppp', 'show');
	}
	else {
		callToolTip1('ipppp', 'hide');
	}

	});
        
        $('#ipppp').on('focus', function() {
   callToolTip1('ipppp', 'destroy');
});
$('#branch2').on('focus', function() {
callToolTip1('branch2', 'destroy');
});
$('#type').on('focus', function() {
callToolTip1('type', 'destroy');
});
$('#modeofaccess').on('focus', function() {
callToolTip1('modeofaccess', 'destroy');
});

var hardEncypCheck = function() {
		  
		   //console.log(emailExistCheck());
		   indexError = 0;
		   
		   
		   
		   if ($('#ip2').find(":selected").text() === "") {

			   callToolTip1('ipppp', 'show');

		       if (indexError == 0) {

		       }
		       indexError = indexError + 1;
		   }

		   

		   if ($('#branch2').val().trim() === '') {
		     //  alert($('#FromDate').val().trim())
			   callToolTip1('branch2', 'show');
		      
		       indexError = indexError + 1;
		   }
		  
		  
		   if ($('#type').val() === ' ') {
			   callToolTip1('type', 'show');
		       
		       indexError = indexError + 1;
		   }
                   
                    if ($('#modeofaccess').val() === ' ') {
			   callToolTip1('modeofaccess', 'show');
		       
		       indexError = indexError + 1;
		   }
		 
		 
		   if (indexError > 0) {
		       return false;

		   } else {
		       $('#spinner').show();
		       return true;
		   }

		}
                
                $("#subcheckpatch").click(function() {
                
	 
				   if(!hardEncypCheck())
				   {
					
				       event.preventDefault();
				   }else if(hardEncypCheck())
				   {
					  
					   Setparavalue();
				   }
		
		
				}).show();
                                
                                
            
            $("#resetbtn").click(function() {
				callToolTip1('branch2','destroy');
				callToolTip1('ipppp','destroy');
				callToolTip1('type','destroy');
				callToolTip1('modeofaccess','destroy');
				
				$('#branch2').val("");
				$('#type').val(" ");
                                $('#modeofaccess').val(" ");
				 $("#ip2 option:selected").prop("selected", false);
			     $("#ip2").multiselect('refresh');
			     

				}).show();	
                                
                 function gettingValues23(){
          //       alert($('#ip2').val());
                 var getValues35 = $('#ip2').val();
                 $('#getHidenValues1').val(getValues35);
             }