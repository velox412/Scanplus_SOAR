package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "create_rule")
public class create_rule implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -6994620378281147497L;
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;
	
	@Column(name = "rule_name")
	private String rule_name;

	@Column(name = "device_source")
	private String device_source;

	@Column(name = "source_port")
	private String source_port;

	
	@Column(name = "event")
	private String event;
	@Column(name = "eventtype")
	private String eventtype;
	@Column(name = "subeventtype")
	private String subeventtype;

	@Column(name = "count")
	private int count;


	@Column(name="action")
	private String action;
	@Column(name="source_ip")
	private String source_ip;
	
	@Column(name="interval_time_from")
	private String interval_timefrom;
	@Column(name="interval_time_to")
	private String interval_timeto;
	
	@Column(name="action_name")
	private String action_name;
	
	@Column(name="hours")
	private String hours;
	@Column(name="minutes")
	private String minutes;
	@Column(name="username")
	private String username;
	@Column(name="password")
	private String password;
	@Column(name="usernamereset")
	private String usernamereset;
	@Column(name="passwordreset")
	private String passwordreset;
	@Column(name="application_name")
	private String application_name;
	
	public int getSr_no() {
		return sr_no;
	}
	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}
	public String getRule_name() {
		return rule_name;
	}
	public void setRule_name(String rule_name) {
		this.rule_name = rule_name;
	}
	public String getDevice_source() {
		return device_source;
	}
	public void setDevice_source(String device_source) {
		this.device_source = device_source;
	}
	public String getSource_port() {
		return source_port;
	}
	public void setSource_port(String source_port) {
		this.source_port = source_port;
	}
	public String getEvent() {
		return event;
	}
	public void setEvent(String event) {
		this.event = event;
	}
	public String getEventtype() {
		return eventtype;
	}
	public void setEventtype(String eventtype) {
		this.eventtype = eventtype;
	}
	public int getCount() {
		return count;
	}
	public void setCount(int count) {
		this.count = count;
	}
	public String getAction() {
		return action;
	}
	public void setAction(String action) {
		this.action = action;
	}
	public String getSource_ip() {
		return source_ip;
	}
	public void setSource_ip(String source_ip) {
		this.source_ip = source_ip;
	}
	public String getInterval_timefrom() {
		return interval_timefrom;
	}
	public void setInterval_timefrom(String interval_timefrom) {
		this.interval_timefrom = interval_timefrom;
	}
	public String getInterval_timeto() {
		return interval_timeto;
	}
	public void setInterval_timeto(String interval_timeto) {
		this.interval_timeto = interval_timeto;
	}
	public String getAction_name() {
		return action_name;
	}
	public void setAction_name(String action_name) {
		this.action_name = action_name;
	}
	public String getHours() {
		return hours;
	}
	public void setHours(String hours) {
		this.hours = hours;
	}
	public String getMinutes() {
		return minutes;
	}
	public void setMinutes(String minutes) {
		this.minutes = minutes;
	}
	public String getUsername() {
		return username;
	}
	public void setUsername(String username) {
		this.username = username;
	}
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
	}
	public String getUsernamereset() {
		return usernamereset;
	}
	public void setUsernamereset(String usernamereset) {
		this.usernamereset = usernamereset;
	}
	public String getPasswordreset() {
		return passwordreset;
	}
	public void setPasswordreset(String passwordreset) {
		this.passwordreset = passwordreset;
	}
	public String getSubeventtype() {
		return subeventtype;
	}
	public void setSubeventtype(String subeventtype) {
		this.subeventtype = subeventtype;
	}
	public String getApplication_name() {
		return application_name;
	}
	public void setApplication_name(String application_name) {
		this.application_name = application_name;
	}
	@Override
	public String toString() {
		return "create_rule [sr_no=" + sr_no + ", rule_name=" + rule_name + ", device_source=" + device_source
				+ ", source_port=" + source_port + ", event=" + event + ", eventtype=" + eventtype + ", subeventtype="
				+ subeventtype + ", count=" + count + ", action=" + action + ", source_ip=" + source_ip
				+ ", interval_timefrom=" + interval_timefrom + ", interval_timeto=" + interval_timeto + ", action_name="
				+ action_name + ", hours=" + hours + ", minutes=" + minutes + ", username=" + username + ", password="
				+ password + ", usernamereset=" + usernamereset + ", passwordreset=" + passwordreset
				+ ", application_name=" + application_name + "]";
	}

	


	

}
