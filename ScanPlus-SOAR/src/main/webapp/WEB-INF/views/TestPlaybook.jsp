<%@ page language="java" contentType="text/html; charset=ISO-8859-1"
	pageEncoding="ISO-8859-1"%>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="ie=edge">
<title>SOAR Playbook</title>


<style type="text/css">

.dark-mode {
	background-color: #101f37 !important;
	color: #fff;
}




</style>




<script
	src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.13.0/js/all.min.js"
	integrity="sha256-KzZiKy0DWYsnwMF+X1DvQngQ2/FxF7MF3Ff72XcpuPs="
	crossorigin="anonymous"></script>
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/assests/drawflow/testPlaybook.css" />
<!-- <link rel="stylesheet" type="text/css" -->
<%-- 	href="<%=request.getContextPath()%>/resources/assests/drawflow/beautiful.css" /> --%>
<link rel="stylesheet"
	href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.13.0/css/all.min.css"
	integrity="sha256-h20CPZ0QyXlBuAw7A+KluUYx/3pK+c7lYEpqLTlxjYQ="
	crossorigin="anonymous" />
<link
	href="https://fonts.googleapis.com/css2?family=Roboto&display=swap"
	rel="stylesheet">
<link rel="stylesheet"
	href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">
<link rel="stylesheet"
	href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.1/css/all.min.css">


<script src="https://cdn.jsdelivr.net/npm/sweetalert2@9"></script>
<script src="https://unpkg.com/micromodal/dist/micromodal.min.js"></script>

<script
	src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.14.7/umd/popper.min.js"></script>
<script
	src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js"></script>
<link rel="stylesheet"
	href="https://stackpath.bootstrapcdn.com/bootstrap/4.3.1/css/bootstrap.min.css">

<script
	src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.14.7/umd/popper.min.js"></script>
<script
	src="https://cdnjs.cloudflare.com/ajax/libs/html-to-image/1.11.11/html-to-image.js"
	integrity="sha512-zPMZ/3MBK+R1rv6KcBFcf7rGwLnKS+xtB2OnWkAxgC6anqxlDhl/wMWtDbiYI4rgi/NrCJdXrmNGB8pIq+slJQ=="
	crossorigin="anonymous" referrerpolicy="no-referrer"></script>
<script
	src="https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js"></script>
<script
	src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>

</head>
<body class="dark-mode">

    <input type="hidden" id="testplaybookname" value="<%=request.getParameter("playbookName")%>">

	<div id="app" class="automation_user_app">
	
	<nav id="topbar" class="navbar navbar-expand-md navbar-light fixed-top">
    <button class="toggle-navbar-nav navbar-toggler collapsed" type="button" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
    </button>
    <div class="navbar-collapse collapse" id="responsive-navbar-nav">
        <div class="nav-left me-auto navbar-nav">
            <a class="nav-link" href="#" data-rr-ui-event-key="0" style="color: white; font-weight: bold">
                Playbook Automation
            </a>
        </div>
        <div class="nav-right navbar-nav" id="navbar-right">
            <div class="menu-item">
                <a href="#support" class="menu-button-item menu-button-item-icon btn-sm nav-link" data-rr-ui-event-key="#support">
                    <i class="icon icon-question-circle icon-xl" data-testid="icon-question-circle"></i>
                </a>
            </div>
            <div class="menu-item rounded-1 hover-dropdown not-open inactive">
                <button type="button" class="menu-button-item menu-button-item-icon btn btn-outline-primary btn-sm">
                    <i class="fas fa-cog icon-xl" data-testid="icon-cog"></i>
                </button>
                <div class="dropdown-menu dropdown-menu-right"  style="margin-right: 20px;"   data-testid="dropdown-menu">
                    <a href="#automation-settings" class="dropdown-item">Automation</a>
                    <a href="#setting_general" class="dropdown-item">Settings</a>
                </div>
            </div>
        </div>
    </div>
</nav>




<div class="row py-5">
    <div class="col-lg-8 mx-auto">

				<div class="card mb-4"
					style="margin-left: -188px; height: 132%; margin-top: -57px; width: 143%; background-color: #0c1320;">
					<div class="card-body p-5">
					
					<h4 style="color: #3d45c6;">Playbook</h4>
						
						<div class="custom-scrollbar-css p-2">
							

							
                            <div>
								<table id="PlaybookNameTable" style="border: 1px solid #3d3d3f;">
									<tr>
										<th style="color: white;">NAME</th>
										<th style="color: white;">STATUS</th>
										<th style="color: white;">START</th>
										<th style="color: white;">END</th>
									</tr>
									<tr>
										<td style="color: white;"></td>
										<td class="green"></td>
										<td style="color: white;"></td>
										<td style="color: white;"></td>
									</tr>
								</table>
							</div>
							
							
							<h4 style="color: #3d45c6; margin-top: 52px">Filtered Result</h4>
							
							
							
							
							
<div class="event-results flex-grow-1 mb-3 pb-0 ">
   <div class="runbook-info-container d-flex flex-row">
      <h5 style="color: white;"></h5>
      <div><span class="ms-3"><i data-testid="icon-information" class="icon icon-information"></i></span></div>
   </div>
   
   
   <div class="action-result mb-4 containment card" style="background-color: #020615;">
      <div class="card-header">
         <div class="d-flex">
            <div class="flex-grow-1 left-elements">
               <div class="header-title-container"><span><button type="button" class="title btn btn-link"><span class="header-title">Check User Active Directory</span></button></span><span class="status text-success">Success</span></div>
<!--                <span class="status text-danger">Failed</span> -->
               <span class="actions">
                 
               </span>
            </div>
            <div class="flex-grow-1 center-elements"></div>
            <div class="flex-grow-1 right-elements"></div>
         </div>
      </div>
   </div>
   <div class="action-result mb-4 condition-result card" style="background-color: #020615;">
      <div class="card-header">
         <div class="d-flex">
            <div class="flex-grow-1 left-elements">
               <span><button type="button" class="title btn btn-link">Condition</button></span><span class="status text-success">Success</span>
               <span class="actions">
                  <div class="d-inline-block"><i data-testid="icon-information" class="icon icon-information"></i></div>
               </span>
            </div>
            <div class="flex-grow-1 center-elements"></div>
            <span class="flex-grow-1 right-elements">
               <span>
                  <div class="collapse-icon"><i data-testid="icon-chevron-down" class="icon icon-chevron-down"></i></div>
               </span>
            </span>
         </div>
      </div>
      <div class="collapse ">
         <div class="p-0 m-0 card-body">
            <div class="result-content">
               <div class="card-input-table-container">
                  <span class="table2-wrapper standard last-row-max-0">
                     
                  </span>
               </div>
            </div>
         </div>
      </div>
   </div>
   <div class="action-result mb-4 enrichment card" style="background-color: #020615;">
      <div class="card-header">
         <div class="d-flex">
            <div class="flex-grow-1 left-elements">
               <div class="header-title-container"><span><button type="button" class="title btn btn-link"><span class="header-title">User Already Blocked</span></button></span> <span class="status text-success">Success</span></div>
              
               <span class="actions">
                  <div class="icon-container"><i data-testid="icon-information" class="icon icon-information"></i></div>
               </span>
            </div>
            
            <div class="flex-grow-1 right-elements">
               <span>
                  <div class="collapse-icon"><i data-testid="icon-chevron-down" class="icon icon-chevron-down"></i></div>
               </span>
            </div>
         </div>
      </div>
      <div class="collapse ">
         <div class="p-0 m-0 card-body">
            <div class="error-content">
               <div class="text-danger mb-0 alert alert-sm border border-danger rounded ">Closed The Incidents</div>
            </div>
         </div>
      </div>
   </div>
   
   
   <div class="action-result mb-4 enrichment card" style="background-color: #020615;">
      <div class="card-header">
         <div class="d-flex">
            <div class="flex-grow-1 left-elements">
               <div class="header-title-container"><span><button type="button" class="title btn btn-link"><span class="header-title">Closed The Incidents</span></button></span> <span class="status text-success">Success</span></div>
              
               <span class="actions">
                  <div class="icon-container"><i data-testid="icon-information" class="icon icon-information"></i></div>
               </span>
            </div>
            <div class="flex-grow-1 center-elements"></div>
            <div class="flex-grow-1 right-elements">
               <span>
                  <div class="collapse-icon"><i data-testid="icon-chevron-down" class="icon icon-chevron-down"></i></div>
               </span>
            </div>
         </div>
      </div>
      <div class="collapse ">
         <div class="p-0 m-0 card-body">
            <div class="error-content">
               <div class="text-danger mb-0 alert alert-sm border border-danger rounded ">ERROR: Unexpected error during automatic action execution: Resource name not found</div>
            </div>
         </div>
      </div>
   </div>


<!--    <div class="action-result mb-4 condition-result card" style="background-color: #020615;"> -->
<!--       <div class="card-header"> -->
<!--          <div class="d-flex"> -->
<!--             <div class="flex-grow-1 left-elements"> -->
<!--                <span><button type="button" class="title btn btn-link">Condition</button></span><span class="status text-success">Success</span> -->
<!--                <span class="actions"> -->
<!--                   <div class="d-inline-block"><i data-testid="icon-information" class="icon icon-information"></i></div> -->
<!--                </span> -->
<!--             </div> -->
<!--             <div class="flex-grow-1 center-elements"></div> -->
<!--             <span class="flex-grow-1 right-elements"> -->
<!--                <span> -->
<!--                   <div class="collapse-icon"><i data-testid="icon-chevron-down" class="icon icon-chevron-down"></i></div> -->
<!--                </span> -->
<!--             </span> -->
<!--          </div> -->
<!--       </div> -->
<!--       <div class="collapse "> -->
<!--          <div class="p-0 m-0 card-body"> -->
<!--             <div class="loader-wrapper d-flex justify-content-center align-items-center h-100 flex-column"> -->
<!--                <div class="m-5 spinner-border text-primary"></div> -->
<!--             </div> -->
<!--          </div> -->
<!--       </div> -->
<!--    </div> -->


<!--    <div class="action-result mb-4 enrichment card" style="background-color: #020615;"> -->
<!--       <div class="card-header">  -->
<!--          <div class="d-flex"> -->
<!--             <div class="flex-grow-1 left-elements"> -->
<!--                <div class="header-title-container"><span><button type="button" class="title btn btn-link"><span class="header-title">Check if Carbon Black Enterprise Response is enabled</span></button></span> <span class="status text-danger">Failed</span></div> -->
            
<!--                <span class="actions"> -->
<!--                   <div class="icon-container"><i data-testid="icon-information" class="icon icon-information"></i></div> -->
<!--                </span> -->
<!--             </div> -->
<!--             <div class="flex-grow-1 center-elements"></div> -->
<!--             <div class="flex-grow-1 right-elements"> -->
<!--                <span> -->
<!--                   <div class="collapse-icon"><i data-testid="icon-chevron-down" class="icon icon-chevron-down"></i></div> -->
<!--                </span> -->
<!--             </div> -->
<!--          </div> -->
<!--       </div> -->
<!--       <div class="collapse "> -->
<!--          <div class="p-0 m-0 card-body"> -->
<!--             <div class="error-content"> -->
<!--                <div class="text-danger mb-0 alert alert-sm border border-danger rounded ">ERROR: Unexpected error during automatic action execution: Resource name not found</div> -->
<!--             </div> -->
<!--          </div> -->
<!--       </div> -->
<!--    </div> -->
   
   
   
<!--    <div class="action-result mb-4 enrichment card" style="background-color: #020615;"> -->
<!--       <div class="card-header"> -->
<!--          <div class="d-flex"> -->
<!--             <div class="flex-grow-1 left-elements"> -->
<!--                <div class="header-title-container"><span><button type="button" class="title btn btn-link"><span class="header-title">Collect the MD5 hashes to block</span></button></span><span class="status text-danger">Failed</span></div> -->
             
<!--                <span class="actions"> -->
<!--                   <div class="icon-container"><i data-testid="icon-information" class="icon icon-information"></i></div> -->
<!--                </span> -->
<!--             </div> -->
<!--             <div class="flex-grow-1 center-elements"></div> -->
<!--             <div class="flex-grow-1 right-elements"> -->
<!--                <span> -->
<!--                   <div class="collapse-icon"><i data-testid="icon-chevron-down" class="icon icon-chevron-down"></i></div> -->
<!--                </span> -->
<!--             </div> -->
<!--          </div> -->
<!--       </div> -->
<!--       <div class="collapse "> -->
<!--          <div class="p-0 m-0 card-body"> -->
<!--             <div class="error-content"> -->
<!--                <div class="text-danger mb-0 alert alert-sm border border-danger rounded ">ERROR: Unexpected error during automatic action execution: Resource name not found</div> -->
<!--             </div> -->
<!--          </div> -->
<!--       </div> -->
<!--    </div> -->
   
   
   
   
</div>
							
							
							
						</div>
					</div>
				</div>
			</div>
  </div>
		
		
		</div>


















































		<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<!-- <script -->
	<%-- src="<%=request.getContextPath()%>/resources/assests/drawflow/drawflow.js"></script> --%>


	<script
		src="<%=request.getContextPath()%>/static/assets/js/TestPlaybook.js"></script>

	<script
		src="https://maxcdn.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js"></script>

	<!-- <script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script> --%>

	<script
		src="<%=request.getContextPath()%>/resources/assests/drawflow/drawflow-element.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/assests/drawflow/webpack.config.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/assests/drawflow/gulpfile.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/assests/drawflow/package.json"></script>

	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>







</body>
</html>
