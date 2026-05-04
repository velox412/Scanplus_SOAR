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
@Table(name = "User_inventory_stat")
public class User_inventory_stat implements Serializable {
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;
	@Column(name = "c_date_time")
	private Timestamp c_date_time;
	@Column(name = "ip_address")
	private String ip_address;
	@Column(name = "branch")
	private String branch;
	@Column(name = "host_name")
	private String host_name;
	@Column(name = "distinguishedName")
	private String distinguishedName;
	@Column(name = "enabled")
	private String enabled;
	@Column(name = "givenName")
	private String givenName;
	@Column(name = "name")
	private String name;
	@Column(name = "objectClass")
	private String objectClass;
	@Column(name = "objectGUID")
	private String objectGUID;
	@Column(name = "samAccountName")
	private String samAccountName;
	@Column(name = "surname")
	private String surname;
	@Column(name = "userPrincipalName")
	private String userPrincipalName;
	@Column(name = "passwordLastSet")
	private String passwordLastSet;
	@Column(name = "passwordExpires")
	private String passwordExpires;
	@Column(name = "passwordChangeable")
	private String passwordChangeable;
	@Column(name = "lastLogon")
	private String lastLogon;
	@Column(name = "sid")
	private String sid;
	@Column(name = "local_group")
	private String local_group;
	@Column(name = "global_group")
	private String global_group;
	private String time;
	
	
	public String getTime() {
		return time;
	}
	public void setTime(String time) {
		this.time = time;
	}
	public int getSr_no() {
		return sr_no;
	}
	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}
	public Timestamp getC_date_time() {
		return c_date_time;
	}
	public void setC_date_time(Timestamp c_date_time) {
		this.c_date_time = c_date_time;
	}
	public String getIp_address() {
		return ip_address;
	}
	public void setIp_address(String ip_address) {
		this.ip_address = ip_address;
	}
	public String getBranch() {
		return branch;
	}
	public void setBranch(String branch) {
		this.branch = branch;
	}
	public String getHost_name() {
		return host_name;
	}
	public void setHost_name(String host_name) {
		this.host_name = host_name;
	}
	public String getDistinguishedName() {
		return distinguishedName;
	}
	public void setDistinguishedName(String distinguishedName) {
		this.distinguishedName = distinguishedName;
	}
	public String getEnabled() {
		return enabled;
	}
	public void setEnabled(String enabled) {
		this.enabled = enabled;
	}
	public String getGivenName() {
		return givenName;
	}
	public void setGivenName(String givenName) {
		this.givenName = givenName;
	}
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public String getObjectClass() {
		return objectClass;
	}
	public void setObjectClass(String objectClass) {
		this.objectClass = objectClass;
	}
	public String getObjectGUID() {
		return objectGUID;
	}
	public void setObjectGUID(String objectGUID) {
		this.objectGUID = objectGUID;
	}
	public String getSamAccountName() {
		return samAccountName;
	}
	public void setSamAccountName(String samAccountName) {
		this.samAccountName = samAccountName;
	}
	public String getSurname() {
		return surname;
	}
	public void setSurname(String surname) {
		this.surname = surname;
	}
	public String getUserPrincipalName() {
		return userPrincipalName;
	}
	public void setUserPrincipalName(String userPrincipalName) {
		this.userPrincipalName = userPrincipalName;
	}
	public String getPasswordLastSet() {
		return passwordLastSet;
	}
	public void setPasswordLastSet(String passwordLastSet) {
		this.passwordLastSet = passwordLastSet;
	}
	public String getPasswordExpires() {
		return passwordExpires;
	}
	public void setPasswordExpires(String passwordExpires) {
		this.passwordExpires = passwordExpires;
	}
	public String getPasswordChangeable() {
		return passwordChangeable;
	}
	public void setPasswordChangeable(String passwordChangeable) {
		this.passwordChangeable = passwordChangeable;
	}
	public String getLastLogon() {
		return lastLogon;
	}
	public void setLastLogon(String lastLogon) {
		this.lastLogon = lastLogon;
	}
	public String getSid() {
		return sid;
	}
	public void setSid(String sid) {
		this.sid = sid;
	}
	
	public String getLocal_group() {
		return local_group;
	}
	public void setLocal_group(String local_group) {
		this.local_group = local_group;
	}
	public String getGlobal_group() {
		return global_group;
	}
	public void setGlobal_group(String global_group) {
		this.global_group = global_group;
	}
	public static long getSerialversionuid() {
		return serialVersionUID;
	}
	@Override
	public String toString() {
		return "User_inventory_stat [sr_no=" + sr_no + ", c_date_time=" + c_date_time + ", ip_address=" + ip_address
				+ ", branch=" + branch + ", host_name=" + host_name + ", distinguishedName=" + distinguishedName
				+ ", enabled=" + enabled + ", givenName=" + givenName + ", name=" + name + ", objectClass="
				+ objectClass + ", objectGUID=" + objectGUID + ", samAccountName=" + samAccountName + ", surname="
				+ surname + ", userPrincipalName=" + userPrincipalName + ", passwordLastSet=" + passwordLastSet
				+ ", passwordExpires=" + passwordExpires + ", passwordChangeable=" + passwordChangeable + ", lastLogon="
				+ lastLogon + ", sid=" + sid + ", local_group=" + local_group + ", global_group=" + global_group
				+ ", time=" + time + "]";
	}
	
	
	

}
