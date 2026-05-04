/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
 $(function() {

                    //from Date picker
                    $('#FromDate').datetimepicker({
                        autoclose : true,
                        format : 'yyyy-mm-dd hh:ii:ss',
                        todayHighlight:!0
                    }).on('change', function(){
//        ToolTip('FromDate', 'hide');
    });

                    // to Date picker 
                    $('#ToDate').datetimepicker({
                        autoclose : true,
                        format : 'yyyy-mm-dd hh:ii:ss',
                        todayHighlight:!0
                    }).on('change', function(){
//        ToolTip('ToDate', 'hide');
    });
        

                });
                
                
                
//$(function() {
//        //alert("Branch");
//        
//    var getIpaddress = 'getIpAddress';
////alert('action='+getBranch);
//    $.ajax({
//        url:  getIpaddress,
//          type: 'POST'
//         
//
//
//    }).done(function(data) {
//       // alert(data)
//        var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//        var html = " <option value=''>--Select IP Address--</option>";
//        html=html+"<option value='All'>All</option>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }
//
//        document.getElementById("ipadd").innerHTML = html;
//
//
//    });
//
//    $("#ip2").multiselect({
//        includeSelectAllOption: true,
//        buttonWidth: '100%',
//        enableFiltering:true
//    });
//});

$(function () {

    var getuser = 'gethostnameonly';
    //alert("fddf")
    $.ajax({
        url: getuser,
        type: 'POST',
       // dataType : 'json',
       // data: "ipadd=" + $('#ipadd').val()
        
    }).done(function(data) {
   // alert(data);

var pollingHost = data;
	    var d = pollingHost.toString().split(",");	
		var length = d.length;
		
	var ind, ip, atmid, len;
                var html = " <select class='form-control'  id='ipadd' name='ipadd'>";
                 html += " <option value=''>--Select Host Name--</option>";
                var ind, ip, atmid, len;
        for (var i = 0; i < length; i++) {
         
             html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }


 html += "</select>";

        document.getElementById("ipadd1").innerHTML = html;
       // multi();

    });



});

 var callToolTip1 = function(fieldName, status) {
  if (fieldName == "FromDate") {
       var errorMessage = "<span>Please Select From Date<span>";
   }
   else if (fieldName == "ToDate") {
       var errorMessage = "<span>Please Select To Date<span>";
   }
   
   else if (fieldName == "ipadd") {
       //$("#email").tooltip('destroy');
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

$('#FromDate').on('focus', function() {
callToolTip1('FromDate', 'destroy');
});
$('#ToDate').on('focus', function() {
callToolTip1('ToDate', 'destroy');
});
$('#ipadd').on('focus', function() {
callToolTip1('ipadd', 'destroy');
});


var hardEncypCheck = function() {
		  
		   //console.log(emailExistCheck());
		   indexError = 0;
		   
		   
		   
		   if ($('#FromDate').val().trim() === '') {
		     //  alert($('#FromDate').val().trim())
			   callToolTip1('FromDate', 'show');
		      
		       indexError = indexError + 1;
		   }

		   

		   if ($('#ToDate').val().trim() === '') {
		     //  alert($('#FromDate').val().trim())
			   callToolTip1('ToDate', 'show');
		      
		       indexError = indexError + 1;
		   }
		  
		  
		   if ($('#ipadd').val() === '') {
			   callToolTip1('ipadd', 'show');
		       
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
					  true;
					   //Setparavalue();
				   }
		
		
				}).show();
                                
function Setparavalue()
            {
                //alert("SHital");
                var bname = $('#branch2').val();
                var ipadd = $('#ip2').val()
                var serviceUrl = "activityreportsuccess";
                $('#spinner1').show();
                //alert($('#executevalue').val());
                //alert($('#writevalue').val());
                $.ajax({
                    type: 'POST',
                    url: serviceUrl,
                    data: "FromDate=" + $('#FromDate').val()
                            + "&ToDate=" + $('#ToDate').val()
                            + "&ipadd=" + $('#ipadd').val()
                            

                }).done(function(data) {
                    //alert(data)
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
				callToolTip1('FromDate','destroy');
				callToolTip1('ToDate','destroy');
				callToolTip1('ipadd','destroy');
				//callToolTip1('modeofaccess','destroy');
				
				$('#FromDate').val("");
				$('#ToDate').val(" ");
                                $('#ipadd').val(" ");
//				 $("#ip2 option:selected").prop("selected", false);
//			     $("#ip2").multiselect('refresh');
			     

				}).show();