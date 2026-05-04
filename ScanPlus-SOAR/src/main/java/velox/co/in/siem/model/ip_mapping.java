package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "ip_mapping")
public class ip_mapping implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int sr_no;

	@Column(name = "ALL_IPADDRESS")
	private String ALL_IPADDRESS;

	@Column(name = "NAT_IPADDRESS")
	private String NAT_IPADDRESS;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getALL_IPADDRESS() {
		return ALL_IPADDRESS;
	}

	public void setALL_IPADDRESS(String aLL_IPADDRESS) {
		ALL_IPADDRESS = aLL_IPADDRESS;
	}

	public String getNAT_IPADDRESS() {
		return NAT_IPADDRESS;
	}

	public void setNAT_IPADDRESS(String nAT_IPADDRESS) {
		NAT_IPADDRESS = nAT_IPADDRESS;
	}

	@Override
	public String toString() {
		return "ip_mapping [sr_no=" + sr_no + ", ALL_IPADDRESS=" + ALL_IPADDRESS + ", NAT_IPADDRESS=" + NAT_IPADDRESS
				+ "]";
	}
	
	
}
