/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
function groupWise()
{
    $('#bname').val("");
    $('#pcname').val("");
    //alert("first ")
   $( "#group_wise" ).show( "slow", function() {
    //alert( "Animation complete." );
  });
  getgroupname();
   $( "#branch_wise" ).hide( "fast", function() {
                // alert( "Animation complete." );
            });
}

function getgroupname(){
   
    var getgroupname='getGroupValues';
//alert("msdvfks ")
$.ajax({
        url :getgroupname,
        type : 'POST',
        dataType:'json'

}).done(function(data) {
//alert(data);
      var d = data;
  //     alert(d);
       var length=d.length;
        var html =" <option value=''>--Select GroupName--</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }

        document.getElementById("group_name").innerHTML=html;
    });
}

function getGroupPCName()
{

var getPcName='getGroupPCValues';
//alert("mdjfasd ");
$.ajax({
        url :getPcName,
        type : 'POST',
        dataType:'json',
        data: "group_name=" + $('#group_name').val()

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
            html += '<option value="' + d1[j] + '~' + d1[1] + '">' + d1[j]
//            html += '<option value="' + d[i] + '">' + d1[j]
            + '</option>';
        }
        document.getElementById("computer").innerHTML=html;
         multi();
    });
}

function multi(){
    //alert(")");
    $("#pcname").multiselect({
            includeSelectAllOption: true,
              buttonWidth: '400px',
              enableFiltering:true,
        });
}

function getGroupPCNameAllowApp()
{
//alert("Hiiiiii ")
var getPcName='getGroupPCValuesAllowApp';
//alert("Hiiiiii ")
$.ajax({
        url :getPcName,
        type : 'POST',
        dataType:'json',
        data: "group_name=" + $('#group_name').val()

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
         multi_ALLOW();
    });
}

function multi_ALLOW(){
    //alert(")");
    $("#pcname").multiselect({
            includeSelectAllOption: true,
              buttonWidth: '400px',
              enableFiltering:true,
        });
}


function getGroupPCNameAllowWeb()
{
//alert("Hiiiiii ")
var getPcName='getGroupPCValuesAllowWeb';
//alert("Hiiiiii ")
$.ajax({
        url :getPcName,
        type : 'POST',
        dataType:'json',
        data: "group_name=" + $('#group_name').val()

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
         multi_ALLOW();
    });
}

function multi_ALLOW(){
    //alert(")");
    $("#pcname").multiselect({
            includeSelectAllOption: true,
              buttonWidth: '400px',
              enableFiltering:true,
        });
}