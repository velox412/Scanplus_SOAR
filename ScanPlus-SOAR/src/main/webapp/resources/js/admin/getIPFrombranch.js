/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


$ (function() {

    var getBranch='getBranchValues';

    $.ajax({

        url :getBranch,
        type : 'POST',
        dataType:'json'

}).done(function(data) {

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
});


function getIPfrombranch(){

    var getdeviceBranchName='getIPfromBranch2';

$.ajax({
        url :getdeviceBranchName,
        type : 'POST',
        dataType:'json',
          data: "bname=" + $('#bname').val()


}).done(function(data) {
//alert(data);
      var d = data;
     //alert(d);
       var length=d.length;
        var html ="<select id='ipadd' class='form-control' data-toogle='tooltip' name='ipadd'  multiple='multiple'>";
        for (var i = 0; i < length; i++) {

            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        //alert(html);
        document.getElementById("ip").innerHTML=html;
        multi();
    });
}



function multi(){
    //alert(")");
    $("#ipadd").multiselect({
        buttonWidth: '230px',
        enableFiltering:true,
            includeSelectAllOption: true
        });
}
