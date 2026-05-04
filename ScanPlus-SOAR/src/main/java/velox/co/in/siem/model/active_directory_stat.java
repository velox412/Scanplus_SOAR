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
@Table(name = "active_directory_stat")
public class active_directory_stat implements Serializable{

	
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;
	
	@Column(name = "c_time")
	private Timestamp c_time;
	
	@Column(name = "ip_address")
	private String ip_address;
	
	@Column(name = "user_name")
	private String user_name;
	
	@Column(name = "status")
	private String status;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public Timestamp getC_time() {
		return c_time;
	}

	public void setC_time(Timestamp c_time) {
		this.c_time = c_time;
	}

	public String getIp_addrress() {
		return ip_address;
	}

	public void setIp_addrress(String ip_addrress) {
		this.ip_address = ip_addrress;
	}

	public String getUser_name() {
		return user_name;
	}

	public void setUser_name(String user_name) {
		this.user_name = user_name;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	@Override
	public String toString() {
		return "active_directory_stat [sr_no=" + sr_no + ", c_time=" + c_time + ", ip_addrress=" + ip_address
				+ ", user_name=" + user_name + ", status=" + status + "]";
	}

	
	
	
	
}
