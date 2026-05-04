package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name="Integrations")
public class Integrations implements Serializable{

	
	private static final long serialVersionUID = 7932238572757662784L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "IntegrationId")
	private int IntegrationId;
	
	@Column(name = "IntegrationName")
	private String integration_name;

	@Column(name = "Containment")
	private String containment;
	
	@Column(name = "Enrichment")
	private String enrichment;
	
	@Column(name = "Notification")
	private String notification;
	
	@Column(name = "Description")
	private String description;
	
	@Column(name = "Installation")
	private String installation;
	
	@Column(name = "UpdatedDate")
	private String updateddate;
	
	@Column(name = "Version")
	private String version;
	
	@Column(name = "IpAddress")
	private String ipaddress;
	
	@Column(name = "Port")
	private String port;
	
	@Column(name = "UserName")
	private String username;
	
	@Column(name = "Password")
	private String password;
	
	@Column(name = "ImagePath")
	private String imagepath;
	
	

	public int getIntegrationId() {
		return IntegrationId;
	}

	public void setIntegrationId(int integrationId) {
		IntegrationId = integrationId;
	}

	public String getContainment() {
		return containment;
	}

	public void setContainment(String containment) {
		this.containment = containment;
	}

	public String getEnrichment() {
		return enrichment;
	}

	public void setEnrichment(String enrichment) {
		this.enrichment = enrichment;
	}

	public String getNotification() {
		return notification;
	}

	public void setNotification(String notification) {
		this.notification = notification;
	}
	
	
	

	public String getIntegration_name() {
		return integration_name;
	}

	public void setIntegration_name(String integration_name) {
		this.integration_name = integration_name;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	
	
	
	

	public String getInstallation() {
		return installation;
	}

	public void setInstallation(String installation) {
		this.installation = installation;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	
     
	

	public String getUpdateddate() {
		return updateddate;
	}

	public void setUpdateddate(String updateddate) {
		this.updateddate = updateddate;
	}

	public String getVersion() {
		return version;
	}

	public void setVersion(String version) {
		this.version = version;
	}

	
	public String getIpaddress() {
		return ipaddress;
	}

	public void setIpaddress(String ipaddress) {
		this.ipaddress = ipaddress;
	}

	public String getPort() {
		return port;
	}

	public void setPort(String port) {
		this.port = port;
	}

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}
	
	
	

	public String getImagepath() {
		return imagepath;
	}

	public void setImagepath(String imagepath) {
		this.imagepath = imagepath;
	}

	public Integrations() {
		
	}

	@Override
	public String toString() {
		return "Integrations [IntegrationId=" + IntegrationId + ", integration_name=" + integration_name
				+ ", containment=" + containment + ", enrichment=" + enrichment + ", notification=" + notification
				+ ", description=" + description + ", installation=" + installation + ", updateddate=" + updateddate
				+ ", version=" + version + ", ipaddress=" + ipaddress + ", port=" + port + ", username=" + username
				+ ", password=" + password + ", imagepath=" + imagepath + "]";
	}

	
    
	
	
	
	
	
}
