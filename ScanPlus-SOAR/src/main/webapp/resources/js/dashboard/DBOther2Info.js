/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Deadlock Queries------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'deadquery',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].qy + "</td>"
                html += "<td >" + myBooks[i].hn + "</td>"
                html += "<td >" + myBooks[i].ca + "</td>"
                html += "<td >" + myBooks[i].un + "</td>"
                html += "<td >" + myBooks[i].dt + "</td>"


                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].qy + "</td>");
                tr.append("<td>" + myBooks[i].hn + "</td>");
                tr.append("<td>" + myBooks[i].ca + "</td>");
                tr.append("<td>" + myBooks[i].un + "</td>");
                tr.append("<td>" + myBooks[i].dt + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table5').append(html);

        }
    });
});


//-------------------Top 10 Long Running Queries------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'longquery',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].dn + "</td>"
                html += "<td >" + myBooks[i].qr + "</td>"
                html += "<td >" + myBooks[i].ec + "</td>"
                html += "<td >" + myBooks[i].tlr + "</td>"
                html += "<td >" + myBooks[i].tlw + "</td>"
                html += "<td >" + myBooks[i].tcs + "</td>"
                html += "<td >" + myBooks[i].ets + "</td>"
                html += "<td >" + myBooks[i].let + "</td>"


                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].dn + "</td>");
                tr.append("<td>" + myBooks[i].qr + "</td>");
                tr.append("<td>" + myBooks[i].ec + "</td>");
                tr.append("<td>" + myBooks[i].tlr + "</td>");
                tr.append("<td>" + myBooks[i].tlw + "</td>");
                tr.append("<td>" + myBooks[i].tcs + "</td>");
                tr.append("<td>" + myBooks[i].ets + "</td>");
                tr.append("<td>" + myBooks[i].let + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table6').append(html);

        }
    });
});

//-------------------SQL Blocking Details------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'sbdetails',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].dbna + "</td>"
                html += "<td >" + myBooks[i].qu1 + "</td>"
                html += "<td >" + myBooks[i].rsi + "</td>"
                html += "<td >" + myBooks[i].bsi + "</td>"
                html += "<td >" + myBooks[i].bon + "</td>"
                html += "<td >" + myBooks[i].rt + "</td>"
                html += "<td >" + myBooks[i].bt + "</td>"
                html += "<td >" + myBooks[i].rm + "</td>"


                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].dbna + "</td>");
                tr.append("<td>" + myBooks[i].qu1 + "</td>");
                tr.append("<td>" + myBooks[i].rsi + "</td>");
                tr.append("<td>" + myBooks[i].bsi + "</td>");
                tr.append("<td>" + myBooks[i].bon + "</td>");
                tr.append("<td>" + myBooks[i].rt + "</td>");
                tr.append("<td>" + myBooks[i].bt + "</td>");
                tr.append("<td>" + myBooks[i].rm + "</td>");

            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table7').append(html);

        }
    });
});


//-------------------Job Details------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'jobdetails',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].ji + "</td>"
                html += "<td >" + myBooks[i].jn + "</td>"
                html += "<td >" + myBooks[i].sed + "</td>"
                html += "<td >" + myBooks[i].sted + "</td>"
                html += "<td >" + myBooks[i].nsrd + "</td>"
                html += "<td >" + myBooks[i].me + "</td>"
                html += "<td >" + myBooks[i].rs + "</td>"



                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].ji + "</td>");
                tr.append("<td>" + myBooks[i].jn + "</td>");
                tr.append("<td>" + myBooks[i].sed + "</td>");
                tr.append("<td>" + myBooks[i].sted + "</td>");
                tr.append("<td>" + myBooks[i].nsrd + "</td>");
                tr.append("<td>" + myBooks[i].me + "</td>");
                tr.append("<td>" + myBooks[i].rs + "</td>");


            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table8').append(html);

        }
    });
});


//-------------------Cluster Details------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'clusterdetails',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].ni + "</td>"
                html += "<td >" + myBooks[i].nn + "</td>"
                html += "<td >" + myBooks[i].st + "</td>"
                html += "<td >" + myBooks[i].std + "</td>"
                html += "<td >" + myBooks[i].on + "</td>"




                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].ni + "</td>");
                tr.append("<td>" + myBooks[i].nn + "</td>");
                tr.append("<td>" + myBooks[i].st + "</td>");
                tr.append("<td>" + myBooks[i].std + "</td>");
                tr.append("<td>" + myBooks[i].on + "</td>");



            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table9').append(html);

        }
    });
});


//-------------------Top 10 Expensive Query------------------------
$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'exquery',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {

                html += "<tr>"
                html += "<td >" + myBooks[i].srno + "</td>"
                html += "<td >" + myBooks[i].dname + "</td>"
                html += "<td >" + myBooks[i].query + "</td>"
                html += "<td >" + myBooks[i].excount + "</td>"
                html += "<td >" + myBooks[i].ttllgrds + "</td>"
                html += "<td >" + myBooks[i].ttllgwrts + "</td>"
                html += "<td >" + myBooks[i].ttlcpusc + "</td>"
                html += "<td >" + myBooks[i].elaptsc + "</td>"
                html += "<td >" + myBooks[i].lstextm + "</td>"




                html += "</tr>";
                tr = $("<tr></tr>");
                tr.append("<td>" + myBooks[i].srno + "</td>");
                tr.append("<td>" + myBooks[i].dname + "</td>");
                tr.append("<td>" + myBooks[i].query + "</td>");
                tr.append("<td>" + myBooks[i].excount + "</td>");
                tr.append("<td>" + myBooks[i].ttllgrds + "</td>");
                tr.append("<td>" + myBooks[i].ttllgwrts + "</td>");
                tr.append("<td>" + myBooks[i].ttlcpusc + "</td>");
                tr.append("<td>" + myBooks[i].elaptsc + "</td>");
                tr.append("<td>" + myBooks[i].lstextm + "</td>");



            // $('.table').append(tr);
            }
            html = html + "</tbody>"
            $('.table55').append(html);

        }
    });
});


$(function () {
 $('#ipaddress').val()
 $('#bar-chart').show();

        $.ajax({
            url:'graphSummaryvalue',
            type:'post',
            dataType:'json',
              data: 'ipaddress='+$('#ipaddress').val(),
            success: function(datas) {

                   Highcharts.chart('bar-chart', {
                    chart: {
                        type: 'column'
                    },

                    title: {
                        text: 'Branchwise Device Graph',
                        style: {
                            fontSize: '10px'
                        }

                    },

                    xAxis: {
                        categories: "Graph",
                        labels: {
                            skew3d: true,
                            style: {
                                fontSize: '10px'
                            }
                        }
                    },

                    yAxis: {
                        allowDecimals: false,
                        min: 0,
                        title: {
                            text: 'Status',
                            skew3d: true,
                            style: {
                                fontSize: '15px'
                            }
                        }
                    },

                    tooltip: {
                        pointFormat: '<span style="color:{series.color}">\u25CF</span> {series.name}: {point.y}'
                    },

                    plotOptions: {
                        column: {
                            pointPadding: 0.2,
                            borderWidth: 1
                        }
                    },

                    series: [{
                        name: 'Total',
                        data: '9',
                        stack: 'male'

                    }

                    ]
                });
// document.getElementById('ip_address19').innerHTML="NA";
            }

        });

})