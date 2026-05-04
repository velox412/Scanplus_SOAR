window.onload = function() {
    
    //$(function () {


      
    var getOEM = 'getOEM1'
    $.ajax({
        url: getOEM,
        type: 'post'


    }).done(function (data) {
        //    alert(data)
        var pollingHost = data;
        var d = pollingHost.split(",");

        var length = d.length - 1;
        //  alert(length)
        //var html = "<option value=' '>-- Please Select --</option> ";
var html =" <select class='form-control'  tabindex='3' id='oem' name='oem' multiple='multiple' onchange='getoem2(this.value)'>";
        for (var i = 0; i < length; i++) {

            // alert(d1);

            html += '<option value="' + d[i] + '">' + d[i]
            + '</option>';
        }
        document.getElementById("oem1").innerHTML = html;
multi();
    });
    
}

 function multi(){
    $("#oem").multiselect({
         buttonWidth:'100%',
        includeSelectAllOption: true,
        enableFiltering: true,
       
    });
}

  function getoem2(oem)
{   
    var $sel = $("#oem");
    var value = $sel.val();
   console.log("value==="+value)

    document.getElementById("oem3").value=value;
}
