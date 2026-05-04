window.onload = function() {
	
	getPlaybookAppCentralCount();
	//getAppCentralPlaybook();
	getAppCentralIntegration();
	listingPlaybookName();
}
$('#submitIntegrationAdd').click(function() {
	
   
	
	submitIntegrationData()
	

   
}).show();




function showIntegration() {
	
	getAppCentralIntegration();
}

function AddIntegration() {
	
    $('#addIntegrationModal').modal('show');
   
  	
  }


function submitIntegrationData() {
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/Soar/saveIntegrationData";

    var formData = new FormData();
    formData.append("integrationName", $('#IntegrationName').val());
    formData.append("containment", $('#ContainmentType').val());
    formData.append("enrichment", $('#EnrichmentType').val());
    formData.append("notification", $('#NotificationType').val());
    formData.append("description", $('#Description').val());
    formData.append("version", $('#Version').val());
    formData.append("file", $('#file-input')[0].files[0]); // Add file object
    formData.append("installation", "INSTALL");

    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: formData,
        contentType: false, // Important for file upload
        processData: false, // Prevents jQuery from converting the data
    }).done(function(data) {
        swal({
            background: '#191c24',
            title: "Successfully!",
            text: "Integration Added!",
            type: "success",
            width: 300,
            showCancelButton: false,
            confirmButtonClass: "btn btn-success",
            cancelButtonClass: "btn btn-danger m-l-10",
            preConfirm: function() {
                var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href = base_url + "/Playbook/AppCentral";
            }
        });
    });
}




function redirectToPlaybookDetails(playbookId) {
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var url = base_url + "/dashboard/drawflow?id=" + playbookId;
    window.location.href = url;
}




function getAppCentralIntegration() {
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/Playbook/getAppCentralIntegration";
    
    $.ajax({
        type: 'GET',
        url: serviceUrl,
        dataType: 'JSON',
    })
    .done(function(data) {
        let length = data.length;
        var finalhtml = '';

        for (let i = 0; i < length; i++) {
            let IntegrationName = data[i][0].IntegrationName;
            let Description = data[i][0].Description;
            let IntegrationId = data[i][0].IntegrationId;
            let Installation = data[i][0].Installation;
            let UpdatedDate = data[i][0].UpdatedDate;
            let Version = data[i][0].Version;
            let ImagePath = data[i][0].ImagePath;
            
           
            let imgPath = base_url + "/" + ImagePath;

            // Set button style based on installation status
            let buttonStyle = Installation === "INSTALLED" ? "#28a745" : "#4885f0";  // Green if installed, blue if not
            let buttonText = Installation === "INSTALLED" 
                ? "<span style='color: #4CAF50; font-weight: bold;'>INSTALLED</span>" 
                : "<span style='color: #4885f0; font-weight: bold;'>INSTALL</span>";

            var html = `
                <div class="col-md-4 mb-4 item-to-filter">
                    <div class="card" style="background-color: #1a253b; cursor: pointer;" onClick="showInstallations('${IntegrationName}', '${Description}', '${IntegrationId}', '${Installation}', '${UpdatedDate}', '${Version}', '${imgPath}')">
                        <div class="card-body">
                            <div class="inner-content-wrapper can-download not-installing">
                                <div class="main">
                                    <div class="header no-tags">
                                        <div class="highlights row">
                                            <div class="left col">
                                                <div class="mb-1 row">
                                                    <h6 class="title" style="color: #4885f0; font-size: 1.1rem;">${IntegrationName}</h6>
                                                </div>
                                            </div>
                                         <div class="right col-auto col">
                                         <img src="${imgPath}" 
                                          alt="Logo" 
                                         style="margin-top: -12px;width: 130px;height: auto;"></div>
                                        </div>
                                        <div class="description-wrapper mb-2">
                                            <div class="description">
                                                <p style="display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis; margin: 1em 0; font-size: 0.80rem;">
                                                    This tool helps to resolve automatically the possible alerts referring to ${Description}.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="lower-part" style="display: flex; justify-content: space-between; align-items: center;">
                                       
                                            <div class="left" data-testid="install-status-container">
                                                <button type="button" class="action-button btn btn-text-primary install-button1"  font-weight: 500; border: 0;" data-integration-id="${IntegrationId}">
                                                    ${buttonText}
                                                </button>
                                                
                                                
                                                
                                            </div>
                                            
                                            <div style="display: flex; justify-content: space-between; right: center;">
  
                                               <i data-testid="icon-information" class="fa fa-info-circle" style="color: #4885f0; cursor: pointer;" title="Version: ${Version}\nUpdated: ${UpdatedDate}"></i>
                                               
                                           </div>
                                           
                                        
                                    </div>
                                    
                                    
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            finalhtml += html;
        }

       
        document.getElementById("allcases_data_div").innerHTML = '<div class="row">' + finalhtml + '</div>';
        initializeSearch();

      
        document.querySelectorAll('.install-button').forEach(button => {
            button.addEventListener('click', function () {
                const progressBarContainer = this.nextElementSibling;
                const progressBar = progressBarContainer.querySelector('.progress-bar');
                const progressMessage = this.nextElementSibling.nextElementSibling;
              
                progressBarContainer.style.display = 'block';
                progressMessage.style.display = 'block';
                
                let progress = 0;
                progressBar.style.transition = "width 0.91s ease"; // Smooth transition
                
                
                const interval = setInterval(() => {
                    progress += 10; 
                    progressBar.style.width = `${progress}%`;
                    progressBar.setAttribute("aria-valuenow", progress);

                   
                    if (progress >= 100) {
                        clearInterval(interval); 

                       
                        this.innerHTML = "INSTALLED"; 
                        this.style.backgroundColor = "#28a745"; 
                        progressBarContainer.style.display = 'none'; 
                        progressMessage.style.display = 'none';
                        
                       
                        const integrationId = this.getAttribute('data-integration-id');
                        updateInstallationStatus(integrationId, this.innerHTML);
                    }
                }, 200); 
            });
        });
    })
    .fail(function() {
        console.error("Failed to fetch data from the server.");
    });

    $('#headerspinner').hide(); // Hide spinner after the data is loaded
}



function updateInstallationStatus(integrationId, statusText) {
    console.log("integrationId::: " + integrationId + " statusText::: " + statusText);

    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/Playbook/updateInstallationStatus";

    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: { integrationId: integrationId, statusText: statusText },
        success: function(data) {
            console.log("Installation status updated successfully. Response: " + data);
        },
        error: function(xhr, status, error) {
            console.error("Failed to update installation status:");
            console.error("XHR Status: " + status);
            console.error("Error Message: " + error);
            console.error("Response Text: " + xhr.responseText);
        }
    });
}



function showInstallations(IntegrationName,Description,IntegrationId, Installation, UpdatedDate, Version, imgPath) {
	
	 let buttonStyle = Installation === "INSTALLED" ? "#28a745" : "#4885f0";  // Green if installed, blue if not
     let buttonText = Installation === "INSTALLED" 
         ? "<span style='color: #4CAF50; font-weight: bold;'>INSTALLED</span>" 
         : "<span style='color: #4885f0; font-weight: bold;'>INSTALL</span>";
   // alert(IntegrationName)
    const modalHTML = `
        <div class="modal fade bs-example-modal-lg" id="assignToPlaybook1" tabindex="-1" role="dialog" aria-labelledby="myLargeModalLabel" aria-hidden="true">
            <div class="modal-dialog" style="width: fit-content;">
                <div class="modal-content" style="width: 100%; height: 150%; margin-left: -2%;">
                <button type="button" class="close" data-bs-dismiss="modal"
									aria-label="Close" style="margin-right: -92%; margin-top: 4px;">
									<span aria-hidden="true">&times;</span>
								</button>
                    <div class="modal-body">
                    
                    <div class="progress mt-2" style="display: none;">
                            <div role="progressbar" class="progress-bar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="width: 0%;"></div>
                       </div>
                        <h5 class="pt-2" style="display: none; color: #4885f0;">Download & installation in progress</h5>
                    
                    
                        <div class="img-box">
                            <div class="thumb">
                                <img src="${imgPath}" class="loaded" alt="" style="margin-top: -46px;width: 130px;height: auto;">
                            </div>
                        </div>
                        <h5 style="color: #4885f0; font-size: 1.09375rem;">${IntegrationName}</h5>
                        
                        <div class="heading mb-5">
                            <div class="version">
                                <span class="me-1" style="color: #d5dade; font-size: 0.80rem">Version </span><span style="color: #d5dade; font-size: 0.80rem">${Version}</span>
                            </div>
                            <div class="date">
                                <span class="me-1" style="color: #d5dade; font-size: 0.75rem">Updated </span><span style="color: #d5dade; font-size: 0.80rem">${UpdatedDate}</span>
                            </div>
                        </div>
                        <h4 style="color: #4885f0; font-size: 1.09375rem;">Introduction</h4>
                        <div class="description mb-5">
                            <p>
                                <span style="color: #d5dade; font-size: 0.80rem">${Description}</span>
                            </p>
                        </div>
                        <h4 style="color: #4885f0; font-size: 1.09375rem;">Support</h4>
                        <div class="support mb-5">
                            <a href="" target="_blank">Documentation</a>
                        </div>
                        <h4 style="color: #4885f0; font-size: 1.09375rem;">Actions</h4>
                        <div class="actions mt-3">
                            <div class="actions-rows row g-0 overflow-auto">
                                <div class="col-6 mb-3 pe-2">
                                    <div class="action containment p-1 ps-2">Check Scanned Status</div>
                                </div>
                                <div class="col-6 mb-3 ps-2">
                                    <div class="action enrichment p-1 ps-2">Scan File</div>
                                </div>
                                <div class="col-6 mb-3 pe-2">
                                    <div class="action notification p-1 ps-2">Add Comment</div>
                                </div>


                                <div class="col-6 mb-3 ps-2">
                                    <div class="action enrichment p-1 ps-2">IP Reputation</div>
                                </div>
                                <div class="col-6 mb-3 pe-2">
                                    <div class="action enrichment p-1 ps-2">Domain Reputation</div>
                                </div>
                                <div class="col-6 mb-3 ps-2">
                                    <div class="action enrichment p-1 ps-2">File Reputation</div>
                                </div>
                                <div class="col-6 mb-3 pe-2">
                                    <div class="action enrichment p-1 ps-2">URL Reputation</div>
                                </div>
                                <div class="col-6 mb-3 ps-2">
                                    <div class="action enrichment p-1 ps-2">Get Comment</div>
                                </div>
                                <div class="col-6 mb-3 pe-2">
                                    <div class="action enrichment p-1 ps-2">Scan URL</div>
                                </div>
                                <div class="col-6 mb-3 ps-2">
                                    <div class="action enrichment p-1 ps-2">Get Report</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="modal-footer">

<button type="button" class="btn btn-text-primary install-button" data-integration-id="${IntegrationId}"> ${buttonText}</button>


</div>
                    
                </div>
            </div>
        </div>
        
        
    `;

    // Append modal to the body
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = modalHTML;
    document.body.appendChild(modalContainer);

    // Use Bootstrap's modal API to show the modal
    const modalElement = document.getElementById('assignToPlaybook1');
    const modalInstance = new bootstrap.Modal(modalElement);
    modalInstance.show();
    
    
    modalContainer.querySelector('.install-button').addEventListener('click', function () {
        const progressBarContainer = modalContainer.querySelector('.progress');
        const progressBar = progressBarContainer.querySelector('.progress-bar');
        const progressMessage = modalContainer.querySelector('h5.pt-2');

        progressBarContainer.style.display = 'block';
        progressMessage.style.display = 'block';

        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            progressBar.style.width = `${progress}%`;
            progressBar.setAttribute('aria-valuenow', progress);

            if (progress >= 100) {
                clearInterval(interval);
                this.innerHTML = "INSTALLED"; 
                this.style.backgroundColor = "#28a745";
                progressBarContainer.style.display = 'none';
                progressMessage.style.display = 'none';

                const integrationId = this.getAttribute('data-integration-id');
                updateInstallationStatus(integrationId, this.innerHTML);
            }
        }, 200);
    });
    
    

    // Optional: Cleanup modal when hidden
    modalElement.addEventListener('hidden.bs.modal', () => {
        modalContainer.remove();
    });
}







// Function to initialize search functionality
function initializeSearch() {
   
    var searchInput = document.querySelector('.text-input');

   
    if (!searchInput) {
        console.error('Search input not found');
        return;
    }

   
    searchInput.addEventListener('input', function() {
        var query = searchInput.value.toLowerCase();

      
        var items = document.querySelectorAll('.item-to-filter');

        items.forEach(function(item) {
            var textContent = item.textContent.toLowerCase();

            if (textContent.includes(query)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
}



var selectedRuleName = "";
var selectedSrNo = "";

$('#submit-action12').click(function() {

	submitAssignPlaybook1(selectedSrNo, selectedRuleName);

}).show();


function AssignPlaybook(name) {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/Playbook/casenameData/" + name;
}


function AssignToPlaybook1(srno, ruleName) {
	
	$('#assignToPlaybook1').modal("show");
	selectedRuleName = ruleName;
	selectedSrNo = srno;
}

//function listingRulename(srno) {
//	
//	let l = window.location;
//	let base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//	let serviceUrl = base_url + "/Playbook/getRuleName";
//
//	// alert("hiiii")
//	$
//			.ajax({
//				type : 'GET',
//				url : serviceUrl,
//				data : "sr_no=" + srno,
//				success : function(data1) {
//					// alert(data1);
//					data = data1;
//
//					var html = " <select class='form-control'  id='rulenamee' name='rulenamee' multiple='multiple'>";
//					html += data + "</select>"
//
//					document.getElementById("rulename1").innerHTML = html;
//
//					$('#rulenamee').multiselect({
//						enableFiltering : true,
//						includeSelectAllOption : true,
//						buttonWidth : '100%',
//
//					});
//				}
//			});
//}

//function listingPlaybookName() {
//	// alert("listingPlaybookName")
//	let l = window.location;
//	let base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//	let serviceUrl = base_url + "/Playbook/getPlaybook";
//	$
//			.ajax({
//				type : 'GET',
//				url : serviceUrl,
//				success : function(data1) {
//					// alert(data1);
//					data = data1;
//					var html = " <select class='form-control'  id='playbookName' name='playbookName' multiple='multiple'>";
//					html += data + "</select>"
//
//					document.getElementById("playbook1").innerHTML = html;
//
//					$('#playbookName').multiselect({
//						enableFiltering : true,
//						includeSelectAllOption : true,
//						buttonWidth : '100%',
//					});
//				}
//			});
//}

function submitAssignPlaybook1(selectedSrNo, selectedRuleName) {
	// alert("success" + selectedSrNo + "Rulename" + selectedRuleName)
	var legendDestination;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/saveAssignPlaybook";

	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				data : "srno=" + selectedSrNo + "&playbook="
						+ $('#playbookName').val() + "&assignPlaybook="
						+ "Configured"
			}).done(

			function(data) {
				// alert(data)
				swal({
					background : '#191c24',
					title : "Successfully!",
					text : "Assign Playbook",
					type : "success",
					width : 300,
					showCancelButton : false,
					confirmButtonClass : "btn btn-success",
					cancelButtonClass : "btn btn-danger m-l-10",

					preConfirm : function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
								+ l.pathname.split('/')[1];
						window.location.href = base_url
								+ "/Playbook/ShowAllCases"

					}

				})

			});
}



function getPlaybookAppCentralCount() {
	// alert("getPlaybookRunning")
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceurl = base_url + '/Playbook/getPlaybookAppCentralCount';

		$
			.ajax({
				type: 'GET',
				url: serviceurl,
				dataType: 'json',
				success: function(list) {
					
					document.getElementById('integrationcount').textContent = list[0].integration;

					

				}
			})
	}
