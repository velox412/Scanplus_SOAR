package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "siem_connector_syslog")
public class SIEM_connector_syslog implements Serializable{

	private static final long serialVersionUID = -6994620378281147497L;
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int sr_no;
	private String ip_address;
	private String connectorType;
	private String deviceType;
	private String deviceSubType;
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
	public String getConnectorType() {
		return connectorType;
	}
	public void setConnectorType(String connectorType) {
		this.connectorType = connectorType;
	}
	public String getDeviceType() {
		return deviceType;
	}
	public void setDeviceType(String deviceType) {
		this.deviceType = deviceType;
	}
	public String getDeviceSubType() {
		return deviceSubType;
	}
	public void setDeviceSubType(String deviceSubType) {
		this.deviceSubType = deviceSubType;
	}
	@Override
	public String toString() {
		return "SIEM_connector_syslog [sr_no=" + sr_no + ", ip_address=" + ip_address + ", connectorType="
				+ connectorType + ", deviceType=" + deviceType + ", deviceSubType=" + deviceSubType + "]";
	}
}
