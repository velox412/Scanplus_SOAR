alert("insideeeeeeeeee")

// Dashboard initialization and data handling
import { mockCveData } from './mock-data.js';

export function initDashboard() {
	console.log('Initializing Dashboard...');

	// Populate recent CVEs in the dashboard
	populateRecentCves();

	// Populate OSINT highlights
	populateOsintHighlights();

	// Populate trending items
	populateTrendingItems();

	// Initialize charts (placeholder for actual chart implementation)
	initializeDashboardCharts();
}

function populateRecentCves() {
	const cveList = document.getElementById('dashboard-cve-list');
	if (!cveList) return;

	// Clear existing items
	cveList.innerHTML = '';

	// Get the 5 most recent CVEs
	const recentCves = mockCveData.slice(0, 5);

	// Create list items for each CVE
	recentCves.forEach(cve => {
		const li = document.createElement('li');
		li.innerHTML = `
      <div class="cve-item">
        <div class="cve-header">
          <span class="cve-id">${cve.id}</span>
          <span class="cve-severity ${cve.severity.toLowerCase()}">${cve.severity}</span>
        </div>
        <p class="cve-description">${cve.description}</p>
        <div class="cve-footer">
          <span class="cve-date">Published: ${cve.published}</span>
          <button class="view-details-btn">Details</button>
        </div>
      </div>
    `;
		cveList.appendChild(li);
	});

	// Add event listeners to detail buttons
	const detailButtons = cveList.querySelectorAll('.view-details-btn');
	detailButtons.forEach((btn, index) => {
		btn.addEventListener('click', () => {
			console.log(`Viewing details for ${recentCves[index].id}`);
			// Navigate to CVE section and show details
			navigateToCveDetails(recentCves[index].id);
		});
	});
}

function navigateToCveDetails(cveId) {
	// Find CVE section nav item and trigger click
	const cveNavItem = document.querySelector('.nav-item[data-section="cve"]');
	if (cveNavItem) {
		cveNavItem.click();

		// Highlight the specific CVE (in a real app, this would scroll to and highlight the item)
		console.log(`Highlighting CVE: ${cveId}`);
		// This could set a URL parameter or use another method to show details
	}
}

function populateOsintHighlights() {
	const osintList = document.getElementById('osint-highlight-list');
	if (!osintList) return;

	// Sample OSINT highlights
	const highlights = [
		{
			title: "Credential leak on dark web forum",
			source: "Dark Web Monitoring",
			time: "2 hours ago",
			severity: "high"
		},
		{
			title: "Phishing campaign targeting finance sector",
			source: "Email Security",
			time: "5 hours ago",
			severity: "medium"
		},
		{
			title: "New vulnerability in popular CMS discussed",
			source: "Forum Monitoring",
			time: "1 day ago",
			severity: "high"
		}
	];

	// Clear existing items
	osintList.innerHTML = '';

	// Create list items
	highlights.forEach(item => {
		const li = document.createElement('li');
		li.innerHTML = `
      <div class="highlight-item">
        <h4 class="highlight-title">${item.title}</h4>
        <div class="highlight-meta">
          <span class="highlight-source">${item.source}</span>
          <span class="highlight-time">${item.time}</span>
        </div>
        <span class="highlight-severity ${item.severity}">${item.severity.charAt(0).toUpperCase() + item.severity.slice(1)}</span>
      </div>
    `;
		osintList.appendChild(li);
	});
}

function populateTrendingItems() {
	const trendingList = document.getElementById('trending-list');
	if (!trendingList) return;

	// Sample trending topics
	const trends = [
		{
			topic: "Log4j Vulnerability",
			change: "+125%",
			direction: "up"
		},
		{
			topic: "Ransomware attacks",
			change: "+43%",
			direction: "up"
		},
		{
			topic: "Zero-day exploits",
			change: "+17%",
			direction: "up"
		},
		{
			topic: "DDoS attacks",
			change: "-8%",
			direction: "down"
		}
	];

	// Clear existing items
	trendingList.innerHTML = '';

	// Create list items
	trends.forEach(item => {
		const li = document.createElement('li');
		li.innerHTML = `
      <div class="trend-item">
        <span class="trend-topic">${item.topic}</span>
        <span class="trend-change ${item.direction}">${item.change}</span>
      </div>
    `;
		trendingList.appendChild(li);
	});
}

function initializeDashboardCharts() {
	console.log('Dashboard charts would be initialized here');
	// In a real implementation, this would create charts using a library like Chart.js

	// For demo purposes, add placeholders to chart containers
	const chartContainers = [
		'active-threats-chart',
		'vulnerability-chart',
		'attack-vectors-chart',
		'threat-map'
	];

	chartContainers.forEach(containerId => {
		const container = document.getElementById(containerId);
		if (container) {
			container.innerHTML = `<div class="chart-placeholder">Chart visualization would appear here</div>`;
			container.style.display = 'flex';
			container.style.alignItems = 'center';
			container.style.justifyContent = 'center';
			container.style.height = '100%';
			container.style.backgroundColor = 'rgba(0,0,0,0.05)';
			container.style.borderRadius = 'var(--radius-md)';
			container.style.color = 'var(--color-neutral-500)';
		}
	});
}