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
@Table(name = "os_complience")
public class os_complience implements Serializable{
	private static final long serialVersionUID = 1L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "sr_no")
	private int sr_no;
	@Column(name="ip_address")
	private String ip_address;
	@Column(name="branch")
	private String branch;
	@Column(name="host_name")
	private String host_name;
	@Column(name="c_date_time")
	private Timestamp c_date_time;
	@Column(name="cis_id")
	private String cis_id;
	@Column(name="cis_type")
	private String cis_type;
	@Column(name="compliance_value")
	private String compliance_value;
	@Column(name="current_configuration")
	private String current_configuration;
	@Column(name="is_complaint")
	private String is_complaint;
	public int getSr_no() {
		return sr_no;
	}
	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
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
	
	public Timestamp getC_date_time() {
		return c_date_time;
	}
	public void setC_date_time(Timestamp c_date_time) {
		this.c_date_time = c_date_time;
	}
	public String getCis_id() {
		return cis_id;
	}
	public void setCis_id(String cis_id) {
		this.cis_id = cis_id;
	}
	public String getCis_type() {
		return cis_type;
	}
	public void setCis_type(String cis_type) {
		this.cis_type = cis_type;
	}
	public String getCompliance_value() {
		return compliance_value;
	}
	public void setCompliance_value(String compliance_value) {
		this.compliance_value = compliance_value;
	}
	public String getCurrent_configuration() {
		return current_configuration;
	}
	public void setCurrent_configuration(String current_configuration) {
		this.current_configuration = current_configuration;
	}
	public String getIs_complaint() {
		return is_complaint;
	}
	public void setIs_complaint(String is_complaint) {
		this.is_complaint = is_complaint;
	}
	public static long getSerialversionuid() {
		return serialVersionUID;
	}
	@Override
	public String toString() {
		return "os_complience [sr_no=" + sr_no + ", ip_address=" + ip_address + ", branch=" + branch + ", host_name="
				+ host_name + ", c_date_time=" + c_date_time + ", cis_id=" + cis_id + ", cis_type=" + cis_type
				+ ", compliance_value=" + compliance_value + ", current_configuration=" + current_configuration
				+ ", is_complaint=" + is_complaint + "]";
	}
	
	
	
}
