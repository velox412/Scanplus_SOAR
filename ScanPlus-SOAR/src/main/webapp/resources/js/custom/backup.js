$(function(){
                
               //$('#ipwise').show();
              //  alert("insideinside")
                var getIpaddress = 'getIpAddress';
//alert('action='+getBranch);
    $.ajax({
        url:  getIpaddress,
          type: 'POST'
         


    }).done(function(data) {
       // alert(data)
        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Select Host Name--</option>";
        html=html+"<option value='All'>All</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("ipadd").innerHTML = html;


    });

        //    alert("last")
        $('#fromdate').focus(); 
        });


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

$('#FromDate').on('focus', function() {
    ToolTip('FromDate', 'destroy');
});
$('#ToDate').on('focus', function() {
    ToolTip('ToDate', 'destroy');
});
$('#ipadd').on('focus', function() {
    ToolTip('ipadd', 'destroy');
});

function Validate5()
            {


                indexError = 0;
                var a = $('#fromdate').val().trim();
                var b = $('#todate').val().trim();
                if ($('#fromdate').val().trim() === '') {
                    ToolTip('fromdate', 'show');
                    indexError = indexError + 1;
                }
                if ($('#todate').val().trim() === '') {
                    ToolTip('todate', 'show');
                    indexError = indexError + 1;
                }
                if ($('#ipadd').val().trim() === '') {
                    ToolTip('ipadd', 'show');
                    indexError = indexError + 1;
                }
                if (Date.parse(a) > Date.parse(b)) {
                    swal("Please Select Valid Date")
                    return false;
                }

//                var date = a.substring(0, 3);
//                var month = a.substring(4, 5);
//                var year = a.substring(6, 8);
//alert(date)
//alert(month)
//alert(year)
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
            $("#resetbtn").click(function() {
				ToolTip('fromdate','destroy');
                                ToolTip('todate','destroy');
				ToolTip('ipadd','destroy');				
				
				$('#fromdate').val("");
				$('#ipadd').val("");	     
                                 $("#todate").val("");
            
				}).show();