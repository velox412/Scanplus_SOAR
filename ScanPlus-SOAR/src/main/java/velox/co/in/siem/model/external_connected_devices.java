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
@Table(name="external_connected_devices")
public class external_connected_devices implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "sr_no", updatable = false, nullable = false)
	private int sr_no;
	
	@Column(name = "branch_name")
	private String branch_name;
	@Column(name = "dev_name")
	private String dev_name;
	public String getExternal_device_type() {
		return external_device_type;
	}
	public void setExternal_device_type(String external_device_type) {
		this.external_device_type = external_device_type;
	}
	@Column(name = "external_device_type")
	private String external_device_type;

	
	@Override
	public String toString() {
		return "external_connected_devices [sr_no=" + sr_no + ", branch_name=" + branch_name + ", dev_name=" + dev_name
				+ ", external_device_type=" + external_device_type + ", dev_path=" + dev_path + ", dev_status="
				+ dev_status + ", ip_address=" + ip_address + ", is_connected=" + is_connected + ", DEV_ID=" + DEV_ID
				+ ", Connected_type=" + Connected_type + ", pc_name=" + pc_name + ", timestamp=" + timestamp + "]";
	}
	public int getSr_no() {
		return sr_no;
	}
	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}
	public String getBranch_name() {
		return branch_name;
	}
	public void setBranch_name(String branch_name) {
		this.branch_name = branch_name;
	}
	public String getDev_name() {
		return dev_name;
	}
	public void setDev_name(String dev_name) {
		this.dev_name = dev_name;
	}
	public String getDev_path() {
		return dev_path;
	}
	public void setDev_path(String dev_path) {
		this.dev_path = dev_path;
	}
	public String getDev_status() {
		return dev_status;
	}
	public void setDev_status(String dev_status) {
		this.dev_status = dev_status;
	}
	public String getIp_address() {
		return ip_address;
	}
	public void setIp_address(String ip_address) {
		this.ip_address = ip_address;
	}
	public String getIs_connected() {
		return is_connected;
	}
	public void setIs_connected(String is_connected) {
		this.is_connected = is_connected;
	}
	public String getDEV_ID() {
		return DEV_ID;
	}
	public void setDEV_ID(String dEV_ID) {
		DEV_ID = dEV_ID;
	}
	public String getConnected_type() {
		return Connected_type;
	}
	public void setConnected_type(String connected_type) {
		Connected_type = connected_type;
	}
	public String getPc_name() {
		return pc_name;
	}
	public void setPc_name(String pc_name) {
		this.pc_name = pc_name;
	}
	public Timestamp getTimestamp() {
		return timestamp;
	}
	public void setTimestamp(Timestamp timestamp) {
		this.timestamp = timestamp;
	}
	@Column(name = "dev_path")
	private String dev_path;
	@Column(name = "dev_status")
	private String dev_status;
	@Column(name = "ip_address")
	private String ip_address;
	@Column(name = "is_connected")
	private String is_connected;
	@Column(name = "DEV_ID")
	private String DEV_ID;
	@Column(name = "Connected_type")
	private String Connected_type;
	@Column(name = "pc_name")
	private String pc_name;
	@Column(name = "timestamp")
	private Timestamp timestamp;

}
