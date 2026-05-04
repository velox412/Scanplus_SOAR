$(document).ready(function () {

    //alert("hello");

    $("#importIntelBtn").click(function () {

        var fileInput = document.getElementById("intelFile");
        if (!fileInput.files.length) {
            // swal("Error", "Please select a file", "error");
             
            	swal({
 				background: '#191c24',
 				title: "Error!",
 				text: "Please select a file",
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
 						+ "/dashboard/ImportIntelFeeds";
 				}
 			});
             return;
         }
        if (!fileInput.files.length) {
           	swal({
				background: '#191c24',
				title: "Warning!",
				text: "Please select a file",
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
						+ "/dashboard/ImportIntelFeeds";
				}
			});
   
            return;
        }
        
        var format = $("input[name='importFormat']:checked").val();
        var source = $("#intelSource").val();   // ✅ ADDED
        var file = fileInput.files[0];
        
        var fileName = file.name.toLowerCase();

        if (format === "JSON" && !fileName.endsWith(".json")) {

           	swal({
				background: '#191c24',
				title: "Error!",
				text: "Please upload an JSON file",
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
						+ "/dashboard/ImportIntelFeeds";
				}
			});
            return;
        }
        if (format === "XML" && !fileName.endsWith(".xml")) {

           	swal({
				background: '#191c24',
				title: "Error!",
				text: "Please upload an XML file",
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
						+ "/dashboard/ImportIntelFeeds";
				}
			});

            return;
        }


        if (format === "CSV" && !fileName.endsWith(".csv")) {
           	swal({
				background: '#191c24',
				title: "Error!",
				text: "Please upload an CSV file",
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
						+ "/dashboard/ImportIntelFeeds";
				}
			});

            return;
        }

        var formData = new FormData();
        formData.append("file", file);            // ✅ MATCH CONTROLLER
        formData.append("format", format);        // ✅ MATCH CONTROLLER
        formData.append("source", source);        // ✅ ADDED
        console.log("📤 SENDING AJAX", {
            file: file.name,
            format: format,
            source: source
        });
        
        // 🔄 SHOW LOADER
        $("#intelLoader").show();
        
        var l = window.location;
        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

        $.ajax({
            type: "POST",
            url: base_url + "/dashboard/importIntelFeed",
            data: formData,
            processData: false,
            contentType: false,
            success: function (response) {
            	//alert(JSON.stringify(response));
                // 🔄 HIDE LOADER
                $("#intelLoader").hide();

                if (response === "success") {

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
								+ "/dashboard/ImportIntelFeeds";
						}
					});

                }else if (response === "partial") {

                	swal({
						background: '#191c24',
						title: "updated !",
						text: "Missing data inserted from existing file",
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
								+ "/dashboard/ImportIntelFeeds";
						}
					});

                } else if (response === "duplicate") {

                	swal({
						background: '#191c24',
						title: "Duplicate !",
						text: "Record Already Exists!",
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
								+ "/dashboard/ImportIntelFeeds";
						}
					});

                } 
                
                else {
                 	swal({
						background: '#191c24',
						title: "Error!",
						text: "Import failed. Please check file content",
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
								+ "/dashboard/ImportIntelFeeds";
						}
					});
                }
            }
        ,
        error: function () {
            // 🔄 HIDE LOADER
            $("#intelLoader").hide();

    swal({
        background: '#191c24',
        title: "Error!",
        text: "Server error occurred ❌",
        type: "error",
        width: 300,
        height: 200,
        showConfirmButton: false,
        allowOutsideClick: false
    });

    setTimeout(function () {
        swal.close();
    }, 2000);
}

        });
    });

    loadIntelFeeds();
});


$(document).on('change', '.custom-file-input', function () {
    let fileName = $(this).val().split('\\').pop();
    $(this).next('.custom-file-label').addClass("selected").html(fileName);
});



function loadIntelFeeds() {
	//alert("fedss");
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

    $.ajax({
        url: base_url + "/dashboard/getIntelFeeds",
        type: "POST",
        dataType: "json"
    }).done(function (data) {
    	//alert(JSON.stringify(data));
        if ($.fn.DataTable.isDataTable('#intelFeedTable')) {
            $('#intelFeedTable').DataTable().destroy();
        }

        var table = $('#intelFeedTable').DataTable({

            data: data,
            scrollX: true,
            pageLength: 10,
            lengthChange: false,

            columns: [
                { data: 'source' },
                { data: 'intelCategory' },
                { data: 'indicatorValue' },
                { data: 'indicatorType' },
                { data: 'severity' },
                { data: 'confidence' },
                { data: 'firstSeen' },
                { data: 'lastSeen' },
                { data: 'ingestedAt' }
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

            buttons: [
                { extend: 'copy', title: 'Intel_Feeds' },
                { extend: 'csv', title: 'Intel_Feeds' },
                { extend: 'excel', title: 'Intel_Feeds' },
                { extend: 'pdf', title: 'Intel_Feeds' },
                { extend: 'print', title: 'Intel_Feeds' },

                // ⭐ CUSTOM JSON EXPORT
                {
                    text: 'JSON',
                    action: function (e, dt, button, config) {
                        var json = JSON.stringify(dt.rows({ search: 'applied' }).data().toArray(), null, 2);
                        downloadFile(json, 'intel_feeds.json', 'application/json');
                    }
                },

                // ⭐ CUSTOM XML EXPORT
                {
                    text: 'XML',
                    action: function (e, dt) {
                        exportTableToXML(dt, 'Intel_Feeds.xml');
                    }
                }

            ],

            language: {
                search: "Search:"
            }
        });

        table.buttons().container()
            .appendTo('#intelFeedTable_wrapper .col-md-6:eq(0)');
    });
}

function downloadFile(content, fileName, contentType) {
    var blob = new Blob([content], { type: contentType });
    var url = URL.createObjectURL(blob);

    var a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}



function exportTableToXML(dt, filename) {

    var data = dt.rows({ search: 'applied' }).data().toArray();

    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<intelFeeds>\n';

    data.forEach(row => {
        xml += '  <intelFeed>\n';
        xml += `    <source>${row.source || 'NA'}</source>\n`;
        xml += `    <category>${row.intelCategory || 'NA'}</category>\n`;
        xml += `    <indicator>${row.indicatorValue || 'NA'}</indicator>\n`;
        xml += `    <type>${row.indicatorType || 'NA'}</type>\n`;
        xml += `    <severity>${row.severity || 'NA'}</severity>\n`;
        xml += `    <confidence>${row.confidence || 'NA'}</confidence>\n`;
        xml += `    <firstSeen>${row.firstSeen || 'NA'}</firstSeen>\n`;
        xml += `    <lastSeen>${row.lastSeen || 'NA'}</lastSeen>\n`;
        xml += `    <ingestedAt>${row.ingestedAt || 'NA'}</ingestedAt>\n`;
        xml += '  </intelFeed>\n';
    });

    xml += '</intelFeeds>';

    var blob = new Blob([xml], { type: 'application/xml' });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
}



