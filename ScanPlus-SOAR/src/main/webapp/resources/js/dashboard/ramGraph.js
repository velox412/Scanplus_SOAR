/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


$(function () {
    $('#ipaddress').val()
    
    $.ajax({
        url:'ramGraph',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {

            //alert(myBooks)
            var free=0;
            var used=0;
            for (var i = 0; i < myBooks.length; i++) {

                free=myBooks[i].usedper;
                used=myBooks[i].freeper;
               
            }
          

            drawDocSparklines(free, used);

        }
    });

    function drawDocSparklines(free,used) {

Highcharts.chart('ramContainer', {
    chart: {
        plotBackgroundColor: null,
        plotBorderWidth: null,
        plotShadow: false,
        type: 'pie'
    },
    title: {
        text: 'RAM Graph'
    },
    tooltip: {
        pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>'
    },
    plotOptions: {
        pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            dataLabels: {
                enabled: false
            },
            showInLegend: true
        }
    },
    series: [{
        
        colorByPoint: true,
        data: [
            {
            name: 'Free',
            y: free,
            sliced: true,
            color: '#0DB53A'
        }, {
            name: 'Used',
            y: used,
            color: '#EE3737'
        }]
    }]
});


}

});




