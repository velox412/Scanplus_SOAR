//-------------------Branch Details------------------------
$(document).ready(function() {
	 $("#severity_type").multiselect({
	        buttonWidth: '97%',
	        includeSelectAllOption: true,
	        enableFiltering: true
	    });
	 $("#severity_typeedit").multiselect({
	        buttonWidth: '97%',
	        includeSelectAllOption: true,
	        enableFiltering: true
	    });
//alert('ok')
    $("#dataTable1").DataTable();
    var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/notificationDetails";
   
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data) {
           // console.log("SHITAL="+data);
            var a = $("#dataTable1").DataTable(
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
                lengthChange : !1,
               "processing" : true,
                // "dom": 'rt',
               scrollX:true,
                "pageLength" : 10,
                data: data,
                columns: [
                     
                 {
                    title: "Sr No"
                },
               
                {
                    title: "Action"
                },

                {
                    title: "Severity Type"
                },{
                    title: "Edit"
                }

                ],
                "searching": false,

                           "oLanguage" : { // the caption next to the search box
                               "sSearch" : "Search:"
                          },
                          buttons : [ "copy","excel", "pdf", "colvis" ]
            });





        });
    $('#dataTable1').dataTable().fnDestroy();
});
function sethidden() {
    var abc = $("#severity_type").val();
    $("#policynamehidden").val(abc);
    $('#policynamehidden').attr('value', abc);
}
function sethiddenedit() {
    var abc = $("#severity_typeedit").val();
  //  alert("dataaa:"+$("#policynameedithidden").val(abc))
    $("#policynameedithidden").val(abc);
    $('#policynameedithidden').attr('value', abc);
}
$("#cancel-btn").click(function() {
	//alert('ok')
	$("#editUser").modal("hide");

}).show();
function showseveritytype() {
	
    var action = $('#action').val();
    //alert(action)
    var abc = $("#action").val();
  $("#branchhidden").val(abc);
    $('#branchhidden').attr('value', abc);
if(action==='on'){
	//alert('if')
	$('#severity_typeDiv1').show();
        var html = ' <select class="form-control" id="severity_type" style="color: white;background-color: #2A3038;"name="severity_type" multiple="multiple" data-toggle="tooltip"  onchange="JavaScript:sethidden()">';
        html += '<option value="Emergency">Emergency</option>';
        html += '<option value="Alert">Alert</option>';
        html += '<option value="Critical">Critical</option>';
        html += '<option value="Error">Error</option>';
        html += '<option value="Warning">Warning</option>';
        html += '<option value="Notice">Notice</option>';
        html += '<option value="Information">Information</option>';
        html += '<option value="Debug">Debug</option>';
        html += '<option value="Threat Alert">Threat</option>';
       
        document.getElementById("severity_typeDiv").innerHTML = html;
        multi3();
}
else {
	//alert('else')
	$('#severity_typeDiv1').hide();
	
	
	
}
}
function multi3() {

    $("#severity_type").multiselect({
        buttonWidth: '97%',
        includeSelectAllOption: true,
        enableFiltering: true
    });
}
function multi31() {

    $("#severity_typeedit").multiselect({
        buttonWidth: '97%',
        includeSelectAllOption: true,
        enableFiltering: true
    });
}
var callToolTip3 = function(fieldName, status) {
if (fieldName == "action") {
        var errorMessage = "<span>Please Select Action<span>";
    }
if (fieldName == "severity_typeDiv") {
    var errorMessage = "<span>Please Select Severity Type<span>";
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


//focus out

$('#action').on('focusout', function() {

    var usertype = $('#action').val();

    if (usertype.trim() == "") {
        callToolTip3('action','show');
       }else{
           callToolTip3('action','hide');
       }
});


$('#action').on('focus', function() {
    callToolTip3('action', 'destroy');
});




var addnotificationCheck= function() {

    //console.log(emailExistCheck());
    indexError = 0;

   
    if ($('#action').val().trim() === '') {
        callToolTip3('action', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#action').val()==='on') {
    
    	 var selectedValues = [];
    	    $("#severity_type :selected").each(function() {
    	        selectedValues.push($(this).val());
    	    });
    	     //alert("selectedValues " + selectedValues.toString() === '');
    	    if (selectedValues.toString() === '') {
    	        callToolTip3('severity_typeDiv', 'show');

    	        indexError = indexError + 1;
    	    }
//    	if ($('#severity_type').val().trim() === '') {
//        callToolTip3('severity_type', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
   // }
    }


    if(indexError > 0) {
        return false;

    } else {

        return true;
    }
}

var addnotificationCheck1= function() {

    //console.log(emailExistCheck());
//alert($('#actionEdit').val())
    indexError = 0;
    if ($('#actionEdit').val()==='on') {
        
   	 var selectedValues = [];
   	    $("#severity_typeedit :selected").each(function() {
   	        selectedValues.push($(this).val());
   	    });
   	   //  alert("selectedValues " + selectedValues.toString() === '');
   	    if (selectedValues.toString() === '') {
   	        callToolTip4('severity_typeeditDiv', 'show');

   	        indexError = indexError + 1;
   	    }
    }
//    if ($('#actionEdit').val().trim() === '') {
//        callToolTip3('actionEdit', 'show');
//        if (indexError == 0) {
//
//        }
//        indexError = indexError + 1;
//    }


    if(indexError > 0) {
        return false;

    } else {

        return true;
    }
}




var callToolTip4 = function(fieldName, status) {

   if (fieldName == "severity_typeeditDiv") {
        var errorMessage = "<span>Please Select Severity<span>";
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



$('#severity_typeedit').on('focusout', function() {

    var usertype = $('#nseverity_typeedit').val();

    if (usertype.trim() == "") {
        callToolTip4('severity_typeedit','show');
       }else{
           callToolTip4('severity_typeedit','hide');
       }
});


$('#severity_typeedit').on('focus', function() {
    callToolTip4('severity_typeedit', 'destroy');

  
});






var addnotificationSave = function() {
   // alert("add company")
  // var serviceUrl ="addBranch";
    var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/addnotification";
   // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "&action=" + $('#action').val()
        + "&SeverityName=" + $('#policynamehidden').val()
    }).done(function(data){

     //  alert("data)")
    	  if(data=="insert"){
                swal({
                	background:'#191c24',
                    title:"Successfully!",
                    text:"Record Insert successfully!",
                    type:"success",
                    width: 300,
                  showCancelButton:false,
                    confirmButtonClass:"btn btn-success",
                   // cancelButtonClass:"btn btn-danger m-l-10"
//                }).then(function (data) {
                    preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/adminsetnotification";
                    }
                    });
            }else{

                swal({
                	background:'#191c24',
                    title:"Update!",
                    text:"Record Update successfully!",
                    type:"success",
                    width: 300,
                  //  showCancelButton:!0,
                    confirmButtonClass:"btn btn-danger",
                   // cancelButtonClass:"btn btn-danger m-l-10"
                    preConfirm: function () {
//                }).then(function (data) {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/admin/adminsetnotification";
                    }
                    });
            }
    });
}

$("#submit-btn").click(function() {
//alert('ok')
 if(!addnotificationCheck())
    {
        event.preventDefault();

    }else if(addnotificationCheck())
    {
    	///alert('addd notification')
    	addnotificationSave();
    }

}).show();
$("#submitupdate-btn").click(function() {
	//alert('ok')
	 if(!addnotificationCheck1())
	    {
	        event.preventDefault();

	    }else if(addnotificationCheck1())
	    {
	    	//alert('addd notification')
	    	updatenotificationSave();
	    }

	}).show();



 $("#resetbtn").click(function() {
$('#action').val('');
//$('#severity_type').val('');
$("#severity_type option:selected").prop("selected", false);
$("#severity_type").multiselect('refresh');
      callToolTip3('action','destroy');
      callToolTip3('severity_typeDiv', 'destroy');

}).show();
 function editUserDetails(username)
 {
  // alert(username);
    var arr= username.split("_");
    //alert(arr[0]);
   
    $("#actionEdit").val(arr[1]);
   // var action1=$("#actionEdit").val(arr[1]);
    var s=JSON.stringify($('#actionEdit').val());
  //  alert(s)
    if($("#actionEdit").val()==='on'){
    	//alert('if')
    	$('#severity_typeeditDiv1').show();
            var html = ' <select class="form-control" id="severity_typeedit" style="color: white;background-color: #2A3038;" name="severity_typeedit" multiple="multiple" data-toggle="tooltip"  onchange="JavaScript:sethiddenedit()">';
            html += '<option value="Emergency">Emergency</option>';
            html += '<option value="Alert">Alert</option>';
            html += '<option value="Critical">Critical</option>';
            html += '<option value="Error">Error</option>';
            html += '<option value="Warning">Warning</option>';
            html += '<option value="Notice">Notice</option>';
            html += '<option value="Information">Information</option>';
            html += '<option value="Debug">Debug</option>';
            html += '<option value="Threat Alert">Threat</option>';
           
            document.getElementById("severity_typeeditDiv").innerHTML = html;
            multi31();
    }
    else {
    //	alert('else')
    	$('#severity_typeeditDiv1').hide();
    	
    	
    	
    }
     $("#modelview").modal("show");
 }
 function updatenotificationSave() {


	 var l = window.location;
	   	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	   	var serviceUrl = base_url + "/admin/updatesetnotification";
$.ajax({
type: 'POST',
      url: serviceUrl ,
      data : "&actionEdit=" + $('#actionEdit').val()
      + "&severity_typeedit=" + $('#policynameedithidden').val(),
      success: function(data) {
          //alert("fhgkdsf" + data)
      if (data === "success") {
      swal({
    	  background:'#191c24',
      title: "Successful!",
              text: "Record Updated Successfully",
              type: "success",
              width: 300,
              height: 200,
              //           		 showCancelButton: false,
//                confirmButtonClass: "btn btn-danger",
//                cancelButtonClass: "btn btn-danger m-l-10",
//                confirmButtonText: "OK",
              buttons: false,
              allowOutsideClick: false,
              preConfirm: function() {
              var l = window.location;
                      var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                      window.location.href = base_url + "/admin/adminsetnotification";
              }
      })
      }

      else {

      swal({
    	  background:'#191c24',
      title: "Unsuccessful!",
              text: "Record not updated",
              type: "error",
              width: 300,
              height: 200,
              //           		 showCancelButton: false,
//                confirmButtonClass: "btn btn-danger",
//                cancelButtonClass: "btn btn-danger m-l-10",
//                confirmButtonText: "OK",
              buttons: false,
              allowOutsideClick: false,
              preConfirm: function() {
              var l = window.location;
                      var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                      window.location.href = base_url + "/admin/adminsetnotification";
              }
      })
      }



      }
})
}

	