


var callToolTip24 = function(fieldName, status) {

    if (fieldName == "username") {
       // alert(fieldName)
       
        var errorMessage = "<span>Please Select Username<span>";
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

$('#username').on('focusout', function() {
    var usertype = $('#username').val();

    if (usertype.trim() == "" || $('#username').val().trim() === "-1") {
        callToolTip24('username', 'show');
    }
    else{
        callToolTip24('username', 'hide');
    }
});

$('#username').on('focus', function() {
    callToolTip24('username', 'destroy');
});


var ManageScopeChecks = function() {

     // alert("insidemanagetabcheck ")
     // alert($('#username').val())
    indexError = 0;

    if ($('#username').val().trim() === '' || $('#username').val().trim() === "-1") {
        
        alert("Please Select Username")
        callToolTip24('username', 'show');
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





$('#manage-scope').click(function()
{
    if(!ManageScopeChecks())
        {
            event.preventDefault();
        }else  if(ManageScopeChecks())
        {
    ManageScopeSaves();
  }

}).show();


function ManageScopeSaves() {
//alert("insidemanagetabsave")

    


                        $.ajax(
                        {
                            type: 'POST',
                            url: 'managescopeadd',
                            data: "username=" + $('#username').val()
                            + "&admin=" + $('#admin').val()
                            + "&report=" + $('#report').val()

                        })
               .done(
                    function(data) {
                        // alert(data[0].fpath + data[0].fname);
             if(data=="successupdate"){
                swal("Successfully Updated")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/superadmin/Managescope.jsp";

            }
            else if(data=="successinsert")
            {
                swal("Sucessfully Inserted ")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/superadmin/Managescope.jsp";
            }
            else
            {
                {
                swal("Error")
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/superadmin/Managescope.jsp";
            }
            }
                    }
            );




}

        $(document).ready(function() {
            $("#admin").multiselect({
                includeSelectAllOption: true
            });
        });




        $(document).ready(function() {
            $("#report").multiselect({
                includeSelectAllOption: true
            });
        });

 