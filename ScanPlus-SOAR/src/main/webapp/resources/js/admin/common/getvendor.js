/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


function getDeviceVendor(){


    var getPcName='getdeviceVendor';

    $.ajax({
        url :getPcName,
        type : 'POST',
     //   dataType:'json',
        data: "device=" + $('#device').val()
               +"&branch=" + $('#branch_name').val()
    }).done(function(data) {
       // alert(data);
        var d = data;
      //  alert(d);
        var length=d.length;
         d1= d.toString().split(",");
        var html =" <option value=''>--Select Owner--</option>";
        for (var i = 0; i <  d1.length; i++) {
          //  d1= d[i].toString().split(",");
            // alert(d1);
            var j=0;
            html += '<option value="' +d1[i]+ '">' + d1[i]
            + '</option>';
        }
        document.getElementById("downer").innerHTML=html;


    });
}


function getVEscalator1(){

    var getPcName='getescalV1';

    $.ajax({
        url :getPcName,
        type : 'POST',
      //  dataType:'json',
        data: "device=" + $('#device').val()
        +"&branch=" + $('#branch_name').val()

    }).done(function(data) {
        //alert(data);
        var d = data;
      //  alert(d);
        var length=d.length;
         d1= d.toString().split(",");
        var html =" <option value=''>--Select Owner--</option>";
       for (var i = 0; i <  d1.length; i++) {
          //  d1= d[i].toString().split(",");
            // alert(d1);
            var j=0;
            html += '<option value="' +d1[i]+ '">' + d1[i]
            + '</option>';
        }
        document.getElementById("escalator1").innerHTML=html;
    });
}



function getVEscalator2(){

    var getPcName='getescalV2';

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
        for (var i = 0; i <  d1.length; i++) {
          //  d1= d[i].toString().split(",");
            // alert(d1);
            var j=0;
            html += '<option value="' +d1[i]+ '">' + d1[i]
            + '</option>';
        }
        document.getElementById("escalator2").innerHTML=html;
    });
}

function getVEmailDeviceOwner(){
   
    var getPcName='getemaildeviceOwnerV';

    $.ajax({
        url :getPcName,
        type : 'POST',

        data: "downer=" + $('#downer').val()

    }).done(function(data) {

        var d = data;
    //    alert(d);
        var userData=data.split(",");
        $('#mail1').val(userData[0]);
        $('#contact1').val(userData[1]);

        $('#dimail').show();
        $('#mail1').show();
        $('#contact1').show();
        $('#dicontact').show();
         $('#ditime').show();
          $('#diselect').show();



    });
}



function getVEmailEscal1Owner()
{

    $.ajax({
        url :'getemailescal1OwnerV',
        type : 'POST',

        data: "escalator1=" + $('#escalator1').val()

    }).done(function(data) {

        var d = data;
    //    alert(d);
        var userData=data.split(",");
        $('#mail2').val(userData[0]);
        $('#contact2').val(userData[1]);

        $('#dimail2').show();
        $('#mail2').show();
        $('#contact2').show();
        $('#dicontact2').show();
        $('#ditime2').show();
         $('#diselect2').show();


    });
}




function getVEmailEscal2Owner(){

    $.ajax({
        url : 'getmailescal2OwnerV',
        type : 'POST',
        data: "escalator2=" + $('#escalator2').val()

    }).done(function(data) {

        var d = data;
    //    alert(d);
        var userData=data.split(",");
        $('#mail3').val(userData[0]);
        $('#contact3').val(userData[1]);

        $('#dimail3').show();
        $('#mail3').show();
        $('#contact3').show();
        $('#dicontact3').show();
        $('#ditime3').show();
        $('#diselect3').show();


    });
}