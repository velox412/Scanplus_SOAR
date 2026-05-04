/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


window.onload = function() {

    var getBranch='getBranchComp';

    $.ajax({

        url :getBranch,
        type : 'POST'


    }).done(function(data) {
//alert(data)
        var pollingHost=data;
        var d = pollingHost.split(",");
        var length=d.length;
        var html =" <option value=''>--Select Branch--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]+'</option>';
        }

        document.getElementById("branch_name").innerHTML=html;


    });


}


function getComputerNames(){

    var getdeviceBranchName='getcompName';

$.ajax({
        url :getdeviceBranchName,
        type : 'POST',
        dataType:'json',
          data: "branch_name=" + $('#branch_name').val()


}).done(function(data) {
//alert(data);
      var d = data;
     //alert(d);
       var length=d.length;
        var html ="<select id='computer'class='form-control' data-toogle='tooltip' name='computer'  multiple='multiple'>";
        for (var i = 0; i < length; i++) {

            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
     //   alert(html);
        document.getElementById("comp").innerHTML=html;
        multi();
    });
}



function multi(){
    //alert(")");
    $("#computer").multiselect({
            includeSelectAllOption: true,
            buttonWidth:'260px',
            enableFiltering:true,
        });
}

//function getThreadSleep(){
//
//$.ajax({
//
//        type : 'POST',
//        dataType:'json'
//
//
//
//}).done(function(data) {
////alert(data);
//      var d = data;
//     //alert(d);
//       var length=d.length;
//        var html ="<select id='computer'class='form-control' data-toogle='tooltip' name='computer'  multiple='multiple'>";
//        for (var i = 0; i < length; i++) {
//
//            html += '<option value="' +d[i]+ '">' + d[i]
//            + '</option>';
//        }
//        //alert(html);
//        document.getElementById("mode").innerHTML=html;
//        multi();
//    });
//}
//
//function multi(){
//    //alert(")");
//    $("#modeparameter").multiselect({
//            includeSelectAllOption: true
//        });
//}
//


