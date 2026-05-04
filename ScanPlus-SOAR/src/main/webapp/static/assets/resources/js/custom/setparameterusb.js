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

//function getIpaddress() {
//    //alert("inside ipaddress");
//    var getuser = 'getIPfromBranch2';
//    //alert('action='+getuser);
//    $.ajax({
//        url: getuser,
//        type: 'POST',
//        dataType : 'JSON',
//        data: "bname=" + $('#branch2').val()
//    }).done(function(data) {
////alert(data);
////     var pollingHost = data;
////        var d = pollingHost.split(",");
////        var length = d.length - 1;
////        var html = " <option value=''>--Select OEM--</option>";
////        html=html+"<option value='All'>All</option>";
////        for (var i = 0; i < length; i++) {
////            html += '<option value="' + d[i] + '">' + d[i]
////                    + '</option>';
////        }
//
//        var pollingHost = data;
//        var d = pollingHost.toString().split(",");
//        var length = d.length ;
//        var html = " <select class='form-control' tabindex='2' id='ip2' name='ipadd'  multiple='multiple' >";
// var ind, ip, atmid, len;
//        for (var i = 0; i < length; i++) {
//            console.log(d[i]);
//            
//            
//             html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }
//
// html += "</select>";
////        for (var i = 0; i < length; i++) {
////            html += '<option value="' + d[i] + '">' + d[i]
////                    + '</option>';
////        }
//
//        document.getElementById("ipppp").innerHTML = html;
//        multi();
//
//    });
//
//
//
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


                                                var pollingHost = data;
						var d = pollingHost.toString().split(
								",");
						var length = d.length;
						var html = " <option value=''>Please Select</option>";
						var ind, ip, atmid, len;
        var html = " <select class='form-control' tabindex='2' id='ipadd' name='ipadd'><option value=''>Please Select</option>";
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
function multi() {
    $("#ipadd").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        enableFiltering:true
    });
}

  var callToolTip1 = function(fieldName, status) {
  if (fieldName == "branch2") {
       var errorMessage = "<span>Please Select Branch Name<span>";
   }
   else if (fieldName == "ipadd") {
       var errorMessage = "<span>Please Select Host Name<span>";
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
        
        $('#ipadd').on('focus', function() {
   callToolTip1('ipadd', 'destroy');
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
		   
		   
		   
		   if ($('#ipadd').find(":selected").text() === "") {

			   callToolTip1('ipadd', 'show');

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
                                
                                function Setparavalue()
            {
                //alert("SHital");
                var bname = $('#branch2').val();
                var ipadd = $('#ipadd').val()
                var serviceUrl = "usbprotectionmultiple";
                $('#spinner1').show();
                //alert($('#executevalue').val());
                //alert($('#writevalue').val());
                $.ajax({
                    type: 'POST',
                    url: serviceUrl,
                    data: "branch=" + $('#branch2').val()
                            + "&ip2=" + $('#ipadd').val()
                            + "&type=" + $('#type').val()
                            + "&modeofaccess=" + $('#modeofaccess').val()
                            + "&executeval=" + $('#executevalue').val()
                            + "&writeval=" + $('#writevalue').val()

                }).done(function(data) {
                 //   alert(data);
                    $('#spinner2').hide();

                    if (data === "cleintfail")
                    {
                        swal({
                            title: "Fail!",
                            text: "Client is not communicating",
                            type: "warning",
                            width: 300,
                            showCancelButton: !0,
                            confirmButtonClass: "btn btn-success",
                            cancelButtonClass: "btn btn-danger m-l-10",
                            preConfirm: function() {
                                var l = window.location;
                                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                                window.location.href = base_url + "/USBProtection/SetParameterUSB.jsp?ip=" + ipadd + "&branch=" + bname + "";
                            }
                        })
                    }
                    else if (data === "success")
                    {
                        swal({
                            title: "Success!",
                            text: "Policy Applied",
                            type: "success",
                            width: 300,
                            showCancelButton: !0,
                            confirmButtonClass: "btn btn-success",
                            cancelButtonClass: "btn btn-danger m-l-10",
                            preConfirm: function() {
                                var l = window.location;
                                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                                window.location.href = base_url + "/USBProtection/SetParameterUSB.jsp?ip=" + ipadd + "&branch=" + bname + "";
                            }
                        })
                    }
                    else
                    {
                        var newdata = data.split(",");

                        swal({
                            title: "Policy Details Set Successfully",
                            //text: "Total=" + newdata[0] + "Success=" + newdata[1] + "Fail=" + newdata[2],
                            type: "success",
                            width: 300,
                            showCancelButton: !0,
                            confirmButtonClass: "btn btn-success",
                            cancelButtonClass: "btn btn-danger m-l-10",
                            preConfirm: function() {
                                var l = window.location;
                                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                                window.location.href = base_url + "/USBProtection/SetParameterUSB.jsp?ip=" + ipadd + "&branch=" + bname + "";
                            }
                        })
                    }



                });
            }
            
            $("#resetbtn").click(function() {
				callToolTip1('branch2','destroy');
				callToolTip1('ipadd','destroy');
				callToolTip1('type','destroy');
				callToolTip1('modeofaccess','destroy');
				
				$('#branch2').val("");
				$('#type').val(" ");
                                $('#modeofaccess').val(" ");
				 $("#ipadd option:selected").prop("selected", false);
			     $("#ipadd").multiselect('refresh');
			     

				}).show();	