package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "siem_rule")
public class siem_rule implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "sr_no", updatable = false, nullable = false)
	private int sr_no;

	@Column(name = "rule",length = 4000)
	private String rule;

	@Column(name = "param",length = 4000)
	private String param;
	@Column(name = "severity")
	private int severity;
	@Column(name = "message",length = 5000,columnDefinition = "text")
	private String message;

	

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getRule() {
		return rule;
	}

	public void setRule(String rule) {
		this.rule = rule;
	}

	public String getParam() {
		return param;
	}

	public void setParam(String param) {
		this.param = param;
	}

	public String getMessage() {
		return message;
	}

	public void setMessage(String message) {
		this.message = message;
	}

	public int getSeverity() {
		return severity;
	}

	public void setSeverity(int severity) {
		this.severity = severity;
	}

	@Override
	public String toString() {
		return "siem_rule [sr_no=" + sr_no + ", rule=" + rule + ", param=" + param + ", severity=" + severity
				+ ", message=" + message + "]";
	}

	

	

	



	
	
}
