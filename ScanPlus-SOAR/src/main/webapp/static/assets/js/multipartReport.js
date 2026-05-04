var l = window.location;
var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
console.log("BASE URL SET =", base_url);


let multiLogoBase64 = "";   // GLOBAL — now accessible everywhere

$(document).ready(function () {

    // ===============================
    // Action Report columns
    // ===============================
    const actionColumns = [
        "Action",
        "Reason",
        "Suspicious",
        "TimeStamp",
        "Status",
        "Host IP",
        "Action Type",
        "Closure Time"
    ];

    // ===============================
    // SLA Report columns
    // ===============================
    const slaColumns = [
        "ID",
        "Index ID",
        "Action",
        "Type Rule",
        "Action Type",
        "Creation Time",
        "Response Time",
        "Closure Time",
        "IP Address",
        "SLA Status",
        "Severity"
    ];
    
    const periodicColumns = [
        "ID",
        "Report Name",
        "Report Type",
        "Schedule Time",
        "Recipient Name",
        "Recipient Email",
        "Status",
        "Created At",
        "Updated At"
    ];

    // ===============================
    // Initialize Bootstrap Multiselect
    // ===============================
    function initColumnMultiselect() {

        setTimeout(function () {

            // Remove leftover wrapper
            $("#actionColumnSelect").next(".btn-group").remove();

            // Destroy old instance
            if ($("#actionColumnSelect").data("multiselect")) {
                $("#actionColumnSelect").multiselect("destroy");
            }

            // Rebuild new instance
            $("#actionColumnSelect").multiselect({
                includeSelectAllOption: true,
                enableFiltering: true,
                enableCaseInsensitiveFiltering: true,
                buttonWidth: "100%",
                maxHeight: 300,
                numberDisplayed: 3,
                nonSelectedText: "Select Columns",
                selectAllText: "Select All",
                allSelectedText: "All Columns Selected",
                buttonClass: "btn btn-dark"
            });

        }, 150);
    }


    // ===============================
    // Report Type selection
    // ===============================
    $("#reportType").change(function () {
        let type = $(this).val();

        $("#columnDropdownBox").show();
        $("#actionColumnSelect").empty();

        if (type === "action") {
            actionColumns.forEach(col => {
                $("#actionColumnSelect").append(`<option value="${col}">${col}</option>`);
            });
        }

        if (type === "sla") {
            slaColumns.forEach(col => {
                $("#actionColumnSelect").append(`<option value="${col}">${col}</option>`);
            });
        }
        
        if (type === "periodic") {   // ⭐ NEW
            periodicColumns.forEach(col => {
                $("#actionColumnSelect").append(`<option value="${col}">${col}</option>`);
            });
        }
        initColumnMultiselect();
    });


    // ===============================
    // Column selection preview
    // ===============================
    $("#actionColumnSelect").on("change", function () {

        let selected = $(this).val();

        if (selected && selected.length > 0) {
            $("#columnPreviewBox").show();

            $("#selectedColumns").html(
                selected.map(s => `
                    <span class="badge badge-primary" 
                        style="background:#345; margin-right:5px; padding:5px 8px;">
                        ${s}
                    </span>
                `).join("")
            );
        } else {
            $("#selectedColumns").html("");
            $("#columnPreviewBox").hide();
        }
    });


    // ===============================
    // Logo Preview + Reinitialize dropdown
    // ===============================
    //let multiLogoBase64 = "";
    $("#orgLogoInput").change(function (e) {
        let file = e.target.files[0];
        if (!file) return;

        let reader = new FileReader();

        reader.onload = function (event) {
            $("#logoPreviewBox").html(
                `<img src="${event.target.result}" 
                   style="width:100%; height:100%; object-fit:contain;">`
            );
            // strip "data:image/png;base64," part
            multiLogoBase64 = event.target.result.split(",")[1] || "";
            initColumnMultiselect();
        };

        reader.readAsDataURL(file);
    });


    // ===============================
    // Fix dropdown disappearing issue
    // ===============================
    $(document).on("click", ".multiselect-container", function (e) {
        e.stopPropagation();
    });

    $(document).on("click", ".multiselect", function (e) {
        e.stopPropagation();
    });

});

$("#downloadPdfBtn").click(function () {

    let reportType = $("#reportType").val();
    let reportName = $("#reportType option:selected").text(); 
    let columns = $("#actionColumnSelect").val();

    if (!reportType) {
        alert("Please select report type");
        return;
    }

    if (!columns || columns.length === 0) {
        alert("Please select at least one column");
        return;
    }

    let url = base_url + "/dashboard/downloadPdf";
    console.log("PDF URL =", url);

    $.ajax({
        type: "POST",
        url: url,
        traditional: true,
        data: {
            "reportType": reportType,
            "reportName": reportName, 
            "columns[]": columns,
            "logoBase64": multiLogoBase64
        },
        xhrFields: { responseType: 'blob' },

        success: function (blob) {
            let a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = reportType.toUpperCase() + "_Report.pdf";
            a.click();
        },
        error: function (xhr) {
            console.error("PDF ERROR", xhr);
            alert("PDF Error");
        }
    });

});


$("#downloadCsvBtn").click(function () {

    let reportType = $("#reportType").val();
    let reportName = $("#reportType option:selected").text();
    let columns = $("#actionColumnSelect").val();

    if (!reportType) {
        alert("Please select report type");
        return;
    }

    if (!columns || columns.length === 0) {
        alert("Please select at least one column");
        return;
    }

    let url = base_url + "/dashboard/downloadCsv";
    console.log("CSV URL =", url);

    $.ajax({
        type: "POST",
        url: url,
        traditional: true,
        data: {
            "reportType": reportType,
            "reportName": reportName,
            "columns[]": columns
        },
        xhrFields: { responseType: "blob" },

        success: function (blob) {
            let a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = reportType.toUpperCase() + "_Report.csv";
            a.click();
        }
    });

});



