package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "devicetype_details")
public class devicetype_details implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int sr_no;

	@Column(name = "device_ip")
	private String device_ip;
	@Column(name = "device_type")
	private String device_type;
	public int getSr_no() {
		return sr_no;
	}
	
	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}
	public String getDevice_ip() {
		return device_ip;
	}
	public void setDevice_ip(String device_ip) {
		this.device_ip = device_ip;
	}
	public String getDevice_type() {
		return device_type;
	}
	public void setDevice_type(String device_type) {
		this.device_type = device_type;
	}
	@Override
	public String toString() {
		return "devicetype_details [sr_no=" + sr_no + ", device_ip=" + device_ip + ", device_type=" + device_type + "]";
	}
}
