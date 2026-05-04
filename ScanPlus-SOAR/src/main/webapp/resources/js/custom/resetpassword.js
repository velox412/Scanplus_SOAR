/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

$(function() {
        //console.log("Branch");
        
    var getBranch = 'getBranchnames';
//console.log('action='+getBranch);
    $.ajax({
        url:  getBranch,
          type: 'POST'
         


    }).done(function(data) {
       // console.log(data)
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

});

//function getIpaddress() {
//    //console.log("inside ipaddress");
//    var getuser = 'getIPfromBranch2';
//    $.ajax({
//        url: getuser,
//        type: 'POST',
//        dataType : 'JSON',
//        data: "bname=" + $('#branch2').val()
//    }).done(function(data) {
//    //console.log(data);
//     var pollingHost = data;
//        var d = pollingHost.toString().split(",");
//        var length = d.length - 1;
//        var html = " <option value=''>--Select IP Address--</option>";
//        for (var i = 0; i <= length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }
//        html += "</select>";
//
//        document.getElementById("ipadd").innerHTML = html;
//    });
//}

function getIPA() {

    var getuser = 'getHostname2';
    //alert('action='+getuser);
    $.ajax({
        url: getuser,
        type: 'POST',
        dataType : 'json',
        data: "branchname=" + $('#branch2').val()
        
    }).done(function(data) {
//alert(data);
console.log(data);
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
						var d = pollingHost.toString().split(
								",");
						var length = d.length;
						var html = " <option value=''>Please Select</option>";
						var ind, ip, atmid, len;
        var html = " <select class='form-control' tabindex='2' id='ipadd' name='ipadd' onchange='gettingValues23()'><option value=''>Please Select</option>";
 var ind, ip, atmid, len;
        for (var i = 0; i < length; i++) {
            console.log(d[i]);
					            ind = d[i].indexOf("#~");
					            len = d[i].length;
					            ip = d[i].substring(0, ind);
					            atmid = d[i].substring(ind + 2, len);
					            console.log("index" + ind)
            

             html += '<option value="' + ip + '">' + atmid
                    + '</option>';
        }

 html += "</select>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }

        document.getElementById("ipadd").innerHTML = html;
       
    });

}



  var callToolTip1 = function(fieldName, status) {
  if (fieldName == "branch2") {
       var errorMessage = "<span>Please Select Branch Name<span>";
   }
   else if (fieldName == "ipadd") {
       var errorMessage = "<span>Please Select Host Name<span>";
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

        $('#ipadd').on('focusout', function () {
    	callToolTip1('ipadd', 'destroy');
	var usertype = $('#ipadd').val();

	if (usertype == "") {
		callToolTip1('ipadd', 'show');
	}
	else {
		callToolTip1('ipadd', 'hide');
	}

	});
        
        $('#branch2').on('focusout', function () {
    	callToolTip1('branch2', 'destroy');
	var usertype = $('#branch2').val();

	if (usertype == "") {
		callToolTip1('branch2', 'show');
	}
	else {
		callToolTip1('branch2', 'hide');
	}

	});
        
        $('#ipadd').on('focus', function() {
            callToolTip1('ipadd', 'destroy');
        });
        
        $('#branch2').on('focus', function() {
            callToolTip1('branch2', 'destroy');
        });


        var hardEncypCheck = function() {
		  
		   //console.log(emailExistCheck());
		   indexError = 0;
		   
		   
		   
		   if ($('#ipadd').val() === "") {

			   callToolTip1('ipadd', 'show');

		       if (indexError == 0) {

		       }
		       indexError = indexError + 1;
		   }

		   

		   if ($('#branch2').val().trim() === '') {
		     //  console.log($('#FromDate').val().trim())
			   callToolTip1('branch2', 'show');
		      
		       indexError = indexError + 1;
		   }
		 
		 
		   if (indexError > 0) {
		       return false;

		   } else {
		       $('#spinner1').show();
		       return true;
		   }

		}
                
                $("#subcheckpatch").click(function() {
                
	// alert(jkdksdhf)
				   if(!hardEncypCheck())
				   {
					
				       event.preventDefault();
				   }else if(hardEncypCheck())
				   {
					//alert(fhdsf)  
					   Setparavalue();
                                            $('#spinner1').hide();
				   }
		
		
				}).show();
                                
                                
            
            $("#resetbtn").click(function() {
				callToolTip1('branch2','destroy');
				callToolTip1('ipadd','destroy');				
				
				$('#branch2').val("");
				$('#ipadd').val("");	     

				}).show();	
                                
                 
             
             
             

$("#resetbtnsuccess").click(function() {
    callToolTip2('timepicker2','destroy');
    
    $('#timepicker2').val("0:00");

}).show();


 
    function gettingValues23(){
                    
              // alert($('#ipadd').val());
                 var getValues35 = $('#ipadd').val();
                 $('#getHidenValues1').val(getValues35);
             }