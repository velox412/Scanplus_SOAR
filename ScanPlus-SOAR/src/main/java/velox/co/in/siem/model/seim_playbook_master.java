package velox.co.in.siem.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "seim_playbook_master")

public class seim_playbook_master {
	
	
private static final long serialVersionUID = -6994620378281147497L;
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int SR_NO;
	
	@Column(name = "playbook_name")
	private String playbook_name;
	
	@Column(name = "playbook_Description")
	private String playbook_Description;

	@Column(name = "update_time")
	private String update_time;
	
	public int getSR_NO() {
		return SR_NO;
	}

	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}

	public String getPlaybook_name() {
		return playbook_name;
	}

	public void setPlaybook_name(String playbook_name) {
		this.playbook_name = playbook_name;
	}

	public String getPlaybook_Description() {
		return playbook_Description;
	}

	public void setPlaybook_Description(String playbook_Description) {
		this.playbook_Description = playbook_Description;
	}

	public String getUpdate_time() {
		return update_time;
	}

	public void setUpdate_time(String update_time) {
		this.update_time = update_time;
	}

	@Override
	public String toString() {
		return "seim_playbook_master [SR_NO=" + SR_NO + ", playbook_name=" + playbook_name + ", playbook_Description="
				+ playbook_Description + ", update_time=" + update_time + "]";
	}
	
	
	

	
	
	
	

}
