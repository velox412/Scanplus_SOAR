//Basic Info
function hddbasicInfo() {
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
                document.getElementById('serialno').innerHTML = "NA";
                document.getElementById('firmwareversion').innerHTML = "NA";
                document.getElementById('healthstatus').innerHTML = "NA";
            } else
            {
                for (var i = 0; i < myBooks.length; i++) {
//                    console.log(myBooks[i].compname)
                    document.getElementById('bname').innerHTML = myBooks[i].bname;
                    document.getElementById('pcname').innerHTML = myBooks[i].pcname;
                    document.getElementById('ipaddresss').innerHTML = myBooks[i].ipaddresss;
                    document.getElementById('hdddrive').innerHTML = myBooks[i].hdddrive;
                    document.getElementById('serialno').innerHTML = myBooks[i].serialno;
                    document.getElementById('firmwareversion').innerHTML = myBooks[i].firmwareversion;
                    document.getElementById('healthstatus').innerHTML = myBooks[i].healthstatus;
                }
            }


        }
    });
}
//Hardware Info

//$(function() {
    //alert($('#ipaddress').val());
//
//    $.ajax({
//        url: 'HardwareInfoHardDrive',
//        type: 'post',
//        dataType: 'json',
//        data: 'ipaddress=' + $('#ipaddress').val(),
//        success: function(myBooks) {
            //alert(myBooks)
//            if (myBooks.length == 0)
//            {
//
////                document.getElementById('serialno').innerHTML = "NA";
////                document.getElementById('firmwareversion').innerHTML = "NA";
////                document.getElementById('healthstatus').innerHTML = "NA";
//                document.getElementById('temprature').innerHTML = "NA";
//                document.getElementById('rotationcount').innerHTML = "NA";
//                document.getElementById('poweronhours').innerHTML = "NA";
//                document.getElementById('readerrorrate').innerHTML = "NA";
//                document.getElementById('writeerrorrate').innerHTML = "NA";
//                document.getElementById('startstopcount').innerHTML = "NA";
//                document.getElementById('spinertrycount').innerHTML = "NA";
//                document.getElementById('powercyclecount').innerHTML = "NA";
//                document.getElementById('threshold').innerHTML = "NA";
//                document.getElementById('badsector1').innerHTML = "NA";
//                document.getElementById('diskfragmentation1').innerHTML = "NA";
//                document.getElementById('checkdisk1').innerHTML = "NA";
//            } else
//            {
//                for (var i = 0; i < myBooks.length; i++) {
//
////                    document.getElementById('serialno').innerHTML = myBooks[i].serialno;
////                    document.getElementById('firmwareversion').innerHTML = myBooks[i].firmwareversion;
////                    document.getElementById('healthstatus').innerHTML = myBooks[i].healthstatus;
//                    document.getElementById('temprature').innerHTML = myBooks[i].temprature;
//                    document.getElementById('rotationcount').innerHTML = myBooks[i].rotationcount;
//                    document.getElementById('poweronhours').innerHTML = myBooks[i].poweronhours;
//                    document.getElementById('readerrorrate').innerHTML = myBooks[i].readerrorrate;
//                    document.getElementById('writeerrorrate').innerHTML = myBooks[i].writeerrorrate;
//                    document.getElementById('startstopcount').innerHTML = myBooks[i].startstopcount;
//                    document.getElementById('spinertrycount').innerHTML = myBooks[i].spinertrycount;
//                    document.getElementById('powercyclecount').innerHTML = myBooks[i].powercyclecount;
//                    document.getElementById('threshold').innerHTML = myBooks[i].threshold;
//                    document.getElementById('badsector1').innerHTML = myBooks[i].badsector;
//                    document.getElementById('diskfragmentation1').innerHTML = myBooks[i].diskfragmentation;
//                    document.getElementById('checkdisk1').innerHTML = myBooks[i].checkdisk;
//                    // $('.table').append(tr);
//                }
//
//            }
//
//
//        }
//    });
//});
window.onload=function(){
//    alert("badsector")
    badSectorHardDrive();
}

function badSectorHardDrive() {

//    $("#dataTable1").DataTable().destroy();
    var serviceUrl = "BadSectorHardDrive";
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'JSON',
                data: 'ipaddress=' + $('#ipaddress').val()
            })
            .done(
                    function(data) {
//            alert(data )
                        console.log("group" + data);
                                           //alert(data);
                        $("#dataTable1").DataTable({
                            lengthChange: !1,
                            "processing": true,
                            // "dom": 'rt',
                            "pageLength": 10,
                             "searching": false,
                            data: data,
                            columns: [
                                {
                                    title: "Drive"
                                },
                                {
                                    title: "Bad Sector"
                                },
                            ],
                            "oLanguage": {// the caption next to the search box
                                "sSearch": "Search:"
                            },
                            buttons: ["copy", "excel", "pdf", "colvis"]
                        });


                    });
    $('#dataTable1').dataTable().fnDestroy();
//                     $('#dataTable1').append

}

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
//alert("pcname........"+$('#ipaddress').val())
//    $.ajax({
//        url: 'Alert',
//        type: 'post',
//        dataType: 'json',
//        data: 'ipaddress=' + $('#ipaddress').val(),
//        success: function(myBooks) {
               //alert(myBooks)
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

$('#discoverci').click(function() {
     //alert($('#ipaddress').val());

    $("#spinner2").show();
    $.ajax({
        url: 'discoveruserHHD',
        type: 'post',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(data) {
            $("#spinner2").hide();
            //alert(data)
            if (data == 'Success')
            {
                //alert("Successfully Discover::Bad Sector")
                badSectorHardDrive();
                swal({
                    title: "Discover!",
                    text: "Discovered Successfully!",
                    type: "success",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                })
            }
            else {
                //alert("Client is not communicating..Bad Sector")
                swal({
                    title: "Discover!",
                    text: "Client is not communicating!",
                    type: "warning",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                })
            }

        }
    });

});


function hddsmartdata() {
//    $(".table2").empty();
    //alert("hii..");
    $.ajax({
        url: 'hddsmartdata11',
        type: 'post',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {
//               //alert(myBooks)

            if (myBooks.length == 0)
            {

//                10row
                document.getElementById('READ_ERROR_CURRENT').innerHTML = "NA";
                document.getElementById('READ_ERROR_WORST').innerHTML = "NA";
                document.getElementById('READ_ERROR_THRESHOLD').innerHTML = "NA";
                document.getElementById('READ_ERROR_DATA').innerHTML = "NA";
                document.getElementById('SPINUP_CURRENT').innerHTML = "NA";
                document.getElementById('SPINUP_WORST').innerHTML = "NA";
                document.getElementById('SPINUP_THRESHOLD').innerHTML = "NA";
                document.getElementById('SPINUP_DATA').innerHTML = "NA";
                document.getElementById('START_STOP_CURRENT').innerHTML = "NA";
                document.getElementById('START_STOP_WORST').innerHTML = "NA";

                //                20row


                document.getElementById('START_STOP_THRESHOLD').innerHTML = "NA";
                document.getElementById('START_STOP_DATA').innerHTML = "NA";
                document.getElementById('RELOCATE_SECTOR_CURRENT').innerHTML = "NA";
                document.getElementById('RELOCATE_SECTOR_WORST').innerHTML = "NA";
                document.getElementById('RELOCATE_SECTOR_THRESHOLD').innerHTML = "NA";
                document.getElementById('RELOCATE_SECTOR_DATA').innerHTML = "NA";
                document.getElementById('SEEK_ERROR_CURRENT').innerHTML = "NA";
                document.getElementById('SEEK_ERROR_WORST').innerHTML = "NA";
                document.getElementById('SEEK_ERROR_THRESHOLD').innerHTML = "NA";
                document.getElementById('SEEK_ERROR_DATA').innerHTML = "NA";

                //                30row


                document.getElementById('POWER_ON_CURRENT').innerHTML = "NA";
                document.getElementById('POWER_ON_WORST').innerHTML = "NA";
                document.getElementById('POWER_ON_THRESHOLD').innerHTML = "NA";
                document.getElementById('POWER_ON_DATA').innerHTML = "NA";
                document.getElementById('SPINUP_RETRY_CURRENT').innerHTML = "NA";
                document.getElementById('SPINUP_RETRY_WORST').innerHTML = "NA";
                document.getElementById('SPINUP_RETRY_THRESHOLD').innerHTML = "NA";
                document.getElementById('SPINUP_RETRY_DATA').innerHTML = "NA";
                document.getElementById('POWER_CYCLE_CURRENT').innerHTML = "NA";
                document.getElementById('POWER_CYCLE_WORST').innerHTML = "NA";

                //                40row




                document.getElementById('POWER_CYCLE_THRESHOLD').innerHTML = "NA";
                document.getElementById('POWER_CYCLE_DATA').innerHTML = "NA";
                document.getElementById('END_TO_END_CURRENT').innerHTML = "NA";
                document.getElementById('END_TO_END_WORST').innerHTML = "NA";
                document.getElementById('END_TO_END_THRESHOLD').innerHTML = "NA";
                document.getElementById('END_TO_END_DATA').innerHTML = "NA";
                document.getElementById('UNCORRECT_ERROR_CURRENT').innerHTML = "NA";
                document.getElementById('UNCORRECT_ERROR_WORST').innerHTML = "NA";
                document.getElementById('UNCORRECT_ERROR_THRESHOLD').innerHTML = "NA";
                document.getElementById('UNCORRECT_ERROR_DATA').innerHTML = "NA";

                //                50row





                document.getElementById('COMMAND_TIMEOUT_CURRENT').innerHTML = "NA";
                document.getElementById('COMMAND_TIMEOUT_WORST').innerHTML = "NA";
                document.getElementById('COMMAND_TIMEOUT_THRESHOLD').innerHTML = "NA";
                document.getElementById('COMMAND_TIMEOUT_DATA').innerHTML = "NA";
                document.getElementById('FLY_WRITE_CURRENT').innerHTML = "NA";
                document.getElementById('FLY_WRITE_WORST').innerHTML = "NA";
                document.getElementById('FLY_WRITE_THRESHOLD').innerHTML = "NA";
                document.getElementById('FLY_WRITE_DATA').innerHTML = "NA";
                document.getElementById('AIRFLOW_CURRENT').innerHTML = "NA";
                document.getElementById('AIRFLOW_WORST').innerHTML = "NA";

                //                60row


                document.getElementById('AIRFLOW_THRESHOLD').innerHTML = "NA";
                document.getElementById('AIRFLOW_DATA').innerHTML = "NA";
                document.getElementById('HDD_TEMP_CURRENT').innerHTML = "NA";
                document.getElementById('HDD_TEMP_WORST').innerHTML = "NA";
                document.getElementById('HDD_TEMP_THRESHOLD').innerHTML = "NA";
                document.getElementById('HDD_TEMP_DATA').innerHTML = "NA";
                document.getElementById('ECC_CURRENT').innerHTML = "NA";
                document.getElementById('ECC_WORST').innerHTML = "NA";
                document.getElementById('ECC_THRESHOLD').innerHTML = "NA";
                document.getElementById('ECC_DATA').innerHTML = "NA";

                //                70row


                document.getElementById('PENDING_CURRENT').innerHTML = "NA";
                document.getElementById('PENDING_WORST').innerHTML = "NA";
                document.getElementById('PENDING_THRESHOLD').innerHTML = "NA";
                document.getElementById('PENDING_DATA').innerHTML = "NA";
                document.getElementById('OFFLINE_CURRENT').innerHTML = "NA";
                document.getElementById('OFFLINE_WORST').innerHTML = "NA";
                document.getElementById('OFFLINE_THRESHOLD').innerHTML = "NA";
                document.getElementById('OFFLINE_DATA').innerHTML = "NA";
                document.getElementById('CRC_CURRENT').innerHTML = "NA";
                document.getElementById('CRC_WORST').innerHTML = "NA";

                //                72row
                document.getElementById('CRC_THRESHOLD').innerHTML = "NA";
                document.getElementById('CRC_DATA').innerHTML = "NA";

            } else
            {
                for (var i = 0; i < myBooks.length; i++) {
//                    console.log(myBooks[i].compname)
                    //row10


                    document.getElementById('READ_ERROR_CURRENT').innerHTML = myBooks[i].READ_ERROR_CURRENT;
                    document.getElementById('READ_ERROR_WORST').innerHTML = myBooks[i].READ_ERROR_WORST;
                    document.getElementById('READ_ERROR_THRESHOLD').innerHTML = myBooks[i].READ_ERROR_THRESHOLD;
                    document.getElementById('READ_ERROR_DATA').innerHTML = myBooks[i].READ_ERROR_DATA;
                    document.getElementById('SPINUP_CURRENT').innerHTML = myBooks[i].SPINUP_CURRENT;
                    document.getElementById('SPINUP_WORST').innerHTML = myBooks[i].SPINUP_WORST;
                    document.getElementById('SPINUP_THRESHOLD').innerHTML = myBooks[i].SPINUP_THRESHOLD;
                    document.getElementById('SPINUP_DATA').innerHTML = myBooks[i].SPINUP_DATA;
                    document.getElementById('START_STOP_CURRENT').innerHTML = myBooks[i].START_STOP_CURRENT;
                    document.getElementById('START_STOP_WORST').innerHTML = myBooks[i].START_STOP_WORST;
                    //row20


                    document.getElementById('START_STOP_THRESHOLD').innerHTML = myBooks[i].START_STOP_THRESHOLD;
                    document.getElementById('START_STOP_DATA').innerHTML = myBooks[i].START_STOP_DATA;
                    document.getElementById('RELOCATE_SECTOR_CURRENT').innerHTML = myBooks[i].RELOCATE_SECTOR_CURRENT;
                    document.getElementById('RELOCATE_SECTOR_WORST').innerHTML = myBooks[i].RELOCATE_SECTOR_WORST;
                    document.getElementById('RELOCATE_SECTOR_THRESHOLD').innerHTML = myBooks[i].RELOCATE_SECTOR_THRESHOLD;
                    document.getElementById('RELOCATE_SECTOR_DATA').innerHTML = myBooks[i].RELOCATE_SECTOR_DATA;
                    document.getElementById('SEEK_ERROR_CURRENT').innerHTML = myBooks[i].SEEK_ERROR_CURRENT;
                    document.getElementById('SEEK_ERROR_WORST').innerHTML = myBooks[i].SEEK_ERROR_WORST;
                    document.getElementById('SEEK_ERROR_THRESHOLD').innerHTML = myBooks[i].SEEK_ERROR_THRESHOLD;
                    document.getElementById('SEEK_ERROR_DATA').innerHTML = myBooks[i].SEEK_ERROR_DATA;
                    //row30



                    document.getElementById('POWER_ON_CURRENT').innerHTML = myBooks[i].POWER_ON_CURRENT;
                    document.getElementById('POWER_ON_WORST').innerHTML = myBooks[i].POWER_ON_WORST;
                    document.getElementById('POWER_ON_THRESHOLD').innerHTML = myBooks[i].POWER_ON_THRESHOLD;
                    document.getElementById('POWER_ON_DATA').innerHTML = myBooks[i].POWER_ON_DATA;
                    document.getElementById('SPINUP_RETRY_CURRENT').innerHTML = myBooks[i].SPINUP_RETRY_CURRENT;
                    document.getElementById('SPINUP_RETRY_WORST').innerHTML = myBooks[i].SPINUP_RETRY_WORST;
                    document.getElementById('SPINUP_RETRY_THRESHOLD').innerHTML = myBooks[i].SPINUP_RETRY_THRESHOLD;
                    document.getElementById('SPINUP_RETRY_DATA').innerHTML = myBooks[i].SPINUP_RETRY_DATA;
                    document.getElementById('POWER_CYCLE_CURRENT').innerHTML = myBooks[i].POWER_CYCLE_CURRENT;
                    document.getElementById('POWER_CYCLE_WORST').innerHTML = myBooks[i].POWER_CYCLE_WORST;
                    //row40


                    document.getElementById('POWER_CYCLE_THRESHOLD').innerHTML = myBooks[i].POWER_CYCLE_THRESHOLD;
                    document.getElementById('POWER_CYCLE_DATA').innerHTML = myBooks[i].POWER_CYCLE_DATA;
                    document.getElementById('END_TO_END_CURRENT').innerHTML = myBooks[i].END_TO_END_CURRENT;
                    document.getElementById('END_TO_END_WORST').innerHTML = myBooks[i].END_TO_END_WORST;
                    document.getElementById('END_TO_END_THRESHOLD').innerHTML = myBooks[i].END_TO_END_THRESHOLD;
                    document.getElementById('END_TO_END_DATA').innerHTML = myBooks[i].END_TO_END_DATA;
                    document.getElementById('UNCORRECT_ERROR_CURRENT').innerHTML = myBooks[i].UNCORRECT_ERROR_CURRENT;
                    document.getElementById('UNCORRECT_ERROR_WORST').innerHTML = myBooks[i].UNCORRECT_ERROR_WORST;
                    document.getElementById('UNCORRECT_ERROR_THRESHOLD').innerHTML = myBooks[i].UNCORRECT_ERROR_THRESHOLD;
                    document.getElementById('UNCORRECT_ERROR_DATA').innerHTML = myBooks[i].UNCORRECT_ERROR_DATA;
                    //row50


                    document.getElementById('COMMAND_TIMEOUT_CURRENT').innerHTML = myBooks[i].COMMAND_TIMEOUT_CURRENT;
                    document.getElementById('COMMAND_TIMEOUT_WORST').innerHTML = myBooks[i].COMMAND_TIMEOUT_WORST;
                    document.getElementById('COMMAND_TIMEOUT_THRESHOLD').innerHTML = myBooks[i].COMMAND_TIMEOUT_THRESHOLD;
                    document.getElementById('COMMAND_TIMEOUT_DATA').innerHTML = myBooks[i].COMMAND_TIMEOUT_DATA;
//                    document.getElementById('FLY_WRITE_CURRENT').innerHTML = myBooks[i].FLY_WRITE_CURRENT;
//                    document.getElementById('FLY_WRITE_WORST').innerHTML = myBooks[i].FLY_WRITE_WORST;
//                    document.getElementById('FLY_WRITE_THRESHOLD').innerHTML = myBooks[i].FLY_WRITE_THRESHOLD;
//                    document.getElementById('FLY_WRITE_DATA').innerHTML = myBooks[i].FLY_WRITE_DATA;
                    document.getElementById('AIRFLOW_CURRENT').innerHTML = myBooks[i].AIRFLOW_CURRENT;
                    document.getElementById('AIRFLOW_WORST').innerHTML = myBooks[i].AIRFLOW_WORST;
                    //row60


                    document.getElementById('AIRFLOW_THRESHOLD').innerHTML = myBooks[i].AIRFLOW_THRESHOLD;
                    document.getElementById('AIRFLOW_DATA').innerHTML = myBooks[i].AIRFLOW_DATA;
//                    document.getElementById('HDD_TEMP_CURRENT').innerHTML = myBooks[i].HDD_TEMP_CURRENT;
//                    document.getElementById('HDD_TEMP_WORST').innerHTML = myBooks[i].HDD_TEMP_WORST;
//                    document.getElementById('HDD_TEMP_THRESHOLD').innerHTML = myBooks[i].HDD_TEMP_THRESHOLD;
//                    document.getElementById('HDD_TEMP_DATA').innerHTML = myBooks[i].HDD_TEMP_DATA;
//                    document.getElementById('ECC_CURRENT').innerHTML = myBooks[i].ECC_CURRENT;
//                    document.getElementById('ECC_WORST').innerHTML = myBooks[i].ECC_WORST;
//                    document.getElementById('ECC_THRESHOLD').innerHTML = myBooks[i].ECC_THRESHOLD;
//                    document.getElementById('ECC_DATA').innerHTML = myBooks[i].ECC_DATA;
                    //row70



                    document.getElementById('PENDING_CURRENT').innerHTML = myBooks[i].PENDING_CURRENT;
                    document.getElementById('PENDING_WORST').innerHTML = myBooks[i].PENDING_WORST;
                    document.getElementById('PENDING_THRESHOLD').innerHTML = myBooks[i].PENDING_THRESHOLD;
                    document.getElementById('PENDING_DATA').innerHTML = myBooks[i].PENDING_DATA;
                    document.getElementById('OFFLINE_CURRENT').innerHTML = myBooks[i].OFFLINE_CURRENT;
                    document.getElementById('OFFLINE_WORST').innerHTML = myBooks[i].OFFLINE_WORST;
                    document.getElementById('OFFLINE_THRESHOLD').innerHTML = myBooks[i].OFFLINE_THRESHOLD;
                    document.getElementById('OFFLINE_DATA').innerHTML = myBooks[i].OFFLINE_DATA;
                    document.getElementById('CRC_CURRENT').innerHTML = myBooks[i].CRC_CURRENT;
                    document.getElementById('CRC_WORST').innerHTML = myBooks[i].CRC_WORST;

                    //row2


                    document.getElementById('CRC_THRESHOLD').innerHTML = myBooks[i].CRC_THRESHOLD;
                    document.getElementById('CRC_DATA').innerHTML = myBooks[i].CRC_DATA;




                }
            }


        }
    });
}
//Hardware Info

$(function() {
//    //alert($('#ipaddress').val());

    $.ajax({
        url: 'HardwareInfoHardDrive',
        type: 'post',
        dataType: 'json',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {
//            //alert(myBooks)
            if (myBooks.length == 0)
            {

//                document.getElementById('serialno').innerHTML = "NA";
//                document.getElementById('firmwareversion').innerHTML = "NA";
//                document.getElementById('healthstatus').innerHTML = "NA";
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

//                    document.getElementById('serialno').innerHTML = myBooks[i].serialno;
//                    document.getElementById('firmwareversion').innerHTML = myBooks[i].firmwareversion;
//                    document.getElementById('healthstatus').innerHTML = myBooks[i].healthstatus;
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


$('#discoverci2').click(function() {
//    $("#tbodyid").empty();
    $("#spinner3").show();
    $.ajax({
        url: 'discoversmartdata',
        type: 'post',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(data) {
            $("#spinner3").hide();
//            //alert(data)
            if (data == 'Success')
            {
                //alert("Successfully Discover Smart Data::")
                hddsmartdata();
                swal({
                    title: "Discover!",
                    text: "Discovered Successfully!",
                    type: "success",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                })
            }
            else {
                //alert("Client is not communicating..smart data")
                swal({
                    title: "Discover!",
                    text: "Client is not communicating!",
                    type: "warning",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                })
            }

        }
    });
});




$('#discoverci3').click(function() {
//    $("#tbodyid").empty();
    $("#spinner1").show();
    $.ajax({
        url: 'discoverbasicinfo',
        type: 'post',
        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(data) {
            $("#spinner1").hide();

            //alert(data)
            if (data == 'Success')
            {
                //alert("Successfully Discover::BAsic Information")
                hddbasicInfo();
                swal({
                    title: "Discover!",
                    text: "Discovered Successfully!",
                    type: "success",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                })


            }
            else {
                //alert("Client is not communicating..Basic Information")
                swal({
                    title: "Discover!",
                    text: "Client is not communicating!",
                    type: "warning",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                })
            }

        }
    });
});