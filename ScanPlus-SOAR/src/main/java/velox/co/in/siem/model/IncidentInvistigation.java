package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "IncidentInvistigation")
public class IncidentInvistigation implements Serializable {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int sr_no;
	
	@Column(name = "TrackingID")
	private String TrackingID;
	
	@Column(name = "SeverityPriority")
	private String SeverityPriority;
	
	@Column(name = "IncidentType")
	private String IncidentType;
	
	@Column(name = "DetectionMethod")
	private String DetectionMethod;
	
	@Column(name = "InternalHost")
	private String InternalHost;
	
	@Column(name = "EmailRecipient")
	private String EmailRecipient;
	
	@Column(name = "Username")
	private String Username;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getTrackingID() {
		return TrackingID;
	}

	public void setTrackingID(String trackingID) {
		TrackingID = trackingID;
	}

	public String getSeverityPriority() {
		return SeverityPriority;
	}

	public void setSeverityPriority(String severityPriority) {
		SeverityPriority = severityPriority;
	}

	public String getIncidentType() {
		return IncidentType;
	}

	public void setIncidentType(String incidentType) {
		IncidentType = incidentType;
	}

	public String getDetectionMethod() {
		return DetectionMethod;
	}

	public void setDetectionMethod(String detectionMethod) {
		DetectionMethod = detectionMethod;
	}

	public String getInternalHost() {
		return InternalHost;
	}

	public void setInternalHost(String internalHost) {
		InternalHost = internalHost;
	}

	public String getEmailRecipient() {
		return EmailRecipient;
	}

	public void setEmailRecipient(String emailRecipient) {
		EmailRecipient = emailRecipient;
	}

	public String getUsername() {
		return Username;
	}

	public void setUsername(String username) {
		Username = username;
	}

	@Override
	public String toString() {
		return "IncidentInvistigation [sr_no=" + sr_no + ", TrackingID=" + TrackingID + ", SeverityPriority="
				+ SeverityPriority + ", IncidentType=" + IncidentType + ", DetectionMethod=" + DetectionMethod
				+ ", InternalHost=" + InternalHost + ", EmailRecipient=" + EmailRecipient + ", Username=" + Username
				+ "]";
	}

	
}
