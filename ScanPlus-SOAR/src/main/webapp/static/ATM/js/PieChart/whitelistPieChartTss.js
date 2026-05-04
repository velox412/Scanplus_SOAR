window.onload = function () {
   
    var serviceUrl = "whitelistProtectedtss";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'
    
        }).done(function(data) {
          //  alert(data)
          $('#chartloading').hide();
            var total_IpAddress =   data[0]['total_IpAddress'];
         
            var total_learning=   data[0]['total_learning'];
         
            var total_protected=   data[0]['total_protected'];
         
         
  
         
            var total_unconfigure=+total_IpAddress - (+total_learning + +total_protected);
          //  alert(total_unconfigure)
             var data = [];
        if (total_unconfigure != 0)
        {
            data.push({y: total_unconfigure, label: "Notconfigured", color: "#ffc107", x: "unconfigured"});
        }
        if (total_protected != 0)
        {
            data.push({y: total_protected, label: "Protected", color: "green", x: "protected"});
        }
        if (total_learning != 0)
        {
            data.push({y: total_learning, label: "Learning", color: "orange", x: "learning"});
        }
            
            var chart = new CanvasJS.Chart("chartContainer", {
               
                theme: "light2",
                animationEnabled: true,
                
                 title: {
                    text: "Whitelisted Machines",
                     fontFamily: "sans-serif"
                    
                },
                subtitles: [{
                        text: "Total Machines:"+total_IpAddress+"  Notconfigured:"+total_unconfigure +" Learning:"+total_learning+"  Protected:"+total_protected,
                        fontSize: 14,
                        fontFamily: "sans-serif"
                    }],
                data: [{
                        type: "doughnut",
                        indexLabelFontSize: 12,
                        radius: 75,
                        indexLabel: "{label}- {y}",
                        yValueFormatString: "###0\"\"",
                        click: mm,
                        dataPoints:
                               data 
//                            [
//                            { y:  total_unconfigure, label: "Notconfigured", color:"#ffc107",fontFamily: "sans-serif",x:"unconfigured"},
//                             { y: total_protected, label: "Protected", color:"green" ,fontFamily: "sans-serif",x:"protected" },
//                            { y: total_learning, label: "Learning", color:"orange",fontFamily: "sans-serif",x:"learning"}
//                           
//                            
//                        ]
                    }]
            
        });
        function mm(e){
             
      //  alert( "white "+ e.dataSeries.type+ ", dataPoint { x:" + e.dataPoint.x + ", y: "+ e.dataPoint.y + " }" );
        
         var l = window.location;
      var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
       window.location.href = base_url + "/dashboard/AllWhitelistap.jsp?atm="+e.dataPoint.x;
      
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
      
     