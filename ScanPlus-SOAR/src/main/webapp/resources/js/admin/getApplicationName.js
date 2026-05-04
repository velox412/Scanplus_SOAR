/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

function getAppNameAppInfo121(){
var getappname='getAppNameAppInfo';
var d = $('#pcname').val().split("~");

var pcname = d[1];

$.ajax({
        url :getappname,
        type : 'POST',
        dataType:'json',
        data: "pcname=" + pcname
}).done(function(data) {
      var d = data;
       var length=d.length;
       var d1;
        var html =" <select id='appname' class='form-control' data-toogle='tooltip' name='appname' multiple='multiple'>";
        for (var i = 0; i < length; i++) {
            d1= d.toString().split(",");
      var j=0;
            html += '<option value="' +d1[i]+ '">' + d1[i]
            + '</option>';
        }
        document.getElementById("application").innerHTML=html;
         multi1();
    });
}




function getAppNameAppInfo(){
var getappname='getAppNameAppInfo';
$.ajax({
        url :getappname,
        type : 'POST',
        dataType:'json',
        data: "pcname=" + $('#pcname').val()
}).done(function(data) {
      var d = data;
       var length=d.length;
       var d1;
        var html =" <select id='appname' class='form-control' data-toogle='tooltip' name='appname' multiple='multiple'>";
        for (var i = 0; i < length; i++) {
            d1= d.toString().split(",");
      var j=0;
            html += '<option value="' +d1[i]+ '">' + d1[i]
            + '</option>';
        }
        document.getElementById("application").innerHTML=html;
         multi1();
    });
}

 function getAppName(){
var getappname='getApplicationName';

$.ajax({
        url :getappname,
        type : 'POST',
        dataType:'json'

}).done(function(data) {
//alert(data);
      var d = data;
    // alert(d);
       var length=d.length;
       var d1;
        var html =" <select id='appname' class='form-control' data-toogle='tooltip' name='appname' multiple='multiple'>";
        for (var i = 0; i < length; i++) {
            d1= d[i].toString().split(",");
       // alert(d1);
      var j=0;
            html += '<option value="' +d[i]+ '">' + d1[j]
            + '</option>';
        }
        document.getElementById("application").innerHTML=html;
         multi1();
    });
}

function multi1(){
    //alert(")");
    $("#appname").multiselect({
    
            includeSelectAllOption: true,
        buttonWidth: '400px',
        enableFiltering:true
        });
}





 function getAppByIPName(){
var getappname='getAllowAppName';

$.ajax({
        url :getappname,
        type : 'POST',
        dataType:'json',
        data: "pcname=" + $('#pcname').val()
        +"&group_name=" + $('#group_name').val()
     +"&bname=" + $('#bname').val()

}).done(function(data) {
//alert(data);
      var d = data;
    // alert(d);
       var length=d.length;
       var d1;
        var html =" <select id='appname' class='form-control' data-toogle='tooltip' name='appname' multiple='multiple'>";
        for (var i = 0; i < length; i++) {
          
       // alert(d1);
      var j=0;
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        document.getElementById("application").innerHTML=html;
         multi2();
    });
}

function multi2(){
    //alert(")");
    $("#appname").multiselect({
           includeSelectAllOption: true,
        buttonWidth: '400px',
        enableFiltering:true
        });
}


 function getAppName_update(){
var getappname='getApplicationName';

$.ajax({
        url :getappname,
        type : 'POST',
        dataType:'json'

}).done(function(data) {
//alert(data);
      var d = data;
    // alert(d);
       var length=d.length;
       var d1;
        var html =" <select id='appname_update' class='form-control' data-toogle='tooltip' name='appname_update' multiple='multiple'>";
        for (var i = 0; i < length; i++) {
            d1= d[i].toString().split(",");
       // alert(d1);
      var j=0;
            html += '<option value="' +d[i]+ '">' + d1[j]
            + '</option>';
        }
        document.getElementById("application_update").innerHTML=html;
         multi1_update();
    });
}

function multi1_update(){
    //alert(")");
    $("#appname_update").multiselect({
           includeSelectAllOption: true,
        buttonWidth: '400px',
        enableFiltering:true
        });
}
