//Basic Info
$(function() {

//alert("pcname........"+$('#ipaddress').val())
    $.ajax({
        url: 'basicInfoHardDrive',
        type: 'post',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {
//               alert(myBooks)

            if (myBooks.length == 0)
            {

                document.getElementById('bname').innerHTML = "NA";
                document.getElementById('pcname').innerHTML = "NA";
                document.getElementById('ipaddresss').innerHTML = "NA";
                document.getElementById('hdddrive').innerHTML = "NA";
            } else
            {
                for (var i = 0; i < myBooks.length; i++) {
//                    console.log(myBooks[i].compname)
                    document.getElementById('bname').innerHTML = myBooks[i].bname;
                    document.getElementById('pcname').innerHTML = myBooks[i].pcname;
                    document.getElementById('ipaddresss').innerHTML = myBooks[i].ipaddresss;
                    document.getElementById('hdddrive').innerHTML = myBooks[i].hdddrive;
                }
            }


        }
    });
});
//Hardware Info

$(function() {
//    alert($('#ipaddress').val());

    $.ajax({
        url: 'HardwareInfoHardDrive',
        type: 'post',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {
//            alert(myBooks)
            if (myBooks.length == 0)
            {

                document.getElementById('serialno').innerHTML = "NA";
                document.getElementById('firmwareversion').innerHTML = "NA";
                document.getElementById('healthstatus').innerHTML = "NA";
                document.getElementById('temprature').innerHTML = "NA";
                document.getElementById('rotationcount').innerHTML = "NA";
                document.getElementById('poweronhours').innerHTML = "NA";
                document.getElementById('readerrorrate').innerHTML = "NA";
                document.getElementById('writeerrorrate').innerHTML = "NA";
                document.getElementById('startstopcount').innerHTML = "NA";
                document.getElementById('spinertrycount').innerHTML = "NA";
                document.getElementById('powercyclecount').innerHTML = "NA";
                document.getElementById('threshold').innerHTML = "NA";
                document.getElementById('badsector1').innerHTML = "NA";
                document.getElementById('diskfragmentation1').innerHTML = "NA";
                document.getElementById('checkdisk1').innerHTML = "NA";
            } else
            {
                for (var i = 0; i < myBooks.length; i++) {

                    document.getElementById('serialno').innerHTML = myBooks[i].serialno;
                    document.getElementById('firmwareversion').innerHTML = myBooks[i].firmwareversion;
                    document.getElementById('healthstatus').innerHTML = myBooks[i].healthstatus;
                    document.getElementById('temprature').innerHTML = myBooks[i].temprature;
                    document.getElementById('rotationcount').innerHTML = myBooks[i].rotationcount;
                    document.getElementById('poweronhours').innerHTML = myBooks[i].poweronhours;
                    document.getElementById('readerrorrate').innerHTML = myBooks[i].readerrorrate;
                    document.getElementById('writeerrorrate').innerHTML = myBooks[i].writeerrorrate;
                    document.getElementById('startstopcount').innerHTML = myBooks[i].startstopcount;
                    document.getElementById('spinertrycount').innerHTML = myBooks[i].spinertrycount;
                    document.getElementById('powercyclecount').innerHTML = myBooks[i].powercyclecount;
                    document.getElementById('threshold').innerHTML = myBooks[i].threshold;
                    document.getElementById('badsector1').innerHTML = myBooks[i].badsector;
                    document.getElementById('diskfragmentation1').innerHTML = myBooks[i].diskfragmentation;
                    document.getElementById('checkdisk1').innerHTML = myBooks[i].checkdisk;
                    // $('.table').append(tr);
                }

            }


        }
    });
});

$("#defragmentation").click(function() {
//    if(!addUserCheck())
//    {
//        event.preventDefault();
//    }else  if(addUserCheck())
//    {
    defragmentationSave();
//    }
}).show();

var defragmentationSave = function() {

    swal({
        title: "Successfully!",
        text: "successfully!",
        type: "success",
        width: 300,
        showCancelButton: !0,
        confirmButtonClass: "btn btn-success",
        cancelButtonClass: "btn btn-danger m-l-10"
    })
}

$("#badsector").click(function() {
//    if(!addUserCheck())
//    {
//        event.preventDefault();
//    }else  if(addUserCheck())
//    {
    badsectorSave();
//    }
}).show();

var badsectorSave = function() {

    swal({
        title: "Successfully!",
        text: "successfully!",
        type: "success",
        width: 300,
        showCancelButton: !0,
        confirmButtonClass: "btn btn-success",
        cancelButtonClass: "btn btn-danger m-l-10"
    })
}

$("#checkdisk").click(function() {
//    if(!addUserCheck())
//    {
//        event.preventDefault();
//    }else  if(addUserCheck())
//    {
    checkdiskSave();
//    }
}).show();

var checkdiskSave = function() {

    swal({
        title: "Successfully!",
        text: "successfully!",
        type: "success",
        width: 300,
        showCancelButton: !0,
        confirmButtonClass: "btn btn-success",
        cancelButtonClass: "btn btn-danger m-l-10"
    })
}


//$(function() {
//
////alert("pcname........"+$('#ipaddress').val())
//    $.ajax({
//        url: 'Alert',
//        type: 'post',
//        dataType: 'json',
//        data: 'ipaddress=' + $('#ipaddress').val(),
//        success: function(myBooks) {
////               alert(myBooks)
//
//            if (myBooks.length == 0)
//            {
//
//                document.getElementById('A').innerHTML = "NA";
//                document.getElementById('B').innerHTML = "NA";
//                document.getElementById('C').innerHTML = "NA";
//                document.getElementById('D').innerHTML = "NA";
//                 document.getElementById('E').innerHTML = "NA";
//                document.getElementById('F').innerHTML = "NA";
//            } else
//            {
//                for (var i = 0; i < myBooks.length; i++) {
////                    console.log(myBooks[i].compname)
//                    document.getElementById('A').innerHTML = myBooks[i].A;
//                    document.getElementById('B').innerHTML = myBooks[i].B;
//                    document.getElementById('C').innerHTML = myBooks[i].C;
//                    document.getElementById('D').innerHTML = myBooks[i].D;
//                    document.getElementById('E').innerHTML = myBooks[i].E;
//                    document.getElementById('F').innerHTML = myBooks[i].F;
//                }
//            }
//
//
//        }
//    });
//});