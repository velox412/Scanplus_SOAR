setInterval(function () {

    updowndevicecharts();
}, 15000);



function updowndevicecharts() {

    var serviceUrl = "updowntsshome1";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'

            }).done(function (data) {
                
           // ("updownnnn"+data);


        var total_IpAddress = data[0]['total_usb'];

        var total_prevent = data[0]['total_prevent'];

        var total_allow = data[0]['total_allow'];
        //  var a="<span id='totals' onclick='totoalnumber();' value='"+total_IpAddress+"'></span>";


        // var total_unconfigure=+total_IpAddress - (+total_prevent + +total_allow);
var data=[];

 
if(total_prevent!=0)
{
    data.push({y: total_prevent, label: "Up", color: "green", x: "Up"});
}
if(total_allow!=0)
{
    data.push({y: total_allow, label: "Down", color: "Red", x: "Down"});
}

console.log(data);

        var chart = new CanvasJS.Chart("updowntsshome", {
            theme: "light2",
            animationEnabled: true,
            title: {
                text: "Up & Down Devices"
            },
            subtitles: [{
                    text: "Total Devices:" + total_IpAddress + " Up :" + total_prevent + " Down:" + total_allow,
                    fontSize: 14
                }],
            data: [{
                    type: "doughnut",
                    indexLabelFontSize: 12,
                    radius: 75,
                    indexLabel: "{label}- {y}",
                    yValueFormatString: "###0\"\"",
                    click: onclick,
                    dataPoints:
//                        {y: total_prevent, label: "Up", color: "green", x: "Up"},
//                        {y: total_allow, label: "Down", color: "Red", x: "Down"},
                   data
                }]

        });
        chart.render();
        function onclick(e) {



            $.ajax({
                url: 'updowntsshomelist',
                type: 'post',
                dataType: 'json',
                data: "atm=" + e.dataPoint.x,
                success: function (data) {
                    
                    $('#availability').show();
                    $('#usb').hide();
                    $('#whitelist').hide();
                     (data)
                    console.log("hii...." + data);
                    var html = "";
                    //$('#event-tableee1').replaceWith(html);
                    
                 html += "<tbody><tr><td></td><td></td><td></td><td><button class='btn btn-success pull-right' style='background-color: #001f3f; border-color: #001f3f;' id='atmavailability' name='atmavailability' onclick='atmavailabilityreport()'>Datawise Report</button></td><tr><th>IP Address</th><th>ATM ID</th><th>Branch Name</th><th>Status</th>";   
          // html += "<tbody><thead><tr>IP Address</tr><tr>ATM ID</tr><tr>Branch Name</tr><tr>Status</tr> </thead>"; 
            for (var i = 0; i < data.length; i++) {
                       
                html += "<tr>";
//                html += "<td >" + data[i].pc_ip + "</td>"
                html += "<td >" + data[i].ip + "</td>";
                html += "<td >" + data[i].atmid + "</td>";
                html += "<td >" + data[i].branch + "</td>";
                html += "<td >" + data[i].status+ "</td>";
                html += "</tr>";
                  
            }
                    html = html + "</tbody>";
                    $('#event-tableee1').empty().append(html);
                }
            });
            
            $('#modal-usb').modal({
                show: true
            });




//           var l = window.location;
//      var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//       window.location.href = base_url + "/ATM/parameter/UpDownListPiechart.jsp?atm="+e.dataPoint.x;
//      $('#modal-submit').modal({
//                        show: true
//                    });
        }
    });
}









$(function () {

    var serviceUrl = "biometricsttssss";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json'

            }).done(function (data) {
                
             //   ("updowntsshomee"+data[0]['total_usb']);
           //     ("updowntsshomee"+data[0]['total_prevent']);
           //     ("updowntsshomee"+data[0]['total_allow']);


        var total_IpAddress = data[0]['total_usb'];

        var total_prevent = data[0]['total_prevent'];

        var total_allow = data[0]['total_allow'];
        //  var a="<span id='totals' onclick='totoalnumber();' value='"+total_IpAddress+"'></span>";


var data=[];
if(total_prevent!=0)
{
    data.push({y: total_prevent, label: "Up", color: "green", x: "Up"});
}
if(total_allow!=0)
{
    data.push({y: total_allow, label: "Down", color: "Red", x: "Down"});
}


        // var total_unconfigure=+total_IpAddress - (+total_prevent + +total_allow);


        var chart = new CanvasJS.Chart("bioMatrixDevice", {
            theme: "light2",
            animationEnabled: true,
            title: {
                text: "Bio Metric Devices"
            },
            subtitles: [{
                    text: "Total Devices:" + total_IpAddress + " Up :" + total_prevent + " Down:" + total_allow,
                    fontSize: 14
                }],
            data: [{
                    type: "pie",
                    indexLabelFontSize: 12,
                    radius: 75,
                    indexLabel: "{label}- {y}",
                    yValueFormatString: "###0\"\"",
                    click: onclick,
                    dataPoints: data
//                            [
//                        {y: total_prevent, label: "Up", color: "green", x: "Up"},
//                        {y: total_allow, label: "Down", color: "Red", x: "Down"},
//                    ]
                }]

        });
        chart.render();
        function onclick(e) {




            $.ajax({
                url: 'updowntsshomelist',
                type: 'post',
                dataType: 'json',
                data: "atm=" + e.dataPoint.x,
                success: function (data) {
                    $('#availability').show();
                    $('#usb').hide();
                    $('#whitelist').hide();
                    // (data)
                    console.log("hii...." + data);
                    var html = "";
                    //$('#event-tableee1').replaceWith(html);
                    
                 html += "<tbody><tr><td></td><td></td><td></td><td><button class='btn btn-success pull-right' style='background-color: #001f3f; border-color: #001f3f;' id='atmavailability' name='atmavailability' onclick='atmavailabilityreport()'>Datawise Report</button></td><tr><th>IP Address</th><th>ATM ID</th><th>Branch Name</th><th>Status</th>";   
          // html += "<tbody><thead><tr>IP Address</tr><tr>ATM ID</tr><tr>Branch Name</tr><tr>Status</tr> </thead>"; 
            for (var i = 0; i < data.length; i++) {
                       
                html += "<tr>";
//                html += "<td >" + data[i].pc_ip + "</td>"
                html += "<td >" + data[i].ip + "</td>";
                html += "<td >" + data[i].atmid + "</td>";
                html += "<td >" + data[i].branch + "</td>";
                html += "<td >" + data[i].status+ "</td>";
                html += "</tr>";
                  
            }
                    html = html + "</tbody>";
                    $('#event-tableee1').empty().append(html);
                }
            });
            
            $('#modal-usb').modal({
                show: true
            });




//           var l = window.location;
//      var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//       window.location.href = base_url + "/ATM/parameter/UpDownListPiechart.jsp?atm="+e.dataPoint.x;
//      $('#modal-submit').modal({
//                        show: true
//                    });
        }
    });
});


function atmavailabilityreport() {
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    window.location.href = base_url + "/ATM/parameter/AtmRecentAvailabilityReport.jsp";
}





function explodePie(e) {
    for (var i = 0; i < e.dataSeries.dataPoints.length; i++) {
        if (i !== e.dataPointIndex)
            e.dataSeries.dataPoints[i].exploded = false;
    }
}

   