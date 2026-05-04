package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;


@Entity
@Table(name = "client_ip_repuataion_entry")
public class client_ip_repuataion_entry implements Serializable {
	
	private static final long serialVersionUID = -6994620378281147497L;
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int SR_NO;
	
	@Column(name = "ip_repuataion_id")
	private int ip_repuataion_id;
	
	
	
	@Column(name = "branch")
	private String branch;
	
	@Column(name = "host_name")
	private String host_name;
	
	@Column(name = "ip_address")
	private String ip_address;


	@Column(name = "event_time")
	private String event_time;


	public int getSR_NO() {
		return SR_NO;
	}


	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}


	public int getIp_repuataion_id() {
		return ip_repuataion_id;
	}


	public void setIp_repuataion_id(int ip_repuataion_id) {
		this.ip_repuataion_id = ip_repuataion_id;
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


	public String getEvent_time() {
		return event_time;
	}


	public void setEvent_time(String event_time) {
		this.event_time = event_time;
	}


	public static long getSerialversionuid() {
		return serialVersionUID;
	}


	@Override
	public String toString() {
		return "client_ip_repuataion_entry [SR_NO=" + SR_NO + ", ip_repuataion_id=" + ip_repuataion_id + ", branch="
				+ branch + ", host_name=" + host_name + ", ip_address=" + ip_address + ", event_time=" + event_time
				+ ", getSR_NO()=" + getSR_NO() + ", getIp_repuataion_id()=" + getIp_repuataion_id() + ", getBranch()="
				+ getBranch() + ", getHost_name()=" + getHost_name() + ", getIp_address()=" + getIp_address()
				+ ", getEvent_time()=" + getEvent_time() + ", getClass()=" + getClass() + ", hashCode()=" + hashCode()
				+ ", toString()=" + super.toString() + "]";
	}
	
	
}
