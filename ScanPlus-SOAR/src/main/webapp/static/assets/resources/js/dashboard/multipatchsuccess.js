function compareSize()
{
    console.log('file size:=' + $("#empPic").val());
    
    var file_size = $("#empPic").val();
    if( document.getElementById("empPic").files.length == 0 ){
    console.log("no files selected");
    
}
    if ($('#empPic').val().trim() === '')
    {
        console.log("no file selected");
        return true;
    }
    else
    {
var filesize = $("#empPic")[0].files[0].size;
    var packetsize = $('#packetsize').val();
    console.log('file size:' + $("#empPic")[0].files[0].size);
    console.log('packet size entered:' + $('#packetsize').val());
        if (packetsize > filesize)
        {
            console.log("file size lis less")
            return false;
        }
        else
        {
            return true;
        }
    }




}


function checkSizeCompare()
{

    var pkt = $('#pktsize').val();
    var file = $('#uploadsize').val();
    var filesize = $("#empPic")[0].files[0].size;
    var packetsize = $('#packetsize').val();
    console.log('file size:' + $("#empPic")[0].files[0].size);
    console.log('packet size entered:' + $('#packetsize').val());
    if (filesize < packetsize)
    {
        console.log("file size lis less")
    }
    var newpkt;
    var newfile;
    console.log(pkt);
    console.log(file);
    if (pkt.includes('Gb') && file.includes('Gb'))
    {
        console.log('1');
        newpkt = pkt.split('>');
        newfile = file.split('>');
        console.log(newpkt[0])
        console.log(newfile[0])
        if (newpkt[0] > newfile[0])

        {
            return false;
        }
        else {
            return true;
        }

    }
    else if (pkt.includes('Gb') && file.includes('Mb'))
    {
        console.log('2')
        return false;
    }
    else if (pkt.includes('Gb') && file.includes('Kb'))
    {
        console.log('3')
        return false;
    }
    else if (pkt.includes('Tb') && file.includes('Mb'))
    {
        console.log('4')
        return false;
    }
    else if (pkt.includes('Tb') && file.includes('Gb'))
    {
        console.log('5')
        return false;
    }
    else if (pkt.includes('Mb') && file.includes('Kb'))
    {
        console.log('6')
        return false;

    }
    else if (pkt.includes('Mb') && file.includes('Mb'))
    {
        console.log('7')
        newpkt = pkt.split('>');
        newfile = file.split('>');
        console.log(newpkt[0])
        console.log(newfile[0])

        if (newpkt[0] > newfile[0])
        {
            console.log('packet size is greater in mb');
            return false;

        } else {
            console.log('packet size is less in mb');
            return true;
        }

    } else if (pkt.includes('Kb') && file.includes('Kb'))
    {
        console.log('8')
        newpkt = pkt.split('>');
        newfile = file.split('>');
        console.log(newpkt[0])
        console.log(newfile[0])
        console.log(newpkt[0] < newfile[0])
        if (newpkt[0] > newfile[0])
        {
            console.log('inside if' + newpkt[0] < newfile[0])
            return false;
        }
        else {
            return true;
        }

    } else if (pkt.includes('Bytes') && file.includes('Bytes'))
    {
        console.log('9')
        newpkt = pkt.split('>');
        newfile = file.split('>');
        console.log(newpkt[0])
        console.log(newfile[0])

        if (newpkt[0] > newfile[0])
        {
            return false;
        }
        else {
            return true;
        }

    }

    else
    {
        console.log('9')
        return true;
    }
}


$("#empPic").change(function ()

{
    console.log('empic change');

    var iSize = ($("#empPic")[0].files[0].size / 1024);
    console.log('size:=' + iSize)
    if (iSize / 1024 > 1)

    {
        console.log('empic gb size');
        if (((iSize / 1024) / 1024) > 1)

        {

            iSize = (Math.round(((iSize / 1024) / 1024) * 100) / 100);

            $("#fileuploadsize").html(iSize + "Gb");
            $('#uploadsize').val(iSize + ">Gb");
            console.log('file size' + iSize + ">Gb")
        }

        else if (((iSize / 1024)) > 1)

        {

            iSize = (Math.round((iSize / 1024) * 100) / 100)

            $("#fileuploadsize").html(iSize + "Mb");
            $('#uploadsize').val(iSize + ">Mb");
            console.log('file size' + iSize + ">Mb")
        }

    }

    else

    {

        iSize = (Math.round(iSize * 100) / 100)

        $("#fileuploadsize").html(iSize + "kb");
        $('#uploadsize').val(iSize + ">Kb");
        console.log('file size' + iSize + ">Kb")
    }

});



$("#packetsize").change(function ()

{
    //console.log('packetsize change');


    var iSize = $('#packetsize').val()

    console.log('packetsize entered=' + iSize)
    var pktsize;
    var correctsize;
    //console.log('size:=' + iSize)
    if (iSize < 1024)

    {
        correctsize = iSize + " >Bytes";
        pktsize = iSize;
        $('#pktsize').html(pktsize + ' Bytes');
    }

    else if (iSize < 1048576)
    {
        correctsize = (iSize / 1024).toFixed(2) + " >Kb";
        pktsize = (iSize / 1024).toFixed(2)
        $('#pktsize').html(pktsize + ' Kb');

    }
    else if (iSize < 1073741824)
    {
        correctsize = (iSize / 1048576).toFixed(2) + " >Mb";
        pktsize = (iSize / 1048576).toFixed(2)
        $('#pktsize').html(pktsize + ' Mb');
    }
    else
    {
        correctsize = (iSize / 1073741824).toFixed(2) + " >Gb";
        pktsize = (iSize / 1073741824).toFixed(2)
        $('#pktsize').html(pktsize + ' Gb')
    }
    //console.log(correctsize)
    $('#pktsize').val(correctsize);
    console.log('packet size=' + correctsize)


});

var callToolTip231 = function (fieldName, status) {
    if (fieldName == "packetsize") {
        var errorMessage = "<span>Please Enter Packet Size<span>";
    }

    else if (fieldName == "packetsize1") {
        $("#packetsize").tooltip('destroy');
        fieldName = "packetsize"
        var errorMessage = "<span>Please Enter valid Packet Size<span>";
    }

    else if (fieldName == "intervaltime") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Interval Time<span>";
    }

    else if (fieldName == "intervaltime1") {
        $("#intervaltime").tooltip('destroy');
        fieldName = "intervaltime"
        var errorMessage = "<span>Please Enter valid Interval Time<span>";
    }

    else if (fieldName == "timeout") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Timeout<span>";
    }
    else if (fieldName == "timeout1") {
        $("#timeout").tooltip('destroy');
        fieldName = "timeout"
        var errorMessage = "<span>Please Enter valid Timeout<span>";
    }
    else if (fieldName == "empPic") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select File<span>";
    }
    else if (fieldName == "despath") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Destination Path<span>";
    }
    else if (fieldName == "despath1") {

        $("#despath").tooltip('destroy');
        fieldName = "despath"
        var errorMessage = "<span>Please Enter valid Destination Path e.g('D:/abc/')<span>";
    }

    $("#" + fieldName).tooltip({
        trigger: 'manual',
        placement: 'top',
        title: errorMessage,
        animation: true,
        delay: 1000,
        html: true
    });
    if (status == "show") {
        $("#" + fieldName).tooltip('show');
    } else {
        $("#" + fieldName).tooltip('hide');
    }
}

function MultiPatch()
{


    console.log('inside submit');

    var alphaExp = /^[a-zA-Z]+$/;
    var foldervalid = /^[a-zA-Z][://|\\][\\\S|*\S]+?.*$/
//    var foldervalid=/^[a-zA-Z]:\/[\\\S|*\S]?.*\/$/
    indexError = 0;

    var checkboxes = document.querySelectorAll('input[name="check2"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function (el) {
        values.push(el.value);
    });

    if (!values.length > 0)
    {

        swal({
            title: "Fail!",
            text: "Please select atleast one ATM IP ",
            type: "warning",
            width: 300,
            showCancelButton: !0,
            confirmButtonClass: "btn btn-success",
            cancelButtonClass: "btn btn-danger m-l-10"

        })
        if (indexError == 0) {

        }
        indexError = indexError + 1;


    }




    document.getElementById("ip").value = values;



    if ($('#packetsize').val().trim() === '') {
        console.log('inside packetsize');
        callToolTip231('packetsize', 'show');

        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (alphaExp.test($('#packetsize').val()))
    {
        console.log('inside invalid packetsize');
        //alert('inside wrong packetsize')
        callToolTip231('packetsize1', 'show');
        indexError = indexError + 1;
    }


    if ($('#intervaltime').val().trim() === '') {
        console.log('inside interval time');
        callToolTip231('intervaltime', 'show');

        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    else if (alphaExp.test($('#intervaltime').val()))
    {
        //alert('inside interval time')
        console.log('inside interval time invalid');
        callToolTip231('intervaltime1', 'show');
        indexError = indexError + 1;
    }


    if ($('#timeout').val().trim() === '') {
        console.log('inside timeout');
        callToolTip231('timeout', 'show');

        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else if (alphaExp.test($('#timeout').val()))
    {
        console.log('inside invalid timeout');
        // alert('inside  timeout')
        callToolTip231('timeout1', 'show');
        indexError = indexError + 1;
    }


    if ($('#empPic').val().trim() === '') {
        console.log('inside empic');
        callToolTip231('empPic', 'show');
        if (indexError == 0) {
        }
        indexError = indexError + 1;
    }
    if ($('#despath').val().trim() === '') {
        console.log('inside despath');
        callToolTip231('despath', 'show');
        indexError = indexError + 1;
    }

    else if (!(foldervalid.test($('#despath').val())))
    {
        console.log('inside invalid despath');
        callToolTip231('despath1', 'show');
        indexError = indexError + 1;
    }

    if (!compareSize())
    {
        console.log('inside size validation');
        swal({
            title: "Fail!",
            text: "Packet size  must be less than File Size",
            type: "warning",
            width: 300,
            showCancelButton: !0,
            confirmButtonClass: "btn btn-success",
            cancelButtonClass: "btn btn-danger m-l-10",
        })
        indexError = indexError + 1;
    }
    console.log('index error' + indexError);
    if (indexError > 0) {

        return false;

    } else {

        $('#spinner2').show();

        return true;
    }




}


document.getElementById("executevalue").value = "false";
$("#executee").on('change', function () {

    if ($(this).is(':checked')) {
        //alert("true" )
        $(this).attr('value', 'true');
        document.getElementById("executevalue").value = "true";
    } else {
        //alert("flase")
        $(this).attr('value', 'false');
        document.getElementById("executevalue").value = "false";
    }
});

//focus out
$('#packetsize').on('focusout', function () {

    var usertype = $('#packetsize').val();
    if (usertype.trim() == "") {
        callToolTip231('packetsize', 'show');
    }
    else {
        callToolTip231('packetsize', 'hide');
    }
});

$('#intervaltime').on('focusout', function () {

    var usertype = $('#intervaltime').val();
    if (usertype.trim() == "") {
        callToolTip231('intervaltime', 'show');
    }
    else {
        callToolTip231('intervaltime', 'hide');
    }
});

$('#timeout').on('focusout', function () {

    var usertype = $('#timeout').val();
    if (usertype.trim() == "") {
        callToolTip231('timeout', 'show');
    }
    else {
        callToolTip231('timeout', 'hide');
    }
});


$('#empPic').on('focusout', function () {

    var usertype = $('#empPic').val();
    if (usertype.trim() == "") {
        callToolTip231('empPic', 'show');
    }
    else {
        callToolTip231('empPic', 'hide');
    }
});

function browse()
{
    callToolTip231('empPic', 'destroy');
}

$('#reset_btn').click(function ()
{
    
    
  $('.check2').each(function () {
            this.checked = false;
        });
    
    if ($('#selectall55').is(':checked')) {
        document.getElementById("selectall55").checked = false;
    }
    callToolTip231('packetsize', 'destroy');
    callToolTip231('despath', 'destroy');
    callToolTip231('despath1', 'destroy');
    callToolTip231('packetsize1', 'destroy');
    callToolTip231('intervaltime', 'destroy');
    callToolTip231('intervaltime1', 'destroy');
    callToolTip231('timeout', 'destroy');
    callToolTip231('timeout1', 'destroy');
    callToolTip231('empPic', 'destroy');
    $('#packetsize').val("");
    $('#intervaltime').val("");
    $('#timeout').val("");
    $('#empPic').val("");
    $('#fileuploadsize').hide();
    
    if ($('#executee').is(':checked')) {
        document.getElementById("executee").checked = false;
    }
    $('#spinner2').hide();

});

$("#selectall55").click(function () {
    if (this.checked) {
        $('.check2').each(function () {
            this.checked = true;
        });
    }
    else
    {
        $('.check2').each(function () {
            this.checked = false;
        });
    }
});

function checkStatus()
{
  
    if ($(this).prop("checked", false)) {
        $("#selectall55").prop("checked", false);
    }
    else {
        $("#selectall55").prop("checked", true);
    }

    if ($('.check2:checked').length == $('.check2').length) {
        $("#selectall55").prop("checked", true);
    }


}

function progressbar()
{
    var checkboxes = document.querySelectorAll('input[name="check2"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function (el) {
        values.push(el.value);
    });


    //  alert("sfedsfgdsggg")



    console.log('inside porgress bar')
    var interval = setInterval(function () {
        console.log('inside porgress bar before ajax')
        $.ajax({
            url: 'multipatchprogress',
            type: 'post',
            dataType: 'json',
            //data: "ip=" + values.toString(),
            success: function (data5) {
                console.log(data5);
                var current_progress;
                console.log('inside porgress bar ajax return' + data5)
                if (data5.length == 0)
                {
                    console.log('inside data length 0')
                    $('#modelProgress').modal('hide');
                }
                else if (data5[0].timeout == "timeout")
                {
                    console.log('inside timeout')
                    $('#modelProgress').modal('hide');

//                    clearInterval(interval);
                }

                else
                {

                    console.log('inside else before for loop')
                    var per = "";
                    var totalsendfile = "";
                    var time = "";
                    var transmitrate = "";
                    var filesize = "";
                    var status = "";
                    var multicast = "";
                    var patchip = "";
                    for (var i = 0; i < data5.length; i++)
                    {

                        console.log('inside for loop')
                        per = data5[i].percentage;
                        totalsendfile = data5[i].totalfilesend;
                        time = data5[i].time;
                        transmitrate = data5[i].transmitratee;
                        filesize = data5[i].filesizee;
                        status = data5[i].status;
                        multicast = data5[i].multicastid;
                        patchip = data5[i].ip;

                    }
                    if (status === "false")
                    {
                        per = 100;
                    }
                    if (status === "false")
                    {
                        console.log('inside status false for progressbar')
                        $('#modelProgress').modal('hide');



                    }
                    else
                    {
                        console.log('inside porgress bar show')
                        current_progress = Math.round(per * 100) / 100;
                        document.getElementById("file").value = multicast;

                        $("#dynamic").css("width", current_progress + "%").attr(
                                "aria-valuenow", current_progress).text(
                                current_progress + "% Complete");
                        $("#filesize").html("<b>File Size:</b> " + filesize);
                        $('#patchip').html("<b>Sending  for </b>" + patchip)
                        $("#filename").html("<b>File Name: </b> " + multicast + "");
                        $("#transmitsize").html("<b>Transmit Rate: </b>" + transmitrate);
                        $("#totalfilesend").html("<b>Total File Send:</b> " + totalsendfile);
                        $("#time").html("<b>Elapsed Time:</b> " + time + " ");
                        $('#modelProgress').modal('show');

                    }


                }


            }
        });


//        if (current_progress <= 100)
//            clearInterval(interval);
    }, 1000);




}