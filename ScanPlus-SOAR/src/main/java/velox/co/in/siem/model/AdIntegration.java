package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name="ad_integration")
public class AdIntegration implements Serializable{

	/**
	 * 
	 */
	private static final long serialVersionUID = 4419099017835557205L;
	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int sr_no;
	
	@Column
	private String username;
	@Column
	private String password;
	public int getSr_no() {
		return sr_no;
	}
	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}


	@Column
	private String host;
	@Column
	private String port;
	@Column
	private String domain_name;
	public String getUsername() {
		return username;
	}
	public void setUsername(String username) {
		this.username = username;
	}
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
	}
	public String getHost() {
		return host;
	}
	public void setHost(String host) {
		this.host = host;
	}
	public String getPort() {
		return port;
	}
	public void setPort(String port) {
		this.port = port;
	}
	public String getDomain_name() {
		return domain_name;
	}
	public void setDomain_name(String domain_name) {
		this.domain_name = domain_name;
	}
	
	
	@Override
	public String toString() {
		return "AdIntegration [sr_no=" + sr_no + ", username=" + username + ", password=" + password + ", host=" + host
				+ ", port=" + port + ", domain_name=" + domain_name + "]";
	}
	
	
	
	
	
	
	

}
