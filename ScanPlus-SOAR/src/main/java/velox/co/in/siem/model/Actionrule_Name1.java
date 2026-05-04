package velox.co.in.siem.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "actionrules1")
public class Actionrule_Name1 {
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;

	@Column(name = "rule_name")
	private String Rule_Name;

	@Column(name = "severity")
	private String Severity;

	@Column(name = "risk_score")
	private int Risk_Score;

	@Column(name = "tag")
	private String tag;

	@Column(name = "description", length = 1000000)
	private String description;

	@Column(name = "playbook")
	private String playbook;

	@Column(name = "assignPlaybook")
	private String assignPlaybook;

	@Column(name = "ruleId")
	private String ruleId;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getRule_Name() {
		return Rule_Name;
	}

	public void setRule_Name(String rule_Name) {
		Rule_Name = rule_Name;
	}

	public String getSeverity() {
		return Severity;
	}

	public void setSeverity(String severity) {
		Severity = severity;
	}

	public int getRisk_Score() {
		return Risk_Score;
	}

	public void setRisk_Score(int risk_Score) {
		Risk_Score = risk_Score;
	}

	public String getTag() {
		return tag;
	}

	public void setTag(String tag) {
		this.tag = tag;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getPlaybook() {
		return playbook;
	}

	public void setPlaybook(String playbook) {
		this.playbook = playbook;
	}

	public String getAssignPlaybook() {
		return assignPlaybook;
	}

	public void setAssignPlaybook(String assignPlaybook) {
		this.assignPlaybook = assignPlaybook;
	}

	public String getRuleId() {
		return ruleId;
	}

	public void setRuleId(String ruleId) {
		this.ruleId = ruleId;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	@Override
	public String toString() {
		return "Actionrule_Name [sr_no=" + sr_no + ", Rule_Name=" + Rule_Name + ", Severity=" + Severity
				+ ", Risk_Score=" + Risk_Score + ", tag=" + tag + ", description=" + description + ", playbook="
				+ playbook + ", assignPlaybook=" + assignPlaybook + ", ruleId=" + ruleId + "]";
	}

}
