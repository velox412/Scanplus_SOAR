/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



 function getWebAppName(){
var getappname='getWebsiteName';

$.ajax({
        url :getappname,
        type : 'POST',
        dataType:'json'

}).done(function(data) {
//alert(data);

if($('#ggggggg').val()==="allow_specific")
{
    
    var d = data;
    // alert(d);
       var length=d.length;
       var d1;
        var html =" <select id='webname' class='form-control' data-toogle='tooltip' name='webname' multiple='multiple'>";
        for (var i = 0; i < length; i++) {
         //   d1= d[i].toString().split(",");
       // alert(d1);
      var j=0;
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        document.getElementById("application").innerHTML=html;
         multi12();
        $('#application').show();
        
     }
     
     else{
         document.getElementById("application").innerHTML="";
         
     }
         
         
         
    });
}


 function getWebAppNameNew(){
var getappname='getWebsiteNamenew';

$.ajax({
        url :getappname,
        type : 'POST',
        dataType:'json'

}).done(function(data) {
//alert(data);
//
//if($('#ggggggg').val()==="allow_specific")
//{
    
    var d = data;
    // alert(d);
       var length=d.length;
       var d1;
        var html =" <select id='webname' class='form-control' data-toogle='tooltip' name='webname' multiple='multiple'>";
        for (var i = 0; i < length; i++) {
         //   d1= d[i].toString().split(",");
       // alert(d1);
      var j=0;
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        document.getElementById("application").innerHTML=html;
         multi12();
        $('#application').show();
        
//     }
//     
//     else{
//         document.getElementById("application").innerHTML="";
//         
//     }
//         
         
         
    });
}

function multi12(){
    //alert(")");
    $("#webname").multiselect({
            includeSelectAllOption: true,
            buttonWidth:'400px',
        });
}





 function getWebByIPName(){
var getappname='getAllowWebName';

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
        var html =" <select id='webname' class='form-control' data-toogle='tooltip' name='webname' multiple='multiple'>";
        for (var i = 0; i < length; i++) {

       // alert(d1);
      var j=0;
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        document.getElementById("application").innerHTML=html;
         multi_web();
    });
}

function multi_web(){
    //alert(")");
    $("#webname").multiselect({
            includeSelectAllOption: true
        });
}