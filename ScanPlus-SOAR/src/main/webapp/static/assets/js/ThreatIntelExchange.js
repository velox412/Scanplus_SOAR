//alert("sfelk");
$(document).ready(function (e) {

    loadSTIXdata();
});


function importIntelFeed() {

    $("#intelLoader").show();

    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

    var formData = new FormData();

    formData.append("feedType", $("#feedType").val());

    // This is IMPORTANT: we now send only "otx" or "threatfox"
    formData.append("taxiiUrl", $("#publicTaxiiUrl").val());

    var authType = $("#authType").val();
    formData.append("authType", authType);

    if (authType === "apikey") {
        formData.append("apiKey", $("#apiKeyField").val());
        formData.append("username", $("#usernameField").val());
    }

    $.ajax({
        type: "POST",
        url: base_url + "/dashboard/importIntelFeedStix",
        data: formData,
        processData: false,
        contentType: false,
        success: function (response) {

            $("#intelLoader").hide();

            // If response is string, parse it
            if (typeof response === "string") {
                response = JSON.parse(response);
            }

           /*alert("Inserted: " + response.inserted + 
                  " Updated: " + response.updated);*/

            if (response.inserted > 0 && response.updated === 0) {

              	swal({
					background: '#191c24',
					title: "Success !",
					text: "Insert Successfully",
					type: "success",
					width: 300,
					height: 200,
					buttons: false,
					allowOutsideClick: false,
					preConfirm: function() {
						var l = window.location;
						var base_url = l.protocol + "//"
							+ l.host + "/"
							+ l.pathname.split('/')[1];
						window.location.href = base_url
							+ "/dashboard/ThreatIntelExchange";
					}
				});

            } else if (response.inserted > 0 && response.updated > 0) {
               	swal({
					background: '#191c24',
					title: "Updated !",
					text: "Updated Successfully",
					type: "success",
					width: 300,
					height: 200,
					buttons: false,
					allowOutsideClick: false,
					preConfirm: function() {
						var l = window.location;
						var base_url = l.protocol + "//"
							+ l.host + "/"
							+ l.pathname.split('/')[1];
						window.location.href = base_url
							+ "/dashboard/ThreatIntelExchange";
					}
				});

            } else if((response.updated > 0 && response.inserted === 0)){
               	swal({
					background: '#191c24',
					title: "Duplicate !",
					text: "No new indicators found",
					type: "warning",
					width: 300,
					height: 200,
					buttons: false,
					allowOutsideClick: false,
					preConfirm: function() {
						var l = window.location;
						var base_url = l.protocol + "//"
							+ l.host + "/"
							+ l.pathname.split('/')[1];
						window.location.href = base_url
							+ "/dashboard/ThreatIntelExchange";
					}
				});
            }
        }
,
        error: function () {
            $("#intelLoader").hide();
           	swal({
				background: '#191c24',
				title: "Error!",
				text: "Server error occurred / Wrong API Key",
				type: "error",
				width: 300,
				height: 200,
				buttons: false,
				allowOutsideClick: false,
				preConfirm: function() {
					var l = window.location;
					var base_url = l.protocol + "//"
						+ l.host + "/"
						+ l.pathname.split('/')[1];
					window.location.href = base_url
						+ "/dashboard/ThreatIntelExchange";
				}
			});
        }
    });
}


function loadSTIXdata() {
//alert("stix");
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

    $.ajax({
        url: base_url + "/dashboard/getStixdata",
        type: "POST",
        dataType: "json"
    }).done(function (data) {

        // 🔁 Destroy existing table
        if ($.fn.DataTable.isDataTable('#stixTable')) {
            $('#stixTable').DataTable().destroy();
        }

        var table = $('#stixTable').DataTable({

            data: data,
            scrollX: true,
            pageLength: 10,
            lengthChange: false,

            columns: [
               
                { data: 'stixId' },
                { data: 'stixType' },
                { data: 'name' },
                { data: 'indicatorValue' },
                { data: 'indicatorType' },
                { data: 'source' },
                { data: 'confidence' },
                { data: 'severity' },
                { data: 'tlp' },
                { data: 'first_seen' },
                { data: 'last_seen' }
            ],


            columnDefs: [{
                targets: '_all',
                render: function (data) {
                    return (data === null || data === undefined || data === '' || data === 'NA')
                        ? 'NA'
                        : data;
                }
            }],

            dom: 'Bfrtip',
            fixedColumns: true,
            buttons: [

                /* COPY */
                {
                    extend: 'copy',
                    title: 'STIX_Intel_Feeds',
                    exportOptions: {
                        columns: ':visible',
                        search: 'applied',
                        order: 'applied'
                    }
                },

                /* PRINT */
                {
                    extend: 'print',
                    title: 'STIX_Intel_Feeds',
                    exportOptions: {
                        //columns: ':not(:nth-child(9)):not(:nth-child(10))',
                        search: 'applied',
                        order: 'applied'
                    },
                    customize: function (win) {

                        $(win.document.body).find('table').css({
                            'font-size': '10px',
                            'width': '100%',
                            'table-layout': 'fixed',
                            'word-wrap': 'break-word'
                        });

                        $(win.document.body).find('table td, table th').css({
                            'white-space': 'normal',
                            'word-wrap': 'break-word',
                            'overflow-wrap': 'break-word'
                        });

                        $(win.document.body).find('h1').css('text-align', 'center');
                    }
                },

                /* EXCEL */
                {
                    extend: 'excel',
                    title: 'STIX_Intel_Feeds',
                    exportOptions: {
                       // columns: ':not(:nth-child(9)):not(:nth-child(10))',
                        search: 'applied',
                        order: 'applied'
                    }
                },

                /* CSV */
                {
                    extend: 'csv',
                    title: 'STIX_Intel_Feeds',
                    exportOptions: {
                       // columns: ':not(:nth-child(9)):not(:nth-child(10))',
                        order: 'applied'
                    }
                },

                /* JSON */
                {
                    text: 'JSON',
                    className: 'btn btn-primary m-t-10',
                    action: function (e, dt, button, config) {
                        var data = dt.buttons.exportData();
                        $.fn.dataTable.fileSave(
                            new Blob([JSON.stringify(data)]),
                            'STIX_Intel_Feeds.json'
                        );
                    }
                },

                /* RAW */
                {
                    text: 'RAW',
                    className: 'btn btn-primary m-t-10',
                    action: function (e, dt, button, config) {
                        var data = dt.buttons.exportData();
                        $.fn.dataTable.fileSave(
                            new Blob([JSON.stringify(data)]),
                            'STIX_Intel_Feeds.txt'
                        );
                    }
                },

                /* PDF */
                {
                    extend: 'pdfHtml5',
                    text: 'PDF',
                    className: 'btn btn-primary m-t-10',
                    filename: 'STIX_Intel_Feeds',
                    orientation: 'landscape',
                    pageSize: 'A4',

                    customize: function (doc) {

                        doc.content.splice(0, 1);
                        doc.pageMargins = [5, 60, 5, 40];
                        doc.defaultStyle.fontSize = 7;
                        doc.defaultStyle.alignment = 'center';
                        doc.styles.tableHeader.alignment = 'center';
                        doc.styles.tableHeader.fontSize = 8;

                        doc.content[0].table.widths = [
                            "7%", "7%", "7%", "7%", "7%", "7%",
                            "7%", "7%", "7%", "7%", "7%", "7%"
                        ];

                        var objLayout = {};
                        objLayout['hLineWidth'] = function () { return 0.5; };
                        objLayout['vLineWidth'] = function () { return 0.5; };
                        objLayout['hLineColor'] = function () { return '#aaa'; };
                        objLayout['vLineColor'] = function () { return '#aaa'; };
                        objLayout['paddingLeft'] = function () { return 4; };
                        objLayout['paddingRight'] = function () { return 4; };

                        doc.content[0].layout = objLayout;
                    },

                    exportOptions: {
                        //columns: ':not(:nth-child(9)):not(:nth-child(10))',
                        search: 'applied',
                        order: 'applied'
                    }
                },

                /* COLUMN VISIBILITY */
                {
                    extend: 'colvis'
                }
            ]

      /*      buttons: [
                { extend: 'copy', title: 'STIX_Intel_Feeds' },
                { extend: 'csv', title: 'STIX_Intel_Feeds' },
                { extend: 'excel', title: 'STIX_Intel_Feeds' },
                { extend: 'pdf', title: 'STIX_Intel_Feeds' },
                { extend: 'print', title: 'STIX_Intel_Feeds' },

                // ⭐ JSON EXPORT
                {
                    text: 'JSON',
                    action: function (e, dt) {
                        var json = JSON.stringify(
                            dt.rows({ search: 'applied' }).data().toArray(),
                            null,
                            2
                        );
                        downloadFile(json, 'stix_intel_feeds.json', 'application/json');
                    }
                },

                // ⭐ XML EXPORT
                {
                    text: 'XML',
                    action: function (e, dt) {
                        exportTableToXML(dt, 'STIX_Intel_Feeds.xml');
                    }
                }
            ]*/,

            language: {
                search: "Search:"
            }
        });

        table.buttons().container()
            .appendTo('#stixTable_wrapper .col-md-6:eq(0)');
    });
}

