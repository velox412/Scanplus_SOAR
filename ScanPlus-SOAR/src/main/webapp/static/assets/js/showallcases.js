window.onload = function() {
    showallcasess("all");
};

function onclickseverity(severitytag) {
    showallcasess(severitytag);
}

function showallcasess(severitytag) {
    const l = window.location;
    const base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    const serviceUrl = base_url + "/dashboard/showallrules";

    $.ajax({
        type: 'GET',
        url: serviceUrl,
        dataType: 'JSON',
        data: 'severitytag=' + severitytag,
    }).done(function(data) {
        let finalhtml = "";
        for (let i = 0; i < data.length; i++) {
            const SR_NO = data[i].SR_NO;
            const severity = data[i].severity;
            const rule_name = data[i].rule_name;
            const assignPlaybook = data[i].assignPlaybook;
            const playbook = data[i].playbook;
            const capitalizedSeverity = severity ? severity.charAt(0).toUpperCase() + severity.slice(1) : "Unknown";

            let html = '<div class="col-md-3 mb-4 item-to-filter">';
            html += '<div class="card" style="width: 100%; border: 1px solid #58587f">';

            if (severity === "high") {
                html += '<div class="card-header" style="height: 70px; background: linear-gradient(90deg,#f5700c,#fb9600);">';
            } else if (severity === "medium") {
                html += '<div class="card-header" style="height: 70px;background: linear-gradient(90deg, #b5a51d, #8e732d);">';
            } else if (severity === "low") {
                html += '<div class="card-header" style="height: 70px;background: linear-gradient(90deg, #163717, #487e4b);">';
            } else if (severity === "critical") {
                html += '<div class="card-header" style="height: 70px;background: linear-gradient(90deg, #8b0f0c, #c55755);">';
            } else {
                html += '<div class="card-header" style="height: 70px; background: linear-gradient(90deg,#ffffff,#eeeeee);">';
            }

            html += `<span>Rule Name: <a href="#" style="color:#ffffff;" data-toggle="modal" title="View Cases" onclick="viewcaseinfo('${rule_name}')">${rule_name}</a></span>`;
            html += '</div>';
            html += '<div class="card-body" style="padding: 16px; color: white;">';
            html += '<div class="row">';
            html += '<div class="col-md-4 text-center">';
            html += `<h2 style="font-size: 15px; margin: 0;">${capitalizedSeverity}</h2>`;
            html += '<small>Severity</small>';
            html += '</div>';
            html += '<div class="col-md-8">';
            html += '<span style="font-size: 20px; font-weight: bold;">Rule#: </span>';
            html += `<span style="font-size: 18px; cursor: pointer;" title="add Configured" onclick="AssignToPlaybook1('${SR_NO}', '${rule_name}')">${SR_NO}</span><br>`;

            /* ------------ CHANGE DONE HERE ONLY ------------ */
            html += `<span style="font-size: 12px; font-weight: bold;" title="assign Playbook">Assign Playbook: </span>`;
            /* ------------------------------------------------ */

            html += `<span style="font-size: 12px;">${assignPlaybook}</span><br>`;
            html += `<span style="font-size: 12px; font-weight: bold; cursor: pointer;" title="Not Configured" onclick="NotConfigured('${SR_NO}', '${playbook}')">Playbook: </span>`;
            html += `<span style="font-size: 12px;">${playbook}</span>`;
            html += '</div></div></div></div></div>';
            finalhtml += html;
        }

        document.getElementById("allcases_data_div").innerHTML = finalhtml;
        initializeSearch();
    });

    $('#headerspinner').hide();
}


function initializeSearch() {
    const searchInput = document.querySelector('.search-menu-box');
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        document.querySelectorAll('.item-to-filter').forEach(item => {
            item.style.display = item.textContent.toLowerCase().includes(query) ? 'block' : 'none';
        });
    });
}

let selectedSrNo = "";
let selectedRuleName = "";
let selectedPlaybook = "";

function AssignPlaybook(name) {
    const base_url = location.protocol + "//" + location.host + "/" + location.pathname.split('/')[1];
    window.location.href = base_url + "/Playbook/casenameData/" + name;
}

function NotConfigured(srno, playbook) {
    $('#notConfigured').modal("show");
    selectedSrNo = srno;
    selectedPlaybook = playbook;
}

$('#submit-notconfigured').click(function() {
    submitNotConfiguredPlaybook(selectedSrNo, selectedPlaybook);
});

function submitNotConfiguredPlaybook(selectedSrNo, selectedPlaybook) {
    const base_url = location.protocol + "//" + location.host + "/" + location.pathname.split('/')[1];
    const url = base_url + "/Playbook/saveNotConfiguredPlaybook";

    $.ajax({
        type: 'POST',
        url: url,
        data: "srno=" + selectedSrNo + "&playbook=" + $('#notconfigur').val(),
    }).done(function() {
        Swal.fire({
            icon: 'success',
            title: 'Success!',
            text: 'Not Configured Playbook',
            background: '#191c24',
            color: '#fff',
            confirmButtonColor: '#28a745'
        }).then(() => {
            window.location.href = base_url + "/Playbook/ShowAllCases";
        });
    });
}

// === ASSIGN PLAYBOOK MODAL LOGIC ===
function AssignToPlaybook1(srno, ruleName) {
    selectedSrNo = srno;
    selectedRuleName = ruleName;

    $('#assignToPlaybook1').modal('show');
    $('#assignToPlaybook1').off('shown.bs.modal').on('shown.bs.modal', function () {
        document.getElementById('alertName').textContent = ruleName;
        listingPlaybookName();
    });
}

function listingPlaybookName() {
    const base = location.protocol + "//" + location.host + "/" + location.pathname.split('/')[1];
    const url = base + "/Playbook/getPlaybook";

    $.ajax({
        type: 'GET',
        url: url,
        success: function (data1) {
            const $temp = $('<div>').html(data1);
            const options = $temp.find('option');

            let html = '';
            options.each(function () {
                const val = $(this).val();
                const text = $(this).text();
                html += `<div class="playbook-item">
                            <input type="checkbox" value="${val}" id="pb_${val}">
                            <label for="pb_${val}" style="margin:0; cursor:pointer; width:100%; color:#ccc;">${text}</label>
                         </div>`;
            });

            $("#playbook1").html(html);
            clearSearch(); // Reset search + uncheck all
        },
        error: function () {
            Swal.fire('Error', 'Failed to load playbooks', 'error');
        }
    });
}

function filterPlaybooks() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    document.querySelectorAll('#playbook1 .playbook-item').forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(input) ? '' : 'none';
    });
}

function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    const checkboxes = document.querySelectorAll('#playbook1 input[type="checkbox"]');
    const items = document.querySelectorAll('#playbook1 .playbook-item');

    searchInput.value = '';
    checkboxes.forEach(cb => cb.checked = false);
    items.forEach(item => item.style.display = '');
}

$(document).on('click', '#submit-action12', function () {
    const selected = [];
    $('#playbook1 input[type="checkbox"]:checked').each(function () {
        selected.push($(this).val());
    });

    if (selected.length === 0) {
        Swal.fire({
            icon: 'warning',
            title: 'No Selection',
            text: 'Please select at least one playbook.',
            background: '#191c24',
            color: '#fff',
            confirmButtonColor: '#dc3545'
        });
        return;
    }

    submitAssignPlaybook1(selectedSrNo, selected.join(','));
});

function submitAssignPlaybook1(selectedSrNo, playbookIds) {
    const base = location.protocol + "//" + location.host + "/" + location.pathname.split('/')[1];
    const url = base + "/Playbook/saveAssignPlaybook";
	//alert("inside the submit");
    $.ajax({
        type: 'POST',
        url: url,
        data: {
			
            click_srno: selectedSrNo,
            playbook: playbookIds,
            assignPlaybook: "Configured"
        },
        success: function () {
			//alert("inside the submit");
            Swal.fire({
                icon: 'success',
                title: 'Success!',
                text: 'Playbook(s) assigned successfully.',
                showConfirmButton: true,           // SHOW OK BUTTON
                confirmButtonText: 'OK',
                confirmButtonColor: '#28a745',
                allowOutsideClick: false,
                allowEscapeKey: false,
                customClass: {
                    popup: 'swal-clean-popup',
                    icon: 'swal-success-icon-only'
                }
            }).then((result) => {
                if (result.isConfirmed) {
                    $('#assignToPlaybook1').modal('hide');
                    window.location.href = base + "/Playbook/ShowAllCases";
                }
            });
        },
        error: function () {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Failed to assign playbook.',
                confirmButtonText: 'OK',
                confirmButtonColor: '#dc3545',
                customClass: {
                    popup: 'swal-clean-popup'
                }
            });
        }
    });
}