window.onload = function() {


$.ajax({

        type : 'POST',
        dataType:'json'


}).done(function(data) {
//alert(data);
      var d = data;
     //alert(d);
       var length=d.length;
        var html ="<select id='desktop'class='form-control' data-toogle='tooltip' name='desktop'  multiple='multiple'>";
        for (var i = 0; i < length; i++) {

            html += '<option value="' +d[i]+ '">' + d[i]
            + '</option>';
        }
        //alert(html);
        document.getElementById("desk").innerHTML=html;
        multi();
    });
}

function multi(){
    //alert(")");
    $("#desktop").multiselect({
            includeSelectAllOption: true
        });
}