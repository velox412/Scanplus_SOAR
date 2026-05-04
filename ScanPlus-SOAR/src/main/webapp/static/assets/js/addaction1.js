
var callToolTip3 = function (fieldName, status) {
    if (fieldName === "actionname") {
        var errorMessage = "<span>Please Enter Action Name  <span>";
    } else if (fieldName === "actiontype") {
        var errorMessage = "<span>Please Select Action Type<span>";
    } else if (fieldName === "actionsubtype") {
        var errorMessage = "<span>Please Select Actionj SubType <span>";
    } else if (fieldName === "msg") {
        var errorMessage = "<span>Please Enter Message <span>";
    } else if (fieldName === "param") {
        var errorMessage = "<span>Please Enter param <span>";
    } 
    else if (fieldName === "actionid") {
        var errorMessage = "<span>Please Enter Action Id <span>";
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


var addNodeCheck = function () {

    ////console.log(emailExistCheck());
    indexError = 0;
	
    if ($('#actionname').val().trim() === '' || $('#actionname').val().trim() === '-1') {
        callToolTip3('actionname', 'show');
        if (indexError === 0) {

        }
        indexError = indexError + 1;
    }
  
    if ($('#actiontype').val().trim() === '' || $('#actiontype').val().trim() === '-1') {

        callToolTip3('actiontype', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    
    if ($('#actionsubtype').val().trim() === '' || $('#actionsubtype').val().trim() === '-1') {

        callToolTip3('actionsubtype', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#msg').val().trim() === '') {
        callToolTip3('msg', 'show');
        if (indexError === 0) {

        }
        indexError = indexError + 1;
    }
    if ($('#param').val().trim() === '') {
        callToolTip3('param', 'show');
        if (indexError === 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#actionid').val().trim() === '') {
        callToolTip3('actionid', 'show');
        if (indexError === 0) {

        }
        indexError = indexError + 1;
    }
    if (indexError > 0) {
        return false;

    } else {

        return true;
    }
};




$("#addaction1").click(function () {
////alert('ok')

    if (!addNodeCheck())
    {
        event.preventDefault();

    } else if (addNodeCheck())
    {
        ////alert("inside else")
        addAction();
    }

}).show();
function addAction() {
 
    var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/sendActionnew";
 //   var serviceUrl = "sendAction";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "&action_name=" + $('#actionname').val()
         + "&action_id=" +  $('#actionid').val()
                + "&action_type=" +  $('#actiontype').val()
                + "&actionsubtype=" + $('#actionsubtype').val()
                + "&msg=" + $('#msg').val()
                + "&param=" + $('#param').val()
            
    }).done(function (data) {
         ////alert(data);
        if (data === "success") {
            swal({
            	background:'#191c24',
                title:"Successfully!",
                text:"Record Insert successfully!",
                type:"success",
                width: 300,
              showCancelButton:false,
                confirmButtonClass:"btn btn-success",
               // cancelButtonClass:"btn btn-danger m-l-10"
            }).then(function (data) {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/adminaddaction1";
                    });

        } else if (data === "error") {
            swal({
            	background:'#191c24',
                title: "Error!",
                text: "Record Not Inserted !",
                type: "fail",
                width: 300,
              showCancelButton:false,
                confirmButtonClass:"btn btn-success",
               // cancelButtonClass:"btn btn-danger m-l-10"
            }).then(function (data) {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/admin/adminaddaction1";
                    });

        }
    });

};
$('#resetaction').click(function () {
////alert('ok')
 $('#actionid').val('');
  $('#actionname').val('-1');
$('#action_type').val('-1');
$('#actionsubtype').val('-1');
$('#msg').val('');
$('#param').val('');

$("#actiontype option:selected").prop("selected", false);

  callToolTip3('actionid', 'hide');
  callToolTip3('actionname', 'hide');
  callToolTip3('actiontype', 'hide');
  callToolTip3('actionsubtype', 'hide');
  callToolTip3('msg', 'hide');
  callToolTip3('param', 'hide');

})
