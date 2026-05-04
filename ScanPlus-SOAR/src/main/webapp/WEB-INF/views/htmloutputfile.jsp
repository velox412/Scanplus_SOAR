<h2 id="playbook-cloud-email-compromise">Playbook: Cloud Email Compromise</h2>
<h3 id="mitre">MITRE</h3>
<table>
<thead>
<tr>
<th>Tactic</th>
<th>Technique ID</th>
<th>Technique Name</th>
<th>Sub-Technique Name</th>
<th>Platforms</th>
<th>Permissions Required</th>
</tr>
</thead>
<tbody><tr>
<td>Collection</td>
<td>T1114</td>
<td>Email Collection</td>
<td></td>
<td>Google Workspace, Office 365, Windows</td>
<td>User</td>
</tr>
</tbody></table>
<pre><code>(P) Preparation

1.    Ensure client software is fully patched
2.    Perform routine inspections of controls/weapons
3.    Verify that logging and alerting are enabled and configured
4.    Make use of risk based conditional access policies
5.    Perform routine phishing education and testing
6.    Familiarize yourself with the available security features of your service
7.    Generate and review reports of logins on a regular basis
8.    Ban the use of passwords that include your company’s name or product names, if possible
9.    Make use of a third party service to monitor for data breaches that include company email addresses
 
</code></pre>
<p>Assign steps to individuals or teams to work concurrently, when possible; this playbook is not purely sequential. Use your best judgment.</p>
<hr>
<h3 id="investigate">Investigate</h3>
<p><code>TODO: Expand investigation steps, including key questions and strategies, for Cloud Email Compromise.</code></p>
<ol>
<li>Monitor for:<ul>
<li>Unusual login activity</li>
<li>Changes to email forwarding rules</li>
<li>Security features being disabled</li>
</ul>
</li>
<li>Investigate and clear ALL alerts associated with the impacted assets</li>
</ol>
<hr>
<h3 id="remediate">Remediate</h3>
<ul>
<li><strong>Plan remediation events</strong> where these steps are launched together (or in coordinated fashion), with appropriate teams ready to respond to any disruption.</li>
<li><strong>Consider the timing and tradeoffs</strong> of remediation actions: your response has consequences.</li>
</ul>
<h4 id="contain">Contain</h4>
<p><code>TODO: Customize containment steps, tactical and strategic, for Cloud Email Compromise.</code></p>
<p><code>TODO: Specify tools and procedures for each step, below.</code></p>
<ol>
<li>Inventory (enumerate &amp; assess)</li>
<li>Detect | Deny | Disrupt | Degrade | Deceive | Destroy</li>
<li>Observe -&gt; Orient -&gt; Decide -&gt; Act</li>
<li>Review logs to determine if the attacker successfully accessed any other accounts</li>
<li>Lock any compromised accounts</li>
<li>Issue perimeter enforcement for known threat actor locations</li>
</ol>
<p><code>TODO: Consider automating containment measures using orchestration tools.</code></p>
<h4 id="eradicate">Eradicate</h4>
<p><code>TODO: Customize eradication steps, tactical and strategic, for Cloud Email Compromise.</code></p>
<p><code>TODO: Specify tools and procedures for each step, below.</code></p>
<h4 id="reference-remediation-resources">Reference: Remediation Resources</h4>
<p><code>TODO: Specify financial, personnel, and logistical resources to accomplish remediation.</code></p>
<hr>
<h3 id="communicate">Communicate</h3>
<p><code>TODO: Customize communication steps for &lt;Type of Incident&gt;</code></p>
<p><code>TODO: Specify tools and procedures (including who must be involved) for each step, below, or refer to overall plan.</code></p>
<p>In addition to the general steps and guidance in the incident response plan:</p>
<ol>
<li>Close the attack vector</li>
<li>Reset the credentials of any compromised accounts</li>
<li>Inspect the workstations of compromised users</li>
</ol>
<hr>
<h3 id="recover">Recover</h3>
<p><code>TODO: Customize recovery steps for Cloud Email Compromise.</code></p>
<p><code>TODO: Specify tools and procedures for each step, below.</code></p>
<p>In addition to the general steps and guidance in the incident response plan:</p>
<ol>
<li>Restore to the RPO within the RTO</li>
<li>Resolve any related security incidents</li>
<li>Address collateral damage</li>
<li>Perform routine cyber hygiene due diligence</li>
<li>Engage external cybersecurity-as-a-service providers and response professionals</li>
</ol>
<hr>
<h3 id="resources">Resources</h3>
<h4 id="additional-information">Additional Information</h4>
<ol>
<li><a name="identity-and-access-playbook-ref-1"></a><a href="#TODO-url">&quot;Title&quot;</a>, Author Last Name (Date)</li>
</ol>