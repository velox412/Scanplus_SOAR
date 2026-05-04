package velox.co.in.siem.model;

import java.io.Serializable;
import java.sql.Timestamp;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "User_events_action")
public class User_events_action  implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -2685666822343429074L;
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;
	@Column(name = "c_date_time")
	private Timestamp c_date_time;
	@Column(name = "ip_address")
	private String ip_address;
	@Column(name = "branch")
	private String branch;
	@Column(name = "host_name")
	private String host_name;
	@Column(name = "username_event_by")
	private String username_event_by;
	@Column(name = "username_event_on")
	private String username_event_on;
	@Column(name = "msg")
	private String msg;
	@Column(name = "source_ip")
	private String source_ip;
	@Column(name = "destination_ip")
	private String destination_ip;
	@Column(name = "threat")
	private String threat;
	@Column(name = "event_time")
	private Timestamp event_time;
	public int getSr_no() {
		return sr_no;
	}
	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}
	public Timestamp getC_date_time() {
		return c_date_time;
	}
	public void setC_date_time(Timestamp c_date_time) {
		this.c_date_time = c_date_time;
	}
	public String getIp_address() {
		return ip_address;
	}
	public void setIp_address(String ip_address) {
		this.ip_address = ip_address;
	}
	public String getBranch() {
		return branch;
	}
	public void setBranch(String branch) {
		this.branch = branch;
	}
	public String getHost_name() {
		return host_name;
	}
	public void setHost_name(String host_name) {
		this.host_name = host_name;
	}
	public String getUsername_event_by() {
		return username_event_by;
	}
	public void setUsername_event_by(String username_event_by) {
		this.username_event_by = username_event_by;
	}
	public String getUsername_event_on() {
		return username_event_on;
	}
	public void setUsername_event_on(String username_event_on) {
		this.username_event_on = username_event_on;
	}
	public String getMsg() {
		return msg;
	}
	public void setMsg(String msg) {
		this.msg = msg;
	}
	public String getSource_ip() {
		return source_ip;
	}
	public void setSource_ip(String source_ip) {
		this.source_ip = source_ip;
	}
	public String getDestination_ip() {
		return destination_ip;
	}
	public void setDestination_ip(String destination_ip) {
		this.destination_ip = destination_ip;
	}
	
	public static long getSerialversionuid() {
		return serialVersionUID;
	}
	
	
	
	public Timestamp getEvent_time() {
		return event_time;
	}
	public void setEvent_time(Timestamp event_time) {
		this.event_time = event_time;
	}
	public String getThreat() {
		return threat;
	}
	public void setThreat(String threat) {
		this.threat = threat;
	}
	@Override
	public String toString() {
		return "User_events_action [sr_no=" + sr_no + ", c_date_time=" + c_date_time + ", ip_address=" + ip_address
				+ ", branch=" + branch + ", host_name=" + host_name + ", username_event_by=" + username_event_by
				+ ", username_event_on=" + username_event_on + ", msg=" + msg + ", source_ip=" + source_ip
				+ ", destination_ip=" + destination_ip + ", threat=" + threat + ", event_time=" + event_time + "]";
	}
	
	
	
	
	
}
