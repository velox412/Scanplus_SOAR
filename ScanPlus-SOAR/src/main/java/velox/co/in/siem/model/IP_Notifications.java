package velox.co.in.siem.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "IP_Notifications")
public class IP_Notifications {
	
	
	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int NotificationID;

	@Column
	private String Date;

	@Column
	private String NotificationType;

	@Column
	private String Severity;

	@Column
	private String UserEndpoint;

	@Column
	private String AffectedProduct;

	@Column
	private String Details;
	
	@Column
	private String ActionRequired;
	
	@Column
	private String IPAddress;
	
	@Column
	private String IncidentLink;

	public int getNotificationID() {
		return NotificationID;
	}

	public void setNotificationID(int notificationID) {
		NotificationID = notificationID;
	}

	public String getDate() {
		return Date;
	}

	public void setDate(String date) {
		Date = date;
	}

	public String getNotificationType() {
		return NotificationType;
	}

	public void setNotificationType(String notificationType) {
		NotificationType = notificationType;
	}

	public String getSeverity() {
		return Severity;
	}

	public void setSeverity(String severity) {
		Severity = severity;
	}

	public String getUserEndpoint() {
		return UserEndpoint;
	}

	public void setUserEndpoint(String userEndpoint) {
		UserEndpoint = userEndpoint;
	}

	public String getAffectedProduct() {
		return AffectedProduct;
	}

	public void setAffectedProduct(String affectedProduct) {
		AffectedProduct = affectedProduct;
	}

	public String getDetails() {
		return Details;
	}

	public void setDetails(String details) {
		Details = details;
	}

	public String getActionRequired() {
		return ActionRequired;
	}

	public void setActionRequired(String actionRequired) {
		ActionRequired = actionRequired;
	}

	public String getIPAddress() {
		return IPAddress;
	}

	public void setIPAddress(String iPAddress) {
		IPAddress = iPAddress;
	}

	public String getIncidentLink() {
		return IncidentLink;
	}

	public void setIncidentLink(String incidentLink) {
		IncidentLink = incidentLink;
	}

	@Override
	public String toString() {
		return "IP_Notifications [NotificationID=" + NotificationID + ", Date=" + Date + ", NotificationType="
				+ NotificationType + ", Severity=" + Severity + ", UserEndpoint=" + UserEndpoint + ", AffectedProduct="
				+ AffectedProduct + ", Details=" + Details + ", ActionRequired=" + ActionRequired + ", IPAddress="
				+ IPAddress + ", IncidentLink=" + IncidentLink + "]";
	}

	public IP_Notifications() {
		
	}
	
	
	

}
