package velox.co.in.siem.model;

import java.time.LocalDateTime;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "periodic_reports")
public class Periodic_reports {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private int id;                     
	
	@Column(name = "report_name")
    private String reportName;     
	
	@Column(name = "report_type")
    private String reportType;         
	
	@Column(name = "schedule_time")
    private String scheduleTime;      
	@Column(name = "recipient_name")
    private String recipientName;   
	
	@Column(name = "recipient_email")
    private String recipientEmail; 
	
	@Column(name = "status")
    private String status;     
	
	@Column(name = "created_at")
    private LocalDateTime createdAt;  
	
	@Column(name = "updated_at")
    private LocalDateTime updatedAt;  
	
	@Column(name = "schedule_days")
	private String scheduleDays;
    
  


	public Periodic_reports() { }
    

	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public String getReportName() {
		return reportName;
	}
	public void setReportName(String reportName) {
		this.reportName = reportName;
	}
	public String getReportType() {
		return reportType;
	}
	public void setReportType(String reportType) {
		this.reportType = reportType;
	}
	public String getScheduleTime() {
		return scheduleTime;
	}
	public void setScheduleTime(String scheduleTime) {
		this.scheduleTime = scheduleTime;
	}
	public String getRecipientName() {
		return recipientName;
	}
	public void setRecipientName(String recipientName) {
		this.recipientName = recipientName;
	}
	public String getRecipientEmail() {
		return recipientEmail;
	}
	public void setRecipientEmail(String recipientEmail) {
		this.recipientEmail = recipientEmail;
	}
	public String getStatus() {
		return status;
	}
	public void setStatus(String status) {
		this.status = status;
	}
	public LocalDateTime getCreatedAt() {
		return createdAt;
	}
	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}
	public LocalDateTime getUpdatedAt() {
		return updatedAt;
	}
	public void setUpdatedAt(LocalDateTime updatedAt) {
		this.updatedAt = updatedAt;
	}
	  public String getScheduleDays() {
			return scheduleDays;
		}


		public void setScheduleDays(String scheduleDays) {
			this.scheduleDays = scheduleDays;
		}
 // Timestamp of update


		@Override
		public String toString() {
			return "Periodic_reports [id=" + id + ", reportName=" + reportName + ", reportType=" + reportType
					+ ", scheduleTime=" + scheduleTime + ", recipientName=" + recipientName + ", recipientEmail="
					+ recipientEmail + ", status=" + status + ", createdAt=" + createdAt + ", updatedAt=" + updatedAt
					+ ", scheduleDays=" + scheduleDays + "]";
		}



}
