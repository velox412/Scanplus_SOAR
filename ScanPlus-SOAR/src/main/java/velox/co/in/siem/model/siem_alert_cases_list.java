package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "siem_alert_cases_list")
public class siem_alert_cases_list implements Serializable{
	
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int SR_NO;

	@Column(name = "case_name")
	private String case_name;
	@Column(name = "case_threat")
	private String case_threat;
	@Column(name = "case_due_date")
	private String case_due_date;
	@Column(name = "case_summary")
	private String case_summary;
	@Column(name = "Time")
	private String Time;
	@Column(name="sub_case_name")
	private String sub_case_name;
	public int getSR_NO() {
		return SR_NO;
	}
	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}
	public String getCase_name() {
		return case_name;
	}
	public void setCase_name(String case_name) {
		this.case_name = case_name;
	}
	public String getCase_threat() {
		return case_threat;
	}
	public void setCase_threat(String case_threat) {
		this.case_threat = case_threat;
	}
	public String getCase_due_date() {
		return case_due_date;
	}
	public void setCase_due_date(String case_due_date) {
		this.case_due_date = case_due_date;
	}
	public String getCase_summary() {
		return case_summary;
	}
	public void setCase_summary(String case_summary) {
		this.case_summary = case_summary;
	}
	public String getTime() {
		return Time;
	}
	public void setTime(String time) {
		Time = time;
	}
	public String getSub_case_name() {
		return sub_case_name;
	}
	public void setSub_case_name(String sub_case_name) {
		this.sub_case_name = sub_case_name;
	}
	@Override
	public String toString() {
		return "siem_alert_cases_list [SR_NO=" + SR_NO + ", case_name=" + case_name + ", case_threat=" + case_threat
				+ ", case_due_date=" + case_due_date + ", case_summary=" + case_summary + ", Time=" + Time
				+ ", sub_case_name=" + sub_case_name + ", getSR_NO()=" + getSR_NO() + ", getCase_name()="
				+ getCase_name() + ", getCase_threat()=" + getCase_threat() + ", getCase_due_date()="
				+ getCase_due_date() + ", getCase_summary()=" + getCase_summary() + ", getTime()=" + getTime()
				+ ", getSub_case_name()=" + getSub_case_name() + ", getClass()=" + getClass() + ", hashCode()="
				+ hashCode() + ", toString()=" + super.toString() + "]";
	}
	
	

}
