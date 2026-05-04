package velox.co.in.siem.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "siem_soar_action_approoved")
public class siem_soar_action_approoved {
	
	private static final long serialVersionUID = -6994620378281147497L;
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int SR_NO;
	
	@Column(name = "alert_id")
	private int alert_id;
	
	@Column(name = "alert_name")
	private String alert_name;

	@Column(name = "smart_action_id")
	private int smart_action_id;
	
	@Column(name = "smart_action_name")
	private String smart_action_name;
	
	@Column(name = "user_name")
	private String user_name;
	
	@Column(name = "approve_time")
	private String approve_time;

	public int getSR_NO() {
		return SR_NO;
	}

	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}

	public int getAlert_id() {
		return alert_id;
	}

	public void setAlert_id(int alert_id) {
		this.alert_id = alert_id;
	}

	public String getAlert_name() {
		return alert_name;
	}

	public void setAlert_name(String alert_name) {
		this.alert_name = alert_name;
	}

	public int getSmart_action_id() {
		return smart_action_id;
	}

	public void setSmart_action_id(int smart_action_id) {
		this.smart_action_id = smart_action_id;
	}

	public String getSmart_action_name() {
		return smart_action_name;
	}

	public void setSmart_action_name(String smart_action_name) {
		this.smart_action_name = smart_action_name;
	}

	public String getUser_name() {
		return user_name;
	}

	public void setUser_name(String user_name) {
		this.user_name = user_name;
	}

	public String getApprove_time() {
		return approve_time;
	}

	public void setApprove_time(String approve_time) {
		this.approve_time = approve_time;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	@Override
	public String toString() {
		return "siem_soar_action_approoved [SR_NO=" + SR_NO + ", alert_id=" + alert_id + ", alert_name=" + alert_name
				+ ", smart_action_id=" + smart_action_id + ", smart_action_name=" + smart_action_name + ", user_name="
				+ user_name + ", approve_time=" + approve_time + "]";
	}
	
	
	
	

}
