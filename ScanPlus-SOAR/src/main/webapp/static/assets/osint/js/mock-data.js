// Mock data for the security dashboard
const mockCveData = [
	{
		id: "CVE-2025-1234",
		description: "Buffer overflow vulnerability in HTTP parser allows remote attackers to execute arbitrary code.",
		affectedSystems: ["Apache", "Nginx"],
		cvssScore: 9.8,
		published: "May 15, 2025",
		status: "New"
	},
	{
		id: "CVE-2025-5678",
		description: "SQL injection vulnerability in authentication module allows unauthorized database access.",
		affectedSystems: ["MySQL", "MariaDB"],
		cvssScore: 8.4,
		published: "May 14, 2025",
		status: "Investigating"
	},
	{
		id: "CVE-2025-9012",
		description: "Cross-site scripting vulnerability in web application framework allows session hijacking.",
		affectedSystems: ["React", "Angular"],
		cvssScore: 6.5,
		published: "May 12, 2025",
		status: "Patched"
	},
	{
		id: "CVE-2025-3456",
		description: "Path traversal vulnerability in file upload component allows access to arbitrary files.",
		affectedSystems: ["Node.js", "PHP"],
		cvssScore: 7.2,
		published: "May 10, 2025",
		status: "Mitigated"
	},
	{
		id: "CVE-2025-7890",
		description: "Remote code execution vulnerability in container runtime allows privilege escalation.",
		affectedSystems: ["Docker", "Kubernetes"],
		cvssScore: 9.3,
		published: "May 8, 2025",
		status: "Investigating"
	}
];

export { mockCveData }