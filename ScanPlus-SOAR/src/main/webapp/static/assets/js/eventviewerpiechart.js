
var l = window.location;
var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
var serviceUrl = base_url + "/dashboard/dashboardevent";
  
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data: 'ip=' + ip
    }).done(function (data) {
       // $('#chartloadingUSB1').hide();
      //  console.log(data);
        var emergency = 0;
        var alerts = 0;
        var critical = 0;
        var error = 0;
        var warning = 0;
        var notice = 0;
        var information = 0;
        var debug = 0;

        try {

//alert(data)
            emergency = data[0]['y'];
            alerts = data[1]['y'];
            critical = data[2]['y'];
            error = data[3]['y'];
            warning = data[4]['y'];
            notice = data[5]['y'];
            information = data[6]['y'];
            debug = data[7]['y'];

        } catch (err) {
           // console.log(err);
        }

        $('#svr1').text(emergency);
       /* $('#svr2').text(alerts);
        $('#svr3').text(critical);
        $('#svr4').text(error);
        $('#svr5').text(warning);
        $('#svr6').text(notice);
        $('#svr7').text(information);
        $('#svr8').text(debug);*/
//      



    });

////////////////////////////////////////////////////////////////////

