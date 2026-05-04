/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


function getPcNameIP(){

var getPcName='getPCValuesIP';

$.ajax({
        url :getPcName,
        type : 'POST',
        dataType:'json',
        data: "bname=" + $('#bname').val()

}).done(function(data) {
//alert(data);
      var d = data;
    // alert(d);
       var length=d.length;
       var d1;
        var html =" <select id='pcname' class='form-control' data-toogle='tooltip' name='pcname' multiple='multiple'>";
        for (var i = 0; i < length; i++) {
            d1= d[i].toString().split(",");
       // alert(d1);
      var j=0;
      
            html += '<option value="'+d1[j+1]+'">' + d1[j]
            + '</option>';
        }
        document.getElementById("computer").innerHTML=html;
         multi();
    });
}

function multi(){
   //alert("qwerty")
    $("#pcname").multiselect({
            includeSelectAllOption: true
        });
}


function getPcNameAllowApp(){

var getPcName='getPCValuesAllow';

$.ajax({
        url :getPcName,
        type : 'POST',
        dataType:'json',
        data: "bname=" + $('#bname').val()

}).done(function(data) {
//alert(data);
      var d = data;
    // alert(d);
       var length=d.length;
       var d1;
        var html =" <select id='pcname' class='form-control' data-toogle='tooltip' name='pcname' multiple='multiple'>";
        for (var i = 0; i < length; i++) {
            d1= d[i].toString().split(",");
       // alert(d1);
      var j=0;
            html += '<option value="' +d[i]+ '">' + d1[j]
            + '</option>';
        }
        document.getElementById("computer").innerHTML=html;
         multi3();
    });
}

function multi3(){
   //alert("qwerty")
    $("#pcname").multiselect({
            includeSelectAllOption: true
        });
}



function getPcNameAllowWeb(){

var getPcName='getPCValuesAllowWeb';

$.ajax({
        url :getPcName,
        type : 'POST',
        dataType:'json',
        data: "bname=" + $('#bname').val()

}).done(function(data) {
//alert(data);
      var d = data;
    // alert(d);
       var length=d.length;
       var d1;
        var html =" <select id='pcname' class='form-control' data-toogle='tooltip' name='pcname' multiple='multiple' >";
        for (var i = 0; i < length; i++) {
            d1= d[i].toString().split(",");
       // alert(d1);
      var j=0;
            html += '<option value="' +d[i]+ '">' + d1[j]
            + '</option>';
        }
        document.getElementById("computer").innerHTML=html;
         multi31();
    });
}

function multi31(){
  // alert("qwerty")
    $("#pcname").multiselect({
            includeSelectAllOption: true
        });
}