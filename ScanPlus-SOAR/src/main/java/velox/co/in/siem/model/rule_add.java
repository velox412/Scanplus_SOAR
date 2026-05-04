package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "rule_add")
public class rule_add implements Serializable {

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

	@Column(name = "destination_ip")
	private String destination_ip;

	@Column(name = "destination_port")
	private String destination_port;
	@Column(name = "event")
	private String event;
	@Column(name = "eventtype")
	private String eventtype;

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

	public String getDestination_ip() {
		return destination_ip;
	}

	public void setDestination_ip(String destination_ip) {
		this.destination_ip = destination_ip;
	}

	public String getDestination_port() {
		return destination_port;
	}

	public void setDestination_port(String destination_port) {
		this.destination_port = destination_port;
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

	@Override
	public String toString() {
		return "rule_add [sr_no=" + sr_no + ", rule_name=" + rule_name + ", device_source=" + device_source
				+ ", source_port=" + source_port + ", destination_ip=" + destination_ip + ", destination_port="
				+ destination_port + ", event=" + event + ", eventtype=" + eventtype + ", count=" + count + ", action="
				+ action + ", source_ip=" + source_ip + ", interval_timefrom=" + interval_timefrom
				+ ", interval_timeto=" + interval_timeto + ", action_name=" + action_name + ", hours=" + hours
				+ ", minutes=" + minutes + "]";
	}


	

}
