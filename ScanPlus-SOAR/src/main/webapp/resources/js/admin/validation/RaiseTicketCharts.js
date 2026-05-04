window.onload = function () {
   
    var changeIt = document.getElementById('abc');
    changeIt.style.visibility = 'hidden';
   
    $("#chartContainer").click( 
        function(evt){
            changeIt.style.visibility = 'visible';
                          
            var serviceUrl = "BarCharts";
            $.ajax(
            {
                type : 'POST',
                url : serviceUrl,
                dataType : 'json'
            }).done(function(data) {
                $('#chartloading1').hide();
        
                var raised=   data[0]['raised'];
                var resolved=   data[0]['resolved'];
                var closed=   data[0]['closed'];
                var data=[];
            
                var chart = new CanvasJS.Chart("chartContainer1", {
                    theme: "light2",
                    animationEnabled: true,
                    title: {
                        text: "Ticket Priority",
                        fontFamily: "sans-serif"
                    
                    },
                    subtitles: [{
                        text:" Raised : "+raised+"  Resolved : "+resolved+"  Close : "+closed,
                        fontSize: 14,
                        fontFamily: "sans-serif"
                    }],
                    axisY: {
                        title: "Range of Status",
                        minimum: 0,
                        maximum: 5
                    },
                    data: [{
                        
                        type: "column",
                        showInLegend: true, 
                        legendMarkerColor: "grey",
                        legendText: "High Priority Staus",
                        dataPoints: [      
                        {
                            y: parseInt(raised), 
                            label: "Raised"
                        },
                        {
                            y: parseInt(resolved),  
                            label: "Resolved"
                        },
                        {
                            y: parseInt(closed),  
                            label: "Closed"
                        }
			
                        ]
                    }]
            
                });
        
        
                function mm(e){
                    changeIt.style.visibility = 'visible';
                }
                chart.render();
            });                   
        }
        );                  
            
            
   
    var serviceUrl = "HighLowMidCharts";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'
    }).done(function(data) {
        $('#chartloading').hide();
         
        var total_priority=data[0]['total'];
        var total_high=data[0]['high'];
        var total_low=data[0]['low'];
        var total_medium=data[0]['medium'];
  
        var data=[];

        if (total_high != 0)
        {
            data.push({
                y: total_high, 
                label: "Total High", 
                color: "red", 
                x: "Total_High"
            });
        }
        
        if (total_medium != 0)
        {
            data.push({
                y: total_medium, 
                label: "Total Medium", 
                color: "green", 
                x: "Total_Medium"
            });
        }
        if (total_low != 0)
        {
            data.push({
                y: total_low, 
                label: "Total Low", 
                color: "orange", 
                x: "Total_Low"
            });
        }
            
        var chart = new CanvasJS.Chart("chartContainer", {
            theme: "light2",
            animationEnabled: true,
                
            title: {
                text: "Ticket Priority ",
                fontFamily: "sans-serif"
                    
            },
            subtitles: [{
                text: "Total Priority:"+total_priority+"  High:"+total_high+"  Medium:"+total_medium+"  Low:"+total_low,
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
            }]
            
        });
        
        
        function mm(e){
        
            //alert("click on graph");
            
            var serviceUrl = "BarCharts";
            $.ajax({
                type: 'POST',
                url: serviceUrl,
                async: false,
                dataType: 'json',
                data: "status=" + e.dataPoint.x
            }).done(function(data) {
                
                
                //alert(data);
                
                $('#chartloading1').hide();
        
                var raised=   data[0]['raised'];
                var resolved=   data[0]['resolved'];
                var closed=   data[0]['closed'];
                var Assigned=   data[0]['Assigned'];
                 var AutoClosed=   data[0]['AutoClosed'];
                  var New=   data[0]['New'];
                var data=[];
            
                var chart = new CanvasJS.Chart("chartContainer1", {
                    theme: "light2",
                    animationEnabled: true,
                    title: {
                        text: "Ticket Priority",
                        fontFamily: "sans-serif"
                    
                    },
                    subtitles: [{
                        text:" Raised : "+raised+"  Resolved : "+resolved+"  Close : "+closed + " Assigned :"+Assigned+ " AutoClosed :"+AutoClosed+ " New :"+New,   
                        fontSize: 14,
                        fontFamily: "sans-serif"
                    }],
                    axisY: {
                        title: "Range of Status",
                        minimum: 0,
                        maximum: 5
                    },
                    data: [{
                        
                        type: "column",
                        showInLegend: true, 
                        legendMarkerColor: "grey",
                        legendText: "High Priority Staus",
                        dataPoints: [      
                        {
                            y: parseInt(raised), 
                            label: "Raised"
                        },
                        {
                            y: parseInt(resolved),  
                            label: "Resolved"
                        },
                        {
                            y: parseInt(closed),  
                            label: "Closed"
                        },
                        {
                            y: parseInt(Assigned),  
                            label: "Assigned"
                        },
			{
                            y: parseInt(AutoClosed),  
                            label: "AutoClosed"
                        },
                        {
                            y: parseInt(New),  
                            label: "New"
                        }
			
                        ]
                    }]
            
                });
        
        
                function mm(e){
                    changeIt.style.visibility = 'visible';
                }
                chart.render();
                
                
                
            })
            $('#modal-AMC').modal({
                show: true
            });
        
        
        }
        chart.render();
    });
    


            
};


//$("#chartContainer").click( 
//    function(evt){
//        var activePoints = myNewChart.getSegmentsAtEvent(evt);
//        ////alert("this is click event"+activePoints);
//    }
//);  

function explodePie(e) {
    for(var i = 0; i < e.dataSeries.dataPoints.length; i++) {
        if(i !== e.dataPointIndex)
            e.dataSeries.dataPoints[i].exploded = false;
    }
}
 
function WhiteAtm()
{
    //////alert("in")
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    window.location.href = base_url + "/dashboard/AllWhitelistap.jsp";
}
      
     
$(document).ready(function()
{
    
    //////alert("datatable")
    $("#HMLTable").DataTable();
    var serviceUrl = "ticketsSummary";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'

    })
    .done(
        function(data22) {
            //  ////alert("table dataaaaa"+data22);
            $('#HMLTable').dataTable().fnDestroy();
            var a = $("#HMLTable").DataTable({
                "lengthMenu": [[10, 50, 100, 500, 1000], [25, 50, 100, 500, "Max"]],
                // "pageLength": 10,
                // "info":false,
                lengthChange : !1,
                "processing" : true,
              
                //                data: 
                //                    [
                //                        ["a","a","a","a","a"],
                //                        ["b1","b2","b3","b4","b5"],
                //                        ["c1","c2","c3","c4","c5"],
                //                        ["a","a","a","a","a"],
                //                    ],
                data:data22,
                columns: [
                {
                    title: "status"
                },
                {
                    title: "High"
                },
                {
                    title: "Medium"
                },
                {
                    title: "Low"
                },
//                {
//                    title: "Total"
//                },

                ],

                "oLanguage" : { 
                    "sSearch" : "Search:"
                },
                buttons : [ "copy","excel", "pdf", "colvis" ]
            });
        });


});  


