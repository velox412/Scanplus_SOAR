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
@Table(name = "compliance_monitor")
public class compliance_monitor implements Serializable {



		private static final long serialVersionUID = -6994620378281147497L;

		@Id
		@GeneratedValue(strategy = GenerationType.IDENTITY)
		@Column(name = "SR_NO", updatable = false, nullable = false)
		private int sr_no;
	
	
	@Column(name = "ip_address")
	private String ip_address;

	@Column(name = "requirement")
	private String requirement;
	@Column(name = "subtype")
	private String subtype;
	@Column(name = "policy")
	private String policy;
	@Column(name = "expected")
	private String expected;
	@Column(name = "current1")
	private String current;
	@Column(name = "datetime")
	private Timestamp datetime;
	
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

	public String getRequirement() {
		return requirement;
	}

	public void setRequirement(String requirement) {
		this.requirement = requirement;
	}

	public String getSubtype() {
		return subtype;
	}

	public void setSubtype(String subtype) {
		this.subtype = subtype;
	}

	public String getPolicy() {
		return policy;
	}

	public void setPolicy(String policy) {
		this.policy = policy;
	}

	public String getExpected() {
		return expected;
	}

	public void setExpected(String expected) {
		this.expected = expected;
	}

	public String getCurrent() {
		return current;
	}

	public void setCurrent(String current) {
		this.current = current;
	}

	public Timestamp getDatetime() {
		return datetime;
	}

	public void setDatetime(Timestamp datetime) {
		this.datetime = datetime;
	}

	@Override
	public String toString() {
		return "compliance_monitor [sr_no=" + sr_no + ", ip_address=" + ip_address + ", requirement=" + requirement
				+ ", subtype=" + subtype + ", policy=" + policy + ", expected=" + expected + ", current=" + current
				+ ", datetime=" + datetime + "]";
	}

	
	
}
