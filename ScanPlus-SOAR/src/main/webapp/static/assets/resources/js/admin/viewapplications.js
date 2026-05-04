function gotoReportsss() {
    $("#frm").hide();
    $("#tb2").hide();
    $("#tbl").show();


    $.ajax({
        type: 'post',
        url: 'reportparameterdata1',
        dataType: 'json',
        data: 'bname=' + $('#bname').val()
                + '&ip=' + $('#ip').val(),
        success: function(data22) {
//            alert("from table fetch=" + data22);

            var table = $('#reportTable2').DataTable({
                data: data22,
                "paging": true,
                "scrollX": true,
                ScrollY: '350px',
                "pageLength": 10,
                'destroy': true,
                "columns": [{"width": "20%"},
                    {"width": "20%"},
                    {"width": "20%"},
                    {"width": "20%"},
                    {"width": "20%"},
                    {"width": "20%"}


                ]
            });

            table.buttons().container().appendTo($('.col-sm-6:eq(0)', table.table().container()));

        },
    });
}

function openView(ip) {
    $("#spinner").show();

    $.ajax({
        type: 'POST',
        url: 'viewdata',
        dataType: 'json',
        data: 'ip=' + ip,
        success: function(data22) {
            $("#spinner").hide();
            var table = $('#reportTable3').DataTable({
                "paging": true,
                "scrollX": true,
                ScrollY: '350px',
                "info": true,
                'destroy': true,
                'order': [[3, "desc"]],
                data: data22,
            });

            table.buttons().container().appendTo($('.col-sm-6:eq(0)', table.table().container()));
            $('#modelCompany').modal({
                show: true
            });
//            gotoReportsss();
        },
    });
}

function openSync(ip) {
//    var t1="spinner"+ip;
//    $("#spinner"+ip).show();
    $("#spinner").show();
//    alert(t1)
    $.ajax({
        url: 'syncDatawl',
        type: 'post',
        data: 'ip=' + ip,
        success: function(data1) {
            $("#spinner").hide();
//            alert(data1)
            var t=data1.split("~");
            if (t[0] === "success") {
                swal({
                    title: "Success!",
                    text: t[1]+" Applications Discovered Successfully",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                });
            }
            else {
                swal({
                    title: "Failed!",
                    text: "Client is Not Communicating",
                    type: "error",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                });
            }
            gotoReportsss();
        }
    })
}
