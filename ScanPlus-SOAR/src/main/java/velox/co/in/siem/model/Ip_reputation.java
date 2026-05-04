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
@Table(name = "ip_reputation")
public class Ip_reputation implements Serializable{
	private static final long serialVersionUID = -2685666822343429074L;
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "sr_no")
	private int sr_no;
	@Column(name = "sync")
	private String sync;
	@Column(name = "ips")
	private String ips;
	@Column(name = "isPublic")
	private String isPublic;
	@Column(name = "isWhitelisted")
	private String isWhitelisted;
	@Column(name = "abuseConfidenceScore")
	private int abuseConfidenceScore;
	@Column(columnDefinition = "TEXT")
	private String usageType;
	@Column(columnDefinition = "TEXT")
	private String isp;
	@Column(columnDefinition = "TEXT")
	private String domain;
	@Column(columnDefinition = "TEXT")
	private String hostnames;
	@Column(columnDefinition = "TEXT")
	private String lastReportedAt;
	@Column(name = "totalReports")
	private int totalReports;
	@Column(name = "numDistinctUsers")
	private int numDistinctUsers;
	@Column(name = "type")
	private String type;
	@Column(columnDefinition = "TEXT")
	private String raw_data;
	@Column(name = "c_date_time")
	private Timestamp c_date_time;
	public int getSr_no() {
		return sr_no;
	}
	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}
	public String getSync() {
		return sync;
	}
	public void setSync(String sync) {
		this.sync = sync;
	}
	public String getIps() {
		return ips;
	}
	public void setIps(String ips) {
		this.ips = ips;
	}
	public String getIsPublic() {
		return isPublic;
	}
	public void setIsPublic(String isPublic) {
		this.isPublic = isPublic;
	}
	public String getIsWhitelisted() {
		return isWhitelisted;
	}
	public void setIsWhitelisted(String isWhitelisted) {
		this.isWhitelisted = isWhitelisted;
	}
	public int getAbuseConfidenceScore() {
		return abuseConfidenceScore;
	}
	public void setAbuseConfidenceScore(int abuseConfidenceScore) {
		this.abuseConfidenceScore = abuseConfidenceScore;
	}
	public String getUsageType() {
		return usageType;
	}
	public void setUsageType(String usageType) {
		this.usageType = usageType;
	}
	public String getIsp() {
		return isp;
	}
	public void setIsp(String isp) {
		this.isp = isp;
	}
	public String getDomain() {
		return domain;
	}
	public void setDomain(String domain) {
		this.domain = domain;
	}
	public String getHostnames() {
		return hostnames;
	}
	public void setHostnames(String hostnames) {
		this.hostnames = hostnames;
	}
	public String getLastReportedAt() {
		return lastReportedAt;
	}
	public void setLastReportedAt(String lastReportedAt) {
		this.lastReportedAt = lastReportedAt;
	}
	public int getTotalReports() {
		return totalReports;
	}
	public void setTotalReports(int totalReports) {
		this.totalReports = totalReports;
	}
	public int getNumDistinctUsers() {
		return numDistinctUsers;
	}
	public void setNumDistinctUsers(int numDistinctUsers) {
		this.numDistinctUsers = numDistinctUsers;
	}
	public String getType() {
		return type;
	}
	public void setType(String type) {
		this.type = type;
	}
	public String getRaw_data() {
		return raw_data;
	}
	public void setRaw_data(String raw_data) {
		this.raw_data = raw_data;
	}
	public Timestamp getC_date_time() {
		return c_date_time;
	}
	public void setC_date_time(Timestamp c_date_time) {
		this.c_date_time = c_date_time;
	}
	public static long getSerialversionuid() {
		return serialVersionUID;
	}
	@Override
	public String toString() {
		return "Ip_reputation [sr_no=" + sr_no + ", sync=" + sync + ", ips=" + ips + ", isPublic=" + isPublic
				+ ", isWhitelisted=" + isWhitelisted + ", abuseConfidenceScore=" + abuseConfidenceScore + ", usageType="
				+ usageType + ", isp=" + isp + ", domain=" + domain + ", hostnames=" + hostnames + ", lastReportedAt="
				+ lastReportedAt + ", totalReports=" + totalReports + ", numDistinctUsers=" + numDistinctUsers
				+ ", type=" + type + ", raw_data=" + raw_data + ", c_date_time=" + c_date_time + "]";
	}
	
	
	
	
	
	
	
}
