package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "File_monitoring")
public class File_monitoring implements Serializable{
	
	private static final long serialVersionUID = -2685666822343429074L;
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "sr_no")
	private int sr_no;
	@Column(name="branch")
	private String branch;
	@Column(name="c_date_time")
	private String c_date_time;
	@Column(name="host_name")
	private String host_name;
	@Column(name="ip_address")
	private String ip_address;
	@Column(name="event_time")
	private String event_time;
	@Column(name="username")
	private String username;
	@Column(name="file_path")
	private String file_path;
	@Column(name="event_type")
	private String event_type;
	public int getSr_no() {
		return sr_no;
	}
	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}
	public String getBranch() {
		return branch;
	}
	public void setBranch(String branch) {
		this.branch = branch;
	}
	public String getC_date_time() {
		return c_date_time;
	}
	public void setC_date_time(String c_date_time) {
		this.c_date_time = c_date_time;
	}
	public String getHost_name() {
		return host_name;
	}
	public void setHost_name(String host_name) {
		this.host_name = host_name;
	}
	public String getIp_address() {
		return ip_address;
	}
	public void setIp_address(String ip_address) {
		this.ip_address = ip_address;
	}
	public String getEvent_time() {
		return event_time;
	}
	public void setEvent_time(String event_time) {
		this.event_time = event_time;
	}
	public String getUsername() {
		return username;
	}
	public void setUsername(String username) {
		this.username = username;
	}
	public String getFile_path() {
		return file_path;
	}
	public void setFile_path(String file_path) {
		this.file_path = file_path;
	}
	public String getEvent_type() {
		return event_type;
	}
	public void setEvent_type(String event_type) {
		this.event_type = event_type;
	}
	public static long getSerialversionuid() {
		return serialVersionUID;
	}
	@Override
	public String toString() {
		return "File_monitoring [sr_no=" + sr_no + ", branch=" + branch + ", c_date_time=" + c_date_time
				+ ", host_name=" + host_name + ", ip_address=" + ip_address + ", event_time=" + event_time
				+ ", username=" + username + ", file_path=" + file_path + ", event_type=" + event_type + "]";
	}
	
	
	
}
