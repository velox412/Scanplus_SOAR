function getPcName(){

var getPcName='getPCValuesParam';

$.ajax({
        url :getPcName,
        type : 'POST',
       
        data: "bname=" + $('#bname').val()

}).done(function(data) {

      var d = data;
    // alert(d);
       var length=d.length;
       var d1;
        d1= d.split(",");
        var html =" <select id='pcname' class='form-control' data-toogle='tooltip' name='pcname' multiple='multiple'>";
       
        for (var i = 0; i < d1.length; i++) {
        var j=0;
            html += '<option value="' +d1[i]+ '">' + d1[i]
            + '</option>';
        }
        document.getElementById("computer").innerHTML=html;
         multi();
    });
}

function getPcName1(){
//alert( "branch_name ")
var getPcName='getPCValuesParam';

$.ajax({
        url :getPcName,
        type : 'POST',

        data: "bname=" + $('#branch_name').val()

}).done(function(data) {

      var d = data;
   //  alert(d);
       var length=d.length;
       var d1;
        d1= d.split(",");
        var html =" <select id='pcname' class='form-control' data-toogle='tooltip' name='pcname' multiple='multiple' >";

        for (var i = 0; i < d1.length-1; i++) {

        //alert(d1[i]);
      var j=0;
            html += '<option value="' +d1[i]+ '">' + d1[i]
            + '</option>';
        }
        document.getElementById("comp").innerHTML=html;
         multi2();
    });
}



function multi2(){
    //alert(")");
    $("#pcname").multiselect({
            includeSelectAllOption: true
        });
}


