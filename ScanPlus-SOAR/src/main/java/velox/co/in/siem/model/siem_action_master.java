package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "siem_action_master")
public class siem_action_master implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int sr_no;

	@Column(name = "action_name")
	private String action_name;
	@Column(name = "action_type")
	private String action_type;
	@Column(name = "action_sub_type")
	private String action_sub_type;
	@Column(name = "param",length = 4000)
	private String param;
	@Column(name = "message",length = 4000)
	private String message;
	@Column(name = "action_id")
	private String action_id;
	public int getSr_no() {
		return sr_no;
	}
	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}
	public String getAction_name() {
		return action_name;
	}
	public void setAction_name(String action_name) {
		this.action_name = action_name;
	}
	public String getAction_type() {
		return action_type;
	}
	public void setAction_type(String action_type) {
		this.action_type = action_type;
	}
	public String getAction_sub_type() {
		return action_sub_type;
	}
	public void setAction_sub_type(String action_sub_type) {
		this.action_sub_type = action_sub_type;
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
	public String getAction_id() {
		return action_id;
	}
	public void setAction_id(String action_id) {
		this.action_id = action_id;
	}
	@Override
	public String toString() {
		return "siem_action_master [sr_no=" + sr_no + ", action_name=" + action_name + ", action_type=" + action_type
				+ ", action_sub_type=" + action_sub_type + ", param=" + param + ", message=" + message + ", action_id="
				+ action_id + "]";
	}


	

}
