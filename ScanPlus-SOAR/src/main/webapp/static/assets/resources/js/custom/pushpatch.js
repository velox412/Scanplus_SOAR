
$('#ipwiseform').click(function()
{
    
    $('#ipwise').show();
    $('#filewise').hide();
    $('#fromdate').focus();
    $('#ipwiseform').addClass('btn btn-success');
    $('#filewiseform').removeClass('btn-success').addClass('btn btn-default').addClass('btn btn-circle');
    
})


$('#filewiseform').click(function()
{
    $('#filewise').show();
    $('#ipwise').hide();
    $('#fromdate1').focus();
    $('#filewiseform').addClass('btn btn-success');
    $('#ipwiseform').removeClass('btn-success').addClass('btn btn-default').addClass('btn btn-circle');
    //$('#ipwiseform');
    
})
//$(function(){
//                
//               //$('#ipwise').show();
//              //  alert("insideinside")
//                var getIpaddress = 'getIpAddress';
////alert('action='+getBranch);
//    $.ajax({
//        url:  getIpaddress,
//          type: 'POST'
//         
//
//
//    }).done(function(data) {
//       // alert(data)
//        var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//        var html = " <option value=''>--Select IP Address--</option>";
//        html=html+"<option value='All'>All</option>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }
//
//        document.getElementById("ipadd").innerHTML = html;
//
//
//    });
//
//        //    alert("last")
//        $('#fromdate').focus(); 
//        });
$(function() {
        //console.log("Branch");
        
    var getBranch = 'getBranchnames';
//console.log('action='+getBranch);
    $.ajax({
        url:  getBranch,
          type: 'POST'
         


    }).done(function(data) {
       // console.log(data)
        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Select Branch Name--</option>";
        html=html+"<option value='All'>All</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("branch2").innerHTML = html;


    });

});

function getIPA() {

    var getuser = 'getHostname2';
    //alert('action='+getuser);
    $.ajax({
        url: getuser,
        type: 'POST',
        dataType : 'json',
        data: "branchname=" + $('#branch2').val()
        
    }).done(function(data) {
//alert(data);
console.log(data);


                                                var pollingHost = data;
						var d = pollingHost.toString().split(
								",");
						var length = d.length;
						var html = " <option value=''>Please Select</option>";
						var ind, ip, atmid, len;
        var html = " <select class='form-control' tabindex='2' id='ipadd' name='ipadd' onchange='gettingValues23()'><option value=''>Please Select</option>";
 var ind, ip, atmid, len;
        for (var i = 0; i < length; i++) {
            console.log(d[i]);
					            ind = d[i].indexOf("#~");
					            len = d[i].length;
					            ip = d[i].substring(0, ind);
					            atmid = d[i].substring(ind + 2, len);
					            console.log("index" + ind)
            

             html += '<option value="' + ip + '">' + atmid
                    + '</option>';
        }

 html += "</select>";

        document.getElementById("ipadd").innerHTML = html;
       
    });

}


$('#FromDate').on('focusout', function() {
  
    var usertype = $('#FromDate').val();

    if (usertype.trim() == "") {
        ToolTip('FromDate', 'show');
    }
    else {
        ToolTip('FromDate', 'hide');
    }
});

$('#ToDate').on('focusout', function() {

    var usertype = $('#ToDate').val();

    if (usertype.trim() == "") {
        ToolTip('ToDate', 'show');
    }
    else {
        ToolTip('ToDate', 'hide');
    }
});

$('#ipadd').on('focusout', function() {
    
    var usertype = $('#ipadd').val();

    if (usertype.trim() == "") {
        ToolTip('ipadd', 'show');
    }
    else {
        ToolTip('ipadd', 'hide');
    }
});

$('#branch2').on('focusout', function() {
    
    var usertype = $('#branch2').val();

    if (usertype.trim() == "") {
        ToolTip('branch2', 'show');
    }
    else {
        ToolTip('branch2', 'hide');
    }
});


$('#FromDate').on('focus', function() {
    ToolTip('FromDate', 'destroy');
});
$('#ToDate').on('focus', function() {
    ToolTip('ToDate', 'destroy');
});
$('#ipadd').on('focus', function() {
    ToolTip('ipadd', 'destroy');
});

$('#branch2').on('focus', function() {
    ToolTip('branch2', 'destroy');
});

function Validate5(){
    
                indexError = 0;
                
                if ($('#fromdate').val() === '') {
                    ToolTip('fromdate', 'show');
                    indexError = indexError + 1;
                }
                
                if ($('#todate').val() === '') {
                    ToolTip('todate', 'show');
                    indexError = indexError + 1;
                }
                if ($('#ipadd').val() === '') {
                    ToolTip('ipadd', 'show');
                    indexError = indexError + 1;
                }
                
                if ($('#branch2').val() === '') {
                    ToolTip('branch2', 'show');
                    indexError = indexError + 1;
                }
                
                var a = $('#fromdate').val().trim();
                var b = $('#todate').val().trim();
                if (Date.parse(a) > Date.parse(b)) {
                    swal("Please Select Valid Date")
                    return false;
                }

                if (indexError > 0)
                {
                    return false;
                }

                else
                {
                    return true;
                }

            }
            
             function Validate6()
            {

                indexError = 0;
                var a = $('#fromdate1').val().trim();
                var b = $('#todate1').val().trim();
                if ($('#fromdate1').val().trim() === '') {
                    ToolTip('fromdate1', 'show');
                    indexError = indexError + 1;
                }
                if ($('#todate1').val().trim() === '') {
                    ToolTip('todate1', 'show');
                    indexError = indexError + 1;
                }
                if ($('#filename').val().trim() === '') {
                    ToolTip('filename', 'show');
                    indexError = indexError + 1;
                }

                if (Date.parse(a) > Date.parse(b)) {
                    swal("Please Select Valid Date")
                    return false;
                }

//                var date = a.substring(0, 2);
//                var month = a.substring(3, 5);
//                var year = a.substring(6, 10);
//
//                var myDate = new Date(year, month - 1, date);
//                var today = new Date();
//                //  alert(myDate);
//
//                var date1 = new Date(a.split('-')[2], a.split('-')[1], a.split('-')[0]);
//                //alert(today);
//
//                var date2 = new Date(b.split('-')[2], b.split('-')[1], b.split('-')[0]);
//
//
//                if (date1 > date2) {
//                    swal("Please Select Valid Date")
//                    return false;
//                }


                if (indexError > 0)
                {
                    return false;
                }

                else
                {
                    return true;
                }





            }
            
            function ToolTip(fieldName, status) {
                if (fieldName == "fromdate") {
                    var errorMessage = "<span>Please Select From Date<span>";
                } else if (fieldName == "todate") {
                    var errorMessage = "<span>Please Select To Date<span>";
                }
                else if (fieldName == "ipadd") {
                    var errorMessage = "<span>Please Select Host Name<span>";
                }

                if (fieldName == "fromdate1") {
                    var errorMessage = "<span>Please Select From Date<span>";
                } else if (fieldName == "todate1") {
                    var errorMessage = "<span>Please Select To Date<span>";
                }
                else if (fieldName == "filename") {
                    var errorMessage = "<span>Please Enter File Name<span>";
                }
                
                else if (fieldName == "branch2") {
                    var errorMessage = "<span>Please Branch Name<span>";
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
            
            function resetData() {
                $("#fromdate").tooltip('hide');
                $("#todate").tooltip('hide');
                $("#ipadd").tooltip('hide');
                $("#branch2").tooltip('hide');
            }
            
            function resetData1() {
                $("#fromdate1").tooltip('hide');
                $("#todate1").tooltip('hide');
                $("#filename").tooltip('hide');
                $("#branch2").tooltip('hide');

            }
            
            window.onload = function() {

                $('#ipwise').show();
                $('#filewise').hide();

            }
            
            
             function ipwise()
            {
                $('#ipwise').show();

            }
            
            function filewise()
            {
                $('#filewise').show();
                //$('#fromdate1').show();

            }