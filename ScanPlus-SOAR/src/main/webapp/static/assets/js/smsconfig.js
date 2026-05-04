window.onload = function () {
    
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/"
			+ l.pathname.split('/')[1];
	var serviceUrl = base_url + "/SMS/smsList"; 

    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        
        success: function (data) {/*
       
            console.log("smsmmmmmmmm")
            $('#loading').hide();
            $('#Listing_Copy').bootstrapTable("destroy");
            $("#Listing_Copy").bootstrapTable({
            	data: data5,
            });*/

            $('#Listing_Copy').dataTable().fnDestroy();
            var a= $("#Listing_Copy").DataTable(
                   
                    	{
            				'rowCallback' : function(row, data,
            						index) {
            					$(row).css('color', 'white')
            				},
            				columnDefs : [ {
            					targets : '_all',
            					render : function(data, type, row) {
            						return (data == 'NA' || data == 'na') ? '-' : data
            					}
            				} ],
            				   "bPaginate": false,
                               "bLengthChange": false,
                               "bFilter": true,
                               "bInfo": false,
                               "bAutoWidth": false,
                               retrieve: true,
//                               dom: 'Blfrtip',
                               scrollX:true,
                               data: data,
                               "searching": false
                    }).buttons().container().appendTo('#Listing_Copy_wrapper .col-md-6:eq(0)');

          



        }

    });


}




$("#submit-btnSMS").click(function () {
    //alert("okkkkkk");
	//smsConfigsave();
    if (!smsCheck())
    {
        event.preventDefault();
    } else if (smsCheck())
    {
    	//alert("inside submit");
        smsConfigsave();
    }
}).show();




$("#resetbtnSMS").click(function () {
    callToolTip231('cname', 'destroy');
    callToolTip231('cnamevalue', 'destroy');
    callToolTip231('apiname', 'destroy');
    callToolTip231('apiurl', 'destroy');
    callToolTip231('uname', 'destroy');
    callToolTip231('uservalue1', 'destroy');
    callToolTip231('userpswd', 'destroy');
    callToolTip231('pwdvalue1', 'destroy');
    callToolTip231('userID', 'destroy');
     callToolTip231('uidvalue', 'destroy');
      callToolTip231('text1', 'destroy');
      callToolTip231('textvalue', 'destroy');
       callToolTip231('active4', 'destroy');
       callToolTip231('otherinput1', 'destroy');
       callToolTip231('otherinput2', 'destroy');
       callToolTip231('otherinput3', 'destroy');
       callToolTip231('otherinput4', 'destroy');
       callToolTip231('otherinput5', 'destroy');
       callToolTip231('otherinput6', 'destroy');
       callToolTip231('otherinput7', 'destroy');
       callToolTip231('otherinput8', 'destroy');
       callToolTip231('otherinput9', 'destroy');
       callToolTip231('otherinput10', 'destroy');
       callToolTip231('otherinput11', 'destroy');
       callToolTip231('otherinput12', 'destroy');
       
       

           
    $('#cname').val('');
     $('#cnamevalue').val('');
    $('#apiname').val('');
    $('#apiurl').val('');
    $('#uname').val('');
    $('#uservalue1').val('');
    $('#userpswd').val('');
    
    $('#pwdvalue1').val('');
    $('#userID').val('');
    $('#uidvalue').val('');
     $('#text1').val('');
      $('#textvalue').val('');
     $('#active4').val('');
     $('#otherinput1').val('');
        $('#otherinput2').val('');
        $('#otherinput3').val('');
        $('#otherinput4').val('');
        $('#otherinput5').val('');
        $('#otherinput6').val('');
        $('#otherinput7').val('');
        $('#otherinput8').val('');
        $('#otherinput9').val('');
        $('#otherinput10').val('');
        $('#otherinput11').val('');
        $('#otherinput12').val('');

    
}).show();




var smsCheck = function () {


    indexError = 0;
     if ($('#cname').val() === '') {
        callToolTip231('cname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if ($('#apiname').val() === '') {
        callToolTip231('apiname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
      

    if ($('#apiurl').val().trim() === '') {
        callToolTip231('apiurl', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


 if ($('#uname').val().trim() === '') {
        callToolTip231('uname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
     if ($('#uservalue1').val() === '') {
        callToolTip231('uservalue1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
     if ($('#userpswd').val() === '') {
        callToolTip231('userpswd', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
if ($('#pwdvalue1').val() === '') {
        //console.log('inside time')
        callToolTip231('pwdvalue1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#userID').val() === '') {
        callToolTip231('userID', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#uidvalue').val() === '') {
        callToolTip231('uidvalue', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#text1').val() === '') {
        callToolTip231('text1', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

     if ($('#active4').val() === '') {
        callToolTip231('active4', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }



    if (indexError > 0) {
        return false;

    } 
    else
    {
       return true; 
    }
}



var smsConfigsave = function () {
    
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/"
			+ l.pathname.split('/')[1];
	var serviceUrl = base_url + "/SMS/getSmsConfig"; 
	$('#spinner').show();
   
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "cname="+$('#cname').val()
           + "&cnamevalue=" +"spalert_contact"
                + "&apiname=" + $('#apiname').val()
                + "&apiurl=" + $('#apiurl').val()
                + "&uname=" + $('#uname').val()
                + "&uservalue1=" + $('#uservalue1').val()
                
               + "&userpswd=" + $('#userpswd').val()
             + "&pwdvalue1=" + $('#pwdvalue1').val()
     + "&userID=" + $('#userID').val()
     + "&uidvalue=" + $('#uidvalue').val()
     + "&text1=" + $('#text1').val()
     + "&textvalue=" +"spalert_msg"
     + "&active4=" + $('#active4').val()
     + "&otherinput1=" + $('#otherinput1').val()
        + "&otherinput2=" + $('#otherinput2').val()
+ "&otherinput3=" + $('#otherinput3').val()
        + "&otherinput4=" + $('#otherinput4').val()
+ "&otherinput5=" + $('#otherinput5').val()
        + "&otherinput6=" + $('#otherinput6').val()
+ "&otherinput7=" + $('#otherinput7').val()
        + "&otherinput8=" + $('#otherinput8').val(),




    }).done(function (data) {
    	$('#spinner').hide();
        if(data=="success")
        {
          swal({
        	  background:'#191c24',
              title:"Insert!",
              text:"Record Insert Successfully",
              type:"success",
              width: 300,
             confirmButtonClass:"btn btn-danger",
                preConfirm: function () {
                	var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/adminsmsconfig";
                }

            })  
        }
       else{
            swal({
            	background : '#191c24',
				title : "Error!",
				text : "Somthing Went Wrong",
				type : "fail",
				width : 300,
				height : 200,

				buttons : false,
				allowOutsideClick : false,
                preConfirm: function () {
                	var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/adminsmsconfig";
                }

            })

        }



        $('#cname').val('');
      //  $('#cnamevalue').val('');
        $('#apiname').val('');
        $('#apiurl').val('');
        $('#uname').val('');
        $('#uservalue1').val('');
        $('#userpswd').val('');
        $('#pwdvalue1').val('');
        $('#userID').val('');
         $('#uidvalue').val('');
         $('#text1').val('');
         // $('#textvalue').val('');
         $('#active4').val('');
         $('#otherinput1').val('');
        $('#otherinput2').val('');
        $('#otherinput3').val('');
        $('#otherinput4').val('');
        $('#otherinput5').val('');
        $('#otherinput6').val('');
        $('#otherinput7').val('');
        $('#otherinput8').val('');
        $('#otherinput9').val('');
        $('#otherinput10').val('');


    });
}


var callToolTip231 = function(fieldName, status) {
    if (fieldName == "apiname")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Enter API Name<span>";
    }
    if (fieldName == "apiurl")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Enter API URL<span>";
    }
    if (fieldName == "uname")
    {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Username<span>";
    }
    if (fieldName == "uservalue1")
    {
       // $("#srcpath").tooltip('destroy');
        var errorMessage = "<span>Please Enter  Value<span>";
    }
    if (fieldName == "cname")
    {
       // $("#cname").tooltip('destroy');
        var errorMessage = "<span>Please Enter Contact Variable<span>";
    }
//   
//     
    if (fieldName == "userpswd")
    {
       // $("#despath").tooltip('destroy');
        var errorMessage = "<span>Please Enter User Password<span>";
    }
    else if (fieldName == "pwdvalue1")
    {
        var errorMessage = "<span>Please Enter  Value<span>";
    }
    else if (fieldName == "userID") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter User ID<span>";
    }
    else if (fieldName == "uidvalue") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Value<span>";
    }
    else if (fieldName == "text1") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Text<span>";
    }
//    else if (fieldName == "textvalue") {
//        //$("#email").tooltip('destroy');
//        var errorMessage = "<span>Please Enter value<span>";
//    }
    else if (fieldName == "active4") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Activation<span>";
    }

    $("#" + fieldName).tooltip({
        trigger: 'manual',
        placement: 'top',
        title: errorMessage,
        animation:true,
        delay: 1000,
        html: true
    });

    if (status == "show")
    {
        $("#" + fieldName).tooltip('show');
    }
    else
    {
        $("#" + fieldName).tooltip('hide');
    }
}



var count=0;
function AddFunc() {
	  
	    count = count + 1;
	    var x = document.getElementById("other1");
	    var y = document.getElementById("other2");
	     var z = document.getElementById("other3");
	      var a = document.getElementById("other4");
	       var b = document.getElementById("other5");
	       
	       
	    if (x.style.display === "none") {
	        x.style.display = "block";
	    } else if (y.style.display === "none") {
	        y.style.display = "block";
	    }
	    else if (z.style.display === "none") {
	        z.style.display = "block";
	    }
	    else if (a.style.display === "none") {
	        a.style.display = "block";
	    }
	    else if (b.style.display === "none") {
	        b.style.display = "block";
	    }
	    else {
	        x.style.display = "none";
	        y.style.display = "none";
	        z.style.display = "none";
	        a.style.display = "none";
	        b.style.display = "none";
	    }

	}




$("#test_button1").click(function() {
    
    
    
	  
	   if( $('#otherinput1').val()!="" && $('#otherinput2').val()!="" && $('#otherinput3').val()!="" && $('#otherinput4').val()!="" && $('#otherinput2').val()!="" && $('#otherinput3').val()!="" && $('#otherinput4').val()!="" && $('#otherinput5').val()!="" && $('#otherinput6').val()!="" && $('#otherinput7').val()!="" && $('#otherinput8').val()!="")
	   {
	      $('#tomailsms').val($('#apiurl').val()+"?"+$('#uname').val()+"="+$('#uservalue1').val()+"&"+$('#userpswd').val()+"="+$('#pwdvalue1').val()+"&"+$('#userID').val()+"="+$('#uidvalue').val()+"&"+$('#text1').val()+"="+$('#textvalue').val()+"&"+$('#cname').val()+"="+$('#cnamevalue').val()+"&"+$('#otherinput1').val()+"="+$('#otherinput2').val()+"&"+$('#otherinput3').val()+"="+$('#otherinput4').val()+"&"+$('#otherinput5').val()+"="+$('#otherinput6').val()+"&"+$('#otherinput7').val()+"="+$('#otherinput8').val());
	   } 
	   
	   else if($('#otherinput1').val()!="" && $('#otherinput2').val()!=""&& $('#otherinput3').val()!="" && $('#otherinput4').val()!=""  )
	   {
	      $('#tomailsms').val($('#apiurl').val()+"?"+$('#uname').val()+"="+$('#uservalue1').val()+"&"+$('#userpswd').val()+"="+$('#pwdvalue1').val()+"&"+$('#userID').val()+"="+$('#uidvalue').val()+"&"+$('#text1').val()+"="+$('#textvalue').val()+"&"+$('#cname').val()+"="+$('#cnamevalue').val()+"&"+$('#otherinput1').val()+"="+$('#otherinput2').val()+"&"+$('#otherinput3').val()+"="+$('#otherinput4').val());
	   } 
	   
	   else if($('#otherinput1').val()!="" && $('#otherinput2').val()!="" && $('#otherinput3').val()!="" && $('#otherinput4').val()!="" && $('#otherinput5').val()!="" && $('#otherinput6').val()!="")
	   {
	      $('#tomailsms').val($('#apiurl').val()+"?"+$('#uname').val()+"="+$('#uservalue1').val()+"&"+$('#userpswd').val()+"="+$('#pwdvalue1').val()+"&"+$('#userID').val()+"="+$('#uidvalue').val()+"&"+$('#text1').val()+"="+$('#textvalue').val()+"&"+$('#cname').val()+"="+$('#cnamevalue').val()+"&"+$('#otherinput1').val()+"="+$('#otherinput2').val()+"&"+$('#otherinput3').val()+"="+$('#otherinput4').val()+"&"+$('#otherinput5').val()+"="+$('#otherinput6').val());
	   }  
	   else{
	        $('#tomailsms').val($('#apiurl').val()+"?"+$('#uname').val()+"="+$('#uservalue1').val()+"&"+$('#userpswd').val()+"="+$('#pwdvalue1').val()+"&"+$('#userID').val()+"="+$('#uidvalue').val()+"&"+$('#text1').val()+"="+$('#textvalue').val()+"&"+$('#cname').val()+"="+$('#cnamevalue').val());
	      
	            
	            }
	    
	    $("#modelSendmail2").modal("show");
	        
	    
	}).show();





function deleteSMS22(id) {
	 

	    swal({
			background : '#191c24',
			title : "Are you sure?",
			text : "Record Delete",
			type : "warning",
			width : 300,
			height : 200,
			showCancelButton : false,
			confirmButtonClass : "btn btn-success",
			cancelButtonClass : "btn btn-danger m-l-10",
			confirmButtonText : "Yes"
		
	    }).then(function () {

	    	var l = window.location;
	    	var base_url = l.protocol + "//" + l.host + "/"
	    			+ l.pathname.split('/')[1];
	    	var serviceUrl = base_url + "/SMS/deleteSMS";
	       
	        $.ajax({
	            type: 'POST',
	            url: serviceUrl,
	            data: 'id='+id  

	        }).done(function (data) {

	            if (data === "success") {
	                swal({
						background : '#191c24',
						title : "Success!",
						text : "Record Delete",
						type : "success",
						width : 300,
						height : 200,
						showCancelButton : false,
						confirmButtonClass : "btn btn-danger",
						cancelButtonClass : "btn btn-danger m-l-10",
						confirmButtonText : "OK",
	                    preConfirm: function () {
	                        var l = window.location;
	                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	                        window.location.href = base_url + "/admin/adminsmsconfig";
	                    }

	                })

	            }
	            else if (data === "fail") {
	                swal({
						title : "Error!",
						text : "Somthing Went Wrong",
						type : "fail",
						width : 300,
						height : 200,

						buttons : false,
						allowOutsideClick : false,
	                    preConfirm: function () {
	                        var l = window.location;
	                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	                        window.location.href = base_url + "/admin/adminsmsconfig";
	                    }

	                })

	            }
	        });
	    })
	}