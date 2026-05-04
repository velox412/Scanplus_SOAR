window.onload = function () {
   
    var serviceUrl = "antiviruspiechart";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'
    
        }).done(function(data) {
          //  alert(data)
          $('#chartloading').hide();
            var total_IpAddress =   data[0]['total_IpAddress'];
         
            var total_updated=   data[0]['total_updated'];
         
            var total_not_updated=   data[0]['total_not_updated'];
         
         
  
         
            var total_unconfigure=+total_IpAddress - (+total_updated + +total_not_updated);
          //  alert(total_unconfigure)
            
            var chart = new CanvasJS.Chart("chartContainer", {
               
                theme: "light2",
                animationEnabled: true,
                
                 title: {
                   // text: "Anti Virus Status",
                     fontFamily: "sans-serif"
                    
                },
                subtitles: [{
                        text: "Total Machines:"+total_IpAddress+"  Notconfigured:"+total_unconfigure +" Not Updated:"+total_not_updated+"  Updated:"+total_updated,
                        fontSize: 15,
                        fontFamily: "sans-serif"
                    }],
                data: [{
                        type: "doughnut",
                        indexLabelFontSize: 12,
                        radius: 75,
                        indexLabel: "{label}- {y}",
                        yValueFormatString: "###0\"\"",
                        click: mm,
                        dataPoints: [
                            { y:  total_unconfigure, label: "Notconfigured", color:"#ffc107",fontFamily: "sans-serif",x:"unconfigured"},
                             { y: total_updated, label: "Updated", color:"green" ,fontFamily: "sans-serif",x:"updated" },
                            { y: total_not_updated, label: "Not Updated", color:"orange",fontFamily: "sans-serif",x:"notupdated"}
                           
                            
                        ]
                    }]
            
        });
        function mm(e){
             
       // alert( "antivirus "+ e.dataSeries.type+ ", dataPoint { x:" + e.dataPoint.x + ", y: "+ e.dataPoint.y + " }" );
        
      $.ajax({
                url: 'antiviruspiechartlist',
                type: 'post',
                dataType: 'json',
                data: "atm=" + e.dataPoint.x,
                success: function (data) {
                    $('#antivirusstatus').show();
                    
                    // alert(data)
                    console.log("hii...." + data);
                    var html = "";
                    //$('#event-tableee1').replaceWith(html);
                    
                 //html += "<tbody><tr><td></td><td></td><td></td><td><button class='btn btn-success pull-right' style='background-color: #001f3f; border-color: #001f3f;' id='atmavailability' name='atmavailability' onclick='atmavailabilityreport()'>Datawise Report</button></td><tr><th>IP Address</th><th>ATM ID</th><th>Branch Name</th><th>Status</th>";   
           // html = "<thead><tr><td>Sr No</td><td>Branch Name</td><td>IP Address</td><td>PC Name</td><td>AntiVirus Name</td></tr> </thead><tbody>"; 
           html = "<thead><tr><td>Sr No</td><td>Branch Name</td><td>IP Address</td><td>PC Name</td><td>AntiVirus Name</td><td>Status</td></tr> </thead><tbody>"; 
            for (var i = 0; i < data.length; i++) {
                       
                html += "<tr>";
//                html += "<td >" + data[i].pc_ip + "</td>"
                html += "<td >" + data[i].srno + "</td>";
                html += "<td >" + data[i].branch + "</td>";
                html += "<td >" + data[i].ip + "</td>";
                html += "<td >" + data[i].pc+ "</td>";
                html += "<td >" + data[i].anti+ "</td>";
                html +="<td  >" + data[i].status+ "</td>";
                html += "</tr>";
                  
            }
                    html = html + "</tbody>";
                    $('#event-tableee1').empty().append(html);
                }
            });
            
            $('#modal-antivirus').modal({
                show: true
            });
      
        }
        chart.render();
    });
    
    
//    var serviceUrl = "whiteProtec";
//    $.ajax(
//    {
//        type : 'POST',
//        url : serviceUrl,
//        dataType : 'json'
//    
//        }).done(function(data) {
//          //  alert(data)
//       
//            var total_IpAddress =   data[0]['total_IpAddress'];
//         
//            var total_learning=   data[0]['total_learning'];
//         
//            var total_protected=   data[0]['total_protected'];
//         
//         
//  
//         
//            var total_unconfigure=+total_IpAddress - (+total_learning + +total_protected);
//          //  alert(total_unconfigure)
//            
//            var chart = new CanvasJS.Chart("whiteInfo", {
//               
//                theme: "light2",
//                animationEnabled: true,
////                backgroundColor: "pink",
//                 title: {
//                    text: "Whitelisted ATMs",
//                    fontSize: 20,
////                    fontColor: 'red',
//                    
//                },
//                subtitles: [{
//                        text: "Total ATM:"+total_IpAddress+"  Notconfigured:"+total_unconfigure +" Learning:"+total_learning+"  Protected:"+total_protected,
//                        fontSize: 14
//                    }],
//                
//            
//        });
//        chart.render();
//    });


var patchUrl="getbranchhostpatch";
        
        $.ajax({
            url:patchUrl,
            type:"POST",
            dataType:"json",
            
            success:function(ipHostData){
//                alert(ipHostData);
                var table=$("#Listing").DataTable({
                            lengthChange: false,
                            data: ipHostData,
                            destroy:true,
                            "bPaginate": false,
                            "bInfo": false,
                            "search": true
                           
                });
            },
            error:function(ipHostData){
                alert("Error.!!!!!!!!");
            }
        });
            

            
}
         function explodePie(e) {
                for(var i = 0; i < e.dataSeries.dataPoints.length; i++) {
                    if(i !== e.dataPointIndex)
			e.dataSeries.dataPoints[i].exploded = false;
                }
            }
 
      function WhiteAtm()
      {
          //alert("in")
           var l = window.location;
      var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
       window.location.href = base_url + "/dashboard/AllWhitelistap.jsp";
      }
      
     