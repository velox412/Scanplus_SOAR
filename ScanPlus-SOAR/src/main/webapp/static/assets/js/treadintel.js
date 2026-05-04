$(document).ready(function () {


    const toggle = document.getElementById("toggleApiKey");
    const input = document.getElementById("apiAuthKey");
    if (toggle && input) {
        toggle.addEventListener("click", function () {
            if (input.type === "password") {
                input.type = "text";
                toggle.innerHTML = `<i class="fas fa-eye-slash"></i>`;
            } else {
                input.type = "password";
                toggle.innerHTML = `<i class="fas fa-eye"></i>`;
            }
        });
    }

  
    function updateLastFetched() {
        const apiName = $('#apiSelect option:selected').data('name');
        if (!apiName) {
            $('#lastFetchedInfo').hide();
            return;
        }

        $.get(getBaseUrl() + "/dashboard/getApis", function(apiList) {
            let api = apiList.find(x => x.name.toLowerCase().replace(/ /g,'') === apiName);
            if (api && api.lastFetchedAt) {
                try {
                    let date = new Date(api.lastFetchedAt);
                    let formatted = date.toLocaleString();
                    $("#lastFetchedTime").text(formatted);
                } catch(e) {
                    $("#lastFetchedTime").text(api.lastFetchedAt);
                }
            } else {
                $("#lastFetchedTime").text("Never");
            }
            $('#lastFetchedInfo').show();
        }).fail(function() {
            $("#lastFetchedTime").text("Error loading");
            $('#lastFetchedInfo').show();
        });
    }

    setInterval(updateLastFetched, 60000);

    
    function getBaseUrl() {
        const l = window.location;
        return l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    }

    // ============================
    // LOAD API LIST
    // ============================
    function loadAPIs() {
        $.ajax({
            url: getBaseUrl() + "/dashboard/getApis",
            type: 'GET',
            success: function (data) {
                $('#apiSelect').empty().append('<option value="">-- Select API --</option>');
                data.forEach(api => {
                    let apiNameKey = api.name.toLowerCase().replace(/ /g,'');
                    $('#apiSelect').append(
                        `<option value="${api.id}" data-name="${apiNameKey}">${api.name}</option>`
                    );
                });
            },
            error: function (xhr) { 
                console.error('Failed to load APIs', xhr.responseText);
                alert('Failed to load APIs');
            }
        });
    }

    loadAPIs();
    updateLastFetched();

    $('#apiForm').submit(function (e) {
        e.preventDefault();
        const btn = $(this).find('button[type="submit"]');
        const originalHtml = btn.html();
        
        const apiData = {
            name: $('#apiName').val(),
            url: $('#apiUrl').val(),
            authKey: $('#apiAuthKey').val()
        };
        
        btn.html('<i class="fas fa-spinner fa-spin"></i> Saving...').prop('disabled', true);

        $.ajax({
            url: getBaseUrl() + "/dashboard/saveApi",
            type: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(apiData),
            success: function () {
                btn.html('<i class="fas fa-check"></i> Saved!');
                $('#apiForm')[0].reset();
                loadAPIs();
                setTimeout(() => btn.html(originalHtml).prop('disabled', false), 2000);
            },
            error: function (xhr) {
                console.error('Save API error:', xhr.responseText);
                btn.html('<i class="fas fa-times"></i> Error').addClass('btn-danger');
                setTimeout(() => btn.html(originalHtml).removeClass('btn-danger').prop('disabled', false), 2000);
            }
        });
    });

  
    const apiTableColumns = {
        "threatfox": [
            "ID", "IOC", "Threat Type", "Threat Type Desc", "IOC Type", "IOC Type Desc",
            "Malware", "Malware Printable", "Confidence", "First Seen", "Last Seen",
            "Reference", "Reporter", "Tags"
        ],
        "nvd": [
            "CVE ID", "Published Date", "Last Modified", "Vuln Status", "Description",
            "Severity", "Base Score", "Access Vector", "Confidentiality Impact",
            "Integrity Impact", "Availability Impact", "Weakness CWE", "Affected Products", "References"
        ]
    };

    function buildTableHeader(columns, tableId) {
        let headerHtml = "<tr>";
        columns.forEach(col => headerHtml += `<th>${col}</th>`);
        headerHtml += "</tr>";
        $('#' + tableId + ' thead').html(headerHtml);
    }


    $('#apiSelect').change(function () {
        const apiId = $(this).val();
        const apiName = $(this).find('option:selected').data('name');
        
        console.log('API Selected:', apiName, 'ID:', apiId);
        
        
        $('#searchResultsCards').hide().empty();
        
        if (!apiId || !apiName) {
          
            if ($.fn.DataTable.isDataTable('#threatTable')) {
                $('#threatTable').DataTable().clear().destroy();
            }
            $('#threatTable thead').html('<tr></tr>');
            $('#threatTable tbody').empty();
            $('#lastFetchedInfo').hide();
            return;
        }

      
        if (apiTableColumns[apiName]) {
            buildTableHeader(apiTableColumns[apiName], 'threatTable');
        }

      
        updateLastFetched();

       
        console.log(' Auto-loading data from database...');
        loadTableDataFromDB(apiName);
    });

 
    function loadTableDataFromDB(apiName) {
        console.log(' Loading ' + apiName + ' data from local database...');
        
        $('#tableLoadingOverlay').show();

        $.ajax({
            url: getBaseUrl() + "/dashboard/getThreatDataFromDB",
            method: "GET",
            data: { 
                apiName: apiName,
                page: 1,
                size: 999999
            },
            success: function (response) {
                console.log('Database response received:', response);
                
                let data = response.data || response;
                
                if (!Array.isArray(data) || data.length === 0) {
                    console.log(' No data found in database for:', apiName);
                    
                    if ($.fn.DataTable.isDataTable('#threatTable')) {
                        $('#threatTable').DataTable().clear().destroy();
                    }
                    currentTable = null;
                    $('#tableLoadingOverlay').hide();
                    
              
                    $('#threatTable tbody').html(
                        '<tr><td colspan="20" style="text-align:center; padding:20px; color:#e97531;">' +
                        '<i class="fas fa-database"></i><br>' +
                        '<strong>No data in database</strong><br>' +
                        '<small>Click "Fetch Data" to load data from external API</small>' +
                        '</td></tr>'
                    );
                    return;
                }

                console.log(' Displaying ' + data.length + ' records in table');
                displayMainTable(data, apiName);
                $('#tableLoadingOverlay').hide();
            },
            error: function (xhr) { 
                console.error(' Error loading DB data:', xhr.responseText);
                $('#tableLoadingOverlay').hide();
                alert("Error loading data from database: " + xhr.responseText); 
            }
        });
    }

  
    
    function createThreatFoxCard(item, index, source, sourceColor) {
        console.log(' Creating ThreatFox card for:', item);
        
        const ioc = item.ioc || 'N/A';
        const iocType = item.iocType || item.ioc_type || 'Unknown Type';
        const iocTypeDesc = item.iocTypeDesc || item.ioc_type_desc || '';
        const threatType = item.threatType || item.threat_type || 'N/A';
        const threatTypeDesc = item.threatTypeDesc || item.threat_type_desc || 'N/A';
        const malware = item.malware || 'N/A';
        const malwarePrintable = item.malwarePrintable || item.malware_printable || malware;
        const confidenceLevel = item.confidenceLevel || item.confidence_level || 0;
        const firstSeen = item.firstSeen || item.first_seen || 'N/A';
        const lastSeen = item.lastSeen || item.last_seen || 'N/A';
        const reporter = item.reporter || 'N/A';
        const tags = item.tags || '';
        const reference = item.reference || '';
        
        const confidenceBadge = confidenceLevel >= 75 ? 'bg-danger' : 
                                confidenceLevel >= 50 ? 'bg-warning' : 'bg-secondary';
        
        const sourceIcon = source === 'local' ? 'fa-database' : 'fa-globe';
        
        return `
            <div class="card mb-3" style="background: #1a1d3a; border: 1px solid #2d3356;">
                <div class="card-header" style="background: #232746; border-bottom: 1px solid #2d3356;">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <h6 class="mb-0" style="color: #e97531;">
                                <i class="fas fa-shield-alt"></i> ${ioc}
                                <span class="badge ${confidenceBadge} ms-2">
                                    Confidence: ${confidenceLevel}%
                                </span>
                            </h6>
                            <small class="text-muted">${iocType} - ${iocTypeDesc}</small>
                        </div>
                        <span class="badge" style="background: ${sourceColor}; color: #000;">
                            <i class="fas ${sourceIcon}"></i> ${source === 'local' ? 'Local DB' : 'Global API'}
                        </span>
                    </div>
                </div>
                <div class="card-body">
                    <div class="row">
                        <div class="col-md-6">
                            <p style="color: #ddd;"><strong style="color: #e97531;">Threat Type:</strong> ${threatType}</p>
                            <p style="color: #ddd;"><strong style="color: #e97531;">Description:</strong> ${threatTypeDesc}</p>
                            <p style="color: #ddd;"><strong style="color: #e97531;">Malware:</strong> ${malwarePrintable}</p>
                        </div>
                        <div class="col-md-6">
                            <p style="color: #ddd;"><strong style="color: #e97531;">First Seen:</strong> ${firstSeen}</p>
                            <p style="color: #ddd;"><strong style="color: #e97531;">Last Seen:</strong> ${lastSeen}</p>
                            <p style="color: #ddd;"><strong style="color: #e97531;">Reporter:</strong> ${reporter}</p>
                        </div>
                    </div>
                    ${tags ? `<p style="color: #ddd;"><strong style="color: #e97531;">Tags:</strong> <span class="badge bg-secondary">${tags}</span></p>` : ''}
                    ${reference ? `<p style="color: #ddd;"><strong style="color: #e97531;">Reference:</strong> <a href="${reference}" target="_blank" style="color: #4a9eff;">${reference}</a></p>` : ''}
                </div>
            </div>
        `;
    }

    function createNvdCard(item, index, source, sourceColor) {
        const severityColor = item.severity === 'CRITICAL' ? 'bg-danger' :
                             item.severity === 'HIGH' ? 'bg-warning' :
                             item.severity === 'MEDIUM' ? 'bg-info' : 'bg-secondary';
        
        const sourceIcon = source === 'local' ? 'fa-database' : 'fa-globe';
        
        return `
            <div class="card mb-3" style="background: #1a1d3a; border: 1px solid #2d3356;">
                <div class="card-header" style="background: #232746; border-bottom: 1px solid #2d3356;">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <h6 class="mb-0" style="color: #e97531;">
                                <i class="fas fa-bug"></i> ${item.cveId || 'N/A'}
                                <span class="badge ${severityColor} ms-2">
                                    ${item.severity || 'UNKNOWN'} (${item.baseScore || '0.0'})
                                </span>
                            </h6>
                            <small class="text-muted">${item.vulnStatus || 'Unknown Status'}</small>
                        </div>
                        <span class="badge" style="background: ${sourceColor};">
                            <i class="fas ${sourceIcon}"></i> ${source === 'local' ? 'DB' : 'API'}
                        </span>
                    </div>
                </div>
                <div class="card-body">
                    <div class="row">
                        <div class="col-md-12">
                            <p style="color: #ddd;"><strong style="color: #e97531;">Description:</strong> ${item.description || 'No description available'}</p>
                        </div>
                    </div>
                    <div class="row mt-2">
                        <div class="col-md-6">
                            <p style="color: #ddd;"><strong style="color: #e97531;">Published:</strong> ${item.publishedDate || 'N/A'}</p>
                            <p style="color: #ddd;"><strong style="color: #e97531;">Last Modified:</strong> ${item.lastModified || 'N/A'}</p>
                            <p style="color: #ddd;"><strong style="color: #e97531;">Access Vector:</strong> ${item.accessVector || 'N/A'}</p>
                        </div>
                        <div class="col-md-6">
                            <p style="color: #ddd;"><strong style="color: #e97531;">Confidentiality:</strong> ${item.confidentialityImpact || 'NONE'}</p>
                            <p style="color: #ddd;"><strong style="color: #e97531;">Integrity:</strong> ${item.integrityImpact || 'NONE'}</p>
                            <p style="color: #ddd;"><strong style="color: #e97531;">Availability:</strong> ${item.availabilityImpact || 'NONE'}</p>
                        </div>
                    </div>
                    ${item.weaknessCWE ? `<p style="color: #ddd;"><strong style="color: #e97531;">Weakness (CWE):</strong> ${item.weaknessCWE}</p>` : ''}
                    ${item.affectedProducts ? `<p style="color: #ddd;"><strong style="color: #e97531;">Affected Products:</strong> ${item.affectedProducts.substring(0, 200)}${item.affectedProducts.length > 200 ? '...' : ''}</p>` : ''}
                </div>
            </div>
        `;
    }

    function displayResultsAsCards(localResults, globalResults, apiType, searchQuery) {
     
        console.log('   Local results:', localResults ? localResults.length : 0);
        console.log('   Global results:', globalResults ? globalResults.length : 0);
        console.log('   API type:', apiType);
        console.log('   Search query:', searchQuery);
       
        
        const cardContainer = $('#searchResultsCards');
        cardContainer.empty();

        const totalResults = (localResults ? localResults.length : 0) + (globalResults ? globalResults.length : 0);
        
        console.log('   Total results to display:', totalResults);

        if (totalResults === 0) {
            console.log(' No results - showing warning message');
            cardContainer.html(`
                <div class="alert alert-warning" style="background: #2d3356; border: 1px solid #e97531; color: #fff; position: relative;">
                    <button type="button" class="btn-close btn-close-white" id="closeNoResultsAlert" 
                            style="position: absolute; top: 10px; right: 10px; font-size: 0.8rem;"></button>
                    <i class="fas fa-exclamation-triangle"></i>
                    <strong>No results found</strong><br>
                    <small>No matching records found for "${searchQuery}" in local database or external API</small>
                </div>
            `);
            cardContainer.show();
            
            // Close button handler for no results
            $('#closeNoResultsAlert').click(function() {
                cardContainer.hide();
            });
            
            return;
        }
        console.log(' Building cards HTML...');

        let cardsHtml = `
            <div class="mb-3" style="padding: 15px; background: #232746; border-radius: 8px; border: 1px solid #e97531;">
                <div class="row align-items-center">
                    <div class="col-md-8">
                        <h6 style="color: #e97531; margin: 0;">
                            <i class="fas fa-search"></i> Search Results
                        </h6>
                        <small style="color: #aaa;">
                            Query: <strong style="color: #fff;">${searchQuery}</strong> | 
                            Total: <strong style="color: #e97531;">${totalResults}</strong> result(s)
                            ${localResults && localResults.length > 0 ? `<span class="badge" style="background: #4a9eff; color: #000; margin-left: 10px;"><i class="fas fa-database"></i> Local: ${localResults.length}</span>` : ''}
                            ${globalResults && globalResults.length > 0 ? `<span class="badge" style="background: #ff8c00; color: #000; margin-left: 10px;"><i class="fas fa-globe"></i> Global: ${globalResults.length}</span>` : ''}
                        </small>
                    </div>
                    <div class="col-md-4 text-end">
                        <button id="closeSearchCards" class="btn btn-sm btn-outline-danger">
                            <i class="fas fa-times"></i> Close
                        </button>
                    </div>
                </div>
            </div>
        `;

        if (localResults && localResults.length > 0) {
            console.log(' Adding local results section...');
            cardsHtml += `
                <div class="mb-3" style="padding: 10px; background: rgba(74, 158, 255, 0.1); border-left: 3px solid #4a9eff; border-radius: 4px;">
                    <h6 style="color: #4a9eff; margin: 0;">
                        <i class="fas fa-database"></i> Local Database Results (${localResults.length})
                    </h6>
                </div>
            `;
            
            localResults.forEach((item, index) => {
                console.log('   Processing local result #' + index, item);
                if (apiType === 'threatfox') {
                    cardsHtml += createThreatFoxCard(item, index, 'local', '#4a9eff');
                } else if (apiType === 'nvd') {
                    cardsHtml += createNvdCard(item, index, 'local', '#4a9eff');
                }
            });
        }

        if (globalResults && globalResults.length > 0) {
            console.log(' Adding global API results section...');
            cardsHtml += `
                <div class="mb-3 mt-4" style="padding: 10px; background: rgba(255, 140, 0, 0.1); border-left: 3px solid #ff8c00; border-radius: 4px;">
                    <h6 style="color: #ff8c00; margin: 0;">
                        <i class="fas fa-globe"></i> Global API Results (${globalResults.length})
                    </h6>
                </div>
            `;
            
            globalResults.forEach((item, index) => {
                console.log('   Processing global result #' + index, item);
                if (apiType === 'threatfox') {
                    cardsHtml += createThreatFoxCard(item, index, 'global', '#ff8c00');
                } else if (apiType === 'nvd') {
                    console.log('   Creating NVD card for:', item.cveId);
                    cardsHtml += createNvdCard(item, index, 'global', '#ff8c00');
                }
            });
        }

        console.log(' Setting HTML to card container...');
        cardContainer.html(cardsHtml);
        cardContainer.show();
        console.log(' Cards displayed successfully!');
        
        $('#closeSearchCards').click(function() {
            cardContainer.hide();
        });
    }

 
    $('#globalSearchBtn').click(function() {
        const searchQuery = $('#globalSearchInput').val().trim();
        const selectedApiId = $('#apiSelect').val();
        const selectedApiName = $('#apiSelect option:selected').data('name');
        
       
        console.log('   Query:', searchQuery);
        console.log('   API Name:', selectedApiName);
        console.log('   API ID:', selectedApiId);
     
        
        if (!searchQuery) {
            alert(' Please enter a search query (keyword, CVE ID, IOC, etc.)');
            return;
        }

        if (!selectedApiId) {
            alert(' Please select an API source first');
            return;
        }

        const btn = $(this);
        const originalHtml = btn.html();
        btn.html('<i class="fas fa-spinner fa-spin"></i> Searching...').prop('disabled', true);

        $('#searchStatus').show();
        $('#searchStatusText').text(' Searching local database and external API...');

        let localResults = [];
        let globalResults = [];
        let localComplete = false;
        let globalComplete = false;
        let localError = false;
        let globalError = false;

        function checkBothComplete() {
            if (localComplete && globalComplete) {
               
                console.log('   Local results:', localResults.length);
                console.log('   Global results:', globalResults.length);
                console.log('   Local error:', localError);
                console.log('   Global error:', globalError);
           
                
                const totalCount = localResults.length + globalResults.length;
                
                if (totalCount > 0) {
                    $('#searchStatusText').text(
                        ` Found ${totalCount} result(s) - Local: ${localResults.length}, API: ${globalResults.length}`
                    );
                    
                    console.log(' Calling displayResultsAsCards...');
                    displayResultsAsCards(localResults, globalResults, selectedApiName, searchQuery);
                    
                    setTimeout(() => {
                        $('#searchStatus').hide();
                    }, 2000);
                } else {
                    if (localError && globalError) {
                        $('#searchStatusText').html(
                            ' Both searches failed<br>' +
                            '<small>Check your database connection and API configuration</small>'
                        );
                    } else if (globalError) {
                        $('#searchStatusText').html(
                            ' No results found in local database<br>' +
                            '<small>External API search failed - check API configuration</small>'
                        );
                    } else {
                        $('#searchStatusText').text(' No results found in local database or external API');
                    }
                    
                    displayResultsAsCards(localResults, globalResults, selectedApiName, searchQuery);
                    
                    setTimeout(() => {
                        $('#searchStatus').hide();
                    }, 3000);
                }
                
                btn.html(originalHtml).prop('disabled', false);
            }
        }

        console.log('Initiating LOCAL search...');
        $.ajax({
            url: getBaseUrl() + "/dashboard/searchThreatLocal",
            type: 'GET',
            data: { 
                query: searchQuery,
                apiName: selectedApiName
            },
            timeout: 30000,
            success: function(results) {
                console.log(' LOCAL SEARCH SUCCESS!');
                console.log('   Results count:', results ? results.length : 0);
                
                if (results && results.length > 0) {
                    console.log('   First local result sample:', results[0]);
                    localResults = results;
                } else {
                    localResults = [];
                }
                localComplete = true;
                checkBothComplete();
            },
            error: function(xhr) {
                console.error(' LOCAL SEARCH ERROR:', xhr.status, xhr.responseText);
                localResults = [];
                localError = true;
                localComplete = true;
                checkBothComplete();
            }
        });

        // SEARCH EXTERNAL API
        console.log(' Initiating EXTERNAL API search...');
        $.ajax({
            url: getBaseUrl() + "/dashboard/searchThreatGlobal",
            type: 'GET',
            data: { 
                query: searchQuery,
                apiName: selectedApiName,
                apiId: selectedApiId
            },
            timeout: 90000,
            dataType: 'json',
            success: function(results) {
                console.log(' EXTERNAL API SEARCH SUCCESS!');
                console.log('   Response type:', typeof results);
                
                let dataArray = [];
                
                if (Array.isArray(results)) {
                    dataArray = results;
                } else if (results && results.data && Array.isArray(results.data)) {
                    dataArray = results.data;
                } else if (results && typeof results === 'object') {
                    dataArray = [results];
                } else {
                    dataArray = [];
                }
                
                console.log('   Final results count:', dataArray.length);
                
                if (dataArray.length > 0) {
                    globalResults = dataArray;
                } else {
                    globalResults = [];
                }
                
                globalComplete = true;
                checkBothComplete();
            },
            error: function(xhr, status, error) {
                console.error(' EXTERNAL API SEARCH FAILED!');
                console.error('   Status:', status);
                console.error('   Error:', error);
                console.error('   HTTP Status Code:', xhr.status);
                console.error('   Response Text:', xhr.responseText);
                
                globalResults = [];
                globalError = true;
                globalComplete = true;
                checkBothComplete();
            }
        });
    });


    function fetchApiData(id, onSuccess, onError) {
        $.ajax({
            url: getBaseUrl() + "/dashboard/fetchThreatData",
            type: "GET",
            data: { id: id },
            success: function (msg) { 
                if (onSuccess) onSuccess(msg); 
            },
            error: function (xhr) { 
                console.error('Fetch API data error:', xhr.responseText);
                if (onError) onError(xhr); 
            }
        });
    }

    let currentTable = null;

    function displayMainTable(data, apiName) {
        buildTableHeader(apiTableColumns[apiName], 'threatTable');

        if ($.fn.DataTable.isDataTable('#threatTable')) {
            $('#threatTable').DataTable().clear().destroy();
        }

        let rows = [];
        data.forEach((item, index) => {
            let row = [];
            
            if (apiName === "threatfox") {
                row = [
                    index + 1, 
                    item.ioc || '', 
                    item.threatType || '', 
                    item.threatTypeDesc || '',
                    item.iocType || '', 
                    item.iocTypeDesc || '', 
                    item.malware || '', 
                    item.malwarePrintable || '',
                    item.confidenceLevel || '', 
                    item.firstSeen || '', 
                    item.lastSeen || '',
                    item.reference || '', 
                    item.reporter || '', 
                    item.tags || ''
                ];
            } else if (apiName === "nvd") {
                row = [
                    item.cveId || '', 
                    item.publishedDate || '', 
                    item.lastModified || '', 
                    item.vulnStatus || '',
                    (item.description || '').substring(0, 100) + (item.description && item.description.length > 100 ? '...' : ''),
                    item.severity || '', 
                    item.baseScore || '', 
                    item.accessVector || '',
                    item.confidentialityImpact || '', 
                    item.integrityImpact || '', 
                    item.availabilityImpact || '',
                    item.weaknessCWE || '', 
                    (item.affectedProducts || '').substring(0, 50) + (item.affectedProducts && item.affectedProducts.length > 50 ? '...' : ''),
                    (item.references || '').substring(0, 50) + (item.references && item.references.length > 50 ? '...' : '')
                ];
            }
            
            rows.push(row);
        });

        currentTable = $('#threatTable').DataTable({
            data: rows,
            responsive: true,
            scrollX: true,
            pageLength: 10,
            lengthMenu: [[10, 25, 50, 100, -1], [10, 25, 50, 100, "All"]],
            order: [[0, 'asc']],
            dom: 'Bfrtip',
            buttons: ['copy', 'csv', 'excel', 'pdf', 'print']
        });
    }

    $('#fetchBtn').click(function () {
        const apiId = $('#apiSelect').val();
        
        if (!apiId) {
            alert('Please select an API first');
            return;
        }

        const btn = $(this);
        const originalHtml = btn.html();
        btn.html('<i class="fas fa-spinner fa-spin"></i> Fetching from API...').prop('disabled', true);

        console.log(' FETCH BUTTON: Fetching latest data from external API...');

        fetchApiData(apiId, 
            function () {
                console.log(' External API fetch complete! Reloading table from database...');
                updateLastFetched();
                
                const apiName = $('#apiSelect option:selected').data('name');
                loadTableDataFromDB(apiName);
                
                btn.html('<i class="fas fa-check"></i> Success!');
                setTimeout(() => btn.html(originalHtml).prop('disabled', false), 2000);
            }, 
            function (xhr) {
                console.error(' Fetch failed:', xhr.responseText);
                btn.html('<i class="fas fa-times"></i> Error').addClass('btn-danger');
                alert('Error fetching data: ' + xhr.responseText);
                setTimeout(() => btn.html(originalHtml).removeClass('btn-danger').prop('disabled', false), 2000);
            }
        );
    });

    
    window.testLocalSearch = function(keyword) {
        console.log(' TEST: Local Database Search');
        console.log('   Keyword:', keyword);
        
        const apiName = $('#apiSelect option:selected').data('name');
        if (!apiName) {
            console.error(' Please select an API first!');
            return;
        }
        
        $.ajax({
            url: getBaseUrl() + "/dashboard/searchThreatLocal",
            type: 'GET',
            data: { query: keyword, apiName: apiName },
            success: function(results) {
                console.log(' Local search complete');
                console.log('   Results:', results.length);
                console.table(results.slice(0, 5));
            },
            error: function(xhr) {
                console.error(' Local search failed:', xhr.responseText);
            }
        });
    };
    
    window.testGlobalSearch = function(keyword) {
        console.log(' TEST: Global API Search');
        console.log('   Keyword:', keyword);
        
        const apiId = $('#apiSelect').val();
        const apiName = $('#apiSelect option:selected').data('name');
        
        if (!apiId || !apiName) {
            console.error(' Please select an API first!');
            return;
        }
        
        $.ajax({
            url: getBaseUrl() + "/dashboard/searchThreatGlobal",
            type: 'GET',
            data: { query: keyword, apiName: apiName, apiId: apiId },
            success: function(results) {
                console.log('Global search complete');
                console.log('   Results:', results.length);
                console.table(results.slice(0, 5));
            },
            error: function(xhr) {
                console.error(' Global search failed:', xhr.responseText);
            }
        });
    };
    
    window.testFullSearch = function(keyword) {
        console.log(' TEST: Full Two-Tier Search');
        console.log('   Keyword:', keyword);
        
        $('#globalSearchInput').val(keyword);
        $('#globalSearchBtn').click();
    };
    

    console.log('   testLocalSearch("keyword") - Test local DB search');
    console.log('   testGlobalSearch("keyword") - Test external API search');
    console.log('   testFullSearch("keyword") - Test complete two-tier search');
  
});