<%@ page language="java" contentType="text/html; charset=ISO-8859-1"
	pageEncoding="ISO-8859-1"%>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="ie=edge">
<title>SOAR Playbook</title>

<style>
/* Adjust the modal backdrop opacity */
.modal-backdrop {
	opacity: 0.8;
}

.icon-dots {
	cursor: pointer;
}

#no-scroll-div1 {
	height: 100%;
	width: 100%;
	border: 1px solid green;
	overflow: hidden;
}

#no-scroll-div2 {
	width: 100%;
	max-height: 68px;
	border: 1px solid blue;
	overflow: auto;
	padding-right: 15px;
}

.scrollable-element {
	scrollbar-width: thin;
}

.scrollable-element {
	scrollbar-width: thin;
}

.example::-webkit-scrollbar {
	display: none;
}

::-webkit-scrollbar {
	width: 8px;
	height: 8px;
	background-color: #454d55;
}

.show-cli {
	height: 210px; /* Fixed height for the CLI output */
	opacity: 1; /* Fully opaque */
	padding: 15px; /* Padding when displayed */
	background-color: black; /* Background color */
	color: #00FF00; /* Text color */
	overflow-y: scroll; /* Enable vertical scrolling for overflow */
	border-radius: 5px; /* Rounded corners */
	font-family: "Courier New", Courier, monospace; /* Monospace font */
	white-space: pre-wrap; /* Preserve whitespace */
	display: none; /* Initially hidden */
	transition: opacity 0.5s ease; /* Smooth transition for opacity */
	position: relative;
	margin-top: 60px; /* Space above the CLI output */
	margin-left: 216px; /* Left margin */
	margin-right: -216px; /* Right margin */
}

#close-cli {
	position: absolute;
	top: 10px; /* Position the close button */
	right: 10px;
	background: none;
	border: none;
	color: #d5dfd5; /* Color for the close button */
	cursor: pointer;
	font-size: 18px; /* Font size for the close button */
	z-index: 1; /* Ensure it appears above other elements */
}

/* Optional: Define a class for when drawflow is shrunk */
.shrink-drawflow {
	max-height: 300px;
	/* Adjust this height as needed for the shrunk state */
}

#cli-content {
	margin: 0; /* Remove margin for clean display */
	line-height: 1.5; /* Add line height for readability */
	margin-top: -73px;
	color: #7a8087;
}

#drawflow {
	overflow: hidden; /* Prevent overflow in the drawflow div */
	transition: max-height 0.5s ease;
	/* Smooth transition for height changes */
}

.response {
	color: #257a25; /* Change this to your preferred color */
	font-weight: bold;
}

.status {
	color: #2828b1; /* Color for Status */
}

.action {
	color: #c78918; /* Color for Action */
}

.response-code {
	color: #b11313; /* Color for Response Code */
}

.error {
	color: #b11313; /* Color for error messages */
}

#ActionActivity.select2-hidden-accessible+.select2-container .select2-selection--single
	{
	height: 40px !important;
	line-height: 40px !important;
}
</style>

<!-- <script -->
<!-- 	src="https://maxcdn.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js"></script> -->
<script
	src="<%=request.getContextPath()%>/resources/assests/drawflow/drawflow.min.js"></script>
<script
	src="<%=request.getContextPath()%>/resources/assests/drawflow/drawflow.style.js"></script>
<script
	src="<%=request.getContextPath()%>/resources/assests/drawflow/drawflow.min.css"></script>
<script
	src="<%=request.getContextPath()%>/resources/assests/drawflow/drawflow-element.js"></script>
<script
	src="<%=request.getContextPath()%>/resources/assests/drawflow/package.json"></script>
<script
	src="<%=request.getContextPath()%>/resources/assests/drawflow/drawflow-element.js"></script>
<script
	src="<%=request.getContextPath()%>/resources/assests/drawflow/webpack.config.js"></script>
<script
	src="<%=request.getContextPath()%>/resources/assests/drawflow/gulpfile.js"></script>

<!-- Select2 -->
<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/static/resources/css/select2.css"> --%>

<!-- 	ADDing Select2.css -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/resources/css/all.min.js">

<!-- 	ADDing all.min.js -->
<!-- <script -->
<!-- 	src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.13.0/js/all.min.js" -->
<!-- 	integrity="sha256-KzZiKy0DWYsnwMF+X1DvQngQ2/FxF7MF3Ff72XcpuPs=" -->
<!-- 	crossorigin="anonymous"></script> -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/css/micromodal.min.js">

<!-- 	ADDing micromodal.min.js -->
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/assests/drawflow/drawflow.css" />

<!-- 	ADDing drawflow -->
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/assests/drawflow/beautiful.css" />

<!-- 	ADDing mbeautiful -->
<!-- <link rel="stylesheet" -->
<!-- 	href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.13.0/css/all.min.css" -->
<!-- 	integrity="sha256-h20CPZ0QyXlBuAw7A+KluUYx/3pK+c7lYEpqLTlxjYQ=" -->
<!-- 	crossorigin="anonymous" /> -->


<!-- <link -->
<!-- 	href="https://fonts.googleapis.com/css2?family=Roboto&display=swap" -->
<!-- 	rel="stylesheet"> -->


<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/css/googleapis.css">
<!-- 	ADDing googleapis.css -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/resources/css/bootstrap.min.css">

<!-- <link rel="stylesheet" -->
<!-- 	href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"> -->

<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/static/resources/css/all.min.css"> --%>

<!-- <link rel="stylesheet" -->
<!-- 	href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.1/css/all.min.css"> -->

<!-- <script src="https://cdn.jsdelivr.net/npm/sweetalert2@9"></script> -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/css/sweetalert2@9">

<!-- <script src="https://unpkg.com/micromodal/dist/micromodal.min.js"></script> -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/css/popper.min.js">

<!-- <script -->
<!-- 	src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.14.7/umd/popper.min.js"></script> -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/css/bootstrap.min.js">

<!-- <script -->
<!-- 	src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js"></script> -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/css/bootstrap4.3.1.min.css">

<!-- <link rel="stylesheet" -->
<!-- 	href="https://stackpath.bootstrapcdn.com/bootstrap/4.3.1/css/bootstrap.min.css"> -->

<!-- <script -->
<!-- 	src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.14.7/umd/popper.min.js"></script> -->

<!-- <script -->
<!-- 	src="https://cdnjs.cloudflare.com/ajax/libs/html-to-image/1.11.11/html-to-image.js" -->
<!-- 	integrity="sha512-zPMZ/3MBK+R1rv6KcBFcf7rGwLnKS+xtB2OnWkAxgC6anqxlDhl/wMWtDbiYI4rgi/NrCJdXrmNGB8pIq+slJQ==" -->
<!-- 	crossorigin="anonymous" referrerpolicy="no-referrer"></script> -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/css/html-to-image.js">

<!-- <script -->
<!-- 	src="https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js"></script> -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/css/FileSaver.min.js">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/css/bootstrap.bundle.min.js">

<!-- <link rel="stylesheet" -->
<!-- 	href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"> -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">

<!-- <script -->
<!-- 	src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script> -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/assests/flot/font-awesome.min.css">

<!-- <link rel="stylesheet" -->
<%-- 	href="<%=request.getContextPath()%>/resources/admincss/all.min.css"> --%>

<!-- <link -->
<!-- 	href="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/css/select2.min.css" -->
<!-- 	rel="stylesheet" /> -->

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/assests/css/select2.min.css">

</head>

<body class="changecolor">
	<header>
		<a class="btn btn-secondary"
			href="/ScanPlus-SOAR/Playbook/CreatePlaybookWorkFlow"
			style="background: none; border: none; margin-bottom: 0px; margin-top: 9px; color: white; margin-left: -1%;">
			<i class="fa fa-arrow-left" aria-hidden="true"></i>
		</a>

		<h3 style="margin-top: -37px; margin-left: 2%;">Playbook
			Automation</h3>
	</header>

	<input type="hidden" id="id1" value="<%=request.getParameter("id")%>">
	<div class="wrapper">

		<div class="col-right">
			<div class="menu">
				<ul>
					<li onclick=""><a style="font-weight: bold;"
						href="<%=request.getContextPath()%>/Playbook/CreatePlaybookWorkFlow">
							Home </a></li>
					<li id="addplaybook" onclick="openModal123()"
						style="font-weight: bold;">Edit Node</li>
					<li id="addAction" onclick="openActionActivity()"
						style="font-weight: bold;">Action Activity</li>
					<li><h6 style="margin-top: 8px">
							PlaybookName : <span id="playbookname"
								style="color: blue; font-weight: bold;"></span>
						</h6></li>
				</ul>

				<div class="dropdown right-icons">
					<button type="button"
						class="btn btn-text dropdown-toggle icon-dots"
						data-toggle="dropdown" aria-expanded="false">
						<i class="fas fa-ellipsis-v"></i>
					</button>
					<div class="dropdown-menu dropdown-menu-right">
						<a class="dropdown-item" href="#" onclick="testplatbookmodal()">Run
							test</a>
					</div>
				</div>

			</div>


			<div id="drawflow" ondrop="drop(event)" ondragover="allowDrop(event)"
				style="transition: transform 0.5s;">
				<div class="btn-export" onclick="exportWithSwal()">Export</div>
				<div class="btn-save" id="saveButton" onclick="manageDiagramState()">Save</div>
				<div class="btn-lock">
					<i id="lock" class="fas fa-lock"
						onclick="editor.editor_mode='fixed'; changeMode('lock');"></i> <i
						id="unlock" class="fas fa-lock-open"
						onclick="editor.editor_mode='edit'; changeMode('unlock');"
						style="display: none;"></i>
				</div>
				<div class="bar-zoom">
					<i class="fas fa-search-minus" title="zoom out"
						onclick="editor.zoom_out()"></i> <i class="fas fa-search"
						title="zoom reset" onclick="editor.zoom_reset()"></i> <i
						class="fas fa-search-plus" title="zoom in"
						onclick="editor.zoom_in()"></i>
				</div>
			</div>

			<div id="cli-output" class="cli-output" style="display: none;">
				<!-- The close button and CLI output will be dynamically added by JS -->
			</div>


			<div class="wra"
				style="width: 15%; height: 79%; background-color: #0a111d; position: fixed; top: 19%; left: 6px;">
				<div class="w3-sidebar w3-light-grey w3-bar-block"
					style="width: 100%;">

					<h3 class="title" style="font-size: 17px;">Automation</h3>
					<ul class="list-group">
						<li class="item"><a
							style="color: #fff; text-decoration: none;"
							href="<%=request.getContextPath()%>/Playbook/CreatePlaybookWorkFlow">
								Playbook </a></li>
						<li class="item"><a
							style="color: #fff; text-decoration: none;"
							href="<%=request.getContextPath()%>/Playbook/AppCentral">
								Integration </a></li>
					</ul>
				</div>
			</div>

		</div>
	</div>


	<!--ADD Node  Moadal -->
	<div class="modal fade bs-example-modal-lg modal-default1111"
		id="addnode" tabindex="-1" role="dialog"
		aria-labelledby="myLargeModalLabel" aria-hidden="true"
		style="margin-left: 0%">
		<div class="modal-dialog" style="width: 180%;">
			<div class="modal-content"
				style="width: 169%; border: 2px solid #152b4b; margin-left: -35%; background-color: #101f37">
				<div class="modal-header"
					style="margin-left: -22px; margin-top: -22px; width: 845px; background-color: #000000;">
					<button type="button" class="close" data-bs-dismiss="modal"
						aria-label="Close" style="margin-right: -102%; margin-top: -3%">
						<span aria-hidden="true">&times;</span>
					</button>
					<h5 class="modal-title" id="myLargeModalLabel"
						style="margin-right: 89%; text-align: center;">Add node</h5>
				</div>
				<div class="modal-body"
					style="overflow-y: auto; overflow-x: hidden;">
					<br>
					<div id="chooseNodeTypeSection">
						<p class="text-center" style="margin-top: -15px;">Choose a
							node type</p>
						<div class="card-block"
							style="padding-top: 3%; padding-left: 3%; padding-right: 3%;">
							<div class="row margin">
								<div class="col-md-5">
									<div class="choices-wrapper">
										<div class="action-node choose"
											onclick="showActionModalContent1('action')">
											<div class="header"></div>
											<div class="body">
												<div class="titleAction">Action</div>
												<input type="hidden" id="typeInput" value=""
													style="display: none;"> <input type="hidden"
													id="nodeNameInput" value="" style="display: none;">
											</div>
											<div class="footer"></div>
										</div>
									</div>
								</div>

								<div class="col-md-5">
									<div class="choices-wrappertask">
										<div class="task-node choose"
											onclick="showTaskModalContent('task')">
											<div class="header-task"></div>
											<div class="body">
												<div class="titleTask">Task</div>
											</div>
											<div class="footer"></div>
										</div>
									</div>
								</div>

								<div class="col-sm-2">
									<div class="choices-wrappercondition">
										<div class="condition-node choose"
											onclick="showConditionModalContent('condition')">
											<span class="titlecondition">Condition</span>
										</div>
									</div>
								</div>

								<div class="col-sm-2">
									<div class="user-choice-node user"
										onclick="showUserChoiceModalContent('user_choice')">
										<span class="titleuser">User Choice</span>
									</div>
								</div>

								<div class="col-md-5">
									<div class="choices-wrapperplaybook">
										<div class="playbook-node choose"
											onclick="showPlaybookModalContent('playbook')">
											<div class="header-playbook"></div>
											<div class="body">
												<div class="titlePlaybook">Playbook</div>
											</div>
											<div class="footer"></div>
										</div>
									</div>
								</div>

							</div>
						</div>
					</div>


					<div id="createActionNodeSection" style="display: none;">
						<div class="modal-body">
							<div class="form-group">
								<label for="nodeName">Node Name:</label> <input type="text"
									class="form-control" id="nodeName"
									placeholder="Enter node name"
									onblur="storeData('NodeName', this.value)">
							</div>

							<div class="form-group">
								<label for="nodeIntegration">Connector:</label><select
									class="form-control" id="nodeIntegration"
									onchange="showIntegration(); storeData('Integration', this.value);">
									<option>Select..</option>
									<option value="SIEM">SIEM</option>
									<option value="EDR">EDR</option>
									<option value="FortiGate">FortiGate</option>
									<option value="VirusTotal">VirusTotal</option>
									<option value="AD LDAP">AD LDAP</option>
									<option value="AWS IAM">AWS IAM</option>
									<option value="Cisco Talos Intelligence">Cisco Talos
										Intelligence</option>
									<option value="Cisco Umbrella">Cisco Umbrella</option>
									<option value="Commvault Cloud">Commvault Cloud</option>
									<option value="ServiceNow">ServiceNow</option>
									<option value="CrowdStrike OAuth API">CrowdStrike
										OAuth API</option>
									<option value="G Suite for GMail">G Suite for GMail</option>
									<option value="Splunk">Splunk</option>
									<option value="MS Graph for Office 365">MS Graph
										forNew playbook Office 365</option>
									<option value="Reversinglabs A1000 v2">Reversinglabs
										A1000 v2</option>
									<option value="Zscaler">Zscaler</option>
									<option value="Firewall">Firewall</option>
									<option value="SSH">SSH</option>
									<option value="Windows Remote Management">Windows
										Remote Management</option>
									<option value="Microsoft Defender for Endpoint">Microsoft
										Defender for Endpoint</option>
									<option value="Panorama">Panorama</option>
									<option value="VirusTotal v3">VirusTotal v3</option>
									<option value="TruSTAR">TruSTAR</option>
									<option value="Rapid7 InsightVM">Rapid7 InsightVM</option>
									<option value="Type Converter">Type Converter</option>
									<option value="Tag Asset in InsightVM">Tag Asset in
										InsightVM</option>
									<option value="Cisco Meraki">Cisco Meraki</option>
									<option value=" Microsoft Teams">Microsoft Teams</option>
									<option value=" Hybrid Analysis">Hybrid Analysis</option>
									<option value=" Palo Alto Firewall">Palo Alto Firewall</option>
									<option value="ThreatConnect">ThreatConnect</option>
									<option value="Okta">Okta</option>
									<option value="Active Directory">Active Directory</option>
									<option value="Microsoft O365">Microsoft O365</option>
									<option value="Symantec DLP">Symantec DLP</option>
									<option value="Windows Defender">Windows Defender</option>
									<option value="Gmail API">Gmail API</option>
									<option value="Google OAuth">Google OAuth</option>
									<option value="Google Takeout API">Google Takeout API</option>
									<option value="Slack">Slack</option>
									<option value="Data Parser">Data Parser</option>
									<option value="Conditional Logic">Conditional Logic</option>
									<option value="Jira">Jira</option>
									<option value="Webhook">Webhook</option>
									<option value="Duo Security">Duo Security</option>
									<option value="Recorded Future">Recorded Future</option>
									<option value="Custom Parser">Custom Parser</option>
									<option value="PagerDuty">PagerDuty</option>
									<option value="HTTP Request">HTTP Request</option>
									<option value="Event Transformation">Event
										Transformation</option>
									<option value="IAM">IAM</option>
									<option value="Logging System">Logging System</option>
									<option value="ServiceNow">ServiceNow</option>
									<option value="Database">Database</option>
									<option value="SMTP">SMTP</option>
									<option value="Graph Generator">Graph Generator</option>
									<option value="Utility">Utility</option>
									<option value="Email">Email</option>
									<option value="Salesforce">Salesforce</option>
									<option value="APIVoid">APIVoid</option>
								</select>
							</div>

							<div class="form-group">
								<div class="row">
									<div class="col-md-6">
										<label for="typeDropdown">Type</label> <select
											class="form-control" id="TypeData"
											onchange="getActionData(this.value); storeData('Type', this.value);">
											<option>Select...</option>
											<option value="Enrichment">Enrichment</option>
											<option value="Notification">Notification</option>
											<option value="Containment">Containment</option>
											<option value="Scheduled">Scheduled</option>
											<option value="Generic">Generic</option>
											<option value="investigate">investigate</option>
											<option value="contain">contain</option>
											<option value="Decision">Decision</option>
											<option value="Restoration">Restoration</option>
											<option value="Logging">Logging</option>
											<option value="Data Processing">Data Processing</option>
											<option value="Tagging">Tagging</option>
											<option value="Remediation">Remediation</option>
											<option value="correct">correct</option>
											<option value="Action">Action</option>
											<option value="trigger">trigger</option>
											<option value="enforce">enforce</option>
											<option value="API Request">API Request</option>
											<option value="Authenticate">Authenticate</option>
											<option value="Query">Query</option>
											<option value="Process">Process</option>
											<option value="Decision">Decision</option>
											<option value="Update">Update</option>
											<option value="Create">Create</option>
											<option value="Validation">Validation</option>
											<option value="Alerting">Alerting</option>
											<option value="Incident Management">Incident
												Management</option>
											<option value="Threat Intelligence">Threat
												Intelligence</option>
											<option value="Report Analysis">Report Analysis</option>
											<option value="Malware Analysis">Malware Analysis</option>
											<option value="HR Management">HR Management</option>
											<option value="Security Management">Security
												Management</option>
											<option value="Chatbot Messaging">Chatbot Messaging</option>
											<option value="IAM">IAM</option>
											<option value="ITSM">ITSM</option>
											<option value="Lookup">Lookup</option>
											<option value="Network Security">Network Security</option>
											<option value="Backup Managemen">Backup Managemen</option>
											<option value="Data Update">Data Update</option>
											<option value="Data Lookup">Data Lookup</option>
											<option value="Data Creation">Data Creation</option>
											<option value="Create log">Create log</option>
											<option value="Save Data">Save Data</option>
											<option value="API Listener">API Listener</option>
											<option value="API Call">API Call</option>
											<option value="Create Incident">Create Incident</option>
											<option value="Listen">Listen</option>
											<option value="Notify">Notify</option>
											<option value="Store">Store</option>
											<option value="Transform">Transform</option>
											<option value="Collect">Collect</option>
										</select>
									</div>

									<div class="col-md-6">
										<label for="Action">Action</label> <select
											class="form-control" id="ActionData"
											onchange="getFieldData(this.value); storeData('Action', this.value);">
										</select>
									</div>

									<div class="col-md-12" id="actionDropdownContainer"
										style="display: none;">
										<div class="row">
											<div class="col-md-6">
												<label for="actionDropdown">Fields</label> <select
													class="form-control" id="fieldDropdown"
													onchange="toggleInputField(this.value); storeData('Fields', this.value);">
													<option value="">--Choose Fields--</option>
													<option value="Manual">Manual</option>
													<option value="Automation">Automation</option>
												</select>
											</div>

											<div class="col-md-6">
												<div id="manualInputField" style="display: none;">
													<label for="manual">Manual Fields:</label> <input
														type="text" class="form-control" id="manual"
														placeholder="Enter values">
												</div>
												<div id="alertInputField" style="display: none;">
													<label for="automated">Automation Fields:</label> <select
														class="form-control" id="automated"
														onchange="getAlertFiled(this.value);">
													</select>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>

						<div class="modal-footer">
							<button type="button" class="btn btn-secondary" id="ActionBack"
								onclick="showChooseNodeTypeSection();">BACK</button>

							<button type="button" class="btn btn-primary" id="createAction"
								onclick="createNode(); handleSubmitUser();">CREATE</button>
						</div>

					</div>


					<!--     open modal task -->


					<div id="createTaskNodeSection" style="display: none;">
						<div class="modal-body">
							<div class="form-group">
								<label for="title">Playbook Inputs</label> <input type="text"
									class="form-control" id="title" placeholder="Enter Title"
									onblur="storeData('Title', this.value)"> <input
									id="hiddenTask" value="" style="display: none;" />

							</div>

							<div class="form-group">
								<label for="title">Description</label> <input type="text"
									class="form-control" id="description"
									placeholder="Enter Description"
									onblur="storeData('Description', this.value)">
							</div>

							<div class="form-group">
								<label for="authorizer">Authorizer</label> <select
									class="form-control" id="authorizer"
									onchange="showAuthorizer(); storeData('Authorizer', this.value);">
									<option>Select..</option>
									<option value="Velox">Velox</option>
								</select>
							</div>

							<div class="form-group">
								<input id="hiddenId" value="" style="display: none;" /> <label
									for="owner">Owner</label> <select class="form-control"
									id="owner"
									onchange="showOwner(); storeData('Owner', this.value);">
									<option>Select..</option>
									<option value="Velox">Velox</option>
								</select>

							</div>

						</div>



						<div class="modal-footer">

							<button type="button" class="btn btn-secondary"
								onclick="showChooseNodeTaskSection();">BACK</button>

							<button type="button" class="btn btn-primary"
								onclick="createNodeTask(); handleSubmitUser();">CREATE</button>
						</div>

					</div>

					<!--                       open modal Condition -->


					<div id="createConditionNodeSection" style="display: none;">
						<div class="modal-body">
							<div class="container">
								<div class="row">
									<input id="hiddenCondition" value="" style="display: none;" />
									<div class="condition-box">
										<div class="heading">Condition #1</div>
										<div class="left-value">Select a value</div>
										<div class="comparison">
											<span class="operator" onclick="storeData('Equality', '==')">==</span>
											<span class="operator"
												onclick="storeData('Inequality', '!=')">!=</span> <span
												class="operator" onclick="storeData('Operator', '>=')">>=</span>
											<span class="operator"
												onclick="storeData('GreaterThan', '>')">></span> <span
												class="operator" onclick="storeData('Equal', '=')">=</span>
											<span class="operator"
												onclick="storeData('Contains', 'contains')">contains</span>
											<span class="operator"
												onclick="storeData('NotContains', '!contains')">!contains</span>
											<span class="operator"
												onclick="storeData('NotPresent', '!present')">!present</span>
											<span class="operator" onclick="storeData('Question', '?')">?</span>
										</div>
										<div class="right-value">Select a value</div>
									</div>
									<div class="condition-new" onclick="addNewCondition();">Add
										new condition</div>
								</div>
							</div>
						</div>
						<div class="modal-footer">
							<button type="button" class="btn btn-secondary"
								onclick="showChooseNodeConditionSection();">BACK</button>
							<button type="button" class="btn btn-primary"
								onclick="createNodeCondition(); handleSubmitUser();">CREATE</button>
						</div>
					</div>

					<!-- 	open modal user choice -->

					<div id="createUserChoiceNodeSection" style="display: none;">
						<div class="modal-body">
							<div class="form-group">
								<label for="question">Question</label> <input type="text"
									class="form-control" id="question" placeholder="Enter Title"
									onblur="storeData('Question', this.value)"> <input
									id="hiddenUser" value="" style="display: none;" />

							</div>

							<div class="form-group">
								<label for="answers">Answers</label> <select
									class="form-control" id="answers"
									onchange="showAnswers(); storeData('Answers', this.value);">
									<option>Select..</option>
									<option value="success">success</option>
									<option value="failure">failure</option>
								</select>
							</div>

							<div class="form-group">
								<label for="authorizerUser">Authorizer</label> <select
									class="form-control" id="authorizerUser"
									onchange="showaAthorizerUser(); storeData('Authorizer', this.value);">
									<option>-PleaseSelect-</option>
									<option value="Velox">Velox</option>
								</select>
							</div>

							<label for="checkbox">Expires</label> <input type="checkbox"
								id="checkbox" onclick="checkbox();">

							<div class="form-group" id="expire">
								<div class="row">
									<div class="col-md-6">
										<div class="form-group">
											<label for="time"></label> <input type="text"
												class="form-control" id="time" placeholder="Enter Time"
												onblur="storeData('Time', this.value)">
										</div>
									</div>

									<div class="col-md-6">
										<label for="timeDay"></label> <select class="form-control"
											id="timeDay"
											onchange="showTimes(); storeData('TimeDays', this.value);">

											<option value="minutes">minutes</option>
											<option value="hours">hours</option>
											<option value="days">days</option>
											<option value="weeks">weeks</option>

										</select>
									</div>
								</div>
							</div>

						</div>



						<div class="modal-footer">

							<button type="button" class="btn btn-secondary"
								onclick="showChooseNodeUserChoiceSection();">BACK</button>

							<button type="button" class="btn btn-primary"
								onclick="createNodeUserChoice(); handleSubmitUser();">CREATE</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- update playbook by id -->
	<!-- 	<div class="modal fade bs-example-modal-lg modal-default1111" -->
	<!-- 		id="updatenode" tabindex="-1" role="dialog" -->
	<!-- 		aria-labelledby="myLargeModalLabel" aria-hidden="true" -->
	<!-- 		style="margin-left: 0%"> -->
	<!-- 		<div class="modal-dialog" style="width: 180%;"> -->
	<!-- 			<div class="modal-content" -->
	<!-- 				style="width: 120%; border: 2px solid #152b4b; margin-left: -10%; background-color: #101f37"> -->
	<!-- 				<div class="modal-header" -->
	<!-- 					style="margin-left: -21px; margin-top: -22px; width: 598px; background-color: #000000;"> -->
	<!-- 					<button type="button" class="close" data-bs-dismiss="modal" -->
	<!-- 						aria-label="Close" style="margin-right: -106%; margin-top: -3%"> -->
	<!-- 						<span aria-hidden="true">&times;</span> -->
	<!-- 					</button> -->
	<!-- 					<h5 class="modal-title" id="myLargeModalLabel" -->
	<!-- 						style="margin-right: 87%; text-align: center;">Edit node</h5> -->
	<!-- 				</div> -->

	<!-- 				<div class="modal-body" -->
	<!-- 					style="overflow-y: auto; overflow-x: hidden;"> -->
	<!-- 					<div class="row"> -->
	<!-- 						<div class="col-md-12"> -->
	<!-- 							<label for="typeDropdown">PlaybookId</label> <select -->
	<!-- 								class="form-control" id="Updateplaybookid" -->
	<!-- 								onchange="getPlayBookData(this.value)"> -->
	<!-- 								<option>Select...</option> -->
	<!-- 							</select> -->
	<!-- 						</div> -->

	<!-- 						<div class="form-group"> -->
	<!-- 							<label for="nodeAction">Node Name:</label> <input type="text" -->
	<!-- 								class="form-control" id="UpdateNodeName" value="" -->
	<!-- 								placeholder="Enter node name"> <input type="hidden" -->
	<!-- 								id="hiddeSr_No" value="" /> -->
	<!-- 						</div> -->

	<!-- 						<div class="form-group"> -->
	<!-- 							<label for="nodeIntegration">Connector:</label> <select -->
	<!-- 								class="form-control" id="UpdateNodeIntegration"> -->
	<!-- 								<option>Select..</option> -->
	<!-- 								<option value="SIEM">SIEM</option> -->
	<!-- 								<option value="EDR">EDR</option> -->
	<!-- 								<option value="FortiGate">FortiGate</option> -->
	<!-- 								<option value="VirusTotal">VirusTotal</option> -->
	<!-- 								<option value="AD LDAP">AD LDAP</option> -->
	<!-- 								<option value="AWS IAM">AWS IAM</option> -->
	<!-- 								<option value="Cisco Talos Intelligence">Cisco Talos -->
	<!-- 									Intelligence</option> -->
	<!-- 								<option value="Cisco Umbrella">Cisco Umbrella</option> -->
	<!-- 								<option value="Commvault Cloud">Commvault Cloud</option> -->
	<!-- 								<option value="ServiceNow">ServiceNow</option> -->
	<!-- 								<option value="CrowdStrike OAuth API">CrowdStrike OAuth -->
	<!-- 									API</option> -->
	<!-- 								<option value="G Suite for GMail">G Suite for GMail</option> -->
	<!-- 								<option value="Splunk">Splunk</option> -->
	<!-- 								<option value="MS Graph for Office 365">MS Graph forNew -->
	<!-- 									playbook Office 365</option> -->
	<!-- 								<option value="Reversinglabs A1000 v2">Reversinglabs -->
	<!-- 									A1000 v2</option> -->
	<!-- 								<option value="Zscaler">Zscaler</option> -->
	<!-- 								<option value="Firewall">Firewall</option> -->
	<!-- 								<option value="SSH">SSH</option> -->
	<!-- 								<option value="Windows Remote Management">Windows -->
	<!-- 									Remote Management</option> -->
	<!-- 								<option value="Microsoft Defender for Endpoint">Microsoft -->
	<!-- 									Defender for Endpoint</option> -->
	<!-- 								<option value="Panorama">Panorama</option> -->
	<!-- 								<option value="VirusTotal v3">VirusTotal v3</option> -->
	<!-- 								<option value="TruSTAR">TruSTAR</option> -->
	<!-- 								<option value="Rapid7 InsightVM">Rapid7 InsightVM</option> -->
	<!-- 								<option value="Type Converter">Type Converter</option> -->
	<!-- 								<option value="Tag Asset in InsightVM">Tag Asset in -->
	<!-- 									InsightVM</option> -->
	<!-- 								<option value="Cisco Meraki">Cisco Meraki</option> -->
	<!-- 								<option value=" Microsoft Teams">Microsoft Teams</option> -->
	<!-- 								<option value=" Hybrid Analysis">Hybrid Analysis</option> -->
	<!-- 								<option value=" Palo Alto Firewall">Palo Alto Firewall</option> -->
	<!-- 								<option value="ThreatConnect">ThreatConnect</option> -->
	<!-- 								<option value="Okta">Okta</option> -->
	<!-- 								<option value="Active Directory">Active Directory</option> -->
	<!-- 								<option value="Microsoft O365">Microsoft O365</option> -->
	<!-- 								<option value="Symantec DLP">Symantec DLP</option> -->
	<!-- 								<option value="Windows Defender">Windows Defender</option> -->
	<!-- 								<option value="Gmail API">Gmail API</option> -->
	<!-- 								<option value="Google OAuth">Google OAuth</option> -->
	<!-- 								<option value="Google Takeout API">Google Takeout API</option> -->
	<!-- 								<option value="Slack">Slack</option> -->
	<!-- 								<option value="Data Parser">Data Parser</option> -->
	<!-- 								<option value="Conditional Logic">Conditional Logic</option> -->
	<!-- 								<option value="Jira">Jira</option> -->
	<!-- 								<option value="Webhook">Webhook</option> -->
	<!-- 								<option value="Duo Security">Duo Security</option> -->
	<!-- 								<option value="PagerDuty">PagerDuty</option> -->
	<!-- 								<option value="HTTP Request">HTTP Request</option> -->
	<!-- 								<option value="Event Transformation">Event -->
	<!-- 									Transformation</option> -->
	<!-- 								<option value="IAM">IAM</option> -->
	<!-- 								<option value="Logging System">Logging System</option> -->
	<!-- 								<option value="IAM">IAM</option> -->
	<!-- 								<option value="ServiceNow">ServiceNow</option> -->
	<!-- 								<option value="Database">Database</option> -->
	<!-- 								<option value="SMTP">SMTP</option> -->
	<!-- 								<option value="Graph Generator">Graph Generator</option> -->
	<!-- 								<option value="Utility">Utility</option> -->
	<!-- 								<option value="Email">Email</option> -->
	<!-- 								<option value="Salesforce">Salesforce</option> -->
	<!-- 								<option value="APIVoid">APIVoid</option> -->
	<!-- 							</select> -->
	<!-- 						</div> -->

	<!-- 						<div class="form-group"> -->
	<!-- 							<div class="row"> -->
	<!-- 								<div class="col-md-6"> -->
	<!-- 									<label for="typeDropdown">Type</label> <select -->
	<!-- 										class="form-control" id="UpdateTypeData" -->
	<!-- 										onchange="getActionDataByType(this.value)"> -->
	<!-- 										<option>Select...</option> -->
	<!-- 									</select> -->
	<!-- 								</div> -->
	<!-- 								<div class="col-md-6"> -->
	<!-- 									<label for="Action">Action</label> <select class="form-control" -->
	<!-- 										id="UpdateActionData" -->
	<!-- 										onchange="UpdateGetFieldData(this.value);"> -->
	<!-- 									</select> -->
	<!-- 								</div> -->

	<!-- 								<div class="col-md-12" id="updateactionDropdownContainer" -->
	<!-- 									style="display: none;"> -->
	<!-- 									<div class="row"> -->
	<!-- 										<div class="col-md-6"> -->
	<!-- 											<label for="actionDropdown">Fields</label> <select -->
	<!-- 												class="form-control" id="UpdatefieldDropdown" -->
	<!-- 												onchange="UpdatetoggleInputField(this.value); storeData('Fields', this.value);"> -->
	<!-- 												<option>--Choose Fields--</option> -->
	<!-- 												<option value="Manual">Manual</option> -->
	<!-- 												<option value="Automation">Automation</option> -->
	<!-- 											</select> -->
	<!-- 										</div> -->
	<!-- 										<div class="col-md-6"> -->
	<!-- 											<div id="updatemanualInputField" style="display: none;"> -->
	<!-- 												<label for="updatemanual">Manual Fields:</label> <input -->
	<!-- 													type="text" class="form-control" id="updatemanual" value="" -->
	<!-- 													placeholder="Enter values" -->
	<!-- 													onblur="storeData('ManualFields', this.value)"> -->
	<!-- 											</div> -->
	<!-- 											<div id="updatealertInputField" style="display: none;"> -->
	<!-- 												<label for="updateautomated">Automation Fields:</label> <select -->
	<!-- 													class="form-control" id="updateautomated" -->
	<!-- 													onchange="updategetAlertFiled(this.value); storeData('AutomationFields', this.value);"> -->
	<!-- 												</select> -->
	<!-- 											</div> -->
	<!-- 										</div> -->
	<!-- 									</div> -->
	<!-- 								</div> -->
	<!-- 							</div> -->
	<!-- 						</div> -->
	<!-- 					</div> -->
	<!-- 					<div class="modal-footer"> -->
	<!-- 						<button type="button" class="btn btn-primary" -->
	<!-- 							id="btn btn-nodeupadte" onclick="updateNodeData()">UPDATE</button> -->
	<!-- 					</div> -->
	<!-- 				</div> -->
	<!-- 			</div> -->
	<!-- 		</div> -->
	<!-- 	</div> -->


	<div class="modal fade bs-example-modal-lg modal-default1111"
		id="updatenode" tabindex="-1" role="dialog"
		aria-labelledby="myLargeModalLabel" aria-hidden="true"
		style="margin-left: 0%;">
		<div class="modal-dialog" style="width: 180%;">
			<div class="modal-content"
				style="width: 120%; border: 2px solid #152b4b; margin-left: -10%; background-color: #101f37;">
				<div class="modal-header"
					style="margin-left: -21px; margin-top: -22px; width: 598px; background-color: #000000;">
					<button type="button" class="close" data-bs-dismiss="modal"
						aria-label="Close" style="margin-right: -106%; margin-top: -3%;">
						<span aria-hidden="true">&times;</span>
					</button>
					<h5 class="modal-title" id="myLargeModalLabel"
						style="margin-right: 87%; text-align: center;">Edit node</h5>
				</div>

				<div class="modal-body"
					style="overflow-y: auto; overflow-x: hidden;">
					<div class="row mb-2">
						<div class="col-md-12 form-group">
							<label for="Updateplaybookid">PlaybookId</label> <select
								class="form-control" id="Updateplaybookid"
								onchange="getPlayBookData(this.value)">
								<option>Select...</option>
							</select>
						</div>
					</div>

					<div class="row mb-2">
						<div class="col-md-6 form-group">
							<label for="UpdateNodeName">Node Name:</label> <input type="text"
								class="form-control" id="UpdateNodeName"
								placeholder="Enter node name"> <input type="hidden"
								id="hiddeSr_No">
						</div>
						<div class="col-md-6 form-group">
							<label for="UpdateNodeIntegration">Connector:</label> <select
								class="form-control" id="UpdateNodeIntegration">
								<option>Select..</option>
								<option value="SIEM">SIEM</option>
								<option value="EDR">EDR</option>
								<option value="FortiGate">FortiGate</option>
								<option value="VirusTotal">VirusTotal</option>
								<option value="AD LDAP">AD LDAP</option>
								<option value="AWS IAM">AWS IAM</option>
								<option value="Cisco Talos Intelligence">Cisco Talos
									Intelligence</option>
								<option value="Cisco Umbrella">Cisco Umbrella</option>
								<option value="Commvault Cloud">Commvault Cloud</option>
								<option value="ServiceNow">ServiceNow</option>
								<option value="CrowdStrike OAuth API">CrowdStrike OAuth
									API</option>
								<option value="G Suite for GMail">G Suite for GMail</option>
								<option value="Splunk">Splunk</option>
								<option value="MS Graph for Office 365">MS Graph forNew
									playbook Office 365</option>
								<option value="Reversinglabs A1000 v2">Reversinglabs
									A1000 v2</option>
								<option value="Zscaler">Zscaler</option>
								<option value="Firewall">Firewall</option>
								<option value="SSH">SSH</option>
								<option value="Windows Remote Management">Windows
									Remote Management</option>
								<option value="Microsoft Defender for Endpoint">Microsoft
									Defender for Endpoint</option>
								<option value="Panorama">Panorama</option>
								<option value="VirusTotal v3">VirusTotal v3</option>
								<option value="TruSTAR">TruSTAR</option>
								<option value="Rapid7 InsightVM">Rapid7 InsightVM</option>
								<option value="Type Converter">Type Converter</option>
								<option value="Tag Asset in InsightVM">Tag Asset in
									InsightVM</option>
								<option value="Cisco Meraki">Cisco Meraki</option>
								<option value=" Microsoft Teams">Microsoft Teams</option>
								<option value=" Hybrid Analysis">Hybrid Analysis</option>
								<option value=" Palo Alto Firewall">Palo Alto Firewall</option>
								<option value="ThreatConnect">ThreatConnect</option>
								<option value="Okta">Okta</option>
								<option value="Active Directory">Active Directory</option>
								<option value="Microsoft O365">Microsoft O365</option>
								<option value="Symantec DLP">Symantec DLP</option>
								<option value="Windows Defender">Windows Defender</option>
								<option value="Gmail API">Gmail API</option>
								<option value="Google OAuth">Google OAuth</option>
								<option value="Google Takeout API">Google Takeout API</option>
								<option value="Slack">Slack</option>
								<option value="Data Parser">Data Parser</option>
								<option value="Conditional Logic">Conditional Logic</option>
								<option value="Jira">Jira</option>
								<option value="Webhook">Webhook</option>
								<option value="Duo Security">Duo Security</option>
								<option value="PagerDuty">PagerDuty</option>
								<option value="HTTP Request">HTTP Request</option>
								<option value="Event Transformation">Event
									Transformation</option>
								<option value="IAM">IAM</option>
								<option value="Logging System">Logging System</option>
								<option value="IAM">IAM</option>
								<option value="ServiceNow">ServiceNow</option>
								<option value="Database">Database</option>
								<option value="SMTP">SMTP</option>
								<option value="Graph Generator">Graph Generator</option>
								<option value="Utility">Utility</option>
								<option value="Email">Email</option>
								<option value="Salesforce">Salesforce</option>
								<option value="APIVoid">APIVoid</option>
							</select>
						</div>
					</div>

					<div class="row mb-2">
						<div class="col-md-6 form-group">
							<label for="UpdateTypeData">Type</label> <select
								class="form-control" id="UpdateTypeData"
								onchange="getActionDataByType(this.value)">
								<option>Select...</option>
							</select>
						</div>
						<div class="col-md-6 form-group">
							<label for="UpdateActionData">Action</label> <select
								class="form-control" id="UpdateActionData"
								onchange="UpdateGetFieldData(this.value)">
							</select>
						</div>
					</div>

					<div class="row" id="updateactionDropdownContainer"
						style="display: none;">
						<div class="col-md-6 form-group">
							<label for="UpdatefieldDropdown">Fields</label> <select
								class="form-control" id="UpdatefieldDropdown"
								onchange="UpdatetoggleInputField(this.value); storeData('Fields', this.value);">
								<option>--Choose Fields--</option>
								<option value="Manual">Manual</option>
								<option value="Automation">Automation</option>
							</select>
						</div>
						<div class="col-md-6">
							<div id="updatemanualInputField" class="form-group"
								style="display: none;">
								<label for="updatemanual">Manual Fields:</label> <input
									type="text" class="form-control" id="updatemanual"
									placeholder="Enter values"
									onblur="storeData('ManualFields', this.value)">
							</div>
							<div id="updatealertInputField" class="form-group"
								style="display: none;">
								<label for="updateautomated">Automation Fields:</label> <select
									class="form-control" id="updateautomated"
									onchange="updategetAlertFiled(this.value); storeData('AutomationFields', this.value);">
								</select>
							</div>
						</div>
					</div>

					<div class="modal-footer">
						<button type="button" class="btn btn-primary" id="btn-nodeupdate"
							onclick="updateNodeData()">UPDATE</button>
					</div>
				</div>
			</div>
		</div>
	</div>


	<!-- 	delete node -->
	<div class="modal fade bs-example-modal-lg modal-default1111"
		id="deletenode" tabindex="-1" role="dialog"
		aria-labelledby="myLargeModalLabel" aria-hidden="true"
		style="margin-left: 0%">
		<div class="modal-dialog" style="width: 180%;">
			<div class="modal-content"
				style="width: 120%; border: 2px solid #152b4b; margin-left: -10%; background-color: #101f37; border-radius: 15px; padding: 20px;">
				<div class="modal-header"
					style="margin-left: -21px; margin-top: -22px; width: 598px; background-color: #000000; border-top-left-radius: 15px; border-top-right-radius: 15px;">
					<button type="button" class="close" data-bs-dismiss="modal"
						aria-label="Close" style="margin-right: -106%; margin-top: -3%">
						<span aria-hidden="true">&times;</span>
					</button>
					<h5 class="modal-title" id="myLargeModalLabel"
						style="margin-right: 82%; text-align: center;">Delete node</h5>
				</div>

				<div class="modal-body"
					style="overflow-y: auto; overflow-x: hidden;">
					<div class="row">
						<div class="col-md-12">
							<label for="typeDropdown">Node ID</label><select
								class="form-control" id="deleteid"
								onchange="deletenodename(this.value)" oninput="setnode()">
								<option>Select...</option>
							</select>
						</div>
					</div>

					<div class="form-group" id="nodediv" style="display: none;">
						<label for="nodeAction">Node Name:</label> <input type="text"
							class="form-control" id="deleteodeName" value="" readonly>
						<input type="hidden" value="" />
					</div>

					<div class="modal-footer"
						style="border-bottom-left-radius: 15px; border-bottom-right-radius: 15px;">
						<button type="button" class="btn btn-primary"
							id="btn btn-nodeupadte" onclick="deletenodeData()">DELETE</button>
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- testplaybook playbook by id -->
	<div class="modal fade bs-example-modal-lg modal-default1111"
		id="testplaybook" tabindex="-1" role="dialog"
		aria-labelledby="myLargeModalLabel" aria-hidden="true"
		style="margin-left: 0%">
		<div class="modal-dialog" style="width: 180%;">
			<div class="modal-content"
				style="width: 120%; border: 2px solid #152b4b; margin-left: -10%; background-color: #101f37">
				<div class="modal-header"
					style="margin-left: -21px; margin-top: -22px; width: 598px; background-color: #000000;">
					<button type="button" class="close" data-bs-dismiss="modal"
						aria-label="Close" style="margin-right: -106%; margin-top: -3%">
						<span aria-hidden="true">&times;</span>
					</button>
					<h5 class="modal-title" id="myLargeModalLabel"
						style="margin-right: 79%; text-align: center;">Test Playbook</h5>
				</div>

				<div class="modal-body"
					style="overflow-y: auto; overflow-x: hidden;">

					<div class="form-group">
						<label for="inputTest">Input</label> <select class="form-control"
							id="inputTest" onchange="showInputeTestPlaybook();">

							<option value="Insight" selected="selected">Insight</option>
							<option value="Custom">Custom</option>
						</select>
					</div>

					<div class="form-group">
						<label for="Id">ID</label> <input type="text" class="form-control"
							id="Id" placeholder="Enter Insight Id">
					</div>

					<div class="form-group" style="display: none;">
						<label for="JSON">JSON Data</label>
						<textarea class="form-control" id="JSON"></textarea>
					</div>


					<div class="modal-footer">
						<button type="button" class="btn btn-primary"
							id="btn-testplaybook" onclick="PlaybookRunTest()">
							<i class="fa fa-spinner fa-spin" id="headerspinner10"
								style="font-size: 24px; display: none;"></i> Run
						</button>
					</div>
				</div>
			</div>
		</div>
	</div>

	<div class="modal fade bs-example-modal-lg modal-default1111"
		id="ActionActivity12" tabindex="-1" role="dialog"
		aria-labelledby="myLargeModalLabel" aria-hidden="true"
		style="margin-left: 0%">
		<div class="modal-dialog" style="width: 180%;">
			<div class="modal-content"
				style="width: 120%; border: 2px solid #152b4b; margin-left: -10%; background-color: #101f37;">
				<div class="modal-header"
					style="margin-left: -21px; margin-top: -22px; width: 598px; background-color: #000000;">
					<button type="button" class="close" data-bs-dismiss="modal"
						aria-label="Close" style="margin-right: -106%; margin-top: -3%">
						<span aria-hidden="true">&times;</span>
					</button>
					<h5 class="modal-title" id="myLargeModalLabel"
						style="margin-right: 78%; text-align: center;">Action
						Activity</h5>
				</div>

				<div class="modal-body"
					style="overflow-y: auto; overflow-x: hidden;">
					<div class="row mb-3">
						<div class="col-md-12 form-group">
							<label for="ActionActivity">Action</label> <select
								class="form-control select2" id="ActionActivity"
								style="width: 100%;">
							</select>
						</div>
					</div>

					<div class="row mb-3">
						<div class="col-md-6 form-group">
							<label for="actionActivityType">Type</label> <select
								class="form-control" id="actionActivityType">
								<option>Select Type...</option>
								<option value="Enrichment">Enrichment</option>
								<option value="Notification">Notification</option>
								<option value="Containment">Containment</option>
								<option value="Scheduled">Scheduled</option>
								<option value="Generic">Generic</option>
								<option value="investigate">Investigate</option>
								<option value="contain">Contain</option>
								<option value="Decision">Decision</option>
								<option value="Restoration">Restoration</option>
								<option value="Logging">Logging</option>
								<option value="Data Processing">Data Processing</option>
								<option value="Tagging">Tagging</option>
								<option value="Remediation">Remediation</option>
								<option value="correct">Correct</option>
								<option value="Action">Action</option>
								<option value="trigger">Trigger</option>
								<option value="enforce">Enforce</option>
								<option value="API Request">API Request</option>
								<option value="Authenticate">Authenticate</option>
								<option value="Query">Query</option>
								<option value="Process">Process</option>
								<option value="Update">Update</option>
								<option value="Create">Create</option>
								<option value="Validation">Validation</option>
								<option value="Alerting">Alerting</option>
								<option value="Incident Management">Incident Management</option>
								<option value="Threat Intelligence">Threat Intelligence</option>
								<option value="Report Analysis">Report Analysis</option>
								<option value="Malware Analysis">Malware Analysis</option>
								<option value="Security Management">Security Management</option>
								<option value="HR Management">HR Management</option>
								<option value="Chatbot Messaging">Chatbot Messaging</option>
								<option value="IAM">IAM</option>
								<option value="ITSM">ITSM</option>
								<option value="Lookup">Lookup</option>
								<option value="Network Security">Network Security</option>
								<option value="Backup Management">Backup Management</option>
								<option value="Data Update">Data Update</option>
								<option value="Data Lookup">Data Lookup</option>
								<option value="Data Creation">Data Creation</option>
								<option value="Save Data">Save Data</option>
								<option value="API Listener">API Listener</option>
								<option value="API Call">API Call</option>
								<option value="Create Incident">Create Incident</option>
								<option value="Listen">Listen</option>
								<option value="Notify">Notify</option>
								<option value="Store">Store</option>
								<option value="Transform">Transform</option>
								<option value="Collect">Collect</option>
							</select>
						</div>

						<div class="col-md-6 form-group">
							<label for="actionActivityFields">Fields</label> <select
								class="form-control Criteriaselected" id="actionActivityFields">
								<option value="-1" selected="selected">Select...</option>
							</select>
						</div>

					</div>

					<div class="row mb-3">
						<div class="col-md-12 form-group">
							<label for="command">Commands</label>
							<textarea class="form-control" id="command" rows="4"
								placeholder="Enter commands..."></textarea>
						</div>
					</div>

					<div class="modal-footer">
						<button type="button" class="btn btn-primary"
							id="submitactionActivity">SUBMIT</button>
					</div>
				</div>
			</div>
		</div>
	</div>


	<script src="<%=request.getContextPath()%>/resources/sweetalert2@11.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-ui.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/css/JQueryBuilder/bootstrap.bundle.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/QueryBuilder.js"></script>

	<%-- 	<script src="<%=request.getContextPath()%>/static/assets/js/chart.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/static/assets/vendors/chart.js/Chart.min.js"></script>
	<!-- Datepickeer -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<!-- datepicker -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.min.js"></script>


	<script src="<%=request.getContextPath()%>/resources/highcharts.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/soaralerts.js"></script>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/highcharts-3d.js"></script> --%>
	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/variable-pie.js"></script> --%>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/js/exporting.js"></script> --%>
	<%-- 	<script src="<%=request.getContextPath()%>/resources/js/export-data.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/resources/js/accessibility.js"></script>

	<!-- End custom js for this page -->
	<!--dsgsgdgsddgggggggggggggggggggg-00000000000000  -->
	<!-- endinject -->
	<!-- Plugin js for this page -->

	<script
		src="<%=request.getContextPath()%>/resources/Listing/adminlte.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
	<%-- <script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.responsive.min.js"></script> --%>

	<script
		src="<%=request.getContextPath()%>/resources/Listing/responsive.bootstrap4.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/dist/js/Lobibox.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/resources/dist/js/notification-active.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/jszip.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.select.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
	<script type="text/javascript"
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<script src="<%=request.getContextPath()%>/static/assets/js/scope.js"></script>

	<!-- 	<script -->
	<!-- 		src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js"></script> -->
	<!-- Then your custom scripts -->
	<script
		src="<%=request.getContextPath()%>/resources/assests/drawflow/drawflow.js"></script>

	<!-- 	<script -->
	<%-- 	src="<%=request.getContextPath()%>/resources/assests/drawflow/drawflow.js"></script> --%>
	<script
		src="<%=request.getContextPath()%>/static/assets/js/drawflow.js"></script>
	<!-- <script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script> --%>

	<!-- 	<script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/admin/select2.js"></script> --%>

	<script
		src="<%=request.getContextPath()%>/resources/assests/js/jquery.min.js"></script>

	<!-- 	<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script> -->

	<!-- 	<script -->
	<!-- 		src="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js"></script> -->

	<script
		src="<%=request.getContextPath()%>/resources/assests/js/select2.min.js"></script>


</body>
</html>
