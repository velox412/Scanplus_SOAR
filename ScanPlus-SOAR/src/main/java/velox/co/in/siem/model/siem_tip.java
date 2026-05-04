package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "siem_tip")
public class siem_tip implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "sr_no", updatable = false, nullable = false)
	private int sr_no;

	@Column(name = "data",unique=true)
	private String data;

	@Column(name = "IP")
	private String IP;

	@Column(name = "hash")
	private String hash;

	@Column(name = "dsc")
	private String dsc;

	@Column(name = "c_date")
	private String c_date;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getData() {
		return data;
	}

	public void setData(String data) {
		this.data = data;
	}

	public String getIP() {
		return IP;
	}

	public void setIP(String iP) {
		IP = iP;
	}

	public String getHash() {
		return hash;
	}

	public void setHash(String hash) {
		this.hash = hash;
	}

	public String getDsc() {
		return dsc;
	}

	public void setDsc(String dsc) {
		this.dsc = dsc;
	}

	public String getC_date() {
		return c_date;
	}

	public void setC_date(String c_date) {
		this.c_date = c_date;
	}

	@Override
	public String toString() {
		return "siem_tip [sr_no=" + sr_no + ", data=" + data + ", IP=" + IP + ", hash=" + hash + ", dsc=" + dsc
				+ ", c_date=" + c_date + "]";
	}

	
}
