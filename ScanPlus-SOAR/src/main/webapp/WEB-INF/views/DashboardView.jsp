<%@ page contentType="text/html; charset=UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport"
	content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>ScanPlus-SIEM - Dashboard View</title>

<!-- Font Awesome CSS - Load BEFORE your custom styles -->
<link rel="stylesheet"
	href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
	integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
	crossorigin="anonymous" referrerpolicy="no-referrer" />

<!-- Fallback local Font Awesome -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/font-awesome/css/font-awesome.min.css">

<!-- SweetAlert CSS -->
<link href="<%=request.getContextPath()%>/resources/css/sweetalert/sweetalert2.min.css" rel="stylesheet">

<!-- Chart.js and plugins -->
<script src="<%=request.getContextPath()%>/resources/js/libs/chart.js"></script>
<script
	src="<%=request.getContextPath()%>/resources/js/libs/chartjs-plugin-datalabels.min.js"></script>
<script
	src="<%=request.getContextPath()%>/resources/js/libs/chartjs-plugin-zoom.min.js"></script>

<!-- SortableJS -->
<script
	src="<%=request.getContextPath()%>/resources/js/libs/Sortable.min.js"></script>
<!-- Other CSS -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/dataTables.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/adminlte.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/jstree/dist/themes/default/style.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/css/style.css">
<link rel="shortcut icon"
	href="<%=request.getContextPath()%>/static/assets/images/favicon.ico" />
<!-- Responsive DataTables CSS -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/css/bootsrapt4/responsive.bootstrap4.min.css">

<style type="text/css">
/* Add export button style */
.export-btn {
	background-color: #28a745;
	color: white;
	border: none;
	padding: 8px 16px;
	border-radius: 4px;
	cursor: pointer;
	display: flex;
	align-items: center;
	gap: 5px;
	font-size: 14px;
	transition: background-color 0.3s;
	white-space: nowrap;
}

.export-btn:hover {
	background-color: #218838;
}

.export-btn:disabled {
	background-color: #6c757d;
	cursor: not-allowed;
}

.export-btn i {
	font-size: 14px;
}

/* Black and Gray Color Scheme */
:root {
	--primary-color: #4e73ff;
	--primary-hover: #3a5bdf;
	--background-dark: #0a0a0a;
	--background-black: #000000;
	--card-bg-dark: #121212;
	--card-bg-gray: #1a1a1a;
	--card-bg-light: #222222;
	--border-color: #2d2d2d;
	--border-light: #404040;
	--text-white: #ffffff;
	--text-light: #e0e0e0;
	--text-gray: #b0b0b0;
	--text-muted: #888888;
	--accent-gray: #2a2a2a;
	--hover-gray: #333333;
	--success-color: #28a745;
	--radius: 0.5rem;
	--shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.4);
	--glow: 0 0 8px rgba(78, 115, 255, 0.5);
	--transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

html, body {
	margin: 0;
	padding: 0;
	height: 100%;
	width: 100%;
	overflow-x: hidden;
	font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
	background-color: var(--background-black);
	color: var(--text-white);
	line-height: 1.6;
}

/* Scrollbar styles */
::-webkit-scrollbar {
	width: 8px;
	height: 8px;
}

::-webkit-scrollbar-track {
	background: #1a1a1a;
	border-radius: 4px;
}

::-webkit-scrollbar-thumb {
	background-color: #4e73ff;
	border-radius: 4px;
	border: 1px solid #1a1a1a;
}

::-webkit-scrollbar-thumb:hover {
	background-color: #3a5bdf;
}

.container-scroller {
	display: flex;
	flex-direction: column;
	min-height: 100vh;
}

.page-body-wrapper {
	flex: 1;
	display: flex;
	flex-direction: column;
}

.main-panel {
	flex: 1;
	display: flex;
	flex-direction: column;
}

.dashboard-container {
	width: 100%;
	flex: 1;
	display: flex;
	flex-direction: column;
	overflow: hidden;
}

.dashboard-header {
	padding: 10px 20px;
	background-color: var(--background-black);
	border-bottom: 1px solid var(--border-color);
	display: flex;
	justify-content: space-between;
	align-items: center;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.dashboard-title {
	color: var(--text-white);
	font-size: 20px;
	margin: 0;
	font-weight: 600;
}

.dashboard-controls {
	display: flex;
	gap: 10px;
	align-items: center;
	flex-wrap: nowrap;
}

/* Sidebar Styles - FIXED for icon issues */
.metrics-sidebar {
	width: 350px;
	background-color: var(--card-bg-dark);
	padding: 15px;
	border-right: 1px solid var(--border-color);
	overflow-y: auto;
	overflow-x: hidden; /* Prevent horizontal scrollbar */
	transition: var(--transition);
	flex-shrink: 0;
	box-shadow: var(--shadow);
	box-sizing: border-box;
}

.metrics-sidebar.hidden {
	transform: translateX(-100%);
	width: 0;
	padding: 0;
	overflow: hidden;
	border-right: none;
}

.dashboard-body {
	display: flex;
	flex: 1;
	overflow: hidden;
	position: relative;
}

.chart-view {
	flex: 1;
	padding: 15px;
	overflow-y: auto;
	background-color: var(--background-black);
	transition: var(--transition);
	width: 100%;
	box-sizing: border-box;
}

/* Form Elements */
.form-group {
	margin-bottom: 1rem;
}

.form-label {
	display: block;
	margin-bottom: 0.5rem;
	font-weight: 500;
	color: var(--text-light);
	font-size: 0.875rem;
}

.form-input {
	width: 100%;
	padding: 0.75rem;
	border: 1px solid var(--border-color);
	border-radius: var(--radius);
	background-color: var(--card-bg-gray);
	color: var(--text-white);
	transition: var(--transition);
	font-size: 0.875rem;
	box-sizing: border-box;
}

.form-input::placeholder {
	color: var(--text-muted);
	font-size: 0.875rem;
}

.form-input:focus {
	outline: none;
	border-color: var(--primary-color);
	box-shadow: 0 0 0 2px rgba(78, 115, 255, 0.2);
}

/* Size Selector */
.size-selector {
	display: flex;
	flex-wrap: wrap;
	gap: 6px;
	margin-top: 6px;
}

.size-option {
	width: 100px;
	height: 40px;
	border: 1px solid var(--border-color);
	border-radius: 3px;
	display: flex;
	align-items: center;
	justify-content: center;
	cursor: pointer;
	transition: all 0.15s ease;
	background-color: var(--card-bg-gray);
	color: var(--text-white);
	text-align: center;
	padding: 5px;
	font-size: 0.75rem;
	box-sizing: border-box;
}

.size-option:hover {
	border-color: var(--primary-color);
	background-color: var(--hover-gray);
}

.size-option.selected {
	border-color: var(--primary-color);
	background-color: var(--accent-gray);
	box-shadow: 0 0 0 1px rgba(78, 115, 255, 0.3);
}

/* Buttons */
.btn {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 0.5rem;
	border-radius: var(--radius);
	font-size: 0.875rem;
	font-weight: 500;
	padding: 0.5rem 1rem;
	border: 1px solid transparent;
	cursor: pointer;
	transition: var(--transition);
	white-space: nowrap;
}

.btn-primary {
	background-color: var(--primary-color);
	color: var(--text-white);
	box-shadow: 0 2px 4px rgba(78, 115, 255, 0.2);
}

.btn-primary:hover {
	background-color: var(--primary-hover);
	box-shadow: 0 4px 8px rgba(78, 115, 255, 0.3);
	transform: translateY(-1px);
}

.btn-secondary {
	border: 1px solid var(--border-color);
	background-color: transparent;
	color: var(--text-white);
}

.btn-secondary:hover {
	background-color: var(--hover-gray);
}

/* Metric Items - FIXED for icon alignment */
.metrics-categories {
	margin-bottom: 15px;
	box-sizing: border-box;
}

.metric-category {
	margin-bottom: 10px;
	box-sizing: border-box;
}

.metric-item {
	display: flex;
	flex-direction: column;
	padding: 12px;
	margin-bottom: 8px;
	background-color: var(--card-bg-gray);
	border-radius: var(--radius);
	cursor: pointer;
	transition: var(--transition);
	border-left: 3px solid transparent;
	box-sizing: border-box;
	width: 100%;
	overflow: hidden; /* Prevent content overflow */
}

.metric-item:hover {
	background-color: var(--hover-gray);
}

.metric-item.selected {
	background-color: var(--accent-gray);
	border-left: 3px solid var(--primary-color);
	box-shadow: var(--shadow);
}

.metric-content {
	display: flex;
	align-items: center;
	gap: 12px;
	width: 100%;
	min-height: 24px;
	box-sizing: border-box;
}

/* FIX: Ensure icons have proper space and don't get cut off */
.metric-item-icon {
	min-width: 24px; /* Fixed width for icons */
	width: 24px;
	text-align: center;
	color: var(--text-gray);
	font-size: 14px;
	flex-shrink: 0; /* Prevent icon from shrinking */
}

.metric-item-name {
	color: var(--text-light);
	font-size: 14px;
	flex: 1;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	min-width: 0; /* Allow text truncation */
}

.metric-options {
	margin-top: 12px;
	padding-top: 12px;
	border-top: 1px solid var(--border-color);
	display: none;
	max-height: 300px;
	overflow-y: auto;
	overflow-x: hidden;
	box-sizing: border-box;
	width: 100%;
}

/* Chart Container */
#dashboardContainer {
	display: flex;
	flex-wrap: wrap;
	padding: 10px;
	width: 100%;
	box-sizing: border-box;
	min-height: 400px;
	gap: 10px;
}

.chart-item {
	background: var(--card-bg-dark);
	border-radius: var(--radius);
	box-shadow: var(--shadow);
	padding: 15px;
	transition: var(--transition);
	height: 400px;
	box-sizing: border-box;
	cursor: move;
	flex: 1 1 calc(50% - 10px);
	min-width: calc(50% - 10px);
	border: 1px solid var(--border-color);
	position: relative;
	overflow: hidden;
}

.chart-item:hover {
	border-color: var(--border-light);
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.6);
}

.chart-item.size-3 {
	flex: 1 1 calc(25% - 10px);
	min-width: calc(25% - 10px);
}

.chart-item.size-6 {
	flex: 1 1 calc(50% - 10px);
	min-width: calc(50% - 10px);
}

.chart-item.size-9 {
	flex: 1 1 calc(75% - 10px);
	min-width: calc(75% - 10px);
}

.chart-item.size-12 {
	flex: 1 1 calc(100% - 10px);
	min-width: calc(100% - 10px);
}

.chart-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 15px;
	user-select: none;
	min-height: 32px;
}

.chart-title {
	color: var(--text-white);
	font-size: 16px;
	margin: 0;
	font-weight: 500;
	flex: 1;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	padding-right: 10px;
}

.chart-canvas-container {
	position: relative;
	height: calc(100% - 100px);
	width: 100%;
	overflow: hidden;
	box-sizing: border-box;
}

.chart-canvas-container canvas {
	width: 100% !important;
	height: 100% !important;
	display: block;
}

.chart-footer {
	padding-top: 10px;
	border-top: 1px solid var(--border-color);
	font-size: 11px;
	color: var(--text-muted);
	text-align: center;
	margin-top: 10px;
}

.chart-btn {
	background: none;
	border: none;
	color: var(--text-gray);
	cursor: pointer;
	font-size: 14px;
	padding: 4px 8px;
	border-radius: 3px;
	transition: var(--transition);
	display: flex;
	align-items: center;
	gap: 4px;
	flex-shrink: 0;
}

.chart-btn:hover {
	color: var(--text-white);
	background-color: var(--hover-gray);
}

.empty-dashboard {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	height: 400px;
	color: var(--text-muted);
	border: 2px dashed var(--border-color);
	border-radius: var(--radius);
	text-align: center;
	width: 100%;
	background-color: var(--card-bg-gray);
}

.empty-dashboard i {
	font-size: 48px;
	margin-bottom: 15px;
	color: var(--primary-color);
}

.empty-dashboard h4 {
	color: var(--text-white);
	margin-bottom: 10px;
	font-weight: 500;
}

.empty-dashboard p {
	color: var(--text-muted);
	max-width: 400px;
	margin: 0 auto;
}

.back-btn, #toggle-sidebar-btn {
	padding: 0.5rem 1rem;
	border-radius: var(--radius);
	font-size: 0.9rem;
	background-color: var(--primary-color);
	color: var(--text-white);
	border: none;
	cursor: pointer;
	transition: var(--transition);
	display: flex;
	align-items: center;
	gap: 6px;
	white-space: nowrap;
	flex-shrink: 0;
}

.back-btn:hover, #toggle-sidebar-btn:hover {
	background-color: var(--primary-hover);
	transform: translateY(-1px);
}

.time-range-select {
	padding: 0.5rem;
	border-radius: var(--radius);
	background-color: var(--card-bg-gray);
	color: var(--text-white);
	border: 1px solid var(--border-color);
	cursor: pointer;
	font-size: 0.9rem;
	min-width: 150px;
	box-sizing: border-box;
}

.time-range-select:focus {
	outline: none;
	border-color: var(--primary-color);
	box-shadow: 0 0 0 2px rgba(78, 115, 255, 0.2);
}

.sortable-ghost {
	opacity: 0.4;
	background: rgba(78, 115, 255, 0.1);
	border: 2px dashed var(--primary-color);
}

.sortable-chosen {
	transform: scale(1.02);
	box-shadow: var(--shadow), var(--glow);
}

.sortable-drag {
	opacity: 0.9;
}

/* Form Actions */
.form-actions {
	display: flex;
	justify-content: flex-end;
	gap: 10px;
	margin-top: 1rem;
	flex-wrap: wrap;
}

/* Responsive Styles */
@media (max-width: 1200px) {
	.metrics-sidebar {
		width: 320px;
	}
	
	.chart-item, .chart-item.size-3, .chart-item.size-6, .chart-item.size-9,
		.chart-item.size-12 {
		flex: 1 1 calc(100% - 10px);
		min-width: calc(100% - 10px);
	}
}

@media (max-width: 992px) {
	.metrics-sidebar {
		position: absolute;
		z-index: 1000;
		height: 100%;
		width: 85%;
		max-width: 320px;
		border-right: none;
		left: 0;
		top: 0;
	}
	
	.metrics-sidebar.hidden {
		transform: translateX(-100%);
		width: 0;
		height: 100%;
		padding: 0;
		overflow: hidden;
	}
	
	.chart-view {
		padding: 10px;
	}
	
	.dashboard-controls {
		flex-wrap: wrap;
		gap: 8px;
	}
	
	.dashboard-header {
		padding: 10px;
		flex-wrap: wrap;
		gap: 10px;
	}
	
	.dashboard-title {
		font-size: 18px;
		margin-left: 0;
	}
}

@media (max-width: 768px) {
	.metrics-sidebar {
		width: 90%;
		max-width: 300px;
		padding: 10px;
	}
	
	.dashboard-controls {
		flex-direction: column;
		align-items: stretch;
		width: 100%;
	}
	
	.export-btn, #toggle-sidebar-btn, .back-btn, .time-range-select {
		width: 100%;
		justify-content: center;
	}
	
	.dashboard-title {
		text-align: center;
		width: 100%;
		margin-bottom: 10px;
	}
}

/* SweetAlert Customizations */
.swal2-modal {
	border: 2px solid var(--border-color);
	background-color: var(--card-bg-dark);
}

.swal2-title, .swal2-content {
	color: var(--text-white);
}

.swal2-icon.swal2-success::after, .swal2-icon.swal2-success::before,
	.swal2-icon.swal2-success .fix {
	background: var(--card-bg-dark);
}

.swal2-icon.swal2-success .placeholder {
	border: 6px solid var(--success-color);
}

/* Chart color overrides for dark theme */
.chartjs-render-monitor {
	filter: brightness(1.2) contrast(1.1);
}

/* Selection states */
.selectable-item:active, .selectable-item:focus {
	outline: 2px solid var(--primary-color);
	outline-offset: 2px;
}

/* Loading state */
.loading {
	opacity: 0.7;
	pointer-events: none;
}

.loading::after {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 40px;
	height: 40px;
	border: 3px solid var(--border-color);
	border-top-color: var(--primary-color);
	border-radius: 50%;
	animation: spin 1s linear infinite;
}

@keyframes spin {
	to { transform: translate(-50%, -50%) rotate(360deg); }
}

/* Tooltip styling */
.tooltip {
	background-color: var(--card-bg-dark);
	color: var(--text-white);
	border: 1px solid var(--border-color);
	padding: 8px 12px;
	border-radius: var(--radius);
	box-shadow: var(--shadow);
	font-size: 0.875rem;
	max-width: 300px;
	z-index: 1000;
}

/* FIX: Sidebar heading styling */
.sidebar-heading {
	display: flex;
	align-items: center;
	gap: 10px;
	margin-bottom: 20px;
	padding-bottom: 10px;
	border-bottom: 1px solid var(--border-color);
}

.sidebar-heading i {
	color: var(--primary-color);
	font-size: 16px;
	flex-shrink: 0;
}

.sidebar-heading h4 {
	color: var(--text-white);
	margin: 0;
	font-weight: 600;
	font-size: 16px;
	flex: 1;
}

/* FIX: Ensure chevron icon doesn't break */
.metric-content .fa-chevron-down {
	flex-shrink: 0;
	color: var(--text-gray);
	font-size: 12px;
	transition: transform 0.3s ease;
}

.metric-item.selected .fa-chevron-down {
	transform: rotate(180deg);
	color: var(--primary-color);
}

/* FIX: Ensure all icons have proper Font Awesome styling */
.fas, .far, .fab, .fa {
	font-family: "Font Awesome 6 Free", "Font Awesome 6 Pro", "FontAwesome", "Font Awesome 5 Free", "Font Awesome 5 Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
	font-weight: 900;
	font-style: normal;
	font-variant: normal;
	line-height: 1;
	text-rendering: auto;
	-webkit-font-smoothing: antialiased;
	-moz-osx-font-smoothing: grayscale;
}

/* Fix for Font Awesome icon display issues */
.fa-user-lock:before { content: "\f502"; }
.fa-network-wired:before { content: "\f6ff"; }
.fa-cogs:before { content: "\f085"; }
.fa-file-alt:before { content: "\f15c"; }
.fa-shield-alt:before { content: "\f3ed"; }
.fa-chart-line:before { content: "\f201"; }
.fa-bars:before { content: "\f0c9"; }
.fa-file-pdf:before { content: "\f1c1"; }
.fa-arrow-left:before { content: "\f060"; }
.fa-times:before { content: "\f00d"; }
.fa-plus:before { content: "\f067"; }
.fa-chart-pie:before { content: "\f200"; }
.fa-chevron-down:before { content: "\f078"; }

/* Fallback for when Font Awesome fails to load */
.fallback-icon {
	display: inline-block;
	width: 20px;
	height: 20px;
	background-color: var(--primary-color);
	mask-size: contain;
	mask-position: center;
	mask-repeat: no-repeat;
	-webkit-mask-size: contain;
	-webkit-mask-position: center;
	-webkit-mask-repeat: no-repeat;
}

.fa-user-lock.fallback-icon {
	mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm89.6 32h-16.7c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16h-16.7C60.2 288 0 348.2 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-74.2-60.2-134.4-134.4-134.4z"/></svg>');
	-webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm89.6 32h-16.7c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16h-16.7C60.2 288 0 348.2 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-74.2-60.2-134.4-134.4-134.4z"/></svg>');
}

/* Additional font face declaration for Font Awesome */
@font-face {
	font-family: 'Font Awesome 6 Free';
	font-style: normal;
	font-weight: 900;
	font-display: block;
	src: url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-solid-900.woff2") format("woff2"),
		 url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-solid-900.ttf") format("truetype");
}

/* Icon loading indicator */
.icon-loading {
	position: relative;
}

.icon-loading::before {
	content: '';
	position: absolute;
	width: 100%;
	height: 100%;
	background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
	animation: loading-shimmer 1.5s infinite;
}

@keyframes loading-shimmer {
	0% { transform: translateX(-100%); }
	100% { transform: translateX(100%); }
}

/* Prevent text wrapping in metric names */
.no-wrap {
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}
</style>
</head>

<body class="dark-mode">
	<div class="nirvana-content-bg-color container-scroller">
		<div class="container-fluid page-body-wrapper">
			<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" />
			<div class="main-panel">
				<div class="nirvana-content-bg-color content-wrapper"
					style="width: 128%; margin-left: -14%; margin-top: -2%; margin-bottom: -3%;">
					<div id="logreport">
						<div class="dashboard-container">
							<div class="dashboard-header">
								<h2 class="dashboard-title" id="dashboardTitle">Loading
									Dashboard...</h2>
								<div class="dashboard-controls">
									<!-- Add Export PDF Button -->
									<button id="exportPdfBtn" class="export-btn">
										<i class="fas fa-file-pdf"></i> Export PDF
									</button>
									<button id="toggle-sidebar-btn" class="btn btn-primary">
										<i class="fas fa-bars sidebar-toggle-icon"></i> Toggle Sidebar
									</button>
									<select id="timeRangeSelect" class="time-range-select">
										<option value="24h">Last 24 Hours</option>
										<option value="7d">Last 7 Days</option>
										<option value="30d">Last 30 Days</option>
									</select>
									<button class="back-btn"
										onclick="window.location.href='<%=request.getContextPath()%>/healthdashboard/createdynamicdashboard?dashboardId=<%=request.getParameter("dashboardId")%>'">
										<i class="fas fa-arrow-left"></i> Back to Dashboard Manager
									</button>
								</div>
							</div>
							<div class="dashboard-body">
								<div class="metrics-sidebar hidden">
									<div class="metrics-categories">
										<div class="sidebar-heading">
											<i class="fas fa-chart-line"></i>
											<h4>Add New Chart</h4>
										</div>
										<%
										String[] categories = { "authentication", "network", "system", "file", "threat" };
										String[] categoryNames = { "Authentication and Authorization", "Network Activity", "System and Process Activity",
												"File and Binary Analysis", "Threat Intelligence and Alerts" };
										String[] categoryIcons = { "fa-user-lock", "fa-network-wired", "fa-cogs", "fa-file-alt", "fa-shield-alt" };
										%>
										<%
										for (int i = 0; i < categories.length; i++) {
										%>
										<div class="metric-category">
											<div class="metric-item" data-category="<%=categories[i]%>">
												<div class="metric-content">
													<i class="fas <%=categoryIcons[i]%> metric-item-icon"></i>
													<span class="metric-item-name"><%=categoryNames[i]%></span>
													<i class="fas fa-chevron-down"></i>
												</div>
												<div class="metric-options">
													<div class="form-group">
														<label class="form-label">Chart Name</label> <input
															type="text" class="form-input chart-name-input"
															placeholder="Enter chart name">
													</div>
													<div class="form-group">
														<label class="form-label">Key Field</label> <select
															class="form-input field-select">
															<option value="">Select Field</option>
														</select>
													</div>
													<div class="form-group">
														<label class="form-label">Visualization Type</label> <select
															class="form-input chart-type-select">
															<option value="">Select Chart Type</option>
															<option value="bar">Bar Chart</option>
															<option value="pie">Pie Chart</option>
															<option value="doughnut">Doughnut Chart</option>
															<option value="line">Line Chart</option>
															<option value="radar">Radar Chart</option>
															<option value="area">Area Chart</option>
														</select>
													</div>
													<div class="xy-axis-selection" style="display: none;">
														<div class="form-group">
															<label class="form-label">Y-Axis Aggregation</label> <select
																class="form-input y-axis-select">
																<option value="">Select Aggregation</option>
																<option value="count">Count</option>
																<option value="sum">Sum</option>
																<option value="average">Average</option>
																<option value="min">Minimum</option>
																<option value="max">Maximum</option>
																<option value="median">Median</option>
																<option value="unique_count">Unique Count</option>
															</select>
														</div>
													</div>
													<div class="form-group">
														<label class="form-label">Top Records</label> <select
															class="form-input top-records-select">
															<option value="5">Top 5</option>
															<option value="10">Top 10</option>
															<option value="15">Top 15</option>
															<option value="20">Top 20</option>
															<option value="100">All</option>
														</select>
													</div>
													<div class="form-group">
														<label class="form-label">Minimum Chart Size</label>
														<div class="size-selector">
															<div class="size-option" data-size="3">Small</div>
															<div class="size-option" data-size="6">Medium</div>
															<div class="size-option" data-size="9">Large</div>
															<div class="size-option" data-size="12">X-Large</div>
														</div>
													</div>
													<div class="form-actions">
														<button class="btn btn-secondary cancel-metric-btn">
															<i class="fas fa-times"></i> Cancel
														</button>
														<button class="btn btn-primary add-to-dashboard-btn">
															<i class="fas fa-plus"></i> Add Chart
														</button>
													</div>
												</div>
											</div>
										</div>
										<%
										}
										%>
									</div>
								</div>
								<div class="chart-view">
									<div id="dashboardContainer">
										<div class="empty-dashboard">
											<i class="fas fa-chart-pie"></i>
											<h4>Loading dashboard...</h4>
											<p>Please wait while we load your dashboard Widgets.</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<jsp:include page="/WEB-INF/views/controlsidebar.jsp" />
	</div>

	<!-- JavaScript Includes - FIXED ORDER -->

	<!-- jQuery first -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/jquery/dist/jquery.min.js"></script>

	<!-- Bootstrap and related -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap/dist/js/bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-daterangepicker/daterangepicker.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/bootstrap-datetimepicker-master/js/bootstrap-datetimepicker.js"></script>

	<!-- DataTables core -->
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>

	<!-- DataTables extensions - Load Responsive AFTER core -->
	<script
		src="<%=request.getContextPath()%>/static/bootstrap4/dataTables.responsive.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/bootstrap4/responsive.bootstrap4.min.js"></script>

	<!-- DataTables buttons and other extensions -->
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/jszip.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min_backup.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>

	<!-- Other libraries -->
	<script
		src="<%=request.getContextPath()%>/resources/js/Multiselect/bootstrap-multiselect.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/js/sweetalert/sweetalert2.min.js"></script>
	<!-- PDF Libraries -->
	<script
		src="<%=request.getContextPath()%>/static/cloudflare/jspdf.umd.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/cloudflare/jspdf.plugin.autotable.min.js"></script>
	
	<!-- Font Awesome JS for dynamic icon loading if needed -->
	<script
		src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/js/all.min.js"
		integrity="sha512-fD9DI5bZwQxOi7MhYWnnNPlvXdp/2Pj3XSTRrFs5FQa4mizyGLnJcN6tuvUS6LbmgN1ut+XGSABKvjN0H6Aoow=="
		crossorigin="anonymous" referrerpolicy="no-referrer"></script>
		
	<!-- Your custom JS -->
	<script
		src="<%=request.getContextPath()%>/static/assets/js/DashboardView.js"></script>
		
	<!-- Script to check if Font Awesome loaded properly -->
	<script>
		$(document).ready(function() {
			// Check if Font Awesome is loaded
			setTimeout(function() {
				var testIcon = document.createElement('i');
				testIcon.className = 'fas fa-check';
				testIcon.style.position = 'absolute';
				testIcon.style.left = '-9999px';
				document.body.appendChild(testIcon);
				
				var iconWidth = testIcon.offsetWidth;
				var iconHeight = testIcon.offsetHeight;
				
				// If icons are not loading properly (0x0 size), show fallback
				if (iconWidth === 0 || iconHeight === 0) {
					console.warn('Font Awesome not loaded properly, using fallback icons');
					// Add fallback class to all icons
					$('.fas, .far, .fab').addClass('fallback-icon');
				}
				
				document.body.removeChild(testIcon);
			}, 1000);
		});
	</script>
</body>
</html>