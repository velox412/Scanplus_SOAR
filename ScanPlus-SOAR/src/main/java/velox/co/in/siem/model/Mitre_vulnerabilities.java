package velox.co.in.siem.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "mitre_vulnerabilities")
public class Mitre_vulnerabilities {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;

	@Column(name = "hostname")
	private String Host_Name;

	@Column(name = "ip_address")
	private String Ip_Address;

	@Column(name = "last_update_scan")
	private String Last_Update_Scan;

	@Column(name = "port")
	private String Port;

	@Column(name = "protocol")
	private String Protocol;

	@Column(name = "service")
	private String Service;

	@Column(name = "status")
	private String Status;

	@Column(name = "vul_id")
	private String Vul_ID;

	@Column(name = "vul_name")
	private String Vul_Name;

	@Column(name = "Severity_V2")
	private String Severity_V2;

	@Column(name = "Severity_V3")
	private String Severity_V3;

	@Column(name = "exploitableScore_V2")
	private String ExploitableScore_V2;

	@Column(name = "exploitableScore_V3")
	private String ExploitableScore_V3;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getHost_Name() {
		return Host_Name;
	}

	public void setHost_Name(String host_Name) {
		Host_Name = host_Name;
	}

	public String getIp_Address() {
		return Ip_Address;
	}

	public void setIp_Address(String ip_Address) {
		Ip_Address = ip_Address;
	}

	public String getLast_Update_Scan() {
		return Last_Update_Scan;
	}

	public void setLast_Update_Scan(String last_Update_Scan) {
		Last_Update_Scan = last_Update_Scan;
	}

	public String getPort() {
		return Port;
	}

	public void setPort(String port) {
		Port = port;
	}

	public String getProtocol() {
		return Protocol;
	}

	public void setProtocol(String protocol) {
		Protocol = protocol;
	}

	public String getService() {
		return Service;
	}

	public void setService(String service) {
		Service = service;
	}

	public String getStatus() {
		return Status;
	}

	public void setStatus(String status) {
		Status = status;
	}

	public String getVul_ID() {
		return Vul_ID;
	}

	public void setVul_ID(String vul_ID) {
		Vul_ID = vul_ID;
	}

	public String getVul_Name() {
		return Vul_Name;
	}

	public void setVul_Name(String vul_Name) {
		Vul_Name = vul_Name;
	}

	public String getSeverity_V2() {
		return Severity_V2;
	}

	public void setSeverity_V2(String severity_V2) {
		Severity_V2 = severity_V2;
	}

	public String getSeverity_V3() {
		return Severity_V3;
	}

	public void setSeverity_V3(String severity_V3) {
		Severity_V3 = severity_V3;
	}

	public String getExploitableScore_V2() {
		return ExploitableScore_V2;
	}

	public void setExploitableScore_V2(String exploitableScore_V2) {
		ExploitableScore_V2 = exploitableScore_V2;
	}

	public String getExploitableScore_V3() {
		return ExploitableScore_V3;
	}

	public void setExploitableScore_V3(String exploitableScore_V3) {
		ExploitableScore_V3 = exploitableScore_V3;
	}

	@Override
	public String toString() {
		return "Mitre_vulnerabilities [sr_no=" + sr_no + ", Host_Name=" + Host_Name + ", Ip_Address=" + Ip_Address
				+ ", Last_Update_Scan=" + Last_Update_Scan + ", Port=" + Port + ", Protocol=" + Protocol + ", Service="
				+ Service + ", Status=" + Status + ", Vul_ID=" + Vul_ID + ", Vul_Name=" + Vul_Name + ", Severity_V2="
				+ Severity_V2 + ", Severity_V3=" + Severity_V3 + ", ExploitableScore_V2=" + ExploitableScore_V2
				+ ", ExploitableScore_V3=" + ExploitableScore_V3 + "]";
	}

}
