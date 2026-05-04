// Vulnerabilities section initialization and functionality
export function initVulnerabilities() {
  console.log('Initializing Vulnerabilities section...');
  
  // Set up filters
  setupVulnerabilityFilters();
  
  // Initialize vulnerability heatmap
  initVulnerabilityHeatmap();
  
  // Populate vulnerabilities grid
  populateVulnerabilityGrid();
}

function setupVulnerabilityFilters() {
  const productFilter = document.querySelector('.product-filter');
  const typeFilter = document.querySelector('.vuln-type-filter');
  const searchInput = document.querySelector('.vuln-search');
  
  if (productFilter && typeFilter && searchInput) {
    // Create filter function that captures current state
    const applyFilters = () => {
      const filters = {
        product: productFilter.value,
        type: typeFilter.value,
        search: searchInput.value
      };
      updateVulnerabilityGrid(filters);
    };
    
    // Add event listeners
    productFilter.addEventListener('change', applyFilters);
    typeFilter.addEventListener('change', applyFilters);
    
    // Add debounced search functionality
    let searchTimeout;
    searchInput.addEventListener('input', () => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(applyFilters, 300);
    });
  }
}

function updateVulnerabilityGrid(filters) {
  console.log('Applying vulnerability filters:', filters);
  
  // In a real application, this would filter the vulnerability grid
  // For demo purposes, just log the filters
}

function initVulnerabilityHeatmap() {
  console.log('Vulnerability heatmap would be initialized here');
  
  // In a real implementation, this would create a heatmap using a library like Chart.js or D3.js
  
  // For demo purposes, add a placeholder
  const heatmap = document.getElementById('vulnerability-heatmap');
  if (heatmap) {
    heatmap.innerHTML = `<div class="chart-placeholder">Vulnerability heatmap would appear here</div>`;
    heatmap.style.display = 'flex';
    heatmap.style.alignItems = 'center';
    heatmap.style.justifyContent = 'center';
    heatmap.style.height = '300px';
    heatmap.style.backgroundColor = 'rgba(0,0,0,0.05)';
    heatmap.style.borderRadius = 'var(--radius-md)';
    heatmap.style.color = 'var(--color-neutral-500)';
  }
}

function populateVulnerabilityGrid() {
  const vulnGrid = document.getElementById('vuln-grid');
  if (!vulnGrid) return;
  
  // Sample vulnerability data
  const vulnerabilities = [
    {
      id: "CVE-2023-12345",
      title: "Remote Code Execution in Web Server",
      description: "A critical vulnerability that allows remote attackers to execute arbitrary code.",
      cvssScore: 9.8,
      affectedProducts: ["Apache", "Nginx"],
      category: "rce",
      published: "2023-05-10"
    },
    {
      id: "CVE-2023-67890",
      title: "SQL Injection in Database Client",
      description: "An SQL injection vulnerability that allows attackers to access sensitive data.",
      cvssScore: 8.2,
      affectedProducts: ["MySQL", "PostgreSQL"],
      category: "sqli",
      published: "2023-05-12"
    },
    {
      id: "CVE-2023-54321",
      title: "Cross-Site Scripting in Web Framework",
      description: "A persistent XSS vulnerability in a popular web framework.",
      cvssScore: 6.5,
      affectedProducts: ["React", "Angular"],
      category: "xss",
      published: "2023-05-14"
    },
    {
      id: "CVE-2023-09876",
      title: "Privilege Escalation in OS Kernel",
      description: "A vulnerability that allows local users to escalate privileges to root.",
      cvssScore: 7.8,
      affectedProducts: ["Linux", "Windows"],
      category: "privesc",
      published: "2023-05-15"
    },
    {
      id: "CVE-2023-56789",
      title: "Authentication Bypass in Identity Provider",
      description: "A vulnerability that allows attackers to bypass authentication mechanisms.",
      cvssScore: 9.1,
      affectedProducts: ["OAuth", "SAML"],
      category: "auth",
      published: "2023-05-17"
    },
    {
      id: "CVE-2023-13579",
      title: "Buffer Overflow in Network Stack",
      description: "A buffer overflow vulnerability in a widely used network protocol implementation.",
      cvssScore: 8.5,
      affectedProducts: ["TCP/IP", "UDP"],
      category: "overflow",
      published: "2023-05-18"
    }
  ];
  
  // Clear existing items
  vulnGrid.innerHTML = '';
  
  // Create grid items
  vulnerabilities.forEach(vuln => {
    const card = document.createElement('div');
    card.className = 'vuln-card';
    
    // Determine severity class based on CVSS score
    let severityClass = '';
    let severityText = '';
    
    if (vuln.cvssScore >= 9.0) {
      severityClass = 'critical';
      severityText = 'Critical';
    } else if (vuln.cvssScore >= 7.0) {
      severityClass = 'high';
      severityText = 'High';
    } else if (vuln.cvssScore >= 4.0) {
      severityClass = 'medium';
      severityText = 'Medium';
    } else {
      severityClass = 'low';
      severityText = 'Low';
    }
    
    card.innerHTML = `
      <div class="vuln-header">
        <span class="vuln-id">${vuln.id}</span>
        <span class="vuln-severity ${severityClass}">${severityText}</span>
      </div>
      <h4 class="vuln-title">${vuln.title}</h4>
      <p class="vuln-description">${vuln.description}</p>
      <div class="vuln-meta">
        <div class="vuln-products">
          <span class="meta-label">Affected:</span>
          <div class="product-tags">
            ${vuln.affectedProducts.map(product => `<span class="product-tag">${product}</span>`).join('')}
          </div>
        </div>
        <div class="vuln-score">
          <span class="meta-label">CVSS:</span>
          <span class="cvss-value ${severityClass}">${vuln.cvssScore.toFixed(1)}</span>
        </div>
      </div>
      <div class="vuln-footer">
        <span class="vuln-date">Published: ${vuln.published}</span>
        <button class="vuln-details-btn">View Details</button>
      </div>
    `;
    
    vulnGrid.appendChild(card);
  });
  
  // Add styles for vulnerability cards if not already added
  addVulnerabilityStyles();
  
  // Add event listeners to details buttons
  const detailButtons = vulnGrid.querySelectorAll('.vuln-details-btn');
  detailButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      showVulnerabilityDetails(vulnerabilities[index]);
    });
  });
}

function addVulnerabilityStyles() {
  if (!document.querySelector('style#vuln-styles')) {
    const style = document.createElement('style');
    style.id = 'vuln-styles';
    style.textContent = `
      .vuln-card {
        background-color: var(--card-bg);
        border-radius: var(--radius-lg);
        border: 1px solid var(--card-border);
        padding: var(--space-4);
        transition: transform var(--transition-fast), box-shadow var(--transition-fast);
      }
      
      .vuln-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
      }
      
      .vuln-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: var(--space-2);
      }
      
      .vuln-id {
        font-family: var(--font-mono);
        font-size: 0.875rem;
        color: var(--color-primary-500);
      }
      
      .vuln-severity {
        padding: 2px 6px;
        border-radius: 4px;
        font-size: 0.75rem;
        font-weight: 600;
      }
      
      .vuln-severity.critical {
        background-color: rgba(255, 71, 87, 0.2);
        color: var(--color-critical);
      }
      
      .vuln-severity.high {
        background-color: rgba(255, 107, 129, 0.2);
        color: var(--color-high);
      }
      
      .vuln-severity.medium {
        background-color: rgba(255, 165, 2, 0.2);
        color: var(--color-medium);
      }
      
      .vuln-severity.low {
        background-color: rgba(123, 237, 159, 0.2);
        color: var(--color-low);
      }
      
      .vuln-title {
        margin-bottom: var(--space-2);
      }
      
      .vuln-description {
        color: var(--color-neutral-600);
        font-size: 0.875rem;
        margin-bottom: var(--space-3);
      }
      
      .dark-theme .vuln-description {
        color: var(--color-neutral-400);
      }
      
      .vuln-meta {
        display: flex;
        justify-content: space-between;
        margin-bottom: var(--space-3);
      }
      
      .meta-label {
        font-size: 0.75rem;
        color: var(--color-neutral-500);
        margin-right: var(--space-2);
      }
      
      .product-tags {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-1);
      }
      
      .product-tag {
        font-size: 0.75rem;
        padding: 2px 6px;
        background-color: var(--color-neutral-200);
        border-radius: 4px;
      }
      
      .dark-theme .product-tag {
        background-color: var(--color-neutral-700);
      }
      
      .cvss-value {
        font-weight: 600;
      }
      
      .vuln-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.75rem;
      }
      
      .vuln-date {
        color: var(--color-neutral-500);
      }
      
      .vuln-details-btn {
        padding: 4px 8px;
        background-color: var(--color-primary-500);
        color: white;
        border-radius: 4px;
        font-size: 0.75rem;
      }
      
      .vuln-details-btn:hover {
        background-color: var(--color-primary-600);
      }
    `;
    document.head.appendChild(style);
  }
}

function showVulnerabilityDetails(vulnerability) {
  console.log('Showing vulnerability details:', vulnerability);
  
  // In a real application, this would open a modal with detailed information
  alert(`Details for ${vulnerability.id}: ${vulnerability.title}`);
}