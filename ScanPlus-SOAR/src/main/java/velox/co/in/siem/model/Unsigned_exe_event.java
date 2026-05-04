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
@Table(name = "Unsigned_exe_event")
public class Unsigned_exe_event implements Serializable{
	private static final long serialVersionUID = -2685666822343429074L;
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "sr_no")
	private int sr_no;
	@Column(name = "branch")
	private String branch;
	@Column(name = "host_name")
	private String host_name;
	@Column(name = "ip_address")
	private String ip_address;
	@Column(name = "event_count")
	private int event_count;
	@Column(name = "image")
	private String image;
	@Column(name = "sha256")
	private String sha256;
	@Column(name = "type")
	private String type;
	@Column(name = "first_event_time")
	private String first_event_time;
	@Column(name = "last_event_time")
	private String last_event_time;
	@Column(name = "c_date_time")
	private Timestamp c_date_time;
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
	public int getEvent_count() {
		return event_count;
	}
	public void setEvent_count(int event_count) {
		this.event_count = event_count;
	}
	public String getImage() {
		return image;
	}
	public void setImage(String image) {
		this.image = image;
	}
	public String getSha256() {
		return sha256;
	}
	public void setSha256(String sha256) {
		this.sha256 = sha256;
	}
	public String getType() {
		return type;
	}
	public void setType(String type) {
		this.type = type;
	}
	public String getFirst_event_time() {
		return first_event_time;
	}
	public void setFirst_event_time(String first_event_time) {
		this.first_event_time = first_event_time;
	}
	public String getLast_event_time() {
		return last_event_time;
	}
	public void setLast_event_time(String last_event_time) {
		this.last_event_time = last_event_time;
	}
	public Timestamp getC_date_time() {
		return c_date_time;
	}
	public void setC_date_time(Timestamp c_date_time) {
		this.c_date_time = c_date_time;
	}
	public static long getSerialversionuid() {
		return serialVersionUID;
	}
	@Override
	public String toString() {
		return "Unsigned_exe_event [sr_no=" + sr_no + ", branch=" + branch + ", host_name=" + host_name
				+ ", ip_address=" + ip_address + ", event_count=" + event_count + ", image=" + image + ", sha256="
				+ sha256 + ", type=" + type + ", first_event_time=" + first_event_time + ", last_event_time="
				+ last_event_time + ", c_date_time=" + c_date_time + "]";
	}
	
	
	
	
	
	

}
