/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


window.onload = function() {

    var getBranch='getmoreBranch';



    $.ajax({

        url :getBranch,
        type : 'POST',
        datatype: 'json'

    }).done(function(data) {


        var pollingHost=data;
        var d = pollingHost.split(",");
        var length=d.length-1;
        var html =" <option value=''>--Select Branch--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }

        document.getElementById("movebranch").innerHTML=html;
         document.getElementById("branch_name").innerHTML=html;




    });





// var getBranch1='getBranchN';
//alert("1111")
//
//    $.ajax({
//
//        url :getBranch1,
//        type : 'POST'
//    }).done(function(data) {
//
//alert(data)
//        var pollingHost=data;
//        var d = pollingHost.split(",");
//        var length=d.length-1;
//        var html =" <option value=''>--Select Branch--</option>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' +d[i]+ '">' + d[i]
//            + '</option>';
//        }
//
//        document.getElementById("branch_name").innerHTML=html;
//
//
//
//
//
//    });





}





