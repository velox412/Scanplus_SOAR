package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "add_rule")
public class add_rule implements Serializable {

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

	@Column(name = "type")
	private String type;

	@Column(name = "count")
	private int count;

	@Column(name = "sevierity")
	private String sevierity;
	@Column(name = "message")
	private String message;
	@Column(name="action")
	private String action;
	@Column(name="source_ip")
	private String source_ip;
	@Column(name="subaction")
	private String subaction;
	@Column(name="interval_time")
	private String interval_time;
	@Column(name="merge_to")
	private String merge_to;
	@Column(name="action_name")
	private String action_name;
	public int getSr_no() {
		return sr_no;
	}
	@Override
	public String toString() {
		return "add_rule [sr_no=" + sr_no + ", rule_name=" + rule_name + ", device_source=" + device_source
				+ ", source_port=" + source_port + ", destination_ip=" + destination_ip + ", destination_port="
				+ destination_port + ", type=" + type + ", count=" + count + ", sevierity=" + sevierity + ", message="
				+ message + ", action=" + action + ", source_ip=" + source_ip + ", subaction=" + subaction
				+ ", interval_time=" + interval_time + ", merge_to=" + merge_to + ", action_name=" + action_name + "]";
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
	public String getType() {
		return type;
	}
	public void setType(String type) {
		this.type = type;
	}
	public int getCount() {
		return count;
	}
	public void setCount(int count) {
		this.count = count;
	}
	public String getSevierity() {
		return sevierity;
	}
	public void setSevierity(String sevierity) {
		this.sevierity = sevierity;
	}
	public String getMessage() {
		return message;
	}
	public void setMessage(String message) {
		this.message = message;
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
	public String getSubaction() {
		return subaction;
	}
	public void setSubaction(String subaction) {
		this.subaction = subaction;
	}
	public String getInterval_time() {
		return interval_time;
	}
	public void setInterval_time(String interval_time) {
		this.interval_time = interval_time;
	}
	public String getMerge_to() {
		return merge_to;
	}
	public void setMerge_to(String merge_to) {
		this.merge_to = merge_to;
	}
	public String getAction_name() {
		return action_name;
	}
	public void setAction_name(String action_name) {
		this.action_name = action_name;
	}
	
}
