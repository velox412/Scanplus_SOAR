//-------------------CPU------------------------
$(function (){
    $('#ipaddress').val()
    var data = '10';
//    alert("run");
    $.ajax({
        url:'process_activity_cpu',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val()
            +'&data='+data,
        success: function(myBooks) {
//            alert(myBooks);

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].sr_no + "</td>"
                html += "<td >" + myBooks[i].ip_address + "</td>"
                html += "<td >" + myBooks[i].device_name + "</td>"
                html += "<td >" + myBooks[i].process_name + "</td>"
                html += "<td style='width: 150px;'> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-red progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+myBooks[i].cpu+"%;\">"+ myBooks[i].cpu+"%</div></div></b></td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].sr_no + "</td>");
                tr.append("<td>" + myBooks[i].ip_address + "</td>");
                tr.append("<td>" + myBooks[i].device_name + "</td>");
                tr.append("<td>" + myBooks[i].process_name + "</td>");
                if(myBooks[i].cpu >= 80){
                    tr.append("<td style='width: 150px;'> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-red progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+myBooks[i].cpu+"%\">"+ myBooks[i].cpu+"%</div></div></b></td>");
                }else if(myBooks[i].cpu >= 70 && myBooks[i].cpu < 80){
                    tr.append("<td style='width: 150px;'> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-warning progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+myBooks[i].cpu+"%\">"+ myBooks[i].cpu+"%</div></div></b></td>");
                }else if(myBooks[i].cpu < 70){
                    tr.append("<td style='width: 150px;'> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-success progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+myBooks[i].cpu+"%\">"+ myBooks[i].cpu+"%</div></div></b></td>");
                }
//                tr.append("<td>" + myBooks[i].cpu + "</td>");
//                document.getElementById("lastModifiedCPU").innerHTML = "Last Modified : "+myBooks[i].discover_time;
            // $('.table').append(tr);
            }
            html = html + "</tbody>"

            $('.table1').append(html);

        }
    });
});
//-------------------Memory------------------------
$(function (){
    $('#ipaddress').val()
    var data = '10';
//    alert("run");
    $.ajax({
        url:'process_activity_memory',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val()
            +'&data='+data,
        success: function(myBooks) {
//            alert(myBooks);

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].sr_no + "</td>"
                html += "<td >" + myBooks[i].ip_address + "</td>"
                html += "<td >" + myBooks[i].device_name + "</td>"
                html += "<td >" + myBooks[i].process_name + "</td>"
                html += "<td >" + myBooks[i].memory + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].sr_no + "</td>");
                tr.append("<td>" + myBooks[i].ip_address + "</td>");
                tr.append("<td>" + myBooks[i].device_name + "</td>");
                tr.append("<td>" + myBooks[i].process_name + "</td>");
                tr.append("<td>" + myBooks[i].memory + "</td>");
//                document.getElementById("lastModifiedMemory").innerHTML = "Last Modified : "+myBooks[i].discover_time;
            // $('.table').append(tr);
            }
            html = html + "</tbody>"

            $('.table3').append(html);

        }
    });
});
//-------------------I/O Write Bytes------------------------
$(function (){
    $('#ipaddress').val()
    var data = '10';
//    alert("run");
    $.ajax({
        url:'process_activity_iowritebytes',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val()
            +'&data='+data,
        success: function(myBooks) {
//            alert(myBooks);

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].sr_no + "</td>"
                html += "<td >" + myBooks[i].ip_address + "</td>"
                html += "<td >" + myBooks[i].device_name + "</td>"
                html += "<td >" + myBooks[i].process_name + "</td>"
                html += "<td >" + myBooks[i].io_write_bytes + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].sr_no + "</td>");
                tr.append("<td>" + myBooks[i].ip_address + "</td>");
                tr.append("<td>" + myBooks[i].device_name + "</td>");
                tr.append("<td>" + myBooks[i].process_name + "</td>");
                tr.append("<td>" + myBooks[i].io_write_bytes + "</td>");
//                document.getElementById("lastModifiedIOWriteBytes").innerHTML = "Last Modified : "+myBooks[i].discover_time;
            // $('.table').append(tr);
            }
            html = html + "</tbody>"

            $('.table4').append(html);

        }
    });
});
//-------------------I/O Read Bytes------------------------
$(function (){
    $('#ipaddress').val()
    var data = '10';
//    alert("run");
    $.ajax({
        url:'process_activity_ioreadbytes',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val()
            +'&data='+data,
        success: function(myBooks) {
//            alert(myBooks);

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].sr_no + "</td>"
                html += "<td >" + myBooks[i].ip_address + "</td>"
                html += "<td >" + myBooks[i].device_name + "</td>"
                html += "<td >" + myBooks[i].process_name + "</td>"
                html += "<td >" + myBooks[i].io_read_bytes + "</td>"

                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].sr_no + "</td>");
                tr.append("<td>" + myBooks[i].ip_address + "</td>");
                tr.append("<td>" + myBooks[i].device_name + "</td>");
                tr.append("<td>" + myBooks[i].process_name + "</td>");
                tr.append("<td>" + myBooks[i].io_read_bytes + "</td>");
//                document.getElementById("lastModifiedIOReadBytes").innerHTML = "Last Modified : "+myBooks[i].discover_time;
            // $('.table').append(tr);
            }
            html = html + "</tbody>"

            $('.table2').append(html);

        }
    });
});

function cpu() {
//    alert($("#block").val());
    
    $(function (){
        $('#ipaddress').val()
        var data = $("#block1").val();
    //    alert("run");
        $.ajax({
            url:'process_activity_cpu',
            type:'post',
            dataType:'json',
            data: 'ipaddress='+$('#ipaddress').val()
                +'&data='+data,
            success: function(myBooks) {
    //            alert(myBooks);
                $('.table1').empty();
                
                var ht = "";
                ht += "<thead>";
                ht += "<tr>"
                ht += "<th>Sr No</th>"
                ht += "<th>IP Address</th>"
                ht += "<th>Device Name</th>"
                ht += "<th>Process Name</th>"
                ht += "<th>CPU</th>"
                ht += "</tr>";
                ht += "</thead>"
                
                var html = "";
                html += "<tbody>";
                for (var i = 0; i < myBooks.length; i++) {

                    html += "<tr>"
                    html += "<td >" + myBooks[i].sr_no + "</td>"
                    html += "<td >" + myBooks[i].ip_address + "</td>"
                    html += "<td >" + myBooks[i].device_name + "</td>"
                    html += "<td >" + myBooks[i].process_name + "</td>"
                    html += "<td  style='width: 150px;'> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-red progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+myBooks[i].cpu+"%;\">"+ myBooks[i].cpu+"%</div></div></b></td>"

                    html += "</tr>";
                    tr = $("<tr></tr>");
                    tr.append("<td>" + myBooks[i].sr_no + "</td>");
                    tr.append("<td>" + myBooks[i].ip_address + "</td>");
                    tr.append("<td>" + myBooks[i].device_name + "</td>");
                    tr.append("<td>" + myBooks[i].process_name + "</td>");
                    if(myBooks[i].cpu >= 80){
                        tr.append("<td  style='width: 150px;'> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-red progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+myBooks[i].cpu+"%\">"+ myBooks[i].cpu+"%</div></div></b></td>");
                    }else if(myBooks[i].cpu >= 70 && myBooks[i].cpu < 80){
                        tr.append("<td  style='width: 150px;'> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-warning progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+myBooks[i].cpu+"%\">"+ myBooks[i].cpu+"%</div></div></b></td>");
                    }else if(myBooks[i].cpu < 70){
                        tr.append("<td  style='width: 150px;'> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-success progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+myBooks[i].cpu+"%\">"+ myBooks[i].cpu+"%</div></div></b></td>");
                    }
//                    document.getElementById("lastModifiedCPU").innerHTML = "Last Modified : "+myBooks[i].discover_time;
                // $('.table').append(tr);
                }
                html = html + "</tbody>"

                $('.table1').append(ht);
                $('.table1').append(html);

            }
        });
    });
    
    $('#cp').modal("hide");
}
function memory() {
//    alert($("#block").val());

    $(function (){
        $('#ipaddress').val()
        var data = $("#block2").val();
    //    alert("run");
        $.ajax({
            url:'process_activity_memory',
            type:'post',
            dataType:'json',
            data: 'ipaddress='+$('#ipaddress').val()
                +'&data='+data,
            success: function(myBooks) {
    //            alert(myBooks);
                $('.table3').empty();
                var ht = "";
                ht += "<thead>";
                ht += "<tr>"
                ht += "<th>Sr No</th>"
                ht += "<th>IP Address</th>"
                ht += "<th>Device Name</th>"
                ht += "<th>Process Name</th>"
                ht += "<th>Memory</th>"
                ht += "</tr>";
                ht += "</thead>"
                
                var html = "";
                html += "<tbody>";
                for (var i = 0; i < myBooks.length; i++) {

                    html += "<tr>"
                    html += "<td >" + myBooks[i].sr_no + "</td>"
                    html += "<td >" + myBooks[i].ip_address + "</td>"
                    html += "<td >" + myBooks[i].device_name + "</td>"
                    html += "<td >" + myBooks[i].process_name + "</td>"
                    html += "<td >" + myBooks[i].memory + "</td>"

                    html += "</tr>";
                    tr = $("<tr></tr>");
                    tr.append("<td>" + myBooks[i].sr_no + "</td>");
                    tr.append("<td>" + myBooks[i].ip_address + "</td>");
                    tr.append("<td>" + myBooks[i].device_name + "</td>");
                    tr.append("<td>" + myBooks[i].process_name + "</td>");
                    tr.append("<td>" + myBooks[i].memory + "</td>");
//                    document.getElementById("lastModifiedMemory").innerHTML = "Last Modified : "+myBooks[i].discover_time;
                // $('.table').append(tr);
                }
                html = html + "</tbody>"

                $('.table3').append(ht);
                $('.table3').append(html);

            }
        });
    });
    
    $('#mem').modal("hide");
}
function ioReadBytes() {
//    alert($("#block").val());
    
    $(function (){
        $('#ipaddress').val()
        var data = $("#block3").val();
    //    alert("run");
        $.ajax({
            url:'process_activity_ioreadbytes',
            type:'post',
            dataType:'json',
            data: 'ipaddress='+$('#ipaddress').val()
                +'&data='+data,
            success: function(myBooks) {
    //            alert(myBooks);
                $('.table2').empty();
                
                var ht = "";
                ht += "<thead>";
                ht += "<tr>"
                ht += "<th>Sr No</th>"
                ht += "<th>IP Address</th>"
                ht += "<th>Device Name</th>"
                ht += "<th>Process Name</th>"
                ht += "<th>I/O Read Bytes</th>"
                ht += "</tr>";
                ht += "</thead>"
                
                var html = "";
                html += "<tbody>";
                for (var i = 0; i < myBooks.length; i++) {

                    html += "<tr>"
                    html += "<td >" + myBooks[i].sr_no + "</td>"
                    html += "<td >" + myBooks[i].ip_address + "</td>"
                    html += "<td >" + myBooks[i].device_name + "</td>"
                    html += "<td >" + myBooks[i].process_name + "</td>"
                    html += "<td >" + myBooks[i].io_read_bytes + "</td>"

                    html += "</tr>";
                    tr = $("<tr></tr>");
                    tr.append("<td>" + myBooks[i].sr_no + "</td>");
                    tr.append("<td>" + myBooks[i].ip_address + "</td>");
                    tr.append("<td>" + myBooks[i].device_name + "</td>");
                    tr.append("<td>" + myBooks[i].process_name + "</td>");
                    tr.append("<td>" + myBooks[i].io_read_bytes + "</td>");
//                    document.getElementById("lastModifiedIOReadBytes").innerHTML = "Last Modified : "+myBooks[i].discover_time;
                // $('.table').append(tr);
                }
                html = html + "</tbody>"

                $('.table2').append(ht);
                $('.table2').append(html);

            }
        });
    });
    
    $('#ioreadbytes').modal("hide");
}
function ioWriteBytes() {
//    alert($("#block").val());
        
    $(function (){
        $('#ipaddress').val()
        var data = $("#block4").val();
    //    alert("run");
        $.ajax({
            url:'process_activity_iowritebytes',
            type:'post',
            dataType:'json',
            data: 'ipaddress='+$('#ipaddress').val()
                +'&data='+data,
            success: function(myBooks) {
    //            alert(myBooks);
                $('.table4').empty();

                var ht = "";
                ht += "<thead>";
                ht += "<tr>"
                ht += "<th>Sr No</th>"
                ht += "<th>IP Address</th>"
                ht += "<th>Device Name</th>"
                ht += "<th>Process Name</th>"
                ht += "<th>I/O Write Bytes</th>"
                ht += "</tr>";
                ht += "</thead>"
                var html = "";
                html += "<tbody>";
                for (var i = 0; i < myBooks.length; i++) {

                    html += "<tr>"
                    html += "<td >" + myBooks[i].sr_no + "</td>"
                    html += "<td >" + myBooks[i].ip_address + "</td>"
                    html += "<td >" + myBooks[i].device_name + "</td>"
                    html += "<td >" + myBooks[i].process_name + "</td>"
                    html += "<td >" + myBooks[i].io_write_bytes + "</td>"

                    html += "</tr>";
                    tr = $("<tr></tr>");
                    tr.append("<td>" + myBooks[i].sr_no + "</td>");
                    tr.append("<td>" + myBooks[i].ip_address + "</td>");
                    tr.append("<td>" + myBooks[i].device_name + "</td>");
                    tr.append("<td>" + myBooks[i].process_name + "</td>");
                    tr.append("<td>" + myBooks[i].io_write_bytes + "</td>");
//                    document.getElementById("lastModifiedIOWriteBytes").innerHTML = "Last Modified : "+myBooks[i].discover_time;
                // $('.table').append(tr);
                }
                html = html + "</tbody>"

                $('.table4').append(ht);
                $('.table4').append(html);

            }
        });
    });
    
    $('#iowritebytes').modal("hide");
}
