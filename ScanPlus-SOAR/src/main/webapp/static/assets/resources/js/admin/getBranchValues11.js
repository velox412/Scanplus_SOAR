/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


 


function branchWise()
{
    $('#group_name').val("");
    $('#pcname').val("");
   // alert("first ")
   $( "#branch_wise" ).show( "slow", function() {
   // alert( "Animation complete." );
  });
  brach_name();
   $( "#group_wise" ).hide( "fast", function() {
                //alert( "Animation complete." );
            });
}

function brach_name() {
//alert("onloadfunction");
    var getBranch='getBranchValues';
//alert(" sdbjcvm")
 
//alert(" sdbjcvm")
    $.ajax({

        url :getBranch,
        type : 'POST',
        dataType:'json'

}).done(function(data) {
//alert(data);
      var d = data;
  //     alert(d);
       var length=d.length;
       var d1;
//        var html =" <option value=''>--Select Branch--</option>";
        var html = "<select id='bname' class='form-control' data-toogle='tooltip' name='bname' multiple='multiple' style='width:400px;'>";
        for (var i = 0; i < length; i++) {
          d1 = d[i].toString().split(",");
            // alert(d1);
            var j = 0;
            html += '<option value="' + d[i] + '">' + d1[j]
                    + '</option>';
        }

        document.getElementById("bname").innerHTML=html;
        multi235()
    });
}

function multi235() {
    
    $("#bname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '400px',
        enableFiltering: true
    });
}
