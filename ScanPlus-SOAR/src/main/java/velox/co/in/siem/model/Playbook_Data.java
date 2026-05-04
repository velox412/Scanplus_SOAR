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
@Table(name="playbook_data")
public class Playbook_Data implements Serializable  {
	
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;
	
	@Column(name = "SELECT_TYPE")
    private String select_type;
	
	@Column(name = "PLAYBOOK_NAME")
	private String Playbook_name;
	
	@Column(name = "DESCRIPTION")
	private String description;
	
	@Column(name = "ACTION")
	private String action;
	
	@Column(name = "PROCEDURE_NAME")
	private String procedure_name;
	
	@Column(name = "OTHER_STEPS")
	private String other_steps;
    
	@Column(name = "INSTANCE")
	private String instance;
	
	@Column(name = "RULESTATUS")
	private String rulestatus; 
	
	@Column(name = "STATUS")
	private String status;
	
	@Column(name = "START_TIME")
	private Date start_time;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getSelect_type() {
		return select_type;
	}

	public void setSelect_type(String select_type) {
		this.select_type = select_type;
	}

	public String getPlaybook_name() {
		return Playbook_name;
	}

	public void setPlaybook_name(String playbook_name) {
		Playbook_name = playbook_name;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getAction() {
		return action;
	}

	public void setAction(String action) {
		this.action = action;
	}

	public String getProcedure_name() {
		return procedure_name;
	}

	public void setProcedure_name(String procedure_name) {
		this.procedure_name = procedure_name;
	}

	public String getOther_steps() {
		return other_steps;
	}

	public void setOther_steps(String other_steps) {
		this.other_steps = other_steps;
	}

	public String getInstance() {
		return instance;
	}

	public void setInstance(String instance) {
		this.instance = instance;
	}

	public String getRulestatus() {
		return rulestatus;
	}

	public void setRulestatus(String rulestatus) {
		this.rulestatus = rulestatus;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public Date getStart_time() {
		return start_time;
	}

	public void setStart_time(Date start_time) {
		this.start_time = start_time;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	@Override
	public String toString() {
		return "Playbook_Data [sr_no=" + sr_no + ", select_type=" + select_type + ", Playbook_name=" + Playbook_name
				+ ", description=" + description + ", action=" + action + ", procedure_name=" + procedure_name
				+ ", other_steps=" + other_steps + ", instance=" + instance + ", rulestatus=" + rulestatus + ", status="
				+ status + ", start_time=" + start_time + "]";
	}
	
}
