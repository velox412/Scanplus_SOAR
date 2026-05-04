package velox.co.in.siem.model;

import java.io.Serializable;
import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name="IntegrationData")
public class IntegrationData implements Serializable{
	
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int SR_NO;

	@Column(name = "integration_name")
	private String integration_name;
	
	@Column(name = "status")
	private String status;
	
	@Column(name = "last_check")
	private String last_check;
	
	@Column(name = "errors_alerts")
	private int errors_alerts;
	
	@Column(name = "api_response_time")
	private String api_response_time;
	
	@Column(name = "resource_utilization")
	private String resource_utilization;
	
	@Column(name = "log_timestamp")
	private String log_timestamp;
	
	@Column(name = "log_message")
	private String log_message;
	
	@Column(name = "total_events_processed")
	private int total_events_processed;
	
	@Column(name = "events_processed_today")
	private int events_processed_today;
	
	@Column(name = "last_integration_activity")
	private String last_integration_activity;

	public int getSR_NO() {
		return SR_NO;
	}

	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}

	public String getIntegration_name() {
		return integration_name;
	}

	public void setIntegration_name(String integration_name) {
		this.integration_name = integration_name;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public String getLast_check() {
		return last_check;
	}

	public void setLast_check(String last_check) {
		this.last_check = last_check;
	}

	public int getErrors_alerts() {
		return errors_alerts;
	}

	public void setErrors_alerts(int errors_alerts) {
		this.errors_alerts = errors_alerts;
	}

	public String getApi_response_time() {
		return api_response_time;
	}

	public void setApi_response_time(String api_response_time) {
		this.api_response_time = api_response_time;
	}

	public String getResource_utilization() {
		return resource_utilization;
	}

	public void setResource_utilization(String resource_utilization) {
		this.resource_utilization = resource_utilization;
	}

	public String getLog_timestamp() {
		return log_timestamp;
	}

	public void setLog_timestamp(String log_timestamp) {
		this.log_timestamp = log_timestamp;
	}

	public String getLog_message() {
		return log_message;
	}

	public void setLog_message(String log_message) {
		this.log_message = log_message;
	}

	public int getTotal_events_processed() {
		return total_events_processed;
	}

	public void setTotal_events_processed(int total_events_processed) {
		this.total_events_processed = total_events_processed;
	}

	public int getEvents_processed_today() {
		return events_processed_today;
	}

	public void setEvents_processed_today(int events_processed_today) {
		this.events_processed_today = events_processed_today;
	}

	public String getLast_integration_activity() {
		return last_integration_activity;
	}

	public void setLast_integration_activity(String last_integration_activity) {
		this.last_integration_activity = last_integration_activity;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	@Override
	public String toString() {
		return "IntegrationData [SR_NO=" + SR_NO + ", integration_name=" + integration_name + ", status=" + status
				+ ", last_check=" + last_check + ", errors_alerts=" + errors_alerts + ", api_response_time="
				+ api_response_time + ", resource_utilization=" + resource_utilization + ", log_timestamp="
				+ log_timestamp + ", log_message=" + log_message + ", total_events_processed=" + total_events_processed
				+ ", events_processed_today=" + events_processed_today + ", last_integration_activity="
				+ last_integration_activity + ", getSR_NO()=" + getSR_NO() + ", getIntegration_name()="
				+ getIntegration_name() + ", getStatus()=" + getStatus() + ", getLast_check()=" + getLast_check()
				+ ", getErrors_alerts()=" + getErrors_alerts() + ", getApi_response_time()=" + getApi_response_time()
				+ ", getResource_utilization()=" + getResource_utilization() + ", getLog_timestamp()="
				+ getLog_timestamp() + ", getLog_message()=" + getLog_message() + ", getTotal_events_processed()="
				+ getTotal_events_processed() + ", getEvents_processed_today()=" + getEvents_processed_today()
				+ ", getLast_integration_activity()=" + getLast_integration_activity() + ", getClass()=" + getClass()
				+ ", hashCode()=" + hashCode() + ", toString()=" + super.toString() + "]";
	}

	
	
	

}
