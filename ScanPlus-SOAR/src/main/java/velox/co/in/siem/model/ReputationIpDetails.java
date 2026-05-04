package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "reputationIpDetails")
public class ReputationIpDetails implements Serializable {

	private static final long serialVersionUID = -6994620378281147497L;
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int sr_no;
	private String ipaddress;
	private String vpnDetectionCheck;
	private String reputationScore;
	private String blacklistChecks;
	private String country;
	private String subnet;
	private String actionTaken;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getIpaddress() {
		return ipaddress;
	}

	public void setIpaddress(String ipaddress) {
		this.ipaddress = ipaddress;
	}

	public String getVpnDetectionCheck() {
		return vpnDetectionCheck;
	}

	public void setVpnDetectionCheck(String vpnDetectionCheck) {
		this.vpnDetectionCheck = vpnDetectionCheck;
	}

	public String getReputationScore() {
		return reputationScore;
	}

	public void setReputationScore(String reputationScore) {
		this.reputationScore = reputationScore;
	}

	public String getBlacklistChecks() {
		return blacklistChecks;
	}

	public void setBlacklistChecks(String blacklistChecks) {
		this.blacklistChecks = blacklistChecks;
	}

	public String getCountry() {
		return country;
	}

	public void setCountry(String country) {
		this.country = country;
	}

	public String getSubnet() {
		return subnet;
	}

	public void setSubnet(String subnet) {
		this.subnet = subnet;
	}

	
	public String getActionTaken() {
		return actionTaken;
	}

	public void setActionTaken(String actionTaken) {
		this.actionTaken = actionTaken;
	}

	@Override
	public String toString() {
		return "ReputationIpDetails [sr_no=" + sr_no + ", ipaddress=" + ipaddress + ", vpnDetectionCheck="
				+ vpnDetectionCheck + ", reputationScore=" + reputationScore + ", blacklistChecks=" + blacklistChecks
				+ ", country=" + country + ", subnet=" + subnet + ", actionTaken=" + actionTaken + "]";
	}

	
}
