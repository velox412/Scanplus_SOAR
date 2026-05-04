



function getbranchSetname()
{
    var getdeviceBranchName='getBranchSetPopValues1';

$.ajax({
        url :getdeviceBranchName,
        type : 'POST',
        dataType:'json',
        data: "cname=" + $('#cname').val()

}).done(function(data) {
//alert(data);
      var d = data;
     //alert(d);
       var length=d.length;
        var html ="<select id='branch_name'class='form-control' data-toogle='tooltip' name='branch_name'  multiple='multiple'>";
        for (var i = 0; i < length; i++) {

            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        //alert(html);
        document.getElementById("branch_name").innerHTML=html;
        multi();
    });
}


function multi(){
    //alert(")");
    $("#branch_name").multiselect({
            includeSelectAllOption: true
        });
}
