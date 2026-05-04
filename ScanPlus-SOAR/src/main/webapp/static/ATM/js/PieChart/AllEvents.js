var refreshParam = 6000000;
setInterval(function () {

    getAllEventListing("all", "all");
    Hourlygraph();


}, refreshParam);


$(function () {

    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function (event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_up').hide();
    $.ajax({
        url: 'NMSInfraDashboardScope',
        type: 'post',
        dataType: 'json',
        success: function (data) {
//            alert(data);
//console.log(data);
            $('#itinfraloading').hide();
            $('#itinfra').jstree({
                "core": {
                    'data': data
                },
                "plugins": ["contextmenu", "dnd", "search", "sort"],
                "contextmenu": {
                    items: customMenu
                },
                "default": {
                    "valid_children": ["default", "file"]
                }
            })
                    .on('changed.jstree', function (e, data) {
                        var ip_address = data.node.original.nodeName;

                        if (ip_address === "")
                        {
//                           alert("in if");
                            event.preventDefault();
                        } else
                        {
//                           alert("in else");
                            //  getData(ip_address);
                        }
                    });

        }

    });
    getAllEventListing("all", "all");
    Hourlygraph();
});



function Hourlygraph() {
    // alert("iside Hourlygraph");
    var date_string = "";
    //////////////////////////////////////
    var serviceUrl = "hourlyBarGraph";
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data: 'ip=' + "all"
    }).done(function (data) {
        //  alert(data);
        $('#chartloadingUSB21').hide();

        var date_1 = data[0].Date1;

        var date_2 = data[1].Date1;
        var date_3 = data[2].Date1;
        var date_4 = data[3].Date1;
        var date_5 = data[4].Date1;
        var date_6 = data[5].Date1;
        var date_7 = data[6].Date1;
        var date_8 = data[7].Date1;
        var date_9 = data[8].Date1;
        var date_10 = data[9].Date1;
        var date_11 = data[10].Date1;
        var date_12 = data[11].Date1;
        var date_13 = data[12].Date1;
        var date_14 = data[13].Date1;
        var date_15 = data[14].Date1;
        var date_16 = data[15].Date1;
        var date_17 = data[16].Date1;
        var date_18 = data[17].Date1;
        var date_19 = data[18].Date1;
        var date_20 = data[19].Date1;
        var date_21 = data[20].Date1;
        var date_22 = data[21].Date1;
        var date_23 = data[22].Date1;
        var date_24 = data[23].Date1;







        var BarEmergency_1 = data[0].Emergency1;
        var BarEmergency_2 = data[1].Emergency1;
        var BarEmergency_3 = data[2].Emergency1;
        var BarEmergency_4 = data[3].Emergency1;
        var BarEmergency_5 = data[4].Emergency1;
        var BarEmergency_6 = data[5].Emergency1;
        var BarEmergency_7 = data[6].Emergency1;
        var BarEmergency_8 = data[7].Emergency1;
        var BarEmergency_9 = data[8].Emergency1;
        var BarEmergency_10 = data[9].Emergency1;
        var BarEmergency_11 = data[10].Emergency1;
        var BarEmergency_12 = data[11].Emergency1;
        var BarEmergency_13 = data[12].Emergency1;
        var BarEmergency_14 = data[13].Emergency1;
        var BarEmergency_15 = data[14].Emergency1;
        var BarEmergency_16 = data[15].Emergency1;
        var BarEmergency_17 = data[16].Emergency1;
        var BarEmergency_18 = data[17].Emergency1;
        var BarEmergency_19 = data[18].Emergency1;
        var BarEmergency_20 = data[19].Emergency1;
        var BarEmergency_21 = data[20].Emergency1;
        var BarEmergency_22 = data[21].Emergency1;
        var BarEmergency_23 = data[22].Emergency1;
        var BarEmergency_24 = data[23].Emergency1;

        Highcharts.chart('chartContainer12', {
            chart: {
                renderTo: 'container',
                type: 'column',
                options3d: {
                    enabled: true,
                    alpha: 0,
                    beta: 0,
                    viewDistance: 0,
                    depth: 0
                }
            },
            title: {
                text: ''
            },
            xAxis: {
                categories: [
                    date_1, date_2, date_3, date_4, date_5, date_6, date_7, date_8, date_9, date_10,
                    date_11, date_12, date_13, date_14, date_15, date_16, date_17, date_18, date_19, date_20, date_21, date_22, date_23, date_24],
                labels: {
                    skew3d: true,
                    style: {
                        fontSize: '16px'
                    }

                },
                title: {
                    text: 'Time',
                    skew3d: true
                }
            },
            yAxis: {
                allowDecimals: false,
                min: 0,
                title: {
                    text: 'Event Count',
                    skew3d: true
                }
            },
            tooltip: {
                headerFormat: '<b>{point.key}</b><br>',
                pointFormat: '<span style="color:{series.color}">\u25CF</span> {series.name}: {point.y} / {point.stackTotal}'
            },
            plotOptions: {
                column: {
                    stacking: 'normal',
                    depth: 40,
                    //color:'#CD6155',
                    color: '',
                    events: {
                        click: function (event) {
                            //  alert("Hii");
                            getAllEventListing(event.point.category, "Hr");
                            // alert(event.point.category);
                        }
                    }
                }
            },

            series: [{
                    name: 'All Device Events',
                    data: [
                        parseInt(BarEmergency_1), parseInt(BarEmergency_2), parseInt(BarEmergency_3), parseInt(BarEmergency_4), parseInt(BarEmergency_5), parseInt(BarEmergency_6), parseInt(BarEmergency_7), parseInt(BarEmergency_8), parseInt(BarEmergency_9), parseInt(BarEmergency_10), parseInt(BarEmergency_11)
                                , parseInt(BarEmergency_12), parseInt(BarEmergency_13), parseInt(BarEmergency_14), parseInt(BarEmergency_15), parseInt(BarEmergency_16), parseInt(BarEmergency_17), parseInt(BarEmergency_18), parseInt(BarEmergency_19), parseInt(BarEmergency_20), parseInt(BarEmergency_21), parseInt(BarEmergency_22)
                                , parseInt(BarEmergency_23), parseInt(BarEmergency_24)
                    ],

                }
            ]
        });


    });
}
;

//listing code 
function getAllEventListing(value, type) {
//  alert('value ' + value + " ## " + type);
//  alert('value'+value)
    $('#headerspinner').show();
    var service_url = "getAllEventListing";
    $.ajax({
        url: service_url,
        type: 'post',
        data: "value=" + value
                + "&ip=" + "all",
        dataType: 'json',
        success: function (data) {
//            alert(data);
            $('#headerspinner').hide();
            if (type === "all") {
                document.getElementById("hrs").innerHTML = "Last 24 Hours";

            } else if (type === "Hr") {
                document.getElementById("hrs").innerHTML = value;
            } else {
                var lable = value.split('#');
                document.getElementById("hrs").innerHTML = lable[0] + " events for " + lable[1];
            }
            //conslo.log(data);
            $('#windowsAllDetails').DataTable().destroy();

            var a = $("#windowsAllDetails").DataTable(
                    {
                        //lengthChange: !1,
                        //  pageLength: 4,
                        //  scrollY : '400px',

                        // scrollX: '100%',
                        bPaginate: false,
                        lengthChange: true,
//                        lengthMenu: [[200, 10, 100, -1], [200, 10, 100, "All"]],
                        retrieve: true,
//                        dom: 'Blfrtip',
                        data: data,

                        "oLanguage": {// the caption next to the search box
                            "sSearch": "Search:"
                        }

                    });
        }
    }
    );
}



function getSubType() {
    


    var getSubType = 'getSubType';
    var type = $('#type').val();
//alert("Type val:"+type)
    $.ajax({
        url: getSubType,
        type: 'POST',
        data: "type=" + type,
        dataType: 'json'

    }).done(function (data) {
        // alert("Sub Type Names: " + data);
        var d = data;
//       alert(d);
//onchange="getAllEventListing()
        var length = d.length;
        var html = '<select id="subType"  class="form-control"  data-toogle="tooltip" name="subType" multiple="multiple" >';

        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }
        html += '</select>';
        document.getElementById("subTypeDiv").innerHTML = html;
        // alert('subtype div change');
        subtypemulti();
    });


}



function subtypemulti() {
    $("#subType").multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        enableFiltering: true
    });
}

var callToolTip3 = function (fieldName, status) {
    if (fieldName === "type") {
        var errorMessage = "<span> Select Type  <span>";
    } else if (fieldName === "subType") {
        var errorMessage = "<span> Select Sub Type <span>";
    }
    $("#" + fieldName).tooltip({
        trigger: 'manual',
        placement: 'top',
        title: errorMessage,
        animation: true,
        delay: 1000,
        html: true
    });

    if (status === "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }
};

function filterCheck() {
    indexError = 0;

    if ($('#subType').find(":selected").text() === "" || $('#subType').val().trim() === '-1' || $('#subType').val().trim() === '') {

        callToolTip3('subType', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    } else {
        callToolTip3('subType', 'hide');
    }

    if ($('#type').val().trim() === '' || $('#type').val().trim() === '-1') {
        callToolTip3('type', 'show');
        if (indexError === 0) {

        }
        indexError = indexError + 1;
    } else {
        callToolTip3('type', 'hide');
    }



}

$("#applyfilter").click(function () {
    $('#loading').show();

    var type = $("#type").val();
    var subType = $("#subType").val();

    if (type.length < 1 || type === '-1' || subType.length < 1 || subType === '-1')
    {
        //  alert("empty");
        getAllEventListing('all', "all");
    } else {
        // var type = $("#type").val();
        // var subType = $("#subType").val();
        var type_subType = type + "#" + subType;
        getAllEventListing(type_subType, type_subType);
    }
    $("#type").val("-1");
    $("#subType option:selected").prop("selected", false);
    $("#subType").multiselect('refresh');
    $("#subType").val("-1");
});

function customMenu(node) {


    var checkrightclick = node.original.id;
//    alert("hii " + checkrightclick);
    if (!checkrightclick.includes("^")) {

    } else {
        var items = {
            allEvents: {
                label: "Summary",
                action: function () {
                    var res = node.original.id.split("^");
                    var ip_address = res[1];
//                            
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Monitoring/AllEventIPwise.jsp?ip=" + ip_address;

                }

            },
            Details: {// The "delete" menu item
                label: "All Event",
                action: function () {
                    var res = node.original.id.split("^");
                    var ip_address = res[1];
//                            
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/Monitoring/NodeDetailsIPwise.jsp?ip=" + ip_address;


                    // getNodeDetails(ip_address);

                }

            },
            Threats: {
                label: "Threats",
                submenu: moveItem = {
                    Authentication: {
                        label: "Authentication",
                        action: function () {
                            var res = node.original.id.split("^");
                            var ip_address = res[1];
//                            
                            var l = window.location;
                            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                            window.location.href = base_url + "/Monitoring/SecurityDasboardIPwise.jsp?ip=" + ip_address;


                            //});

                        }
                    },
                    Health: {
                        label: "Health",
                        action: function () {

                            var res = node.original.id.split("^");
                            var ip_address = res[1];
//                            
                            var l = window.location;
                            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                            window.location.href = base_url + "/Monitoring/HealthDashboardIPwise.jsp?ip=" + ip_address;



                        }
                    }
                }

            }
        };

    }

    return items;

}
function getdataClickData(time) {
    //(time);
}