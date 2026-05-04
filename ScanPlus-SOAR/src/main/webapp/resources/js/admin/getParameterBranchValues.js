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
        var html =" <option value=''>--Select Branch--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }

        document.getElementById("bname").innerHTML=html;

    });
}
