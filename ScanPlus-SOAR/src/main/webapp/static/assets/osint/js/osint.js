// OSINT section initialization and functionality
export function initOsint() {
	console.log('Initializing OSINT section...');

	// Set up search functionality
	setupOsintSearch();

	// Initialize OSINT analysis charts
	initOsintCharts();
}

function setupOsintSearch() {
	const searchInput = document.querySelector('.osint-section .search-input');
	const searchButton = document.querySelector('.osint-section .search-btn');

	if (searchInput && searchButton) {
		// Add event listener to search button
		searchButton.addEventListener('click', () => {
			performOsintSearch(searchInput.value);
		});

		// Add event listener for Enter key in search input
		searchInput.addEventListener('keypress', (e) => {
			if (e.key === 'Enter') {
				performOsintSearch(searchInput.value);
			}
		});
	}
}

function performOsintSearch(query) {
	if (!query.trim()) {
		console.log('Empty search query');
		return;
	}

	console.log(`Searching OSINT data for: ${query}`);

	// In a real application, this would trigger an API call

	// For demo purposes, filter the existing cards based on text content
	const cards = document.querySelectorAll('.osint-card');
	const lowercaseQuery = query.toLowerCase();

	cards.forEach(card => {
		const cardText = card.textContent.toLowerCase();
		if (cardText.includes(lowercaseQuery)) {
			card.style.display = 'block';
			// Highlight matching text (simple implementation)
			highlightText(card, lowercaseQuery);
		} else {
			card.style.display = 'none';
		}
	});
}

function highlightText(element, query) {
	// This is a simple implementation - in a real app, you'd want to be more careful
	// about maintaining HTML structure while highlighting
	const originalContent = element.innerHTML;
	const highlightedContent = originalContent.replace(
		new RegExp(query, 'gi'),
		match => `<span class="highlighted-text">${match}</span>`
	);

	// Add styles for highlighted text if they don't exist
	if (!document.querySelector('style#highlight-styles')) {
		const style = document.createElement('style');
		style.id = 'highlight-styles';
		style.textContent = `
      .highlighted-text {
        background-color: rgba(255, 255, 0, 0.3);
        border-radius: 2px;
        padding: 0 2px;
      }
    `;
		document.head.appendChild(style);
	}

	element.innerHTML = highlightedContent;
}

function initOsintCharts() {
	console.log('OSINT analysis charts would be initialized here');

	// In a real implementation, this would create charts using a library like Chart.js

	// For demo purposes, add placeholders to chart containers
	const chartContainers = [
		'osint-source-distribution',
		'osint-severity-distribution'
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