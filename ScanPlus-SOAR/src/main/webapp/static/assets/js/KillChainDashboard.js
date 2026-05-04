// Global Alert ID
//var ALERT_ID = "79ba3a197d68836bb8d19e9021704eeb8435c49ff1c4b1319f7ce9ac8c2c2267";

function getRuleIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('ruleId');
}

function getRuleNameFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('ruleName');
}

// Function to parse investigation content into sections
function parseInvestigationContent(content) {
    if (!content) {
        return {
            triage: 'No triage and analysis data available.',
            falsePositive: 'No false positive analysis available.',
            response: 'No response and remediation data available.'
        };
    }

    // Initialize sections
    let sections = {
        triage: '',
        falsePositive: '',
        response: ''
    };

    const contentStr = String(content);
    
    // Look for the main section headers
    const triageMatch = contentStr.match(/(## Triage and analysis[\s\S]*?)(?=### False Positive Analysis|## False Positive Analysis|### Response and Remediation|## Response and Remediation|$)/i);
    const falsePositiveMatch = contentStr.match(/(### False Positive Analysis[\s\S]*?)(?=### Response and Remediation|## Response and Remediation|$)/i);
    const responseMatch = contentStr.match(/(### Response and Remediation[\s\S]*?)$/i);

    // If we can't find the specific headers, try to split by the main titles
    if (triageMatch) {
        sections.triage = triageMatch[1].trim();
    } else {
        // Fallback: everything before "False Positive Analysis"
        const fpIndex = contentStr.toLowerCase().indexOf('false positive analysis');
        if (fpIndex > -1) {
            sections.triage = contentStr.substring(0, fpIndex).trim();
        } else {
            sections.triage = contentStr;
        }
    }

    if (falsePositiveMatch) {
        sections.falsePositive = falsePositiveMatch[1].trim();
        // Remove the "Response and Remediation" part if it exists in false positive
        const responseIndex = sections.falsePositive.toLowerCase().indexOf('response and remediation');
        if (responseIndex > -1) {
            sections.falsePositive = sections.falsePositive.substring(0, responseIndex).trim();
        }
    } else {
        // Fallback: look for "False Positive Analysis" section
        const fpStart = contentStr.toLowerCase().indexOf('false positive analysis');
        const responseStart = contentStr.toLowerCase().indexOf('response and remediation');
        
        if (fpStart > -1 && responseStart > -1) {
            sections.falsePositive = contentStr.substring(fpStart, responseStart).trim();
        } else if (fpStart > -1) {
            sections.falsePositive = contentStr.substring(fpStart).trim();
        } else {
            sections.falsePositive = 'No false positive analysis available.';
        }
    }

    if (responseMatch) {
        sections.response = responseMatch[1].trim();
    } else {
        // Fallback: look for "Response and Remediation" section
        const responseStart = contentStr.toLowerCase().indexOf('response and remediation');
        if (responseStart > -1) {
            sections.response = contentStr.substring(responseStart).trim();
        } else {
            sections.response = 'No response and remediation data available.';
        }
    }

    // Clean up the sections - remove markdown headers if they exist
    sections.triage = sections.triage.replace(/^## Triage and analysis\s*/i, '').trim();
    sections.falsePositive = sections.falsePositive.replace(/^### False Positive Analysis\s*/i, '').trim();
    sections.response = sections.response.replace(/^### Response and Remediation\s*/i, '').trim();

    return sections;
}


// Function to update status dropdown based on current status
function updateStatusDropdown(currentStatus) {
    console.log("Updating status dropdown with status:", currentStatus);
    
    var dropdownMenu = $('#statusDropdownMenu');
    dropdownMenu.empty();
    
    // Update status badge
    var statusBadge = $('#alert-status');
    statusBadge.removeClass('status-badge open closed');
    
    if (currentStatus === 'open') {
        console.log("Alert is open, showing Close option");
        statusBadge.addClass('status-badge open');
        dropdownMenu.append(`
            <a class="dropdown-item status-option" href="#" data-status="closed">
                <i class="fas fa-times-circle text-danger"></i> Close Alert
            </a>
        `);
    } else if (currentStatus === 'closed') {
        console.log("Alert is closed, showing Reopen option");
        statusBadge.addClass('status-badge closed');
        dropdownMenu.append(`
            <a class="dropdown-item status-option" href="#" data-status="open">
                <i class="fas fa-check-circle text-success"></i> Reopen Alert
            </a>
        `);
    } else {
        console.log("Unknown status, showing both options");
        statusBadge.text(currentStatus);
        dropdownMenu.append(`
            <a class="dropdown-item status-option" href="#" data-status="closed">
                <i class="fas fa-times-circle text-danger"></i> Close Alert
            </a>
            <a class="dropdown-item status-option" href="#" data-status="open">
                <i class="fas fa-check-circle text-success"></i> Reopen Alert
            </a>
        `);
    }
    
    // Add click handlers for status options
    $('.status-option').off('click').on('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        var newStatus = $(this).data('status');
        console.log("Status option clicked:", newStatus);
        updateAlertStatus(newStatus);
        
        // Close dropdown after selection
        $('#statusDropdown').dropdown('hide');
    });
}

// Function to update alert status using SweetAlert 1.x
// Function to update alert status using SweetAlert 1.x
// Function to update alert status using SweetAlert 1.x - SIMPLIFIED VERSION
function updateAlertStatus(newStatus) {
    swal({
        title: "Confirm Status Change",
        text: "You are about to change the alert status to " + newStatus.toUpperCase() + ".",
        type: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, Update Status",
        cancelButtonText: "Cancel",
        confirmButtonColor: "#27ae60",
        cancelButtonColor: "#6c757d",
        allowOutsideClick: false
    }, function(isConfirm) {
        if (isConfirm) {
            // User confirmed, proceed with AJAX
            const l = window.location;
            const base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
            const serviceUrl = base_url + "/kill/UpdateAlertStatus";

            // Show loading
            swal({
                title: "Updating...",
                text: "Please wait",
                type: "info",
                showConfirmButton: false,
                allowOutsideClick: false
            });

            $.ajax({
                url: serviceUrl,
                type: 'POST',
                data: {
                    alertId: ALERT_ID,
                    status: newStatus
                },
                dataType: 'json',
                success: function(resp) {
                    if (resp.success) {
                        // Update UI
                        $('#alert-status').text(newStatus);
                        updateStatusDropdown(newStatus);
                        
                        // Success
                        swal({
                            title: "Success!",
                            text: "Status updated to " + newStatus.toUpperCase(),
                            type: "success",
                            timer: 2000,
                            showConfirmButton: false
                        });
                    } else {
                        swal("Error", resp.error || "Update failed", "error");
                    }
                },
                error: function() {
                    swal("Error", "Network error. Please try again.", "error");
                }
            });
        }
    });
}

// Function to show status update messages using SweetAlert 1.x - FIXED
function showStatusUpdateMessage(message, type) {
    if (type === 'success') {
        swal({
            title: "Success",
            text: message,
            type: "success",
            timer: 3000,
            showConfirmButton: false
        });
    } else {
        swal({
            title: "Error",
            text: message,
            type: "error",
            confirmButtonText: "OK"
        });
    }
}

// Function to update Threat Intel tab with TIP fields
function updateThreatIntelData(threatIntelData) {
    if (!threatIntelData) {
        console.log('No threat intel data available');
        return;
    }

    console.log('Updating threat intel data:', threatIntelData);
    
    // Update each field with proper formatting
    updateThreatIntelField('threat-indicator', threatIntelData.indicator, 'indicator');
    updateThreatIntelField('threat-score', threatIntelData.score, 'score');
    updateThreatIntelField('threat-source', threatIntelData.source, 'source');
}

// Helper function to update threat intel fields with proper formatting
function updateThreatIntelField(elementId, value, type) {
    const element = document.getElementById(elementId);
    if (!element) {
        console.warn(`Element with id ${elementId} not found`);
        return;
    }

    if (value === null || value === undefined || value === '' || value === 'NA') {
        element.textContent = '—';
        element.className = 'detail-value';
        return;
    }

    switch (type) {
        case 'indicator':
            element.textContent = value;
            element.className = 'detail-value indicator-value';
            break;

        case 'score':
            element.textContent = value;
            element.className = `detail-value threat-score ${getScoreClass(value)}`;
            break;

        case 'source':
            element.textContent = value;
            element.className = `detail-value source-badge ${getSourceClass(value)}`;
            break;

        default:
            element.textContent = value;
    }
}

// Helper function to get score CSS class
function getScoreClass(score) {
    if (typeof score === 'number') {
        if (score >= 80) return 'high';
        if (score >= 50) return 'medium';
        if (score >= 20) return 'low';
        return 'info';
    }
    
    // Handle string scores
    if (typeof score === 'string') {
        const scoreLower = score.toLowerCase();
        if (scoreLower.includes('high') || scoreLower.includes('critical')) return 'high';
        if (scoreLower.includes('medium')) return 'medium';
        if (scoreLower.includes('low')) return 'low';
        return 'info';
    }
    
    return 'info';
}

// Helper function to get source CSS class
function getSourceClass(source) {
    if (!source) return 'custom';
    
    const sourceLower = source.toLowerCase();
    if (sourceLower.includes('crowdstrike')) return 'crowdstrike';
    if (sourceLower.includes('virustotal')) return 'virustotal';
    if (sourceLower.includes('alienvault')) return 'alienvault';
    if (sourceLower.includes('emerging') || sourceLower.includes('et')) return 'emerging-threats';
    if (sourceLower.includes('tip') || sourceLower.includes('threat')) return 'threat-intel';
    return 'custom';
}

function loadKillChainAlert() { 
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/kill/KillChainData";

    $('#headerspinner6').show();

    $.ajax({
        url: serviceUrl,
        type: 'POST',
        dataType: 'json',
        data: 'mainId=' + ALERT_ID,
        cache: false
    })
    .done(function(data) {
        $('#headerspinner6').hide();

        if (data.error) {
            // Using SweetAlert 1.x for error
            swal({
                title: "Error",
                text: data.error,
                type: "error"
            });
            return;
        }

        console.log("Alert data loaded:", data);

        // === Render Alert Header ===
        $('#alert-title').text(data.basic_alert_info.rule_name || "Unknown Rule");
        $('#alert-id-display').text("ID: " + data.alert_id);
        var severityBadge = $('#severity-badge');
        severityBadge.text(data.basic_alert_info.alert_severity)
                     .removeClass('high medium low')
                     .addClass(data.basic_alert_info.alert_severity);

        // === Meta Info ===
        var currentStatus = data.basic_alert_info.workflow_status;
        console.log("Current alert status:", currentStatus);
        $('#alert-status').text(currentStatus);
        
        updateStatusDropdown(currentStatus);
        
        $('#alert-timestamp').text(formatDate(data.timestamps.last_detected));
        $('#alert-host').text(data.basic_alert_info.host_name);
        $('#alert-user').text(data.basic_alert_info.user_name);
        $('#alert-ip').text(data.basic_alert_info.logger_ip);

        // === Overview Tab ===
        $('#alert-description-text').html(
            data.triage_and_analysis.triage_and_analysis.replace(/\n/g, '<br>')
        );
        
        // === Alert Details ===
        $('#detail-alert-reason').text(data.basic_alert_info.alert_reason || 'NA');
        $('#detail-rule-description').text(data.basic_alert_info.rule_description || 'NA');
        $('#detail-event-module').text(data.basic_alert_info.event_module || 'NA');
        $('#detail-os-type').text(data.basic_alert_info.os_type || 'NA');
        $('#detail-os-name').text(data.basic_alert_info.os_name || 'NA');
        $('#detail-event-type').text(data.basic_alert_info.event_type || 'NA');
        $('#detail-risk-score').text(data.basic_alert_info.risk_score || 'NA');
        $('#detail-event-action').text(data.basic_alert_info.event_action || 'NA');

        // === Hash IOC Info Tab ===
        // FIXED: Use the correct field mappings from Elasticsearch
        $('#hash-md5').text(data.hash_ioc_info.process_md5_hash || 'NA');
        $('#hash-sha256').text(data.hash_ioc_info.process_sha256_hash || 'NA');
        $('#hash-command-line').text(data.process_execution_chain.child_process.command_line || 'NA');

        // Format IP addresses - Check if available in different locations
        var ipAddresses = data.hash_ioc_info.ip_addresses || 
                         data.basic_alert_info.logger_ip || 
                         'NA';
        
        if (Array.isArray(ipAddresses)) {
            $('#hash-ip-addresses').html(ipAddresses.map(ip => `<span class="badge badge-secondary">${ip}</span>`).join(' '));
        } else if (ipAddresses !== 'NA') {
            $('#hash-ip-addresses').html(`<span class="badge badge-secondary">${ipAddresses}</span>`);
        } else {
            $('#hash-ip-addresses').text('NA');
        }

        // Format domains - Check if available in different locations
        var domains = data.hash_ioc_info.domains || 'NA';
        if (Array.isArray(domains)) {
            $('#hash-domains').html(domains.map(domain => `<span class="badge badge-info">${domain}</span>`).join(' '));
        } else {
            $('#hash-domains').text(domains || 'NA');
        }

        // Format registry keys - Check if available in different locations
        var registryKeys = data.hash_ioc_info.registry_keys || 'NA';
        if (Array.isArray(registryKeys)) {
            $('#hash-registry-keys').html(registryKeys.map(key => `<div class="registry-key">${key}</div>`).join(''));
        } else {
            $('#hash-registry-keys').text(registryKeys || 'NA');
        }

        // === Process Tree ===
        var container = $('#process-tree-container');
        container.empty();

        var processes = [
            {
                type: 'parent',
                name: data.process_execution_chain.parent_process.name,
                pid: data.process_execution_chain.parent_process.pid,
                cmd: data.process_execution_chain.parent_process.command_line
            },
            {
                type: 'current',
                name: data.process_execution_chain.child_process.name,
                pid: data.process_execution_chain.child_process.pid,
                cmd: data.process_execution_chain.child_process.command_line
            }
        ];

        processes.forEach(function(p, i) {
            var nodeHtml = `
                <div class="process-node ${p.type}">
                    <div class="process-icon"><i class="fas fa-cog"></i></div>
                    <div class="process-info">
                        <div class="process-name">${p.name || 'NA'} (PID: ${p.pid || 'NA'})</div>
                        <div class="process-cmd">${p.cmd || 'NA'}</div>
                    </div>
                </div>`;
            container.append(nodeHtml);

            if (i < processes.length - 1) {
                container.append('<div class="tree-connector"></div>');
            }
        });

        // === Investigation Tab ===
        const investigationSections = parseInvestigationContent(data.triage_and_analysis.triage_and_analysis);

        $('#investigation-content').html(`
            <div class="investigation-section">
                <h3 style="color: var(--accent-color);"><i class="fas fa-search"></i> Triage and Analysis</h3>
                <div class="section-content">
                    <p>${investigationSections.triage.replace(/\n/g, '<br>')}</p>
                </div>
            </div>
            
            <div class="investigation-section">
                <h3	style="color: var(--accent-color);"><i class="fas fa-filter"></i> False Positive Analysis</h3>
                <div class="section-content">
                    <p>${investigationSections.falsePositive.replace(/\n/g, '<br>')}</p>
                </div>
            </div>
            
            <div class="investigation-section">
                <h3	style=" color: var(--accent-color);"><i class="fas fa-wrench"></i> Response and Remediation</h3>
                <div class="section-content">
                    <p>${investigationSections.response.replace(/\n/g, '<br>')}</p>
                </div>
            </div>
        `);

        // Add CSS for investigation sections if not already added
        if (!$('#investigation-styles').length) {
            $('head').append(`
            <style id="investigation-styles">
            .investigation-section {
                margin-bottom: 2rem;
                border: 1px solid #2d3748;
                border-radius: 8px;
                overflow: hidden;
            }

            .investigation-section h3 {
                background: linear-gradient(135deg, #2d3748 0%, #4a5568 100%);
                color: #ffffff;
                padding: 12px 16px;
                margin: 0;
                font-size: 16px;
                border-bottom: 1px solid #2d3748;
            }

            .investigation-section h3 i {
                margin-right: 8px;
                color: #63b3ed;
            }

            .section-content {
                padding: 16px;
                background: #1a202c;
                color: #e2e8f0;
            }

            .section-content p {
                margin: 0;
                line-height: 1.6;
                white-space: pre-line;
            }
            </style>
            `);
        }

        // === MITRE Mapping ===
        var mitre = data.mitre_attack_mapping;
        var mitreHtml = '';
        
        if (mitre.tactics && mitre.tactics.length > 0) {
            mitre.tactics.forEach(function(tactic, index) {
                if (tactic.id !== 'NA' && tactic.name !== 'NA') {
                    var tacticLink = tactic.reference || `https://attack.mitre.org/tactics/${tactic.id}/`;
                    mitreHtml += `
                        <div class="mitre-row">
                            <span class="mitre-label">Tactic ${index + 1}</span>
                            <span class="mitre-value">
                                <a href="${tacticLink}" target="_blank" class="mitre-link">
                                    <i class="fas fa-external-link-alt mitre-icon"></i>
                                    ${tactic.name} (${tactic.id})
                                </a>
                            </span>
                        </div>`;
                }
            });
        } else {
            mitreHtml += `<div class="mitre-row"><span class="mitre-value">No MITRE tactics found</span></div>`;
        }
        
        if (mitre.techniques && mitre.techniques.length > 0) {
            mitre.techniques.forEach(function(technique, index) {
                if (technique.id !== 'NA' && technique.name !== 'NA') {
                    var techniqueLink = technique.reference || `https://attack.mitre.org/techniques/${technique.id}/`;
                    mitreHtml += `
                        <div class="mitre-row">
                            <span class="mitre-label">Technique ${index + 1}</span>
                            <span class="mitre-value">
                                <a href="${techniqueLink}" target="_blank" class="mitre-link">
                                    <i class="fas fa-external-link-alt mitre-icon"></i>
                                    ${technique.name} (${technique.id})
                                </a>
                            </span>
                        </div>`;
                }
            });
        }
        
        if (mitre.subtechniques && mitre.subtechniques.length > 0) {
            mitre.subtechniques.forEach(function(subtechnique, index) {
                if (subtechnique.id !== 'NA' && subtechnique.name !== 'NA') {
                    var subtechniqueLink = subtechnique.reference || `https://attack.mitre.org/techniques/${subtechnique.id.replace('.', '/')}/`;
                    mitreHtml += `
                        <div class="mitre-row">
                            <span class="mitre-label">Subtechnique ${index + 1}</span>
                            <span class="mitre-value">
                                <a href="${subtechniqueLink}" target="_blank" class="mitre-link">
                                    <i class="fas fa-external-link-alt mitre-icon"></i>
                                    ${subtechnique.name} (${subtechnique.id})
                                </a>
                            </span>
                        </div>`;
                }
            });
        }
        
        $('#mitre-details').html(mitreHtml);

        // === Threat Intel Tab ===
        const threat = data.threat || {};
        const safe = (val) => (val === null || val === undefined || val === "" || val === "NA") ? "—" : val;

        $('#threat-indicator').text(safe(threat.attack_ids));
        $('#threat-source').text(safe(threat.source));

        const score = safe(threat.risk_score);
        $('#threat-score').text(score === "—" ? "—" : score)
                          .removeClass('high medium low')
                          .addClass(score >= 80 ? 'high' : score >= 50 ? 'medium' : score >= 20 ? 'low' : '');

        // === Highlight MITRE Tactics ===
        $('.mitre-tactics li').removeClass('active');
        if (mitre.tactics && mitre.tactics.length > 0) {
            mitre.tactics.forEach(function(tactic) {
                if (tactic.name !== 'NA') {
                    $('.mitre-tactics li').each(function() {
                        if ($(this).text().includes(tactic.name)) {
                            $(this).addClass('active');
                        }
                    });
                }
            });
        }

        // === Open Overview Tab by Default ===
        $('.tab').removeClass('active');
        $('.tab-pane').removeClass('active');
        $('.tab[data-tab="overview"]').addClass('active');
        $('#overview').addClass('active');
    })
    .fail(function(jqXHR, textStatus, errorThrown) {
        $('#headerspinner6').hide();
        console.error("AJAX Error:", textStatus, errorThrown);
        
        // Using SweetAlert 1.x for error
        swal({
            title: "Error",
            text: "Failed to load alert: " + textStatus + " - " + errorThrown,
            type: "error"
        });
    });
}

// Format ISO Date to IST
function formatDate(isoString) {
    if (!isoString || isoString === "NA") return "NA";
    var date = new Date(isoString);
    return date.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
}

// Initialize on Page Load
$(document).ready(function() {
    console.log("Document ready, initializing dashboard...");
    
    // Initialize Bootstrap dropdowns
    $('.dropdown-toggle').dropdown();
    
    loadKillChainAlert();

    // Tab Switching
    $('.tab').on('click', function() {
        var tabId = $(this).data('tab');
        $('.tab').removeClass('active');
        $('.tab-pane').removeClass('active');
        $(this).addClass('active');
        $('#' + tabId).addClass('active');
    });
    
    // === ADD THIS: Assign Playbook Button Handler ===
    $('#btn-assign-playbook').on('click', function() {
        console.log("Assign Playbook button clicked");
        
        // Get the rule name from the alert title
        var ruleName = $('#alert-title').text().trim();
        
        // If not found in title, try to get from URL
        if (!ruleName || ruleName === "Unknown Rule") {
            ruleName = getRuleNameFromURL();
        }
        
        if (ruleName && ruleName !== "Unknown Rule") {
            // Call the AssignPlaybook function
            AssignPlaybook(ruleName);
        } else {
            // Show error if rule name not found using SweetAlert 1.x
            swal({
                title: "Error",
                text: "Could not determine rule name for playbook assignment.",
                type: "error"
            });
        }
    });

    // Resolve Button - now integrated with status dropdown
    $('#btn-resolve').on('click', function() {
        console.log("Resolve button clicked");
        updateAlertStatus('closed');
    });

    // Manual dropdown initialization for status dropdown
    $('#statusDropdown').on('show.bs.dropdown', function () {
        console.log("Status dropdown shown");
    });
    
    $('#statusDropdown').on('hide.bs.dropdown', function () {
        console.log("Status dropdown hidden");
    });

    // Populate MITRE Tactics
    var tactics = [
        { name: "Initial Access", icon: "fa-door-open" },
        { name: "Execution", icon: "fa-play" },
        { name: "Persistence", icon: "fa-thumbtack" },
        { name: "Privilege Escalation", icon: "fa-level-up-alt" },
        { name: "Defense Evasion", icon: "fa-user-ninja" },
        { name: "Credential Access", icon: "fa-key" },
        { name: "Discovery", icon: "fa-search" },
        { name: "Lateral Movement", icon: "fa-arrows-alt-h" },
        { name: "Collection", icon: "fa-database" },
        { name: "Command and Control", icon: "fa-satellite-dish" },
        { name: "Exfiltration", icon: "fa-file-export" },
        { name: "Impact", icon: "fa-bomb" }
    ];

    var $list = $('#mitre-tactics-list');
    $.each(tactics, function(i, t) {
        $list.append('<li><i class="fas ' + t.icon + '"></i> <span>' + t.name + '</span></li>');
    });
});

// Initialize function for external calls
function initializeKillChainDashboard() {
    ALERT_ID = getRuleIdFromURL();
    var ruleName = getRuleNameFromURL();
    
    console.log("Retrieved from URL - ID: " + ALERT_ID + ", Rule: " + ruleName);
    
    if (!ALERT_ID) {
        console.warn("No rule ID found in URL parameters");
        ALERT_ID = "default-id-or-show-error";
    }
    
    loadKillChainAlert();
}

function AssignPlaybook(ruleName) {
    // 1. Get the base URL properly
    const l = window.location;
    const pathParts = l.pathname.split('/');
    
    let base_url;
    if (pathParts.length > 1 && pathParts[1]) {
        base_url = l.protocol + "//" + l.host + "/" + pathParts[1];
    } else {
        base_url = l.protocol + "//" + l.host;
    }
    
    // 2. Clean the rule name - REPLACE SLASHES with something safe
    const cleanRuleName = ruleName
        .trim()
        .replace(/\s+/g, ' ')            // Collapse multiple spaces
        .replace(/\//g, ' or ')          // REPLACE / with " or " 
        .replace(/[<>:"\\|?*]/g, '');    // Remove other problematic chars
    
    // 3. Encode it
    const encodedRuleName = encodeURIComponent(cleanRuleName);
    
    // 4. Build the final URL
    base_url = base_url.replace(/\/$/, ''); // Remove trailing slash if exists
    
    const finalUrl = base_url + "/Playbook/casenameData/" + encodedRuleName + "#no-back-button";
    
    console.log("Original Rule:", ruleName);
    console.log("Cleaned Rule:", cleanRuleName);
    console.log("Redirecting to:", finalUrl);
    
    window.location.href = finalUrl;
}