package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "siem_offenses_summery")
public class SIEM_Offenses_Summery implements Serializable {

	private static final long serialVersionUID = -6994620378281147497L;
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int sr_no;
	private String description;
	private String offenseType;
	private String network;
	private String ruleName;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getOffenseType() {
		return offenseType;
	}

	public void setOffenseType(String offenseType) {
		this.offenseType = offenseType;
	}

	public String getNetwork() {
		return network;
	}

	public void setNetwork(String network) {
		this.network = network;
	}

	public String getRuleName() {
		return ruleName;
	}

	public void setRuleName(String ruleName) {
		this.ruleName = ruleName;
	}

	@Override
	public String toString() {
		return "SIEM_Offenses_Summery [sr_no=" + sr_no + ", description=" + description + ", offenseType=" + offenseType
				+ ", network=" + network + ", ruleName=" + ruleName + "]";
	}
}
