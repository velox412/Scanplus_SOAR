 $(document).ready(function() {

                                               $.ajax({
                                                        url: 'getCommandName',
                                                        type: 'POST',
                                                        dataType: 'json'

                                                    }).done(function(data) {
                                                        ////alert(data)
                                                        var d = data;
                                                        //     ////alert(d);
                                                        var length = d.length;
                                                        var html = " <option value=''>--Select Command--</option>";
                                                        for (var i = 0; i < length; i++) {
                                                            html += '<option value="' + d[i] + '">' + d[i]
                                                                    + '</option>';
                                                        }

                                                        document.getElementById("Cname").innerHTML = html;

                                                    }); 

                                                    ////alert("hiui")
                                                    var getBranch = 'getBranchValues';

                                                    $.ajax({
                                                        url: getBranch,
                                                        type: 'POST',
                                                        dataType: 'json'

                                                    }).done(function(data) {
                                                        ////alert(data)
                                                        var d = data;
                                                        //     ////alert(d);
                                                        var length = d.length;
                                                        var html = " <option value=''>--Select Branch--</option>";
                                                        for (var i = 0; i < length; i++) {
                                                            html += '<option value="' + d[i] + '">' + d[i]
                                                                    + '</option>';
                                                        }

                                                        document.getElementById("bname").innerHTML = html;

                                                    });
 });

$('#submit-btn').click(function() {
   ////alert("hiii btn"+$('#Hname').val());
   var ip=$('#Hname').val().split(',');
   var finalip=ip[1];
   ////alert(finalip)
    $.ajax({
                    url:"showCommand",  //action name of struts
                    type:"POST",
                    data:'Hname=' + finalip
                + '&Cname=' + $('#Cname').val(),
               
                    
                    success: function(data22){
                       //////alert("data22:::" + data22);
                       if(data22==='success')
                       {
                         ////alert("success");
                          swal({
                    title: "Successfully",
                    text: "Connected<br>",
                    type: "success",
                    width: 350,
                    height: 200,
                    confirmButtonClass: "btn btn-success",
                    confirmButtonText: "OK"
                });
                       }
                       else if(data22==='fail')
                       {
                       //  ////alert("fail");
                          swal({
                    title: "Failed",
                    text: "Data Not Reached <br>",
                    type: "error",
                    width: 350,
                    height: 200,
                    confirmButtonClass: "btn btn-success",
                    confirmButtonText: "OK"
                });
                       }
                       else 
                       {
                         //  ////alert("not comu");
                          swal({
                    title: "Failed",
                    text: "Client Not Communicated <br>",
                    type: "error",
                    width: 350,
                    height: 200,
                    confirmButtonClass: "btn btn-success",
                    confirmButtonText: "OK"
                });
                       }
                       
                            
                    }
                    
                
                });
   
});
 
function getPcNameForRuncommands(){

var getPcName='getPCValuesForRuncommands';

$.ajax({
        url :getPcName,
        type : 'POST',
        dataType:'json',
        data: "bname=" + $('#bname').val()

}).done(function(data) {
////alert("data"+data);
      var d = data;
    // ////alert(d);
       var length=d.length;
       var d1;
        var html ="<option value='-1'>--please select--</option>";
       
        for (var i = 0; i < length; i++) {
            d1= d[i].toString().split(",");
       // ////alert(d1);
      var j=0;
            html += '<option value="' +d[i]+ '">' + d1[j]
            + '</option>';
        }
        document.getElementById("Hname").innerHTML=html;
//         multi235();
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



$("#resetbtn").click(function() {
   //alert("reset");
   // callToolTip4('bname', 'destroy');
   // callToolTip4('Hname', 'destroy');
   // callToolTip4('materialCode', 'destroy');
     $('#bname').val("");
     
       $('#Hname').prop('selectedIndex',0);
      $('#Cname').val("");
      
}).show();     