package velox.co.in.siem.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;


@Entity
@Table(name = "HighProfileEmployeeNotifications")
public class HighProfileEmployeeNotifications {
	
	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int ID;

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
	private String CVE_ID;
	
	@Column
	private String IncidentLink;

	public int getID() {
		return ID;
	}

	public void setID(int iD) {
		ID = iD;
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

	public String getCVE_ID() {
		return CVE_ID;
	}

	public void setCVE_ID(String cVE_ID) {
		CVE_ID = cVE_ID;
	}

	public String getIncidentLink() {
		return IncidentLink;
	}

	public void setIncidentLink(String incidentLink) {
		IncidentLink = incidentLink;
	}

	@Override
	public String toString() {
		return "HighProfileEmployeeNotifications [ID=" + ID + ", Date=" + Date + ", NotificationType="
				+ NotificationType + ", Severity=" + Severity + ", UserEndpoint=" + UserEndpoint + ", AffectedProduct="
				+ AffectedProduct + ", Details=" + Details + ", ActionRequired=" + ActionRequired + ", CVE_ID=" + CVE_ID
				+ ", IncidentLink=" + IncidentLink + "]";
	}

	public HighProfileEmployeeNotifications() {
		
	}
	
	
	

}
