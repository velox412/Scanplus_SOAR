package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

import org.springframework.stereotype.Repository;

@Entity
@Table(name = "siem_playbook_status")
public class siem_playbook_status implements Serializable {

	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int SR_NO;

	@Column(name = "rule_name")
	private String rule_name;
	@Column(name = "status")
	private String status;
	public int getSR_NO() {
		return SR_NO;
	}
	@Override
	public String toString() {
		return "siem_playbook_status [SR_NO=" + SR_NO + ", rule_name=" + rule_name + ", status=" + status + "]";
	}
	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}
	public String getRule_name() {
		return rule_name;
	}
	public void setRule_name(String rule_name) {
		this.rule_name = rule_name;
	}
	public String getStatus() {
		return status;
	}
	public void setStatus(String status) {
		this.status = status;
	}

}
