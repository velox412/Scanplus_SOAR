package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "Incidentfault")
public class Incidentfault implements Serializable{
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int sr_no;

	@Column(name = "engineer_name")
	private String engineer_name;

	@Column(name = "domain_group")
	private String domain_group;

	@Column(name = "Network_Security")
	private String Network_Security;

	@Column(name = "Endpoint_Security")
	private String Endpoint_Security;
	
	@Column(name = "Cloud_Security")
	private String Cloud_Security;
	
	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getEngineer_name() {
		return engineer_name;
	}

	public void setEngineer_name(String engineer_name) {
		this.engineer_name = engineer_name;
	}

	public String getDomain_group() {
		return domain_group;
	}

	public void setDomain_group(String domain_group) {
		this.domain_group = domain_group;
	}

	public String getNetwork_Security() {
		return Network_Security;
	}

	public void setNetwork_Security(String network_Security) {
		Network_Security = network_Security;
	}

	public String getEndpoint_Security() {
		return Endpoint_Security;
	}

	public void setEndpoint_Security(String endpoint_Security) {
		Endpoint_Security = endpoint_Security;
	}

	public String getCloud_Security() {
		return Cloud_Security;
	}

	public void setCloud_Security(String cloud_Security) {
		Cloud_Security = cloud_Security;
	}

	@Override
	public String toString() {
		return "Incidentfault [sr_no=" + sr_no + ", engineer_name=" + engineer_name + ", domain_group=" + domain_group
				+ ", Network_Security=" + Network_Security + ", Endpoint_Security=" + Endpoint_Security
				+ ", Cloud_Security=" + Cloud_Security + "]";
	}

	
	
	
}
