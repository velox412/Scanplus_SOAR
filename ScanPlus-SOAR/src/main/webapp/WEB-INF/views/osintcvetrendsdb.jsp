<%@ page language="java" contentType="text/html; charset=ISO-8859-1"
	pageEncoding="ISO-8859-1"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="ISO-8859-1">
<title>ScanPlus-SOAR</title>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/osint/css/dashboard.css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/osint/css/component.css" />
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/static/assets/osint/css/osint.css" />
<!-- Font Awesome Icons -->
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/fa/css/all.min.css">
<link
	href="<%=request.getContextPath()%>/resources/css/sweetalert/select.dataTables.min.css"
	rel="stylesheet" type="text/css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">
<link rel="stylesheet"
	href="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.css">

<style type="text/css">
/* Card container */
.card-body {
	padding: 1rem;
	background-color: #1f2937;
	border-radius: 10px;
	box-shadow: 0 0 10px rgba(0, 0, 0, 0.6);
	overflow-x: auto;
	overflow-y: hidden;
	white-space: nowrap;
}

/* Table styling */
.table {
	width: 100%;
	border-collapse: collapse;
	font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
	font-size: 14px;
	color: #eee;
	background-color: #1f2937;
}

.table th, .table td {
	padding: 10px 12px;
	text-align: left;
	border: 1px solid #444;
	vertical-align: top;
}

.table thead th {
	background-color: #1f2937;
	color: #fff;
	font-weight: 600;
}

.table tbody tr:hover {
	background-color: #1f2937;
	cursor: pointer;
}

.table tbody tr:nth-child(even) {
	background-color: #1f2937;
}
/* Scrollbar styling */
.card-body::-webkit-scrollbar {
	height: 8px;
}

.card-body::-webkit-scrollbar-thumb {
	background-color: #1f2937;
	border-radius: 4px;
}

.card-body::-webkit-scrollbar-track {
	background-color: #1f2937;
}

/* DataTable search bar */
.dataTables_filter label {
	color: #fff;
	font-weight: normal;
}

.dataTables_filter input {
	background-color: #1e1e1e;
	color: #fff;
	border: 1px solid #444;
	border-radius: 4px;
	padding: 5px 10px;
	margin-left: 6px;
	width: 180px; /* match image size */
}

/* Button styling */
.dt-buttons .dt-button {
	background-color: #3a3f5c;
	color: #fff;
	border: 1px solid #555;
	border-radius: 4px;
	padding: 6px 12px;
	margin-right: 6px;
	font-size: 13px;
	transition: background 0.3s ease;
}

.dt-buttons .dt-button:hover {
	background-color: #505673;
}

/* Pagination styling */
.dataTables_wrapper .dataTables_paginate .paginate_button {
	color: #fff !important;
	background-color: #2c2f45 !important;
	border: 1px solid #555;
	border-radius: 4px;
	padding: 5px 10px;
	margin: 0 2px;
}

.dataTables_wrapper .dataTables_paginate .paginate_button.current {
	background-color: #495078 !important;
	font-weight: bold;
}

/* Page info text */
.dataTables_info {
	color: #ccc;
	padding-top: 10px;
}
</style>
</head>

<body class="dark-theme">
	<div class="app-container">
		<header class="main-header">
			<div class="header-content">
				<%-- 				<jsp:include page="/WEB-INF/views/dashboardnavigation.jsp" /> --%>
				<%-- 				<jsp:include page="/WEB-INF/views/SoarNavbars.jsp" /> --%>
				<div class="logo-container">
					<!-- 					<div class="logo-icon"> -->
					<!-- 						<div class="shield-icon"></div> -->
					<!-- 					</div> -->
					<h1>ThreatLens</h1>
				</div>


				<div class="header-actions">
					<button id="theme-toggle" class="theme-toggle"
						aria-label="Toggle theme">
						<span class="theme-icon"></span>
					</button>

					<!-- 					<div class="notification-bell"> -->
					<!-- 						<span class="notification-count">3</span> -->
					<!-- 					</div> -->
					<!-- 					<div class="user-profile"> -->
					<!-- 						<div class="profile-image"></div> -->
					<!-- 					</div> -->

				</div>
			</div>
		</header>

		<div class="dashboard-container">
			<nav class="sidebar">
				<ul class="nav-items">
					<li class="nav-item active" data-section="dashboard">
						<!-- 					<span --> <!-- 						class="nav-icon dashboard-icon"></span>  -->

						<span class="nav-label">Dashboard</span>
					</li>
					<li class="nav-item" data-section="osint">
						<!-- 					<span --> <!-- 						class="nav-icon osint-icon"></span>  -->

						<span class="nav-label">OSINT</span>
					</li>
					<li class="nav-item" data-section="cve">
						<!-- 					<span --> <!-- 						class="nav-icon cve-icon"></span>  -->

						<span class="nav-label">CVE</span>

					</li>
					<li class="nav-item" data-section="trends">
						<!-- 					<span --> <!-- 						class="nav-icon trends-icon"></span>  -->

						<span class="nav-label">Trends</span>
					</li>
					<li class="nav-item" data-section="vulnerabilities">
						<!-- 					<span --> <!-- 						class="nav-icon vuln-icon"></span> -->
						<span class="nav-label">Vulnerabilities</span>
					</li>
					<!-- 					<li class="nav-item" data-section="settings"><span -->
					<!-- 						class="nav-icon settings-icon"></span> <span class="nav-label">Settings</span> -->
					<!-- 					</li> -->
				</ul>
			</nav>

			<main class="content-area">
				<div id="dashboard-section" class="dashboard-section active">
					<div class="section-header">
						<h2>Security Dashboard</h2>
						<div class="time-filter">
							<button class="time-btn active" data-time="day">Day</button>
							<button class="time-btn" data-time="week">Week</button>
							<button class="time-btn" data-time="month">Month</button>
						</div>
					</div>

					<div class="dashboard-summary">
						<div class="summary-card threat-level">
							<div class="card-header">
								<h3>Threat Level</h3>
							</div>
							<div class="card-content">
								<div class="threat-meter high">
									<div class="threat-indicator"></div>
									<span class="threat-value">High</span>
								</div>
							</div>
							<div class="card-footer">
								<span>3 critical issues need attention</span>
							</div>
						</div>

						<div class="summary-card active-threats">
							<div class="card-header">
								<h3>Active Threats</h3>
							</div>
							<div class="card-content">
								<div class="metric-value">24</div>
								<div class="metric-chart" id="active-threats-chart"></div>
							</div>
							<div class="card-footer">
								<span>↑ 12% from yesterday</span>
							</div>
						</div>

						<div class="summary-card vulnerability-index">
							<div class="card-header">
								<h3>Vulnerability Index</h3>
							</div>
							<div class="card-content">
								<div class="metric-value">68.5</div>
								<div class="metric-chart" id="vulnerability-chart"></div>
							</div>
							<div class="card-footer">
								<span>↓ 3.2% from last week</span>
							</div>
						</div>

						<div class="summary-card attack-vectors">
							<div class="card-header">
								<h3>Attack Vectors</h3>
							</div>
							<div class="card-content">
								<div class="metric-chart" id="attack-vectors-chart"></div>
							</div>
							<div class="card-footer">
								<span>Top vector: Supply Chain</span>
							</div>
						</div>
					</div>

					<div class="section-content grid-layout">
						<div class="grid-item wide-item recent-cves">
							<div class="card-header">
								<h3>Recent CVEs</h3>
								<button class="view-all-btn">View All</button>
							</div>
							<div class="card-content">
								<ul class="cve-list" id="dashboard-cve-list">
									<!-- Populated by JavaScript -->
								</ul>
							</div>
						</div>

						<div class="grid-item tall-item global-threat-map">
							<div class="card-header">
								<h3>Global Threat Map</h3>
							</div>
							<div class="card-content">
								<div id="threat-map"></div>
							</div>
						</div>

						<div class="grid-item osint-highlights">
							<div class="card-header">
								<h3>OSINT Highlights</h3>
								<button class="view-all-btn">View All</button>
							</div>
							<div class="card-content">
								<ul class="highlight-list" id="osint-highlight-list">
									<!-- Populated by JavaScript -->
								</ul>
							</div>
						</div>

						<div class="grid-item trending-now">
							<div class="card-header">
								<h3>Trending Now</h3>
							</div>
							<div class="card-content">
								<ul class="trend-list" id="trending-list">
									<!-- Populated by JavaScript -->
								</ul>
							</div>
						</div>
					</div>
				</div>

				<div id="osint-section" class="dashboard-section">
					<div class="section-header">
						<h2>OSINT Intelligence</h2>
						<div class="search-filter">
							<input type="text" placeholder="Search OSINT data..."
								class="search-input">
							<button class="search-btn">Search</button>
						</div>
					</div>

					<div class="section-content">
						<div class="osint-sources">
							<div class="source-filters">
								<span class="filter-label">Sources:</span>
								<button class="source-btn active" data-source="all">All</button>
								<button class="source-btn" data-source="social">Social
									Media</button>
								<button class="source-btn" data-source="forums">Forums</button>
								<button class="source-btn" data-source="darkweb">Dark
									Web</button>
								<button class="source-btn" data-source="news">News</button>
							</div>

							<div class="osint-intelligence-grid">
								<div class="osint-card">
									<div class="osint-source social">Social Media</div>
									<h4>Credentials leaked on Twitter</h4>
									<p>Multiple accounts reporting credentials for major cloud
										service exposed via screenshots.</p>
									<div class="osint-meta">
										<span class="time-ago">2 hours ago</span> <span
											class="confidence high">High Confidence</span>
									</div>
								</div>

								<div class="osint-card">
									<div class="osint-source forums">Forums</div>
									<h4>New exploit discussed on HackerOne</h4>
									<p>Discussion about a zero-day vulnerability in popular CMS
										platform.</p>
									<div class="osint-meta">
										<span class="time-ago">5 hours ago</span> <span
											class="confidence medium">Medium Confidence</span>
									</div>
								</div>

								<div class="osint-card">
									<div class="osint-source darkweb">Dark Web</div>
									<h4>Database for sale on marketplace</h4>
									<p>Large database allegedly containing 1.2M customer
										records from retail chain.</p>
									<div class="osint-meta">
										<span class="time-ago">1 day ago</span> <span
											class="confidence high">High Confidence</span>
									</div>
								</div>

								<div class="osint-card">
									<div class="osint-source news">News</div>
									<h4>Major ISP reports increased DDoS activity</h4>
									<p>Statement released regarding sustained attacks against
										infrastructure.</p>
									<div class="osint-meta">
										<span class="time-ago">8 hours ago</span> <span
											class="confidence high">High Confidence</span>
									</div>
								</div>

								<div class="osint-card">
									<div class="osint-source social">Social Media</div>
									<h4>Phishing campaign targeting executives</h4>
									<p>Reports of sophisticated spear phishing emails
										impersonating board members.</p>
									<div class="osint-meta">
										<span class="time-ago">3 hours ago</span> <span
											class="confidence medium">Medium Confidence</span>
									</div>
								</div>

								<div class="osint-card">
									<div class="osint-source forums">Forums</div>
									<h4>Authentication bypass technique shared</h4>
									<p>New method for bypassing MFA discussed in security
										forums.</p>
									<div class="osint-meta">
										<span class="time-ago">12 hours ago</span> <span
											class="confidence medium">Medium Confidence</span>
									</div>
								</div>
							</div>
						</div>

						<div class="osint-analysis">
							<div class="analysis-header">
								<h3>Intelligence Analysis</h3>
							</div>
							<div class="analysis-content">
								<div class="analysis-chart" id="osint-source-distribution"></div>
								<div class="analysis-chart" id="osint-severity-distribution"></div>
								<div class="intelligence-summary">
									<h4>Key Insights</h4>
									<ul>
										<li>Social media intelligence reporting has increased 34%
											this week</li>
										<li>Dark web mentions of your organization up by 12%</li>
										<li>Credential leaks remain the most common threat vector</li>
										<li>New attack techniques emerging in forum discussions</li>
									</ul>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div id="cve-section" class="dashboard-section">
					<div class="section-header">
						<h2>CVE Tracking</h2>
						<div class="cve-filters">
							<select class="severity-filter">
								<option value="all">All Severities</option>
								<option value="critical">Critical</option>
								<option value="high">High</option>
								<option value="medium">Medium</option>
								<option value="low">Low</option>
							</select> <select class="status-filter">
								<option value="all">All Statuses</option>
								<option value="new">New</option>
								<option value="investigating">Investigating</option>
								<option value="patched">Patched</option>
								<option value="mitigated">Mitigated</option>
							</select> <input type="text" placeholder="Search CVEs..."
								class="cve-search">
						</div>
					</div>

					<div class="section-content">
						<div class="cve-metrics">
							<div class="metric-tile">
								<span class="metric-label">Critical</span> <span
									id="criticalCount" class="metric-value critical"> <i
									class="fa fa-spinner fa-spin"></i>
								</span>
							</div>
							<div class="metric-tile">
								<span class="metric-label">High</span> <span id="highCount"
									class="metric-value high"> <i
									class="fa fa-spinner fa-spin"></i>
								</span>
							</div>
							<div class="metric-tile">
								<span class="metric-label">Medium</span> <span id="mediumCount"
									class="metric-value medium"> <i
									class="fa fa-spinner fa-spin"></i>
								</span>
							</div>
							<div class="metric-tile">
								<span class="metric-label">Low</span> <span id="lowCount"
									class="metric-value low"> <i
									class="fa fa-spinner fa-spin"></i>
								</span>
							</div>
							<div class="metric-tile">
								<span class="metric-label">Total</span> <span id="totalCount"
									class="metric-value total"> <i
									class="fa fa-spinner fa-spin"></i>
								</span>
							</div>
						</div>
						<div class="card-body">
							<i class="fa fa-spinner fa-spin" id="headerspinner6"
								style="font-size: 24px"></i>
							<table class="table table-bordered table-hover"
								id="cve-table-body" style="width: 100%;">
								<col style="width: 15%">
								<col style="width: 15%">
								<col style="width: 15%">
								<col style="width: 15%">
								<col style="width: 15%">
								<col style="width: 15%">
								<col style="width: 15%">
								<col style="width: 15%">
							</table>
						</div>
					</div>
				</div>

				<div id="trends-section" class="dashboard-section">
					<div class="section-header">
						<h2>Latest Trends & Incidents</h2>
						<div class="time-filter">
							<button class="time-btn active" data-time="week">Week</button>
							<button class="time-btn" data-time="month">Month</button>
							<button class="time-btn" data-time="quarter">Quarter</button>
						</div>
					</div>

					<div class="section-content">
						<div class="trends-overview">
							<div class="trend-chart-container">
								<h3>Vulnerability Categories Trend</h3>
								<div class="trend-chart" id="vulnerability-categories-trend"></div>
							</div>
							<div class="trend-chart-container">
								<h3>Attack Vectors by Industry</h3>
								<div class="trend-chart" id="attack-vectors-by-industry"></div>
							</div>
						</div>

						<div class="incident-timeline">
							<h3>Notable Security Incidents</h3>
							<div class="timeline" id="incident-timeline">
								<div class="timeline-item">
									<div class="timeline-date">
										<span class="date">May 15</span> <span class="year">2025</span>
									</div>
									<div class="timeline-content">
										<h4>Major Cloud Provider Service Disruption</h4>
										<p>DDoS attack against cloud infrastructure affecting
											thousands of businesses worldwide.</p>
										<div class="timeline-tags">
											<span class="tag">DDoS</span> <span class="tag">Infrastructure</span>
											<span class="tag">Cloud</span>
										</div>
									</div>
								</div>

								<div class="timeline-item">
									<div class="timeline-date">
										<span class="date">May 12</span> <span class="year">2025</span>
									</div>
									<div class="timeline-content">
										<h4>Critical Vulnerability in Popular Database Software</h4>
										<p>Remote code execution vulnerability discovered
											affecting all versions prior to latest patch.</p>
										<div class="timeline-tags">
											<span class="tag">RCE</span> <span class="tag">Database</span>
											<span class="tag">Critical</span>
										</div>
									</div>
								</div>

								<div class="timeline-item">
									<div class="timeline-date">
										<span class="date">May 08</span> <span class="year">2025</span>
									</div>
									<div class="timeline-content">
										<h4>Ransomware Campaign Targeting Healthcare</h4>
										<p>Coordinated attacks against multiple healthcare
											organizations with data exfiltration.</p>
										<div class="timeline-tags">
											<span class="tag">Ransomware</span> <span class="tag">Healthcare</span>
											<span class="tag">Data Breach</span>
										</div>
									</div>
								</div>
								<div class="timeline-item">
									<div class="timeline-date">
										<span class="date">May 03</span> <span class="year">2025</span>
									</div>
									<div class="timeline-content">
										<h4>Authentication Bypass in Identity Provider</h4>
										<p>Zero-day vulnerability allowing attackers to bypass
											authentication in major IdP service.</p>
										<div class="timeline-tags">
											<span class="tag">Zero-day</span> <span class="tag">Authentication</span>
											<span class="tag">Identity</span>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="emerging-threats">
							<h3>Emerging Threats</h3>
							<div class="threats-grid">
								<div class="threat-card">
									<div class="threat-icon ransomware"></div>
									<h4>Novel Ransomware Strain</h4>
									<p>New ransomware using machine learning to identify
										high-value targets and bypass defenses.</p>
									<div class="threat-footer">
										<span class="severity critical">Critical</span> <span
											class="confidence high">High Confidence</span>
									</div>
								</div>

								<div class="threat-card">
									<div class="threat-icon api-abuse"></div>
									<h4>API Authentication Bypass</h4>
									<p>New technique discovered for bypassing OAuth
										implementations in common API gateways.</p>
									<div class="threat-footer">
										<span class="severity high">High</span> <span
											class="confidence medium">Medium Confidence</span>
									</div>
								</div>

								<div class="threat-card">
									<div class="threat-icon supply-chain"></div>
									<h4>Software Supply Chain Compromise</h4>
									<p>Evidence of backdoors inserted in popular open-source
										libraries during build process.</p>
									<div class="threat-footer">
										<span class="severity critical">Critical</span> <span
											class="confidence high">High Confidence</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div id="vulnerabilities-section" class="dashboard-section">
					<div class="section-header">
						<h2>Published Vulnerabilities</h2>
						<div class="vuln-filters">
							<select class="product-filter">
								<option value="all">All Products</option>
								<option value="windows">Windows</option>
								<option value="linux">Linux</option>
								<option value="macos">macOS</option>
								<option value="android">Android</option>
								<option value="ios">iOS</option>
								<option value="web">Web Applications</option>
							</select> <select class="vuln-type-filter">
								<option value="all">All Types</option>
								<option value="rce">Remote Code Execution</option>
								<option value="sqli">SQL Injection</option>
								<option value="xss">Cross-Site Scripting</option>
								<option value="csrf">Cross-Site Request Forgery</option>
								<option value="privesc">Privilege Escalation</option>
							</select> <input type="text" placeholder="Search vulnerabilities..."
								class="vuln-search">
						</div>
					</div>

					<div class="section-content">
						<div class="vulnerability-heatmap">
							<h3>Vulnerability Distribution by Product Category</h3>
							<div class="heatmap" id="vulnerability-heatmap"></div>
						</div>

						<div class="recent-vulnerabilities">
							<h3>Recently Published Vulnerabilities</h3>
							<div class="vuln-grid" id="vuln-grid">
								<!-- Will be populated by JavaScript -->
							</div>
						</div>
					</div>
				</div>
			</main>
		</div>
	</div>
	<!-- 	<script src="./src/js/main.js" type="module"></script> -->

	<script type="module" src="main.js"></script>

	<script
		src="<%=request.getContextPath()%>/resources/assests/js/jquery.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/bowercomponents/datatables.net/js/jquery.dataTables.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/dataTables.buttons.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.bootstrap.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.html5.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.print.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/buttons.colVis.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/jszip.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/pdfmake.min_backup.js"></script>
	<script
		src="<%=request.getContextPath()%>/resources/Listing/vfs_fonts.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/osint/js/main.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/osint/js/dashboard.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/osint/js/navigation.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/osint/js/mock-data.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/osint/js/osint.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/osint/js/theme.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/osint/js/trends.js"></script>
	<script
		src="<%=request.getContextPath()%>/static/assets/osint/js/vulnerabilities.js"></script>
</body>
</html>