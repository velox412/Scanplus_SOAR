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

function getIpaddress() {
    //console.log("inside ipaddress");
    var getuser = 'getIPfromBranch2';
    $.ajax({
        url: getuser,
        type: 'POST',
        dataType : 'JSON',
        data: "bname=" + $('#branch2').val()
    }).done(function(data) {
    //console.log(data);
     var pollingHost = data;
        var d = pollingHost.toString().split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Select IP Address--</option>";
        for (var i = 0; i <= length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }
        html += "</select>";

        document.getElementById("ipadd").innerHTML = html;
    });
}

  var callToolTip1 = function(fieldName, status) {
  if (fieldName == "branch2") {
       var errorMessage = "<span>Please Select Branch Name<span>";
   }
   else if (fieldName == "ipadd") {
       var errorMessage = "<span>Please Select Ip Address<span>";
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
				callToolTip1('ipadd','destroy');				
				
				$('#branch2').val("");
				$('#ipadd').val("");	     

				}).show();	
                                
                 function gettingValues23(){
                // console.log($('#ipadd').val());
                 var getValues35 = $('#ipadd').val();
                 $('#getHidenValues1').val(getValues35);
             }
             
             
             
var callToolTip2 = function(fieldName, status) {
  if (fieldName == "timepicker2") {
       var errorMessage = "<span>Please Select Timepicker<span>";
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
     
     $('#timepicker2').on('focusout', function () {
    	callToolTip1('timepicker2', 'destroy');
	var usertype = $('#timepicker2').val();
        console.log("Time value: "+usertype)
	if (usertype == "0:00") {
		callToolTip2('timepicker2', 'show');
	}
	else {
		callToolTip2('timepicker2', 'hide');
	}

	});
        
        $('#timepicker2').on('focus', function() {
            callToolTip1('timepicker2', 'destroy');
        });
      
   
var Timebasecheck = function () {

    indexError = 0;
    
    if($('#timepicker2').val()<= '0:06') {
        swal({
            text: "Please Access should be greater than 7 min",
            width: 300
        })
        //   swal("Please set time period for admin access");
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
             
$("#submittimebased").click(function() {
    //console.log(d)
    $('#spinner1').show();
    if (!Timebasecheck())
    {
        $('#spinner1').hide();
        event.preventDefault();
    } else
    {
        //$('#loadingpass1').show();
        var time = document.getElementById("timepicker2").value;
        var ip = document.getElementById("ipaddress").value;
        var atmuser = document.getElementById("atmuser").value;
        var adminuser = document.getElementById("adminuser").value;
        
        console.log("time=" +time + " , ip=" +ip + " , atmuser=" +atmuser + " , adminuser=" +adminuser)

        if (time == "") {
            swal({
                title: "Something Went Wrong..!!",
                text: "Please Select Time!",
                type: "success",
                width: 300,
                confirmButtonClass: "btn btn-danger",
            })

        } else {

            var getTimeBased = 'administratorLoginAction';
            $.ajax({
                type: "POST",
                url: getTimeBased,
                data: "username=" + adminuser + "&ip=" + ip + "&timeBase=" + time + "&atmusername=" + atmuser,
                success: function (html1) {

                    $('#spinner1').hide();

                    if (html1 == "success")
                    {

                        swal({
                            title: "Successfully!",
                            text: "Time Base Admin Access Set Successfully!",
                            type: "success",
                            width: 300,
                            confirmButtonClass: "btn btn-success",
                            confirmButtonText: "OK",
                            preConfirm: function () {
                                var l = window.location;
                                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                                window.location.href = base_url + "/UserAccessControl/timebasedadminaccess.jsp";
                            }
                        })




                    }
                    //start auto
                    else if (html1 == "nullautouser")
                    {
                        swal({
                            title: "Fail!",
                            text: "Please Add Auto User",
                            type: "warning",
                            width: 300,
                            confirmButtonClass: "btn btn-success",
                            confirmButtonText: "OK",
                            preConfirm: function () {
                                var l = window.location;
                                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                                window.location.href = base_url + "/UserAccessControl/timebasedadminaccess.jsp";
                            }
                        })

                    }
                    else if (html1 == "nullautouserpassword")
                    {
                        swal({
                            title: "Fail!",
                            text: "Please Add Auto User Password",
                            type: "warning",
                            width: 300,
                            confirmButtonClass: "btn btn-success",
                            confirmButtonText: "OK",
                            preConfirm: function () {
                                var l = window.location;
                                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                                window.location.href = base_url + "/UserAccessControl/timebasedadminaccess.jsp";
                            }
                        })

                    }

                    else if (html1 == "wrongautocredential")
                    {
                        swal({
                            title: "Fail!",
                            text: "Add Password of Admin and ATM User",
                            type: "warning",
                            width: 300,
                            confirmButtonClass: "btn btn-success",
                            confirmButtonText: "OK",
                            preConfirm: function () {
                                var l = window.location;
                                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                                window.location.href = base_url + "/UserAccessControl/timebasedadminaccess.jsp";
                            }
                        })

                    }
                    //end auto

                    else if (html1 == "nullPassword")
                    {
                        swal({
                            title: "Fail!",
                            text: "Please Add Admin User Password",
                            type: "warning",
                            width: 300,
                            confirmButtonClass: "btn btn-success",
                        })

                    }

                    else if (html1 == "failTCP")
                    {
                        swal({
                            title: "Fail!",
                            text: "Client is Not Communicating",
                            type: "warning",
                            width: 300,
                            confirmButtonClass: "btn btn-success",
                        })

                    }
                    else if (html1 == "failPassword")
                    {
                        swal({
                            title: "Fail!",
                            text: "Username Password Wrong of Admin User",
                            type: "warning",
                            width: 300,
                            confirmButtonClass: "btn btn-success",
                        })

                    }
                    else if (html1 == "policyPresent")
                    {
                        swal({
                            title: "Fail!",
                            text: "Policy Already Set",
                            type: "warning",
                            width: 300,
                            confirmButtonClass: "btn btn-success",
                        })

                    }




                    else
                    {

                        swal({
                            title: "Something Went Wrong..!!",
                            text: "Password is Not Match!:" + html1,
                            type: "warning",
                            width: 300,
                            confirmButtonClass: "btn btn-danger",
                        })

                    }





                }
            });
        }
    }


})             

$("#resetbtnsuccess").click(function() {
    callToolTip2('timepicker2','destroy');
    
    $('#timepicker2').val("0:00");

}).show();	                            
                 