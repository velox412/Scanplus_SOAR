// CVE section initialization and functionality
import { mockCveData } from './mock-data.js';

export function initCve() {
  console.log('Initializing CVE section...');

  // Populate CVE table
  populateCveTable();
  
  // Set up filter functionality
  setupCveFilters();
  
  // Initialize CVE trend chart
  initCveTrendChart();
}

function populateCveTable(filters = {}) {
  const tableBody = document.getElementById('cve-table-body');
  if (!tableBody) return;
  
  // Clear existing rows
  tableBody.innerHTML = '';
  
  // Filter data based on filters
  let filteredData = mockCveData;
  
  if (filters.severity && filters.severity !== 'all') {
    filteredData = filteredData.filter(cve => 
      cve.severity.toLowerCase() === filters.severity.toLowerCase()
    );
  }
  
  if (filters.status && filters.status !== 'all') {
    filteredData = filteredData.filter(cve => 
      cve.status.toLowerCase() === filters.status.toLowerCase()
    );
  }
  
  if (filters.search) {
    const searchTerm = filters.search.toLowerCase();
    filteredData = filteredData.filter(cve => 
      cve.id.toLowerCase().includes(searchTerm) || 
      cve.description.toLowerCase().includes(searchTerm)
    );
  }
  
  // Create table rows
  filteredData.forEach(cve => {
    const row = document.createElement('tr');
    
    // Determine status class
    let statusClass = '';
    switch (cve.status.toLowerCase()) {
      case 'new':
        statusClass = 'status-new';
        break;
      case 'investigating':
        statusClass = 'status-investigating';
        break;
      case 'patched':
        statusClass = 'status-patched';
        break;
      case 'mitigated':
        statusClass = 'status-mitigated';
        break;
    }
    
    // Create row content
    row.innerHTML = `
      <td><a href="#" class="cve-id-link">${cve.id}</a></td>
      <td>${cve.description.length > 100 ? cve.description.substring(0, 100) + '...' : cve.description}</td>
      <td>${cve.affectedSystems.join(', ')}</td>
      <td><span class="cvss-score ${getCvssClass(cve.cvssScore)}">${cve.cvssScore.toFixed(1)}</span></td>
      <td>${cve.published}</td>
      <td><span class="status ${statusClass}">${cve.status}</span></td>
      <td>
        <button class="action-btn details-btn">Details</button>
        <button class="action-btn track-btn">Track</button>
      </td>
    `;
    
    tableBody.appendChild(row);
  });
  
  // Add event listeners to buttons
  addCveTableEventListeners();
  
  // Add some styles for the status and CVSS scores if not already added
  addCveStyles();
}

function getCvssClass(score) {
  if (score >= 9.0) return 'critical';
  if (score >= 7.0) return 'high';
  if (score >= 4.0) return 'medium';
  return 'low';
}

function addCveStyles() {
  if (!document.querySelector('style#cve-styles')) {
    const style = document.createElement('style');
    style.id = 'cve-styles';
    style.textContent = `
      .cvss-score {
        padding: 2px 6px;
        border-radius: 4px;
        font-weight: 600;
      }
      .cvss-score.critical {
        background-color: rgba(255, 71, 87, 0.2);
        color: var(--color-critical);
      }
      .cvss-score.high {
        background-color: rgba(255, 107, 129, 0.2);
        color: var(--color-high);
      }
      .cvss-score.medium {
        background-color: rgba(255, 165, 2, 0.2);
        color: var(--color-medium);
      }
      .cvss-score.low {
        background-color: rgba(123, 237, 159, 0.2);
        color: var(--color-low);
      }
      
      .status {
        padding: 2px 6px;
        border-radius: 4px;
        font-size: 0.75rem;
        font-weight: 500;
      }
      .status-new {
        background-color: rgba(30, 144, 255, 0.2);
        color: var(--color-info);
      }
      .status-investigating {
        background-color: rgba(255, 165, 2, 0.2);
        color: var(--color-warning);
      }
      .status-patched {
        background-color: rgba(46, 213, 115, 0.2);
        color: var(--color-success);
      }
      .status-mitigated {
        background-color: rgba(140, 122, 230, 0.2);
        color: var(--color-accent-purple);
      }
      
      .action-btn {
        padding: 2px 8px;
        margin-right: 4px;
        border-radius: 4px;
        font-size: 0.75rem;
        background-color: var(--color-neutral-200);
        color: var(--color-neutral-700);
      }
      .action-btn:hover {
        background-color: var(--color-primary-500);
        color: white;
      }
      .dark-theme .action-btn {
        background-color: var(--color-neutral-700);
        color: var(--color-neutral-300);
      }
      .dark-theme .action-btn:hover {
        background-color: var(--color-primary-500);
        color: white;
      }
    `;
    document.head.appendChild(style);
  }
}

function addCveTableEventListeners() {
  // Details buttons
  const detailButtons = document.querySelectorAll('.details-btn');
  detailButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const row = e.target.closest('tr');
      const cveId = row.querySelector('.cve-id-link').textContent;
      showCveDetails(cveId);
    });
  });
  
  // Track buttons
  const trackButtons = document.querySelectorAll('.track-btn');
  trackButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const row = e.target.closest('tr');
      const cveId = row.querySelector('.cve-id-link').textContent;
      toggleCveTracking(cveId, e.target);
    });
  });
  
  // CVE ID links
  const cveLinks = document.querySelectorAll('.cve-id-link');
  cveLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const cveId = e.target.textContent;
      showCveDetails(cveId);
    });
  });
}

function showCveDetails(cveId) {
  console.log(`Showing details for CVE: ${cveId}`);
  
  // In a real application, this would open a modal or navigate to a details page
  alert(`Details for ${cveId} would be shown here`);
}

function toggleCveTracking(cveId, buttonElement) {
  if (buttonElement.classList.contains('tracking')) {
    // Currently tracking, so untrack
    buttonElement.classList.remove('tracking');
    buttonElement.textContent = 'Track';
    console.log(`Untracked CVE: ${cveId}`);
  } else {
    // Not tracking, so track
    buttonElement.classList.add('tracking');
    buttonElement.textContent = 'Untrack';
    console.log(`Tracking CVE: ${cveId}`);
  }
}

function setupCveFilters() {
  const severityFilter = document.querySelector('.severity-filter');
  const statusFilter = document.querySelector('.status-filter');
  const searchInput = document.querySelector('.cve-search');
  
  if (severityFilter && statusFilter && searchInput) {
    // Create filter function that captures current state
    const applyFilters = () => {
      const filters = {
        severity: severityFilter.value,
        status: statusFilter.value,
        search: searchInput.value
      };
      populateCveTable(filters);
    };
    
    // Add event listeners
    severityFilter.addEventListener('change', applyFilters);
    statusFilter.addEventListener('change', applyFilters);
    
    // Add debounced search functionality
    let searchTimeout;
    searchInput.addEventListener('input', () => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(applyFilters, 300);
    });
  }
}

function initCveTrendChart() {
  console.log('CVE trend chart would be initialized here');
  
  // In a real implementation, this would create a chart using a library like Chart.js
  
  // For demo purposes, add a placeholder
  const trendChart = document.getElementById('cve-trend-chart');
  if (trendChart) {
    trendChart.innerHTML = `<div class="chart-placeholder">CVE trend chart would appear here</div>`;
    trendChart.style.display = 'flex';
    trendChart.style.alignItems = 'center';
    trendChart.style.justifyContent = 'center';
    trendChart.style.height = '200px';
    trendChart.style.backgroundColor = 'rgba(0,0,0,0.05)';
    trendChart.style.borderRadius = 'var(--radius-md)';
    trendChart.style.color = 'var(--color-neutral-500)';
  }
}