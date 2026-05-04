package velox.co.in.siem.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "tp_app_intigration")
public class TpAppIntegration {

	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int sr_no;
	private String applicationName;
	private String apiUrl;
	private String apiKey;
	private String usernameApp;
	private String passwordApp;
	private String scanning;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getApplicationName() {
		return applicationName;
	}

	public void setApplicationName(String applicationName) {
		this.applicationName = applicationName;
	}

	public String getApiUrl() {
		return apiUrl;
	}

	public void setApiUrl(String apiUrl) {
		this.apiUrl = apiUrl;
	}

	public String getApiKey() {
		return apiKey;
	}

	public void setApiKey(String apiKey) {
		this.apiKey = apiKey;
	}

	public String getUsernameApp() {
		return usernameApp;
	}

	public void setUsernameApp(String usernameApp) {
		this.usernameApp = usernameApp;
	}

	public String getPasswordApp() {
		return passwordApp;
	}

	public void setPasswordApp(String passwordApp) {
		this.passwordApp = passwordApp;
	}

	public String getScanning() {
		return scanning;
	}

	public void setScanning(String scanning) {
		this.scanning = scanning;
	}

	@Override
	public String toString() {
		return "TpAppIntegration [sr_no=" + sr_no + ", applicationName=" + applicationName + ", apiUrl=" + apiUrl
				+ ", apiKey=" + apiKey + ", usernameApp=" + usernameApp + ", passwordApp=" + passwordApp + ", scanning="
				+ scanning + "]";
	}

}