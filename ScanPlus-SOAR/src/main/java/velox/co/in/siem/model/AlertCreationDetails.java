package velox.co.in.siem.model;



import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "AlertCreationDetails")
public class AlertCreationDetails {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int Srno;
	private String Status;
	private String IncidentType;
	private String IncidentDetails_SeverityOrPriority;
	private String DetectionMethod;
	private String IncidentOccured;
	private String TimeLine_SeverityOrPriority;
	private String AssignedUser;
	private String AssignedGroup;
	private String Summary;
	public int getSrno() {
		return Srno;
	}
	public void setSrno(int srno) {
		Srno = srno;
	}
	public String getStatus() {
		return Status;
	}
	public void setStatus(String status) {
		Status = status;
	}
	public String getIncidentType() {
		return IncidentType;
	}
	public void setIncidentType(String incidentType) {
		IncidentType = incidentType;
	}
	public String getIncidentDetails_SeverityOrPriority() {
		return IncidentDetails_SeverityOrPriority;
	}
	public void setIncidentDetails_SeverityOrPriority(String incidentDetails_SeverityOrPriority) {
		IncidentDetails_SeverityOrPriority = incidentDetails_SeverityOrPriority;
	}
	public String getDetectionMethod() {
		return DetectionMethod;
	}
	public void setDetectionMethod(String detectionMethod) {
		DetectionMethod = detectionMethod;
	}
	public String getIncidentOccured() {
		return IncidentOccured;
	}
	public void setIncidentOccured(String inicidentOccured) {
		IncidentOccured = inicidentOccured;
	}
	public String getTimeLine_SeverityOrPriority() {
		return TimeLine_SeverityOrPriority;
	}
	public void setTimeLine_SeverityOrPriority(String timeLine_SeverityOrPriority) {
		TimeLine_SeverityOrPriority = timeLine_SeverityOrPriority;
	}
	public String getAssignedUser() {
		return AssignedUser;
	}
	public void setAssignedUser(String assignedUser) {
		AssignedUser = assignedUser;
	}
	public String getAssignedGroup() {
		return AssignedGroup;
	}
	public void setAssignedGroup(String assignedGroup) {
		AssignedGroup = assignedGroup;
	}
	public String getSummary() {
		return Summary;
	}
	public void setSummary(String summary) {
		Summary = summary;
	}
	

}
