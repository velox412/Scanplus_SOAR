
function show_copy_details(value) {
    $('#ipaddress').val();
    $('.table17').html(" ");
    $.ajax({
        type : 'POST',
        url :  'copyContentDetails',
        dataType:'json',
        data :'ipaddress='+$('#ipaddress').val()
        + "&value=" + value,
        success: function(myBooks) {

            
            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {
                html += "<tr>"
                html += "<td >" + myBooks[i].srno+ "</td>"
                html += "<td >" + myBooks[i].copycontent + "</td>"
                html += "</tr>";
                
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].copycontent + "</td>");
              
            }
            html = html + "</tbody>"

            $('.table17').append(html);

            $("#modal-copy").modal("show");

        //  $('.table17').html(" ")

        }
        
    });

}

function show_copy_details_report(value) {

    $(".table17").html("");

    $.ajax({

        type : 'POST',
        url :  'copyContentDetailsReport',
        dataType:'json',
        data :'value='+value,
        success: function(myBooks) {


            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {
                html += "<tr>"
                html += "<td >" + myBooks[i].srno+ "</td>"
                html += "<td >" + myBooks[i].copycontent + "</td>"
                html += "</tr>";

                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].copycontent + "</td>");

            }
            html = html + "</tbody>"

            $('.table17').append(html);
            html="";
            $("#modal-copy").modal("show");

        }

    });

}

function downloadUSBData(srno)
{
    //alert("download")
    $.ajax({
        type : 'POST',
        url :  'downloadData',
        dataType:'json',
        data :'srno='+srno,
        success: function(data) {

            var l = window.location;
            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            window.location.href =base_url+"/reports/USBCopyContentReport.jsp";
        }

    });

}

function show_copy_details1(value) {


    $('.table17').html(" ");
    $.ajax({

        type : 'POST',
        url :  'getCopyContentDetails',
        dataType:'json',
        data :"&value=" + value,

        success: function(myBooks) {


            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {
                html += "<tr>"
                html += "<td >" + myBooks[i].srno+ "</td>"
                html += "<td >" + myBooks[i].copycontent + "</td>"
                html += "</tr>";

                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].copycontent + "</td>");

            }
            html = html + "</tbody>"

            $('.table17').append(html);

            $("#modal-copy").modal("show");

        //  $('.table17').html(" ")

        }

    });

}


function displayFile2(value) {
//alert(value)

    $('.table18').html(" ");
    $.ajax({

        type : 'POST',
        url :  'getUsbDetailsReportDetails',
        dataType:'json',
        data :"value=" + value,

        success: function(myBooks) {
//        alert("data.."+myBooks)

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {
                html += "<tr>"
                html += "<td >" + myBooks[i].srno+ "</td>"
                html += "<td >" + myBooks[i].copycontent + "</td>"
                html += "</tr>";

                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].copycontent + "</td>");

            }
            html = html + "</tbody>"

            $('.table18').append(html);

            $("#modelFile").modal("show");

        //  $('.table17').html(" ")

        }

    });

}


function displaydirectory(value) {
//alert(value)

    $('.table19').html(" ");
    $.ajax({

        type : 'POST',
        url :  'getUsbDetailsDirectoryDetails',
        dataType:'json',
        data :"&value=" + value,

        success: function(myBooks) {


            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {
                html += "<tr>"
                html += "<td >" + myBooks[i].srno+ "</td>"
                html += "<td >" + myBooks[i].copycontent + "</td>"
                html += "</tr>";

                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].copycontent + "</td>");

            }
            html = html + "</tbody>"

            $('.table19').append(html);

            $("#modelDirectory").modal("show");

        //  $('.table17').html(" ")

        }

    });

}



