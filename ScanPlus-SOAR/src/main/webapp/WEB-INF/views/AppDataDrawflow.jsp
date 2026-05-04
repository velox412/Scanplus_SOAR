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
</style>




<script
	src="https://maxcdn.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js"></script>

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


<script
	src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.13.0/js/all.min.js"
	integrity="sha256-KzZiKy0DWYsnwMF+X1DvQngQ2/FxF7MF3Ff72XcpuPs="
	crossorigin="anonymous"></script>
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/assests/drawflow/drawflow.css" />
<link rel="stylesheet" type="text/css"
	href="<%=request.getContextPath()%>/resources/assests/drawflow/beautiful.css" />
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






			<div id="drawflow" ondrop="drop(event)" ondragover="allowDrop(event)">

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
						title="zoom rest" onclick="editor.zoom_reset()"></i> <i
						class="fas fa-search-plus" title="zoom in"
						onclick="editor.zoom_in()"></i>
				</div>

				<div class="progress-bar-container">
					<div class="progress-bar"></div>
				</div>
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
						<li class="item">Integration</li>
					</ul>


				</div>
			</div>

		</div>
	</div>



	<script
		src="<%=request.getContextPath()%>/static/assets/resources/autocomplete/jquery-3.6.0.js"></script>
	<!-- 	<script -->
	<%-- 	src="<%=request.getContextPath()%>/resources/assests/drawflow/drawflow.js"></script> --%>


	<script
		src="<%=request.getContextPath()%>/static/assets/js/drawflow.js"></script>



	<!-- <script -->
	<%-- 		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script> --%>





	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>

</body>
</html>
