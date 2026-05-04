

window.onload=function(){   
    console.log("js call window load () ")
    var serviceUrl = "viewListFHDE";
    $.ajax({
        url: serviceUrl,
        type: 'post',
        dataType: 'json',
       success: function(data22){
                        ////console.log("success show user");
                       
                             $('#percent').DataTable( {
                                
                                "lengthMenu": [[10, 50, 100, 500, 1000],[25, 50, 100, 500, "Max"]],
                                // "lengthMenu": [[10],[10]],
                                 "pageLength": 10,
                                   "info":false,
                            data:data22,
                            
                            } );
                            
                    },

    })
    
    
    
    
    
    
    
    
    
//   console.log("iniside cpu util");
    var serviceUrl = "FHDEGraph";
    $.ajax(
    {
        type : 'POST',
        url : serviceUrl,
        dataType : 'json'
    
        }).done(function(data) {
           // console.log(data)
        //  $('#chartloading').hide();
          
          //console.log(data[0]['total_distinct_ip'])
          
         // console.log(data[0]['total_critical_disk'])
          
          
            var total_IpAddress =   data[0]['total_distinct_ip'];
         
            var high_util=   data[0]['total_critical_disk'];
         
             
         
         
  
         
            var normal_util=+total_IpAddress - (+high_util);
             $('#t5').text(normal_util);
             $('#t6').text(high_util);
          //  console.log(total_unconfigure)
            
            var chart = new CanvasJS.Chart("chart1", {
               
                theme: "light2",
                animationEnabled: true,
                
                 title: {
                    text: "Full Hard Drive Encryption",
                     fontFamily: "sans-serif"
                    
                },
//                subtitles: [{
//                        text: "Total Machines:"+total_IpAddress+"  Normal Machines:"+normal_util +" Critical Machines:"+high_util,
//                        fontSize: 15,
//                         verticalAlign: 'bottom',
//                        fontFamily: "sans-serif"
//                    }],
                data: [{
                        type: "doughnut",
                        indexLabelFontSize: 12,
                        radius: 100,
                        indexLabel: "{label}- {y}",
                        yValueFormatString: "###0\"\"",
                        click: mm,
                         dataPoints: [
                            { y:  normal_util, label: "Less than 80%", color:"red",fontFamily: "sans-serif",x:"Less than 80%"},
                             { y: high_util, label: "More than 80%", color:"green" ,fontFamily: "sans-serif",x:"More than 80%" }
                        ]
                    }]
            
        });
        function mm(e){
             
//      console.log( "dataPoint { x:" + e.dataPoint.x + ", y: "+ e.dataPoint.y + " }" );
        
     
            
            $('#drive_util').modal({
                show: true
            });
               
               $.ajax({
                                    url:'drive_check',
                                    dataType:'json',
                                    type:'POST',
                                    data:'status='+e.dataPoint.x,
                                    
                                   success: function(dataUp){
                                       var table=$("#driveModalTable").DataTable({
                                           'data':dataUp,
                                           'paging':true,
                                           'destroy':true,
                                           'lenghchange':false,
                                           'order':[[3,"desc"]],
                                           'buttons':[
                                               {
                                                   extend:'print',
                                                   title:'Drive Utilization Report',
                                                   filename:function(){
                                                       return 'DriveUtilizationReport';
                                                   },
                                                   exportOptions:{
                                                       columns :':visible',
                                                       search:'applied',
                                                       order:'applied'
                                                   }
                                               },
                                               {
                                                   extend:'copy',
                                                   exportOptions:{
                                                       columns:':visible',
                                                       search:'applied',
                                                       order:'applied'
                                                   }
                                               },
                                               {
                                                   extend:'excel',
                                                   title:'Drive Utilization Report',
                                                   filename:function(){
                                                       return 'DriveUtilizationReport';
                                                   },
                                                   exportOptions:{
                                                       columns:':visible',
                                                       search:'applied',
                                                       order:'applied'
                                                   }
                                               },
                                               {
                                                   extend:'pdf',
                                                   title:'Drive Utilization Report',
                                                   pageSize:'A4',
                                                   orientation:'potrait',
                                                   filename:function(){
                                                       return 'DriveUtilizationReport';
                                                   },
                                                   customize:function(doc){
                                                    doc.content.splice(0,1);
                                                    var now = new Date();
                                                    var jsDate = now.getDate()+'-'+(now.getMonth()+1)+'-'+now.getFullYear();

                                                    doc.pageMargins = [20,60,20,30];
                                                    doc.defaultStyle.fontSize = 17;
                                                    doc.styles.tableHeader.fontSize = 17;
                                                    doc['header']=(function(){
                                                       return{
                                                           columns:[
                                                               {
                                                                   image:logo,
                                                                   width:24
                                                                   
                                                               },
                                                               {
                                                                   alignment: 'left',
                                                                    italics: true,
                                                                    text: 'Velox Solutions Pvt. Ltd.',
                                                                    fontSize: 18,
                                                                    margin: [10, 0]
                                                                },
                                                                {
                                                                    alignment: 'right',
                                                                    fontSize: 14,
                                                                    text: 'Drive Utilization Report'
                                                                }
                                                           ],
                                                           margin:20
                                                       } 
                                                    });
                                                    
                                                    doc['footer']=(function(page,pages){
                                                        return{
                                                                columns: [
                                                                    {
                                                                        alignment: 'left',
                                                                        text: ['Created on: ', {text: jsDate.toString()}]
                                                                    },
                                                                    {
                                                                        alignment: 'right',
                                                                        text: ['page ', {text: page.toString()}, ' of ', {text: pages.toString()}]
                                                                    }
                                                                ],
                                                                margin: 20

                                                            }
                                                    });
                                                        var objLayout = {};
                                                        objLayout['hLineWidth'] = function (i) {
                                                            return .5;
                                                        };
                                                        objLayout['vLineWidth'] = function (i) {
                                                            return .5;
                                                        };
                                                        objLayout['hLineColor'] = function (i) {
                                                            return '#aaa';
                                                        };
                                                        objLayout['vLineColor'] = function (i) {
                                                            return '#aaa';
                                                        };
                                                        objLayout['paddingLeft'] = function (i) {
                                                            return 4;
                                                        };
                                                        objLayout['paddingRight'] = function (i) {
                                                            return 4;
                                                        };
                                                        doc.content[0].layout = objLayout;
                                                    },
                                                    exportOptions: {
                                                    columns: ':visible',
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                               }]
                                       });
                                       table.buttons().container() .appendTo( $('.col-sm-6:eq(0)', table.table().container() ) );
//                                        .appendTo('#driveModalTable .modal fade');
                                   }
                                });
            
      
        }
        chart.render();
    });

    


}