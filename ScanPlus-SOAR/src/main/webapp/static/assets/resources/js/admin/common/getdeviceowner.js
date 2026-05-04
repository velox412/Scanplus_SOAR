/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


function getDeviceOwner(){

    var getPcName='getdeviceOwner';

    $.ajax({
        url :getPcName,
        type : 'POST',
       
        data: "device=" + $('#device').val()
              +"&branch=" + $('#branch_name').val()
    }).done(function(data) {
      //  alert(data);
        var d = data;
      //  alert(d);
        var length=d.length;
         d1= d.toString().split(",");
        var html =" <option value=''>--Select Owner--</option>";
        for (var i = 0; i <  d1.length; i++) {
           
            // alert(d1);
            var j=0;
            html += '<option value="' +d1[i]+ '">' + d1[i]
            + '</option>';
        }
        document.getElementById("downer").innerHTML=html;
        
          
    });
}


function getEscalator1(){

    var getPcName='getescal1';

    $.ajax({
        url :getPcName,
        type : 'POST',
      //  dataType:'json',
          data: "device=" + $('#device').val()
              +"&branch=" + $('#branch_name').val()

    }).done(function(data) {
      //  alert(data);
        var d = data;
      //  alert(d);
        var length=d.length;
         d1= d.toString().split(",");
        var html =" <option value=''>--Select Owner--</option>";
        for (var i = 0; i < d1.length; i++) {
           
            // alert(d1);
            var j=0;
            html += '<option value="' +d1[i]+ '">' + d1[i]
            + '</option>';
        }
        document.getElementById("escalator1").innerHTML=html;
    });
}



function getEscalator2(){

    var getPcName='getescal2';

    $.ajax({
        url :getPcName,
        type : 'POST',
       // dataType:'json',
        data: "device=" + $('#device').val()
              +"&branch=" + $('#branch_name').val()

    }).done(function(data) {
        //alert(data);
        var d = data;
    //    alert(d);
        var length=d.length;
         d1= d.toString().split(",");
        var html =" <option value=''>--Select Owner--</option>";
        for (var i = 0; i < d1.length; i++) {
           // d1= d[i].toString().split(",");
            // alert(d1);
            var j=0;
            html += '<option value="' +d1[i]+ '">' + d1[i]
            + '</option>';
        }
        document.getElementById("escalator2").innerHTML=html;
    });
}

function getEmailDeviceOwner(){
//alert("hiiiii ")
    var getPcName='getemaildeviceOwner';
//alert($('#downer').val())
    $.ajax({
        url :getPcName,
        type : 'POST',

      data: "downer=" + $('#downer').val()
                +"&device=" + $('#device').val()
                 +"&branch=" + $('#branch_name').val()
    }).done(function(data) {
        var d = data;
     //   alert(d);
        var userData=data.split(",");
      
        $('#mail1').val(userData[0]);
        $('#contact1').val(userData[1]);

        $('#divmail').show();
        $('#mail1').show();
        $('#contact1').show();
        $('#divcontact').show();
         $('#divtime').show();
          $('#divselect').show();



    });
}



function getEmailEscal1Owner()
{

    $.ajax({
        url :'getemailescal1Owner',
        type : 'POST',

        data: "escalator1=" + $('#escalator1').val()

                +"&device=" + $('#device').val()
                 +"&branch=" + $('#branch_name').val()
    }).done(function(data) {

        var d = data;
    //    alert(d);
        var userData=data.split(",");
        $('#mail2').val(userData[0]);
        $('#contact2').val(userData[1]);

        $('#divmail2').show();
        $('#mail2').show();
        $('#contact2').show();
        $('#divcontact2').show();
        $('#divtime2').show();
         $('#divselect2').show();


    });
}




function getEmailEscal2Owner(){

    $.ajax({
        url : 'getmailescal2Owner',
        type : 'POST',
        data: "escalator2=" + $('#escalator2').val()
         +"&device=" + $('#device').val()
                 +"&branch=" + $('#branch_name').val()

    }).done(function(data) {

        var d = data;
      //  alert(d);
        var userData=data.split(",");
        $('#mail3').val(userData[0]);
        $('#contact3').val(userData[1]);

        $('#divmail3').show();
        $('#mail3').show();
        $('#contact3').show();
        $('#divcontact3').show();
        $('#divtime3').show();
        $('#divselect3').show();


    });
}