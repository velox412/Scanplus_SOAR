package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "siem_connector_api")
public class SIEM_connector_api implements Serializable {

	private static final long serialVersionUID = -6994620378281147497L;
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int sr_no;
	private String ip_address;
	private String connectorType;
	private String apiName;
	private String active;
	private String param;
	private String url;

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

	public String getApiName() {
		return apiName;
	}

	public void setApiName(String apiName) {
		this.apiName = apiName;
	}

	public String getActive() {
		return active;
	}

	public void setActive(String active) {
		this.active = active;
	}

	public String getParam() {
		return param;
	}

	public void setParam(String param) {
		this.param = param;
	}

	public String getUrl() {
		return url;
	}

	public void setUrl(String url) {
		this.url = url;
	}

	@Override
	public String toString() {
		return "SIEM_connector_api [sr_no=" + sr_no + ", ip_address=" + ip_address + ", connectorType=" + connectorType
				+ ", apiName=" + apiName + ", active=" + active + ", param=" + param + ", url=" + url + "]";
	}
}
