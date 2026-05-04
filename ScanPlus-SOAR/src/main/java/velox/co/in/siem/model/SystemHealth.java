package velox.co.in.siem.model;

import java.sql.Timestamp;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "system_health")   // <-- Change to your actual table name
public class SystemHealth {

    @Id
    @Column(name = "ip_address", length = 50, nullable = false)
    private String ipAddress;

    @Column(name = "system_status", length = 20)
    private String systemStatus;

    @Column(name = "uptime", length = 100)
    private String uptime;

    @Column(name = "os_name", length = 100)
    private String osName;

    @Column(name = "os_version", length = 100)
    private String osVersion;

    @Column(name = "os_arch", length = 50)
    private String osArch;

    @Column(name = "cpu_usage")
    private Double cpuUsage;

    @Column(name = "ram_usage")
    private Double ramUsage;

    @Column(name = "disk_usage", columnDefinition = "TEXT")
    private String diskUsage;

    @Column(name = "internet_status", length = 20)
    private String internetStatus;

    @Column(name = "defender_status", length = 20)
    private String defenderStatus;

    @Column(name = "firewall_domain", length = 20)
    private String firewallDomain;

    @Column(name = "firewall_private", length = 20)
    private String firewallPrivate;

    @Column(name = "firewall_public", length = 20)
    private String firewallPublic;

    @Column(name = "firewall_overall", length = 20)
    private String firewallOverall;
    
    @Column(name = "firewall_service_status" , length = 20)
    private String firewall_service_status;

    public String getFirewall_service_status() {
		return firewall_service_status;
	}

	public void setFirewall_service_status(String firewall_service_status) {
		this.firewall_service_status = firewall_service_status;
	}

	@Column(name = "warnings", columnDefinition = "JSON")
    private String warnings;   // Stored as JSON string

    @Column(name = "last_updated")
    private Timestamp lastUpdated;

    
    // =============================================================
    //                        GETTERS & SETTERS
    // =============================================================

    public String getIpAddress() {
        return ipAddress;
    }

    public void setIpAddress(String ipAddress) {
        this.ipAddress = ipAddress;
    }

    public String getSystemStatus() {
        return systemStatus;
    }

    public void setSystemStatus(String systemStatus) {
        this.systemStatus = systemStatus;
    }

    public String getUptime() {
        return uptime;
    }

    public void setUptime(String uptime) {
        this.uptime = uptime;
    }

    public String getOsName() {
        return osName;
    }

    public void setOsName(String osName) {
        this.osName = osName;
    }

    public String getOsVersion() {
        return osVersion;
    }

    public void setOsVersion(String osVersion) {
        this.osVersion = osVersion;
    }

    public String getOsArch() {
        return osArch;
    }

    public void setOsArch(String osArch) {
        this.osArch = osArch;
    }

    public Double getCpuUsage() {
        return cpuUsage;
    }

    public void setCpuUsage(Double cpuUsage) {
        this.cpuUsage = cpuUsage;
    }

    public Double getRamUsage() {
        return ramUsage;
    }

    public void setRamUsage(Double ramUsage) {
        this.ramUsage = ramUsage;
    }

    public String getDiskUsage() {
        return diskUsage;
    }

    public void setDiskUsage(String diskUsage) {
        this.diskUsage = diskUsage;
    }

    public String getInternetStatus() {
        return internetStatus;
    }

    public void setInternetStatus(String internetStatus) {
        this.internetStatus = internetStatus;
    }

    public String getDefenderStatus() {
        return defenderStatus;
    }

    public void setDefenderStatus(String defenderStatus) {
        this.defenderStatus = defenderStatus;
    }

    public String getFirewallDomain() {
        return firewallDomain;
    }

    public void setFirewallDomain(String firewallDomain) {
        this.firewallDomain = firewallDomain;
    }

    public String getFirewallPrivate() {
        return firewallPrivate;
    }

    public void setFirewallPrivate(String firewallPrivate) {
        this.firewallPrivate = firewallPrivate;
    }

    public String getFirewallPublic() {
        return firewallPublic;
    }

    public void setFirewallPublic(String firewallPublic) {
        this.firewallPublic = firewallPublic;
    }

    public String getFirewallOverall() {
        return firewallOverall;
    }

    public void setFirewallOverall(String firewallOverall) {
        this.firewallOverall = firewallOverall;
    }

    public String getWarnings() {
        return warnings;
    }

    public void setWarnings(String warnings) {
        this.warnings = warnings;
    }

    public Timestamp getLastUpdated() {
        return lastUpdated;
    }

    public void setLastUpdated(Timestamp lastUpdated) {
        this.lastUpdated = lastUpdated;
    }

	@Override
	public String toString() {
		return "SystemHealth [ipAddress=" + ipAddress + ", systemStatus=" + systemStatus + ", uptime=" + uptime
				+ ", osName=" + osName + ", osVersion=" + osVersion + ", osArch=" + osArch + ", cpuUsage=" + cpuUsage
				+ ", ramUsage=" + ramUsage + ", diskUsage=" + diskUsage + ", internetStatus=" + internetStatus
				+ ", defenderStatus=" + defenderStatus + ", firewallDomain=" + firewallDomain + ", firewallPrivate="
				+ firewallPrivate + ", firewallPublic=" + firewallPublic + ", firewallOverall=" + firewallOverall
				+ ", firewall_service_status=" + firewall_service_status + ", warnings=" + warnings + ", lastUpdated="
				+ lastUpdated + "]";
	}

	
}
