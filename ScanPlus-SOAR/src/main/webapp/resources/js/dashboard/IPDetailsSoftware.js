
/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */

//-------------------Install Applications------------------------
$(function (){
    $('#ipaddress').val()
    
    $.ajax({
        url:'installApplicationlist',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

//alert("data.."+JSON.stringify(myBooks));
            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].filename + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].filename + "</td>");
                document.getElementById("lastModifiedSW").innerHTML = ""+myBooks[i].change_date;
            // $('.table').append(tr);
            }
            html = html + "</tbody>"

            $('.table9').append(html);

        }
    });
});


//-------------------Running Apps------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'runningApp',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].pcname + "</td>"
                html += "<td >" + myBooks[i].appname + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].pcname + "</td>");
                tr.append("<td>" + myBooks[i].appname + "</td>");
                
                document.getElementById("lastModifiedRunning").innerHTML = ""+myBooks[i].change_date;
            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table10').append(html);
            

        }
    });
});


//-------------------LAN Status------------------------




//-------------------LAN Status------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'lanStatus',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].pclan + "</td>"
                html += "<td >" + myBooks[i].statuslan + "</td>"
                html += "<td >" + myBooks[i].datelan + "</td>"
                html += "<td >" + myBooks[i].timelan + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].pclan + "</td>");
                tr.append("<td>" + myBooks[i].statuslan + "</td>");
                tr.append("<td>" + myBooks[i].datelan + "</td>");
                tr.append("<td>" + myBooks[i].timelan + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table11').append(html);

        }
    });
});
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'lanStatus1',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {


            var html = "NA";
            html += "<tbody>";

            for (var i = 0; i < myBooks.length; i++) {


                html =  myBooks[i].status;
            // $('.table').append(tr);
            }

            $('.tableh').append(html);

        }
    });
});


$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'swStatus1',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "Date:";

            for (var i = 0; i < myBooks.length; i++) {

                html = html+ myBooks[i].cdate;
               html = html+" Time:"  +myBooks[i].ctime;

            // $('.table').append(tr);
            }

            $('.tablerh').append(html);

        }
    });
});



$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'rnStatus1',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "Date:";

            for (var i = 0; i < myBooks.length; i++) {

                html = html+ myBooks[i].cdate;
               html = html+" Time:"  +myBooks[i].ctime;

            // $('.table').append(tr);
            }

            $('.tablern').append(html);

        }
    });
});
//-------------------Internet Status------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'intStatus',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].pcname + "</td>"
                html += "<td >" + myBooks[i].status + "</td>"
                html += "<td >" + myBooks[i].date + "</td>"
                html += "<td >" + myBooks[i].time + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].pcname + "</td>");
                tr.append("<td>" + myBooks[i].status + "</td>");
                tr.append("<td>" + myBooks[i].date + "</td>");
                tr.append("<td>" + myBooks[i].time + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table12').append(html);

        }
    });
});

$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'intStatus1',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";

            for (var i = 0; i < myBooks.length; i++) {

                html =  myBooks[i].status;


            // $('.table').append(tr);
            }

            $('.tabler').append(html);

        }
    });
});

//-------------------Apps Policy------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'appsPolicy',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].usernamenew + "</td>"
                html += "<td >" + myBooks[i].appnamenew + "</td>"
                html += "<td >" + myBooks[i].dateapp + "</td>"
                html += "<td >" + myBooks[i].timeapp + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].usernamenew + "</td>");
                tr.append("<td>" + myBooks[i].appnamenew + "</td>");
                tr.append("<td>" + myBooks[i].dateapp + "</td>");
                tr.append("<td>" + myBooks[i].timeapp + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table13').append(html);

        }
    });
});




//-------------------Website Policy------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'webPolicy',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].usernameweb + "</td>"
                html += "<td >" + myBooks[i].sitename + "</td>"
                html += "<td >" + myBooks[i].dateweb + "</td>"
                html += "<td >" + myBooks[i].timeweb + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].usernameweb + "</td>");
                tr.append("<td>" + myBooks[i].sitename + "</td>");
                tr.append("<td>" + myBooks[i].dateweb + "</td>");
                tr.append("<td>" + myBooks[i].timeweb + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table14').append(html);

        }
    });
});



//------------------- Copy Details------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'copyDetails',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].usernamecopy + "</td>"
                html += "<td >" + myBooks[i].datecopy + "</td>"
                html += "<td >" + myBooks[i].timecopy + "</td>"
                html += "<td><button class='btn btn-primary m-t-10' id='view-copy' name='view-copy' \n\
                         value='" + myBooks[i].usernamecopy + ","+ myBooks[i].datecopy +","+ myBooks[i].timecopy + "'\n\
                         onClick='show_copy_details(this.value)'>View</button></td>"

                html += "</tr>";


                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].usernamecopy + "</td>");
                tr.append("<td>" + myBooks[i].datecopy + "</td>");
                tr.append("<td>" + myBooks[i].timecopy + "</td>");
                tr.append("<td></td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table15').append(html);

        }
    });
});




//-------------------USB Details------------------------

$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'usbDetails',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            if(myBooks.length==0)
            {
                document.getElementById('name').innerHTML="NA";
                document.getElementById('totalspace').innerHTML="NA";
                document.getElementById('usedspace').innerHTML="NA";
                document.getElementById('freespace').innerHTML="NA";
                document.getElementById('dateusb').innerHTML="NA";
                document.getElementById('timeusb').innerHTML="NA";
                document.getElementById('file').innerHTML="NA";
                document.getElementById('directory').innerHTML="NA";
            }else
            {

                for (var i = 0; i < myBooks.length; i++) {

                    document.getElementById('name').innerHTML= myBooks[i].name;
                    document.getElementById('totalspace').innerHTML= myBooks[i].totalspace;
                    document.getElementById('usedspace').innerHTML=myBooks[i].usedspace;
                    document.getElementById('freespace').innerHTML= myBooks[i].freespace;
                    document.getElementById('dateusb').innerHTML= myBooks[i].date;
                    document.getElementById('timeusb').innerHTML= myBooks[i].time;
                    document.getElementById('file').innerHTML= myBooks[i].file;
                    document.getElementById('directory').innerHTML= myBooks[i].directory;

                }

            }

        }
    });
});

//-------------------Antivirus Details------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'antivirusDetails',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].antivirusname + "</td>"
                html += "<td >" + myBooks[i].antistatus + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].antivirusname + "</td>");
                tr.append("<td>" + myBooks[i].antistatus + "</td>");
                document.getElementById("lastModifiedAntivirus").innerHTML = ""+myBooks[i].discover_date;
            // $('.table').append(tr);
//            alert(myBooks[i].discover_date)
            }
            html = html + "</tbody>"
            $('.table19').append(html);

        }
    });
});





var addSWInformation = function() {
   
    $.ajax({
        url:'installApplicationInfo',
        type:'post',
        dataType:'json',
        data: 'bname='+$('#swbname').val()
        + "&pcname=" +$('#swpcname').val(),
        success: function(myBooks) {

            var html = "";
             
            var temp = new Array();
            temp=$('#swpcname').val().split(",");
                                                                      
            html += "<table class='table table9 table-striped  table-hover'><thead style='background-color: silver;'><tr> <th style='background-color:#fff;' colspan='2'>PC NAME: "+temp[0]+" </th></tr><tr> <th>Sr No</th><th>Install Application List</th></tr></thead>";                                                         
                                                                    
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].filename + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].filename + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody></table>"

            // $('.table9').append(html);
            jQuery('.table9').replaceWith(html);
        }
    });
    $('#SwModal').modal('hide');
   
}




var callToolTip1 = function(fieldName, status) {

    if (fieldName == "swbname") {
        //$("#email").tooltip('destroy');


        var errorMessage = "<span>Please Select Branch Name<span>";


    }else if (fieldName == "swpcname") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }

    $("#" + fieldName).tooltip({
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }



}


//focus out
$('#swbname').on('focusout', function() {
    var usertype = $('#swbname').val();

    if (usertype.trim() == "") {
        callToolTip1('swbname', 'show');
    }
    else{
        callToolTip1('swbname', 'hide');
    }
});
$('#swpcname').on('focusout', function() {

    var usertype = $('#swpcname').val();

    if (usertype.trim() == "") {
        callToolTip1('swpcname','show');
    }else{
        callToolTip1('swpcname','hide');
    }
});

$('#swbname').on('focus', function() {
    callToolTip1('swbname', 'destroy');
});
$('#swpcname').on('focus', function() {
    callToolTip1('swpcname', 'destroy');
});

var swCustomCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#swbname').val().trim() === '') {
        callToolTip1('swbname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#swpcname').val().trim() === '') {
        callToolTip1('swpcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if(indexError > 0) {
        return false;

    } else {

        return true;
    }
}





$("#sw-resetbtn").click(function() {

    callToolTip1('swbname', 'destroy');
    callToolTip1('swpcname','destroy');
 document.getElementById('swbname').value="";
    document.getElementById('swpcname').value="";
}).show();



$("#sw-submit-btn").click(function() {

    if(!swCustomCheck())
    {
        event.preventDefault();

    }else if(swCustomCheck())
    {

        addSWInformation();
    }

}).show();


$("#sw-submit-btn-export").click(function() {

    var branch=$('#swbnameexport').val();
    var pcname=$('#swpcnameexport').val();
    
 var jspcall = "SWInventoryParticularReport?branch_name="+branch+"&device_ip="+pcname;
                                //window.location.href = jspcall;
                                window.open(jspcall);

}).show();

$("#sw-submit-btn-apps").click(function() {

    var branch1=$('#swbnameapp').val();
   

 var jspcall = "searchInstallFile?branch_name="+ branch1 +"&fname="+"Microsoft";
                                //window.location.href = jspcall;
                                window.open(jspcall);

}).show();


var addRunInformation = function() {
    
 
    $.ajax({
        url:'runningAppInfo',
        type:'post',
        dataType:'json',
        data: 'bname='+$('#runbname').val()
        + "&pcname=" +$('#runpcname').val(),
        success: function(myBooks) {

            var html = "";
            var temp = new Array();
            temp=$('#runpcname').val().split(",");
            html += " <table class='table table10 table-striped  table-hover'><thead style='background-color: silver;'>  <tr><th style='background-color:#fff;' colspan='3'>PC NAME: "+temp[0]+" </th></tr><tr> <th>Sr No</th><th>Device Name</th><th>Application Name</th></tr></thead>";                                                         
             
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].pcname + "</td>"
                html += "<td >" + myBooks[i].appname + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].pcname + "</td>");
                tr.append("<td>" + myBooks[i].appname + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody></table>"
            //  $('.table10').append(html);
            jQuery('.table10').replaceWith(html);
        }
    });
    
    $('#RunModal').modal('hide');
}



var callToolTip2 = function(fieldName, status) {

    if (fieldName == "runbname") {
        //$("#email").tooltip('destroy');


        var errorMessage = "<span>Please Select Branch Name<span>";


    }else if (fieldName == "runpcname") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }

    $("#" + fieldName).tooltip({
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }



}


//focus out
$('#runbname').on('focusout', function() {
    var usertype = $('#runbname').val();

    if (usertype.trim() == "") {
        callToolTip2('runbname', 'show');
    }
    else{
        callToolTip2('runbname', 'hide');
    }
});
$('#runpcname').on('focusout', function() {

    var usertype = $('#runpcname').val();

    if (usertype.trim() == "") {
        callToolTip2('runpcname','show');
    }else{
        callToolTip2('runpcname','hide');
    }
});

$('#runbname').on('focus', function() {
    callToolTip2('runbname', 'destroy');
});
$('#runpcname').on('focus', function() {
    callToolTip2('runpcname', 'destroy');
});

var runCustomCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#runbname').val().trim() === '') {
        callToolTip2('runbname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#runpcname').val().trim() === '') {
        callToolTip2('runpcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if(indexError > 0) {
        return false;

    } else {

        return true;
    }
}





$("#run-resetbtn").click(function() {

    callToolTip2('runbname', 'destroy');
    callToolTip2('runpcname','destroy');
     document.getElementById('runbname').value="";
    document.getElementById('runpcname').value="";

}).show();






$("#run-submit-btn").click(function() {

    if(!runCustomCheck())
    {
        event.preventDefault();

    }else if(runCustomCheck())
    {

        addRunInformation();
    }

}).show();



var addLanInformation = function() {
    
   
    $.ajax({
        url:'lanStatusInfo',
        type:'post',
        dataType:'json',
        data: 'bname='+$('#lanbname').val()
        + "&pcname=" +$('#lanpcname').val(),
        success: function(myBooks) {

            var html = "";
            var temp = new Array();
            temp=$('#lanpcname').val().split(",");
            html += " <table class='table table11 table-striped  table-hover'><thead style='background-color: silver;'> <tr><th style='background-color:#fff;' colspan='5'>PC NAME: "+temp[0]+" </th></tr> <tr> <th>Sr No</th><th>Device Name</th><th>Status</th><th>Date</th><th>Time</th></tr></thead>";                                                         
             
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].pclan + "</td>"
                html += "<td >" + myBooks[i].statuslan + "</td>"
                html += "<td >" + myBooks[i].datelan + "</td>"
                html += "<td >" + myBooks[i].timelan + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].pclan + "</td>");
                tr.append("<td>" + myBooks[i].statuslan + "</td>");
                tr.append("<td>" + myBooks[i].datelan + "</td>");
                tr.append("<td>" + myBooks[i].timelan + "</td>");
            // $('.table').append(tr);
            }
            html = html + "</tbody></table>"
            // $('.table11').append(html);
            jQuery('.table11').replaceWith(html);
        }
    });
    
     
    $('#LanModal').modal('hide');
}



var callToolTip3 = function(fieldName, status) {

    if (fieldName == "lanbname") {
        //$("#email").tooltip('destroy');


        var errorMessage = "<span>Please Select Branch Name<span>";


    }else if (fieldName == "lanpcname") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }

    $("#" + fieldName).tooltip({
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }



}


//focus out
$('#lanbname').on('focusout', function() {
    var usertype = $('#lanbname').val();

    if (usertype.trim() == "") {
        callToolTip3('lanbname', 'show');
    }
    else{
        callToolTip3('lanbname', 'hide');
    }
});
$('#lanpcname').on('focusout', function() {

    var usertype = $('#lanpcname').val();

    if (usertype.trim() == "") {
        callToolTip3('lanpcname','show');
    }else{
        callToolTip3('lanpcname','hide');
    }
});

$('#lanbname').on('focus', function() {
    callToolTip3('lanbname', 'destroy');
});
$('#lanpcname').on('focus', function() {
    callToolTip3('lanpcname', 'destroy');
});

var lanCustomCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#lanbname').val().trim() === '') {
        callToolTip3('lanbname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#lanpcname').val().trim() === '') {
        callToolTip3('lanpcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if(indexError > 0) {
        return false;

    } else {

        return true;
    }
}





$("#lan-resetbtn").click(function() {

    callToolTip3('lanbname', 'destroy');
    callToolTip3('lanpcname','destroy');
     document.getElementById('lanbname').value="";
    document.getElementById('lanpcname').value="";

}).show();











$("#lan-submit-btn").click(function() {

    if(!lanCustomCheck())
    {
        event.preventDefault();

    }else if(lanCustomCheck())
    {

        addLanInformation();

    }
}).show();

var addInterInformation = function() {
    
   
    $.ajax({
        url:'intStatusInfo',
        type:'post',
        dataType:'json',
        data: 'bname='+$('#interbname').val()
        + "&pcname=" +$('#interpcname').val(),
        success: function(myBooks) {

            var html = "";
            var temp = new Array();
            temp=$('#interpcname').val().split(",");
            html += " <table class='table table12 table-striped  table-hover'><thead style='background-color: silver;'> <tr><th style='background-color:#fff;' colspan='5'>PC NAME: "+temp[0]+" </th></tr> <tr> <th>Sr No</th><th>Device Name</th><th>Status</th><th>Date</th><th>Time</th></tr></thead>";                                                         
             
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].pcname + "</td>"
                html += "<td >" + myBooks[i].status + "</td>"
                html += "<td >" + myBooks[i].date + "</td>"
                html += "<td >" + myBooks[i].time + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].pcname + "</td>");
                tr.append("<td>" + myBooks[i].status + "</td>");
                tr.append("<td>" + myBooks[i].date + "</td>");
                tr.append("<td>" + myBooks[i].time + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody></table>"
            //  $('.table12').append(html);
            jQuery('.table12').replaceWith(html);
        }
    });
    $('#InterModal').modal('hide');
    
}



var callToolTip4 = function(fieldName, status) {

    if (fieldName == "interbname") {
        //$("#email").tooltip('destroy');


        var errorMessage = "<span>Please Select Branch Name<span>";


    }else if (fieldName == "interpcname") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }

    $("#" + fieldName).tooltip({
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }



}


//focus out
$('#interbname').on('focusout', function() {
    var usertype = $('#interbname').val();

    if (usertype.trim() == "") {
        callToolTip4('interbname', 'show');
    }
    else{
        callToolTip4('interbname', 'hide');
    }
});
$('#interpcname').on('focusout', function() {

    var usertype = $('#interpcname').val();

    if (usertype.trim() == "") {
        callToolTip4('interpcname','show');
    }else{
        callToolTip4('interpcname','hide');
    }
});

$('#interbname').on('focus', function() {
    callToolTip4('interbname', 'destroy');
});
$('#interpcname').on('focus', function() {
    callToolTip4('interpcname', 'destroy');
});

var interCustomCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#interbname').val().trim() === '') {
        callToolTip4('interbname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#interpcname').val().trim() === '') {
        callToolTip4('interpcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if(indexError > 0) {
        return false;

    } else {

        return true;
    }
}





$("#inter-resetbtn").click(function() {

    callToolTip4('interbname', 'destroy');
    callToolTip4('interpcname','destroy');
        document.getElementById('interbname').value="";
    document.getElementById('interpcname').value="";

}).show();




$("#inter-submit-btn").click(function() {
    if(!interCustomCheck())
    {
        event.preventDefault();

    }else if(interCustomCheck())
    {
  

        addInterInformation();

    }
}).show();

var addAppsInformation = function() {
    
    $.ajax({
        url:'appsPolicyInfo',
        type:'post',
        dataType:'json',
        data: 'bname='+$('#appsbname').val()
        + "&pcname=" +$('#appspcname').val(),
        success: function(myBooks) {

            var html = "";
            
            var temp = new Array();
            temp=$('#appspcname').val().split(",");
            html += " <table class='table table13 table-striped  table-hover'><thead style='background-color: silver;'> <tr><th style='background-color:#fff;' colspan='5'>PC NAME: "+temp[0]+" </th></tr><tr> <th>Sr No</th><th>Username</th><th>Application Name</th><th>Date</th><th>Time</th></tr></thead>";                                                         
          
            html += "<tbody>";
            
            
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].usernamenew + "</td>"
                html += "<td >" + myBooks[i].appnamenew + "</td>"
                html += "<td >" + myBooks[i].dateapp + "</td>"
                html += "<td >" + myBooks[i].timeapp + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].usernamenew + "</td>");
                tr.append("<td>" + myBooks[i].appnamenew + "</td>");
                tr.append("<td>" + myBooks[i].dateapp + "</td>");
                tr.append("<td>" + myBooks[i].timeapp + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody></table>"
            //  $('.table13').append(html);
            jQuery('.table13').replaceWith(html);
        }
    });
    $('#AppsModal').modal('hide');
}


var callToolTip5 = function(fieldName, status) {

    if (fieldName == "appsbname") {
        //$("#email").tooltip('destroy');


        var errorMessage = "<span>Please Select Branch Name<span>";


    }else if (fieldName == "appspcname") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }

    $("#" + fieldName).tooltip({
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }



}


//focus out
$('#appsbname').on('focusout', function() {
    var usertype = $('#appsbname').val();

    if (usertype.trim() == "") {
        callToolTip5('appsbname', 'show');
    }
    else{
        callToolTip5('appsbname', 'hide');
    }
});
$('#appspcname').on('focusout', function() {

    var usertype = $('#appspcname').val();

    if (usertype.trim() == "") {
        callToolTip5('appspcname','show');
    }else{
        callToolTip5('appspcname','hide');
    }
});

$('#appsbname').on('focus', function() {
    callToolTip5('appsbname', 'destroy');
});
$('#appspcname').on('focus', function() {
    callToolTip5('appspcname', 'destroy');
});

var appsCustomCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#appsbname').val().trim() === '') {
        callToolTip5('appsbname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#appspcname').val().trim() === '') {
        callToolTip5('appspcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if(indexError > 0) {
        return false;

    } else {

        return true;
    }
}





$("#apps-resetbtn").click(function() {

    callToolTip5('appsbname', 'destroy');
    callToolTip5('appspcname','destroy');
      document.getElementById('appsbname').value="";
    document.getElementById('appspcname').value="";

}).show();




$("#apps-submit-btn").click(function() {

    if(!appsCustomCheck())
    {
        event.preventDefault();

    }else if(appsCustomCheck())
    {

        addAppsInformation();
    }

}).show();


var addWebInformation = function() {
    
    $.ajax({
        url:'webPolicyInfo',
        type:'post',
        dataType:'json',
        data: 'bname='+$('#webbname').val()
        + "&pcname=" +$('#webpcname').val(),
        success: function(myBooks) {

            var html = "";
            var temp = new Array();
            temp=$('#webpcname').val().split(",");
 
            html += " <table class='table table14 table-striped  table-hover'><thead style='background-color: silver;'> <tr><th style='background-color:#fff;' colspan='5'>PC NAME: "+temp[0]+" </th></tr> <tr> <th>Sr No</th><th>Username</th><th>Website Name</th><th>Date</th><th>Time</th></tr></thead>";                                                         
          
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].usernameweb + "</td>"
                html += "<td >" + myBooks[i].sitename + "</td>"
                html += "<td >" + myBooks[i].dateweb + "</td>"
                html += "<td >" + myBooks[i].timeweb + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].usernameweb + "</td>");
                tr.append("<td>" + myBooks[i].sitename + "</td>");
                tr.append("<td>" + myBooks[i].dateweb + "</td>");
                tr.append("<td>" + myBooks[i].timeweb + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody></table>"
            // $('.table14').append(html);
            jQuery('.table14').replaceWith(html);
        }
    });
    
    $('#WebModal').modal('hide');
    
}

var callToolTip6 = function(fieldName, status) {

    if (fieldName == "webbname") {
        //$("#email").tooltip('destroy');


        var errorMessage = "<span>Please Select Branch Name<span>";


    }else if (fieldName == "webpcname") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }

    $("#" + fieldName).tooltip({
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }



}


//focus out
$('#webbname').on('focusout', function() {
    var usertype = $('#webbname').val();

    if (usertype.trim() == "") {
        callToolTip6('webbname', 'show');
    }
    else{
        callToolTip6('webbname', 'hide');
    }
});
$('#webpcname').on('focusout', function() {

    var usertype = $('#webpcname').val();

    if (usertype.trim() == "") {
        callToolTip6('webpcname','show');
    }else{
        callToolTip6('webpcname','hide');
    }
});

$('#webbname').on('focus', function() {
    callToolTip6('webbname', 'destroy');
});
$('#webpcname').on('focus', function() {
    callToolTip6('webpcname', 'destroy');
});

var webCustomCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#webbname').val().trim() === '') {
        callToolTip6('webbname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#webpcname').val().trim() === '') {
        callToolTip6('webpcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if(indexError > 0) {
        return false;

    } else {

        return true;
    }
}





$("#web-resetbtn").click(function() {

    callToolTip6('webbname', 'destroy');
    callToolTip6('webpcname','destroy');
    document.getElementById('webbname').value="";
    document.getElementById('webpcname').value="";

}).show();





$("#web-submit-btn").click(function() {

    if(!webCustomCheck())
    {
        event.preventDefault();

    }else if(webCustomCheck())
    {

        addWebInformation();
    }

}).show();



var addCopyInformation = function() {
    
    
    $.ajax({
        url:'copyDetailsInfo',
        type:'post',
        dataType:'json',
        data: 'bname='+$('#copybname').val()
        + "&pcname=" +$('#copypcname').val(),
        success: function(myBooks) {

            var html = "";
            var temp = new Array();
            temp=$('#copypcname').val().split(",");
            
            html += " <table class='table table15 table-striped  table-hover'><thead style='background-color: silver;'><tr><th style='background-color:#fff;' colspan='5'>PC NAME: "+temp[0]+" </th></tr> <tr> <th>Sr No</th><th>Username</th><th>Date</th><th>Time</th><th>View Details</th></tr></thead>";                                                         
          
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].usernamecopy + "</td>"
                html += "<td >" + myBooks[i].datecopy + "</td>"
                html += "<td >" + myBooks[i].timecopy + "</td>"
                html += "<td><button class='btn btn-primary m-t-10' id='view-copy' name='view-copy' \nvalue='" + myBooks[i].usernamecopy + ","+ myBooks[i].datecopy +","+ myBooks[i].timecopy +","+ temp[0]+ "'\nonClick='show_copy_details1(this.value)'>View</button></td>"

                html += "</tr>";


                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].usernamecopy + "</td>");
                tr.append("<td>" + myBooks[i].datecopy + "</td>");
                tr.append("<td>" + myBooks[i].timecopy + "</td>");
                tr.append("<td></td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody></table>"
            // $('.table15').append(html);
            jQuery('.table15').replaceWith(html);
        }
    });   
    $('#CopyModal').modal('hide');
    
}


var callToolTip7 = function(fieldName, status) {

    if (fieldName == "copybname") {
        //$("#email").tooltip('destroy');


        var errorMessage = "<span>Please Select Branch Name<span>";


    }else if (fieldName == "copypcname") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }

    $("#" + fieldName).tooltip({
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }



}


//focus out
$('#copybname').on('focusout', function() {
    var usertype = $('#copybname').val();

    if (usertype.trim() == "") {
        callToolTip7('copybname', 'show');
    }
    else{
        callToolTip7('copybname', 'hide');
    }
});
$('#copypcname').on('focusout', function() {

    var usertype = $('#copypcname').val();

    if (usertype.trim() == "") {
        callToolTip7('copypcname','show');
    }else{
        callToolTip7('copypcname','hide');
    }
});

$('#copybname').on('focus', function() {
    callToolTip7('copybname', 'destroy');
});
$('#copypcname').on('focus', function() {
    callToolTip7('copypcname', 'destroy');
});

var copyCustomCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#copybname').val().trim() === '') {
        callToolTip7('copybname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#copypcname').val().trim() === '') {
        callToolTip7('copypcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if(indexError > 0) {
        return false;

    } else {

        return true;
    }
}





$("#copy-resetbtn").click(function() {

    callToolTip7('copybname', 'destroy');
    callToolTip7('copypcname','destroy');
     document.getElementById('copybname').value="";
    document.getElementById('copypcname').value="";

}).show();









$("#copy-submit-btn").click(function() {

    if(!copyCustomCheck())
    {
        event.preventDefault();

    }else if(copyCustomCheck())
    {

        addCopyInformation();
    }

}).show();

var addUsbInformation = function() {
    
   
    $.ajax({
        url:'usbDetailsInfo',
        type:'post',
        dataType:'json',
        data: 'bname='+$('#usbbname').val()
        + "&pcname=" +$('#usbpcname').val(),
        success: function(myBooks) {
            temp=$('#usbpcname').val().split(",");
            document.getElementById('usbhead').innerHTML="PC NAME: "+temp[0];
            if(myBooks.length==0)
            {
                document.getElementById('name').innerHTML="NA";
                document.getElementById('totalspace').innerHTML="NA";
                document.getElementById('usedspace').innerHTML="NA";
                document.getElementById('freespace').innerHTML="NA";
                document.getElementById('dateusb').innerHTML="NA";
                document.getElementById('timeusb').innerHTML="NA";
                document.getElementById('file').innerHTML="NA";
                document.getElementById('directory').innerHTML="NA";
            }else
            {

                for (var i = 0; i < myBooks.length; i++) {

                    document.getElementById('name').innerHTML= myBooks[i].name;
                    document.getElementById('totalspace').innerHTML= myBooks[i].totalspace;
                    document.getElementById('usedspace').innerHTML=myBooks[i].usedspace;
                    document.getElementById('freespace').innerHTML= myBooks[i].freespace;
                    document.getElementById('dateusb').innerHTML= myBooks[i].date;
                    document.getElementById('timeusb').innerHTML= myBooks[i].time;
                    document.getElementById('file').innerHTML= myBooks[i].file;
                    document.getElementById('directory').innerHTML= myBooks[i].directory;

                }

            }

        }
    });
    $('#UsbModal').modal('hide');
}



var callToolTip8 = function(fieldName, status) {

    if (fieldName == "usbbname") {
        //$("#email").tooltip('destroy');


        var errorMessage = "<span>Please Select Branch Name<span>";


    }else if (fieldName == "usbpcname") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }

    $("#" + fieldName).tooltip({
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }



}


//focus out
$('#usbbname').on('focusout', function() {
    var usertype = $('#usbbname').val();

    if (usertype.trim() == "") {
        callToolTip8('usbbname', 'show');
    }
    else{
        callToolTip8('usbbname', 'hide');
    }
});
$('#usbpcname').on('focusout', function() {

    var usertype = $('#usbpcname').val();

    if (usertype.trim() == "") {
        callToolTip8('usbpcname','show');
    }else{
        callToolTip8('usbpcname','hide');
    }
});

$('#usbbname').on('focus', function() {
    callToolTip8('usbbname', 'destroy');
});
$('#usbpcname').on('focus', function() {
    callToolTip8('usbpcname', 'destroy');
});

var usbCustomCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#usbbname').val().trim() === '') {
        callToolTip8('usbbname', 'show');
        if (indexError == 0) {

            indexError
        }
        indexError = indexError + 1;
    }

    if ($('#usbpcname').val().trim() === '') {
        callToolTip8('usbpcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if(indexError > 0) {
        return false;

    } else {

        return true;
    }
}





$("#usb-resetbtn").click(function() {

    callToolTip8('usbbname', 'destroy');
    callToolTip8('usbpcname','destroy');
      document.getElementById('usbbname').value="";
    document.getElementById('usbpcname').value="";

}).show();










$("#usb-submit-btn").click(function() {
    if(!usbCustomCheck())
    {
        event.preventDefault();

    }else if(usbCustomCheck())
    {
 

        addUsbInformation();
    }


}).show();

var addAntivirusInformation = function() {

    $.ajax({
        url:'antivirusDetailsInfo',
        type:'post',
        dataType:'json',
        data: 'bname='+$('#antivirusbname').val()
        + "&pcname=" +$('#antiviruspcname').val(),
        success: function(myBooks) {

            var html = "";
            var temp = new Array();
            temp=$('#antiviruspcname').val().split(",");
            html += " <table class='table table19 table-striped  table-hover'><thead style='background-color: silver;'> <tr><th style='background-color:#fff;' colspan='3'>PC NAME: "+temp[0]+" </th></tr> <tr><th>Sr No</th><th>Antivirus Name</th><th>Updated Status</th><th></tr></thead>";                                                         
          
         
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].antivirusname + "</td>"
                html += "<td >" + myBooks[i].antistatus + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].antivirusname + "</td>");
                tr.append("<td>" + myBooks[i].antistatus + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody></table>"
            // $('.table19').append(html);
            jQuery('.table19').replaceWith(html);
        }
    });
    
    $('#AntivirusModal').modal('hide');

}


var callToolTip9 = function(fieldName, status) {

    if (fieldName == "antivirusbname") {
        //$("#email").tooltip('destroy');


        var errorMessage = "<span>Please Select Branch Name<span>";


    }else if (fieldName == "antiviruspcname") {
        var errorMessage = "<span>Please Select Computer Name<span>";
    }

    $("#" + fieldName).tooltip({
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }



}


//focus out
$('#antivirusbname').on('focusout', function() {
    var usertype = $('#antivirusbname').val();

    if (usertype.trim() == "") {
        callToolTip9('antivirusbname', 'show');
    }
    else{
        callToolTip9('antivirusbname', 'hide');
    }
});
$('#antiviruspcname').on('focusout', function() {

    var usertype = $('#antiviruspcname').val();

    if (usertype.trim() == "") {
        callToolTip9('antiviruspcname','show');
    }else{
        callToolTip9('antiviruspcname','hide');
    }
});

$('#antivirusbname').on('focus', function() {
    callToolTip9('antivirusbname', 'destroy');
});
$('#usbpcname').on('focus', function() {
    callToolTip9('antiviruspcname', 'destroy');
});

var antivirusCustomCheck = function() {

    //console.log(emailExistCheck());
    indexError = 0;

    if ($('#antivirusbname').val().trim() === '') {
        callToolTip9('antivirusbname', 'show');
        if (indexError == 0) {

            indexError
        }
        indexError = indexError + 1;
    }

    if ($('#antiviruspcname').val().trim() === '') {
        callToolTip9('antiviruspcname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }


    if(indexError > 0) {
        return false;

    } else {

        return true;
    }
}





$("#antivirus-resetbtn").click(function() {

    callToolTip9('antivirusbname', 'destroy');
    callToolTip9('antiviruspcname','destroy');
     document.getElementById('antivirusbname').value="";
    document.getElementById('antiviruspcname').value="";

}).show();








$("#antivirus-submit-btn").click(function() {

    if(!antivirusCustomCheck())
    {
        event.preventDefault();

    }else if(antivirusCustomCheck())
    {

        addAntivirusInformation();
    }

}).show();