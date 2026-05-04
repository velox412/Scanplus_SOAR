// Theme management
function setupThemeToggle() {
	const themeToggle = document.getElementById('theme-toggle');
	const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

	// Check if user has a saved preference
	const savedTheme = localStorage.getItem('theme');

	// Apply theme based on saved preference or system preference
	if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
		document.body.classList.add('dark-theme');
	} else {
		document.body.classList.remove('dark-theme');
	}

	// Toggle theme when button is clicked
	themeToggle.addEventListener('click', () => {
		if (document.body.classList.contains('dark-theme')) {
			document.body.classList.remove('dark-theme');
			localStorage.setItem('theme', 'light');
		} else {
			document.body.classList.add('dark-theme');
			localStorage.setItem('theme', 'dark');
		}
	});

	// Listen for system preference changes
	prefersDarkScheme.addEventListener('change', (e) => {
		if (!localStorage.getItem('theme')) {
			if (e.matches) {
				document.body.classList.add('dark-theme');
			} else {
				document.body.classList.remove('dark-theme');
			}
		}
	});
}