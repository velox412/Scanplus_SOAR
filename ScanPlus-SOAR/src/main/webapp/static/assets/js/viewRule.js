var callToolTip3 = function (fieldName, status) {
    if (fieldName === "rulename") {
        var errorMessage = "<span>Please Enter Rule Name Name <span>";
    } else if (fieldName === "rulemsg") {
        var errorMessage = "<span>Please Enter Message <span>";
    } else if (fieldName === "Setsourcetype ") {
        var errorMessage = "<span>Please Select Source <span>";
    } else if (fieldName === "sevierity ") {
        var errorMessage = "<span>Please Select Sevierity <span>";
    }

    $("#" + fieldName).tooltip({
        trigger: 'manual',
        placement: 'top',
        title: errorMessage,
        animation: true,
        delay: 1000,
        html: true
    });

    if (status === "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }
};



//Listing

$(function () {
    //alert("All Rules");
	 var l = window.location;
     var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	   	var serviceUrl =base_url + "/admin/allrulelisting";
   // var serviceUrl = "allrulelisting";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json'
    }).done(function (data) {
        $('#allrulestable').DataTable().destroy();
        var a = $("#allrulestable").DataTable(
                {
                    lengthChange: !1,
                    pageLength: 10,
                    lengthChange: false,
                    lengthMenu: [[10, 50, 100, -1], [10, 50, 100, "All"]],
                    retrieve: true,
                   // dom: 'Blfrtip',
                    scrollx:true,
                    data: data,
         
                    "oLanguage": {// the caption next to the search box
                        "sSearch": "Search:"
                    }
                });

    });

});

//view Rule
function viewRule(rule_name) {
 //   alert(rule_name);

var temp=new Array()
var l = window.location;
var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
  	var serviceUrl =base_url + "/admin/viewRuleDetails";
 //var serviceUrl = "viewRuleDetails";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
    dataType: 'json',
        data: "rulename=" + rule_name
    }).done(function (data) {
        //alert(data)
        temp=data.toString().split("#,");
       
       
       document.getElementById('rulevalue').innerHTML = $.trim(temp[0]);
    document.getElementById('srcip').innerHTML = $.trim(temp[3]);
     document.getElementById('srcport').innerHTML = $.trim(temp[2]);
     document.getElementById('device_source').innerHTML = $.trim(temp[1]);
     //document.getElementById('destport').innerHTML = $.trim(temp[4]);
     document.getElementById('eventtype').innerHTML = $.trim(temp[5]);
      document.getElementById('count').innerHTML = $.trim(temp[6]);
       document.getElementById('event').innerHTML = $.trim(temp[4]);
        document.getElementById('interval_time_from').innerHTML = $.trim(temp[8]);
         document.getElementById('action_name').innerHTML = $.trim(temp[7]);
          document.getElementById('hours').innerHTML = $.trim(temp[10]);
          document.getElementById('interval_time_to').innerHTML = $.trim(temp[9]);
          document.getElementById('minutes').innerHTML = $.trim(temp[11]);
       
    });
$('#modal-viewRule').modal({
        show: true
    });

 
}

////edite rule
//function editeRule(rule_name, source, sevierity, message, action, sub_action) {
//    $('#modal-editRule').modal({
//        show: true
//    });
////alert(rule_name+" "+ source+" "+ sevierity+" "+ message+" "+ action+" "+sub_action);
//    $("#setsevierity_edit").multiselect({
//        buttonWidth: '97%',
//        includeSelectAllOption: true,
//        enableFiltering: true,
//    });
//
//    
//  var getSource = 'getSourceValues1';
//
//    $.ajax({
//        url: getSource,
//        type: 'POST',
//        dataType: 'json'
//
//    }).done(function (data) {
////alert(data);
//        var d = data;
////       alert(d);
//        var length = d.length;
//        var html = '<select id="setsource_edit" tabindex="2" class="form-control"  data-toogle="tooltip" name="setsource_edit" multiple="multiple" >';
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }
//
//        document.getElementById("Setsourcetype_edit").innerHTML = html;
//        $("#setsource_edit").multiselect({
//            buttonWidth: '97%',
//            includeSelectAllOption: true,
//            enableFiltering: true
//        });
//    });
//    $('#rulename_edit').val(rule_name);
//     $('#rulemsg_edit').val(message);
//
//}
//$("#edit_rules_button").click(function () {
//    var getSource = 'editRule_Submit';
//    var favorite = [];
//    $.each($("input[name='action1_edit']:checked"), function () {
//        favorite.push($(this).val());
//    });
//
//    var action1 = favorite.join(", ");
//    $.ajax({
//        url: getSource,
//        type: 'POST',
//        data: "rulename=" + $('#rulename_edit').val()
//                + "&setsource=" + $('#setsource_edit').val()
//                + "&setsevierity=" + $('#setsevierity_edit').val()
//                + "&rulemsg=" + $('#rulemsg_edit').val()
//                + "&ruleaction=" + $("input[name='ruleaction_edit']:checked").val()
//                + "&action1=" + action1
//    }).done(function (data) {
//        if (data === "success") {
//
//            swal({
//                title: "Success !",
//                text: "Record Updated",
//                type: "success",
//                width: 300,
//                height: 200,
//                showCancelButton: !0,
//                confirmButtonClass: "btn btn-danger",
//                cancelButtonClass: "btn btn-danger m-l-10",
//                confirmButtonText: "OK",
//            })
//                    .then(function (data) {
//                        var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                        window.location.href = base_url + "/admin/ViewRule.jsp";
//                    });
//
//        } else {
//
//            swal({
//                title: "Error!",
//                text: "Somthing Went Wrong",
//                type: "fail",
//                width: 300,
//                height: 200,
//                // showCancelButton: !0,
//                confirmButtonClass: "btn btn-danger",
//                cancelButtonClass: "btn btn-danger m-l-10",
//                confirmButtonText: "OK"
//            })
//                    .then(function (data) {
//                        var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                        window.location.href = base_url + "/admin/ViewRule.jsp";
//                    });
//
//        }
//
//    });
//});


//delete rule 
function deleteRule(rule_name) {
   // alert(rule_name);
	swal({
		background:'#191c24',
        title: "Are you sure?",
        text: "You want to Delete the device?",
        type: "warning",
        width: 350,
        height: 200,
        showCancelButton: !0,
//        confirmButtonClass: "btn btn-success",
//        cancelButtonClass: "btn btn-danger",
        confirmButtonClass : "sweet-warning",
		cancelButtonClass : "sweet-cancel",
        confirmButtonText: "Yes",
        
//        	 confirmButtonColor: '#000000',
//        	 cancelButtonColor: '#000000'
    }).then(function (result) {

    	var l = window.location;
        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
   	   	var serviceUrl =base_url + "/admin/deleteRule";
    
   // var serviceUrl = "deleteRule";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "rulename=" + rule_name
    }).done(function (data) {
    	//alert(data)
    	  
        if (data === "success") {
        	
            swal({
            	background:'#191c24',
                title: "Successful!",
                text: "Record Deleted Successfully!",
                type: "success",
                width: 300,
 //           		 showCancelButton: false,
//                  confirmButtonClass: "btn btn-danger",
//                  cancelButtonClass: "btn btn-danger m-l-10",
//                  confirmButtonText: "OK",
                    buttons: false,
                    allowOutsideClick: false,
                    preConfirm: function() {
                        location.reload();
                    }
            });
            
//            $(".swal2-container.in").css('background-color', 'rgba(43, 165, 137, 0.45)');//changes the color of the overlay
        } else {
            swal({
            	background:'#191c24',
                title: "Fail!",
                text: "Something Went Wrong !",
                type: "error",
                width: 300,
//           		 showCancelButton: false,
//                  confirmButtonClass: "btn btn-danger",
//                  cancelButtonClass: "btn btn-danger m-l-10",
//                  confirmButtonText: "OK",
                    buttons: false,
                    allowOutsideClick: false,
                    preConfirm: function() {
                        location.reload();
                    }
                });
            }
        });
    },function(dismiss) {
    	  // dismiss can be "cancel" | "close" | "outside"
    	location.reload();
    }    );

}
