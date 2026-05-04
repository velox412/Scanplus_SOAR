function cpuGraph(){

alert("CPU")
$('#branch_name').val();
$('#device_ip').val();
console.log($('#device_ip').val())
console.log($('#branch_name').val())
    $.ajax({
        type : 'POST',
        url :  'cpugraphvalue',
        dataType:'json',
        data:'ipaddress='+$('#device_ip').val()+
             '&bname='+$('#branch_name').val(),
        success: function(jsondata_1) {

            
            //   alert(jsondata_1.packet_drop)

//
//            document.getElementById("max_cpu").innerHTML=jsondata_1.max_cpu;
//            document.getElementById("min_cpu").innerHTML=jsondata_1.min_cpu;
//            document.getElementById("avg_cpu").innerHTML=jsondata_1.avg_cpu;



//            var chart = new CanvasJS.Chart("chartContainer", {
//                title: {
//                    text: ""
//                },
//                // tool tip on mouse hover
//                toolTip: {
//                    shared: true,
//                    contentFormatter: function (e) {
//                        var content = " ";
//                        //if you want to use name of month
//
//                        for (var i = 0; i < e.entries.length; i++) {
//                            var date = new Date( e.entries[i].dataPoint.x);
//                            var day = date.getDate();
//                            var monthIndex = date.getMonth();
//                            var year = date.getFullYear();
//                            var hour = date.getHours();
//                            var minutes = date.getMinutes();
//
//                            // if you have second in formatted date add           var seconds = date.get Seconds ();
//                            // tooltip date and time add seconds var if you have
//                            content +=day+"-"+ [monthIndex+1]+"-"+year + " "+hour+":"+minutes+" " ;
//                            // tooltip  for name and value of line chart
//                            content += e.entries[i].dataSeries.name + " " + "<strong>" +  e.entries[i].dataPoint.y+" "+" </strong>";
//                            content += "<br/>";
//                        }
//                        return content;
//                    }
//                },
//                axisY: {
//                    includeZero: false,
//                    //title: "Packet Loss % & Response Time m/s"
//                    title: "CPU Utilization(%)"
//                },
//                axisX:{
//                    valueFormatString: "DD-M-YY (HH:mm)" ,
//                    labelAngle: -50,
//                    title: "Date & Time"
//                },
//                data: [
//
//                {
//                    xValueType: "dateTime",
//                    type: "line",
//                    name: "CPU Utilization",
//                    dataPoints: jsondata_1.cpu
//                }
//                ]
//            });
//            chart.render();
        }
    });
}

//$(function() {
//
//    $("#SavePngButton").click(function() {
//        alert("click on save pdf")
//        html2canvas($("#FullDivToScreenShot"), {
//            onrendered: function(canvas) {
//                //alert("onrendered emthod: ")
//                canvas.toBlob(function(blob) {
//                    //you can changename
//                    var name="PacketDrop&LatencyGraphLast24Hour%>.pdf";
//                    var imgData = canvas.toDataURL(blob);
//                    var doc = new jsPDF('p', 'mm');
//                    doc.addImage(imgData, 'PNG', 10,10,195,195);
//                    doc.save(name);
//                });
//            }
//        });
//    });
//});

//$(function() {
//
//    $("#SaveJPGButton").click(function() {
//        alert("click on save png")
//        html2canvas($("#FullDivToScreenShot"), {
//
//            onrendered: function(canvas) {
//                //alert("onrendered emthod: ")
//                canvas.toBlob(function(blob) {
//                    //you can changename
//                    saveAs(blob,"PacketDrop&LatencyGraphLast24Hour.jpeg");
//                });
//            }
//        });
//    });
//});
//
//function print_report(){
//    $("#print").hide()
//    window.print();
//    window.location.reload();
//    $("#print").show()
//}


$("#submitcpu").click(function() {
   
        cpuGraph();    
}).show();
