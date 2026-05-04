package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;
@Entity
@Table(name="siem_all_action")
public class siem_all_action implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -6994620378281147497L;
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;
	@Column(name = "action_name")
	private String action_name;

	@Column(name = "action_type")
	private String action_type;

	@Column(name = "event_source", length=4000)
	private String event_source;

	@Column(name = "source_ip")
	private String source_ip;

	@Column(name = "source_port")
	private String source_port;

	@Column(name = "protocol")
	private String protocol;

	@Column(name = "app_name")
	private String app_name;

	@Column(name = "activity_status")
	private String activity_status;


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

	public String getEvent_source() {
		return event_source;
	}

	public void setEvent_source(String event_source) {
		this.event_source = event_source;
	}

	public String getSource_ip() {
		return source_ip;
	}

	public void setSource_ip(String source_ip) {
		this.source_ip = source_ip;
	}

	public String getSource_port() {
		return source_port;
	}

	public void setSource_port(String source_port) {
		this.source_port = source_port;
	}

	public String getProtocol() {
		return protocol;
	}

	public void setProtocol(String protocol) {
		this.protocol = protocol;
	}



	public void setApp_name(String app_name) {
		this.app_name = app_name;
	}

	public String getActivity_status() {
		return activity_status;
	}

	@Override
	public String toString() {
		return "siem_all_action [sr_no=" + sr_no + ", action_name=" + action_name + ", action_type=" + action_type
				+ ", event_source=" + event_source + ", source_ip=" + source_ip + ", source_port=" + source_port
				+ ", protocol=" + protocol + ", app_name=" + app_name + ", activity_status=" + activity_status + "]";
	}

	public String getApp_name() {
		return app_name;
	}

	public void setActivity_status(String activity_status) {
		this.activity_status = activity_status;
	}

	
	

}
