window.onload = function() {
    listing();
};

function startFun() {
//    $("#spinner1").show();
    var ipaddress = document.getElementById('ip_address').innerHTML;
//    alert( $('#ipaddress').val())
    if (ipaddress === "NA") {

    } else {

    }
    $.ajax({
        url: 'performanceDiscover',
        type: 'post',
        data: 'ip=' + $('#ipaddress').val(),
        success: function(data1) {
            $("#spinner1").hide();
//            if (data1 === "success") {
//                swal({
//                    title: "Started Successfully",
//                    type: "success",
//                    width: 300,
//                    showCancelButton: !0,
//                    confirmButtonClass: "btn btn-success",
//                    cancelButtonClass: "btn btn-danger m-l-10"
//                })
//            }else{
//                swal({
//                    title: "Client is not communicating!",
//                    type: "warning",
//                    width: 300,
//                    showCancelButton: !0,
//                    confirmButtonClass: "btn btn-success",
//                    cancelButtonClass: "btn btn-danger m-l-10"
//                })
//            }

        }

    })
    setInterval(function() {
        listing();
    }, 3000);
}

function stopFun() {
//    $("#spinner4").show();
    var ipaddress = document.getElementById('ipaddress').innerHTML;
//    alert( $('#ipaddress').val())
    $.ajax({
        url: 'performanceDiscoverStop',
        type: 'post',
        data: 'ip=' + $('#ipaddress').val(),
        success: function(data1) {
             $("#spinner4").hide();
//             if(data1==="success"){
//                 swal({
//                    title: "Stoped Successfully",
//                    type: "success",
//                    width: 300,
//                    showCancelButton: !0,
//                    confirmButtonClass: "btn btn-success",
//                    cancelButtonClass: "btn btn-danger m-l-10"
//                })
//             }else{
//                 swal({
//                    title: "Client is not communicating!",
//                    type: "warning",
//                    width: 300,
//                    showCancelButton: !0,
//                    confirmButtonClass: "btn btn-success",
//                    cancelButtonClass: "btn btn-danger m-l-10"
//                })
//             }
              
             
        }

    })
}

function listing() {

    $.ajax({
        url: 'performance_monitoring_info',
        type: 'post',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {
            //alert("myBooks"+myBooks)

            if (myBooks.length == 0)
            {

                document.getElementById('ip_address').innerHTML = "NA";
                document.getElementById('device_name').innerHTML = "NA";
                document.getElementById('Sampling_Time').innerHTML = "NA";
                document.getElementById('CPU_time').innerHTML = "NA";
                document.getElementById('CPU_Privileged').innerHTML = "NA";
                document.getElementById('CPU_Interrupt').innerHTML = "NA";
                document.getElementById('CPU_deferred').innerHTML = "NA";
                document.getElementById('Mem_Avaialable').innerHTML = "NA";
                document.getElementById('Mem_commited').innerHTML = "NA";
                document.getElementById('Mem_commitLimit').innerHTML = "NA";
                document.getElementById('Mem_commitedPerc').innerHTML = "NA";
                document.getElementById('Mem_Pool_Paged').innerHTML = "NA";
                document.getElementById('Mem_PoolNonPaged').innerHTML = "NA";
                document.getElementById('Mem_cache').innerHTML = "NA";
                document.getElementById('PageFile').innerHTML = "NA";
                document.getElementById('ProcessorQueue').innerHTML = "NA";
                document.getElementById('DiskQueueLengh').innerHTML = "NA";
                document.getElementById('Disk_Read_KB').innerHTML = "NA";
                document.getElementById('Disk_Write_KB').innerHTML = "NA";
                document.getElementById('Disk_Read_ms').innerHTML = "NA";
                document.getElementById('Disk_Write_ms').innerHTML = "NA";
                document.getElementById('Disk_time').innerHTML = "NA";
                document.getElementById('Handle_Count').innerHTML = "NA";
                document.getElementById('Thread_Count').innerHTML = "NA";
                document.getElementById('Content_Switches').innerHTML = "NA";
                document.getElementById('System_Calls').innerHTML = "NA";
                document.getElementById('NumProcesses').innerHTML = "NA";
                document.getElementById('NetTrafficSent').innerHTML = "NA";
                document.getElementById('NetTrafficRecv').innerHTML = "NA";

            } else
            {
                for (var i = 0; i < myBooks.length; i++) {
                    console.log(myBooks[i].compname)

                    document.getElementById('ip_address').innerHTML = myBooks[i].ip_address;
                    document.getElementById('device_name').innerHTML = myBooks[i].device_name;
                    document.getElementById('Sampling_Time').innerHTML = myBooks[i].Sampling_Time;
                    document.getElementById('CPU_time').innerHTML = myBooks[i].CPU_time;
                    document.getElementById('CPU_Privileged').innerHTML = myBooks[i].CPU_Privileged;
                    document.getElementById('CPU_Interrupt').innerHTML = myBooks[i].CPU_Interrupt;
                    document.getElementById('CPU_deferred').innerHTML = myBooks[i].CPU_deferred;
                    document.getElementById('Mem_Avaialable').innerHTML = myBooks[i].Mem_Avaialable;
                    document.getElementById('Mem_commited').innerHTML = myBooks[i].Mem_commited;
                    document.getElementById('Mem_commitLimit').innerHTML = myBooks[i].Mem_commitLimit;
                    document.getElementById('Mem_commitedPerc').innerHTML = myBooks[i].Mem_commitedPerc;
                    document.getElementById('Mem_Pool_Paged').innerHTML = myBooks[i].Mem_Pool_Paged;
                    document.getElementById('Mem_PoolNonPaged').innerHTML = myBooks[i].Mem_PoolNonPaged;
                    document.getElementById('Mem_cache').innerHTML = myBooks[i].Mem_cache;
                    document.getElementById('PageFile').innerHTML = myBooks[i].PageFile;
                    document.getElementById('ProcessorQueue').innerHTML = myBooks[i].ProcessorQueue;
                    document.getElementById('DiskQueueLengh').innerHTML = myBooks[i].DiskQueueLengh;
                    document.getElementById('Disk_Read_KB').innerHTML = myBooks[i].Disk_Read_KB;
                    document.getElementById('Disk_Write_KB').innerHTML = myBooks[i].Disk_Write_KB;
                    document.getElementById('Disk_Read_ms').innerHTML = myBooks[i].Disk_Read_ms;
                    document.getElementById('Disk_Write_ms').innerHTML = myBooks[i].Disk_Write_ms;
                    document.getElementById('Disk_time').innerHTML = myBooks[i].Disk_time;
                    document.getElementById('Handle_Count').innerHTML = myBooks[i].Handle_Count;
                    document.getElementById('Thread_Count').innerHTML = myBooks[i].Thread_Count;
                    document.getElementById('Content_Switches').innerHTML = myBooks[i].Content_Switches;
                    document.getElementById('System_Calls').innerHTML = myBooks[i].System_Calls;
                    document.getElementById('NumProcesses').innerHTML = myBooks[i].NumProcesses;
                    document.getElementById('NetTrafficSent').innerHTML = myBooks[i].NetTrafficSent;
                    document.getElementById('NetTrafficRecv').innerHTML = myBooks[i].NetTrafficRecv;

                    document.getElementById('lastModifiedSystem').innerHTML = myBooks[i].Sampling_Time;
                    document.getElementById('lastModifiedDisk').innerHTML = myBooks[i].Sampling_Time;
                    document.getElementById('lastModifiedOthers').innerHTML = myBooks[i].Sampling_Time;


                }
            }


        }
    });



}
