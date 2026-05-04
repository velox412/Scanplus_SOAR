/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */



//-------------------getting branch values------------------------

$(document).ready(function() {


$.ajax({
        
        type : 'POST',
        dataType:'json'


}).done(function(data) {
//alert(data);
      var d = data;
     //alert(d);
       var length=d.length;
        var html ="<select id='desktop1' class='form-control'   data-toogle='tooltip' name='desktop1'  multiple='multiple'>";
        
        for (var i = 0; i < length; i++) {

            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        //alert(html);
        document.getElementById("desk").innerHTML=html;
        multi();
    });
});



$(document).ready(function() {

    var getBranchName='getBranchOwner';

$.ajax({
    url :getBranchName,
        type : 'POST',
        dataType:'json'


}).done(function(data) {

      var d = data;
     //alert(d);
       var length=d.length;
        var html ="<select id='branch_name'class='form-control'  data-toogle='tooltip' name='branch_name'  multiple='multiple'>";
        
        for (var i = 0; i < length; i++) {

            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        //alert(html);
        document.getElementById("branch").innerHTML=html;
        multi();
    });

});
function multi(){
    //alert(")");
    $("#desktop").multiselect({
            includeSelectAllOption: true
        });
}

function multi(){
    //alert(")");
    $("#branch_name").multiselect({
            includeSelectAllOption: true
        });
}

//New Added On 23 7 2019========================================

$(document).ready(function() {
    var getDepartment='getDeparment';
$.ajax({
    url :getDepartment,
        type : 'POST',
        dataType:'json'
}).done(function(data) {
      var d = data;
       var length=d.length;
        var html ="<select id='deptName' class='form-control'  data-toogle='tooltip' name='deptName' onchange='getEmployeeName()' ><option value=''>Please Select</option>";
        
        for (var i = 0; i < length; i++) {

            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        document.getElementById("dep").innerHTML=html;
    });
});

function getEmployeeName(){
var getEmp='getEMPValues';
//alert(getEmp)
$.ajax({
        url :getEmp,
        type : 'POST',
        dataType:'json',
        data: "deptName=" + $('#deptName').val()
}).done(function(data) {
//    alert(data)
      var d = data;
       var length=d.length;
       var d1;
        var html =" <select id='empName' class='form-control' data-toogle='tooltip' name='empName' onchange='getEmployeeHead()' multiple='multiple' >";
        for (var i = 0; i < length; i++) {
            d1= d[i].toString().split(",");
      var j=0;
            html += '<option value="' +d[i]+ '">' + d1[j]
            + '</option>';
        }
        document.getElementById("dept_emp").innerHTML=html;
         multiemp();
    });
}

function getEmployeeHead(){
var getHeadd='getHeadValues';
$.ajax({
        url :getHeadd,
        type : 'POST',
        dataType:'json',
       // data: "dep_name=" + $('#dep_name').val()
}).done(function(data) {
      var d = data;
       var length=d.length;
       var d1;
        var html =" <select id='empHead' class='form-control' data-toogle='tooltip' name='empHead' > <option value=''>Please Select</option>";
        for (var i = 0; i < length; i++) {
            d1= d[i].toString().split(",");
      var j=0;
            html += '<option value="' +d[i]+ '">' + d1[j]
            + '</option>';
        }
        document.getElementById("head_emp").innerHTML=html;
         
    });
}


function multiemp(){
    $("#empName").multiselect({
            includeSelectAllOption: true,
            buttonWidth:'100%',
        });
}

