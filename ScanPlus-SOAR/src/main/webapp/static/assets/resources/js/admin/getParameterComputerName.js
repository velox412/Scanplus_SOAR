/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

function getPcName12() {
    var getBranch = 'getPCValues';

    $.ajax({
        url: getBranch,
        type: 'POST',
        dataType: 'json',
        data: "bname=" + $('#bname').val()

    }).done(function(data) {
        var d = data;
        var length = d.length;
        var d1;
        
        var html = " <option value=''>--Select Computer--</option>";
        for (var i = 0; i < length; i++) {
            
            d1 = d[i].toString().split(",");
            
            var j = 0;
           html += '<option value="' + d[i] + '">' + d1[j]
                    + '</option>';
        }

        document.getElementById("pcname").innerHTML = html;

    });

}

function getPcName21() {
    var getBranch = 'getPCValuesAllow';
    $.ajax({
        url: getBranch,
        type: 'POST',
        dataType: 'json',
        data: "bname=" + $('#bname').val()
    }).done(function(data) {
//        alert(data)
        var d = data;
        var length = d.length;
        var d1;
        var html = " <option value=''>--Select Computer--</option>";
        for (var i = 0; i < length; i++) {
            d1 = d[i].toString().split(",");
            var j = 0;
           html += '<option value="' + d[i] + '">' + d1[j]
                    + '</option>';
        }
        document.getElementById("pcname").innerHTML = html;
    });
}

function getPcName(){

var getPcName='getPCValues';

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
        var html ="<select id='pcname' class='form-control' data-toogle='tooltip' name='pcname' multiple='multiple' style='width:400px;'>";
       
        for (var i = 0; i < length; i++) {
            d1= d[i].toString().split(",");
       // alert(d1);
       
      var j=0;
//      alert(d1[j] + '~' + d1[1]);
            html += '<option value="' + d1[j] + '~' + d1[1] + '">' + d1[j]
//            html += '<option value="' + d[i] + '">' + d1[j]
            + '</option>';
        }
        document.getElementById("computer").innerHTML=html;
         multi235();
    });
}

function multi235(){
   //alert("qwerty")
    $("#pcname").multiselect({
            includeSelectAllOption: true,
        buttonWidth: '400px',
        enableFiltering:true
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
        var html =" <select id='pcname' class='form-control' data-toogle='tooltip' name='pcname' multiple='multiple' style='width:400px;'>";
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
         includeSelectAllOption: true,
        buttonWidth: '400px',
        enableFiltering:true
             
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
        var html =" <select id='pcname' class='form-control' data-toogle='tooltip' name='pcname' multiple='multiple' style='width:400px;'>";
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
          includeSelectAllOption: true,
        buttonWidth: '400px',
        enableFiltering:true
           
        });
}


function getPcNameAllowApp1(){

var getPcName='getPCValues';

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
        var html =" <select id='pcname' class='form-control' data-toogle='tooltip' name='pcname' multiple='multiple' style='width:400px;'>";
        for (var i = 0; i < length; i++) {
            d1= d[i].toString().split(",");
       // alert(d1);
      var j=0;
            html += '<option value="' +d1[j]+ '">' + d1[j]
            + '</option>';
        }
        document.getElementById("computer").innerHTML=html;
         multi3();
    });
}


function multi3(){
   //alert("qwerty")
    $("#pcname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '400px',
        enableFiltering:true,
        });
}
